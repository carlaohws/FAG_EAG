const STORAGE_KEY = "fagCompras2026.ag.v1";
const SAVE_FILE_VERSION = 3;
const SAVE_FOLDER_PICKER_ID = "fag-compras-2026-save-folder";
const ATTACHMENT_DB_NAME = "fagCompras2026.anexos";
const ATTACHMENT_STORE = "quotes";
const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
const QUOTE_SLOTS = [
  { key: "main", label: "Orçamento principal" },
  { key: "quote2", label: "Orçamento 2" },
  { key: "quote3", label: "Orçamento 3" }
];

const STATUS = [
  { id: "planejado", label: "Pendente" },
  { id: "cotando", label: "Aguardando solicitante" },
  { id: "pronto", label: "Validado" },
  { id: "comprado", label: "Comprado" },
  { id: "recebido", label: "Entregue" },
  { id: "conferido", label: "Conferido" },
  { id: "prestado", label: "Finalizado" }
];

const STATUS_ORDER = STATUS.reduce((acc, item, index) => {
  acc[item.id] = index;
  return acc;
}, {});

const PROJECT_DEFAULTS = {
  course: "Engenharia Agrícola - Campus Jandaia do Sul",
  holder: "Douglas Soares de Oliveira",
  seiProcess: "23075.015822/2026-64",
  executionStart: "2026-05-29",
  accountabilityDue: "2026-12-01",
  cardReleased: false,
  passwordRegistered: false,
  internetAuthorized: false,
  internationalAuthorized: false,
  quoteThreshold: ""
};

const SOURCES = [
  "SEI_8700647_Edital_02_2026__5_.pdf",
  "Manual Cartão Fomento UFPR 30-03-2026 2.pdf",
  "Proposta_Projeto_FAG_Anexo_I_LCE_V2_assinado_assinado (1).pdf"
];

function makeItem(id, type, name, quantity, estimated, group, justification) {
  return { id, type, name, quantity, estimated, group, justification };
}

