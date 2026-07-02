#!/usr/bin/env python3
import base64
import binascii
import copy
import json
import mimetypes
import os
import re
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parent
SAVE_DIR = ROOT / "save_fag"
FILES_DIR = SAVE_DIR / "arquivos"
SAVE_JSON = SAVE_DIR / "estado.json"
SAVE_MANIFEST = SAVE_DIR / "estado.fagsave"
MAX_REQUEST_BYTES = 100 * 1024 * 1024
WORKFLOW_VERSION = 3

APPROVED_ITEM_IDS = {f"FAG-{number:03d}" for number in range(1, 63)}
PURCHASE_READY_STATUSES = {
    "pronto",
    "pronto para comprar",
    "validado",
    "comprado",
    "recebido",
    "entregue",
    "conferido",
    "prestado",
    "prestado contas",
    "finalizado",
}
RECEIPT_STATUSES = {
    "recebido",
    "entregue",
    "conferido",
    "prestado",
    "prestado contas",
    "finalizado",
}
FINAL_STATUSES = {"prestado", "prestado contas", "finalizado"}

FIELD_RULES = (
    (
        "minimumSpecification",
        "Especificação mínima",
        ("minimumSpecification", "specification", "itemSpecification", "especificacaoMinima"),
        "value",
    ),
    (
        "quantity",
        "Quantidade",
        ("quantity", "qtyPurchased", "quantidade"),
        "positive",
    ),
    (
        "primaryLink",
        "Link principal",
        ("primaryLink", "purchaseLink", "linkPrincipal"),
        "url",
    ),
    (
        "alternateLink",
        "Link alternativo",
        ("alternateLink", "linkAlternativo"),
        "url",
    ),
    (
        "amountWithShipping",
        "Valor com frete",
        ("amountWithShipping", "updatedValue", "paidValue", "valorComFrete"),
        "positive",
    ),
    (
        "supplier",
        "Fornecedor",
        ("supplier", "fornecedor"),
        "value",
    ),
    (
        "deliveryLocation",
        "Local de entrega",
        ("deliveryLocation", "localEntrega"),
        "value",
    ),
    (
        "receivingResponsible",
        "Pessoa responsável pela conferência",
        (
            "receivingResponsible",
            "responsibleForChecking",
            "receiver",
            "responsavelConferencia",
        ),
        "value",
    ),
    (
        "issuesInvoice",
        "Fornecedor emite nota fiscal",
        ("issuesInvoice", "emitsInvoice", "emiteNF"),
        "yes",
    ),
    (
        "cashPurchase",
        "Compra à vista",
        ("cashPurchase", "purchaseAtSight", "compraAVista"),
        "yes",
    ),
)

WORKFLOW_FIELDS = [
    {"key": key, "label": label, "requiredForPurchase": True}
    for key, label, _aliases, _kind in FIELD_RULES
] + [
    {
        "key": "round",
        "label": "Rodada",
        "requiredForPurchase": False,
        "allowedValues": [f"Rodada {number}" for number in range(1, 7)],
    },
    {
        "key": "receivedCorrectly",
        "label": "Item entregue corretamente",
        "requiredForPurchase": False,
        "requiredForReceipt": True,
    },
]

ROUNDS = [
    {
        "round": f"Rodada {number}",
        "collectionPeriod": f"Semana {number}",
        "requesterDeadline": "Segunda-feira até 12h",
        "validation": "Segunda-feira à tarde",
        "purchaseDate": "Quarta-feira",
        "plannedPackages": package,
        "status": "Planejada",
        "notes": notes,
    }
    for number, package, notes in (
        (1, "Itens com informação completa", "Usar somente itens validados."),
        (
            2,
            "Pendências da rodada anterior",
            "Comprar apenas itens com NF e compra à vista confirmadas.",
        ),
        (
            3,
            "Capital e itens com entrega agendada",
            "Para bens permanentes, acompanhar o registro patrimonial.",
        ),
        (
            4,
            "Serviços e itens locais",
            "Confirmar execução, entrega e atesto técnico.",
        ),
        (
            5,
            "Ajustes e substituições",
            "Registrar justificativa nas observações.",
        ),
        (6, "Fechamento", "Conferir a documentação de prestação de contas."),
    )
]


def safe_name(value):
    value = re.sub(r"[^a-zA-Z0-9._-]+", "_", value or "arquivo").strip("_")
    return value[:120] or "arquivo"


def data_url_to_bytes(data_url):
    if not isinstance(data_url, str) or "," not in data_url:
        raise ValueError("Anexo sem conteúdo Base64 válido.")
    try:
        return base64.b64decode(data_url.split(",", 1)[1], validate=True)
    except (binascii.Error, ValueError) as error:
        raise ValueError("Anexo com conteúdo Base64 inválido.") from error


