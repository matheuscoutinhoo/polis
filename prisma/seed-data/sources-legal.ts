import { DEEPENED_ON, REUSE, type SeedSource } from "./publishers";

const CF_URL = "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm";
const CF_TITLE = "Constituição da República Federativa do Brasil de 1988";

function cf(article: string, anchor: string, scopeNote: string, excerpts: Array<{ locator: string; text: string }>, accessedOn?: string): SeedSource {
  return {
    key: `cf88-art${article}`,
    publisher: "planalto-legislacao",
    title: `${CF_TITLE} · Art. ${article}`,
    url: `${CF_URL}#${anchor}`,
    author: "Assembleia Nacional Constituinte",
    publishedOn: "1988-10-05",
    locator: `art. ${article}`,
    materialType: "ATO_REGISTRO",
    reuseKind: "OFFICIAL_ACT",
    reuseCondition: REUSE.officialAct,
    scopeNote,
    excerpts,
    ...(accessedOn ? { accessedOn } : {}),
  };
}

export const LEGAL_SOURCES: SeedSource[] = [
  cf("1", "art1", "Identifica os fundamentos da República e a origem popular do poder. Não descreve como cada fundamento é aplicado em políticas concretas.", [
    {
      locator: "art. 1º, caput e incisos",
      text: "Art. 1º A República Federativa do Brasil, formada pela união indissolúvel dos Estados e Municípios e do Distrito Federal, constitui-se em Estado Democrático de Direito e tem como fundamentos: I - a soberania; II - a cidadania; III - a dignidade da pessoa humana; IV - os valores sociais do trabalho e da livre iniciativa; V - o pluralismo político.",
    },
    { locator: "art. 1º, parágrafo único", text: "Parágrafo único. Todo o poder emana do povo, que o exerce por meio de representantes eleitos ou diretamente, nos termos desta Constituição." },
  ]),
  cf("2", "art2", "Estabelece os três Poderes da União. Não detalha as competências de cada um.", [
    { locator: "art. 2º", text: "Art. 2º São Poderes da União, independentes e harmônicos entre si, o Legislativo, o Executivo e o Judiciário." },
  ]),
  cf("3", "art3", "Lista os objetivos fundamentais da República. Objetivos constitucionais orientam políticas, mas não indicam por si só quais medidas os alcançam.", [
    {
      locator: "art. 3º",
      text: "Art. 3º Constituem objetivos fundamentais da República Federativa do Brasil: I - construir uma sociedade livre, justa e solidária; II - garantir o desenvolvimento nacional; III - erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais; IV - promover o bem de todos, sem preconceitos de origem, raça, sexo, cor, idade e quaisquer outras formas de discriminação.",
    },
  ]),
  cf("5", "art5", "Lista direitos e garantias individuais. Os trechos selecionados não esgotam o artigo, que tem dezenas de incisos.", [
    {
      locator: "art. 5º, caput",
      text: "Art. 5º Todos são iguais perante a lei, sem distinção de qualquer natureza, garantindo-se aos brasileiros e aos estrangeiros residentes no País a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e à propriedade, nos termos seguintes:",
    },
    { locator: "art. 5º, IV", text: "IV - é livre a manifestação do pensamento, sendo vedado o anonimato;" },
    {
      locator: "art. 5º, VI",
      text: "VI - é inviolável a liberdade de consciência e de crença, sendo assegurado o livre exercício dos cultos religiosos e garantida, na forma da lei, a proteção aos locais de culto e a suas liturgias;",
    },
    {
      locator: "art. 5º, XVI",
      text: "XVI - todos podem reunir-se pacificamente, sem armas, em locais abertos ao público, independentemente de autorização, desde que não frustrem outra reunião anteriormente convocada para o mesmo local, sendo apenas exigido prévio aviso à autoridade competente;",
    },
    { locator: "art. 5º, XXII e XXIII", text: "XXII - é garantido o direito de propriedade; XXIII - a propriedade atenderá a sua função social;" },
    { locator: "art. 5º, LXXIX", text: "LXXIX - é assegurado, nos termos da lei, o direito à proteção dos dados pessoais, inclusive nos meios digitais." },
    { locator: "art. 5º, § 2º", text: "§ 2º Os direitos e garantias expressos nesta Constituição não excluem outros decorrentes do regime e dos princípios por ela adotados, ou dos tratados internacionais em que a República Federativa do Brasil seja parte." },
  ], DEEPENED_ON),
  cf("6", "art6", "Lista os direitos sociais. Não define como cada direito deve ser financiado ou prestado.", [
    {
      locator: "art. 6º, caput",
      text: "Art. 6º São direitos sociais a educação, a saúde, a alimentação, o trabalho, a moradia, o transporte, o lazer, a segurança, a previdência social, a proteção à maternidade e à infância, a assistência aos desamparados, na forma desta Constituição.",
    },
    { locator: "art. 6º, parágrafo único", text: "Parágrafo único. Todo brasileiro em situação de vulnerabilidade social terá direito a uma renda básica familiar, garantida pelo poder público em programa permanente de transferência de renda, cujas normas e requisitos de acesso serão determinados em lei, observada a legislação fiscal e orçamentária." },
  ], DEEPENED_ON),
  cf("14", "art14", "Define as formas de exercício da soberania popular e a obrigatoriedade do voto. Regras detalhadas de eleições estão em lei.", [
    {
      locator: "art. 14, caput",
      text: "Art. 14. A soberania popular será exercida pelo sufrágio universal e pelo voto direto e secreto, com valor igual para todos, e, nos termos da lei, mediante: I - plebiscito; II - referendo; III - iniciativa popular.",
    },
    {
      locator: "art. 14, § 1º",
      text: "§ 1º O alistamento eleitoral e o voto são: I - obrigatórios para os maiores de dezoito anos; II - facultativos para: a) os analfabetos; b) os maiores de setenta anos; c) os maiores de dezesseis e menores de dezoito anos.",
    },
    { locator: "art. 14, § 2º", text: "§ 2º Não podem alistar-se como eleitores os estrangeiros e, durante o período do serviço militar obrigatório, os conscritos." },
    { locator: "art. 14, § 3º, I a V", text: "§ 3º São condições de elegibilidade, na forma da lei: I - a nacionalidade brasileira; II - o pleno exercício dos direitos políticos; III - o alistamento eleitoral; IV - o domicílio eleitoral na circunscrição; V - a filiação partidária;" },
    { locator: "art. 14, § 3º, VI", text: "VI - a idade mínima de: a) trinta e cinco anos para Presidente e Vice-Presidente da República e Senador; b) trinta anos para Governador e Vice-Governador de Estado e do Distrito Federal; c) vinte e um anos para Deputado Federal, Deputado Estadual ou Distrital, Prefeito, Vice-Prefeito e juiz de paz; d) dezoito anos para Vereador." },
    { locator: "art. 14, § 4º", text: "§ 4º São inelegíveis os inalistáveis e os analfabetos." },
  ], DEEPENED_ON),
  cf("17", "art17", "Estabelece a liberdade de criação de partidos e seus limites. Não trata do programa ou da ideologia de partidos específicos.", [
    {
      locator: "art. 17, caput",
      text: "Art. 17. É livre a criação, fusão, incorporação e extinção de partidos políticos, resguardados a soberania nacional, o regime democrático, o pluripartidarismo, os direitos fundamentais da pessoa humana e observados os seguintes preceitos: I - caráter nacional; II - proibição de recebimento de recursos financeiros de entidade ou governo estrangeiros ou de subordinação a estes; III - prestação de contas à Justiça Eleitoral; IV - funcionamento parlamentar de acordo com a lei.",
    },
    { locator: "art. 17, § 1º", text: "§ 1º É assegurada aos partidos políticos autonomia para definir sua estrutura interna e estabelecer regras sobre escolha, formação e duração de seus órgãos permanentes e provisórios e sobre sua organização e funcionamento e para adotar os critérios de escolha e o regime de suas coligações nas eleições majoritárias, vedada a sua celebração nas eleições proporcionais, sem obrigatoriedade de vinculação entre as candidaturas em âmbito nacional, estadual, distrital ou municipal, devendo seus estatutos estabelecer normas de disciplina e fidelidade partidária." },
    { locator: "art. 17, §§ 2º e 3º (caput)", text: "§ 2º Os partidos políticos, após adquirirem personalidade jurídica, na forma da lei civil, registrarão seus estatutos no Tribunal Superior Eleitoral. § 3º Somente terão direito a recursos do fundo partidário e acesso gratuito ao rádio e à televisão, na forma da lei, os partidos políticos que alternativamente:" },
    { locator: "art. 17, § 6º", text: "§ 6º Os Deputados Federais, os Deputados Estaduais, os Deputados Distritais e os Vereadores que se desligarem do partido pelo qual tenham sido eleitos perderão o mandato, salvo nos casos de anuência do partido ou de outras hipóteses de justa causa estabelecidas em lei, não computada, em qualquer caso, a migração de partido para fins de distribuição de recursos do fundo partidário ou de outros fundos públicos e de acesso gratuito ao rádio e à televisão." },
    { locator: "art. 17, § 8º", text: "§ 8º O montante do Fundo Especial de Financiamento de Campanha e da parcela do fundo partidário destinada a campanhas eleitorais, bem como o tempo de propaganda gratuita no rádio e na televisão a ser distribuído pelos partidos às respectivas candidatas, deverão ser de no mínimo 30% (trinta por cento), proporcional ao número de candidatas" },
    { locator: "art. 17, § 9º", text: "§ 9º Dos recursos oriundos do Fundo Especial de Financiamento de Campanha e do fundo partidário destinados às campanhas eleitorais, os partidos políticos devem, obrigatoriamente, aplicar 30% (trinta por cento) em candidaturas de pessoas pretas e pardas" },
  ], DEEPENED_ON),
  cf("18", "art18", "Identifica as esferas da organização brasileira. Não sustenta previsões sobre impactos de uma proposta.", [
    {
      locator: "art. 18, caput",
      text: "Art. 18. A organização político-administrativa da República Federativa do Brasil compreende a União, os Estados, o Distrito Federal e os Municípios, todos autônomos, nos termos desta Constituição.",
    },
    { locator: "art. 18, § 4º", text: "§ 4º A criação, a incorporação, a fusão e o desmembramento de Municípios, far-se-ão por lei estadual, dentro do período determinado por lei complementar federal, e dependerão de consulta prévia, mediante plebiscito, às populações dos Municípios envolvidos, após divulgação dos Estudos de Viabilidade Municipal, apresentados e publicados na forma da lei." },
  ], DEEPENED_ON),
  cf("21", "art21", "Lista competências exclusivas da União. Os trechos selecionados não esgotam o artigo.", [
    {
      locator: "art. 21, I a III",
      text: "Art. 21. Compete à União: I - manter relações com Estados estrangeiros e participar de organizações internacionais; II - declarar a guerra e celebrar a paz; III - assegurar a defesa nacional;",
    },
    { locator: "art. 21, VII", text: "VII - emitir moeda;" },
    { locator: "art. 21, XXVI", text: "XXVI - organizar e fiscalizar a proteção e o tratamento de dados pessoais, nos termos da lei." },
  ], DEEPENED_ON),
  cf("23", "art23", "Lista competências comuns aos entes federativos. Não define a divisão de recursos entre eles.", [
    {
      locator: "art. 23, I e II",
      text: "Art. 23. É competência comum da União, dos Estados, do Distrito Federal e dos Municípios: I - zelar pela guarda da Constituição, das leis e das instituições democráticas e conservar o patrimônio público; II - cuidar da saúde e assistência pública, da proteção e garantia das pessoas portadoras de deficiência;",
    },
    { locator: "art. 23, V e VI", text: "V - proporcionar os meios de acesso à cultura, à educação, à ciência, à tecnologia, à pesquisa e à inovação; VI - proteger o meio ambiente e combater a poluição em qualquer de suas formas;" },
    { locator: "art. 23, parágrafo único", text: "Parágrafo único. Leis complementares fixarão normas para a cooperação entre a União e os Estados, o Distrito Federal e os Municípios, tendo em vista o equilíbrio do desenvolvimento e do bem-estar em âmbito nacional." },
  ], DEEPENED_ON),
  cf("30", "art30", "Lista competências dos municípios. Os trechos selecionados não esgotam o artigo.", [
    {
      locator: "art. 30, I e V",
      text: "Art. 30. Compete aos Municípios: I - legislar sobre assuntos de interesse local; [...] V - organizar e prestar, diretamente ou sob regime de concessão ou permissão, os serviços públicos de interesse local, incluído o de transporte coletivo, que tem caráter essencial;",
    },
    { locator: "art. 30, II", text: "II - suplementar a legislação federal e a estadual no que couber;" },
    { locator: "art. 30, VI e VII", text: "VI - manter, com a cooperação técnica e financeira da União e do Estado, programas de educação infantil e de ensino fundamental; VII - prestar, com a cooperação técnica e financeira da União e do Estado, serviços de atendimento à saúde da população;" },
  ], DEEPENED_ON),
  cf("60", "art60", "Define limites para emendas constitucionais (cláusulas pétreas). Não trata do procedimento completo de votação.", [
    {
      locator: "art. 60, § 4º",
      text: "§ 4º Não será objeto de deliberação a proposta de emenda tendente a abolir: I - a forma federativa de Estado; II - o voto direto, secreto, universal e periódico; III - a separação dos Poderes; IV - os direitos e garantias individuais.",
    },
    { locator: "art. 60, caput", text: "Art. 60. A Constituição poderá ser emendada mediante proposta: I - de um terço, no mínimo, dos membros da Câmara dos Deputados ou do Senado Federal; II - do Presidente da República; III - de mais da metade das Assembléias Legislativas das unidades da Federação, manifestando-se, cada uma delas, pela maioria relativa de seus membros." },
    { locator: "art. 60, § 2º", text: "§ 2º A proposta será discutida e votada em cada Casa do Congresso Nacional, em dois turnos, considerando-se aprovada se obtiver, em ambos, três quintos dos votos dos respectivos membros." },
    { locator: "art. 60, §§ 1º a 3º", text: "§ 1º A Constituição não poderá ser emendada na vigência de intervenção federal, de estado de defesa ou de estado de sítio. § 2º A proposta será discutida e votada em cada Casa do Congresso Nacional, em dois turnos, considerando-se aprovada se obtiver, em ambos, três quintos dos votos dos respectivos membros. § 3º A emenda à Constituição será promulgada pelas Mesas da Câmara dos Deputados e do Senado Federal, com o respectivo número de ordem." },
  ], DEEPENED_ON),
  cf("44", "art44", "Define a composição do Congresso Nacional.", [
    { locator: "art. 44", text: "Art. 44. O Poder Legislativo é exercido pelo Congresso Nacional, que se compõe da Câmara dos Deputados e do Senado Federal. Parágrafo único. Cada legislatura terá a duração de quatro anos." },
  ]),
  cf("45", "art45", "Define a forma de eleição dos deputados federais.", [
    { locator: "art. 45, caput", text: "Art. 45. A Câmara dos Deputados compõe-se de representantes do povo, eleitos, pelo sistema proporcional, em cada Estado, em cada Território e no Distrito Federal." },
    { locator: "art. 45, § 1º", text: "§ 1º O número total de Deputados, bem como a representação por Estado e pelo Distrito Federal, será estabelecido por lei complementar, proporcionalmente à população, procedendo-se aos ajustes necessários, no ano anterior às eleições, para que nenhuma daquelas unidades da Federação tenha menos de oito ou mais de setenta Deputados." },
  ], DEEPENED_ON),
  cf("46", "art46", "Define a forma de eleição e o mandato dos senadores.", [
    {
      locator: "art. 46, caput e § 1º",
      text: "Art. 46. O Senado Federal compõe-se de representantes dos Estados e do Distrito Federal, eleitos segundo o princípio majoritário. § 1º Cada Estado e o Distrito Federal elegerão três Senadores, com mandato de oito anos.",
    },
    { locator: "art. 46, § 2º", text: "§ 2º A representação de cada Estado e do Distrito Federal será renovada de quatro em quatro anos, alternadamente, por um e dois terços." },
    { locator: "art. 46, §§ 2º e 3º", text: "§ 2º A representação de cada Estado e do Distrito Federal será renovada de quatro em quatro anos, alternadamente, por um e dois terços. § 3º Cada Senador será eleito com dois suplentes." },
  ], DEEPENED_ON),
  cf("59", "art59", "Lista os tipos de normas do processo legislativo.", [
    {
      locator: "art. 59",
      text: "Art. 59. O processo legislativo compreende a elaboração de: I - emendas à Constituição; II - leis complementares; III - leis ordinárias; IV - leis delegadas; V - medidas provisórias; VI - decretos legislativos; VII - resoluções.",
    },
  ]),
  cf("61", "art61", "Define quem pode propor leis, inclusive a iniciativa popular.", [
    {
      locator: "art. 61, caput",
      text: "Art. 61. A iniciativa das leis complementares e ordinárias cabe a qualquer membro ou Comissão da Câmara dos Deputados, do Senado Federal ou do Congresso Nacional, ao Presidente da República, ao Supremo Tribunal Federal, aos Tribunais Superiores, ao Procurador-Geral da República e aos cidadãos, na forma e nos casos previstos nesta Constituição.",
    },
    {
      locator: "art. 61, § 2º",
      text: "§ 2º A iniciativa popular pode ser exercida pela apresentação à Câmara dos Deputados de projeto de lei subscrito por, no mínimo, um por cento do eleitorado nacional, distribuído pelo menos por cinco Estados, com não menos de três décimos por cento dos eleitores de cada um deles.",
    },
    { locator: "art. 61, § 1º, II, a e e", text: "§ 1º São de iniciativa privativa do Presidente da República as leis que: [...] II - disponham sobre: a) criação de cargos, funções ou empregos públicos na administração direta e autárquica ou aumento de sua remuneração; [...] e) criação e extinção de Ministérios e órgãos da administração pública, observado o disposto no art. 84, VI;" },
  ], DEEPENED_ON),
  cf("66", "art66", "Define sanção, veto e a apreciação do veto pelo Congresso.", [
    {
      locator: "art. 66, caput e § 1º",
      text: "Art. 66. A Casa na qual tenha sido concluída a votação enviará o projeto de lei ao Presidente da República, que, aquiescendo, o sancionará. § 1º Se o Presidente da República considerar o projeto, no todo ou em parte, inconstitucional ou contrário ao interesse público, vetá-lo-á total ou parcialmente, no prazo de quinze dias úteis, contados da data do recebimento, e comunicará, dentro de quarenta e oito horas, ao Presidente do Senado Federal os motivos do veto.",
    },
    {
      locator: "art. 66, § 4º",
      text: "§ 4º O veto será apreciado em sessão conjunta, dentro de trinta dias a contar de seu recebimento, só podendo ser rejeitado pelo voto da maioria absoluta dos Deputados e Senadores.",
    },
    { locator: "art. 66, §§ 2º e 3º", text: "§ 2º O veto parcial somente abrangerá texto integral de artigo, de parágrafo, de inciso ou de alínea. § 3º Decorrido o prazo de quinze dias, o silêncio do Presidente da República importará sanção." },
    { locator: "art. 66, §§ 5º e 6º", text: "§ 5º Se o veto não for mantido, será o projeto enviado, para promulgação, ao Presidente da República. § 6º Esgotado sem deliberação o prazo estabelecido no § 4º, o veto será colocado na ordem do dia da sessão imediata, sobrestadas as demais proposições, até sua votação final." },
    { locator: "art. 66, § 7º", text: "§ 7º Se a lei não for promulgada dentro de quarenta e oito horas pelo Presidente da República, nos casos dos §§ 3º e 5º, o Presidente do Senado a promulgará, e, se este não o fizer em igual prazo, caberá ao Vice-Presidente do Senado fazê-lo." },
  ], DEEPENED_ON),
  cf("76", "art76", "Define quem exerce o Poder Executivo federal.", [
    { locator: "art. 76", text: "Art. 76. O Poder Executivo é exercido pelo Presidente da República, auxiliado pelos Ministros de Estado." },
  ]),
  cf("84", "art84", "Lista competências do Presidente da República. Os trechos selecionados não esgotam o artigo.", [
    {
      locator: "art. 84, I a V",
      text: "Art. 84. Compete privativamente ao Presidente da República: I - nomear e exonerar os Ministros de Estado; II - exercer, com o auxílio dos Ministros de Estado, a direção superior da administração federal; III - iniciar o processo legislativo, na forma e nos casos previstos nesta Constituição; IV - sancionar, promulgar e fazer publicar as leis, bem como expedir decretos e regulamentos para sua fiel execução; V - vetar projetos de lei, total ou parcialmente;",
    },
    { locator: "art. 84, VI, a", text: "VI - dispor, mediante decreto, sobre: a) organização e funcionamento da administração federal, quando não implicar aumento de despesa nem criação ou extinção de órgãos públicos;" },
    { locator: "art. 84, XIV", text: "XIV - nomear, após aprovação pelo Senado Federal, os Ministros do Supremo Tribunal Federal e dos Tribunais Superiores, os Governadores de Territórios, o Procurador-Geral da República, o presidente e os diretores do Banco Central e outros servidores, quando determinado em lei;" },
    { locator: "art. 84, XXVI", text: "XXVI - editar medidas provisórias com força de lei, nos termos do art. 62;" },
  ], DEEPENED_ON),
  cf("92", "art92", "Lista os órgãos do Poder Judiciário.", [
    {
      locator: "art. 92, I a VII",
      text: "Art. 92. São órgãos do Poder Judiciário: I - o Supremo Tribunal Federal; I-A o Conselho Nacional de Justiça; II - o Superior Tribunal de Justiça; II-A - o Tribunal Superior do Trabalho; III - os Tribunais Regionais Federais e Juízes Federais; IV - os Tribunais e Juízes do Trabalho; V - os Tribunais e Juízes Eleitorais; VI - os Tribunais e Juízes Militares; VII - os Tribunais e Juízes dos Estados e do Distrito Federal e Territórios.",
    },
  ]),
  cf("102", "art102", "Define a competência principal do STF e o julgamento de ações de controle de constitucionalidade.", [
    {
      locator: "art. 102, caput e I, a",
      text: "Art. 102. Compete ao Supremo Tribunal Federal, precipuamente, a guarda da Constituição, cabendo-lhe: I - processar e julgar, originariamente: a) a ação direta de inconstitucionalidade de lei ou ato normativo federal ou estadual e a ação declaratória de constitucionalidade de lei ou ato normativo federal;",
    },
    { locator: "art. 102, I, l", text: "l) a reclamação para a preservação de sua competência e garantia da autoridade de suas decisões;" },
    { locator: "art. 102, I, p", text: "p) o pedido de medida cautelar das ações diretas de inconstitucionalidade;" },
    { locator: "art. 102, § 2º", text: "§ 2º As decisões definitivas de mérito, proferidas pelo Supremo Tribunal Federal, nas ações diretas de inconstitucionalidade e nas ações declaratórias de constitucionalidade produzirão eficácia contra todos e efeito vinculante, relativamente aos demais órgãos do Poder Judiciário e à administração pública direta e indireta, nas esferas federal, estadual e municipal." },
  ], DEEPENED_ON),
  cf("145", "art145", "Define as espécies de tributos que os entes podem instituir. Não trata de alíquotas específicas.", [
    {
      locator: "art. 145, caput",
      text: "Art. 145. A União, os Estados, o Distrito Federal e os Municípios poderão instituir os seguintes tributos: I - impostos; II - taxas, em razão do exercício do poder de polícia ou pela utilização, efetiva ou potencial, de serviços públicos específicos e divisíveis, prestados ao contribuinte ou postos a sua disposição; III - contribuição de melhoria, decorrente de obras públicas.",
    },
    { locator: "art. 145, § 1º (início)", text: "§ 1º Sempre que possível, os impostos terão caráter pessoal e serão graduados segundo a capacidade econômica do contribuinte" },
    { locator: "art. 145, § 4º", text: "§ 4º As alterações na legislação tributária buscarão atenuar efeitos regressivos." },
  ], DEEPENED_ON),
  cf("165", "art165", "Define as três leis orçamentárias de iniciativa do Executivo.", [
    { locator: "art. 165, caput", text: "Art. 165. Leis de iniciativa do Poder Executivo estabelecerão: I - o plano plurianual; II - as diretrizes orçamentárias; III - os orçamentos anuais." },
    { locator: "art. 165, § 1º", text: "§ 1º A lei que instituir o plano plurianual estabelecerá, de forma regionalizada, as diretrizes, objetivos e metas da administração pública federal para as despesas de capital e outras delas decorrentes e para as relativas aos programas de duração continuada." },
    { locator: "art. 165, § 2º", text: "§ 2º A lei de diretrizes orçamentárias compreenderá as metas e prioridades da administração pública federal, estabelecerá as diretrizes de política fiscal e respectivas metas, em consonância com trajetória sustentável da dívida pública, orientará a elaboração da lei orçamentária anual, disporá sobre as alterações na legislação tributária e estabelecerá a política de aplicação das agências financeiras oficiais de fomento." },
    { locator: "art. 165, § 3º", text: "§ 3º O Poder Executivo publicará, até trinta dias após o encerramento de cada bimestre, relatório resumido da execução orçamentária." },
    { locator: "art. 165, § 5º", text: "§ 5º A lei orçamentária anual compreenderá: I - o orçamento fiscal referente aos Poderes da União [...] II - o orçamento de investimento das empresas em que a União, direta ou indiretamente, detenha a maioria do capital social com direito a voto; III - o orçamento da seguridade social [...]" },
    { locator: "art. 165, § 8º", text: "§ 8º A lei orçamentária anual não conterá dispositivo estranho à previsão da receita e à fixação da despesa, não se incluindo na proibição a autorização para abertura de créditos suplementares e contratação de operações de crédito, ainda que por antecipação de receita, nos termos da lei." },
  ], DEEPENED_ON),
  cf("170", "art170", "Define os fundamentos e princípios da ordem econômica. A combinação de princípios é objeto de interpretações diferentes.", [
    {
      locator: "art. 170, caput e incisos I a VIII",
      text: "Art. 170. A ordem econômica, fundada na valorização do trabalho humano e na livre iniciativa, tem por fim assegurar a todos existência digna, conforme os ditames da justiça social, observados os seguintes princípios: I - soberania nacional; II - propriedade privada; III - função social da propriedade; IV - livre concorrência; V - defesa do consumidor; VI - defesa do meio ambiente, inclusive mediante tratamento diferenciado conforme o impacto ambiental dos produtos e serviços e de seus processos de elaboração e prestação; VII - redução das desigualdades regionais e sociais; VIII - busca do pleno emprego;",
    },
  ]),
  cf("193", "art193", "Define a base e o objetivo da ordem social.", [
    { locator: "art. 193, caput", text: "Art. 193. A ordem social tem como base o primado do trabalho, e como objetivo o bem-estar e a justiça sociais." },
  ]),
  cf("225", "art225", "Estabelece o direito ao meio ambiente equilibrado e o dever de protegê-lo. Não define, por si só, o procedimento de licenciamento.", [
    {
      locator: "art. 225, caput",
      text: "Art. 225. Todos têm direito ao meio ambiente ecologicamente equilibrado, bem de uso comum do povo e essencial à sadia qualidade de vida, impondo-se ao Poder Público e à coletividade o dever de defendê-lo e preservá-lo para as presentes e futuras gerações.",
    },
    { locator: "art. 225, § 1º, IV", text: "§ 1º Para assegurar a efetividade desse direito, incumbe ao poder público: [...] IV - exigir, na forma da lei, para instalação de obra ou atividade potencialmente causadora de significativa degradação do meio ambiente, estudo prévio de impacto ambiental, a que se dará publicidade;" },
  ], DEEPENED_ON),
  cf("22", "art22", "Lista matérias sobre as quais só a União legisla. Os incisos selecionados não esgotam a lista.", [
    { locator: "art. 22, caput, I, XI e XXIV", text: "Art. 22. Compete privativamente à União legislar sobre: I - direito civil, comercial, penal, processual, eleitoral, agrário, marítimo, aeronáutico, espacial e do trabalho; [...] XI - trânsito e transporte; [...] XXIV - diretrizes e bases da educação nacional;" },
    { locator: "art. 22, parágrafo único", text: "Parágrafo único. Lei complementar poderá autorizar os Estados a legislar sobre questões específicas das matérias relacionadas neste artigo." },
  ], DEEPENED_ON),
  cf("24", "art24", "Define a competência legislativa concorrente da União, dos estados e do Distrito Federal e as regras de normas gerais e suplementares. Os incisos selecionados não esgotam a lista.", [
    { locator: "art. 24, caput, I, II, VI e IX", text: "Art. 24. Compete à União, aos Estados e ao Distrito Federal legislar concorrentemente sobre: I - direito tributário, financeiro, penitenciário, econômico e urbanístico; II - orçamento; [...] VI - florestas, caça, pesca, fauna, conservação da natureza, defesa do solo e dos recursos naturais, proteção do meio ambiente e controle da poluição; [...] IX - educação, cultura, ensino, desporto, ciência, tecnologia, pesquisa, desenvolvimento e inovação;" },
    { locator: "art. 24, §§ 1º a 4º", text: "§ 1º No âmbito da legislação concorrente, a competência da União limitar-se-á a estabelecer normas gerais. § 2º A competência da União para legislar sobre normas gerais não exclui a competência suplementar dos Estados. § 3º Inexistindo lei federal sobre normas gerais, os Estados exercerão a competência legislativa plena, para atender a suas peculiaridades. § 4º A superveniência de lei federal sobre normas gerais suspende a eficácia da lei estadual, no que lhe for contrário." },
  ], DEEPENED_ON),
  cf("25", "art25", "Define a auto-organização dos estados e sua competência residual. Os trechos selecionados não esgotam o artigo.", [
    { locator: "art. 25, caput e § 1º", text: "Art. 25. Os Estados organizam-se e regem-se pelas Constituições e leis que adotarem, observados os princípios desta Constituição. § 1º São reservadas aos Estados as competências que não lhes sejam vedadas por esta Constituição." },
  ], DEEPENED_ON),
  cf("28", "art28", "Define a eleição do governador em dois turnos, com remissão às regras do art. 77, e a data da posse. Não trata da campanha nem da apuração.", [
    { locator: "art. 28, caput", text: "Art. 28. A eleição do Governador e do Vice-Governador de Estado, para mandato de 4 (quatro) anos, realizar-se-á no primeiro domingo de outubro, em primeiro turno, e no último domingo de outubro, em segundo turno, se houver, do ano anterior ao do término do mandato de seus antecessores, e a posse ocorrerá em 6 de janeiro do ano subsequente, observado, quanto ao mais, o disposto no art. 77 desta Constituição." },
  ], DEEPENED_ON),
  cf("29", "art29", "Define a lei orgânica municipal e as eleições de prefeito e vereadores. Os trechos selecionados não esgotam o artigo.", [
    { locator: "art. 29, caput e I", text: "Art. 29. O Município reger-se-á por lei orgânica, votada em dois turnos, com o interstício mínimo de dez dias, e aprovada por dois terços dos membros da Câmara Municipal, que a promulgará, atendidos os princípios estabelecidos nesta Constituição, na Constituição do respectivo Estado e os seguintes preceitos: I - eleição do Prefeito, do Vice-Prefeito e dos Vereadores, para mandato de quatro anos, mediante pleito direto e simultâneo realizado em todo o País;" },
    { locator: "art. 29, II", text: "II - eleição do Prefeito e do Vice-Prefeito realizada no primeiro domingo de outubro do ano anterior ao término do mandato dos que devam suceder, aplicadas as regras do art. 77 no caso de Municípios com mais de duzentos mil eleitores;" },
  ], DEEPENED_ON),
  cf("32", "art32", "Define a organização do Distrito Federal e suas competências legislativas. Os trechos selecionados não esgotam o artigo.", [
    { locator: "art. 32, caput, §§ 1º e 2º", text: "Art. 32. O Distrito Federal, vedada sua divisão em Municípios, reger-se-á por lei orgânica, votada em dois turnos com interstício mínimo de dez dias, e aprovada por dois terços da Câmara Legislativa, que a promulgará, atendidos os princípios estabelecidos nesta Constituição. § 1º Ao Distrito Federal são atribuídas as competências legislativas reservadas aos Estados e Municípios. § 2º A eleição do Governador e do Vice-Governador, observadas as regras do art. 77, e dos Deputados Distritais coincidirá com a dos Governadores e Deputados Estaduais, para mandato de igual duração." },
  ], DEEPENED_ON),
  cf("34", "art34", "Define os casos excepcionais em que a União pode intervir nos estados e no Distrito Federal. Os incisos selecionados não esgotam a lista.", [
    { locator: "art. 34, caput, I, IV e VII, c", text: "Art. 34. A União não intervirá nos Estados nem no Distrito Federal, exceto para: I - manter a integridade nacional; [...] IV - garantir o livre exercício de qualquer dos Poderes nas unidades da Federação; [...] VII - assegurar a observância dos seguintes princípios constitucionais: [...] c) autonomia municipal;" },
  ], DEEPENED_ON),
  cf("47", "art47", "Define a regra geral de votação nas Casas do Congresso Nacional e em suas comissões. Não trata dos casos em que a própria Constituição exige outro quórum.", [
    { locator: "art. 47", text: "Art. 47. Salvo disposição constitucional em contrário, as deliberações de cada Casa e de suas comissões serão tomadas por maioria dos votos, presente a maioria absoluta de seus membros." },
  ], DEEPENED_ON),
  cf("48", "art48", "Define que o Congresso, com a sanção presidencial, dispõe sobre as matérias de competência da União. Os incisos selecionados não esgotam a lista.", [
    { locator: "art. 48, caput, I e II", text: "Art. 48. Cabe ao Congresso Nacional, com a sanção do Presidente da República, não exigida esta para o especificado nos arts. 49, 51 e 52, dispor sobre todas as matérias de competência da União, especialmente sobre: I - sistema tributário, arrecadação e distribuição de rendas; II - plano plurianual, diretrizes orçamentárias, orçamento anual, operações de crédito, dívida pública e emissões de curso forçado;" },
  ], DEEPENED_ON),
  cf("49", "art49", "Lista competências exclusivas do Congresso Nacional, que dispensam a sanção presidencial, entre elas fiscalizar os atos do Executivo, autorizar referendo e convocar plebiscito. Os trechos selecionados não esgotam o artigo.", [
    { locator: "art. 49, caput, V, IX e X", text: "Art. 49. É da competência exclusiva do Congresso Nacional: [...] V - sustar os atos normativos do Poder Executivo que exorbitem do poder regulamentar ou dos limites de delegação legislativa; [...] IX - julgar anualmente as contas prestadas pelo Presidente da República e apreciar os relatórios sobre a execução dos planos de governo; X - fiscalizar e controlar, diretamente, ou por qualquer de suas Casas, os atos do Poder Executivo, incluídos os da administração indireta;" },
    { locator: "art. 49, XV", text: "Art. 49. É da competência exclusiva do Congresso Nacional: [...] XV - autorizar referendo e convocar plebiscito;" },
  ], DEEPENED_ON),
  cf("50", "art50", "Prevê a convocação de ministros e os pedidos escritos de informação pelas Casas do Congresso. Não trata das comissões parlamentares de inquérito.", [
    { locator: "art. 50, § 2º", text: "§ 2º As Mesas da Câmara dos Deputados e do Senado Federal poderão encaminhar pedidos escritos de informação a Ministros de Estado ou a qualquer das pessoas referidas no caput deste artigo, importando em crime de responsabilidade a recusa, ou o não-atendimento, no prazo de trinta dias, bem como a prestação de informações falsas." },
  ], DEEPENED_ON),
  cf("51", "art51", "Lista competências privativas da Câmara dos Deputados. O trecho selecionado não esgota o artigo.", [
    { locator: "art. 51, caput e I", text: "Art. 51. Compete privativamente à Câmara dos Deputados: I - autorizar, por dois terços de seus membros, a instauração de processo contra o Presidente e o Vice-Presidente da República e os Ministros de Estado;" },
  ], DEEPENED_ON),
  cf("52", "art52", "Lista competências privativas do Senado Federal. Os trechos selecionados não esgotam o artigo.", [
    { locator: "art. 52, caput e I", text: "Art. 52. Compete privativamente ao Senado Federal: I - processar e julgar o Presidente e o Vice-Presidente da República nos crimes de responsabilidade, bem como os Ministros de Estado e os Comandantes da Marinha, do Exército e da Aeronáutica nos crimes da mesma natureza conexos com aqueles;" },
    { locator: "art. 52, III", text: "III - aprovar previamente, por voto secreto, após argüição pública, a escolha de: a) magistrados, nos casos estabelecidos nesta Constituição; [...] d) presidente e diretores do Banco Central; e) Procurador-Geral da República;" },
    { locator: "art. 52, VI", text: "VI - fixar, por proposta do Presidente da República, limites globais para o montante da dívida consolidada da União, dos Estados, do Distrito Federal e dos Municípios;" },
    { locator: "art. 52, caput e III, d", text: "Art. 52. Compete privativamente ao Senado Federal: [...] III - aprovar previamente, por voto secreto, após argüição pública, a escolha de: [...] d) presidente e diretores do Banco Central;" },
  ], DEEPENED_ON),
  cf("57", "art57", "Define os períodos de reunião do Congresso Nacional e as sessões preparatórias para a posse de deputados e senadores no início da legislatura. Os trechos selecionados não esgotam o artigo.", [
    { locator: "art. 57, caput", text: "Art. 57. O Congresso Nacional reunir-se-á, anualmente, na Capital Federal, de 2 de fevereiro a 17 de julho e de 1º de agosto a 22 de dezembro." },
    { locator: "art. 57, § 4º", text: "§ 4º Cada uma das Casas reunir-se-á em sessões preparatórias, a partir de 1º de fevereiro, no primeiro ano da legislatura, para a posse de seus membros e eleição das respectivas Mesas, para mandato de 2 (dois) anos, vedada a recondução para o mesmo cargo na eleição imediatamente subseqüente." },
  ], "2026-12-01"),
  cf("58", "art58", "Define as comissões do Congresso e as comissões parlamentares de inquérito. Os trechos selecionados não esgotam o artigo.", [
    { locator: "art. 58, § 2º, II e III", text: "§ 2º Às comissões, em razão da matéria de sua competência, cabe: [...] II - realizar audiências públicas com entidades da sociedade civil; III - convocar Ministros de Estado para prestar informações sobre assuntos inerentes a suas atribuições;" },
    { locator: "art. 58, § 3º", text: "§ 3º As comissões parlamentares de inquérito, que terão poderes de investigação próprios das autoridades judiciais, além de outros previstos nos regimentos das respectivas Casas, serão criadas pela Câmara dos Deputados e pelo Senado Federal, em conjunto ou separadamente, mediante requerimento de um terço de seus membros, para a apuração de fato determinado e por prazo certo, sendo suas conclusões, se for o caso, encaminhadas ao Ministério Público, para que promova a responsabilidade civil ou criminal dos infratores." },
    { locator: "art. 58, § 2º, I", text: "§ 2º Às comissões, em razão da matéria de sua competência, cabe: I - discutir e votar projeto de lei que dispensar, na forma do regimento, a competência do plenário, salvo se houver recurso de um décimo dos membros da Casa;" },
  ], DEEPENED_ON),
  cf("62", "art62", "Define a medida provisória: pressupostos, matérias vedadas, prazos, perda de eficácia, regime de urgência, comissão mista e vedação de reedição. Não informa quantas medidas provisórias são editadas ou convertidas em lei.", [
    { locator: "art. 62, caput", text: "Art. 62. Em caso de relevância e urgência, o Presidente da República poderá adotar medidas provisórias, com força de lei, devendo submetê-las de imediato ao Congresso Nacional." },
    { locator: "art. 62, § 1º, I", text: "§ 1º É vedada a edição de medidas provisórias sobre matéria: I - relativa a: a) nacionalidade, cidadania, direitos políticos, partidos políticos e direito eleitoral; b) direito penal, processual penal e processual civil; c) organização do Poder Judiciário e do Ministério Público, a carreira e a garantia de seus membros; d) planos plurianuais, diretrizes orçamentárias, orçamento e créditos adicionais e suplementares, ressalvado o previsto no art. 167, § 3º;" },
    { locator: "art. 62, § 1º, II a IV", text: "II - que vise a detenção ou seqüestro de bens, de poupança popular ou qualquer outro ativo financeiro; III - reservada a lei complementar; IV - já disciplinada em projeto de lei aprovado pelo Congresso Nacional e pendente de sanção ou veto do Presidente da República." },
    { locator: "art. 62, §§ 3º e 4º", text: "§ 3º As medidas provisórias, ressalvado o disposto nos §§ 11 e 12 perderão eficácia, desde a edição, se não forem convertidas em lei no prazo de sessenta dias, prorrogável, nos termos do § 7º, uma vez por igual período, devendo o Congresso Nacional disciplinar, por decreto legislativo, as relações jurídicas delas decorrentes. § 4º O prazo a que se refere o § 3º contar-se-á da publicação da medida provisória, suspendendo-se durante os períodos de recesso do Congresso Nacional." },
    { locator: "art. 62, § 6º", text: "§ 6º Se a medida provisória não for apreciada em até quarenta e cinco dias contados de sua publicação, entrará em regime de urgência, subseqüentemente, em cada uma das Casas do Congresso Nacional, ficando sobrestadas, até que se ultime a votação, todas as demais deliberações legislativas da Casa em que estiver tramitando." },
    { locator: "art. 62, §§ 7º a 9º", text: "§ 7º Prorrogar-se-á uma única vez por igual período a vigência de medida provisória que, no prazo de sessenta dias, contado de sua publicação, não tiver a sua votação encerrada nas duas Casas do Congresso Nacional. § 8º As medidas provisórias terão sua votação iniciada na Câmara dos Deputados. § 9º Caberá à comissão mista de Deputados e Senadores examinar as medidas provisórias e sobre elas emitir parecer, antes de serem apreciadas, em sessão separada, pelo plenário de cada uma das Casas do Congresso Nacional." },
    { locator: "art. 62, § 10", text: "§ 10. É vedada a reedição, na mesma sessão legislativa, de medida provisória que tenha sido rejeitada ou que tenha perdido sua eficácia por decurso de prazo." },
    { locator: "art. 62, § 12", text: "§ 12. Aprovado projeto de lei de conversão alterando o texto original da medida provisória, esta manter-se-á integralmente em vigor até que seja sancionado ou vetado o projeto." },
  ], DEEPENED_ON),
  cf("64", "art64", "Define a Casa onde começam os projetos do presidente da República, do STF e dos Tribunais Superiores e a urgência pedida pelo presidente. Não trata da urgência prevista nos regimentos internos.", [
    { locator: "art. 64, caput", text: "Art. 64. A discussão e votação dos projetos de lei de iniciativa do Presidente da República, do Supremo Tribunal Federal e dos Tribunais Superiores terão início na Câmara dos Deputados." },
    { locator: "art. 64, §§ 1º e 2º", text: "§ 1º O Presidente da República poderá solicitar urgência para apreciação de projetos de sua iniciativa. § 2º Se, no caso do § 1º, a Câmara dos Deputados e o Senado Federal não se manifestarem sobre a proposição, cada qual sucessivamente, em até quarenta e cinco dias, sobrestar-se-ão todas as demais deliberações legislativas da respectiva Casa, com exceção das que tenham prazo constitucional determinado, até que se ultime a votação." },
  ], DEEPENED_ON),
  cf("65", "art65", "Define a revisão do projeto de lei pela outra Casa e a volta à Casa iniciadora quando o texto é emendado.", [
    { locator: "art. 65, caput e parágrafo único", text: "Art. 65. O projeto de lei aprovado por uma Casa será revisto pela outra, em um só turno de discussão e votação, e enviado à sanção ou promulgação, se a Casa revisora o aprovar, ou arquivado, se o rejeitar. Parágrafo único. Sendo o projeto emendado, voltará à Casa iniciadora." },
  ], DEEPENED_ON),
  cf("69", "art69", "Define a maioria exigida para aprovar leis complementares. Não lista as matérias reservadas a esse tipo de lei.", [
    { locator: "art. 69", text: "Art. 69. As leis complementares serão aprovadas por maioria absoluta." },
  ], DEEPENED_ON),
  cf("71", "art71", "Define o controle externo a cargo do Congresso, com o auxílio do Tribunal de Contas da União. O trecho selecionado não lista as competências do tribunal.", [
    { locator: "art. 71, caput", text: "Art. 71. O controle externo, a cargo do Congresso Nacional, será exercido com o auxílio do Tribunal de Contas da União, ao qual compete:" },
  ], DEEPENED_ON),
  cf("77", "art77", "Define a data da eleição do presidente da República, a eleição por maioria absoluta, sem contar brancos e nulos, e o segundo turno entre os dois mais votados. Não trata da campanha nem da apuração.", [
    { locator: "art. 77, caput", text: "Art. 77. A eleição do Presidente e do Vice-Presidente da República realizar-se-á, simultaneamente, no primeiro domingo de outubro, em primeiro turno, e no último domingo de outubro, em segundo turno, se houver, do ano anterior ao do término do mandato presidencial vigente." },
    { locator: "art. 77, §§ 2º e 3º", text: "§ 2º Será considerado eleito Presidente o candidato que, registrado por partido político, obtiver a maioria absoluta de votos, não computados os em branco e os nulos. § 3º Se nenhum candidato alcançar maioria absoluta na primeira votação, far-se-á nova eleição em até vinte dias após a proclamação do resultado, concorrendo os dois candidatos mais votados e considerando-se eleito aquele que obtiver a maioria dos votos válidos." },
  ], "2026-12-01"),
  cf("82", "art82", "Define a duração e o início do mandato presidencial. Não trata da eleição nem da reeleição.", [
    { locator: "art. 82", text: "Art. 82. O mandato do Presidente da República é de 4 (quatro) anos e terá início em 5 de janeiro do ano seguinte ao de sua eleição." },
  ], DEEPENED_ON),
  cf("86", "art86", "Define quem admite a acusação contra o Presidente da República e perante quem ele é julgado. Não define os crimes de responsabilidade nem detalha o processo de julgamento.", [
    { locator: "art. 86, caput", text: "Art. 86. Admitida a acusação contra o Presidente da República, por dois terços da Câmara dos Deputados, será ele submetido a julgamento perante o Supremo Tribunal Federal, nas infrações penais comuns, ou perante o Senado Federal, nos crimes de responsabilidade." },
  ], DEEPENED_ON),
  cf("87", "art87", "Define os requisitos para a escolha dos ministros de Estado e parte de suas competências. Os incisos selecionados não esgotam o artigo.", [
    { locator: "art. 87, caput e parágrafo único, I e II", text: "Art. 87. Os Ministros de Estado serão escolhidos dentre brasileiros maiores de vinte e um anos e no exercício dos direitos políticos. Parágrafo único. Compete ao Ministro de Estado, além de outras atribuições estabelecidas nesta Constituição e na lei: I - exercer a orientação, coordenação e supervisão dos órgãos e entidades da administração federal na área de sua competência e referendar os atos e decretos assinados pelo Presidente da República; II - expedir instruções para a execução das leis, decretos e regulamentos;" },
  ], DEEPENED_ON),
  cf("101", "art101", "Define a composição do STF e a forma de nomeação dos ministros. Não trata do funcionamento interno do tribunal.", [
    { locator: "art. 101, caput e parágrafo único", text: "Art. 101. O Supremo Tribunal Federal compõe-se de onze Ministros, escolhidos dentre cidadãos com mais de trinta e cinco e menos de setenta anos de idade, de notável saber jurídico e reputação ilibada. Parágrafo único. Os Ministros do Supremo Tribunal Federal serão nomeados pelo Presidente da República, depois de aprovada a escolha pela maioria absoluta do Senado Federal." },
  ], DEEPENED_ON),
  cf("103", "art103", "Lista quem pode propor a ação direta de inconstitucionalidade e a ação declaratória de constitucionalidade. Não trata do julgamento dessas ações.", [
    { locator: "art. 103, caput e I a IX", text: "Art. 103. Podem propor a ação direta de inconstitucionalidade e a ação declaratória de constitucionalidade: I - o Presidente da República; II - a Mesa do Senado Federal; III - a Mesa da Câmara dos Deputados; IV - a Mesa de Assembléia Legislativa ou da Câmara Legislativa do Distrito Federal; V - o Governador de Estado ou do Distrito Federal; VI - o Procurador-Geral da República; VII - o Conselho Federal da Ordem dos Advogados do Brasil; VIII - partido político com representação no Congresso Nacional; IX - confederação sindical ou entidade de classe de âmbito nacional." },
  ], DEEPENED_ON),
  cf("118", "art118", "Lista os órgãos da Justiça Eleitoral. Não define suas competências, remetidas a lei complementar.", [
    { locator: "art. 118", text: "Art. 118. São órgãos da Justiça Eleitoral: I - o Tribunal Superior Eleitoral; II - os Tribunais Regionais Eleitorais; III - os Juízes Eleitorais; IV - as Juntas Eleitorais." },
  ], DEEPENED_ON),
  cf("148", "art148", "Autoriza a União a instituir empréstimos compulsórios por lei complementar e indica em que casos. Não trata de empréstimos compulsórios já instituídos.", [
    { locator: "art. 148, caput, I e II", text: "Art. 148. A União, mediante lei complementar, poderá instituir empréstimos compulsórios: I - para atender a despesas extraordinárias, decorrentes de calamidade pública, de guerra externa ou sua iminência; II - no caso de investimento público de caráter urgente e de relevante interesse nacional, observado o disposto no art. 150, III, b." },
  ], DEEPENED_ON),
  cf("149", "art149", "Atribui à União a competência exclusiva para instituir contribuições sociais, de intervenção no domínio econômico e de interesse das categorias profissionais ou econômicas. Os trechos selecionados não esgotam o artigo, que também prevê contribuições de estados e municípios para seus regimes de previdência.", [
    { locator: "art. 149, caput", text: "Art. 149. Compete exclusivamente à União instituir contribuições sociais, de intervenção no domínio econômico e de interesse das categorias profissionais ou econômicas, como instrumento de sua atuação nas respectivas áreas [...]" },
  ], DEEPENED_ON),
  cf("150", "art150", "Lista limitações ao poder de tributar, como a exigência de lei para exigir ou aumentar tributo. Os trechos selecionados não esgotam o artigo.", [
    { locator: "art. 150, caput e I", text: "Art. 150. Sem prejuízo de outras garantias asseguradas ao contribuinte, é vedado à União, aos Estados, ao Distrito Federal e aos Municípios: I - exigir ou aumentar tributo sem lei que o estabeleça;" },
  ], DEEPENED_ON),
  cf("153", "art153", "Lista impostos da União e os critérios do Imposto de Renda (generalidade, universalidade e progressividade). Não fixa alíquotas nem faixas do imposto.", [
    { locator: "art. 153, caput, III e IV", text: "Art. 153. Compete à União instituir impostos sobre: [...] III - renda e proventos de qualquer natureza; IV - produtos industrializados;" },
    { locator: "art. 153, § 2º, I", text: "§ 2º O imposto previsto no inciso III: I - será informado pelos critérios da generalidade, da universalidade e da progressividade, na forma da lei;" },
    { locator: "art. 153, § 3º, I", text: "§ 3º O imposto previsto no inciso IV: I - será seletivo, em função da essencialidade do produto;" },
  ], DEEPENED_ON),
  cf("159", "art159", "Define a entrega, pela União, de parte da arrecadação do Imposto de Renda e de outros impostos aos fundos de participação de estados e municípios. Os trechos selecionados não esgotam o artigo.", [
    { locator: "art. 159, caput, I, a e b", text: "Art. 159. A União entregará: I - do produto da arrecadação dos impostos sobre renda e proventos de qualquer natureza e sobre produtos industrializados e do imposto previsto no art. 153, VIII, 50% (cinquenta por cento), da seguinte forma: a) vinte e um inteiros e cinco décimos por cento ao Fundo de Participação dos Estados e do Distrito Federal; b) vinte e dois inteiros e cinco décimos por cento ao Fundo de Participação dos Municípios;" },
  ], DEEPENED_ON),
  cf("164", "art164", "Atribui ao Banco Central a emissão de moeda, proíbe empréstimos do Banco Central ao Tesouro e permite que ele compre e venda títulos do Tesouro para regular a oferta de moeda ou a taxa de juros. Não trata da autonomia do Banco Central nem da taxa Selic.", [
    { locator: "art. 164, caput", text: "Art. 164. A competência da União para emitir moeda será exercida exclusivamente pelo Banco Central." },
    { locator: "art. 164, §§ 1º e 2º", text: "§ 1º É vedado ao Banco Central conceder, direta ou indiretamente, empréstimos ao Tesouro Nacional e a qualquer órgão ou entidade que não seja instituição financeira. § 2º O Banco Central poderá comprar e vender títulos de emissão do Tesouro Nacional, com o objetivo de regular a oferta de moeda ou a taxa de juros." },
  ], DEEPENED_ON),
  cf("166", "art166", "Define como o Congresso aprecia os projetos das leis orçamentárias e de créditos adicionais, o papel da comissão mista e as condições para aprovar emendas ao orçamento anual. Os trechos selecionados não esgotam o artigo, que também trata de emendas individuais e de bancada.", [
    { locator: "art. 166, caput", text: "Art. 166. Os projetos de lei relativos ao plano plurianual, às diretrizes orçamentárias, ao orçamento anual e aos créditos adicionais serão apreciados pelas duas Casas do Congresso Nacional, na forma do regimento comum." },
    { locator: "art. 166, §§ 1º e 2º", text: "§ 1º Caberá a uma comissão mista permanente de Senadores e Deputados: I - examinar e emitir parecer sobre os projetos referidos neste artigo e sobre as contas apresentadas anualmente pelo Presidente da República; [...] § 2º As emendas serão apresentadas na comissão mista, que sobre elas emitirá parecer, e apreciadas, na forma regimental, pelo plenário das duas Casas do Congresso Nacional." },
    { locator: "art. 166, § 3º", text: "§ 3º As emendas ao projeto de lei do orçamento anual ou aos projetos que o modifiquem somente podem ser aprovadas caso: I - sejam compatíveis com o plano plurianual e com a lei de diretrizes orçamentárias; II - indiquem os recursos necessários, admitidos apenas os provenientes de anulação de despesa, excluídas as que incidam sobre: a) dotações para pessoal e seus encargos; b) serviço da dívida; c) transferências tributárias constitucionais para Estados, Municípios e o Distrito Federal; ou" },
  ], DEEPENED_ON),
  cf("167", "art167", "Lista vedações orçamentárias, como iniciar programas não incluídos na lei orçamentária e realizar operações de crédito acima das despesas de capital. Os trechos selecionados não esgotam o artigo.", [
    { locator: "art. 167, I a III", text: "Art. 167. São vedados: I - o início de programas ou projetos não incluídos na lei orçamentária anual; II - a realização de despesas ou a assunção de obrigações diretas que excedam os créditos orçamentários ou adicionais; III - a realização de operações de créditos que excedam o montante das despesas de capital, ressalvadas as autorizadas mediante créditos suplementares ou especiais com finalidade precisa, aprovados pelo Poder Legislativo por maioria absoluta;" },
    { locator: "art. 167, § 3º", text: "§ 3º A abertura de crédito extraordinário somente será admitida para atender a despesas imprevisíveis e urgentes, como as decorrentes de guerra, comoção interna ou calamidade pública, observado o disposto no art. 62." },
  ], DEEPENED_ON),
  cf("174", "art174", "Define o Estado como agente normativo e regulador da atividade econômica, com as funções de fiscalização, incentivo e planejamento. Não detalha como cada função é exercida, o que fica a cargo da lei.", [
    { locator: "art. 174, caput", text: "Art. 174. Como agente normativo e regulador da atividade econômica, o Estado exercerá, na forma da lei, as funções de fiscalização, incentivo e planejamento, sendo este determinante para o setor público e indicativo para o setor privado." },
  ], DEEPENED_ON),
  cf("194", "art194", "Define a seguridade social (saúde, previdência e assistência social) e os objetivos que orientam sua organização, como a universalidade da cobertura e do atendimento. Não detalha financiamento, valores nem regras de acesso a benefícios.", [
    { locator: "art. 194, caput", text: "Art. 194. A seguridade social compreende um conjunto integrado de ações de iniciativa dos poderes públicos e da sociedade, destinadas a assegurar os direitos relativos à saúde, à previdência e à assistência social." },
    { locator: "art. 194, parágrafo único, I e II", text: "Parágrafo único. Compete ao poder público, nos termos da lei, organizar a seguridade social, com base nos seguintes objetivos: I - universalidade da cobertura e do atendimento; II - uniformidade e equivalência dos benefícios e serviços às populações urbanas e rurais;" },
  ], DEEPENED_ON),
  cf("196", "art196", "Define a saúde como direito de todos e dever do Estado. Não detalha a organização do sistema de saúde, tratada nos artigos seguintes e em lei.", [
    { locator: "art. 196", text: "Art. 196. A saúde é direito de todos e dever do Estado, garantido mediante políticas sociais e econômicas que visem à redução do risco de doença e de outros agravos e ao acesso universal e igualitário às ações e serviços para sua promoção, proteção e recuperação." },
  ], DEEPENED_ON),
  {
    key: "lei-9096-1995",
    publisher: "planalto-legislacao",
    title: "Lei nº 9.096, de 19 de setembro de 1995 (Lei dos Partidos Políticos)",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l9096.htm",
    publishedOn: "1995-09-19",
    locator: "arts. 1º e 7º",
    materialType: "ATO_REGISTRO",
    reuseKind: "OFFICIAL_ACT",
    reuseCondition: REUSE.officialAct,
    scopeNote: "Define a finalidade dos partidos e os requisitos de registro no TSE. Não trata do conteúdo programático de partidos específicos.",
    excerpts: [
      {
        locator: "art. 1º",
        text: "Art. 1º O partido político, pessoa jurídica de direito privado, destina-se a assegurar, no interesse do regime democrático, a autenticidade do sistema representativo e a defender os direitos fundamentais definidos na Constituição Federal.",
      },
      {
        locator: "art. 7º, § 1º",
        text: "Só é admitido o registro do estatuto de partido político que tenha caráter nacional, considerando-se como tal aquele que comprove, no período de dois anos, o apoiamento de eleitores não filiados a partido político, correspondente a, pelo menos, 0,5% (cinco décimos por cento) dos votos dados na última eleição geral para a Câmara dos Deputados, não computados os votos em branco e os nulos, distribuídos por um terço, ou mais, dos Estados, com um mínimo de 0,1% (um décimo por cento) do eleitorado que haja votado em cada um deles.",
      },
    ],
  },
  {
    key: "lei-9709-1998",
    publisher: "planalto-legislacao",
    title: "Lei nº 9.709, de 18 de novembro de 1998 (plebiscito, referendo e iniciativa popular)",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l9709.htm",
    publishedOn: "1998-11-18",
    locator: "arts. 1º, 2º e 13",
    materialType: "ATO_REGISTRO",
    reuseKind: "OFFICIAL_ACT",
    reuseCondition: REUSE.officialAct,
    scopeNote: "Define plebiscito, referendo e iniciativa popular. Não avalia a frequência ou os efeitos desses instrumentos.",
    excerpts: [
      {
        locator: "art. 2º, §§ 1º e 2º",
        text: "§ 1º O plebiscito é convocado com anterioridade a ato legislativo ou administrativo, cabendo ao povo, pelo voto, aprovar ou denegar o que lhe tenha sido submetido. § 2º O referendo é convocado com posterioridade a ato legislativo ou administrativo, cumprindo ao povo a respectiva ratificação ou rejeição.",
      },
      {
        locator: "art. 13, caput",
        text: "Art. 13. A iniciativa popular consiste na apresentação de projeto de lei à Câmara dos Deputados, subscrito por, no mínimo, um por cento do eleitorado nacional, distribuído pelo menos por cinco Estados, com não menos de três décimos por cento dos eleitores de cada um deles.",
      },
    ],
  },
  {
    key: "lei-4737-1965-arts-106-108",
    publisher: "planalto-legislacao",
    title: "Lei nº 4.737, de 15 de julho de 1965 (Código Eleitoral) · arts. 106 a 108",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l4737compilado.htm",
    publishedOn: "1965-07-15",
    locator: "arts. 106, 107 e 108 (redação vigente)",
    materialType: "ATO_REGISTRO",
    reuseKind: "OFFICIAL_ACT",
    reuseCondition: REUSE.officialAct,
    scopeNote:
      "Define o quociente eleitoral, o quociente partidário e a votação mínima individual. A distribuição das sobras (art. 109) foi alterada por decisões do STF; ela não é detalhada nesta fonte.",
    excerpts: [
      {
        locator: "art. 106",
        text: "Art. 106. Determina-se o quociente eleitoral dividindo-se o número de votos válidos apurados pelo de lugares a preencher em cada circunscrição eleitoral, desprezada a fração se igual ou inferior a meio, equivalente a um, se superior.",
      },
      {
        locator: "art. 107",
        text: "Art. 107. Determina-se para cada partido o quociente partidário dividindo-se pelo quociente eleitoral o número de votos válidos dados sob a mesma legenda, desprezada a fração.",
      },
      {
        locator: "art. 108, caput",
        text: "Art. 108. Estarão eleitos, entre os candidatos registrados por um partido que tenham obtido votos em número igual ou superior a 10% (dez por cento) do quociente eleitoral, tantos quantos o respectivo quociente partidário indicar, na ordem da votação nominal que cada um tenha recebido.",
      },
    ],
  },
  {
    key: "lcp-179-2021",
    publisher: "planalto-legislacao",
    title: "Lei Complementar nº 179, de 24 de fevereiro de 2021 (autonomia do Banco Central)",
    url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp179.htm",
    publishedOn: "2021-02-24",
    locator: "art. 1º",
    materialType: "ATO_REGISTRO",
    reuseKind: "OFFICIAL_ACT",
    reuseCondition: REUSE.officialAct,
    scopeNote: "Define os objetivos legais do Banco Central. Não avalia os resultados da política monetária.",
    excerpts: [
      {
        locator: "art. 1º",
        text: "Art. 1º O Banco Central do Brasil tem por objetivo fundamental assegurar a estabilidade de preços. Parágrafo único. Sem prejuízo de seu objetivo fundamental, o Banco Central do Brasil também tem por objetivos zelar pela estabilidade e pela eficiência do sistema financeiro, suavizar as flutuações do nível de atividade econômica e fomentar o pleno emprego.",
      },
    ],
  },
  {
    key: "lei-6938-1981",
    publisher: "planalto-legislacao",
    title: "Lei nº 6.938, de 31 de agosto de 1981 (Política Nacional do Meio Ambiente)",
    url: "https://www.planalto.gov.br/ccivil_03/leis/l6938.htm",
    publishedOn: "1981-08-31",
    locator: "art. 2º, caput",
    materialType: "ATO_REGISTRO",
    reuseKind: "OFFICIAL_ACT",
    reuseCondition: REUSE.officialAct,
    scopeNote: "Define o objetivo da Política Nacional do Meio Ambiente, combinando qualidade ambiental e desenvolvimento socioeconômico.",
    accessedOn: DEEPENED_ON,
    excerpts: [
      {
        locator: "art. 2º, caput",
        text: "A Política Nacional do Meio Ambiente tem por objetivo a preservação, melhoria e recuperação da qualidade ambiental propícia à vida, visando assegurar, no País, condições ao desenvolvimento sócio-econômico, aos interesses da segurança nacional e à proteção da dignidade da vida humana",
      },
      { locator: "art. 3º, I", text: "Art. 3º Para os fins previstos nesta Lei, entende-se por: I - meio ambiente, o conjunto de condições, leis, influências e interações de ordem física, química e biológica, que permite, abriga e rege a vida em todas as suas formas;" },
      { locator: "art. 4º, I", text: "Art. 4º A Política Nacional do Meio Ambiente visará: I - à compatibilização do desenvolvimento econômico-social com a preservação da qualidade do meio ambiente e do equilíbrio ecológico;" },
    ],
  },
  {
    key: "lei-12528-2011",
    publisher: "planalto-legislacao",
    title: "Lei nº 12.528, de 18 de novembro de 2011 (Comissão Nacional da Verdade)",
    url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12528.htm",
    publishedOn: "2011-11-18",
    locator: "art. 3º",
    materialType: "ATO_REGISTRO",
    reuseKind: "OFFICIAL_ACT",
    reuseCondition: REUSE.officialAct,
    scopeNote: "Define os objetivos da Comissão Nacional da Verdade. As conclusões da comissão estão no relatório final, não nesta lei.",
    excerpts: [
      {
        locator: "art. 3º, I e II",
        text: "Art. 3º São objetivos da Comissão Nacional da Verdade: I - esclarecer os fatos e as circunstâncias dos casos de graves violações de direitos humanos mencionados no caput do art. 1º; II - promover o esclarecimento circunstanciado dos casos de torturas, mortes, desaparecimentos forçados, ocultação de cadáveres e sua autoria, ainda que ocorridos no exterior;",
      },
    ],
  },
  {
    key: "decreto-21076-1932",
    publisher: "planalto-legislacao",
    title: "Decreto nº 21.076, de 24 de fevereiro de 1932 (Código Eleitoral de 1932)",
    url: "https://www.planalto.gov.br/ccivil_03/decreto/1930-1949/d21076.htm",
    publishedOn: "1932-02-24",
    locator: "art. 2º",
    materialType: "ATO_REGISTRO",
    reuseKind: "OFFICIAL_ACT",
    reuseCondition: REUSE.officialAct,
    scopeNote: "Registra a regra de 1932 que definiu o eleitor sem distinção de sexo. Outras condições da época estão em dispositivos não reproduzidos aqui.",
    accessedOn: DEEPENED_ON,
    excerpts: [
      { locator: "art. 2º", text: "Art. 2º E' eleitor o cidadão maior de 21 anos, sem distinção de sexo, alistado na fórma deste Codigo." },
      { locator: "art. 4º", text: "Art. 4º Não podem alistar-se eleitores: a) os mendigos; b) os analfabetos; c) as praças de pré, excetuados os alunos das escolas militares de ensino superior." },
      { locator: "art. 5º", text: "Art. 5º É instituida a Justiça Eleitoral, com funções contenciosas e administrativas." },
      { locator: "art. 56", text: "Art. 56. O sistema de eleição é o do sufragio universal direto, voto secreto e representação proporcional." },
      { locator: "art. 57, I, 2", text: "2) isolamento do eleitor em gabinete indevassavel, para o só efeito de introduzir a cedula de sua escolha na sobrecarta e, em seguida, fecha-la;" },
      { locator: "art. 121", text: "Art. 121. Os homens maiores de sessenta anos e as mulheres em qualquer idade podem isentar-se de qualquer obrigação ou serviço de natureza eleitoral." },
    ],
  },
];