const APPROVED_ITEMS = [
  makeItem("C001", "custeio", "Serviço técnico especializado de montagem e regulagem de conjunto temporário para práticas de irrigação em área experimental", 1, 6500.0, "Maycon", "Serviço especializado para montagem, regulagem e testes operacionais de conjunto temporário utilizado nas atividades práticas das disciplinas JAG019A, JAG030A e JAG054A, apoiando demonstrações, operação de sistemas e análises de desempenho hidráulico em área experimental."),
  makeItem("C002", "custeio", "Serviço de adequação operacional de pontos de conexão hidráulica existentes para uso didático temporário", 1, 5000.0, "Maycon", "Serviço de adequação operacional de pontos de conexão hidráulica existentes, destinado ao uso didático temporário nas disciplinas JAG019A, JAG030A e JAG054A, permitindo diferentes arranjos práticos sem modificação estrutural permanente."),
  makeItem("C003", "custeio", "Materiais consumíveis de vedação, fixação e acabamento para montagem hidráulica temporária", "1 lote", 3500.0, "Maycon", "Materiais consumíveis necessários à montagem, regulagem, manutenção e desmontagem de conjuntos temporários utilizados nas práticas das disciplinas JAG019A, JAG030A e JAG054A."),
  makeItem("C004", "custeio", "Caixa acrílica tipo Gerbox (11 x 11 x 3,5 cm)", "100 un.", 3500.0, "Adriano", "Condução de experimentos, tanto de pesquisa quanto de aulas práticas na disciplina de entomologia."),
  makeItem("C005", "custeio", "Acetato de Etila Pa Acs (frasco de 1 L)", 1, 100.0, "Adriano", "Reagente para sacrifício de insetos"),
  makeItem("C006", "custeio", "Placa de Petri de Vidro (100 x 20 mm)", 50, 900.0, "Adriano", "Condução de experimentos, tanto de pesquisa quanto de aulas práticas na disciplina de entomologia."),
  makeItem("C007", "custeio", "Placa de Petri de Vidro (60 x 15 mm)", 50, 500.0, "Adriano", "Condução de experimentos, tanto de pesquisa quanto de aulas práticas na disciplina de entomologia."),
  makeItem("C008", "custeio", "Tubo para Centrífuga Tipo Falcon 50ml (Pacote Com 50 Unidades)", "2 pacotes", 100.0, "Adriano", "Acondicionamento de insetos coletados em campo."),
  makeItem("C009", "custeio", "Álcool Etílico Hidratado 70% (galão de 5 L)", 2, 120.0, "Adriano", "Acondicionamento de insetos coletados em campo."),
  makeItem("C010", "custeio", "Alfinete entomológico nº 04 - 40 x 0,55 mm (pacote com 100 unidades)", 1, 60.0, "Adriano", "Montagem de insetos."),
  makeItem("C011", "custeio", "Alfinete entomológico nº 02 - 40 x 0,45 (pacote com 100 unidades)", 1, 60.0, "Adriano", "Montagem de insetos."),
  makeItem("C012", "custeio", "Alfinete entomológico micro - 15 x 0,20 (pacote com 100 unidades)", 1, 50.0, "Adriano", "Montagem de insetos."),
  makeItem("C013", "custeio", "Clorofórmio Pa 1L (frasco de 1 L)", 1, 100.0, "Adriano", "Reagente para conservação de insetos"),
  makeItem("C014", "custeio", "Formaldeído 37% Pa (frasco de 1 L)", 1, 70.0, "Adriano", "Reagente para conservação de insetos"),
  makeItem("C015", "custeio", "Bandeja plástica (28 x 42 x 7 cm)", 5, 225.0, "Adriano", "Utilizado em aula prática para triagem de material coletado a campo."),
  makeItem("C016", "custeio", "Proveta Graduada de Plástico 50 ml", 2, 40.0, "Adriano", "Utilizado no preparo de soluções"),
  makeItem("C017", "custeio", "Proveta Graduada de Plástico 500 ml", 2, 80.0, "Adriano", "Utilizado no preparo de soluções"),
  makeItem("C018", "custeio", "Béqueres graduados de plástico 250 ml", 2, 20.0, "Adriano", "Utilizado no preparo de soluções"),
  makeItem("C019", "custeio", "Béqueres graduados de plástico 1000 ml", 2, 60.0, "Adriano", "Utilizado no preparo de soluções"),
  makeItem("C020", "custeio", "Pisseta Graduada Com Bico Curvo 90º (500 ml)", 8, 80.0, "Adriano", "Utilizado em aula prática para triagem de material coletado a campo."),
  makeItem("C021", "custeio", "Pacote de papel hidrossensível", 3, 696.0, "Marcelo", "Os papeis hidrossesíveis serão utilizados nas práticas de avaliação da qualidade de pulverização da disciplina de JAG013A Máquinas e Implementos Agrícolas."),
  makeItem("C022", "custeio", "KIT 4 BATERIAS PULSE 12V 15AH", 1, 800.0, "Marcelo", "As baterias serão utilizadas em um protótipo de uma máquina manual de derriça de café elétrica. O protótipo será utilizado em práticas extensionistas da disciplina de Projeto Integrado de Máquinas (JAG056A)"),
  makeItem("C023", "custeio", "Controlador De Velocidade De Motor Pwm 20a 500 Watts", 3, 225.0, "Marcelo", "Os Circuitos eletrônicos para controle de velocidade em motores de corrente contínua. Os circuitos serão utilizados em uma montagem de bancada para o controle de velocidade de motores que acionam dosador de sementes, adubo, esteira de sementes. As bancadas didáticas estão sendo montadas para as aulas sobre semeadoras da disciplina de Máquinas e Implementos Agrícolas (JAG013A)"),
  makeItem("C024", "custeio", "Caixa de Ferramenta Sanfonada com 68 Peças", 1, 770.0, "Marcelo", "As ferramentas serão utilizadas no auxílio em atividades da disciplina de Máquinas e Implementos (JAG013A) e Projeto de Máquinas (JAG035A). Na disciplina de projeto de Máquinas os alunos realizam a construção de um protótipo de sistema de transmissão. Nesse caso, eles precisam de ferramentas diversas (chaves de boca, chaves allen, chaves de fenda, alicates, etc.) para a montagem dos protótipos."),
  makeItem("C025", "custeio", "Jogo de Chaves Combinadas 6 à 22mm com 12 Peças", 1, 115.0, "Marcelo", "As ferramentas serão utilizadas no auxílio em atividades da disciplina de Máquinas e Implementos (JAG013A) e Projeto de Máquinas (JAG035A). Na disciplina de projeto de Máquinas os alunos realizam a construção de um protótipo de sistema de transmissão. Nesse caso, eles precisam de ferramentas diversas (chaves de boca, chaves allen, chaves de fenda, alicates, etc.) para a montagem dos protótipos."),
  makeItem("C026", "custeio", "Trena De Aço 5 m X 19 mm", 4, 68.0, "Marcelo", "As trenas serão utilizadas no auxílio em atividades da disciplina de Máquinas e Implementos (JAG013A). As trenas são utilizadas em diversas atividades, como exemplo, os alunos utilizam em medidas da qualidade de semeadura mecanizada: distância de passada da máquina, distânica entrelinhas, distância entre as sementes distribuídas, profundidade de sementes."),
  makeItem("C027", "custeio", "Jogo De Chaves De Fenda Philips E Bits", 1, 100.0, "Marcelo", "As ferramentas serão utilizadas no auxílio em atividades da disciplina de Máquinas e Implementos (JAG013A) e Projeto de Máquinas (JAG035A). Na disciplina de projeto de Máquinas os alunos realizam a construção de um protótipo de sistema de transmissão. Nesse caso, eles precisam de ferramentas diversas (chaves de boca, chaves allen, chaves de fenda, alicates, etc.) para a montagem dos protótipos."),
  makeItem("C028", "custeio", "Paquímetro Universal Analógico em Aço 150mm", 4, 240.0, "Marcelo", "O instrumento de medida será utilizado em atividades da disciplina de Projeto de Máquinas (JAG035A) e Elemento de Máquinas (JAG023A). Na disciplina de Elemento de Máquinas (JAG023A), por exemplo, os alunos tomam as medidas de compomentes de máquinas para a reconstrução dos elementos em software de desenho 3D."),
  makeItem("C029", "custeio", "Cachimbo coletor de solos em pvc - 1,0 ml, ma Tecnal te-070.", 1, 175.0, "Gustavo", "Instrumendo de medida e coleta de solo para determinação de materia organia"),
  makeItem("C030", "custeio", "Cachimbo coletor de solos em pvc - 5,0 ml, ma Tecnal te-070/5.", 1, 175.0, "Gustavo", "Instrumento de medida e coleta de solo para determinação de pH"),
  makeItem("C031", "custeio", "Cachimbo coletor de solos em pvc - 10,0 ml, ma Tecnal te-070/6.", 1, 175.0, "Gustavo", "Instrumento de medida e coleta de solo para determinação de P, K, Ca e Mg"),
  makeItem("C032", "custeio", "Bandeja de extrações capacidade 30 amostras de 110 ML R-TE-34-B", 3, 600.0, "Gustavo", "Utensílio para suportar copos durante agitação horizontal"),
  makeItem("C033", "custeio", "Hélices de Drones", 8, 2000.0, "Carlos", "Reposição necessária para manter a segurança operacional, o desempenho dos drones e a continuidade das atividades de ensino, pesquisa e extensão em campo."),
  makeItem("C034", "custeio", "Kit Caixa De Pinça De Precisão Antiestática", 1, 60.0, "Carlos", "Necessário para o manuseio seguro e preciso de pequenos componentes eletrônicos e acessórios, auxiliando na manutenção dos equipamentos e reduzindo riscos de danos por contato inadequado ou descarga eletrostática."),
  makeItem("C035", "custeio", "Kit de pincéis antiestáticos", 1, 60.0, "Carlos", "Necessário para limpeza segura de sensores, lentes, conectores e componentes eletrônicos, evitando acúmulo de poeira e reduzindo riscos de danos por eletricidade estática durante a manutenção dos equipamentos."),
  makeItem("C036", "custeio", "Cimento", 10, 500.0, "Justi", "Item necessário para aulas práticas de Tecnologia dos Materiais de Construção"),
  makeItem("C037", "custeio", "Brita 1 ou 2", "2 m³", 400.0, "Justi", "Item necessário para aulas práticas de Tecnologia dos Materiais de Construção"),
  makeItem("C038", "custeio", "Areia média", "2 m³", 400.0, "Justi", "Item necessário para aulas práticas de Tecnologia dos Materiais de Construção"),
  makeItem("C039", "custeio", "Placa Chapa MDF Cru 6 mm 100x62cm", 5, 425.0, "Marcelo", "O Material será utilizado na construção de protótipos. A atividade é realizada pelos alunos da disciplina de Projeto de Máquinas (JAG035A). As chapas são utilizadas principalmente na estrutura (chassi) dos protótipos."),
  makeItem("C040", "custeio", "Arame Mig 0,8mm Bobina 5kg", 2, 340.0, "Marcelo", "O Material será utilizado na construção de protótipos. A atividade é realizada pelos alunos da disciplina de Projeto de Máquinas (JAG035A). O arame de solda é usado para soldagem da estrutura (chassi) dos protótipos."),
  makeItem("C041", "custeio", "Recarga de um cilindro de Argônio (Ar) e um cilindro de Dióxido de carbono (CO₂) para solda MIG. Cada um com 0,6 m³, 200 bar de pressão.", 1, 350.0, "Marcelo", "O equipamento de solda MIG está parado por falta de recarga dos dois cilíndros. A solda MIG é utilizada na demonstração de prática na disciplina de Elemento de Máquinas (JAG023A). A solda MIG também é utilizada na construção de protótipos de Projetos de Máquinas (JAG035A)."),
  makeItem("C042", "custeio", "Vasos Plásticos Pretos (1 Litro)", 300, 450.0, "José", "Análise de germinação de grãos e sementes sob diferentes condições de secagem e de armazenamento. Avaliação física e fisiológica de grãos"),
  makeItem("C043", "custeio", "Bandejas/Tubetes para Mudas", 70, 350.0, "José", "Análise de germinação de grãos e sementes sob diferentes condições de secagem e de armazenamento. Avaliação física e fisiológica de grãos"),
  makeItem("C044", "custeio", "Substrato Profissional (Saco 45kg)", 5, 425.0, "José", "Análise de germinação de grãos e sementes sob diferentes condições de secagem e de armazenamento. Avaliação física e fisiológica de grãos"),
  makeItem("C045", "custeio", "Sementes de Tomate, Soja, Milho", 3, 270.0, "José", "Análise de germinação de grãos e sementes sob diferentes condições de secagem e de armazenamento. Avaliação física e fisiológica de grãos"),
  makeItem("C046", "custeio", "Disco flap 115mm gramatura 100", 5, 175.0, "Marcelo", "Materiais utilizados para desbaste, acabamento e preparação de superfícies, com diferentes níveis de rugosidade. Permitem a realização de demonstração prática na disciplina de Elemento de Máquinas (JAG023A). Além da utilização na prepação de protórtipos da disciplina de Projeto de Máquinas (JAG035A)."),
  makeItem("C047", "custeio", "Disco flap 7 polegadas gramatura 80", 5, 350.0, "Marcelo", "Materiais utilizados para desbaste, acabamento e preparação de superfícies, com diferentes níveis de rugosidade. Permitem a realização de demonstração prática na disciplina de Elemento de Máquinas (JAG023A). Além da utilização na prepação de protórtipos da disciplina de Projeto de Máquinas (JAG035A)."),
  makeItem("C048", "custeio", "Disco flap 7 polegadas gramatura 200", 5, 350.0, "Marcelo", "Materiais utilizados para desbaste, acabamento e preparação de superfícies, com diferentes níveis de rugosidade. Permitem a realização de demonstração prática na disciplina de Elemento de Máquinas (JAG023A). Além da utilização na prepação de protórtipos da disciplina de Projeto de Máquinas (JAG035A)."),
  makeItem("C049", "custeio", "Disco de lixa 150 mm 8 furos g 100 para roto orbital", 5, 100.0, "Marcelo", "Materiais utilizados para desbaste, acabamento e preparação de superfícies, com diferentes níveis de rugosidade. Permitem a realização de demonstração prática na disciplina de Elemento de Máquinas (JAG023A). Além da utilização na prepação de protórtipos da disciplina de Projeto de Máquinas (JAG035A)."),
  makeItem("K001", "capital", "INCUBADORA TIPO B.O.D. COM FOTOPERÍODO 325 Litros com 4 prateleiras (câmara de germinação de plantas e sementes). Marca: CALTECH. Modelo: EI08F1-F", 1, 5880.0, "Silvia", "Item necessário para condução de experimentos relacionadas às atividades de pesquisa/aulas práticas. A utilização do equipamento é essencial para o controle de temperatura e condições experimentais padronizadas."),
  makeItem("K002", "capital", "Monitor de Bateria Com Shunt Coulômetro Capacidade Bateria Monitor de Tensão Indicador Testador de Bateria", 1, 497.0, "Marcelo", "O monitor será utilizado para a avaliação do consumo de bateria utilizada no fornecimento de energia de protótipos, utilizados em disciplinas de projetos de Máquinas (JAG035A) e Projeto integrado de Máquinas (JAG056A)."),
  makeItem("K003", "capital", "Penetrômetro E Esclerômetro portátil", 1, 200.0, "Marcelo", "O penetrômetor e Esclerômetro portátil será utilizado para avaliar a resistência do solo a penetração na superfície (0 a 30 mm). A avaliação auxilia nas atividades de avaliação da mecanização. A atividade está relacionada ao conteúdo da disciplina de Máquinas e Implementos (JAG013A)."),
  makeItem("K004", "capital", "Medidor De Força Digital", 1, 376.0, "Marcelo", "O medidor será utilizado para medir a força de desprendimento dos frutos de café. Um parâmetro importante para a mecanização da colheita de café. Essa avaliação será realizada em disciplina de Projeto Integrado de Máquinas (JAG056A)"),
  makeItem("K005", "capital", "Motor 12v/ 24v DC 200W Alta Rotação 3000-6000rpm", 1, 175.0, "Marcelo", "O motor será utilizado em um protótipó de uma derriçadora portátil para a colheita de café.  A atividade de montagem será realizada pelos alunos da disciplina de Projeto de Máquinas (JAG035A). A máquina também será utiliizada nas atividades da disciplina extensionista de Projeto Integrado de Máquinas (JAG056A). A atividade extensionista prevê a difusão de novas tecnologias para o pequeno agricultor."),
  makeItem("K006", "capital", "Motor 12v 24v DC 360W Rotação 6000-12000rpm", 1, 175.0, "Marcelo", "O motor será utilizado em um protótipó de uma derriçadora portátil para a colheita de café.  A atividade de montagem será realizada pelos alunos da disciplina de Projeto de Máquinas (JAG035A). A máquina também será utiliizada nas atividades da disciplina extensionista de Projeto Integrado de Máquinas (JAG056A). A atividade extensionista prevê a difusão de novas tecnologias para o pequeno agricultor."),
  makeItem("K007", "capital", "Motor 12v Dc 775 150w Alta Rotação 12000rpm", 1, 125.0, "Marcelo", "O motor será utilizado em um protótipó de uma derriçadora portátil para a colheita de café.  A atividade de montagem será realizada pelos alunos da disciplina de Projeto de Máquinas (JAG035A). A máquina também será utiliizada nas atividades da disciplina extensionista de Projeto Integrado de Máquinas (JAG056A). A atividade extensionista prevê a difusão de novas tecnologias para o pequeno agricultor."),
  makeItem("K008", "capital", "Motobomba de 1 cv monofásica, modelo Autoaspirante, 55  LPM, 4,6 bar", 1, 850.0, "Marcelo", "A motobomba será utilizada em uma bancada didática experimental para pulverização. Atualmentente o Laboratório de Protótipo de Máquinas e Mecanização está com uma bancada de pulverização sem funcionamento por falta de uma motobomba. A bancada tinha sido montada com uma motobomba emprestada. A bancada é utilizada na demonstração dos diferentes tipos de pontas de aplicação em pulverização durante a disciplina de Máquinas e Implementos (JAG0132A)."),
  makeItem("K009", "capital", "Motor Motorredutor Com Redução Dc 12v 60rpm, Torque Max 30 Nm", 1, 400.0, "Marcelo", "O motorredutor será utilizado na montagem de uma bancada didátida de um mecanismo distribuidor de adudo sólido granulado. O Laboratório de Protótipo de Máquinas e Mecanização possui um mecanismo de distribuição de adubo do modelo Jupiter, marca J.Assy. Esse mecanismo precisa de um motor para a montagem e funcionamento. Essa montagem será realizada pelos alunos da disciplina de Projeto de Máquinas (JAG035A). A demonstração da bancada e testes serão realizados pelos alunos da disciplina de Máquinas e Implementos (JAG013A)."),
  makeItem("K010", "capital", "Medidor de pH/MV/Temperatura microprocessado de bancada. Marca Tecnal. R-TEC-7/2-MP", 1, 2030.0, "Gustavo", "Equipamento utilizando para determinação da atividade de H+ em solução solo."),
  makeItem("K011", "capital", "Condutivímetro de bancada", 1, 1100.0, "Silvia", "Equipamento utilizado para determinação da condutividade elétrica, necessário para para monitorar soluções nutritivas, avaliar a salinidade de solos ou substratos e estudar respostas das plantas a estresses como salinidade e déficit hídrico."),
  makeItem("K012", "capital", "Geladeira duplex.", 1, 2433.89, "Renata", "Conservação de amostras para testes de pós-colheita e análises futuras."),
  makeItem("K013", "capital", "Mesa inox", 1, 1215.0, "Renata", "Implementação de novo espaço para o Laboratório de Produção Vegetal.")
];