def file_to_data_url(path, mime_type):
    data = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime_type or 'application/octet-stream'};base64,{data}"


def canonical_item_id(item_id):
    value = str(item_id or "").strip().upper()
    if value in APPROVED_ITEM_IDS:
        return value
    match = re.fullmatch(r"([CK])(\d{3})", value)
    if not match:
        return value
    prefix, sequence = match.groups()
    number = int(sequence) + (49 if prefix == "K" else 0)
    canonical = f"FAG-{number:03d}"
    return canonical if canonical in APPROVED_ITEM_IDS else value


def is_capital_item(item_id):
    canonical = canonical_item_id(item_id)
    match = re.fullmatch(r"FAG-(\d{3})", canonical)
    return bool(match and int(match.group(1)) >= 50)


def first_value(record, aliases):
    for alias in aliases:
        if alias in record:
            return record.get(alias)
    return None


def has_value(value):
    return value is not None and (not isinstance(value, str) or bool(value.strip()))


def is_positive(value):
    if not has_value(value):
        return False
    if isinstance(value, str):
        normalized = value.strip().replace("R$", "").replace(" ", "")
        if "," in normalized:
            normalized = normalized.replace(".", "").replace(",", ".")
        try:
            value = float(normalized)
        except ValueError:
            return True
    try:
        return float(value) > 0
    except (TypeError, ValueError):
        return False


def is_yes(value):
    if value is True:
        return True
    if isinstance(value, (int, float)):
        return value == 1
    return str(value or "").strip().casefold() in {"sim", "s", "yes", "true", "1"}


def is_http_url(value):
    if not isinstance(value, str):
        return False
    parsed = urlsplit(value.strip())
    return parsed.scheme in {"http", "https"} and bool(parsed.netloc)


def normalized_status(record):
    return str(record.get("status") or "Pendente").strip()


def normalized_round(record):
    value = first_value(record, ("round", "purchaseRound", "rodada"))
    match = re.search(r"(\d+)", str(value or ""))
    if not match:
        return None
    number = int(match.group(1))
    return f"Rodada {number}" if 1 <= number <= 6 else None


def next_round(record):
    current = normalized_round(record)
    if not current:
        return "Rodada 1"
    number = min(int(current.split()[-1]) + 1, 6)
    return f"Rodada {number}"


def validate_record(item_id, record):
    record = record if isinstance(record, dict) else {}
    canonical = canonical_item_id(item_id)
    approved = canonical in APPROVED_ITEM_IDS
    missing = []

    for key, label, aliases, kind in FIELD_RULES:
        value = first_value(record, aliases)
        valid = (
            has_value(value)
            if kind == "value"
            else is_positive(value)
            if kind == "positive"
            else is_http_url(value)
            if kind == "url"
            else is_yes(value)
        )
        if not valid:
            missing.append({"field": key, "label": label})

    status = normalized_status(record)
    status_key = status.casefold()
    receipt_confirmed = is_yes(
        first_value(
            record,
            ("receivedCorrectly", "deliveryConfirmed", "itemDeliveredCorrectly"),
        )
    )
    receipt_pending = status_key in RECEIPT_STATUSES and not receipt_confirmed

    final_documents = []
    if status_key in FINAL_STATUSES:
        document_rules = (
            ("invoiceStored", "Nota fiscal armazenada", ("invoiceStored", "hasOriginDoc")),
            (
                "cardReceiptStored",
                "Comprovante do cartão armazenado",
                ("cardReceiptStored", "hasExtract"),
            ),
            (
                "orderProofStored",
                "Pedido ou print armazenado",
                ("orderProofStored", "hasOrderProof"),
            ),
            ("receiptAttested", "Atesto de recebimento", ("receiptAttested", "hasAteste")),
        )
        if is_capital_item(item_id):
            document_rules += (
                (
                    "patrimonyRegistered",
                    "Registro patrimonial",
                    ("patrimonyRegistered", "hasPatrimony"),
                ),
            )
        for key, label, aliases in document_rules:
            if not is_yes(first_value(record, aliases)):
                final_documents.append({"field": key, "label": label})

    eligible = approved and not missing
    can_keep_status = (
        status_key not in PURCHASE_READY_STATUSES
        or (eligible and not receipt_pending and not final_documents)
    )
    if not approved:
        operational_status = "Não comprar"
    elif not eligible:
        operational_status = "Aguardando solicitante"
    elif receipt_pending:
        operational_status = "Entregue — aguardando conferência"
    elif final_documents:
        operational_status = "Conferido — prestação pendente"
    elif status_key in {"planejado", "pendente", "cotando", "aguardando solicitante"}:
        operational_status = "Validado"
    else:
        operational_status = status

    return {
        "itemId": str(item_id),
        "canonicalItemId": canonical,
        "approved": approved,
        "eligibleForPurchase": eligible,
        "statusRequested": status,
        "statusAllowed": can_keep_status,
        "operationalStatus": operational_status,
        "assignedRound": normalized_round(record),
        "pendingForRound": next_round(record) if not eligible else None,
        "missingFields": missing,
        "receiptConfirmationPending": receipt_pending,
        "missingFinalDocuments": final_documents,
    }


