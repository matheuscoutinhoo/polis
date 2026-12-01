// Reading vocabulary: simple definitions of uncommon words found in the lessons
// (historical names, institutions, acronyms), shown when the reader taps the word.
// They explain what a word means; they are not claims of the lesson, they do not
// replace its sources and they do not define political currents (those come from
// the lessons themselves, with sources). Written by the Polis editorial team and
// labeled as such wherever they appear.

export type VocabularyEntry = {
  term: string;
  /** Words matched in lesson text. Simple plurals are added; all-caps forms (acronyms) match only in capitals. */
  forms: string[];
  definition: string;
  /** Proper names that only match with the same capitals ("Estado Novo", not "estado novo"). */
  caseSensitive?: boolean;
};

export const VOCABULARY: VocabularyEntry[] = [
  // Regimes, classes and historical names
  {
    term: "Czar",
    forms: ["czar", "czarina", "czarismo", "czarista"],
    definition: "Título do imperador da Rússia até 1917. Czarismo é a monarquia absoluta dos czares; “Rússia czarista” é a Rússia anterior à Revolução de 1917.",
  },
  {
    term: "Bolcheviques",
    forms: ["bolchevique", "bolchevismo"],
    definition: "Ala do Partido Operário Social-Democrata Russo liderada por Lênin, que tomou o poder na Revolução de Outubro de 1917 e deu origem ao Partido Comunista da União Soviética.",
  },
  {
    term: "Soviete",
    forms: ["soviete", "soviético", "soviética"],
    definition: "Soviete (“conselho”, em russo) era o nome dos conselhos de operários, soldados e camponeses da Rússia revolucionária. Soviético é o que se refere à União Soviética.",
  },
  {
    term: "União Soviética (URSS)",
    forms: ["União Soviética", "URSS"],
    definition: "União das Repúblicas Socialistas Soviéticas: Estado socialista formado a partir da Rússia depois da Revolução de 1917, que existiu de 1922 a 1991.",
  },
  {
    term: "Revolução Russa",
    forms: ["Revolução Russa", "Revolução de Outubro"],
    definition: "Revolução de 1917 na Rússia: em fevereiro, derrubou o czar; em outubro, os bolcheviques, liderados por Lênin, tomaram o poder e começaram a construir um Estado socialista.",
  },
  {
    term: "Revolução Francesa",
    forms: ["Revolução Francesa"],
    definition: "Revolução iniciada em 1789 que derrubou a monarquia absoluta na França, aboliu privilégios da nobreza e do clero e proclamou a Declaração dos Direitos do Homem e do Cidadão.",
  },
  {
    term: "Antigo Regime",
    forms: ["Antigo Regime"],
    caseSensitive: true,
    definition: "Nome dado à organização da França antes da Revolução de 1789 e, por extensão, de outras monarquias europeias: rei com poder absoluto e sociedade dividida em ordens, com privilégios de nascimento.",
  },
  {
    term: "Absolutismo",
    forms: ["absolutismo", "absolutista"],
    definition: "Forma de monarquia em que o rei concentra todos os poderes, sem limites de leis, parlamentos ou tribunais; predominou na Europa entre os séculos XVI e XVIII.",
  },
  {
    term: "Iluminismo",
    forms: ["Iluminismo", "iluminista"],
    definition: "Movimento intelectual europeu do século XVIII que defendia a razão, a ciência e a liberdade individual diante da autoridade da tradição e da Igreja.",
  },
  {
    term: "Monarquia",
    forms: ["monarquia", "monárquico", "monárquica", "monarca"],
    definition: "Forma de governo em que o chefe de Estado é um rei ou uma rainha (o monarca), que em geral herda o cargo e o ocupa por toda a vida.",
  },
  {
    term: "Aristocracia",
    forms: ["aristocracia", "aristocrático", "aristocrática", "aristocrata"],
    definition: "Grupo social com privilégios herdados, como a nobreza. Em sentido antigo, o governo exercido por poucos, considerados os melhores.",
  },
  {
    term: "Oligarquia",
    forms: ["oligarquia", "oligárquico", "oligárquica"],
    definition: "Governo ou domínio político exercido por um grupo pequeno e privilegiado (do grego, “governo de poucos”).",
  },
  {
    term: "Despotismo",
    forms: ["despotismo", "déspota", "despótico", "despótica"],
    definition: "Governo de uma só pessoa que manda de forma absoluta e arbitrária, sem limites de leis; quem governa assim é chamado de déspota.",
  },
  {
    term: "Burguesia",
    forms: ["burguesia", "burguês", "burgueses", "burguesa"],
    definition: "Classe dos donos de empresas, comércio e capital, que vivem do lucro dos negócios. Na tradição marxista, é a classe dominante no capitalismo, em oposição ao proletariado.",
  },
  {
    term: "Proletariado",
    forms: ["proletariado", "proletário", "proletária"],
    definition: "Classe dos trabalhadores assalariados, que não possuem meios de produção e vivem da venda da própria força de trabalho. O termo é central na tradição marxista.",
  },
  {
    term: "Campesinato",
    forms: ["campesinato", "camponês", "camponeses", "camponesa"],
    definition: "O conjunto dos camponeses: pessoas que vivem do trabalho na terra, em geral em pequenas propriedades ou em terras de outros.",
  },
  {
    term: "Latifúndio",
    forms: ["latifúndio", "latifundiário"],
    definition: "Grande propriedade rural, em geral de uma só pessoa ou família; latifundiário é o seu dono.",
  },
  {
    term: "Escravismo",
    forms: ["escravismo", "escravista", "escravagista", "escravocrata"],
    definition: "Sistema econômico e social baseado no trabalho de pessoas escravizadas, tratadas como propriedade. No Brasil, a escravidão foi abolida em 1888.",
  },
  {
    term: "Abolicionismo",
    forms: ["abolicionismo", "abolicionista"],
    definition: "Movimento pelo fim da escravidão. No Brasil, cresceu nas décadas de 1870 e 1880 e culminou na Lei Áurea, de 1888.",
  },
  { term: "Lei Eusébio de Queirós", forms: ["Lei Eusébio de Queirós"], definition: "Lei de 1850 que proibiu o tráfico de africanos escravizados para o Brasil." },
  { term: "Lei do Ventre Livre", forms: ["Lei do Ventre Livre"], definition: "Lei de 1871 que declarou livres os filhos de mulheres escravizadas nascidos a partir de então." },
  { term: "Lei dos Sexagenários", forms: ["Lei dos Sexagenários"], definition: "Lei de 1885 que libertou as pessoas escravizadas com 60 anos ou mais." },
  { term: "Lei Áurea", forms: ["Lei Áurea"], definition: "Lei de 13 de maio de 1888, assinada pela princesa Isabel, que aboliu a escravidão no Brasil." },
  {
    term: "Proclamação da República",
    forms: ["Proclamação da República"],
    definition: "Golpe militar de 15 de novembro de 1889, liderado pelo marechal Deodoro da Fonseca, que derrubou a monarquia e instituiu a República no Brasil.",
  },
  {
    term: "República Velha",
    forms: ["República Velha", "Primeira República"],
    caseSensitive: true,
    definition: "Período da história do Brasil entre a Proclamação da República, em 1889, e a Revolução de 1930; também chamado de Primeira República.",
  },
  {
    term: "Florianistas",
    forms: ["florianista", "florianismo"],
    definition: "Partidários do marechal Floriano Peixoto, presidente de 1891 a 1894, e de um governo forte em defesa da República.",
  },
  {
    term: "Positivismo",
    forms: ["positivismo", "positivista"],
    definition: "Doutrina do filósofo francês Auguste Comte (século XIX) que valorizava a ciência, a ordem e um Estado forte para promover o progresso; influenciou republicanos e militares no Brasil, como mostra o lema “Ordem e Progresso”.",
  },
  {
    term: "Revolução de 1930",
    forms: ["Revolução de 1930"],
    definition: "Movimento armado que, em outubro de 1930, depôs o presidente Washington Luís, impediu a posse do eleito Júlio Prestes e levou Getúlio Vargas ao poder, encerrando a Primeira República.",
  },
  {
    term: "Estado Novo",
    forms: ["Estado Novo"],
    caseSensitive: true,
    definition: "Ditadura de Getúlio Vargas de 1937 a 1945, instaurada por um golpe, com o Congresso fechado, censura e uma Constituição imposta.",
  },
  {
    term: "CLT",
    forms: ["CLT", "Consolidação das Leis do Trabalho"],
    definition: "Consolidação das Leis do Trabalho: conjunto de leis trabalhistas reunidas em 1943, no governo Vargas, que regula as relações de emprego no Brasil.",
  },
  {
    term: "Ditadura militar",
    forms: ["ditadura militar", "golpe de 1964"],
    definition:
      "Regime em que militares governam no lugar de autoridades eleitas, com restrição de direitos. No Brasil, a ditadura militar começou com o golpe de 1964 e durou até 1985, com censura e perseguição a opositores.",
  },
  {
    term: "AI-5",
    forms: ["AI-5"],
    definition: "Ato Institucional nº 5, de dezembro de 1968, o mais duro da ditadura militar: permitiu fechar o Congresso e cassar mandatos e suspendeu o habeas corpus em crimes políticos.",
  },
  { term: "Arena", forms: ["Arena"], caseSensitive: true, definition: "Aliança Renovadora Nacional: partido de apoio à ditadura militar, de 1966 a 1979." },
  {
    term: "MDB",
    forms: ["MDB"],
    definition: "Movimento Democrático Brasileiro: partido de oposição consentida à ditadura militar, de 1966 a 1979. Deu origem ao PMDB, que voltou a se chamar MDB em 2017.",
  },
  {
    term: "Diretas Já",
    forms: ["Diretas Já"],
    definition: "Campanha de 1983 e 1984 por eleições diretas para presidente da República, com grandes comícios pelo país; a emenda que as restabelecia foi rejeitada na Câmara em 1984.",
  },
  {
    term: "Redemocratização",
    forms: ["redemocratização"],
    definition: "Volta do Brasil à democracia depois da ditadura militar: da abertura política, no fim dos anos 1970, à Constituição de 1988 e à eleição direta para presidente em 1989.",
  },
  {
    term: "Cassação",
    forms: ["cassação"],
    definition: "Perda de um mandato ou dos direitos políticos, imposta como punição por uma autoridade, por um tribunal ou pelo próprio Legislativo.",
  },
  {
    term: "Guerra Fria",
    forms: ["Guerra Fria"],
    definition: "Disputa política, militar e ideológica entre os Estados Unidos e a União Soviética, e seus aliados, do fim da Segunda Guerra Mundial a 1991, sem guerra direta entre as duas potências.",
  },
  {
    term: "Pacto de Varsóvia",
    forms: ["Pacto de Varsóvia"],
    definition: "Aliança militar formada em 1955 pela União Soviética e pelos países socialistas do Leste Europeu, em oposição à OTAN; foi dissolvida em 1991.",
  },
  {
    term: "Stalinismo",
    forms: ["stalinismo", "stalinista"],
    definition: "Regime e práticas de governo de Josef Stálin, que dirigiu a União Soviética de meados dos anos 1920 até 1953: partido único, planejamento central, culto ao líder e repressão em massa.",
  },
  {
    term: "Fascismo",
    forms: ["fascismo", "fascista"],
    definition: "Movimento e regime liderado por Benito Mussolini na Itália (1922–1943): nacionalista, antiliberal e anticomunista, com partido único, culto ao líder e repressão aos opositores. O nome também é usado para regimes parecidos.",
  },
  {
    term: "Nazismo",
    forms: ["nazismo", "nazista", "nacional-socialismo"],
    definition: "Nacional-socialismo: movimento e regime de Adolf Hitler na Alemanha (1933–1945), totalitário, racista e antissemita, responsável pelo Holocausto.",
  },
  {
    term: "Nazifascismo",
    forms: ["nazifascismo", "nazifascista"],
    definition: "Termo que reúne o nazismo alemão e o fascismo italiano, regimes aliados na Segunda Guerra Mundial.",
  },
  {
    term: "Imperialismo",
    forms: ["imperialismo", "imperialista"],
    definition: "Política de expansão do domínio de um país sobre outros territórios e povos, por conquista militar, colonização ou dependência econômica.",
  },
  {
    term: "Primeira Internacional",
    forms: ["Primeira Internacional", "Associação Internacional dos Trabalhadores"],
    definition: "Associação Internacional dos Trabalhadores (1864–1876), que reuniu organizações operárias de vários países e na qual marxistas e anarquistas se dividiram.",
  },
  {
    term: "Reformismo",
    forms: ["reformismo", "reformista"],
    definition: "Defesa de mudanças graduais, feitas por reformas dentro das instituições existentes, em vez de uma ruptura revolucionária.",
  },
  {
    term: "Dialética",
    forms: ["dialética", "dialético"],
    definition: "Na filosofia de Hegel e de Marx, modo de entender a realidade e a história como movimento produzido por contradições e pela superação delas.",
  },
  {
    term: "Utilitarismo",
    forms: ["utilitarismo", "utilitarista"],
    definition: "Doutrina moral (Jeremy Bentham, John Stuart Mill) segundo a qual a ação correta é a que produz mais bem-estar para o maior número de pessoas.",
  },
  {
    term: "Keynesianismo",
    forms: ["keynesianismo", "keynesiano", "keynesiana"],
    definition: "Ideias do economista John Maynard Keynes (1883–1946), para quem o Estado deve aumentar gastos e investimentos nas crises para sustentar a demanda e o emprego.",
  },
  { term: "Desregulamentação", forms: ["desregulamentação"], definition: "Redução ou retirada de regras e controles do Estado sobre uma atividade econômica." },
  {
    term: "Privatização",
    forms: ["privatização", "desestatização"],
    definition: "Venda ou transferência de empresas ou serviços do Estado para empresas privadas; desestatização é outro nome para esse processo.",
  },
  {
    term: "Consenso de Washington",
    forms: ["Consenso de Washington"],
    definition: "Lista de recomendações de política econômica formulada em 1989 a partir de instituições sediadas em Washington, como o FMI e o Banco Mundial: disciplina fiscal, abertura comercial, privatizações e desregulamentação.",
  },
  {
    term: "Clube de Roma",
    forms: ["Clube de Roma"],
    definition: "Grupo de cientistas, empresários e políticos fundado em 1968 que encomendou o relatório Os Limites do Crescimento (1972), sobre os riscos de um crescimento econômico sem limites.",
  },
  {
    term: "Crise de 1929",
    forms: ["crise de 1929", "Grande Depressão"],
    definition: "Crise econômica iniciada com a quebra da Bolsa de Nova York, em outubro de 1929, que espalhou falências e desemprego por muitos países nos anos 1930 (a Grande Depressão).",
  },
  {
    term: "Bill of Rights",
    forms: ["Bill of Rights"],
    definition: "Declaração de Direitos aprovada na Inglaterra em 1689, depois da Revolução Gloriosa, que limitou os poderes do rei e garantiu direitos do Parlamento e dos súditos.",
  },
  {
    term: "Entreguista",
    forms: ["entreguista", "entreguismo"],
    definition: "Termo pejorativo usado por nacionalistas para acusar adversários de “entregar” riquezas ou interesses do país a estrangeiros.",
  },
  { term: "Nativismo", forms: ["nativismo", "nativista"], definition: "Atitude que valoriza quem nasceu no país e desconfia de estrangeiros e de imigrantes." },

  // Institutions, organizations and acronyms
  {
    term: "ONU",
    forms: ["ONU", "Organização das Nações Unidas"],
    definition: "Organização das Nações Unidas: organização internacional criada em 1945, da qual fazem parte quase todos os países, voltada à paz, à segurança e à cooperação.",
  },
  {
    term: "FMI",
    forms: ["FMI", "Fundo Monetário Internacional"],
    definition: "Fundo Monetário Internacional: organização criada em 1944 que acompanha a economia dos países-membros e empresta recursos a países com dificuldades nas contas externas.",
  },
  {
    term: "Banco Mundial",
    forms: ["Banco Mundial"],
    definition: "Instituição financeira internacional criada em 1944 que empresta recursos e dá apoio técnico a projetos de desenvolvimento nos países.",
  },
  {
    term: "STF",
    forms: ["STF", "Supremo Tribunal Federal"],
    definition: "Supremo Tribunal Federal: o tribunal mais alto do país, cuja principal função é guardar a Constituição.",
  },
  {
    term: "TSE",
    forms: ["TSE", "Tribunal Superior Eleitoral"],
    definition: "Tribunal Superior Eleitoral: órgão máximo da Justiça Eleitoral, que organiza e fiscaliza as eleições.",
  },
  {
    term: "TCU",
    forms: ["TCU", "Tribunal de Contas da União"],
    definition: "Tribunal de Contas da União: órgão que auxilia o Congresso Nacional a fiscalizar o uso do dinheiro público federal.",
  },
  {
    term: "PEC",
    forms: ["PEC", "Proposta de Emenda à Constituição"],
    definition: "Proposta de Emenda à Constituição: projeto que altera o texto da Constituição; precisa de três quintos dos votos, em dois turnos, na Câmara e no Senado.",
  },
  {
    term: "MARE",
    forms: ["MARE"],
    definition: "Ministério da Administração Federal e Reforma do Estado, criado em 1995 e comandado por Luiz Carlos Bresser-Pereira, que conduziu a reforma gerencial do Estado.",
  },
  {
    term: "SUS",
    forms: ["SUS", "Sistema Único de Saúde"],
    definition: "Sistema Único de Saúde: sistema público criado pela Constituição de 1988, com acesso universal e gratuito às ações e aos serviços de saúde.",
  },
  {
    term: "FGTS",
    forms: ["FGTS"],
    definition: "Fundo de Garantia do Tempo de Serviço: depósito mensal que o empregador faz em uma conta em nome do trabalhador, que pode ser sacado em situações como a demissão sem justa causa.",
  },
  {
    term: "Previdência social",
    forms: ["previdência social"],
    definition: "Seguro público que paga aposentadorias, pensões e outros benefícios a quem contribui, financiado por contribuições de trabalhadores e empregadores.",
  },

  // Economy and public budget
  {
    term: "PIB",
    forms: ["PIB", "Produto Interno Bruto"],
    definition: "Produto Interno Bruto: valor de todos os bens e serviços finais produzidos em um país em um período; mede o tamanho da economia.",
  },
  {
    term: "Selic",
    forms: ["Selic", "taxa Selic"],
    definition: "Taxa básica de juros da economia brasileira, definida pelo Comitê de Política Monetária (Copom) do Banco Central; serve de referência para os outros juros.",
  },
  {
    term: "Banco Central",
    forms: ["Banco Central"],
    caseSensitive: true,
    definition: "Instituição pública responsável pela política monetária (controla a quantidade de moeda e os juros para manter a inflação na meta) e pela supervisão do sistema financeiro.",
  },
  {
    term: "Tesouro Nacional",
    forms: ["Tesouro Nacional"],
    definition: "Órgão do Ministério da Fazenda que administra o caixa do governo federal e a dívida pública, inclusive com a emissão de títulos públicos.",
  },
  {
    term: "Dívida pública",
    forms: ["dívida pública", "Dívida Pública Federal"],
    definition: "Total que o governo deve a quem lhe emprestou dinheiro, em geral por meio da venda de títulos públicos.",
  },
  { term: "Déficit", forms: ["déficit"], definition: "Situação em que as despesas superam as receitas em um período; o contrário é o superávit." },
  { term: "Superávit", forms: ["superávit"], definition: "Situação em que as receitas superam as despesas em um período; o contrário é o déficit." },
  { term: "Arrecadação", forms: ["arrecadação"], definition: "Dinheiro que o governo recebe com a cobrança de tributos." },
  {
    term: "Carga tributária",
    forms: ["carga tributária"],
    definition: "Total de tributos arrecadados no país em relação ao tamanho da economia (PIB), em geral expresso em porcentagem.",
  },
  { term: "Base de cálculo", forms: ["base de cálculo"], definition: "Valor sobre o qual se aplica a alíquota de um tributo, como a renda no imposto de renda." },
  {
    term: "LDO",
    forms: ["LDO", "Lei de Diretrizes Orçamentárias"],
    definition: "Lei de Diretrizes Orçamentárias: lei anual que define as metas e prioridades do governo e orienta a elaboração do orçamento do ano seguinte.",
  },
  {
    term: "LOA",
    forms: ["LOA", "Lei Orçamentária Anual"],
    definition: "Lei Orçamentária Anual: a lei do orçamento, que estima as receitas e fixa as despesas do governo para o ano.",
  },
  {
    term: "PPA",
    forms: ["PPA", "Plano Plurianual"],
    definition: "Plano Plurianual: lei que define os programas e as metas do governo para quatro anos, do segundo ano de um mandato ao primeiro do seguinte.",
  },

  // Government, elections and parliament
  {
    term: "Parlamentarismo",
    forms: ["parlamentarismo", "parlamentarista"],
    definition: "Sistema de governo em que o chefe de governo (o primeiro-ministro) depende da confiança do parlamento, que pode substituí-lo; o chefe de Estado é outra pessoa, como um monarca ou um presidente.",
  },
  {
    term: "Presidencialismo",
    forms: ["presidencialismo", "presidencialista"],
    definition: "Sistema de governo em que o presidente, eleito para um mandato fixo, é ao mesmo tempo chefe de Estado e de governo e não depende da confiança do parlamento para continuar no cargo.",
  },
  {
    term: "Semipresidencialismo",
    forms: ["semipresidencialismo"],
    definition: "Sistema de governo que combina um presidente eleito pelo voto popular, com poderes próprios, e um primeiro-ministro que depende da confiança do parlamento, como na França.",
  },
  {
    term: "Impeachment",
    forms: ["impeachment"],
    definition: "Processo em que o Legislativo julga e pode afastar do cargo o presidente da República ou outras autoridades por crime de responsabilidade; no caso do presidente, a Câmara autoriza a abertura e o Senado julga.",
  },
  {
    term: "Plenário",
    forms: ["plenário"],
    definition: "Reunião de todos os membros de uma casa legislativa ou de um tribunal para debater e votar; também é o nome do local dessas sessões.",
  },
  {
    term: "Quórum",
    forms: ["quórum", "quorum"],
    definition: "Número mínimo de presentes ou de votos exigido para que uma sessão funcione ou para que uma decisão seja aprovada.",
  },
  { term: "Sufrágio", forms: ["sufrágio"], definition: "Direito de votar em eleições e consultas populares." },
  {
    term: "Sistema proporcional",
    forms: ["sistema proporcional", "eleição proporcional"],
    definition: "Sistema eleitoral em que as vagas são distribuídas entre os partidos na proporção dos votos de cada um; no Brasil, elege deputados e vereadores.",
  },
  {
    term: "Sistema majoritário",
    forms: ["sistema majoritário", "eleição majoritária"],
    definition: "Sistema eleitoral em que vence quem recebe mais votos; no Brasil, elege presidente, governadores, prefeitos e senadores.",
  },
  {
    term: "Coligação",
    forms: ["coligação"],
    definition: "Aliança entre partidos para disputar uma eleição. Desde 2020, as coligações são proibidas nas eleições para deputados e vereadores.",
  },
  {
    term: "Fidelidade partidária",
    forms: ["fidelidade partidária"],
    definition: "Regra segundo a qual o mandato de deputados e vereadores pertence ao partido: quem troca de legenda sem justa causa pode perder o cargo.",
  },
  {
    term: "Cláusula de barreira",
    forms: ["cláusula de barreira", "cláusula de desempenho"],
    definition: "Regra que reserva o acesso ao fundo partidário e à propaganda gratuita no rádio e na TV aos partidos que alcançam um desempenho mínimo nas eleições para a Câmara dos Deputados.",
  },
  {
    term: "Ficha Limpa",
    forms: ["Ficha Limpa", "Lei da Ficha Limpa"],
    definition: "Lei Complementar nº 135/2010, nascida de um projeto de iniciativa popular, que torna inelegíveis por oito anos, entre outros casos, pessoas condenadas por decisão de órgão colegiado por certos crimes.",
  },
  {
    term: "Alistamento eleitoral",
    forms: ["alistamento eleitoral"],
    definition: "Inscrição de uma pessoa como eleitora na Justiça Eleitoral, que dá origem ao título de eleitor.",
  },
  {
    term: "Clientelismo",
    forms: ["clientelismo", "clientelista"],
    definition: "Troca de favores entre políticos e eleitores ou grupos: empregos, obras ou benefícios em troca de apoio e de votos.",
  },
  {
    term: "Burocracia",
    forms: ["burocracia", "burocrático", "burocrática"],
    definition: "Conjunto de funcionários e de regras impessoais que fazem funcionar uma organização, como o Estado ou um partido.",
  },
  {
    term: "Pluralismo",
    forms: ["pluralismo", "pluralista"],
    definition: "Convivência e reconhecimento de diferentes grupos, ideias e partidos na vida política; a Constituição de 1988 inclui o pluralismo político entre os fundamentos da República.",
  },
  {
    term: "Sociedade civil",
    forms: ["sociedade civil"],
    definition: "Conjunto de organizações e grupos que não fazem parte do Estado, como associações, sindicatos, movimentos sociais e organizações não governamentais.",
  },
];

/** Other ways the lessons write a concept they define (key: the concept term as written in the lesson). */
export const CONCEPT_ALIASES: Record<string, string[]> = {
  "Estado de bem-estar social": ["Estado de bem-estar", "Estado do bem-estar social", "welfare state"],
  Pluripartidarismo: ["multipartidarismo"],
  "Laissez faire": ["laissez-faire"],
};