const CHECKLIST_GROUPS = [
  {
    title: "Preço e vantajosidade",
    items: [
      ["boa-pratica-cotacoes", "Boa prática para este edital", "Como o valor global por coordenação neste edital é de R$ 47.680,49, a exigência formal de três orçamentos tende a não ser acionada pelas compras do plano. Mesmo assim, guarde cotações rápidas, capturas de tela ou justificativas para demonstrar razoabilidade se a UCEO questionar."],
      ["fornecedor-pj", "Fornecedor verificado", "Para serviços, confirme que a contratação é de pessoa jurídica e que não há criação de vínculo empregatício ou pagamento a servidor público."]
    ]
  },
  {
    title: "Nota fiscal e comprovação",
    items: [
      ["alinhamento-nota", "Alinhamento sobre a nota fiscal", "Antes de pagar, confirme com o fornecedor que haverá nota fiscal, cupom fiscal ou recibo emitido por quem forneceu o material ou prestou o serviço."],
      ["titularidade-correta", "Titularidade correta", "Peça emissão preferencialmente em nome da UFPR. Se não for possível, o documento deve sair em nome do portador do cartão. Documento em nome de terceiros não é aceito."],
      ["detalhamento-documento", "Detalhamento completo", "Confira data de emissão, descrição do item ou serviço, quantidade, preço unitário e preço total."]
    ]
  },
  {
    title: "Pagamento e autorizações",
    items: [
      ["condicao-pagamento", "Condição de pagamento", "Certifique-se de que a compra será processada à vista na função crédito, ou por outro meio permitido pelo manual. Não parcele."],
      ["autorizacoes-especificas", "Autorizações específicas", "Materiais químicos controlados exigem autorização prévia da USUP/SULOG. Equipamento com adaptação estrutural ou informática de uso comum pode exigir autorização prévia da PROPLAD."]
    ]
  },
  {
    title: "Após o recebimento",
    items: [
      ["atestar-recebimento", "Atestar o recebimento", "O verso do documento fiscal deve conter o ateste do portador do cartão, confirmando o recebimento do material ou serviço."],
      ["guardar-extrato", "Guardar extrato e comprovantes", "Separe extratos completos das movimentações do cartão e organize tudo em ordem crescente de datas."],
      ["registro-patrimonial", "Registro patrimonial, se capital", "Equipamentos e materiais permanentes precisam de comprovante de registro patrimonial para a prestação de contas."],
      ["saldo-gru", "Saldo remanescente", "Se sobrar saldo, emita e pague GRU com o próprio cartão antes do encerramento da prestação de contas."]
    ]
  }
];

const ACCOUNTABILITY_DOCS = [
  ["Formulário SEI", "CAF: Prestação de Contas do Cartão Fomento UFPR."],
  ["Documentos de origem", "Notas, cupons, recibos ou faturas em ordem cronológica."],
  ["Extratos completos", "Movimentações do cartão em ordem crescente de execução."],
  ["Substituições e ajustes", "Demonstrativo quando houver alteração, troca ou ajuste."],
  ["Registro patrimonial", "Obrigatório para material permanente e equipamentos."],
  ["Vantajosidade", "Elementos que comprovem economicidade, razoabilidade e escolha da proposta vantajosa quando necessário."],
  ["GRU quitada", "Obrigatória em caso de devolução de saldo."],
  ["Relatório técnico final", "Resultados e atividades do projeto até o último mês."]
];

const RULE_BLOCKS = [
  {
    title: "Prazos do edital",
    items: [
      "Envio das propostas: 23/03/2026 a 30/04/2026.",
      "Avaliação: 04/05/2026 a 19/05/2026.",
      "Homologação preliminar: 20/05/2026.",
      "Recursos: 20/05/2026 a 25/05/2026.",
      "Resultado final: 28/05/2026.",
      "Execução financeira: a partir de 29/05/2026, conforme emissão e liberação do Cartão Fomento.",
      "Relatório final e prestação de contas: 01/12/2026."
    ]
  },
  {
    title: "Despesas financiáveis",
    items: [
      "Material de consumo: 339030.",
      "Serviços de terceiros pessoa jurídica: 339039.",
      "Equipamentos e material permanente: 449052.",
      "Somente itens relacionados na proposta aprovada e necessários ao desenvolvimento do projeto.",
      "O edital prevalece sobre o manual quando houver conflito."
    ]
  },
  {
    title: "Despesas vedadas",
    items: [
      "Passagens, locomoção, combustível, pedágio, táxi, aplicativo, locação ou uso de veículos para pessoas.",
      "Diárias, ajuda de custo, alimentação, hospedagem e locação de espaços.",
      "Bolsas, auxílio, seguros, multas, despesas médicas, indenizações e verbas trabalhistas.",
      "Reformas ou construções, salvo pequenas adaptações autorizadas previamente pela PROGRAP.",
      "Pagamento a servidor ou empregado público, pessoa física, salários ou complementação salarial.",
      "Contas de rotina, ornamentação, coffee break, shows e manifestações artísticas.",
      "Reembolso antes da liberação do recurso ou após o prazo de utilização."
    ]
  },
  {
    title: "Cartão Fomento",
    items: [
      "Uso pessoal e intransferível do portador.",
      "Compras à vista na função crédito; boletos e transferências conforme regras institucionais.",
      "Compras pela internet e internacionais exigem solicitação prévia quando aplicáveis.",
      "Vedado saque, parcelamento, PIX, pagamento de invoice e pagamento antecipado a fornecedor.",
      "Perda, roubo, fraude ou furto exigem contato com a central do banco, BO e comunicação imediata à PROGRAP."
    ]
  }
];

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const dateFormatter = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo" });

let state = loadState();
let activeItemId = null;
let activeQuoteDraft = {};

function loadState() {
  const empty = {
    meta: { ...PROJECT_DEFAULTS },
    purchases: {},
    checklist: {},
    accountability: {}
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return normalizeState(parsed);
  } catch (error) {
    console.warn("Não foi possível carregar dados locais.", error);
    return empty;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateForLocalStorage()));
  } catch (error) {
    console.warn("Não foi possível salvar no armazenamento local.", error);
  }
  const label = document.querySelector("#saveStateLabel");
  if (label) {
    label.textContent = `Salvo ${new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`;
  }
}

function showPageNotice(message) {
  const label = document.querySelector("#saveStateLabel");
  if (label) label.textContent = message;
}

function normalizeState(input) {
  const source = input?.state || input || {};
  let purchases = source.purchases || {};

  if (Array.isArray(purchases)) {
    purchases = purchases.reduce((acc, item) => {
      const id = item.id;
      if (id) acc[id] = item.progress || item.record || {};
      return acc;
    }, {});
  }

  return {
    meta: { ...PROJECT_DEFAULTS, ...(source.meta || {}) },
    purchases,
    checklist: source.checklist || {},
    accountability: source.accountability || {}
  };
}

function cloneState(value = state) {
  return JSON.parse(JSON.stringify(value));
}

function canonicalItemId(itemId) {
  const match = String(itemId || "").toUpperCase().match(/^([CK])(\d{3})$/);
  if (!match) return itemId;
  const number = Number(match[2]) + (match[1] === "K" ? 49 : 0);
  return `FAG-${String(number).padStart(3, "0")}`;
}

function attachmentKey(itemId, slotKey) {
  return `${itemId}:${slotKey}`;
}

function openAttachmentDb() {
  if (!("indexedDB" in window)) return Promise.reject(new Error("IndexedDB indisponível"));
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(ATTACHMENT_DB_NAME, 1);
    request.addEventListener("upgradeneeded", () => {
      if (!request.result.objectStoreNames.contains(ATTACHMENT_STORE)) {
        request.result.createObjectStore(ATTACHMENT_STORE);
      }
    });
    request.addEventListener("success", () => resolve(request.result));
    request.addEventListener("error", () => reject(request.error));
  });
}