def validate_payload(payload):
    state = payload.get("state", {}) if isinstance(payload, dict) else {}
    purchases = state.get("purchases", {}) if isinstance(state, dict) else {}
    if isinstance(purchases, list):
        purchases = {
            entry.get("id"): entry.get("progress") or entry.get("record") or {}
            for entry in purchases
            if isinstance(entry, dict) and entry.get("id")
        }
    if not isinstance(purchases, dict):
        raise ValueError("O campo state.purchases deve ser um objeto ou uma lista.")

    reports = [
        validate_record(item_id, record) for item_id, record in purchases.items()
    ]
    registered = {
        report["canonicalItemId"]
        for report in reports
        if report["canonicalItemId"] in APPROVED_ITEM_IDS
    }
    eligible = sum(report["eligibleForPurchase"] for report in reports)
    blocked_transitions = sum(not report["statusAllowed"] for report in reports)
    unregistered = len(APPROVED_ITEM_IDS - registered)
    return {
        "workflowVersion": WORKFLOW_VERSION,
        "projectItemCount": len(APPROVED_ITEM_IDS),
        "registeredItemCount": len(registered),
        "unregisteredItemCount": unregistered,
        "eligibleItemCount": eligible,
        "pendingItemCount": len(APPROVED_ITEM_IDS) - eligible,
        "blockedStatusCount": blocked_transitions,
        "items": reports,
    }


def annotate_payload(payload):
    if not isinstance(payload, dict):
        raise ValueError("O save deve ser um objeto JSON.")
    result = copy.deepcopy(payload)
    report = validate_payload(result)
    result["workflow"] = {
        "version": WORKFLOW_VERSION,
        "validatedAtSave": True,
        "summary": {key: value for key, value in report.items() if key != "items"},
        "items": {item["itemId"]: item for item in report["items"]},
    }
    return result, report


def safe_file_path(base_dir, relative_path):
    base = Path(base_dir).resolve()
    relative = Path(unquote(str(relative_path or "")).replace("\\", "/"))
    if relative.is_absolute():
        return None
    candidate = (base / relative).resolve()
    try:
        candidate.relative_to(base)
    except ValueError:
        return None
    return candidate


