import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloFundamentos: SeedModule = {
  slug: "fundamentos-da-politica",
  number: 1,
  title: "Fundamentos da política",
  summary:
    "Poder, Estado e governo; formas de Estado e de governo; Constituição e direitos fundamentais; soberania popular, cidadania e participação; democracias e autocracias; e as principais teorias da democracia.",
  area: "FUNDAMENTOS",
  stage: "FOUNDATIONS",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "politica-estado-e-governo",
      number: 1,
      title: "Poder político, Estado e governo",
      objective: "Distinguir as formas de poder e reconhecer o que caracteriza o Estado e o governo, segundo os livros didáticos do acervo.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Poder, Estado e governo aparecem juntos no noticiário, mas não são sinônimos. Esta lição segue Coelho e Salles (2015) e Coelho (2014), que classificam o poder pelos meios com que é exercido e distinguem o Estado do governo, com exemplos da Constituição de 1988. Ela explica os conceitos, sem avaliar governos nem instituições.",
        blocks: [
          { type: "heading", text: "O que é poder" },
          {
            type: "definition",
            term: "Poder",
            text: "Segundo Coelho e Salles (2015), na formulação mais geral, poder é a “capacidade que um indivíduo, ou grupo de indivíduos, tem de influenciar o comportamento de outras pessoas”. Não é algo material de que alguém se aproprie, como ouro ou terras: “o poder não pode ser detido, mas exercido”. Quem tem muito dinheiro, mas não o usa para influenciar ninguém, é rico, e não poderoso.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Para os autores, a ciência política estuda “o exercício, a distribuição e a organização do poder na sociedade”. Toda relação de poder tem quatro elementos: o sujeito, que exerce o poder; o objeto, sobre quem ele é exercido; o meio, isto é, o bem ou recurso usado; e o fim, o objetivo buscado. A classificação antiga, de Aristóteles, separava as formas de poder pelo fim; a moderna, adotada pelos autores, separa-as pelo meio.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Os meios do poder: bens, ideias e força" },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), a classificação moderna foi formulada por Norberto Bobbio, com base em Max Weber, e distingue três formas de poder:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "comparison",
            title: "Três formas de poder, pelo meio empregado",
            orderNote: "A ordem segue a apresentação de Coelho e Salles (2015); não indica importância.",
            items: [
              {
                label: "Econômico",
                heading: "A posse de bens escassos",
                text: "Meio: a posse de bens necessários numa situação de escassez, como terras, máquinas ou dinheiro. Exemplos dos autores: a empresa que condiciona os operários a uma rotina e a uma jornada em troca de salário; o banco que empresta em troca de juros. O que o distingue: funda-se na posse do bem, e não na coerção física.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Ideológico",
                heading: "A influência das ideias",
                text: "Meio: ideias difundidas por quem tem autoridade, que orientam o comportamento de quem as aceita. Exemplos dos autores: religiões e seus sacerdotes; líderes políticos, sindicais e intelectuais; jornais, rádio e televisão. O que o distingue: dispensa a coerção física e não depende da necessidade material das pessoas.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Político",
                heading: "A força física",
                text: "Meio: nas palavras de Bobbio citadas pelos autores, a “posse dos instrumentos através dos quais se exerce a força física”, isto é, das armas. Exemplos dos autores: o Estado obriga a pagar impostos e a cumprir as leis, sob pena de multa, prisão ou apreensão de bens. O que o distingue: a força é necessária, mas não suficiente, como mostra a próxima seção.",
                sources: ["pnap-ciencia-politica"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "Partidos, sindicatos, associações e empresas agem politicamente, mas, para os autores, procuram influenciar o Estado, e não exercer o poder político no lugar dele. Weber, citado no livro, chama a ação dos partidos de “ação politicamente orientada”, distinta da “ação política propriamente dita”: fora do Estado, os partidos exercem poder ideológico, e não político. Nesta lição, chamamos de política tanto o exercício do poder político quanto as ações que procuram influenciá-lo.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "O Estado e o monopólio da força legítima" },
          {
            type: "paragraph",
            text: "A força não basta: se bastasse, criminosos que sequestram e matam exerceriam poder político, observam Coelho e Salles (2015). O que separa o Estado de máfias e grupos armados, para os autores, são duas noções: legitimidade e monopólio.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "definition",
            term: "Estado",
            text: "Segundo Coelho (2014), a organização que exerce o poder supremo sobre o conjunto de indivíduos que ocupam um território. Para o sociólogo alemão Max Weber, citado pelo autor, o que a caracteriza é o “monopólio do exercício legítimo da força” em uma sociedade: só as organizações estatais têm o reconhecimento da população para estabelecer regras obrigatórias para todos, cobrar impostos, julgar e punir.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "Legitimidade, aqui, é reconhecimento: para Coelho e Salles (2015), “certa dose de consentimento” dos governados é sempre necessária para que se fale em Estado; sem ela, o monopólio da força equivaleria ao poder de um déspota. Com base em Bobbio, os autores atribuem ao poder estatal exclusividade (não admite grupos armados independentes), universalidade (decide em nome de toda a coletividade) e inclusividade (pode intervir em qualquer esfera da vida social, sem que isso signifique regular tudo). No Brasil, esse Estado é a República Federativa do Brasil, que “constitui-se em Estado Democrático de Direito” (art. 1º).",
            sources: ["pnap-ciencia-politica", "cf88-art1"],
          },
          { type: "heading", text: "Governo: quem dirige o Executivo" },
          {
            type: "definition",
            term: "Governo",
            text: "Coelho (2014) e Coelho e Salles (2015) chamam de governo o Poder Executivo, conjunto de instituições que asseguram o cumprimento das leis. Ele tem papel preponderante porque controla os meios de coerção do Estado: recolhe os impostos que sustentam todos os Poderes, garante a segurança e executa as políticas do Estado. Os autores ressalvam que isso não torna suas funções mais importantes que as dos outros Poderes.",
            sources: ["pnap-estado-governo-mercado", "pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "A Constituição chama de Poderes da União o Legislativo, o Executivo e o Judiciário, “independentes e harmônicos entre si” (art. 2º). O Executivo é chefiado pelo presidente da República, pelos governadores e pelos prefeitos; segundo o Senado, cabe ao Executivo federal “administrar o país, executar as leis aprovadas pelo Legislativo e conduzir a política externa”. Esses cargos têm mandatos com prazo: o do presidente, por exemplo, é de quatro anos (art. 82).",
            sources: ["cf88-art2", "pnap-ciencia-politica", "senado-verifica-poder-executivo", "cf88-art82"],
          },
          {
            type: "example",
            title: "Situação hipotética: nova prefeita em Vale Alto",
            text: "No município fictício de Vale Alto, uma eleição leva uma nova prefeita ao cargo. Mudou o governo municipal, isto é, quem chefia o Executivo local. Não mudou o Estado: Vale Alto continua autônomo nos termos da Constituição (art. 18), e a nova prefeita dirige a mesma administração que a anterior. O exemplo mostra como os conceitos separam Estado e governo; não indica se a troca foi boa ou ruim para a cidade.",
            sources: ["cf88-art18"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As classificações são as de Coelho e Salles (2015) e Coelho (2014), que resumem Weber, Bobbio e Aristóteles, cujas obras não estão no acervo. Os livros não definem a palavra política isoladamente; a definição usada acima é uma ferramenta desta lição. A relação entre os Poderes no Brasil é tema do módulo Como o Brasil se organiza.",
          },
        ],
        relatedConcepts: [
          {
            term: "Legitimidade",
            explanation:
              "Segundo Coelho e Salles (2015), o reconhecimento, pelos governados, do uso da força por quem governa; sem ele, o monopólio da força equivaleria ao poder de um déspota.",
          },
          {
            term: "Poderes e funções do Estado",
            explanation:
              "Coelho e Salles (2015) distinguem as funções legislativa, executiva e judiciária, que dizem respeito à natureza dos atos, dos Poderes, estruturas do Estado que podem exercer mais de uma função.",
          },
          {
            term: "Administração Pública",
            explanation:
              "Para Coelho e Salles (2015), o meio pelo qual o Estado exerce regularmente o seu poder sobre a sociedade, inclusive ao prestar serviços como o policiamento e a educação pública.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho e Salles (2015), o que define o poder?",
            options: [
              { id: "a", text: "A posse de bens valiosos, como terras e dinheiro." },
              { id: "b", text: "O exercício de influência sobre o comportamento de outras pessoas." },
              { id: "c", text: "A ocupação de um cargo público." },
            ],
            correctOptionId: "b",
            explanation:
              "Para os autores, o poder não pode ser detido, mas exercido: ele se define pela influência sobre o comportamento de outras pessoas. Terras e dinheiro são meios que podem ser usados para isso, mas quem os tem sem influenciar ninguém é rico, e não poderoso. Ocupar um cargo também não aparece na definição; o que conta é o exercício da influência.",
          },
          {
            id: "q2",
            prompt: "Uma comunidade religiosa orienta seus fiéis a doar parte da renda, e eles doam. Na classificação apresentada por Coelho e Salles (2015), que forma de poder é essa?",
            options: [
              { id: "a", text: "Poder ideológico." },
              { id: "b", text: "Poder econômico." },
              { id: "c", text: "Poder político." },
            ],
            correctOptionId: "a",
            explanation:
              "A influência vem de ideias e valores difundidos por quem tem autoridade, o que os autores chamam de poder ideológico; religiões e seus sacerdotes estão entre os exemplos do livro. O poder econômico se apoia na posse de bens escassos, e o político, nos instrumentos da força física, que a comunidade religiosa não usa nesse caso.",
          },
          {
            id: "q3",
            prompt: "Segundo Weber, na leitura de Coelho (2014), o que distingue o Estado de um grupo armado que controla um território?",
            options: [
              { id: "a", text: "O Estado sempre usa mais força do que qualquer outro grupo." },
              { id: "b", text: "O Estado nunca recorre à força física." },
              { id: "c", text: "O Estado detém o monopólio do exercício legítimo da força, reconhecido pela população." },
            ],
            correctOptionId: "c",
            explanation:
              "O traço distintivo é o monopólio do exercício legítimo da força: só as organizações estatais têm o reconhecimento da população para estabelecer regras, cobrar impostos, julgar e punir. A quantidade de força não é o critério, já que grupos armados também a usam. E o Estado recorre à força em última instância, por exemplo para fazer cumprir as leis.",
          },
          {
            id: "q4",
            prompt: "Depois de uma eleição, outra pessoa assume a Presidência da República. Nos termos desta lição, o que mudou?",
            options: [
              { id: "a", text: "O governo, isto é, quem chefia o Poder Executivo." },
              { id: "b", text: "O Estado brasileiro, que passa a ter outra organização." },
              { id: "c", text: "O número de Poderes da União." },
            ],
            correctOptionId: "a",
            explanation:
              "Mudou o governo: Coelho (2014) e Coelho e Salles (2015) chamam de governo o Poder Executivo, e o mandato presidencial tem duração de quatro anos (art. 82). A organização do Estado prevista no art. 18 não muda com a eleição, e os Poderes da União continuam a ser três, como diz o art. 2º.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta o objeto da ciência política (p. 7), os quatro elementos do poder e a diferença entre as classificações clássica e moderna (p. 11–12), a definição de poder e a ideia de que ele é exercido, e não detido (p. 15), as formas econômica, ideológica e política, com os exemplos dos autores (p. 16–20), as noções de legitimidade e monopólio e a necessidade de consentimento (p. 20–21), a distinção de Weber entre ação política e ação politicamente orientada (p. 23–24), as três características do poder estatal segundo Bobbio (p. 24–25), a distinção entre Poderes e funções (p. 27–29), os chefes do Executivo nas três esferas (Quadro 3, p. 30), a preponderância do governo e sua ressalva (p. 34–35) e a Administração Pública como meio de exercício do poder (p. 36–37).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta a definição de Estado como organização que exerce o poder supremo sobre um território e o monopólio do exercício legítimo da força segundo Weber (p. 13–14), a função executiva como a que assegura o cumprimento das leis (p. 15) e o uso de governo para designar o Poder Executivo, que dispõe dos meios coercitivos (p. 16–17).",
        },
        {
          key: "cf88-art1",
          supports: "Sustenta que a República Federativa do Brasil se constitui em Estado Democrático de Direito (art. 1º, caput).",
        },
        {
          key: "cf88-art2",
          supports: "Sustenta que Legislativo, Executivo e Judiciário são os Poderes da União, independentes e harmônicos entre si (art. 2º).",
        },
        {
          key: "cf88-art18",
          supports:
            "Sustenta que a organização político-administrativa compreende a União, os estados, o Distrito Federal e os municípios, todos autônomos nos termos da Constituição (art. 18, caput).",
        },
        {
          key: "cf88-art82",
          supports: "Sustenta que o mandato do presidente da República é de quatro anos (art. 82).",
        },
        {
          key: "senado-verifica-poder-executivo",
          supports: "Sustenta as funções do Poder Executivo federal: administrar o país, executar as leis aprovadas pelo Legislativo e conduzir a política externa (abertura do texto).",
        },
      ],
    },
    {
      slug: "formas-de-estado-e-de-governo",
      number: 2,
      title: "Formas de Estado e de governo",
      objective: "Comparar Estado unitário e federativo, república e monarquia e presidencialismo e parlamentarismo, situando o Brasil em cada par.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "O poder do Estado, visto na lição anterior, pode ser organizado de maneiras diferentes. Esta lição apresenta três pares de conceitos com base em Coelho e Salles (2015), Coelho (2014) e Silva Júnior (2014) e mostra onde a Constituição de 1988 situa o Brasil em cada um. Ela descreve as formas sem apontar uma como melhor.",
        blocks: [
          { type: "heading", text: "Estado unitário e Estado federativo" },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), o Estado pode ter uma só esfera de organização político-administrativa ou mais de uma. Nos Estados unitários, como França, Chile e Israel nos exemplos dos autores, há uma única ordem política, jurídica e administrativa; autoridades locais podem existir, mas sem autonomia política para se governar por normas próprias. Nos Estados federativos, há diferentes centros de poder, com autonomia entre as esferas de governo, e a separação entre Executivo, Legislativo e Judiciário se reproduz nas esferas subnacionais.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "definition",
            term: "Federação",
            text: "Segundo Coelho e Salles (2015), forma de organização inventada nos Estados Unidos no fim do século XVIII: esferas de governo autônomas convivem sob uma constituição que distribui as competências entre elas. Na federação, a união dos membros é permanente e indissolúvel; na confederação, é temporária e admite a secessão, isto é, a saída de um membro. Para os autores, a federação é ainda um Estado composto, e a confederação, uma composição de Estados.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "A Constituição de 1988 define o Brasil como República Federativa, formada pela “união indissolúvel dos Estados e Municípios e do Distrito Federal” (art. 1º), e lista a União, os estados, o Distrito Federal e os municípios como partes autônomas de sua organização (art. 18). Para Coelho e Salles (2015), o Brasil inovou ao incluir municípios e Distrito Federal na federação, mas a autonomia municipal é parcial: há Executivo e Legislativo municipais, e não Judiciário. A forma federativa é um dos limites às emendas constitucionais (art. 60, § 4º), tema da próxima lição.",
            sources: ["cf88-art1", "cf88-art18", "pnap-ciencia-politica", "cf88-art60"],
          },
          { type: "heading", text: "República e monarquia" },
          {
            type: "comparison",
            title: "República e monarquia",
            intro:
              "Antes da federação americana, segundo Coelho e Salles (2015), havia duas formas básicas de Estado, além do império, usado em casos especiais para governar territórios amplos e culturas diversas.",
            orderNote: "A ordem segue a apresentação dos autores; não indica preferência.",
            items: [
              {
                label: "República",
                heading: "O topo do poder vem da escolha do povo",
                text: "Como se chega ao topo: a mais alta função do Estado resulta da escolha do povo, por eleições diretas ou indiretas. Origem do nome: res publica, a coisa pública, em latim. Na história: até a Idade Média, foi adotada só por Estados pequenos, como Roma e Atenas em certos períodos, pela dificuldade de reunir um povo espalhado para deliberar.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Monarquia",
                heading: "O topo do poder passa por herança",
                text: "Como se chega ao topo: por direito hereditário, sem escolha popular. Na história: foi comum tanto a Estados pequenos, como o Principado de Mônaco, quanto a grandes, como a França do Antigo Regime. Monarquias parlamentares: nos exemplos dos autores, como Espanha e Grã-Bretanha, o rei ou a rainha exerce uma chefia de Estado fundamentalmente protocolar.",
                sources: ["pnap-ciencia-politica"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "Segundo os autores, a federação americana tornou a república compatível com territórios amplos e inventou o presidencialismo, que eles descrevem, grosso modo, como “a constituição de um monarca temporário por escolha popular”.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Presidencialismo e parlamentarismo" },
          {
            type: "paragraph",
            text: "Para Coelho e Salles (2015), presidencialismo e parlamentarismo, as duas principais formas de governo nas democracias liberais, diferem na relação entre Executivo e Legislativo e na duração dos mandatos. Não diferem na força do governo, que não deriva da sua forma. E o parlamentarismo não se confunde com o governo de assembleia, em que uma assembleia concentra as funções executivas e legislativas.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "comparison",
            title: "Presidencialismo e parlamentarismo",
            orderNote: "A ordem segue a apresentação de Coelho e Salles (2015); não indica preferência.",
            items: [
              {
                label: "Presidencialismo",
                heading: "Mandatos fixos, separação rígida",
                text: "Quem chefia: o presidente é ao mesmo tempo chefe de Estado e chefe de governo. Mandatos: os do presidente e os dos parlamentares são fixos, e nenhum Poder interfere na duração do mandato do outro. Separação: rígida; o presidente não pode dissolver o parlamento, e o parlamento só pode destituir o presidente no caso extremo de impeachment por crime de responsabilidade.",
                sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
              },
              {
                label: "Parlamentarismo",
                heading: "Governo apoiado pela maioria do parlamento",
                text: "Quem chefia: o primeiro-ministro, sempre um parlamentar, chefia o governo; a chefia de Estado cabe a um rei, a uma rainha ou a um presidente. Mandatos: o governo dura enquanto a maioria do parlamento o sustentar e pode dissolver o parlamento e convocar eleições quando não houver maioria. Separação: flexível, mas, uma vez formado, o governo exerce suas funções separado do parlamento.",
                sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "No Brasil, o Executivo é exercido pelo presidente da República, auxiliado pelos ministros de Estado (art. 76), com mandato de quatro anos (art. 82); se a Câmara dos Deputados admitir, por dois terços, uma acusação por crime de responsabilidade, o julgamento cabe ao Senado Federal (art. 86). Qual sistema é melhor? Para Coelho e Salles (2015), a resposta “não pode ser conclusiva”: no mundo real, “tudo depende, fundamentalmente, da cultura e da experiência política de cada sociedade”. Na síntese de Silva Júnior (2014), o presidencialismo tende a separar e contrapor os Poderes, o que favorece a responsabilização dos governantes pelos eleitores; o parlamentarismo tende a ampliar a inclusão, mas dificulta essa responsabilização.",
            sources: ["cf88-art76", "cf88-art82", "cf88-art86", "pnap-ciencia-politica", "ufal-ciencia-politica-3"],
          },
          {
            type: "example",
            title: "Caso real: o plebiscito de 1993",
            text: "Segundo Coelho e Salles (2015), a polarização entre parlamentarismo e presidencialismo na Assembleia Nacional Constituinte de 1987–1988 foi tão forte que os constituintes convocaram um plebiscito, realizado em 1993, para que o eleitorado decidisse diretamente. O eleitorado manteve o presidencialismo por ampla maioria, e os autores observam que, no Brasil, o tema volta “de tempos em tempos”. O caso mostra o sistema de governo decidido por consulta direta; o livro não traz os números da votação nem avalia a escolha.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Coelho e Salles (2015) apenas mencionam outras formas, como o semipresidencialismo da França e o governo colegiado da Suíça. Os exemplos de países são dos autores e refletem a data dos livros. A divisão de competências entre União, estados, Distrito Federal e municípios é tratada no módulo Como o Brasil se organiza.",
          },
        ],
        relatedConcepts: [
          {
            term: "Chefe de Estado e chefe de governo",
            explanation:
              "Segundo Coelho e Salles (2015), no presidencialismo os dois papéis cabem ao presidente; no parlamentarismo, a chefia de Estado, fundamentalmente protocolar, cabe a um monarca ou a um presidente, e a de governo, ao primeiro-ministro.",
          },
          {
            term: "Confederação",
            explanation:
              "Para Coelho e Salles (2015), união temporária de Estados, com direito à secessão; é uma composição de Estados, e não um Estado composto, como a federação.",
          },
          {
            term: "Governo de assembleia",
            explanation:
              "Forma que Coelho e Salles (2015) distinguem do parlamentarismo: a assembleia concentra as funções executivas e legislativas, sem uma instituição separada que governe e preste contas a ela.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho e Salles (2015), como ficam as autoridades locais em um Estado unitário?",
            options: [
              { id: "a", text: "Podem existir, mas não têm autonomia política para se governar por normas próprias." },
              { id: "b", text: "Têm a mesma autonomia política que o governo nacional." },
              { id: "c", text: "Não existem: todas as decisões são tomadas na capital." },
            ],
            correctOptionId: "a",
            explanation:
              "Nos Estados unitários há uma única ordem política, jurídica e administrativa; autoridades locais ou regionais podem existir, mas exercem o poder de forma desconcentrada, sem autonomia política. A autonomia entre esferas de governo é traço dos Estados federativos, e os autores não dizem que o Estado unitário dispensa autoridades locais.",
          },
          {
            id: "q2",
            prompt: "Pela descrição de Coelho e Salles (2015), o que distingue a república da monarquia?",
            options: [
              { id: "a", text: "Na república não há parlamento; na monarquia, há." },
              { id: "b", text: "Na república, a mais alta função resulta da escolha do povo; na monarquia, o acesso a ela é hereditário." },
              { id: "c", text: "A república só pode existir em países de território pequeno." },
            ],
            correctOptionId: "b",
            explanation:
              "O critério dos autores é o modo de chegar ao topo do Estado: escolha popular, direta ou indireta, na república; herança, sem escolha popular, na monarquia. A presença de parlamento não é o critério, e há monarquias parlamentares. A república foi associada a Estados pequenos até a Idade Média, mas, segundo os autores, a federação americana a tornou compatível com territórios amplos.",
          },
          {
            id: "q3",
            prompt: "Num país parlamentarista, o primeiro-ministro perde o apoio da maioria do parlamento. Segundo a descrição de Coelho e Salles (2015), o que pode acontecer?",
            options: [
              { id: "a", text: "Nada muda até o fim do mandato, que é fixo como o de um presidente." },
              { id: "b", text: "O chefe de Estado passa a chefiar também o governo." },
              { id: "c", text: "O governo pode cair, ou o parlamento pode ser dissolvido para novas eleições." },
            ],
            correctOptionId: "c",
            explanation:
              "No parlamentarismo, o governo dura enquanto a maioria do parlamento o sustentar e pode dissolver o parlamento e convocar eleições quando não se forma maioria. Mandatos fixos são característica do presidencialismo. E a chefia de Estado, exercida por um monarca ou por um presidente, é fundamentalmente protocolar: a chefia do governo cabe sempre ao primeiro-ministro, que é um parlamentar.",
          },
          {
            id: "q4",
            prompt: "Qual afirmação corresponde à análise de Coelho e Salles (2015) sobre os dois sistemas de governo?",
            options: [
              { id: "a", text: "O presidencialismo sempre produz governos mais fortes." },
              { id: "b", text: "A força de um governo não deriva da sua forma, e, no mundo real, nenhum modelo é melhor que o outro." },
              { id: "c", text: "No parlamentarismo, Executivo e Legislativo formam um único órgão." },
            ],
            correctOptionId: "b",
            explanation:
              "Os autores afirmam que a força ou a fraqueza de um governo não derivam da sua forma e que, no mundo real, tudo depende da cultura e da experiência política de cada sociedade. Por isso a alternativa a, que associa a força do governo a uma das formas, não corresponde à análise deles. A alternativa c confunde o parlamentarismo, em que as funções executivas e legislativas ficam separadas, com o governo de assembleia, em que elas se fundem.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a distinção entre Estados unitários e federativos e seus exemplos (p. 29–30), a inclusão de municípios e Distrito Federal na federação brasileira e a autonomia municipal parcial (Quadro 3, p. 30), a origem da federação, a definição de república, monarquia e império e as novidades da federação americana, inclusive o presidencialismo (p. 31–32), a diferença entre federação e confederação (p. 32–33), a chefia de Estado e de governo nos dois sistemas (p. 104), a distinção entre governo forte e forma de governo e entre parlamentarismo e governo de assembleia (p. 105), os mandatos e a separação rígida ou flexível (p. 106) e a avaliação inconclusiva dos autores e o plebiscito de 1993 (p. 107).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta a descrição da separação rígida entre Executivo e Legislativo no presidencialismo e flexível no parlamentarismo, com a dissolução do parlamento e a duração do governo do primeiro-ministro (p. 18).",
        },
        {
          key: "ufal-ciencia-politica-3",
          supports:
            "Sustenta a síntese segundo a qual sistemas presidencialistas tendem a separar e contrapor os Poderes, favorecendo a responsabilização, e sistemas parlamentaristas tendem a ampliar a inclusão e dificultam a responsabilização (p. 57–58 e 60–63).",
        },
        {
          key: "cf88-art1",
          supports: "Sustenta o nome República Federativa do Brasil e a união indissolúvel de estados, municípios e Distrito Federal (art. 1º, caput).",
        },
        {
          key: "cf88-art18",
          supports: "Sustenta que União, estados, Distrito Federal e municípios compõem a organização político-administrativa, todos autônomos (art. 18, caput).",
        },
        {
          key: "cf88-art60",
          supports: "Sustenta que a forma federativa de Estado está entre os limites às emendas constitucionais (art. 60, § 4º, I).",
        },
        {
          key: "cf88-art76",
          supports: "Sustenta que o Poder Executivo é exercido pelo presidente da República, auxiliado pelos ministros de Estado (art. 76).",
        },
        {
          key: "cf88-art82",
          supports: "Sustenta que o mandato do presidente da República é de quatro anos (art. 82).",
        },
        {
          key: "cf88-art86",
          supports:
            "Sustenta que a acusação contra o presidente é admitida por dois terços da Câmara dos Deputados e que o julgamento por crime de responsabilidade cabe ao Senado Federal (art. 86, caput).",
        },
      ],
    },
    {
      slug: "constituicao-e-direitos-fundamentais",
      number: 3,
      title: "Constituição e direitos fundamentais",
      objective: "Reconhecer o que a Constituição organiza, diferenciar direitos individuais e sociais e explicar os limites às emendas constitucionais.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "A Constituição de 1988 está no topo das normas do país e reúne princípios, regras de organização do Estado e direitos. Esta lição usa o texto constitucional e a explicação de Coelho e Salles (2015) sobre o Estado de Direito para mostrar o que ela contém, como muda e o que não pode ser abolido. Ela descreve as regras, sem avaliar como cada direito é cumprido.",
        blocks: [
          { type: "heading", text: "A lei maior do país" },
          {
            type: "definition",
            term: "Constituição",
            text: "Norma que ocupa o topo do ordenamento jurídico. Coelho e Salles (2015) caracterizam o Estado de Direito por uma hierarquia legal “no topo da qual se encontra a Constituição”, pela divisão e pelo equilíbrio dos Poderes e pela garantia dos direitos fundamentais dos indivíduos. No Brasil, cabe ao Supremo Tribunal Federal a guarda da Constituição (art. 102), que o próprio tribunal descreve como “a lei maior do Brasil”.",
            sources: ["pnap-ciencia-politica", "cf88-art102", "stf-com-voce"],
          },
          {
            type: "paragraph",
            text: "A primeira regra do Estado de Direito, para os autores, é o império da lei: “todos – do mais simples cidadão ao mais alto magistrado – se encontram submetidos ao ordenamento legal”. Por esse critério, dizem, o AI-5 subverteu a hierarquia das leis ao dar ao presidente poderes não previstos na Constituição de 1967.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "A Constituição de 1988 abre com os princípios fundamentais. O art. 1º lista cinco fundamentos da República: a soberania, a cidadania, a dignidade da pessoa humana, os valores sociais do trabalho e da livre iniciativa e o pluralismo político. O art. 3º fixa objetivos, como construir uma sociedade livre, justa e solidária, que orientam as decisões públicas sem indicar, por si sós, as medidas que os alcançam. Seguem-se os direitos e garantias fundamentais (art. 5º em diante) e a organização do Estado (art. 18 em diante).",
            sources: ["cf88-art1", "cf88-art3", "cf88-art5", "cf88-art18"],
          },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), a Constituição em vigor é “considerada muito extensa, muito detalhada” e passou para a história como Constituição Cidadã, nas palavras de Ulysses Guimarães. Os autores atribuem o detalhamento às negociações numa Assembleia Constituinte sem força política hegemônica e ao desejo de, depois do regime militar, garantir no texto as instituições democráticas e os direitos de cidadania.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Direitos individuais e direitos sociais" },
          {
            type: "paragraph",
            text: "O Título II da Constituição trata dos direitos e garantias fundamentais: direitos e deveres individuais e coletivos (art. 5º), direitos sociais (art. 6º e seguintes), nacionalidade, direitos políticos e partidos. A lista não é fechada: o art. 5º, § 2º, diz que os direitos expressos na Constituição não excluem outros decorrentes do regime e dos princípios que ela adota ou de tratados internacionais de que o Brasil seja parte.",
            sources: ["cf88-art5"],
          },
          {
            type: "comparison",
            title: "Direitos individuais e direitos sociais",
            orderNote: "Ordem dos artigos na Constituição: art. 5º, depois art. 6º.",
            items: [
              {
                label: "Direitos individuais",
                heading: "Art. 5º: igualdade perante a lei e liberdades",
                text: "O que diz: todos são iguais perante a lei, com direito à vida, à liberdade, à igualdade, à segurança e à propriedade. Exemplos de incisos: liberdade de manifestação do pensamento, de consciência e de crença; reunião pacífica, sem armas; proteção dos dados pessoais, “inclusive nos meios digitais”. Condições no texto: o anonimato é vedado, a reunião exige aviso prévio à autoridade, e a propriedade atenderá a sua função social. Limite do trecho: o artigo tem dezenas de incisos não citados aqui.",
                sources: ["cf88-art5"],
              },
              {
                label: "Direitos sociais",
                heading: "Art. 6º: educação, saúde, trabalho e outras áreas",
                text: "O que diz: são direitos sociais a educação, a saúde, a alimentação, o trabalho, a moradia, o transporte, o lazer, a segurança, a previdência social, a proteção à maternidade e à infância e a assistência aos desamparados. O parágrafo único prevê renda básica familiar para brasileiros em situação de vulnerabilidade social, nos termos da lei. Condições no texto: valem na forma da Constituição, e a renda básica observa a legislação fiscal e orçamentária. Limite do trecho: o artigo não define como cada direito é financiado ou prestado.",
                sources: ["cf88-art6"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) apontam liberdades como as de expressão, reunião, religião e ir e vir, além do direito à propriedade, como marcas dos regimes liberais do século XIX. E associam a Constituição de 1988 à “universalização dos direitos de cidadania”, que incluiu entre eles os direitos sociais; a luta pelo Sistema Único de Saúde (SUS) é o exemplo dos autores.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Como a Constituição muda" },
          {
            type: "paragraph",
            text: "A Constituição muda por emendas. Pelo art. 60, a proposta pode vir de um terço dos deputados ou dos senadores, do presidente da República ou de mais da metade das Assembleias Legislativas, e só é aprovada com três quintos dos votos dos membros de cada Casa do Congresso Nacional, em dois turnos. A regra geral das votações no Congresso é a maioria dos votos, presente a maioria absoluta dos membros (art. 47). Há ainda limites que nenhuma emenda pode ultrapassar:",
            sources: ["cf88-art60", "cf88-art47"],
          },
          {
            type: "quote",
            text: "§ 4º Não será objeto de deliberação a proposta de emenda tendente a abolir: I - a forma federativa de Estado; II - o voto direto, secreto, universal e periódico; III - a separação dos Poderes; IV - os direitos e garantias individuais.",
            sourceKey: "cf88-art60",
            locator: "art. 60, § 4º",
          },
          {
            type: "definition",
            term: "Cláusulas pétreas",
            text: "Limites que o art. 60, § 4º, impõe às emendas: a proposta que tenda a abolir algum desses itens não pode nem ser votada. Eles retomam temas deste módulo: a federação, o voto, a separação dos Poderes e os direitos individuais do art. 5º.",
            sources: ["cf88-art60"],
          },
          {
            type: "example",
            title: "Situação hipotética: duas propostas de emenda",
            text: "Imagine que deputados fictícios apresentem duas propostas de emenda. A primeira muda a idade mínima para concorrer a um cargo: segue o caminho comum do art. 60 e precisa de três quintos dos votos, em dois turnos, em cada Casa. A segunda acaba com o voto secreto: como tende a abolir um item do § 4º, não pode nem ser objeto de deliberação. O exemplo mostra como o art. 60 organiza a análise; não indica se alguma das mudanças seria desejável.",
            sources: ["cf88-art60"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os trechos citados não esgotam os arts. 5º e 6º, e a lição não traz decisões judiciais que os interpretem nem trata de como o limite do art. 60, § 4º, se aplica a outros direitos. A história das Constituições brasileiras é tema do módulo História política do Brasil.",
          },
        ],
        relatedConcepts: [
          {
            term: "Estado de Direito",
            explanation:
              "Segundo Coelho e Salles (2015), aquele em que vigora o império da lei, com hierarquia legal encabeçada pela Constituição, divisão e equilíbrio dos Poderes e garantia dos direitos fundamentais.",
          },
          {
            term: "Emenda constitucional",
            explanation: "Mudança no texto da Constituição; pelo art. 60, exige três quintos dos votos, em dois turnos, em cada Casa do Congresso Nacional.",
          },
          {
            term: "Constituição Cidadã",
            explanation: "Nome pelo qual, segundo Coelho e Salles (2015), a Constituição de 1988 passou para a história, nas palavras de Ulysses Guimarães.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho e Salles (2015), qual destas características faz parte de um Estado de Direito?",
            options: [
              { id: "a", text: "Uma hierarquia de normas com a Constituição no topo." },
              { id: "b", text: "Um governante acima das leis, para decidir com rapidez em crises." },
              { id: "c", text: "Leis que valem para os cidadãos comuns, mas não para as autoridades." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores caracterizam o Estado de Direito pelo império da lei, pela hierarquia legal encabeçada pela Constituição, pela divisão e equilíbrio dos Poderes e pela garantia dos direitos fundamentais. Um governante acima das leis contraria o império da lei, e, pelo mesmo princípio, as leis valem para todos, do mais simples cidadão ao mais alto magistrado.",
          },
          {
            id: "q2",
            prompt: "Qual destes direitos aparece no art. 6º da Constituição, entre os direitos sociais?",
            options: [
              { id: "a", text: "A liberdade de consciência e de crença." },
              { id: "b", text: "O direito de reunir-se pacificamente, sem armas." },
              { id: "c", text: "A moradia." },
            ],
            correctOptionId: "c",
            explanation:
              "A moradia está na lista de direitos sociais do art. 6º, ao lado de educação, saúde, trabalho e outros. A liberdade de consciência e de crença e o direito de reunião também estão na Constituição, mas no art. 5º, entre os direitos e garantias individuais.",
          },
          {
            id: "q3",
            prompt: "Pelo art. 60, § 2º, o que é preciso para aprovar uma emenda à Constituição?",
            options: [
              { id: "a", text: "Maioria dos votos em uma única votação no Senado." },
              { id: "b", text: "Três quintos dos votos dos membros de cada Casa do Congresso, em dois turnos." },
              { id: "c", text: "Aprovação do presidente da República em um plebiscito." },
            ],
            correctOptionId: "b",
            explanation:
              "A proposta é discutida e votada em cada Casa do Congresso Nacional, em dois turnos, e só é aprovada com três quintos dos votos dos respectivos membros em ambos. Uma votação única em uma só Casa não basta, e o artigo não prevê plebiscito para aprovar emendas; o presidente da República aparece no art. 60 apenas entre os que podem propô-las.",
          },
          {
            id: "q4",
            prompt: "Uma proposta de emenda pretende acabar com o voto secreto. O que diz o art. 60, § 4º?",
            options: [
              { id: "a", text: "Ela pode ser votada normalmente, desde que alcance três quintos dos votos." },
              { id: "b", text: "Ela precisa ser confirmada em referendo." },
              { id: "c", text: "Ela não será objeto de deliberação, porque o voto secreto está entre os limites do § 4º." },
            ],
            correctOptionId: "c",
            explanation:
              "O § 4º impede a deliberação de proposta tendente a abolir o voto direto, secreto, universal e periódico, entre outros itens; por isso, a proposta nem chega à votação dos três quintos do § 2º. O artigo também não prevê referendo para esses casos: a proposta simplesmente não é votada.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta o império da lei e as características do Estado de Direito, inclusive a hierarquia legal com a Constituição no topo, e a análise do AI-5 (p. 90–91), as liberdades e o direito de propriedade como características dos regimes liberais (p. 92), a extensão e o detalhamento da Constituição de 1988, o nome Constituição Cidadã e as razões do detalhamento (p. 155–156) e a universalização dos direitos de cidadania, com a inclusão dos direitos sociais e o exemplo do SUS (p. 163–164).",
        },
        {
          key: "stf-com-voce",
          supports: "Sustenta que o STF descreve a Constituição como a lei maior do Brasil e se apresenta como seu guardião (seção O que é).",
        },
        {
          key: "cf88-art102",
          supports: "Sustenta que compete ao Supremo Tribunal Federal, precipuamente, a guarda da Constituição (art. 102, caput).",
        },
        {
          key: "cf88-art1",
          supports: "Sustenta a lista dos cinco fundamentos da República (art. 1º, caput e incisos).",
        },
        {
          key: "cf88-art3",
          supports:
            "Sustenta os objetivos fundamentais da República citados e, pela nota de escopo, que eles orientam decisões sem indicar, por si sós, as medidas que os alcançam (art. 3º).",
        },
        {
          key: "cf88-art5",
          supports:
            "Sustenta a igualdade perante a lei e os direitos do caput, os incisos sobre manifestação do pensamento, consciência e crença, reunião, propriedade e sua função social (art. 5º, caput, IV, VI, XVI, XXII e XXIII), a proteção dos dados pessoais inclusive nos meios digitais (art. 5º, LXXIX) e a abertura da lista de direitos (art. 5º, § 2º).",
        },
        {
          key: "cf88-art6",
          supports:
            "Sustenta a lista de direitos sociais e a ressalva da forma prevista na Constituição (art. 6º, caput) e a renda básica familiar para quem está em situação de vulnerabilidade social (art. 6º, parágrafo único).",
        },
        {
          key: "cf88-art18",
          supports: "Sustenta que a organização político-administrativa do país aparece a partir do art. 18 (art. 18, caput).",
        },
        {
          key: "cf88-art60",
          supports:
            "Sustenta quem pode propor emendas (art. 60, caput), a votação em dois turnos com três quintos dos votos em cada Casa (art. 60, § 2º) e os limites às emendas (art. 60, § 4º).",
        },
        {
          key: "cf88-art47",
          supports: "Sustenta a regra geral de deliberação por maioria dos votos, presente a maioria absoluta dos membros (art. 47).",
        },
      ],
    },
    {
      slug: "democracia-cidadania-e-direitos",
      number: 4,
      title: "Democracia, cidadania e participação",
      objective: "Explicar como a Constituição organiza a soberania popular, pela representação e pela participação direta, e quem pode votar e ser votado.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "A Constituição de 1988 afirma que todo o poder emana, isto é, vem, do povo. Esta lição mostra como esse poder é exercido no Brasil: pela representação, com eleições, e por instrumentos de participação direta. As regras vêm da Constituição e da Lei nº 9.709/1998, e o contexto, de Coelho e Salles (2015) e Silva Júnior (2014). A lição descreve as regras, sem avaliar seu uso.",
        blocks: [
          { type: "heading", text: "De onde vem o poder" },
          {
            type: "quote",
            text: "Parágrafo único. Todo o poder emana do povo, que o exerce por meio de representantes eleitos ou diretamente, nos termos desta Constituição.",
            sourceKey: "cf88-art1",
            locator: "art. 1º, parágrafo único",
          },
          {
            type: "definition",
            term: "Soberania popular",
            text: "Princípio de que o poder vem do povo, como afirma o art. 1º. Pelo art. 14, ela é exercida pelo sufrágio universal e pelo voto direto e secreto, com valor igual para todos, e, nos termos da lei, por plebiscito, referendo e iniciativa popular. A cidadania aparece no art. 1º como um dos fundamentos da República; nesta lição, chamamos de cidadania a condição de quem participa dessas decisões e tem direitos reconhecidos pela Constituição.",
            sources: ["cf88-art1", "cf88-art14"],
          },
          { type: "heading", text: "Representar ou decidir diretamente" },
          {
            type: "comparison",
            title: "Democracia direta e democracia representativa",
            intro: "Coelho e Salles (2015) distinguem a democracia dos antigos da dos modernos pela forma como o povo participa da vida política.",
            orderNote: "A ordem segue a cronologia apresentada pelos autores; não indica preferência.",
            items: [
              {
                label: "Democracia direta",
                heading: "Os antigos: votar em praça pública",
                text: "Como o povo decide: nas cidades-Estado gregas, os cidadãos se reuniam em praça pública e votavam as questões do Estado, sem representantes. Como se escolhiam funções públicas: as que não exigiam conhecimentos específicos eram sorteadas, o que dava a todos os cidadãos chances iguais; a eleição era vista como método aristocrático, por selecionar os melhores.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Democracia representativa",
                heading: "Os modernos: eleger representantes",
                text: "Como o povo decide: indiretamente, por meio de representantes eleitos; por isso os autores chamam os regimes democráticos contemporâneos de democracias representativas. Como se escolhem os governantes: por eleição, o método que os antigos consideravam aristocrático; o sorteio foi deixado de lado. Regras da representação: sufrágio universal, igual e secreto.",
                sources: ["pnap-ciencia-politica"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "A Constituição de 1988 combina as duas formas: o povo exerce o poder “por meio de representantes eleitos ou diretamente” (art. 1º). Segundo Coelho e Salles (2015), além de consolidar os mecanismos de representação, ela criou “três instrumentos de participação direta”, válidos nos níveis federal, estadual e municipal: o plebiscito, o referendo e as leis de iniciativa popular.",
            sources: ["cf88-art1", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "Plebiscito, referendo e iniciativa popular" },
          {
            type: "paragraph",
            text: "A Lei nº 9.709/1998 define os três instrumentos. A Constituição inclui entre as competências exclusivas do Congresso Nacional autorizar referendo e convocar plebiscito (art. 49, XV).",
            sources: ["lei-9709-1998", "cf88-art49"],
          },
          {
            type: "definition",
            term: "Plebiscito",
            text: "Consulta convocada antes de um ato legislativo ou administrativo, como uma lei ou uma decisão de governo. Pelo voto, o povo aprova ou rejeita o que lhe foi submetido.",
            sources: ["lei-9709-1998"],
          },
          {
            type: "definition",
            term: "Referendo",
            text: "Consulta convocada depois de um ato legislativo ou administrativo. O povo ratifica, isto é, confirma, ou rejeita o que já foi decidido.",
            sources: ["lei-9709-1998"],
          },
          {
            type: "definition",
            term: "Iniciativa popular",
            text: "Apresentação à Câmara dos Deputados de um projeto de lei, isto é, uma proposta de nova lei, assinado por pelo menos 1% do eleitorado nacional, distribuído por no mínimo cinco estados, com pelo menos 0,3% dos eleitores de cada um deles.",
            sources: ["lei-9709-1998", "cf88-art61"],
          },
          {
            type: "example",
            title: "Situação hipotética: o distrito de Vale do Sabiá quer virar município",
            text: "Moradores do distrito fictício de Vale do Sabiá querem que ele se torne município. Pelo art. 18, § 4º, da Constituição, a criação de municípios se faz por lei estadual, dentro do período fixado por lei complementar federal, e depende de consulta prévia, mediante plebiscito, às populações dos municípios envolvidos, após a divulgação de estudos de viabilidade. A consulta vem antes da decisão; por isso é um plebiscito. Se viesse depois da lei, para confirmá-la ou rejeitá-la, seria um referendo, mas, nesse caso, a Constituição exige a consulta prévia. O exemplo mostra a ordem dos passos; não indica se a criação do município seria vantajosa.",
            sources: ["cf88-art18", "lei-9709-1998"],
          },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), até a edição do livro, quatro projetos de iniciativa popular tinham virado lei desde 1988, entre eles “o que tornou a compra de votos crime passível de cassação” (Lei nº 9.840/1999) e o da ficha limpa (Lei Complementar nº 135/2010). A teoria democrática também discute esses instrumentos: na leitura de Fung e Cohen apresentada por Silva Júnior (2014), mecanismos plebiscitários pedem que a pessoa se manifeste só “em termos de sim ou não” e podem dispensar a discussão racional. O debate é retomado na lição Teorias da democracia.",
            sources: ["pnap-ciencia-politica", "ufal-ciencia-politica-3"],
          },
          { type: "heading", text: "Quem vota e quem pode ser votado" },
          {
            type: "paragraph",
            text: "Pelo art. 14, § 1º, o alistamento eleitoral, o registro da pessoa como eleitora, e o voto são obrigatórios para os maiores de 18 anos e facultativos, isto é, opcionais, para os analfabetos, para os maiores de 70 anos e para os maiores de 16 e menores de 18 anos. Estrangeiros e, durante o serviço militar obrigatório, os conscritos não podem se alistar (§ 2º). Para ser candidato, o § 3º exige, entre outras condições, nacionalidade brasileira, alistamento eleitoral, domicílio eleitoral na circunscrição, filiação partidária e idade mínima, que vai de 18 anos, para vereador, a 35 anos, para presidente, vice-presidente e senador.",
            sources: ["cf88-art14"],
          },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) explicam as regras da representação: no sufrágio universal, todo cidadão pode eleger e ser eleito, independentemente de sexo, raça, renda, religião ou convicção política, o que não impede exigências como a idade mínima; no sufrágio igual, cada voto tem o mesmo peso; no secreto, a escolha é sigilosa, o que protege o eleitor de pressões. Os autores registram que os analfabetos ficaram excluídos do sistema eleitoral até 1988; hoje, pelo art. 14, eles podem votar, mas são inelegíveis (§ 4º).",
            sources: ["pnap-ciencia-politica", "cf88-art14"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os trechos usados não detalham como plebiscitos e referendos são convocados e organizados nem como o resultado é aplicado; da Lei nº 9.709/1998, a lição usa só as definições. A contagem de projetos de iniciativa popular é a do livro de 2015. O módulo Leis, eleições e partidos trata de como votamos e de como funcionam os partidos.",
          },
        ],
        relatedConcepts: [
          {
            term: "Eleitorado",
            explanation: "Conjunto das pessoas aptas a votar; é a base de cálculo das assinaturas exigidas na iniciativa popular (art. 61, § 2º).",
          },
          {
            term: "Sufrágio universal",
            explanation:
              "Segundo Coelho e Salles (2015), regra pela qual todo cidadão tem direito de eleger e ser eleito, independentemente de sexo, raça, renda, religião ou convicção política.",
          },
          {
            term: "Estado Democrático de Direito",
            explanation: "Expressão com que o art. 1º define a República; o mesmo artigo afirma que todo o poder emana do povo.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Uma lei já foi aprovada e, depois, o eleitorado é chamado a votar para confirmá-la ou rejeitá-la. Que instrumento é esse?",
            options: [
              { id: "a", text: "Plebiscito" },
              { id: "b", text: "Referendo" },
              { id: "c", text: "Iniciativa popular" },
            ],
            correctOptionId: "b",
            explanation:
              "Pela Lei nº 9.709/1998, o referendo é convocado depois do ato legislativo ou administrativo, para que o povo o ratifique ou rejeite. O plebiscito é convocado antes do ato. A iniciativa popular é outro instrumento: a apresentação de um projeto de lei à Câmara dos Deputados, com assinaturas de eleitores.",
          },
          {
            id: "q2",
            prompt: "Pelo art. 14, § 1º, da Constituição, para quem o voto é facultativo?",
            options: [
              { id: "a", text: "Para todos os maiores de 18 anos." },
              { id: "b", text: "Para ninguém: o voto é obrigatório em todos os casos." },
              { id: "c", text: "Para os analfabetos, os maiores de 70 anos e os maiores de 16 e menores de 18 anos." },
            ],
            correctOptionId: "c",
            explanation:
              "O § 1º torna o alistamento e o voto obrigatórios para os maiores de 18 anos e facultativos para três grupos: analfabetos, maiores de 70 anos e maiores de 16 e menores de 18 anos. Por isso, nem a alternativa a, que inverte a regra geral, nem a b, que ignora as exceções, corresponde ao texto.",
          },
          {
            id: "q3",
            prompt: "Segundo Coelho e Salles (2015), como os antigos escolhiam, entre os cidadãos, quem exerceria funções que não exigiam conhecimentos específicos?",
            options: [
              { id: "a", text: "Por sorteio, para que todos tivessem chances iguais." },
              { id: "b", text: "Por eleição, considerada por eles o método democrático." },
              { id: "c", text: "Por herança, como nas monarquias." },
            ],
            correctOptionId: "a",
            explanation:
              "Para os antigos, o sorteio era o método democrático, porque dava a todos os cidadãos chances iguais; a eleição era vista como aristocrática, por selecionar os melhores. A herança é o critério de acesso ao topo nas monarquias, e não o modo de escolher funções na democracia antiga descrita pelos autores.",
          },
          {
            id: "q4",
            prompt: "Qual destas é uma das condições de elegibilidade previstas no art. 14, § 3º?",
            options: [
              { id: "a", text: "Ter diploma de curso superior." },
              { id: "b", text: "Ter filiação partidária." },
              { id: "c", text: "Ser proprietário de imóvel." },
            ],
            correctOptionId: "b",
            explanation:
              "A filiação partidária está entre as condições do § 3º, ao lado de nacionalidade brasileira, alistamento eleitoral, domicílio eleitoral e idade mínima. Escolaridade superior e propriedade não aparecem na lista; exigências de renda ou propriedade, segundo Coelho e Salles (2015), marcaram o voto censitário dos regimes liberais do século XIX.",
          },
          {
            id: "q5",
            prompt: "Pela Constituição, a quem cabe, com exclusividade, autorizar referendo e convocar plebiscito?",
            options: [
              { id: "a", text: "Ao Congresso Nacional." },
              { id: "b", text: "Ao presidente da República." },
              { id: "c", text: "Ao Supremo Tribunal Federal." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 49, XV, inclui autorizar referendo e convocar plebiscito entre as competências exclusivas do Congresso Nacional. O presidente da República e o Supremo Tribunal Federal não aparecem nesse dispositivo, que trata apenas das atribuições do Congresso.",
          },
        ],
      },
      sources: [
        {
          key: "cf88-art1",
          supports:
            "Sustenta que todo o poder emana do povo e é exercido por representantes eleitos ou diretamente (art. 1º, parágrafo único), a cidadania como fundamento e a definição da República como Estado Democrático de Direito (art. 1º, caput).",
        },
        {
          key: "cf88-art14",
          supports:
            "Sustenta as formas de exercício da soberania popular (art. 14, caput), o voto obrigatório e facultativo (§ 1º), a proibição de alistamento de estrangeiros e conscritos (§ 2º), as condições de elegibilidade, inclusive as idades mínimas (§ 3º), e a inelegibilidade dos analfabetos (§ 4º).",
        },
        {
          key: "cf88-art18",
          supports: "Sustenta que a criação de municípios depende de lei estadual e de consulta prévia, mediante plebiscito, às populações envolvidas (art. 18, § 4º).",
        },
        {
          key: "cf88-art49",
          supports: "Sustenta que autorizar referendo e convocar plebiscito é competência exclusiva do Congresso Nacional (art. 49, XV).",
        },
        {
          key: "cf88-art61",
          supports: "Sustenta as condições da iniciativa popular: 1% do eleitorado nacional, distribuído por pelo menos cinco estados, com 0,3% dos eleitores de cada um (art. 61, § 2º).",
        },
        {
          key: "lei-9709-1998",
          supports:
            "Sustenta as definições de plebiscito, convocado antes do ato, e de referendo, convocado depois (art. 2º, §§ 1º e 2º), e de iniciativa popular, com o número mínimo e a distribuição das assinaturas (art. 13).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a democracia direta das cidades-Estado gregas (p. 96), a diferença entre a democracia dos antigos e a representativa dos modernos e o sorteio como método democrático dos antigos (p. 98–99), as regras do sufrágio universal, igual e secreto (p. 116), a exclusão dos analfabetos até 1988 (p. 117), os três instrumentos de participação direta criados pela Constituição (p. 166–167) e os projetos de iniciativa popular transformados em lei até a edição do livro (p. 168).",
        },
        {
          key: "ufal-ciencia-politica-3",
          supports:
            "Sustenta, na leitura de Fung e Cohen apresentada pelo autor, que mecanismos plebiscitários pedem manifestação de sim ou não e podem dispensar a discussão racional (p. 36).",
        },
      ],
    },
    {
      slug: "democracias-e-autocracias",
      number: 5,
      title: "Democracias e autocracias",
      objective: "Classificar regimes políticos pelos critérios de participação e de liberdade e distinguir autocracias totalitárias e autoritárias, segundo Coelho e Salles (2015).",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Como saber se um regime é democrático? Esta lição apresenta os dois critérios que Coelho e Salles (2015) usam para classificar regimes políticos e as categorias que resultam deles: democracia e autocracia, totalitarismo e autoritarismo, regimes liberais e não liberais. Os exemplos históricos são os dos autores; a lição descreve as categorias, sem ranquear países.",
        blocks: [
          { type: "heading", text: "Dois critérios: participação e liberdade" },
          {
            type: "paragraph",
            text: "Para Coelho e Salles (2015), há duas dimensões fundamentais para classificar regimes políticos. A primeira é o grau de participação dos governados na escolha dos governantes: por ela, os regimes são abertos ou fechados, democráticos ou autocráticos. A segunda é o grau de liberdade dos governados em relação aos governantes, que depende sobretudo de limites constitucionais e institucionais ao poder: por ela, os regimes são liberais ou não liberais. Combinados, os critérios dão quatro tipos de regime, numa classificação que os autores chamam de simplificada, porque ignora os graus de cada dimensão.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "definition",
            term: "Autocracia",
            text: "Segundo Coelho e Salles (2015), nome que reúne “todos os regimes políticos fechados à influência popular na escolha dos governantes”. O termo indica que o governo deriva dos próprios governantes (do grego auto, referido a si próprio, e cratos, poder), e não dos governados, como na democracia (demos, povo). Os autores preferem autocracia a autoritarismo porque este último designa apenas um tipo de autocracia.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "A própria palavra democracia mudou de sentido. Segundo os autores, na Antiguidade ela significava tirania da maioria sobre a minoria e tinha conotação negativa para pensadores como Aristóteles; a partir do século XX, passou a ser entendida como “o governo da maioria que respeita os direitos da minoria”. Hoje, para eles, não basta haver eleições:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "o regime democrático é aquele por meio do qual todos os cidadãos participam em igualdade de condições de eleições periódicas livres e justas para a escolha de seus governantes.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 100",
          },
          {
            type: "paragraph",
            text: "Por esse critério, dizem os autores, a Primeira República brasileira (1891–1930) não foi um regime democrático: havia eleições para todos os cargos executivos e legislativos, mas elas não eram livres nem justas.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Totalitarismo e autoritarismo" },
          {
            type: "paragraph",
            text: "As autocracias variaram muito, do despotismo oriental às ditaduras do século XX. Para caracterizar o totalitarismo, Coelho e Salles (2015) adotam os critérios de Raymond Aron e, a partir deles, distinguem os regimes autoritários.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "comparison",
            title: "Totalitarismo e autoritarismo",
            orderNote: "A ordem segue a apresentação de Coelho e Salles (2015), dos regimes mais fechados aos mais abertos; não é um ranking.",
            items: [
              {
                label: "Totalitarismo",
                heading: "Pretensão de controle total",
                text: "Definição: regimes em que o grupo governante detém o monopólio do acesso ao governo e pretende exercer o controle total sobre a sociedade. Traços: partido único, ideologia revolucionária e combinação entre ideologia e terror. Exemplos dos autores: o fascismo na Itália, o nazismo na Alemanha e regimes comunistas como o da União Soviética; o regime chinês, para eles, foi se transformando em autoritário.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Autoritarismo",
                heading: "Controle do governo, não de toda a sociedade",
                text: "Definição: regimes que mantêm estrito controle sobre o governo, mas não pretendem controlar totalmente a sociedade nem usam o terror de modo tão constante, e reservam algumas esferas de liberdade. Traços: são muito mais comuns que os totalitários; a falta de partidos, de Constituição ou de parlamento é frequente, mas não é o que os define. Exemplos dos autores: as ditaduras de Salazar em Portugal e de Franco na Espanha e as ditaduras militares da Argentina, do Uruguai, do Chile e do Brasil.",
                sources: ["pnap-ciencia-politica"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "O que define, então, o autoritarismo? Os autores respondem com o regime militar brasileiro (1964–1985). Nele houve partidos, uma ordem constitucional e um Congresso aberto durante quase todo o período, e ainda assim eles o classificam como autoritário, como as ditaduras vizinhas: “a escolha dos governantes era autocrática”, decidida pelo alto escalão das Forças Armadas, e as regras básicas do Estado de Direito eram desrespeitadas. Do totalitarismo, ele se separa por não ter partido único e porque, segundo os autores, nenhum regime autoritário pretendeu controlar totalmente a sociedade.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Há ainda, para os autores, as autocracias liberais. Os regimes liberais europeus do século XIX garantiam o império da lei, a divisão de poderes e direitos civis, mas só uma pequena parcela votava, por mecanismos como o voto censitário, que exigia renda mínima. Como a maioria dos governados não influía na escolha do governo, eles “têm, necessariamente, de ser considerados autocracias”. Foi nesses países que surgiram as primeiras democracias contemporâneas, quando o voto se ampliou.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Democracias liberais e não liberais" },
          {
            type: "paragraph",
            text: "Na democracia liberal, segundo Coelho e Salles (2015), o governo resulta da escolha da maioria em eleições periódicas, livres e justas, e o regime conserva as características liberais: império da lei, divisão de poderes e direitos civis e políticos. A partir da terceira onda democrática, iniciada nos anos 1970, os autores observam outro tipo, que Fareed Zakaria chamou de democracia não liberal: os governos são eleitos pelo voto popular, mas falta uma ou várias características liberais, “especialmente a separação entre os poderes”. Guillermo O’Donnell chamou de democracia delegativa o caso em que o governante, eleito por procedimentos democráticos, exerce o poder sem limites claramente definidos.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "example",
            title: "Situação hipotética: Serra Clara e Porto Lindo",
            text: "No país fictício de Serra Clara, o governo é escolhido em eleições periódicas, livres e justas, mas o presidente eleito passa a legislar por decreto e a ignorar decisões dos tribunais. No também fictício Porto Lindo, os governantes são indicados por uma potência estrangeira, sem eleições, mas há tribunais independentes e liberdade de imprensa. Pelos critérios de Coelho e Salles (2015), Serra Clara se aproxima de uma democracia não liberal, e Porto Lindo, de uma autocracia liberal. O exemplo mostra como os dois critérios organizam a classificação; não diz qual regime é preferível.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A classificação é a de Coelho e Salles (2015), apoiada em Aron, Arendt, Huntington, Zakaria e O’Donnell, cujas obras não estão no acervo. As figuras do livro que distribuem países pelos dois critérios não foram reproduzidas, e os exemplos refletem a data da obra. Os regimes comunistas são tratados no módulo Comunismo, e o regime militar brasileiro, no módulo História política do Brasil.",
          },
        ],
        relatedConcepts: [
          {
            term: "Totalitarismo",
            explanation:
              "Segundo Coelho e Salles (2015), regime em que o grupo governante monopoliza o acesso ao governo e pretende controlar totalmente a sociedade; o termo surgiu com a obra As origens do totalitarismo, de Hannah Arendt, publicada em 1951.",
          },
          {
            term: "Voto censitário",
            explanation:
              "Segundo Coelho e Salles (2015), mecanismo dos regimes liberais do século XIX que exigia renda mínima para votar e renda ainda mais alta para se candidatar.",
          },
          {
            term: "Democracia delegativa",
            explanation:
              "Termo de Guillermo O’Donnell, citado por Coelho e Salles (2015), para democracias em que o governante é eleito por procedimentos democráticos, mas exerce o poder sem limites claramente definidos.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Quais são os dois critérios que Coelho e Salles (2015) combinam para classificar regimes políticos?",
            options: [
              { id: "a", text: "O grau de participação dos governados na escolha dos governantes e o grau de liberdade dos governados em relação aos governantes." },
              { id: "b", text: "O tamanho do território e o número de habitantes." },
              { id: "c", text: "A forma de Estado, unitária ou federativa, e o sistema de governo." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores cruzam participação, que separa regimes democráticos e autocráticos, e liberdade, que separa regimes liberais e não liberais. Território e população não fazem parte da classificação. Forma de Estado e sistema de governo são outros conceitos, vistos na lição Formas de Estado e de governo, e não critérios para classificar regimes.",
          },
          {
            id: "q2",
            prompt: "Segundo Coelho e Salles (2015), o que distingue o totalitarismo do autoritarismo?",
            options: [
              { id: "a", text: "Só o totalitarismo recorre à repressão." },
              { id: "b", text: "Só o autoritarismo mantém um grupo no controle do governo." },
              { id: "c", text: "O totalitarismo pretende controlar totalmente a sociedade; o autoritarismo, não." },
            ],
            correctOptionId: "c",
            explanation:
              "A diferença fundamental, para os autores, é a pretensão de controle total da sociedade, acompanhada de partido único e ideologia revolucionária. Regimes autoritários também reprimem, às vezes com grande violência, como as ditaduras militares citadas no livro. E as duas formas, como toda autocracia, mantêm estrito controle sobre o acesso ao governo.",
          },
          {
            id: "q3",
            prompt: "Por que Coelho e Salles (2015) classificam como autocracias os regimes liberais do século XIX, apesar do império da lei e dos direitos civis?",
            options: [
              { id: "a", text: "Porque não tinham Constituição." },
              { id: "b", text: "Porque a maioria dos governados não podia votar nem influir na escolha do governo." },
              { id: "c", text: "Porque eram regimes de partido único." },
            ],
            correctOptionId: "b",
            explanation:
              "O critério é a participação: com o voto restrito, por exemplo pelo voto censitário, a maioria dos governados não tinha influência sobre a indicação do governo. Os autores não dizem que esses regimes não tinham Constituição; ao contrário, descrevem neles o império da lei e a divisão de poderes. O partido único é traço do totalitarismo, não dos regimes liberais.",
          },
          {
            id: "q4",
            prompt: "Para Coelho e Salles (2015), basta haver eleições para que um regime seja democrático?",
            options: [
              { id: "a", text: "Não: as eleições precisam ser periódicas, livres e justas, com todos os cidadãos participando em igualdade de condições." },
              { id: "b", text: "Sim, desde que haja eleições para todos os cargos executivos e legislativos." },
              { id: "c", text: "Sim, desde que haja mais de um partido na disputa." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores exigem eleições periódicas, livres e justas, com todos os cidadãos em igualdade de condições. A Primeira República brasileira tinha eleições para todos os cargos executivos e legislativos, mas, para eles, não foi democrática porque essas eleições não eram livres nem justas. A existência de vários partidos, sozinha, também não basta: o regime militar brasileiro teve partidos e foi classificado como autoritário.",
          },
          {
            id: "q5",
            prompt: "Um governante eleito em eleições livres passa a legislar por decreto e a enfraquecer os tribunais. Na classificação de Coelho e Salles (2015), o caso se aproxima de:",
            options: [
              { id: "a", text: "Uma autocracia totalitária." },
              { id: "b", text: "Uma democracia não liberal." },
              { id: "c", text: "Uma autocracia liberal." },
            ],
            correctOptionId: "b",
            explanation:
              "O governo nasce de eleições livres, o que o aproxima das democracias, mas perde características liberais, especialmente a separação entre os Poderes: é o que os autores chamam de democracia não liberal. Não é autocracia, porque a escolha dos governantes passou pelo voto popular; e uma autocracia liberal teria o contrário, governo fechado à participação, mas com direitos civis assegurados.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta o sentido antigo e o atual da palavra democracia (p. 14–15), os dois critérios de classificação e os quatro tipos de regime (p. 74–75), a definição e a etimologia de autocracia (p. 77), as formas históricas de autocracia (p. 77–78), a definição e os traços do totalitarismo, com os exemplos dos autores (p. 78–81), a definição de autoritarismo, o caso chinês e as ditaduras citadas (p. 85–87), a classificação do regime militar brasileiro como autoritário (p. 88–91), os regimes liberais do século XIX como autocracias e o voto censitário (p. 91–98), a definição de regime democrático, o caso da Primeira República (p. 100), a terceira onda (p. 101), a democracia liberal (p. 102) e as democracias não liberais e delegativas (p. 108–109).",
        },
      ],
    },
    {
      slug: "teorias-da-democracia",
      number: 6,
      title: "Teorias da democracia",
      objective: "Comparar o que as visões elitista, pluralista, participativa e deliberativa esperam do cidadão na democracia.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "A teoria democrática discute de que modo os cidadãos devem participar das decisões coletivas. Esta lição apresenta quatro respostas do século XX, a partir de Silva Júnior (2014) e de Coelho e Salles (2015): o elitismo de Schumpeter, o pluralismo de Dahl e as correntes participativa e deliberativa. As visões aparecem lado a lado, sem indicar qual é a melhor.",
        blocks: [
          { type: "heading", text: "Democracia como competição entre elites" },
          {
            type: "paragraph",
            text: "Para Silva Júnior (2014), “não há democracia sem que os cidadãos participem, de alguma maneira, das decisões coletivas”; a divergência está no modo. A primeira resposta vem do economista austríaco Joseph Schumpeter, para quem a democracia, na formulação citada pelo autor,",
            sources: ["ufal-ciencia-politica-3", "pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "é um sistema institucional, para a tomada de decisões políticas, no qual o indivíduo adquire o poder de decidir, mediante uma luta competitiva pelos votos do eleitor.",
            sourceKey: "ufal-ciencia-politica-3",
            locator: "p. 41",
          },
          {
            type: "paragraph",
            text: "Segundo Silva Júnior (2014), Schumpeter critica a doutrina clássica: para ele, não existe um bem comum que todos aceitem, e o cidadão comum tem pouco interesse e pouca capacidade para os assuntos públicos. Por isso, “ao eleitor cabe apenas escolher os dirigentes entre grupos rivais”, e às elites cabe identificar problemas e soluções. Coelho e Salles (2015) acrescentam que Schumpeter usa elite em sentido amplo, de quem lidera segmentos como o empresarial, o sindical ou o intelectual, e que sua concepção ficou conhecida como teoria elitista da democracia. Anthony Downs, também apresentado por Silva Júnior, descreve governos, partidos e eleitores como atores racionais: o governo busca maximizar o apoio político, e o voto que decide as eleições tende a ser o que avalia o desempenho do governo.",
            sources: ["ufal-ciencia-politica-3", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "Pluralismo e poliarquia" },
          {
            type: "paragraph",
            text: "O cientista político americano Robert Dahl, segundo Coelho e Salles (2015), reservou a palavra democracia para o sistema ideal e criou o termo poliarquia para os sistemas reais abertos à influência popular, em que o poder está distribuído entre várias pessoas (poli, vários; arquia, poder). Entre as condições de Dahl listadas pelos autores estão: que a maioria dos adultos tenha direito a voto e o exerça livre de coerção; que todos os votos tenham o mesmo peso; que as autoridades não eleitas se subordinem às eleitas, e estas ao voto popular; que existam fontes alternativas de informação; e que seja garantido o direito de oposição a quem respeita essas regras.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Silva Júnior (2014) mostra que, para Dahl, a principal característica de um regime democrático é “a contínua responsividade do governo às preferências dos cidadãos, considerados como politicamente iguais”. Dahl classifica os regimes por duas dimensões: a contestação pública, isto é, a possibilidade de fazer oposição, e a inclusividade, o número de pessoas que podem participar. Pouca contestação e pouca inclusão formam hegemonias fechadas; muita inclusão e pouca contestação, hegemonias inclusivas; muita contestação e pouca inclusão, oligarquias competitivas; as duas em grau alto, poliarquias. A diferença entre Schumpeter e Dahl, para Coelho e Salles (2015), é que o primeiro destaca o caráter elitista da competição eleitoral, e o segundo, o caráter pluralista do exercício do poder.",
            sources: ["ufal-ciencia-politica-3", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "Participar e deliberar" },
          {
            type: "comparison",
            title: "Democracia participativa e democracia deliberativa",
            intro: "Silva Júnior (2014) apresenta duas correntes que esperam do cidadão mais do que o voto.",
            orderNote: "A ordem segue a apresentação de Silva Júnior (2014); não indica preferência.",
            items: [
              {
                label: "Participativa",
                heading: "Aprender a democracia participando",
                text: "Ponto de partida: para autores como Carole Pateman, que retoma Rousseau, John Stuart Mill e Cole, a democracia representativa não basta. Função da participação: principalmente educativa, porque desenvolve nos cidadãos as aptidões e as práticas necessárias à democracia. Onde participar: no nível local e na vida cotidiana, inclusive nos locais de trabalho. Condição: reduzir a desigualdade econômica.",
                sources: ["ufal-ciencia-politica-3"],
              },
              {
                label: "Deliberativa",
                heading: "Decidir pela troca de argumentos",
                text: "Ponto de partida: para Jürgen Habermas, a legitimidade do Estado democrático depende de uma discussão racional entre indivíduos iguais, e não da simples aferição de vontades. Elementos: a esfera pública, “caixa de ressonância” dos problemas; a opinião pública, que não se confunde com pesquisa de opinião; e a sociedade civil, formada por movimentos e associações livres. Papel do cidadão: influenciar o sistema político pela opinião pública, sem tomar as decisões no lugar dele.",
                sources: ["ufal-ciencia-politica-3"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "As duas correntes convivem com tensões, segundo Silva Júnior (2014): melhorar a qualidade da deliberação pode exigir menos participantes, e ampliar a participação pode reduzi-la a um sim ou não. A chamada democracia radical, de autores como Archon Fung e Joshua Cohen, procura combinar participação e deliberação sem extinguir a democracia representativa. Do outro lado do debate, Schumpeter defende que a participação se restrinja às eleições.",
            sources: ["ufal-ciencia-politica-3"],
          },
          {
            type: "example",
            title: "Situação hipotética: a praça de Vale do Sabiá",
            text: "A cidade fictícia de Vale do Sabiá precisa decidir o que fazer com uma praça. Na visão elitista, os eleitores escolhem, na eleição, entre candidatos com propostas diferentes, e os eleitos decidem. Na visão pluralista, grupos como comerciantes e associações de moradores disputam influência, sem que nenhum controle sozinho a decisão. Na visão participativa, os moradores decidem em assembleias e aprendem com isso. Na visão deliberativa, o tema é debatido publicamente, com argumentos, e a opinião formada pressiona a Câmara Municipal. O exemplo mostra o que cada teoria enfatiza; não indica qual delas descreve melhor a democracia nem qual decisão seria a certa.",
            sources: ["ufal-ciencia-politica-3", "pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As teorias aparecem pela síntese de Silva Júnior (2014) e de Coelho e Salles (2015); as obras de Schumpeter, Downs, Dahl, Habermas e Pateman não estão no acervo. Silva Júnior também apresenta os revisionistas liberais, os neo-republicanos e os institucionalistas, que esta lição não resume. O livro não estuda experiências concretas de participação, como o orçamento participativo, que apenas indica como leitura complementar.",
          },
        ],
        relatedConcepts: [
          {
            term: "Poliarquia",
            explanation:
              "Termo de Robert Dahl, segundo Coelho e Salles (2015), para os sistemas políticos reais abertos à influência popular, em que o poder se distribui entre várias pessoas.",
          },
          {
            term: "Esfera pública",
            explanation:
              "Para Habermas, na leitura de Silva Júnior (2014), a caixa de ressonância em que os problemas a serem tratados pelo sistema político encontram eco.",
          },
          {
            term: "Teoria elitista da democracia",
            explanation:
              "Nome pelo qual, segundo Coelho e Salles (2015), ficou conhecida a concepção de Schumpeter, que vê a democracia como competição entre elites pelo voto popular.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Na definição de Schumpeter apresentada por Silva Júnior (2014), o que é a democracia?",
            options: [
              { id: "a", text: "Um sistema em que o povo decide diretamente cada questão em assembleia." },
              { id: "b", text: "Um sistema em que indivíduos adquirem o poder de decidir por meio de uma luta competitiva pelos votos do eleitor." },
              { id: "c", text: "Um sistema em que os cidadãos deliberam até chegar ao bem comum." },
            ],
            correctOptionId: "b",
            explanation:
              "Schumpeter define a democracia como um arranjo institucional em que se adquire o poder de decidir pela competição pelos votos. Ele rejeita a ideia de que o povo decida diretamente cada questão e nega que exista um bem comum aceito por todos; por isso, as alternativas a e c descrevem justamente o que ele critica.",
          },
          {
            id: "q2",
            prompt: "Segundo Coelho e Salles (2015), por que Dahl criou o termo poliarquia?",
            options: [
              { id: "a", text: "Para designar os sistemas reais abertos à influência popular, reservando a palavra democracia para o sistema ideal." },
              { id: "b", text: "Para designar regimes de partido único." },
              { id: "c", text: "Para designar o governo de uma só pessoa." },
            ],
            correctOptionId: "a",
            explanation:
              "Dahl reservou a palavra democracia para o ideal e chamou de poliarquia os sistemas reais em que o poder está distribuído entre várias pessoas. Regimes de partido único são, para os autores, traço do totalitarismo, e o governo de um só é o oposto da ideia de poder distribuído que o termo poli, vários, expressa.",
          },
          {
            id: "q3",
            prompt: "Para os participacionistas apresentados por Silva Júnior (2014), qual é a principal função da participação?",
            options: [
              { id: "a", text: "Apenas escolher representantes nas eleições." },
              { id: "b", text: "Substituir todas as instituições representativas." },
              { id: "c", text: "Educativa: desenvolver nos cidadãos as aptidões e as práticas necessárias à democracia." },
            ],
            correctOptionId: "c",
            explanation:
              "Para essa corrente, a democracia representativa não basta, e a participação tem função principalmente educativa. Restringir a participação às eleições é a posição atribuída a Schumpeter, criticada pelos participacionistas. E o livro não diz que eles queiram eliminar a representação; a democracia radical, que dialoga com eles, também não pretende extinguir a democracia representativa.",
          },
          {
            id: "q4",
            prompt: "Na leitura de Habermas apresentada por Silva Júnior (2014), qual é o papel da esfera pública?",
            options: [
              { id: "a", text: "Tomar as decisões no lugar do governo." },
              { id: "b", text: "Somar estatisticamente as opiniões, como uma pesquisa." },
              { id: "c", text: "Servir de caixa de ressonância dos problemas que o sistema político deve tratar." },
            ],
            correctOptionId: "c",
            explanation:
              "A esfera pública é descrita como a caixa de ressonância em que os problemas encontram eco e ganham força para chegar ao sistema político. Para Habermas, a opinião formada ali influencia o poder político, mas não decide no lugar dele, e não se confunde com uma pesquisa de opinião, que só agrega respostas.",
          },
        ],
      },
      sources: [
        {
          key: "ufal-ciencia-politica-3",
          supports:
            "Sustenta que não há democracia sem alguma participação dos cidadãos e que o debate é sobre o modo (p. 30), o modelo deliberativo de Habermas e o papel da opinião pública (p. 31), os elementos da teoria deliberativa (p. 33), os participacionistas, a função educativa da participação, o nível local, o trabalho e a redução da desigualdade (p. 34–35), as tensões entre participação e deliberação e a democracia radical de Fung e Cohen (p. 35–37), a definição de democracia de Schumpeter e sua crítica ao bem comum e ao cidadão comum (p. 40–43), o modelo de Downs (p. 43–44) e a definição de Dahl, com as dimensões de contestação e inclusividade e os quatro tipos de regime (p. 47–49).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a apresentação de Schumpeter como economista austríaco e a democracia como competição entre elites, com o sentido amplo de elite e o nome teoria elitista da democracia (p. 99–100), o termo poliarquia, as condições de Dahl e a diferença entre o caráter elitista e o pluralista (p. 103–104).",
        },
      ],
    },
  ],
};