async function attachmentDbAction(mode, key, value) {
  const db = await openAttachmentDb();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(ATTACHMENT_STORE, mode);
      const store = transaction.objectStore(ATTACHMENT_STORE);
      const request = value === undefined ? store.get(key) : value === null ? store.delete(key) : store.put(value, key);
      request.addEventListener("success", () => resolve(request.result));
      request.addEventListener("error", () => reject(request.error));
    });
  } finally {
    db.close();
  }
}

async function persistRecordAttachments(itemId, quotes = {}) {
  if (!("indexedDB" in window)) return;
  for (const slot of QUOTE_SLOTS) {
    const file = quotes?.[slot.key];
    const key = attachmentKey(itemId, slot.key);
    if (file?.dataUrl) {
      await attachmentDbAction("readwrite", key, file);
    } else if (!file?.name) {
      await attachmentDbAction("readwrite", key, null);
    }
  }
}

async function removeRecordAttachments(itemId) {
  if (!("indexedDB" in window)) return;
  await Promise.all(QUOTE_SLOTS.map(slot => attachmentDbAction("readwrite", attachmentKey(itemId, slot.key), null)));
}

async function hydrateAttachmentsFromDb() {
  if (!("indexedDB" in window)) return;
  for (const [itemId, record] of Object.entries(state.purchases || {})) {
    record.quotes ||= {};
    for (const slot of QUOTE_SLOTS) {
      try {
        const stored = await attachmentDbAction("readonly", attachmentKey(itemId, slot.key));
        if (stored?.dataUrl) record.quotes[slot.key] = stored;
      } catch (error) {
        console.warn("Não foi possível restaurar um orçamento salvo no navegador.", error);
      }
    }
  }
}

function stateForLocalStorage() {
  const copy = cloneState();
  Object.values(copy.purchases || {}).forEach(record => {
    if (!record.quotes) return;
    QUOTE_SLOTS.forEach(slot => {
      const file = record.quotes?.[slot.key];
      if (file?.dataUrl) {
        record.quotes[slot.key] = {
          ...file,
          dataUrl: "",
          storedInBrowser: true
        };
      }
    });
  });
  return copy;
}

function stateForFolderSave() {
  const copy = cloneState();
  Object.entries(copy.purchases || {}).forEach(([itemId, record]) => {
    if (!record.quotes) return;
    QUOTE_SLOTS.forEach(slot => {
      const file = record.quotes?.[slot.key];
      if (!file?.name) return;
      const filename = quoteStorageName(itemId, slot.key, file.name);
      record.quotes[slot.key] = {
        name: file.name,
        type: file.type || "application/octet-stream",
        size: file.size || 0,
        lastModified: file.lastModified || null,
        uploadedAt: file.uploadedAt || null,
        relativePath: `arquivos/${filename}`
      };
    });
  });
  return copy;
}

function money(value) {
  return currency.format(Number(value) || 0);
}

function byId(id) {
  return document.getElementById(id);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function recordFor(itemId) {
  return state.purchases[itemId] || { status: "planejado" };
}

function quoteFileCount(record) {
  return QUOTE_SLOTS.filter(slot => Boolean(record.quotes?.[slot.key]?.name)).length;
}

function quoteFileDataCount(record) {
  return QUOTE_SLOTS.filter(slot => Boolean(record.quotes?.[slot.key]?.dataUrl)).length;
}

function quoteFileName(record, slotKey) {
  return record.quotes?.[slotKey]?.name || "";
}

function renderQuoteNames(record) {
  const names = QUOTE_SLOTS
    .map(slot => quoteFileName(record, slot.key))
    .filter(Boolean);
  return names.length ? names.map(name => escapeHtml(name)).join("<br>") : "-";
}

function formatBytes(bytes) {
  const size = Number(bytes) || 0;
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / 1024 / 1024).toFixed(1)} MB`;
}

function isAllowedQuoteFile(file) {
  const name = file.name.toLowerCase();
  return file.type === "application/pdf" ||
    file.type.startsWith("image/") ||
    /\.(pdf|png|jpe?g|webp|gif|bmp|tiff?)$/.test(name);
}

function sanitizeFilename(value) {
  return String(value || "arquivo")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 120) || "arquivo";
}

function quoteStorageName(itemId, slotKey, originalName) {
  return `${sanitizeFilename(itemId)}_${sanitizeFilename(slotKey)}_${sanitizeFilename(originalName)}`;
}

function dataUrlToBlob(dataUrl) {
  const [header, data] = String(dataUrl).split(",");
  const mime = header.match(/data:([^;]+)/)?.[1] || "application/octet-stream";
  const binary = atob(data || "");
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return new Blob([bytes], { type: mime });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", () => reject(reader.error));
    reader.readAsDataURL(file);
  });
}

function isHttpUrl(value) {
  try {
    const url = new URL(String(value || "").trim());
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function requiredPurchaseFields(record) {
  const fields = [
    ["minimumSpecification", "especificação mínima", Boolean(String(record.minimumSpecification || "").trim())],
    ["quantity", "quantidade", Boolean(String(record.quantity || "").trim())],
    ["primaryLink", "link principal", isHttpUrl(record.primaryLink)],
    ["alternateLink", "link alternativo", isHttpUrl(record.alternateLink)],
    ["amountWithShipping", "valor com frete", Number(record.amountWithShipping) > 0],
    ["supplier", "fornecedor", Boolean(String(record.supplier || "").trim())],
    ["issuesInvoice", "confirmação de nota fiscal", record.issuesInvoice === "Sim"],
    ["cashPurchase", "confirmação de compra à vista", record.cashPurchase === "Sim"],
    ["deliveryLocation", "local de entrega", Boolean(String(record.deliveryLocation || "").trim())],
    ["receivingResponsible", "responsável pela conferência", Boolean(String(record.receivingResponsible || "").trim())]
  ];
  return fields.filter(field => !field[2]);
}

function isPurchaseReady(record) {
  return requiredPurchaseFields(record).length === 0;
}

function isPurchased(record) {
  return STATUS_ORDER[record.status || "planejado"] >= STATUS_ORDER.comprado;
}

function totalBy(type) {
  return APPROVED_ITEMS
    .filter(item => !type || item.type === type)
    .reduce((sum, item) => sum + item.estimated, 0);
}

function paidBy(type) {
  return APPROVED_ITEMS
    .filter(item => !type || item.type === type)
    .reduce((sum, item) => sum + (Number(recordFor(item.id).paidValue) || 0), 0);
}

function getGroups() {
  return Array.from(new Set(APPROVED_ITEMS.map(item => item.group))).sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function renderStatusOptions(selected, includeAll = false) {
  const first = includeAll ? '<option value="todos">Todos</option>' : "";
  return first + STATUS
    .map(status => `<option value="${status.id}" ${selected === status.id ? "selected" : ""}>${status.label}</option>`)
    .join("");
}

function deadlineText(dateValue) {
  if (!dateValue) return "Sem data";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateValue}T00:00:00`);
  const days = Math.ceil((target - today) / 86400000);
  if (days > 1) return `${days} dias restantes`;
  if (days === 1) return "1 dia restante";
  if (days === 0) return "Hoje";
  if (days === -1) return "1 dia em atraso";
  return `${Math.abs(days)} dias em atraso`;
}