def write_text_atomic(path, content):
    temporary = path.with_suffix(f"{path.suffix}.tmp")
    temporary.write_text(content, encoding="utf-8")
    temporary.replace(path)


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        origin = self.headers.get("Origin")
        allowed_origins = {
            "http://127.0.0.1:8000",
            "http://localhost:8000",
        }
        if origin in allowed_origins:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/api/load":
            self.load_state()
            return
        if path in {"/api/workflow", "/api/rounds"}:
            self.workflow_status()
            return
        super().do_GET()

    def do_POST(self):
        path = urlsplit(self.path).path
        if path == "/api/save":
            self.save_state()
            return
        if path == "/api/load-manifest":
            self.load_manifest()
            return
        if path == "/api/validate":
            self.validate_state()
            return
        self.send_json({"ok": False, "error": "Rota não encontrada."}, status=404)

    def read_json(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError as error:
            raise ValueError("Content-Length inválido.") from error
        if length <= 0:
            raise ValueError("Corpo JSON não informado.")
        if length > MAX_REQUEST_BYTES:
            raise ValueError("Envio excede o limite de 100 MB.")
        try:
            return json.loads(self.rfile.read(length).decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError) as error:
            raise ValueError("JSON inválido.") from error

    def save_state(self):
        try:
            payload = self.read_json()
            payload, validation = annotate_payload(payload)
            state = payload.get("state", {})
            purchases = state.get("purchases", {}) if isinstance(state, dict) else {}
            if not isinstance(purchases, dict):
                purchases = {}

            SAVE_DIR.mkdir(exist_ok=True)
            FILES_DIR.mkdir(exist_ok=True)

            files_written = 0
            for item_id, record in purchases.items():
                if not isinstance(record, dict):
                    continue
                quotes = record.get("quotes") or {}
                if not isinstance(quotes, dict):
                    continue
                for slot_key, file_meta in list(quotes.items()):
                    if not isinstance(file_meta, dict):
                        continue
                    data_url = file_meta.get("dataUrl")
                    original_name = file_meta.get("name")
                    if not data_url or not original_name:
                        continue

                    filename = (
                        f"{safe_name(item_id)}_{safe_name(slot_key)}_"
                        f"{safe_name(original_name)}"
                    )
                    target = FILES_DIR / filename
                    target.write_bytes(data_url_to_bytes(data_url))
                    files_written += 1

                    file_meta.pop("dataUrl", None)
                    file_meta["relativePath"] = f"arquivos/{filename}"

            payload["storage"] = "server-folder"
            payload["saveDirectory"] = str(SAVE_DIR)
            payload["savedAt"] = payload.get("savedAt") or datetime.now(
                timezone.utc
            ).isoformat()
            serialized = json.dumps(payload, ensure_ascii=False, indent=2)
            write_text_atomic(SAVE_JSON, serialized)
            write_text_atomic(SAVE_MANIFEST, serialized)

            self.send_json(
                {
                    "ok": True,
                    "directory": str(SAVE_DIR),
                    "stateFile": str(SAVE_MANIFEST),
                    "filesWritten": files_written,
                    "validation": validation,
                }
            )
        except (OSError, ValueError) as error:
            self.send_json({"ok": False, "error": str(error)}, status=400)

    def validate_state(self):
        try:
            payload = self.read_json()
            validation = validate_payload(payload)
            self.send_json(
                {
                    "ok": True,
                    "validation": validation,
                    "fields": WORKFLOW_FIELDS,
                    "rounds": ROUNDS,
                }
            )
        except ValueError as error:
            self.send_json({"ok": False, "error": str(error)}, status=400)

    def load_state(self):
        state_path = SAVE_MANIFEST if SAVE_MANIFEST.exists() else SAVE_JSON
        if not state_path.exists():
            self.send_json(
                {"ok": False, "error": f"Save não encontrado em {state_path}"},
                status=404,
            )
            return

        try:
            payload = json.loads(state_path.read_text(encoding="utf-8"))
            payload, files_loaded = self.hydrate_payload(payload, state_path.parent)
            payload["loadedFrom"] = str(state_path)
            payload["filesLoaded"] = files_loaded
            self.send_json(
                {
                    "ok": True,
                    "payload": payload,
                    "directory": str(state_path.parent),
                    "filesLoaded": files_loaded,
                    "validation": validate_payload(payload),
                }
            )
        except (OSError, ValueError, json.JSONDecodeError) as error:
            self.send_json({"ok": False, "error": str(error)}, status=500)

    def load_manifest(self):
        try:
            payload = self.read_json()
            payload, files_loaded = self.hydrate_payload(payload, SAVE_DIR)
            payload["loadedFrom"] = str(SAVE_MANIFEST)
            payload["filesLoaded"] = files_loaded
            self.send_json(
                {
                    "ok": True,
                    "payload": payload,
                    "directory": str(SAVE_DIR),
                    "filesLoaded": files_loaded,
                    "validation": validate_payload(payload),
                }
            )
        except (OSError, ValueError) as error:
            self.send_json({"ok": False, "error": str(error)}, status=400)

    def workflow_status(self):
        payload = {"state": {"purchases": {}}}
        if SAVE_MANIFEST.exists() or SAVE_JSON.exists():
            state_path = SAVE_MANIFEST if SAVE_MANIFEST.exists() else SAVE_JSON
            try:
                payload = json.loads(state_path.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError):
                pass
        self.send_json(
            {
                "ok": True,
                "workflowVersion": WORKFLOW_VERSION,
                "fields": WORKFLOW_FIELDS,
                "rounds": ROUNDS,
                "validation": validate_payload(payload),
            }
        )

    def hydrate_payload(self, payload, base_dir):
        purchases = payload.get("state", {}).get("purchases", {})
        if not isinstance(purchases, dict):
            return payload, 0
        files_loaded = 0

        for record in purchases.values():
            if not isinstance(record, dict):
                continue
            quotes = record.get("quotes") or {}
            if not isinstance(quotes, dict):
                continue
            for file_meta in quotes.values():
                if not isinstance(file_meta, dict):
                    continue
                relative_path = file_meta.get("relativePath")
                if not relative_path:
                    continue
                file_path = safe_file_path(base_dir, relative_path)
                if not file_path or not file_path.exists() or not file_path.is_file():
                    continue
                mime_type = file_meta.get("type") or mimetypes.guess_type(
                    file_path.name
                )[0]
                file_meta["dataUrl"] = file_to_data_url(file_path, mime_type)
                files_loaded += 1

        return payload, files_loaded

    def send_json(self, value, status=200):
        body = json.dumps(value, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def main():
    os.chdir(ROOT)
    server = ThreadingHTTPServer(("127.0.0.1", 8000), Handler)
    print("Abra no navegador: http://127.0.0.1:8000/index.html")
    print(f"Save será gravado em: {SAVE_DIR}")
    print("Fluxo de rodadas disponível em: http://127.0.0.1:8000/api/workflow")
    server.serve_forever()


if __name__ == "__main__":
    main()