function startText(dateValue) {
  if (!dateValue) return "Sem data";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateValue}T00:00:00`);
  const days = Math.ceil((target - today) / 86400000);
  if (days > 1) return `Inicia em ${days} dias`;
  if (days === 1) return "Inicia amanhã";
  if (days === 0) return "Inicia hoje";
  if (days === -1) return "Em andamento há 1 dia";
  return `Em andamento há ${Math.abs(days)} dias`;
}

function dateLabel(dateValue) {
  if (!dateValue) return "-";
  return dateFormatter.format(new Date(`${dateValue}T00:00:00`));
}

function getWarnings(item, record) {
  const warnings = [];
  const threshold = Number(state.meta.quoteThreshold);
  const amount = Number(record.paidValue) || item.estimated;
  const purchased = isPurchased(record);
  const quoteEvidenceCount = Math.max(Number(record.quotesCount || 0), quoteFileCount(record));
  const missingFields = requiredPurchaseFields(record);

  if (missingFields.length) {
    warnings.push(["warn", `Dados pendentes: ${missingFields.map(field => field[1]).join(", ")}.`]);
  }
  if (STATUS_ORDER[record.status || "planejado"] >= STATUS_ORDER.pronto && missingFields.length) {
    warnings.push(["danger", "O item não pode avançar para compra enquanto os dados obrigatórios estiverem incompletos."]);
  }
  if (record.issuesInvoice === "Não") {
    warnings.push(["danger", "O fornecedor informado não emite nota fiscal."]);
  }
  if (record.cashPurchase === "Não") {
    warnings.push(["danger", "O Cartão Pesquisador exige compra à vista."]);
  }
  if (STATUS_ORDER[record.status || "planejado"] >= STATUS_ORDER.recebido && record.receivedCorrectly !== "Sim") {
    warnings.push(["warn", "O recebimento ainda não foi confirmado como correto."]);
  }

  if (purchased && !state.meta.cardReleased) {
    warnings.push(["danger", "Compra marcada como realizada antes de registrar a liberação formal do cartão."]);
  }
  if (purchased && record.documentHolder === "terceiro") {
    warnings.push(["danger", "Documento fiscal em nome de terceiros não é aceito."]);
  }
  if (purchased && !record.hasOriginDoc) {
    warnings.push(["warn", "Documento de origem ainda não foi marcado como anexado."]);
  }
  if (purchased && !record.docNumber) {
    warnings.push(["warn", "Número da nota, cupom ou documento fiscal não informado."]);
  }
  if (purchased && !record.purchaseDate) {
    warnings.push(["warn", "Data da compra não informada."]);
  }
  if (purchased && !record.hasExtract) {
    warnings.push(["warn", "Extrato ou comprovante do cartão ainda não foi separado."]);
  }
  if (purchased && !record.hasAteste) {
    warnings.push(["warn", "Ateste do portador ainda não foi marcado."]);
  }
  if (item.type === "capital" && purchased && !record.hasPatrimony) {
    warnings.push(["warn", "Item de capital exige comprovante de registro patrimonial."]);
  }
  if (threshold > 0 && amount > threshold && quoteEvidenceCount < 3 && !record.hasAdvantage) {
    warnings.push(["warn", "Valor acima do limite configurado para pesquisa de preços sem 3 orçamentos ou vantajosidade marcada."]);
  }
  if (Number(record.paidValue) > item.estimated && !record.hasSubstitution) {
    warnings.push(["warn", "Valor pago acima do estimado sem ajuste/substituição justificado."]);
  }
  return warnings;
}

function renderDashboard() {
  const total = totalBy();
  const paid = paidBy();
  const purchasedCount = APPROVED_ITEMS.filter(item => isPurchased(recordFor(item.id))).length;
  const readyCount = APPROVED_ITEMS.filter(item => isPurchaseReady(recordFor(item.id))).length;
  const pendingItemCount = APPROVED_ITEMS.length - readyCount;
  const progress = APPROVED_ITEMS.length ? Math.round((purchasedCount / APPROVED_ITEMS.length) * 100) : 0;
  const allWarnings = APPROVED_ITEMS.flatMap(item => getWarnings(item, recordFor(item.id)).map(warn => ({ item, warn })));
  const criticalCount = allWarnings.filter(entry => entry.warn[0] === "danger").length;

  byId("dashboard").innerHTML = `
    <div class="metric-grid">
      <article class="metric-card">
        <p class="metric-label">Plano aprovado</p>
        <p class="metric-value">${money(total)}</p>
        <p class="metric-foot">${APPROVED_ITEMS.length} itens na proposta</p>
      </article>
      <article class="metric-card">
        <p class="metric-label">Pago registrado</p>
        <p class="metric-value">${money(paid)}</p>
        <p class="metric-foot">${money(Math.max(total - paid, 0))} saldo estimado</p>
      </article>
      <article class="metric-card">
        <p class="metric-label">Itens comprados</p>
        <p class="metric-value">${purchasedCount}/${APPROVED_ITEMS.length}</p>
        <p class="metric-foot">${progress}% do plano</p>
      </article>
      <article class="metric-card">
        <p class="metric-label">Itens validados</p>
        <p class="metric-value">${readyCount}/${APPROVED_ITEMS.length}</p>
        <p class="metric-foot">${pendingItemCount} aguardando preenchimento · ${criticalCount} alerta(s) crítico(s)</p>
      </article>
    </div>

    <div class="dashboard-grid">
      <div class="panel-block">
        <h3>Execução financeira</h3>
        <div class="progress-track" aria-label="Progresso de compras">
          <div class="progress-bar" style="width:${progress}%"></div>
        </div>
        <div class="split-list">
          <div class="split-row">
            <div><strong>Custeio</strong><span>${money(paidBy("custeio"))} pago de ${money(totalBy("custeio"))}</span></div>
            <span class="badge custeio">339030/339039</span>
          </div>
          <div class="split-row">
            <div><strong>Capital</strong><span>${money(paidBy("capital"))} pago de ${money(totalBy("capital"))}</span></div>
            <span class="badge capital">449052</span>
          </div>
        </div>
      </div>

      <div class="panel-block">
        <h3>Prazos</h3>
        <div class="deadline-row">
          <div><strong>Execução financeira</strong><span>A partir de ${dateLabel(state.meta.executionStart)}</span></div>
          <span class="badge ok">${startText(state.meta.executionStart)}</span>
        </div>
        <div class="deadline-row">
          <div><strong>Prestação de contas</strong><span>${dateLabel(state.meta.accountabilityDue)}</span></div>
          <span class="badge warn">${deadlineText(state.meta.accountabilityDue)}</span>
        </div>
      </div>

      <div class="panel-block">
        <h3>Dados do projeto</h3>
        <div class="settings-grid">
          ${settingsInput("course", "Curso", state.meta.course)}
          ${settingsInput("holder", "Portador", state.meta.holder)}
          ${settingsInput("seiProcess", "Processo SEI", state.meta.seiProcess)}
          ${settingsInput("quoteThreshold", "Limite para alertar 3 orçamentos", state.meta.quoteThreshold, "number")}
          ${settingsInput("executionStart", "Início de execução", state.meta.executionStart, "date")}
          ${settingsInput("accountabilityDue", "Prestação final", state.meta.accountabilityDue, "date")}
        </div>
        <div class="check-grid">
          ${settingsCheck("cardReleased", "Cartão liberado formalmente", state.meta.cardReleased)}
          ${settingsCheck("passwordRegistered", "Senha cadastrada", state.meta.passwordRegistered)}
          ${settingsCheck("internetAuthorized", "Compra pela internet autorizada", state.meta.internetAuthorized)}
          ${settingsCheck("internationalAuthorized", "Compra internacional autorizada", state.meta.internationalAuthorized)}
        </div>
      </div>

      <div class="panel-block">
        <h3>Alertas</h3>
        ${renderWarningDigest(allWarnings)}
      </div>
    </div>
  `;

  document.querySelectorAll("[data-meta-field]").forEach(input => {
    input.addEventListener("input", event => {
      const field = event.currentTarget.dataset.metaField;
      const value = event.currentTarget.type === "checkbox" ? event.currentTarget.checked : event.currentTarget.value;
      state.meta[field] = value;
      saveState();
      renderAll();
    });
  });
}

function settingsInput(field, label, value, type = "text") {
  return `
    <label>
      ${label}
      <input data-meta-field="${field}" type="${type}" value="${escapeHtml(value)}">
    </label>
  `;
}

function settingsCheck(field, label, checked) {
  return `<label><input data-meta-field="${field}" type="checkbox" ${checked ? "checked" : ""}> ${label}</label>`;
}

function renderWarningDigest(entries) {
  if (!entries.length) {
    return '<div class="warning-item ok">Nenhuma pendência detectada nos registros atuais.</div>';
  }
  return entries.slice(0, 8).map(entry => `
    <div class="warning-item ${entry.warn[0] === "danger" ? "danger" : ""}">
      <strong>${escapeHtml(canonicalItemId(entry.item.id))} - ${escapeHtml(entry.item.name)}</strong><br>
      ${escapeHtml(entry.warn[1])}
    </div>
  `).join("") + (entries.length > 8 ? `<div class="empty-state">Mais ${entries.length - 8} pendência(s) na aba Compras.</div>` : "");
}

function renderFilters() {
  byId("groupFilter").innerHTML = '<option value="todos">Todos</option>' + getGroups()
    .map(group => `<option value="${escapeHtml(group)}">${escapeHtml(group)}</option>`)
    .join("");
  byId("statusFilter").innerHTML = renderStatusOptions("todos", true);
}

function getFilteredItems() {
  const term = byId("searchInput").value.trim().toLowerCase();
  const type = byId("typeFilter").value;
  const group = byId("groupFilter").value;
  const status = byId("statusFilter").value;
  const pendingOnly = byId("pendingOnlyFilter").checked;

  return APPROVED_ITEMS.filter(item => {
    const record = recordFor(item.id);
    const haystack = [item.id, item.name, item.group, item.justification, record.supplier, record.docNumber]
      .join(" ")
      .toLowerCase();
    if (term && !haystack.includes(term)) return false;
    if (type !== "todos" && item.type !== type) return false;
    if (group !== "todos" && item.group !== group) return false;
    if (status !== "todos" && (record.status || "planejado") !== status) return false;
    if (pendingOnly && getWarnings(item, record).length === 0) return false;
    return true;
  });
}

function renderPurchaseTable() {
  const rows = getFilteredItems();
  if (!rows.length) {
    byId("purchaseTable").innerHTML = '<div class="empty-state">Nenhum item encontrado.</div>';
    return;
  }

  const htmlRows = rows.map(item => {
    const record = recordFor(item.id);
    const warnings = getWarnings(item, record);
    return `
      <tr>
        <td>
          <div class="item-name">${escapeHtml(item.name)}</div>
          <div class="subtext">${escapeHtml(canonicalItemId(item.id))} · responsável: ${escapeHtml(item.group)}</div>
        </td>
        <td><span class="badge ${item.type}">${item.type}</span></td>
        <td>${item.quantity}</td>
        <td class="money">${money(item.estimated)}</td>
        <td>
          <select class="status-select" data-status-item="${item.id}">
            ${renderStatusOptions(record.status || "planejado")}
          </select>
        </td>
        <td>${escapeHtml(record.round || "-")}</td>
        <td class="money">${record.amountWithShipping ? money(record.amountWithShipping) : "-"}</td>
        <td>
          ${escapeHtml(record.supplier || "-")}
          ${isHttpUrl(record.primaryLink) ? `<div><a class="table-link" href="${escapeHtml(record.primaryLink)}" target="_blank" rel="noopener">Abrir compra</a></div>` : ""}
        </td>
        <td>${quoteFileCount(record)}/3</td>
        <td>
          ${warnings.length ? `<span class="badge ${warnings.some(w => w[0] === "danger") ? "danger" : "warn"}">${warnings.length}</span>` : '<span class="badge ok">0</span>'}
        </td>
        <td class="table-actions">
          <button class="secondary" type="button" data-edit-item="${item.id}">Editar</button>
        </td>
      </tr>
    `;
  }).join("");

  byId("purchaseTable").innerHTML = `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Natureza</th>
            <th>Qtd.</th>
            <th>Estimado</th>
            <th>Status</th>
            <th>Rodada</th>
            <th>Valor c/ frete</th>
            <th>Fornecedor/link</th>
            <th>Orç.</th>
            <th>Pend.</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>${htmlRows}</tbody>
      </table>
    </div>
  `;

  document.querySelectorAll("[data-status-item]").forEach(select => {
    select.addEventListener("change", event => {
      const id = event.currentTarget.dataset.statusItem;
      const record = { ...recordFor(id), status: event.currentTarget.value };
      if (STATUS_ORDER[record.status] >= STATUS_ORDER.pronto && !isPurchaseReady(record)) {
        record.status = "cotando";
        record.round = nextRoundLabel(record.round);
      }
      state.purchases[id] = record;
      saveState();
      renderAll();
      if (record.status === "cotando") {
        showPageNotice(`Item incompleto: encaminhado para ${record.round}`);
      }
    });
  });

  document.querySelectorAll("[data-edit-item]").forEach(button => {
    button.addEventListener("click", event => openItemModal(event.currentTarget.dataset.editItem));
  });
}

function renderChecklist() {
  const total = CHECKLIST_GROUPS.flatMap(group => group.items).length;
  const done = CHECKLIST_GROUPS.flatMap(group => group.items).filter(item => state.checklist[item[0]]).length;
  const progress = total ? Math.round((done / total) * 100) : 0;

  byId("checklistView").innerHTML = `
    <div class="checklist-layout">
      <aside class="panel-block">
        <h3>Conferência geral</h3>
        <div class="progress-track">
          <div class="progress-bar" style="width:${progress}%"></div>
        </div>
        <div class="split-list">
          <div class="split-row">
            <div><strong>${done}/${total}</strong><span>itens marcados</span></div>
            <span class="badge ${progress === 100 ? "ok" : "warn"}">${progress}%</span>
          </div>
          <div class="split-row">
            <div><strong>Regra base</strong><span>Edital específico prevalece sobre o manual.</span></div>
          </div>
          <div class="split-row">
            <div><strong>Documento central</strong><span>NF, cupom ou recibo em nome da UFPR ou do portador, com ateste de recebimento.</span></div>
          </div>
        </div>
      </aside>
      <div>
        ${CHECKLIST_GROUPS.map(group => `
          <section class="checklist-group">
            <h3>${escapeHtml(group.title)}</h3>
            <div class="checklist-items">
              ${group.items.map(item => `
                <label class="checklist-item">
                  <input type="checkbox" data-checklist-id="${item[0]}" ${state.checklist[item[0]] ? "checked" : ""}>
                  <span><strong>${escapeHtml(item[1])}</strong>${escapeHtml(item[2])}</span>
                </label>
              `).join("")}
            </div>
          </section>
        `).join("")}
      </div>
    </div>
  `;

  document.querySelectorAll("[data-checklist-id]").forEach(input => {
    input.addEventListener("change", event => {
      state.checklist[event.currentTarget.dataset.checklistId] = event.currentTarget.checked;
      saveState();
      renderChecklist();
    });
  });
}

function renderAccountability() {
  const purchased = APPROVED_ITEMS
    .filter(item => isPurchased(recordFor(item.id)))
    .sort((a, b) => String(recordFor(a.id).purchaseDate || "9999-99-99").localeCompare(String(recordFor(b.id).purchaseDate || "9999-99-99")));

  const docs = ACCOUNTABILITY_DOCS.map((doc, index) => `
    <label class="checklist-item">
      <input type="checkbox" data-accountability-id="${index}" ${state.accountability[index] ? "checked" : ""}>
      <span><strong>${escapeHtml(doc[0])}</strong>${escapeHtml(doc[1])}</span>
    </label>
  `).join("");

  const rows = purchased.map(item => {
    const record = recordFor(item.id);
    const warnings = getWarnings(item, record);
    return `
      <tr>
        <td>${dateLabel(record.purchaseDate)}</td>
        <td><strong>${escapeHtml(item.id)}</strong><br>${escapeHtml(item.name)}</td>
        <td>${escapeHtml(record.supplier || "-")}</td>
        <td class="money">${record.paidValue ? money(record.paidValue) : "-"}</td>
        <td>${escapeHtml(record.docNumber || "-")}</td>
        <td>${renderQuoteNames(record)}</td>
        <td>${warnings.length ? warnings.map(w => escapeHtml(w[1])).join("<br>") : "OK"}</td>
      </tr>
    `;
  }).join("");

  byId("accountabilityView").innerHTML = `
    <div class="dashboard-grid">
      <section class="panel-block">
        <h3>Documentos obrigatórios</h3>
        <div class="checklist-items">${docs}</div>
      </section>
      <section class="panel-block">
        <h3>Fechamento</h3>
        <div class="split-list">
          <div class="split-row">
            <div><strong>Prestação final</strong><span>${dateLabel(state.meta.accountabilityDue)}</span></div>
            <span class="badge warn">${deadlineText(state.meta.accountabilityDue)}</span>
          </div>
          <div class="split-row">
            <div><strong>Total pago registrado</strong><span>${money(paidBy())}</span></div>
          </div>
          <div class="split-row">
            <div><strong>Saldo estimado</strong><span>${money(Math.max(totalBy() - paidBy(), 0))}</span></div>
          </div>
          <div class="split-row">
            <div><strong>Processo SEI</strong><span>${escapeHtml(state.meta.seiProcess || "-")}</span></div>
          </div>
        </div>
      </section>
    </div>
    <section class="panel-block" style="margin-top:16px">
      <h3>Compras em ordem cronológica</h3>
      ${purchased.length ? `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Data</th>
                <th>Item</th>
                <th>Fornecedor</th>
                <th>Valor</th>
                <th>Documento</th>
                <th>Orçamentos</th>
                <th>Pendências</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      ` : '<div class="empty-state">Nenhuma compra marcada como realizada.</div>'}
    </section>
  `;

  document.querySelectorAll("[data-accountability-id]").forEach(input => {
    input.addEventListener("change", event => {
      state.accountability[event.currentTarget.dataset.accountabilityId] = event.currentTarget.checked;
      saveState();
    });
  });
}

function renderRules() {
  byId("rulesView").innerHTML = `
    <div class="rule-grid">
      ${RULE_BLOCKS.map(block => `
        <section class="rule-block">
          <h3>${escapeHtml(block.title)}</h3>
          <ul>
            ${block.items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </section>
      `).join("")}
      <section class="rule-block">
        <h3>Prestação de contas</h3>
        <ol>
          <li>Usar o mesmo processo SEI da solicitação do Cartão Fomento.</li>
          <li>Anexar formulário CAF de prestação, documentos de origem, extratos, demonstrativos de ajuste, registros patrimoniais, documentos de vantajosidade e GRU quitada quando houver saldo.</li>
          <li>Documentos fiscais devem estar sem rasuras, emitidos pelo fornecedor, com data, detalhamento, quantidade, preço unitário e total.</li>
          <li>O verso do documento deve conter o ateste do beneficiário do cartão.</li>
        </ol>
      </section>
      <section class="rule-block">
        <h3>Arquivos usados</h3>
        <div class="source-list">
          ${SOURCES.map(source => `<span>${escapeHtml(source)}</span>`).join("")}
        </div>
      </section>
    </div>
  `;
}

function openItemModal(itemId) {
  activeItemId = itemId;
  const item = APPROVED_ITEMS.find(entry => entry.id === itemId);
  const record = recordFor(itemId);

  byId("modalNature").textContent = `${canonicalItemId(item.id)} · ${item.type} · responsável: ${item.group}`;
  byId("modalTitle").textContent = item.name;
  byId("modalSummary").innerHTML = `
    <strong>Quantidade aprovada:</strong> ${item.quantity}
    &nbsp; <strong>Valor estimado:</strong> ${money(item.estimated)}
    <br><span class="subtext">${escapeHtml(item.justification)}</span>
  `;
  byId("formStatus").innerHTML = renderStatusOptions(record.status || "planejado");
  byId("formStatus").value = record.status || "planejado";
  byId("formRound").value = record.round ?? "";
  byId("formSpecification").value = record.minimumSpecification ?? "";
  byId("formQty").value = record.quantity ?? item.quantity ?? "";
  byId("formPriority").value = record.priority ?? "";
  byId("formPrimaryLink").value = record.primaryLink ?? "";
  byId("formAlternateLink").value = record.alternateLink ?? "";
  byId("formAmountWithShipping").value = record.amountWithShipping ?? "";
  byId("formIssuesInvoice").value = record.issuesInvoice ?? "";
  byId("formCashPurchase").value = record.cashPurchase ?? "";
  byId("formDeliveryLocation").value = record.deliveryLocation ?? "";
  byId("formReceivingResponsible").value = record.receivingResponsible ?? item.group ?? "";
  byId("formQtyPurchased").value = record.qtyPurchased ?? "";
  byId("formPaidValue").value = record.paidValue ?? "";
  byId("formDate").value = record.purchaseDate ?? "";
  byId("formExpectedDeliveryDate").value = record.expectedDeliveryDate ?? "";
  byId("formReceivedDate").value = record.receivedDate ?? "";
  byId("formReceivedCorrectly").value = record.receivedCorrectly ?? "";
  byId("formSupplier").value = record.supplier ?? "";
  byId("formCnpj").value = record.cnpj ?? "";
  byId("formDocNumber").value = record.docNumber ?? "";
  byId("formDocumentHolder").value = record.documentHolder ?? "";
  byId("formPaymentMethod").value = record.paymentMethod ?? "";
  byId("formQuotesCount").value = record.quotesCount ?? "";
  byId("formHasOriginDoc").checked = Boolean(record.hasOriginDoc);
  byId("formHasExtract").checked = Boolean(record.hasExtract);
  byId("formHasAdvantage").checked = Boolean(record.hasAdvantage);
  byId("formHasAteste").checked = Boolean(record.hasAteste);
  byId("formHasPatrimony").checked = Boolean(record.hasPatrimony);
  byId("formHasPatrimony").disabled = item.type !== "capital";
  byId("formHasSubstitution").checked = Boolean(record.hasSubstitution);
  byId("formNotes").value = record.notes ?? "";
  activeQuoteDraft = cloneState(record.quotes || {});
  renderQuoteUploads();
  renderModalWarnings(item, record);
  byId("itemModal").classList.remove("hidden");
  byId("formStatus").focus();
}

function closeItemModal() {
  byId("itemModal").classList.add("hidden");
  activeItemId = null;
  activeQuoteDraft = {};
}

function renderQuoteUploads() {
  const target = byId("quoteUploadView");
  if (!target) return;

  target.innerHTML = `
    <div class="quote-upload-grid">
      ${QUOTE_SLOTS.map(slot => {
        const file = activeQuoteDraft?.[slot.key];
        const hasData = Boolean(file?.dataUrl);
        return `
          <div class="quote-upload-card">
            <div class="quote-card-head">
              <strong>${escapeHtml(slot.label)}</strong>
              ${file?.name ? '<span class="badge ok">anexado</span>' : '<span class="badge warn">pendente</span>'}
            </div>
            <label class="file-button">
              Selecionar arquivo
              <input type="file" data-quote-slot="${slot.key}" accept="application/pdf,image/*">
            </label>
            ${file?.name ? `
              <div class="file-meta">
                <span title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</span>
                <small>${escapeHtml(file.type || "arquivo")} · ${formatBytes(file.size)}</small>
              </div>
              <div class="quote-actions">
                ${hasData ? `<a class="secondary mini-link" href="${escapeHtml(file.dataUrl)}" download="${escapeHtml(file.name)}" target="_blank" rel="noopener">Abrir/baixar</a>` : '<span class="subtext">Carregue a pasta do save para abrir.</span>'}
                <button class="secondary mini-button" type="button" data-remove-quote="${slot.key}">Remover</button>
              </div>
            ` : '<p class="subtext">PDF, PNG, JPG ou outro formato de imagem.</p>'}
          </div>
        `;
      }).join("")}
    </div>
  `;

  target.querySelectorAll("[data-quote-slot]").forEach(input => {
    input.addEventListener("change", handleQuoteUpload);
  });
  target.querySelectorAll("[data-remove-quote]").forEach(button => {
    button.addEventListener("click", event => {
      const slot = event.currentTarget.dataset.removeQuote;
      delete activeQuoteDraft[slot];
      renderQuoteUploads();
    });
  });
}

async function handleQuoteUpload(event) {
  const input = event.currentTarget;
  const slot = input.dataset.quoteSlot;
  const file = input.files?.[0];
  if (!file) return;

  if (!isAllowedQuoteFile(file)) {
    input.value = "";
    window.alert("Envie apenas arquivo PDF ou imagem.");
    return;
  }
  if (file.size > MAX_ATTACHMENT_BYTES) {
    input.value = "";
    window.alert("Cada orçamento pode ter no máximo 10 MB.");
    return;
  }

  const saveButton = byId("itemSaveBtn");
  const oldText = saveButton.textContent;
  saveButton.disabled = true;
  saveButton.textContent = "Lendo arquivo...";

  try {
    const dataUrl = await readFileAsDataUrl(file);
    activeQuoteDraft[slot] = {
      name: file.name,
      type: file.type || "application/octet-stream",
      size: file.size,
      lastModified: file.lastModified,
      dataUrl,
      uploadedAt: new Date().toISOString()
    };
    renderQuoteUploads();
  } catch (error) {
    console.error(error);
    window.alert("Não foi possível ler o arquivo selecionado.");
  } finally {
    saveButton.disabled = false;
    saveButton.textContent = oldText;
  }
}

function renderModalWarnings(item, record) {
  const warnings = getWarnings(item, record);
  byId("itemWarnings").innerHTML = warnings.length
    ? warnings.map(warn => `<div class="warning-item ${warn[0] === "danger" ? "danger" : ""}">${escapeHtml(warn[1])}</div>`).join("")
    : '<div class="warning-item ok">Registro sem pendências detectadas.</div>';
}

function nextRoundLabel(currentRound) {
  const match = String(currentRound || "").match(/(\d+)/);
  if (!match) return "Rodada 1";
  return `Rodada ${Math.min(Number(match[1]) + 1, 6)}`;
}

async function saveActiveItem(event) {
  event.preventDefault();
  if (!activeItemId) return;
  const item = APPROVED_ITEMS.find(entry => entry.id === activeItemId);
  const record = {
    status: byId("formStatus").value,
    round: byId("formRound").value,
    minimumSpecification: byId("formSpecification").value.trim(),
    quantity: byId("formQty").value.trim(),
    priority: byId("formPriority").value,
    primaryLink: byId("formPrimaryLink").value.trim(),
    alternateLink: byId("formAlternateLink").value.trim(),
    amountWithShipping: byId("formAmountWithShipping").value,
    supplier: byId("formSupplier").value.trim(),
    issuesInvoice: byId("formIssuesInvoice").value,
    cashPurchase: byId("formCashPurchase").value,
    deliveryLocation: byId("formDeliveryLocation").value.trim(),
    receivingResponsible: byId("formReceivingResponsible").value.trim(),
    qtyPurchased: byId("formQtyPurchased").value.trim(),
    paidValue: byId("formPaidValue").value,
    purchaseDate: byId("formDate").value,
    expectedDeliveryDate: byId("formExpectedDeliveryDate").value,
    receivedDate: byId("formReceivedDate").value,
    receivedCorrectly: byId("formReceivedCorrectly").value,
    cnpj: byId("formCnpj").value.trim(),
    docNumber: byId("formDocNumber").value.trim(),
    documentHolder: byId("formDocumentHolder").value,
    paymentMethod: byId("formPaymentMethod").value,
    quotesCount: byId("formQuotesCount").value,
    hasOriginDoc: byId("formHasOriginDoc").checked,
    hasExtract: byId("formHasExtract").checked,
    hasAdvantage: byId("formHasAdvantage").checked,
    hasAteste: byId("formHasAteste").checked,
    hasPatrimony: item.type === "capital" ? byId("formHasPatrimony").checked : false,
    hasSubstitution: byId("formHasSubstitution").checked,
    notes: byId("formNotes").value.trim(),
    quotes: cloneState(activeQuoteDraft || {})
  };

  let validationNotice = "";
  if (STATUS_ORDER[record.status] >= STATUS_ORDER.pronto && !isPurchaseReady(record)) {
    record.status = "cotando";
    record.round = nextRoundLabel(record.round);
    validationNotice = `Item incompleto: mantido em “Aguardando solicitante” para ${record.round}`;
  }

  state.purchases[activeItemId] = record;
  try {
    await persistRecordAttachments(activeItemId, record.quotes);
  } catch (error) {
    console.warn("Não foi possível persistir os anexos no navegador.", error);
    window.alert("Os dados foram salvos, mas os anexos só permanecerão nesta sessão. Baixe o arquivo de dados antes de sair.");
  }
  saveState();
  closeItemModal();
  renderAll();
  if (validationNotice) showPageNotice(validationNotice);
}

async function clearActiveItem() {
  if (!activeItemId) return;
  await removeRecordAttachments(activeItemId).catch(error => console.warn(error));
  delete state.purchases[activeItemId];
  saveState();
  closeItemModal();
  renderAll();
}

function exportCsv() {
  const headers = [
    "id", "natureza", "responsavel_tecnico", "item_aprovado", "quantidade_aprovada", "valor_aprovado",
    "status", "rodada", "prioridade", "especificacao_minima", "quantidade_solicitada",
    "link_principal", "link_alternativo", "valor_com_frete", "fornecedor", "cnpj",
    "emite_nf", "compra_a_vista", "local_entrega", "responsavel_conferencia",
    "quantidade_comprada", "valor_pago", "data_compra", "previsao_entrega",
    "data_recebimento", "entregue_corretamente", "documento", "emitido_em_nome_de",
    "forma_pagamento", "orcamentos",
    "arquivo_orcamento_principal", "arquivo_orcamento_2", "arquivo_orcamento_3",
    "documento_origem", "extrato", "vantajosidade", "ateste", "patrimonio",
    "substituicao", "pendencias", "observacoes"
  ];
  const rows = APPROVED_ITEMS.map(item => {
    const record = recordFor(item.id);
    const warnings = getWarnings(item, record).map(w => w[1]).join(" | ");
    return [
      canonicalItemId(item.id), item.type, item.group, item.name, item.quantity, item.estimated,
      record.status || "planejado", record.round || "", record.priority || "",
      record.minimumSpecification || "", record.quantity || "", record.primaryLink || "",
      record.alternateLink || "", record.amountWithShipping || "", record.supplier || "",
      record.cnpj || "", record.issuesInvoice || "", record.cashPurchase || "",
      record.deliveryLocation || "", record.receivingResponsible || "",
      record.qtyPurchased || "", record.paidValue || "", record.purchaseDate || "",
      record.expectedDeliveryDate || "", record.receivedDate || "", record.receivedCorrectly || "",
      record.docNumber || "", record.documentHolder || "", record.paymentMethod || "",
      record.quotesCount || "", quoteFileName(record, "main"), quoteFileName(record, "quote2"),
      quoteFileName(record, "quote3"), boolText(record.hasOriginDoc), boolText(record.hasExtract),
      boolText(record.hasAdvantage), boolText(record.hasAteste), boolText(record.hasPatrimony),
      boolText(record.hasSubstitution), warnings, record.notes || ""
    ];
  });
  const csv = "\ufeff" + [headers, ...rows].map(row => row.map(csvCell).join(";")).join("\n");
  downloadFile("compras-fag-2026.csv", csv, "text/csv;charset=utf-8");
}

function createSavePayload() {
  return {
    app: "gestao-compras-fag-2026",
    version: SAVE_FILE_VERSION,
    savedAt: new Date().toISOString(),
    storage: "browser",
    state: cloneState(),
    summary: {
      itemCount: APPROVED_ITEMS.length,
      totalEstimated: totalBy(),
      totalPaid: paidBy(),
      quoteFiles: APPROVED_ITEMS.reduce((sum, item) => sum + quoteFileCount(recordFor(item.id)), 0)
    },
    sources: SOURCES
  };
}

function isLocalServerMode() {
  return ["127.0.0.1", "localhost"].includes(location.hostname) && location.port === "8000";
}

async function saveStateToServer() {
  const response = await fetch("/api/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(createSavePayload())
  });
  const result = await response.json();
  if (!response.ok || !result.ok) {
    throw new Error(result.error || "Falha ao salvar pelo servidor local.");
  }
  const label = document.querySelector("#saveStateLabel");
  if (label) {
    label.textContent = `Salvo em save_fag: estado.fagsave + ${result.filesWritten} arquivo(s)`;
  }
}

async function loadStateFromServer() {
  const response = await fetch("/api/load");
  const result = await response.json();
  if (!response.ok || !result.ok) {
    throw new Error(result.error || "Falha ao carregar pelo servidor local.");
  }
  state = normalizeState(result.payload);
  saveState();
  renderAll();
  const label = document.querySelector("#saveStateLabel");
  if (label) {
    label.textContent = `Save carregado de save_fag (${result.filesLoaded} arquivo(s))`;
  }
}

async function loadManifestFromServer(manifest) {
  const response = await fetch("/api/load-manifest", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(manifest)
  });
  const result = await response.json();
  if (!response.ok || !result.ok) {
    throw new Error(result.error || "Falha ao carregar o arquivo .fagsave pelo servidor local.");
  }
  state = normalizeState(result.payload);
  saveState();
  renderAll();
  const label = document.querySelector("#saveStateLabel");
  if (label) {
    label.textContent = `Save .fagsave carregado (${result.filesLoaded} arquivo(s))`;
  }
}

async function writeTextFile(directoryHandle, filename, content) {
  const fileHandle = await directoryHandle.getFileHandle(filename, { create: true });
  if (!fileHandle.createWritable) {
    throw new Error("Este navegador não permite gravar arquivos nessa pasta.");
  }
  const writable = await fileHandle.createWritable();
  await writable.write(content);
  await writable.close();
}

async function writeBlobFile(directoryHandle, filename, blob) {
  const fileHandle = await directoryHandle.getFileHandle(filename, { create: true });
  if (!fileHandle.createWritable) {
    throw new Error("Este navegador não permite gravar arquivos nessa pasta.");
  }
  const writable = await fileHandle.createWritable();
  await writable.write(blob);
  await writable.close();
}

async function ensureDirectoryWritable(directoryHandle) {
  const options = { mode: "readwrite" };
  if (directoryHandle.queryPermission && await directoryHandle.queryPermission(options) === "granted") {
    return;
  }
  if (directoryHandle.requestPermission && await directoryHandle.requestPermission(options) === "granted") {
    return;
  }
  throw new Error("Permissão de escrita negada para a pasta escolhida.");
}

async function getFileFromRelativePath(directoryHandle, relativePath) {
  const parts = String(relativePath || "").split("/").filter(Boolean);
  if (!parts.length) return null;
  let current = directoryHandle;
  for (let index = 0; index < parts.length - 1; index += 1) {
    current = await current.getDirectoryHandle(parts[index]);
  }
  const fileHandle = await current.getFileHandle(parts.at(-1));
  return fileHandle.getFile();
}

async function saveStateFile() {
  const saveButton = byId("saveStateFileBtn");
  const oldText = saveButton.textContent;
  saveButton.disabled = true;
  saveButton.textContent = "Preparando...";

  if (isLocalServerMode()) {
    try {
      await saveStateToServer();
      saveButton.disabled = false;
      saveButton.textContent = oldText;
      return;
    } catch (error) {
      console.warn("Servidor local indisponível; gerando arquivo para download.", error);
    }
  }

  try {
    const payload = createSavePayload();
    const date = new Date().toISOString().slice(0, 10);
    downloadFile(`compras-fag-${date}.fagsave`, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
    const label = document.querySelector("#saveStateLabel");
    if (label) label.textContent = "Arquivo de dados baixado";
  } catch (error) {
    console.error(error);
    window.alert(`Não foi possível gerar o arquivo de dados.\n\n${error?.message || "Erro desconhecido."}`);
  } finally {
    saveButton.disabled = false;
    saveButton.textContent = oldText;
  }
}

async function loadSaveFolder() {
  const loadButton = byId("loadSaveBtn");
  const oldText = loadButton.textContent;
  loadButton.disabled = true;
  loadButton.textContent = "Carregando...";

  if (isLocalServerMode()) {
    try {
      await loadStateFromServer();
    } catch (error) {
      console.error(error);
      window.alert(`Não foi possível carregar de save_fag.\n\n${error?.message || "Erro desconhecido."}`);
    } finally {
      loadButton.disabled = false;
      loadButton.textContent = oldText;
    }
    return;
  }

  if (!window.showDirectoryPicker) {
    byId("loadSaveInput").click();
    loadButton.disabled = false;
    loadButton.textContent = oldText;
    return;
  }

  try {
    const directoryHandle = await window.showDirectoryPicker({
      id: SAVE_FOLDER_PICKER_ID,
      mode: "read"
    });
    const stateFile = await getFileFromRelativePath(directoryHandle, "estado.json");
    const parsed = JSON.parse(await stateFile.text());
    const nextState = normalizeState(parsed);

    for (const record of Object.values(nextState.purchases || {})) {
      if (!record.quotes) continue;
      for (const slot of QUOTE_SLOTS) {
        const fileMeta = record.quotes?.[slot.key];
        if (!fileMeta?.relativePath) continue;
        try {
          const file = await getFileFromRelativePath(directoryHandle, fileMeta.relativePath);
          record.quotes[slot.key] = {
            ...fileMeta,
            name: fileMeta.name || file.name,
            type: fileMeta.type || file.type || "application/octet-stream",
            size: fileMeta.size || file.size,
            lastModified: fileMeta.lastModified || file.lastModified,
            dataUrl: await readFileAsDataUrl(file)
          };
        } catch (error) {
          console.warn(`Arquivo não encontrado: ${fileMeta.relativePath}`, error);
        }
      }
    }

    state = nextState;
    saveState();
    renderAll();
    const label = document.querySelector("#saveStateLabel");
    if (label) label.textContent = "Pasta de save carregada";
  } catch (error) {
    if (error?.name !== "AbortError") {
      console.error(error);
      window.alert("Não foi possível carregar a pasta. Confirme se ela contém estado.json e a subpasta arquivos.");
    }
  } finally {
    loadButton.disabled = false;
    loadButton.textContent = oldText;
  }
}

function loadSaveFile(file) {
  const reader = new FileReader();
  reader.addEventListener("load", async () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (isLocalServerMode()) {
        await loadManifestFromServer(parsed);
      } else {
        const importedState = normalizeState(parsed);
        state = {
          meta: { ...state.meta, ...importedState.meta },
          purchases: { ...state.purchases, ...importedState.purchases },
          checklist: { ...state.checklist, ...importedState.checklist },
          accountability: { ...state.accountability, ...importedState.accountability }
        };
        for (const [itemId, record] of Object.entries(importedState.purchases || {})) {
          await persistRecordAttachments(itemId, record.quotes || {});
        }
        saveState();
        renderAll();
        const label = document.querySelector("#saveStateLabel");
        if (label) label.textContent = `Dados importados e mesclados: ${file.name}`;
      }
    } catch (error) {
      console.error(error);
      window.alert("Não foi possível carregar o save. Verifique se o arquivo é um JSON gerado por este programa.");
    }
  });
  reader.addEventListener("error", () => {
    window.alert("Não foi possível ler o arquivo de save.");
  });
  reader.readAsText(file);
}

function boolText(value) {
  return value ? "sim" : "não";
}

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function renderAll() {
  renderDashboard();
  renderPurchaseTable();
  renderChecklist();
  renderAccountability();
  renderRules();
}

function bindEvents() {
  document.querySelectorAll("[data-tab]").forEach(button => {
    button.addEventListener("click", event => {
      const tab = event.currentTarget.dataset.tab;
      document.querySelectorAll("[data-tab]").forEach(item => item.classList.toggle("active", item.dataset.tab === tab));
      document.querySelectorAll(".tab-panel").forEach(panel => panel.classList.toggle("active", panel.id === tab));
    });
  });

  ["searchInput", "typeFilter", "groupFilter", "statusFilter", "pendingOnlyFilter"].forEach(id => {
    byId(id).addEventListener("input", renderPurchaseTable);
    byId(id).addEventListener("change", renderPurchaseTable);
  });

  byId("resetFiltersBtn").addEventListener("click", () => {
    byId("searchInput").value = "";
    byId("typeFilter").value = "todos";
    byId("groupFilter").value = "todos";
    byId("statusFilter").value = "todos";
    byId("pendingOnlyFilter").checked = false;
    renderPurchaseTable();
  });

  byId("clearChecklistBtn").addEventListener("click", () => {
    state.checklist = {};
    saveState();
    renderChecklist();
  });

  byId("itemForm").addEventListener("submit", saveActiveItem);
  byId("closeModalBtn").addEventListener("click", closeItemModal);
  byId("deleteItemProgressBtn").addEventListener("click", clearActiveItem);
  byId("itemModal").addEventListener("click", event => {
    if (event.target.id === "itemModal") closeItemModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !byId("itemModal").classList.contains("hidden")) {
      closeItemModal();
    }
  });

  byId("exportCsvBtn").addEventListener("click", exportCsv);
  byId("saveStateFileBtn").addEventListener("click", saveStateFile);
  byId("loadSaveBtn").addEventListener("click", () => byId("loadSaveInput").click());
  byId("loadSaveInput").addEventListener("change", event => {
    const file = event.currentTarget.files?.[0];
    if (file) loadSaveFile(file);
    event.currentTarget.value = "";
  });
  byId("printBtn").addEventListener("click", () => window.print());
}

async function init() {
  renderFilters();
  bindEvents();
  await hydrateAttachmentsFromDb();
  renderAll();
}

init().catch(error => {
  console.error("Falha ao iniciar a página.", error);
  renderAll();
});
