import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloHistoria: SeedModule = {
  slug: "historia-politica-do-brasil",
  number: 13,
  title: "História política do Brasil",
  summary:
    "As sete Constituições, a ampliação do voto, a República Velha, a Era Vargas e o populismo, a ditadura militar e a repressão, a transição com a Constituinte de 1987–1988 e a participação e a reforma do Estado depois de 1988, como contexto para os debates atuais.",
  area: "INSTITUICOES",
  stage: "CONTEXT",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "constituicoes-e-voto",
      number: 1,
      title: "As sete Constituições do Brasil",
      objective: "Situar as sete Constituições brasileiras, a forma como cada uma foi adotada e as mudanças que as fontes destacam em cada uma.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "O Brasil teve sete Constituições entre 1824 e 1988. Esta lição apresenta cada uma delas com base no glossário legislativo do Senado e no livro didático de Coelho e Salles (2015), e mostra que elas foram adotadas de formas diferentes. A lição descreve as mudanças; não avalia qual Constituição foi melhor.",
        blocks: [
          { type: "heading", text: "Sete Constituições" },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), todo Estado de Direito tem uma hierarquia legal, no topo da qual se encontra a Constituição. Segundo o glossário legislativo do Senado, a Constituição em vigor, promulgada em 5 de outubro de 1988 e conhecida como Constituição Cidadã, é a sétima do país; as anteriores são as de 1824, 1891, 1934, 1937, 1946 e 1967. Elas não foram adotadas da mesma forma:",
            sources: ["pnap-ciencia-politica", "senado-glossario-constituicoes"],
          },
          {
            type: "quote",
            text: "Das sete Constituições, quatro foram promulgadas por assembleias constituintes, duas foram impostas — uma por D. Pedro I e outra por Getúlio Vargas — e uma aprovada pelo Congresso por exigência do regime militar.",
            sourceKey: "senado-glossario-constituicoes",
            locator: "Introdução",
          },
          {
            type: "definition",
            term: "Constituição promulgada e Constituição imposta",
            text: "Nesta lição, assembleia constituinte é o conjunto de representantes reunido para elaborar uma Constituição. A Constituição promulgada por assembleia constituinte é aprovada por esses representantes; em 1946, segundo o glossário do Senado, o Congresso recém-eleito assumiu essa tarefa. A Constituição imposta é editada por quem governa: em 1937, Getúlio Vargas outorgou a Carta do Estado Novo sem qualquer consulta prévia. A de 1967 é um terceiro caso: foi aprovada pelo Congresso, mas por exigência do regime militar.",
            sources: ["senado-glossario-constituicoes"],
          },
          { type: "heading", text: "Do Império à Era Vargas" },
          {
            type: "paragraph",
            text: "Segundo o glossário, D. Pedro I dissolveu a Assembleia Constituinte em 1823 e impôs seu próprio projeto, que se tornou a Constituição de 1824. Ela criou o Poder Moderador, acima dos Poderes Executivo, Legislativo e Judiciário e exercido pelo monarca, segundo Coelho e Salles (2015). As eleições eram indiretas e censitárias: o voto dependia da renda. Foi a Constituição mais longa do país, com 65 anos de duração.",
            sources: ["senado-glossario-constituicoes", "pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "A Constituição de 1891 veio depois da Proclamação da República, em 15 de novembro de 1889. Segundo o Senado, ela instituiu a forma federativa de Estado e a forma republicana de governo, a independência dos três Poderes, a separação entre Igreja e Estado e o habeas corpus, garantia contra violência ou coação ao direito de ir, vir e permanecer. O país trocou o parlamentarismo franco-britânico pelo presidencialismo norte-americano.",
            sources: ["senado-glossario-constituicoes"],
          },
          {
            type: "paragraph",
            text: "A Constituição de 1934 foi elaborada por uma Assembleia Constituinte instalada em novembro de 1933. Segundo o glossário, ela deu mais poder ao governo federal, tornou o voto obrigatório e secreto a partir dos 18 anos, com direito de voto às mulheres, e trouxe leis trabalhistas, como a jornada de oito horas diárias. Em 10 de novembro de 1937, Vargas revogou essa Constituição, dissolveu o Congresso e outorgou a Carta do Estado Novo, que o glossário descreve como de inspiração fascista: ela suprimiu os partidos e a liberdade de imprensa, anulou a independência do Legislativo e do Judiciário, instituiu a pena de morte e previu eleição indireta para presidente.",
            sources: ["senado-glossario-constituicoes"],
          },
          { type: "heading", text: "De 1946 a 1988" },
          {
            type: "paragraph",
            text: "A Constituição de 1946, segundo o Senado, retomou a linha democrática de 1934: restabeleceu os direitos individuais, acabou com a censura e com a pena de morte, deu autonomia a estados e municípios e instituiu a eleição direta para presidente. Em 1961, uma emenda chamada ato adicional instituiu o parlamentarismo; num plebiscito, consulta popular realizada em janeiro de 1963, a população escolheu voltar ao presidencialismo.",
            sources: ["senado-glossario-constituicoes"],
          },
          {
            type: "paragraph",
            text: "A Constituição de 1967 nasceu sob o regime militar instalado em 1964, tema da lição A ditadura militar (1964–1985). Segundo o glossário, o regime conservou o Congresso, mas dominava o Legislativo: o Executivo encaminhou uma proposta, que os parlamentares aprovaram. O texto adotou a eleição indireta para presidente, por um Colégio Eleitoral, e foi emendado por sucessivos atos institucionais.",
            sources: ["senado-glossario-constituicoes"],
          },
          {
            type: "paragraph",
            text: "A Assembleia Nacional Constituinte que elaborou a sétima Constituição foi convocada em 27 de novembro de 1985, pela emenda constitucional 26, num processo de redemocratização. Segundo o glossário, o texto de 1988 ampliou as liberdades civis e os direitos e garantias individuais, deu direito de voto aos analfabetos e aos jovens de 16 e 17 anos, instituiu eleições majoritárias em dois turnos e acabou com a censura. A lição Diretas Já, transição e Constituinte trata desse processo.",
            sources: ["senado-glossario-constituicoes"],
          },
          { type: "heading", text: "Regimes fechados e mais democráticos" },
          {
            type: "quote",
            text: "Na história das Constituições brasileiras, há uma alternância entre regimes fechados e mais democráticos, com a respectiva repercussão na aprovação das Cartas, ora impostas, ora aprovadas por assembleias constituintes.",
            sourceKey: "senado-glossario-constituicoes",
            locator: "Introdução",
          },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) também comparam os períodos políticos. Para eles, na maior parte do século XX o país viveu sob um sistema político autocrático, isto é, com governantes escolhidos independentemente da vontade popular, e “A democracia brasileira começa, de fato, em 1988”. É uma interpretação dos autores, que a lição Da República Velha ao populismo (1889–1964) ajuda a entender.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "example",
            title: "Situação hipotética: o mural das Constituições em Vale Alto",
            text: "Numa escola da cidade fictícia de Vale Alto, a turma monta um mural com as sete Constituições e propõe dividi-las em duas colunas: promulgadas e impostas. Ao consultar o glossário do Senado, percebe que a de 1967 não cabe bem em nenhuma: foi aprovada pelos parlamentares, mas a partir de uma proposta do Executivo e por exigência do regime militar. A turma cria uma terceira coluna e anota, em cada cartão, quem elaborou o texto e quem o aprovou. O exemplo mostra como a forma de adoção organiza a comparação; não indica qual Constituição foi melhor.",
            sources: ["senado-glossario-constituicoes"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O glossário do Senado resume cada Constituição; os textos integrais das Cartas anteriores a 1988 e suas emendas não estão no acervo. A descrição da Carta de 1937 como de inspiração fascista é do glossário; a leitura de que a democracia brasileira começa em 1988 é de Coelho e Salles (2015). O glossário atribui à Constituição de 1934 a criação da Justiça Eleitoral, que o Código Eleitoral de 1932 já instituía; a lição Quem podia votar no Brasil trata dessa diferença.",
          },
        ],
        relatedConcepts: [
          {
            term: "Assembleia constituinte",
            explanation:
              "Conjunto de representantes reunido para elaborar uma Constituição; segundo o glossário do Senado, quatro das sete Constituições brasileiras foram promulgadas por assembleias constituintes.",
          },
          {
            term: "Poder Moderador",
            explanation:
              "Poder criado pela Constituição de 1824 que, segundo o glossário do Senado, estava acima dos Poderes Executivo, Legislativo e Judiciário; Coelho e Salles (2015) o descrevem como exercido pelo monarca.",
          },
          {
            term: "Plebiscito",
            explanation: "Consulta popular; segundo o glossário do Senado, foi por plebiscito que, em janeiro de 1963, o país voltou ao presidencialismo.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo o glossário do Senado, como foi adotada a Constituição de 1937?",
            options: [
              { id: "a", text: "Foi promulgada por uma assembleia constituinte." },
              { id: "b", text: "Foi outorgada por Getúlio Vargas, sem qualquer consulta prévia." },
              { id: "c", text: "Foi aprovada pelo Congresso por exigência do regime militar." },
            ],
            correctOptionId: "b",
            explanation:
              "O glossário registra que, em 10 de novembro de 1937, Vargas revogou a Constituição de 1934, dissolveu o Congresso e outorgou a Carta do Estado Novo sem consulta prévia. A alternativa a descreve quatro das sete Constituições, como a de 1946. A alternativa c descreve a de 1967, aprovada pelo Congresso por exigência do regime militar.",
          },
          {
            id: "q2",
            prompt: "Qual destas mudanças o glossário do Senado atribui à Constituição de 1891?",
            options: [
              { id: "a", text: "A criação do Poder Moderador." },
              { id: "b", text: "A eleição indireta para presidente por um Colégio Eleitoral." },
              { id: "c", text: "A instituição da forma federativa de Estado e da forma republicana de governo." },
            ],
            correctOptionId: "c",
            explanation:
              "A Carta de 1891, a primeira da República, instituiu a federação e a república, separou a Igreja do Estado e criou o habeas corpus. O Poder Moderador é da Constituição de 1824, do Império. A eleição indireta por Colégio Eleitoral é da Constituição de 1967.",
          },
          {
            id: "q3",
            prompt: "Segundo o glossário do Senado, como o país voltou ao presidencialismo depois da emenda parlamentarista de 1961?",
            options: [
              { id: "a", text: "Por um plebiscito realizado em janeiro de 1963." },
              { id: "b", text: "Por uma nova Constituição promulgada em 1963." },
              { id: "c", text: "Por um ato institucional do regime militar." },
            ],
            correctOptionId: "a",
            explanation:
              "O ato adicional de 1961 previa consulta popular posterior; no plebiscito de janeiro de 1963, a população escolheu o presidencialismo. Não houve nova Constituição em 1963: depois da de 1946, a seguinte é a de 1967. Os atos institucionais só começaram depois do golpe de 1964.",
          },
          {
            id: "q4",
            prompt: "Para Coelho e Salles (2015), quando começa, de fato, a democracia brasileira?",
            options: [
              { id: "a", text: "Em 1891, com a primeira Constituição republicana." },
              { id: "b", text: "Em 1946, com a volta da eleição direta para presidente." },
              { id: "c", text: "Em 1988." },
            ],
            correctOptionId: "c",
            explanation:
              "Os autores afirmam que a democracia brasileira começa, de fato, em 1988; antes disso, o país viveu sob sistemas autocráticos na maior parte do século XX. A República começa em 1891, mas, para eles, a República Velha não foi uma democracia. O período aberto em 1946 se aproxima mais da ideia de democracia, segundo os autores, mas ainda com vícios e número restrito de eleitores.",
          },
        ],
      },
      sources: [
        {
          key: "senado-glossario-constituicoes",
          supports:
            "Sustenta as sete Constituições e a de 1988 como a sétima, promulgada em 5/10/1988; a forma de adoção de cada uma (quatro promulgadas por assembleias, duas impostas, uma aprovada por exigência do regime militar); a alternância entre regimes fechados e mais democráticos; e as medidas de cada Carta: Poder Moderador, eleições indiretas e censitárias e 65 anos de duração (1824); federação, república, independência dos Poderes, separação entre Igreja e Estado, habeas corpus e presidencialismo (1891); voto obrigatório e secreto aos 18 anos, voto das mulheres e leis trabalhistas (1934); outorga, inspiração fascista, supressão de partidos e da liberdade de imprensa, pena de morte e eleição indireta (1937); retomada democrática, eleição direta, ato adicional de 1961 e plebiscito de 1963 (1946); proposta do Executivo aprovada pelo Congresso, Colégio Eleitoral e atos institucionais (1967); convocação da Constituinte pela emenda 26, em 27/11/1985, e medidas de 1988.",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a Constituição no topo da hierarquia legal do Estado de Direito e a escolha autocrática dos governantes, independente da vontade popular (p. 90–91); a leitura de que o país viveu sob sistema autocrático na maior parte do século XX (p. 143) e de que a democracia brasileira começa, de fato, em 1988 (p. 145); o Poder Moderador exercido pelo monarca (p. 147); e a avaliação do período 1945–1964, com vícios e número restrito de eleitores (p. 144).",
        },
      ],
    },
    {
      slug: "voto-e-cidadania-no-brasil",
      number: 2,
      title: "Quem podia votar no Brasil",
      objective: "Acompanhar como mudaram, do Império à Constituição de 1988, as regras sobre quem podia votar e sobre como o voto era dado.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Votar nem sempre foi um direito da maioria dos adultos no Brasil. Esta lição acompanha as regras sobre quem podia votar, do Império à Constituição de 1988, com base em Coelho e Salles (2015), em textos do Senado, no Código Eleitoral de 1932 e no art. 14 da Constituição. A lição descreve as regras de cada época; não as avalia.",
        blocks: [
          { type: "heading", text: "Três regras do sufrágio" },
          {
            type: "definition",
            term: "Sufrágio universal, igual e secreto",
            text: "Nesta lição, sufrágio é o direito de votar. Coelho e Salles (2015) descrevem três regras da representação democrática. No sufrágio universal, todo cidadão pode eleger e ser eleito, independentemente de sexo, raça, renda, propriedade, classe social ou religião, o que não impede exigências como a idade mínima. No sufrágio igual, cada eleitor tem um só voto, com peso igual ao dos demais. No sufrágio secreto, a escolha do eleitor fica em sigilo, o que o protege de pressões externas.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "No Brasil, essas três regras básicas só passaram a existir a partir da legislação eleitoral estabelecida em 1932.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 116",
          },
          { type: "heading", text: "Do Império à República Velha" },
          {
            type: "paragraph",
            text: "Na Constituição de 1824, segundo o glossário do Senado, as eleições eram indiretas e censitárias: o voto era concedido somente aos homens livres e proprietários, de acordo com uma renda mínima anual, e quem quisesse ser eleito também precisava comprovar renda. Coelho e Salles (2015) chamam esse modelo de voto censitário, condicionado à renda e à propriedade. A Constituição de 1891 criou um sufrágio com menos restrições, mas manteve impedidos de votar os mendigos e os analfabetos; para os autores, o sufrágio universal masculino chegou com a Primeira República, reservado aos alfabetizados, numa sociedade com alta proporção de analfabetos.",
            sources: ["senado-glossario-constituicoes", "pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Os autores lembram que, na República Velha (1889–1930), a maior parte da população não votava, e a cena política era dominada pelos governadores, nos estados, e pelos chamados coronéis, nos municípios. Como o voto era aberto, e não secreto, havia o voto de cabresto, isto é, o controle dos coronéis sobre os votos de seus dependentes, e a eleição a bico de pena, em que os mesários, a mando dos coronéis, controlavam o resultado.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "1932 e 1934: voto secreto e voto das mulheres" },
          {
            type: "paragraph",
            text: "O Código Eleitoral de 1932 foi editado por decreto do então presidente Getúlio Vargas. Seu art. 2º dizia: “E' eleitor o cidadão maior de 21 anos, sem distinção de sexo, alistado na fórma deste Codigo.” O art. 56 adotou o sufrágio universal direto, o voto secreto e a representação proporcional, e o art. 57 previa o isolamento do eleitor num gabinete indevassável para pôr a cédula no envelope. O decreto instituiu a Justiça Eleitoral (art. 5º) e manteve impedidos de se alistar os mendigos, os analfabetos e as praças de pré (art. 4º).",
            sources: ["decreto-21076-1932", "senado-voto-feminino-94-anos"],
          },
          {
            type: "paragraph",
            text: "Segundo o texto do Senado sobre o voto feminino, foi por esse decreto que as mulheres passaram a ter o direito de votar e de ser votadas, a tempo de escolher representantes para a Assembleia Nacional Constituinte de 1933. O texto lembra que, em 1928, a professora Celina Guimarães já havia votado no Rio Grande do Norte, após uma decisão local que permitiu o alistamento feminino, e que a conquista resultou de décadas de mobilização. Para Coelho e Salles (2015), o voto das mulheres chegou mais cedo no Brasil do que em muitos países desenvolvidos: na França e na Itália, só em 1946; na Suíça, em 1971.",
            sources: ["senado-voto-feminino-94-anos", "pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "O voto feminino, porém, ainda não era igual ao masculino. Pelo art. 121 do Código, homens maiores de 60 anos e mulheres de qualquer idade podiam isentar-se de qualquer obrigação eleitoral. A Constituição de 1934, segundo o glossário, tornou o voto obrigatório e secreto a partir dos 18 anos e manteve a proibição para mendigos e analfabetos; segundo o texto sobre o voto feminino, ela incorporou o voto das mulheres ainda de forma facultativa, e só em 1965 ele foi equiparado ao masculino, tornando-se obrigatório.",
            sources: ["decreto-21076-1932", "senado-glossario-constituicoes", "senado-voto-feminino-94-anos"],
          },
          { type: "heading", text: "Analfabetos e a regra de 1988" },
          {
            type: "paragraph",
            text: "A exclusão dos analfabetos, segundo Coelho e Salles (2015), manteve-se até recentemente, e os autores dão duas datas para o fim dela: em uma página, os analfabetos só voltaram a ser eleitores em 1985; em outra, a exclusão durou até 1988. O glossário do Senado registra que a Constituição de 1988 deu direito de voto aos analfabetos e aos jovens de 16 e 17 anos.",
            sources: ["pnap-ciencia-politica", "senado-glossario-constituicoes"],
          },
          {
            type: "paragraph",
            text: "Hoje, pelo art. 14 da Constituição, o voto é direto e secreto, com valor igual para todos. O alistamento eleitoral (nesta lição, a inscrição como eleitor) e o voto são obrigatórios para os maiores de 18 anos e facultativos para analfabetos, maiores de 70 anos e jovens de 16 e 17 anos. Não podem se alistar os estrangeiros e, durante o serviço militar obrigatório, os conscritos. Votar não é o mesmo que poder ser votado: pelo § 4º, “São inelegíveis os inalistáveis e os analfabetos”.",
            sources: ["cf88-art14"],
          },
          {
            type: "example",
            title: "Situação hipotética: a mesma moradora de Campo Sereno em três épocas",
            text: "Imagine uma moradora da cidade fictícia de Campo Sereno, com 19 anos, que não sabe ler. Pelo Código de 1932, ela não poderia se alistar: tinha menos de 21 anos e era analfabeta (arts. 2º e 4º). Pela Constituição de 1934, a idade mínima passou a 18 anos, mas a proibição aos analfabetos continuou. Pela Constituição de 1988, ela pode se alistar e votar, de forma facultativa, mas é inelegível. Se aprender a ler, alistamento e voto passam a ser obrigatórios para ela. O exemplo mostra como cada regra muda a resposta à mesma pergunta; não avalia as regras de cada época.",
            sources: ["decreto-21076-1932", "senado-glossario-constituicoes", "cf88-art14"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As fontes divergem em dois pontos, e a lição registra as duas versões: Coelho e Salles (2015) indicam 1985 em uma página e 1988 em outra para o fim da exclusão dos analfabetos; o Código de 1932 já instituía a Justiça Eleitoral (art. 5º), mas o glossário do Senado lista a criação dela entre as medidas de 1934. O acervo não traz as regras eleitorais de 1946 e 1967 nem a norma de 1965 sobre o voto feminino, e não informa quantas pessoas votavam em cada época.",
          },
        ],
        relatedConcepts: [
          {
            term: "Voto censitário",
            explanation: "Voto condicionado à renda e à propriedade do eleitor, segundo Coelho e Salles (2015); no Brasil, vigorou no Império.",
          },
          {
            term: "Voto de cabresto",
            explanation:
              "Controle exercido pelos coronéis sobre os votos de seus dependentes na República Velha, segundo Coelho e Salles (2015); era possível porque o voto não era secreto.",
          },
          {
            term: "Inelegibilidade",
            explanation:
              "Impedimento de ser eleito; pelo art. 14, § 4º, da Constituição de 1988, são inelegíveis os inalistáveis e os analfabetos, que podem votar, mas não ser votados.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho e Salles (2015), o que caracterizava o voto censitário?",
            options: [
              { id: "a", text: "Ser condicionado à renda e à propriedade do eleitor." },
              { id: "b", text: "Ser secreto e obrigatório a partir dos 18 anos." },
              { id: "c", text: "Ser controlado pelos coronéis por meio do voto aberto." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores definem o voto censitário como condicionado à renda e à propriedade; no Brasil, ele vigorou no Império. O voto secreto e obrigatório a partir dos 18 anos é regra da Constituição de 1934, segundo o glossário do Senado. O controle dos coronéis sobre o voto aberto é o voto de cabresto, da República Velha.",
          },
          {
            id: "q2",
            prompt: "O que o art. 121 do Código Eleitoral de 1932 previa para as mulheres?",
            options: [
              { id: "a", text: "Que não podiam se alistar como eleitoras." },
              { id: "b", text: "Que podiam isentar-se de qualquer obrigação eleitoral, assim como os homens maiores de 60 anos." },
              { id: "c", text: "Que só podiam votar a partir dos 18 anos." },
            ],
            correctOptionId: "b",
            explanation:
              "O art. 121 permitia que homens maiores de 60 anos e mulheres de qualquer idade se isentassem das obrigações eleitorais. As mulheres podiam se alistar, porque o art. 2º definia o eleitor sem distinção de sexo. A idade mínima do Código era de 21 anos; os 18 anos vieram com a Constituição de 1934.",
          },
          {
            id: "q3",
            prompt: "Pela Constituição de 1988, o que vale para uma pessoa analfabeta?",
            options: [
              { id: "a", text: "Não pode votar nem ser votada." },
              { id: "b", text: "Deve votar obrigatoriamente, como todo maior de 18 anos." },
              { id: "c", text: "Pode votar, de forma facultativa, mas é inelegível." },
            ],
            correctOptionId: "c",
            explanation:
              "O art. 14 torna alistamento e voto facultativos para os analfabetos e, no § 4º, os declara inelegíveis. A proibição de votar valia em épocas anteriores, como na Constituição de 1934. A obrigatoriedade vale para os maiores de 18 anos que não estão nas exceções, e os analfabetos são uma delas.",
          },
          {
            id: "q4",
            prompt: "Segundo Coelho e Salles (2015), por que o voto da República Velha favorecia o controle dos coronéis?",
            options: [
              { id: "a", text: "Porque não era secreto, o que permitia o voto de cabresto e a eleição a bico de pena." },
              { id: "b", text: "Porque só os coronéis podiam votar." },
              { id: "c", text: "Porque o voto era obrigatório para os analfabetos." },
            ],
            correctOptionId: "a",
            explanation:
              "Para os autores, como o voto não era secreto, os coronéis controlavam os votos de seus dependentes, e os mesários podiam, a mando deles, controlar o resultado. Os coronéis não eram os únicos eleitores: o sufrágio masculino dos alfabetizados vinha da Primeira República. E os analfabetos eram excluídos do voto, não obrigados a votar.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta as três regras do sufrágio (universal, igual e secreto), sua adoção no Brasil a partir da legislação de 1932, o voto censitário do Império e o voto aberto da Primeira República (p. 116); o sufrágio universal masculino reservado aos alfabetizados, a exclusão dos analfabetos até 1988 e o voto feminino em 1932, antes de França, Itália (1946) e Suíça (1971) (p. 117); a maior parte da população sem voto e o domínio de governadores e coronéis na República Velha (p. 144); o controle político dos coronéis, o voto de cabresto, a eleição a bico de pena e o retorno dos analfabetos ao eleitorado em 1985 (p. 148).",
        },
        {
          key: "senado-glossario-constituicoes",
          supports:
            "Sustenta as eleições indiretas e censitárias de 1824, com voto só para homens livres e proprietários e renda mínima também para ser eleito; o sufrágio com menos restrições de 1891, sem mendigos e analfabetos; o voto obrigatório e secreto a partir dos 18 anos de 1934, com mulheres e sem mendigos e analfabetos, e a criação da Justiça Eleitoral entre as medidas de 1934; e o direito de voto dado em 1988 aos analfabetos e aos jovens de 16 e 17 anos.",
        },
        {
          key: "decreto-21076-1932",
          supports:
            "Sustenta o art. 2º (eleitor maior de 21 anos, sem distinção de sexo), o art. 4º (mendigos, analfabetos e praças de pré não podem se alistar), o art. 5º (instituição da Justiça Eleitoral), o art. 56 (sufrágio universal direto, voto secreto e representação proporcional), o art. 57, I, 2 (isolamento do eleitor em gabinete indevassável) e o art. 121 (isenção de obrigações eleitorais para homens maiores de 60 anos e mulheres).",
        },
        {
          key: "senado-voto-feminino-94-anos",
          supports:
            "Sustenta o direito das mulheres de votar e ser votadas pelo decreto de 1932 do então presidente Getúlio Vargas, com escolha de representantes para a Constituinte de 1933; a incorporação pela Constituição de 1934, ainda de forma facultativa; o voto de Celina Guimarães em 1928, no Rio Grande do Norte; as décadas de mobilização; e a equiparação ao voto masculino, obrigatório, em 1965.",
        },
        {
          key: "cf88-art14",
          supports:
            "Sustenta o art. 14, caput (voto direto e secreto, com valor igual para todos), o § 1º (obrigatório para maiores de 18 anos; facultativo para analfabetos, maiores de 70 anos e jovens de 16 e 17 anos), o § 2º (estrangeiros e conscritos não podem se alistar) e o § 4º (inalistáveis e analfabetos são inelegíveis).",
        },
      ],
    },
    {
      slug: "republica-velha-vargas-e-populismo",
      number: 3,
      title: "Da República Velha ao populismo (1889–1964)",
      objective: "Descrever, com Coelho e Salles (2015), como o poder político se organizava na República Velha, na Era Vargas e entre 1945 e 1964.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Entre a Proclamação da República, em 1889, e o golpe de 1964, o Brasil passou por três períodos políticos diferentes. Esta lição os apresenta com o livro didático de Coelho e Salles (2015), que usa o conceito de gramáticas políticas, de Nunes (2003), para descrever as relações entre Estado e sociedade. As interpretações são dos autores; a lição as descreve sem julgá-las.",
        blocks: [
          { type: "heading", text: "Quatro gramáticas políticas" },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), Nunes (2003) identifica no Brasil quatro padrões institucionalizados de relação entre Estado e sociedade, que chama de gramáticas. Os autores avisam que seu texto não é de História: os fatos aparecem para ilustrar os aspectos políticos que eles querem sublinhar.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "comparison",
            title: "As quatro gramáticas, segundo Coelho e Salles (2015)",
            orderNote: "A ordem segue a apresentação do livro; não indica preferência nem uma sequência obrigatória.",
            items: [
              {
                label: "1",
                heading: "Clientelismo",
                text: "O que é: uso privado de coisas públicas para obter o controle político dos eleitores, numa troca que supõe hierarquia, subordinação e favores. Origem apontada: presente desde as origens da nação.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "2",
                heading: "Corporativismo",
                text: "O que é: organização, pelo próprio Estado, dos interesses de patrões e empregados, por categorias profissionais. Período de consolidação: a Era Vargas.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "3",
                heading: "Insulamento burocrático",
                text: "O que é: tomada de decisões pelo governo de forma isolada da sociedade. Períodos destacados: de 1937 a 1945 e de 1964 a 1985.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "4",
                heading: "Universalismo de procedimentos",
                text: "O que é: igualdade de todos perante a lei, com tratamento impessoal dos cidadãos, sem favoritismos. Exigência: uma burocracia profissional e meritocrática.",
                sources: ["pnap-ciencia-politica"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "Para os autores, as gramáticas não se sucedem; combinam-se. O clientelismo, por exemplo, sobrevive até nos centros urbanos mais modernos do país, ao lado das outras três.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "República Velha (1889–1930)" },
          {
            type: "paragraph",
            text: "Na República Velha, segundo Coelho e Salles (2015), a maior parte da população não votava, e a cena política era dominada pelos governadores, nos estados, e pelos coronéis, nos municípios. Os autores citam a definição de Carvalho (1997):",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "o coronelismo é, então, um sistema político nacional, baseado em barganhas entre o governo e os coronéis.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 148",
          },
          {
            type: "paragraph",
            text: "Nessa troca, o governo estadual garantia o poder do coronel sobre dependentes e rivais, sobretudo cedendo-lhe cargos públicos, e o coronel apoiava o governo, sobretudo com votos. Para os autores, não havia democracia: a maioria vivia submetida ao poder privado dos grandes proprietários, o voto não era livre e os resultados eleitorais eram manipulados. A administração era patrimonialista, isto é, sem clara distinção entre interesses privados e coisa pública. Os autores resumem que “o patrimonialismo deriva da herança colonial, e o clientelismo da herança da República Velha”.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Era Vargas (1930–1945)" },
          {
            type: "paragraph",
            text: "Para os autores, 1930, quando Getúlio Vargas chegou à Presidência, é um ponto de inflexão. Houve centralização do poder, sobretudo a partir de 1937, no Estado Novo, com eleições suspensas e governadores substituídos por interventores nomeados pelo presidente. O governo buscou formar uma burocracia profissional, com concurso e promoção por mérito, e criou o Departamento Administrativo do Serviço Público (DASP). Consolidou-se também o corporativismo: segundo os autores, Vargas inspirou-se na Carta del Lavoro, da Itália fascista, para elaborar a Consolidação das Leis do Trabalho (CLT), que organizou pelo Estado as relações entre patrões e empregados.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "definition",
            term: "Cidadania regulada",
            text: "Expressão que Coelho e Salles (2015) tomam de Santos (1979) para um traço do período Vargas: “eram cidadãos, de fato, os indivíduos incluídos no mercado formal de trabalho, portadores da carteira de trabalho e sindicalizados”, o que lhes dava acesso a direitos como os serviços da previdência. Ficavam fora os trabalhadores rurais, a ampla maioria, e os do mercado informal.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "1945–1964: eleições e populismo" },
          {
            type: "paragraph",
            text: "Para os autores, os 19 anos entre 1945 e 1964 foram o período mais democrático desde o início da República: as eleições eram regulares, com voto secreto, embora ainda não universal, e os partidos voltaram organizados nacionalmente. Mesmo assim, cargos públicos continuaram a servir de moeda de troca, e o livro conclui, em outra passagem, que o controle democrático sobre o governo era insuficiente para falar em democracia liberal.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "O período ficou associado ao populismo, termo que os autores consideram impreciso pelo uso amplo e indiscriminado. Eles apresentam a explicação de Weffort (1980): depois de 1930, nenhum grupo social detinha sozinho o poder, e formou-se um Estado de Compromisso, que se apoiava nas massas populares urbanas, engrossadas pelo êxodo rural. O livro resume:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "O populismo é a relação direta estabelecida entre o governo e as massas, com os contornos de classe sendo diluídos, e na qual o presidente e demais líderes dirigem-se e apelam ao apoio de cada cidadão como pessoa e não como membro de uma classe social.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 153",
          },
          {
            type: "paragraph",
            text: "Segundo os autores, o período populista foi interrompido pelo golpe militar de 1964. O módulo Temas transversais apresenta outros enquadramentos do termo populismo.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "example",
            title: "Situação hipotética: três moradores de Vale Alto e o poder público",
            text: "Na cidade fictícia de Vale Alto, três moradores procuram o poder público. O primeiro pede emprego na prefeitura a um chefe político local e promete, em troca, os votos da família. A segunda é operária com carteira de trabalho e sindicato e é atendida pela previdência; seu vizinho, trabalhador rural, não tem o mesmo acesso. A terceira presta concurso público, com regras iguais para todos. Com os conceitos de Coelho e Salles (2015), o primeiro caso se aproxima do clientelismo, o segundo da cidadania regulada e o terceiro do universalismo de procedimentos. O exemplo mostra como os conceitos organizam a análise; não diz qual caminho é melhor.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As obras de Nunes (2003), Carvalho (1997), Santos (1979) e Weffort (1980) não estão no acervo: a lição usa o resumo que Coelho e Salles (2015) fazem delas. O livro qualifica o período de 1945 a 1964 de dois modos, como o mais democrático desde 1889 e como insuficiente para falar em democracia liberal, e a lição registra os dois. As fontes não detalham os governos nem os partidos de cada período.",
          },
        ],
        relatedConcepts: [
          {
            term: "Coronelismo",
            explanation: "Para Carvalho (1997), citado por Coelho e Salles (2015), sistema político nacional baseado em barganhas entre o governo e os coronéis.",
          },
          {
            term: "Patrimonialismo",
            explanation:
              "Segundo Coelho e Salles (2015), administração sem clara distinção entre interesses privados e coisa pública; os autores o ligam à herança colonial.",
          },
          {
            term: "Estado de Compromisso",
            explanation:
              "Nome dado por Weffort (1980), na apresentação de Coelho e Salles (2015), ao arranjo posterior a 1930, em que nenhum grupo detinha sozinho o poder e o Estado se apoiava nas massas urbanas.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Para Carvalho (1997), citado por Coelho e Salles (2015), em que se baseava o coronelismo?",
            options: [
              { id: "a", text: "Em barganhas entre o governo e os coronéis, com cargos públicos de um lado e votos de outro." },
              { id: "b", text: "Na organização dos trabalhadores em sindicatos reconhecidos pelo Estado." },
              { id: "c", text: "Em concursos públicos com regras iguais para todos." },
            ],
            correctOptionId: "a",
            explanation:
              "Na definição citada, o governo estadual garantia o poder do coronel, sobretudo cedendo-lhe cargos, e o coronel retribuía com apoio, sobretudo em votos. A organização de trabalhadores pelo Estado corresponde ao corporativismo da Era Vargas. Concursos com regras iguais correspondem ao universalismo de procedimentos.",
          },
          {
            id: "q2",
            prompt: "O que Coelho e Salles (2015) chamam de cidadania regulada?",
            options: [
              { id: "a", text: "O direito de voto concedido só a quem tinha renda e propriedade." },
              { id: "b", text: "O acesso a direitos, como a previdência, para quem estava no mercado formal de trabalho, com carteira e sindicato." },
              { id: "c", text: "A participação em conselhos com representantes do governo e da sociedade." },
            ],
            correctOptionId: "b",
            explanation:
              "Para os autores, no período Vargas eram cidadãos, de fato, os incluídos no mercado formal de trabalho; ficavam fora os trabalhadores rurais e os informais. O voto condicionado à renda é o voto censitário do Império. Conselhos com representantes do governo e da sociedade são instrumentos posteriores a 1988, tratados na lição Participação e direitos depois de 1988.",
          },
          {
            id: "q3",
            prompt: "Como Coelho e Salles (2015) descrevem o período de 1945 a 1964?",
            options: [
              { id: "a", text: "Como um período com eleições suspensas e interventores nomeados nos estados." },
              { id: "b", text: "Como o período em que vigorou o voto censitário." },
              { id: "c", text: "Como o mais democrático desde o início da República, com eleições regulares e voto secreto, embora ainda não universal." },
            ],
            correctOptionId: "c",
            explanation:
              "Os autores destacam as eleições regulares, o voto secreto e a volta de partidos nacionais, sem deixar de registrar o uso de cargos como moeda de troca. Eleições suspensas e interventores marcaram o Estado Novo, de 1937 a 1945. O voto censitário vigorava no Império.",
          },
          {
            id: "q4",
            prompt: "Na explicação de Weffort (1980) apresentada pelos autores, em que se apoiava o Estado de Compromisso?",
            options: [
              { id: "a", text: "Nas oligarquias regionais, que controlavam diretamente o Estado." },
              { id: "b", text: "Nas massas populares urbanas, engrossadas pelo êxodo rural." },
              { id: "c", text: "Nas forças armadas, que escolhiam os governantes." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo a explicação, depois de 1930 nenhum grupo social detinha sozinho o poder, e o Estado, já não controlado diretamente pelas oligarquias, apoiava-se nas massas urbanas. As oligarquias dominavam a República Velha, antes de 1930. A escolha dos governantes pelo alto escalão das forças armadas caracteriza o regime militar, segundo os mesmos autores.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta o aviso de que a unidade não é de História (p. 143); a República Velha com a maioria sem voto, governadores e coronéis, e o Estado Novo com eleições suspensas e interventores (p. 144); as quatro gramáticas de Nunes (2003), o clientelismo desde as origens e sua sobrevivência nos centros urbanos (p. 146); a definição de coronelismo de Carvalho (1997) e as razões pelas quais não havia democracia (p. 148); o patrimonialismo, a herança colonial, 1930 como inflexão e a centralização após 1937 (p. 149); burocracia profissional, DASP, corporativismo, CLT e Carta del Lavoro e o insulamento burocrático (p. 150); a cidadania regulada (p. 151, com base em Santos, 1979); o período 1945–1964 como o mais democrático, com voto secreto não universal, partidos nacionais e cargos como moeda de troca (p. 151–152); o populismo, Weffort (1980) e o Estado de Compromisso (p. 152–153); a recapitulação das gramáticas e a avaliação de que 1945–1964 não autoriza falar em democracia liberal (p. 169–170).",
        },
      ],
    },
    {
      slug: "ditadura-e-redemocratizacao",
      number: 4,
      title: "A ditadura militar (1964–1985)",
      objective: "Descrever o golpe de 1964, os instrumentos do regime militar e a repressão, e explicar por que Coelho e Salles (2015) o classificam como autoritário.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Em 1964, um golpe militar deu início a uma ditadura que durou até 1985. Esta lição descreve o golpe, os atos institucionais, a Constituição de 1967 e a repressão, com base no Arquivo Nacional, no glossário do Senado, na lei da Comissão Nacional da Verdade e no livro de Coelho e Salles (2015). Ela indica quando um número é estimativa e quando uma classificação é dos autores.",
        blocks: [
          { type: "heading", text: "O golpe de 1964" },
          {
            type: "paragraph",
            text: "Nesta lição, golpe é a tomada do poder fora das regras previstas para a troca de governantes. Em uma exposição sobre o regime militar, o Arquivo Nacional descreve assim o início do período:",
            sources: ["memorias-reveladas-a-repressao"],
          },
          {
            type: "quote",
            text: "Em abril de 1964, um golpe militar depôs o presidente João Goulart (1961-1964), instituindo um período ditatorial no Brasil com o objetivo de resolver a crise econômica e afastar da política os opositores à nova ordem.",
            sourceKey: "memorias-reveladas-a-repressao",
            locator: "Abertura",
          },
          {
            type: "paragraph",
            text: "Segundo a exposição, o anticomunismo unia os diferentes militares. No dia seguinte à publicação do primeiro Ato Institucional, de 9 de abril de 1964, saiu a primeira lista de cassados, com 102 nomes, entre eles os ex-presidentes João Goulart e Jânio Quadros. Nesta lição, cassar é retirar de alguém os direitos políticos ou o mandato. Essas primeiras medidas atingiram cerca de três mil civis e militares.",
            sources: ["memorias-reveladas-a-repressao"],
          },
          { type: "heading", text: "Atos institucionais e Constituição de 1967" },
          {
            type: "paragraph",
            text: "Atos institucionais eram normas editadas pelo regime. Segundo o glossário do Senado, de 1964 a 1969 foram decretados 17, regulamentados por 104 atos complementares, que deram aos militares poderes extraconstitucionais, isto é, acima da Constituição. Para o Arquivo Nacional:",
            sources: ["senado-glossario-constituicoes", "memorias-reveladas-a-repressao"],
          },
          {
            type: "quote",
            text: "Os diversos atos institucionais possibilitaram a cassação de direitos políticos e de mandatos parlamentares, extinção dos partidos políticos, estabelecimento de foro militar para civis acusados de crimes contra a segurança nacional, suspensão da garantia do habeas corpus para os acusados de crimes contra a segurança nacional, entre outras medidas repressivas.",
            sourceKey: "memorias-reveladas-a-repressao",
            locator: "Abertura",
          },
          {
            type: "paragraph",
            text: "O AI-5, de 13 de dezembro de 1968, deu ao regime, segundo o Senado, poderes absolutos: fechou o Congresso por quase um ano, suspendeu reuniões políticas e o habeas corpus para os chamados crimes políticos e impôs censura aos meios de comunicação, à música, ao teatro e ao cinema. A Constituição de 1967, aprovada pelo Congresso a partir de proposta do Executivo, adotou a eleição indireta para presidente, por um Colégio Eleitoral.",
            sources: ["senado-glossario-constituicoes"],
          },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) destacam que, ao contrário de países vizinhos, o Brasil manteve uma ordem constitucional e um parlamento em funcionamento. Os partidos de 1945 funcionaram até 1966, quando surgiu um sistema bipartidário: a Aliança Renovadora Nacional (Arena), de sustentação do governo, e o Movimento Democrático Brasileiro (MDB), de oposição; em 1979 voltou o multipartidarismo. O Congresso ficou aberto quase todo o tempo, com exceções em 1968 e em 1977, quando o chamado pacote de abril fez um dos três senadores de cada estado ser eleito pela assembleia legislativa, e não pelo voto popular: eram os senadores biônicos.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Por que um regime autoritário" },
          {
            type: "definition",
            term: "Regime autoritário, segundo Coelho e Salles (2015)",
            text: "Para os autores, o que define o regime autoritário não é a falta de partidos, de Constituição ou de parlamento, nem o grau de violência. São dois traços: a escolha dos governantes é autocrática, independente da expressão da vontade popular e, no Brasil, decidida pelo alto escalão das forças armadas; e as regras básicas do Estado de Direito são desrespeitadas. Ele se distingue do regime totalitário, que reúne partido único, ideologia revolucionária e terror de Estado.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Segundo os autores, nenhum requisito do Estado de Direito foi respeitado: o AI-5 deu ao presidente poderes não previstos na Constituição de 1967, subvertendo a hierarquia das leis; o Executivo preponderava sobre os demais Poderes; e o próprio Estado violava direitos fundamentais, com censura, prisões sem ordem judicial e tortura.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Repressão e Comissão Nacional da Verdade" },
          {
            type: "paragraph",
            text: "Segundo o Arquivo Nacional, a partir de 1964 os sindicatos foram desorganizados e o movimento estudantil foi posto na ilegalidade. O Serviço Nacional de Informações (SNI) foi criado em 13 de junho de 1964, e o DOI-Codi, em setembro de 1970. A exposição situa em 1971 o apogeu repressivo e cita estimativas de que cerca de 50 mil pessoas passaram pelas prisões durante os governos militares, das quais cerca de 20 mil foram submetidas à tortura. A Justiça Militar recebeu 800 processos por crimes contra a segurança nacional, com 11 mil pessoas indiciadas.",
            sources: ["memorias-reveladas-a-repressao"],
          },
          {
            type: "paragraph",
            text: "A Comissão Nacional da Verdade (CNV) foi criada pela Lei nº 12.528/2011 e instituída em 16 de maio de 2012, para apurar graves violações de direitos humanos ocorridas entre 18 de setembro de 1946 e 5 de outubro de 1988. Entre seus objetivos legais está esclarecer os casos de torturas, mortes, desaparecimentos forçados e ocultação de cadáveres, e sua autoria. O relatório final tem três volumes.",
            sources: ["memorias-reveladas-cnv", "lei-12528-2011"],
          },
          {
            type: "example",
            title: "Situação hipotética: o debate da turma de Vale Alto",
            text: "Numa escola da cidade fictícia de Vale Alto, um aluno pergunta se o regime de 1964 pode ser chamado de autoritário, já que havia Congresso, partidos e eleições para deputados. A turma aplica os dois critérios de Coelho e Salles (2015). Como eram escolhidos os presidentes? Por um Colégio Eleitoral, sem voto popular. As regras do Estado de Direito eram respeitadas? O AI-5 dava ao presidente poderes acima da Constituição, e havia censura e prisões sem ordem judicial. Para os autores, Congresso e partidos não afastam a classificação. O exemplo mostra como os critérios organizam a pergunta; outras classificações podem existir fora do acervo.",
            sources: ["pnap-ciencia-politica", "senado-glossario-constituicoes"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os números de presos e torturados são estimativas citadas pelo Arquivo Nacional. A lição não detalha cada ato institucional, cada governo do período nem as conclusões da CNV, que estão em seu relatório final, fora do acervo. A classificação do regime como autoritário segue os critérios de Coelho e Salles (2015). A transição dos anos 1980 é tema da lição Diretas Já, transição e Constituinte.",
          },
        ],
        relatedConcepts: [
          {
            term: "Ato institucional",
            explanation:
              "Norma editada pelo regime militar; segundo o glossário do Senado, foram 17 de 1964 a 1969, usados para dar aos militares poderes acima da Constituição.",
          },
          {
            term: "Bipartidarismo",
            explanation: "Sistema de dois partidos criado em 1966, segundo Coelho e Salles (2015): a Arena, de sustentação do governo, e o MDB, de oposição; terminou em 1979.",
          },
          {
            term: "Senador biônico",
            explanation: "Senador eleito pela assembleia legislativa, e não pelo voto popular, pelas regras do pacote de abril de 1977 descritas por Coelho e Salles (2015).",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo o Arquivo Nacional, o que os atos institucionais possibilitaram?",
            options: [
              { id: "a", text: "Restabelecer a eleição direta para presidente." },
              {
                id: "b",
                text: "Cassar direitos políticos e mandatos, extinguir partidos e submeter ao foro militar civis acusados de crimes contra a segurança nacional.",
              },
              { id: "c", text: "Ampliar a garantia do habeas corpus para presos políticos." },
            ],
            correctOptionId: "b",
            explanation:
              "O Arquivo Nacional registra que os atos permitiram cassações, extinção de partidos, foro militar para civis acusados de crimes contra a segurança nacional e a suspensão, e não a ampliação, do habeas corpus para esses acusados. A eleição direta para presidente não estava entre essas medidas; sua volta é tema da lição Diretas Já, transição e Constituinte.",
          },
          {
            id: "q2",
            prompt: "Para Coelho e Salles (2015), o que define um regime autoritário?",
            options: [
              { id: "a", text: "A ausência de Congresso e de partidos." },
              { id: "b", text: "O grau de violência usado contra os opositores." },
              { id: "c", text: "A escolha autocrática dos governantes e o desrespeito às regras básicas do Estado de Direito." },
            ],
            correctOptionId: "c",
            explanation:
              "Os autores afastam a ausência de partidos, de Constituição ou de parlamento e o grau de violência como critérios: o regime brasileiro manteve Congresso e partidos e, ainda assim, é classificado por eles como autoritário. O que o define é a escolha dos governantes sem expressão da vontade popular e o desrespeito ao Estado de Direito.",
          },
          {
            id: "q3",
            prompt: "Segundo Coelho e Salles (2015), como ficou o sistema de partidos durante o regime militar?",
            options: [
              { id: "a", text: "Houve partido único durante todo o período." },
              { id: "b", text: "Os partidos de 1945 funcionaram até 1966; depois houve bipartidarismo, com Arena e MDB, até 1979." },
              { id: "c", text: "Todos os partidos foram extintos em 1964 e só voltaram em 1988." },
            ],
            correctOptionId: "b",
            explanation:
              "Os autores registram que os partidos criados em 1945 funcionaram de 1964 a 1966, que o bipartidarismo vigorou de 1966 a 1979 e que, depois, voltou o multipartidarismo. Não houve partido único, traço que os autores associam aos regimes totalitários. A alternativa c ignora os partidos que funcionaram durante o regime.",
          },
          {
            id: "q4",
            prompt: "Qual foi a finalidade da Comissão Nacional da Verdade, criada pela Lei nº 12.528/2011?",
            options: [
              { id: "a", text: "Convocar a Assembleia Nacional Constituinte." },
              { id: "b", text: "Julgar os acusados de crimes contra a segurança nacional." },
              { id: "c", text: "Apurar graves violações de direitos humanos ocorridas entre 1946 e 1988." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo o Arquivo Nacional, a CNV apurou graves violações de direitos humanos ocorridas entre 18 de setembro de 1946 e 5 de outubro de 1988, e a lei prevê esclarecer torturas, mortes, desaparecimentos forçados e ocultação de cadáveres. A Constituinte foi convocada em 1985, por emenda constitucional. Os processos por crimes contra a segurança nacional corriam na Justiça Militar durante o regime.",
          },
        ],
      },
      sources: [
        {
          key: "memorias-reveladas-a-repressao",
          supports:
            "Sustenta o golpe de abril de 1964, que depôs João Goulart e instituiu um período ditatorial; o anticomunismo entre os militares; o primeiro Ato Institucional (9/4/1964) e a primeira lista de 102 cassados, com os ex-presidentes Goulart e Quadros; os cerca de três mil punidos; as medidas possibilitadas pelos atos institucionais; a desorganização dos sindicatos e a ilegalidade do movimento estudantil; a criação do SNI (13/6/1964) e do DOI-Codi (setembro de 1970); o apogeu repressivo em 1971; as estimativas de cerca de 50 mil presos e 20 mil torturados; e os 800 processos da Justiça Militar, com 11 mil indiciados.",
        },
        {
          key: "senado-glossario-constituicoes",
          supports:
            "Sustenta os 17 atos institucionais de 1964 a 1969, regulamentados por 104 atos complementares, que deram poderes extraconstitucionais aos militares; o AI-5, de 13/12/1968, com poderes absolutos, fechamento do Congresso por quase um ano, suspensão de reuniões políticas e do habeas corpus para crimes políticos e censura; e a Constituição de 1967, aprovada a partir de proposta do Executivo, com eleição indireta por Colégio Eleitoral.",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta os traços do regime totalitário (partido único, ideologia revolucionária e terror de Estado) (p. 88); a ordem constitucional e o parlamento mantidos no Brasil, os partidos de 1945 até 1966, o bipartidarismo Arena–MDB e o multipartidarismo de 1979 (p. 89); o Congresso aberto com exceções em 1968 e 1977, os senadores biônicos e os dois critérios do regime autoritário (p. 90); o desrespeito ao Estado de Direito, com AI-5, preponderância do Executivo, censura, prisões sem ordem judicial e tortura (p. 90–91).",
        },
        {
          key: "memorias-reveladas-cnv",
          supports: "Sustenta a criação da CNV pela Lei 12.528/2011, sua instituição em 16/5/2012, o período investigado (18/9/1946 a 5/10/1988) e o relatório final em três volumes.",
        },
        {
          key: "lei-12528-2011",
          supports:
            "Sustenta, no art. 3º, I e II, os objetivos da CNV: esclarecer os casos de graves violações de direitos humanos e os casos de torturas, mortes, desaparecimentos forçados e ocultação de cadáveres, e sua autoria.",
        },
      ],
    },
    {
      slug: "redemocratizacao-e-constituinte",
      number: 5,
      title: "Diretas Já, transição e Constituinte",
      objective: "Ordenar os marcos da transição de 1984 a 1989 e descrever como a Assembleia Nacional Constituinte elaborou a Constituição de 1988.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Entre 1984 e 1989, o Brasil passou da escolha indireta do presidente à eleição direta e ganhou uma nova Constituição. Esta lição acompanha a campanha das Diretas Já, a eleição de 1985 e o trabalho da Assembleia Nacional Constituinte, com base em textos do Senado, no infográfico da Agência Câmara e em Coelho e Salles (2015). As avaliações das fontes aparecem identificadas como tal.",
        blocks: [
          { type: "heading", text: "Diretas Já e Colégio Eleitoral" },
          {
            type: "paragraph",
            text: "Nesta lição, eleição direta é aquela em que os eleitores escolhem quem ocupará o cargo; na indireta, segundo Coelho e Salles (2015), a escolha é feita por um colégio eleitoral, e não pelo sufrágio universal. Desde a Constituição de 1967, o presidente era escolhido por um Colégio Eleitoral. Segundo a Agência Senado, em 25 de abril de 1984 a Câmara dos Deputados rejeitou a Emenda Dante de Oliveira (PEC 5/1983), que pretendia restabelecer as eleições diretas para presidente, depois de meses de mobilizações da campanha Diretas Já. A reportagem faz esta avaliação:",
            sources: ["pnap-ciencia-politica", "senado-glossario-constituicoes", "senado-diretas-ja-40-anos"],
          },
          {
            type: "quote",
            text: "Apesar da derrota, a campanha uniu o Brasil e enfraqueceu a ditadura militar.",
            sourceKey: "senado-diretas-ja-40-anos",
            locator: "Parágrafo 2",
          },
          {
            type: "paragraph",
            text: "Em janeiro de 1985, o Congresso elegeu, de forma indireta, um civil, Tancredo Neves. Para Coelho e Salles (2015), a transição foi lenta e gradual: a chapa Tancredo Neves–José Sarney venceu no colégio eleitoral depois de 21 anos de governos autoritários e apesar da campanha pelas diretas. Tancredo, eleito em 15 de janeiro, morreu, e Sarney assumiu a Presidência. Os autores tratam 1985 como o marco da redemocratização, quando a Presidência voltou a um civil depois de cinco generais.",
            sources: ["senado-diretas-ja-40-anos", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "Como a Constituinte trabalhou" },
          {
            type: "paragraph",
            text: "Segundo o glossário do Senado, a Assembleia Nacional Constituinte foi convocada em 27 de novembro de 1985 pela emenda constitucional 26. O infográfico da Agência Câmara registra que o debate formal começara em julho de 1985, na Comissão Provisória de Estudos Constitucionais, a Comissão Afonso Arinos, cujo anteprojeto não foi enviado oficialmente ao Congresso, mas serviu de base para muitos constituintes. Instalada em 1º de fevereiro de 1987, a Constituinte reuniu 559 parlamentares, 72 senadores e 487 deputados federais, e trabalhou durante 20 meses, em sete etapas, com comissões e subcomissões temáticas e uma Comissão de Sistematização. A redação final foi aprovada em 22 de setembro de 1988.",
            sources: ["senado-glossario-constituicoes", "camara-30-anos-constituinte"],
          },
          {
            type: "paragraph",
            text: "O infográfico destaca a participação da sociedade: cinco milhões de formulários foram distribuídos nas agências dos Correios, e foram coletadas 72.719 sugestões de cidadãos, além de 12 mil dos constituintes e de entidades. Coelho e Salles (2015) registram outro ângulo, a partir de Coelho (1999): a opção por uma constituinte congressual, formada pelo próprio Congresso, fortaleceu os partidos, que ficaram como únicos canais de representação, sem sindicatos, associações de classe e organizações não governamentais.",
            sources: ["camara-30-anos-constituinte", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "Um texto extenso e detalhado" },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), a Constituição em vigor é considerada muito extensa e detalhada e passou para a história como Constituição Cidadã, nas palavras de Ulysses Guimarães, presidente da Constituinte. Os autores apresentam duas explicações para o detalhamento:",
            sources: ["pnap-ciencia-politica", "camara-30-anos-constituinte"],
          },
          {
            type: "comparison",
            title: "Por que o texto de 1988 ficou tão detalhado",
            orderNote: "A ordem segue o livro de Coelho e Salles (2015); as explicações não se excluem e não há hierarquia entre elas.",
            items: [
              {
                label: "1",
                heading: "Fragmentação e memória do autoritarismo",
                text: "Explicação: a representação partidária na Constituinte ficou muito fragmentada, sem força hegemônica, o que levou as negociações às minúcias e a dispositivos que exigiam regulamentação posterior. Motivo adicional: depois do autoritarismo militar, os constituintes queriam manter os artigos que assegurassem as instituições democráticas e os direitos de cidadania.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "2",
                heading: "Partidos diante de temas constitucionais",
                text: "Explicação: para Coelho (1999), citado pelos autores, os partidos, voltados ao governo e à ação legislativa, tiveram de decidir temas como o sistema de governo e a duração do mandato presidencial, que envolviam o então presidente José Sarney. Consequência apontada: o despreparo dos partidos e a pressão das circunstâncias explicariam a constitucionalização de matérias não constitucionais.",
                sources: ["pnap-ciencia-politica"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "A disputa entre parlamentarismo e presidencialismo foi tão forte, segundo os autores, que os constituintes convocaram um plebiscito, realizado em 1993, no qual o eleitorado manteve o presidencialismo por ampla maioria. Entre as novidades do texto, o infográfico da Câmara destaca o Sistema Único de Saúde (SUS), a educação como dever do Estado e a possibilidade de os cidadãos apresentarem projetos de lei com a assinatura de 1% dos eleitores.",
            sources: ["pnap-ciencia-politica", "camara-30-anos-constituinte"],
          },
          { type: "heading", text: "Promulgação e eleição direta" },
          {
            type: "paragraph",
            text: "A Constituição foi promulgada em 5 de outubro de 1988. Segundo o infográfico, às 15h50, Ulysses Guimarães ergueu um exemplar e declarou:",
            sources: ["camara-30-anos-constituinte"],
          },
          {
            type: "quote",
            text: "Declaro promulgada. O documento da liberdade, da dignidade, da democracia, da justiça social do Brasil.",
            sourceKey: "camara-30-anos-constituinte",
            locator: "5 de outubro de 1988: um dia histórico",
          },
          {
            type: "paragraph",
            text: "Para a Agência Câmara, a Constituição Cidadã “tornou-se o principal símbolo do processo de redemocratização nacional”, uma avaliação do infográfico. Em 1989, segundo a Agência Senado, Fernando Collor foi eleito, o primeiro presidente escolhido pelo voto popular desde o golpe de 1964.",
            sources: ["camara-30-anos-constituinte", "senado-diretas-ja-40-anos"],
          },
          {
            type: "example",
            title: "Situação hipotética: a apresentação de uma estudante de Porto Lindo",
            text: "Uma estudante da cidade fictícia de Porto Lindo prepara uma apresentação com a pergunta: a Constituinte foi participativa? Com o infográfico da Câmara, ela reúne os cinco milhões de formulários e as 72.719 sugestões de cidadãos. Com Coelho e Salles (2015), registra que, no formato congressual, só os partidos eram canais de representação, sem sindicatos, associações e organizações não governamentais. Ela apresenta as duas leituras, cada uma com sua fonte. O exemplo mostra como fontes diferentes iluminam lados diferentes da mesma pergunta; não indica qual leitura é a correta.",
            sources: ["camara-30-anos-constituinte", "pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O acervo não traz o conteúdo de cada projeto votado nem a composição partidária da Constituinte, e a obra de Coelho (1999) é conhecida pelo resumo de Coelho e Salles (2015). As expressões Constituição Cidadã e principal símbolo da redemocratização e a avaliação de que as Diretas Já enfraqueceram a ditadura são interpretações das fontes citadas.",
          },
        ],
        relatedConcepts: [
          {
            term: "Eleição indireta",
            explanation: "Escolha feita por um colégio eleitoral, e não pelo sufrágio universal; foi assim que Tancredo Neves foi eleito em 1985, segundo Coelho e Salles (2015).",
          },
          {
            term: "Constituinte congressual",
            explanation: "Para Coelho (1999), citado por Coelho e Salles (2015), a constituinte formada pelo próprio Congresso, que deixou os partidos como únicos canais de representação.",
          },
          {
            term: "Comissão Afonso Arinos",
            explanation:
              "Comissão Provisória de Estudos Constitucionais, que iniciou o debate formal em julho de 1985; segundo a Agência Câmara, seu anteprojeto serviu de base para muitos constituintes.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Qual sequência está em ordem cronológica?",
            options: [
              {
                id: "a",
                text: "Rejeição da Emenda Dante de Oliveira, eleição indireta de Tancredo Neves, instalação da Constituinte, promulgação da Constituição.",
              },
              {
                id: "b",
                text: "Instalação da Constituinte, rejeição da Emenda Dante de Oliveira, promulgação da Constituição, eleição indireta de Tancredo Neves.",
              },
              {
                id: "c",
                text: "Eleição indireta de Tancredo Neves, promulgação da Constituição, instalação da Constituinte, rejeição da Emenda Dante de Oliveira.",
              },
            ],
            correctOptionId: "a",
            explanation:
              "A emenda foi rejeitada em 25 de abril de 1984; Tancredo Neves foi eleito de forma indireta em janeiro de 1985; a Constituinte foi instalada em 1º de fevereiro de 1987; e a Constituição foi promulgada em 5 de outubro de 1988. As outras sequências põem a Constituinte ou a promulgação antes de 1985, o que contradiz as datas das fontes.",
          },
          {
            id: "q2",
            prompt: "Segundo o infográfico da Agência Câmara, como era composta a Assembleia Nacional Constituinte?",
            options: [
              { id: "a", text: "Por 72.719 cidadãos escolhidos por sorteio." },
              { id: "b", text: "Por 559 parlamentares: 72 senadores e 487 deputados federais." },
              { id: "c", text: "Pelos 50 membros da Comissão Afonso Arinos." },
            ],
            correctOptionId: "b",
            explanation:
              "O infográfico informa 559 parlamentares, sendo 72 senadores e 487 deputados federais. O número 72.719 corresponde às sugestões enviadas por cidadãos. A Comissão Afonso Arinos, de 50 membros, iniciou o debate em 1985, antes da instalação da Constituinte, e seu anteprojeto não foi enviado oficialmente ao Congresso.",
          },
          {
            id: "q3",
            prompt: "Qual destas é uma das explicações de Coelho e Salles (2015) para o detalhamento da Constituição de 1988?",
            options: [
              { id: "a", text: "A existência de um partido hegemônico, que impôs todo o texto." },
              { id: "b", text: "A ausência de parlamentares na Constituinte." },
              { id: "c", text: "A fragmentação partidária, sem força hegemônica, que levou as negociações às minúcias." },
            ],
            correctOptionId: "c",
            explanation:
              "Os autores afirmam que a representação partidária ficou muito fragmentada e que a ausência de hegemonia levou as negociações às minúcias. A alternativa a afirma o contrário, um partido hegemônico. A alternativa b contradiz o próprio formato da Constituinte, composta de 559 parlamentares.",
          },
          {
            id: "q4",
            prompt: "Segundo Coelho e Salles (2015), como foi resolvida a disputa entre parlamentarismo e presidencialismo?",
            options: [
              { id: "a", text: "Os constituintes convocaram um plebiscito, realizado em 1993, no qual o eleitorado manteve o presidencialismo." },
              { id: "b", text: "A Constituição adotou o parlamentarismo de imediato." },
              { id: "c", text: "O tema foi decidido por um ato institucional." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo os autores, a polarização foi tão forte que os constituintes convocaram um plebiscito, realizado cinco anos após a promulgação, em 1993, e o eleitorado decidiu por ampla maioria manter o presidencialismo. Não houve adoção imediata do parlamentarismo. Os atos institucionais pertencem ao regime militar, que já havia terminado.",
          },
        ],
      },
      sources: [
        {
          key: "senado-diretas-ja-40-anos",
          supports:
            "Sustenta a rejeição da Emenda Dante de Oliveira (PEC 5/1983) pela Câmara em 25/4/1984, depois de meses de mobilização da campanha Diretas Já; a avaliação da reportagem de que a campanha uniu o Brasil e enfraqueceu a ditadura; a eleição indireta do civil Tancredo Neves pelo Congresso em janeiro de 1985; e a eleição de Fernando Collor em 1989, o primeiro presidente escolhido pelo voto popular desde o golpe de 1964.",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta o plebiscito de 1993 convocado pelos constituintes, com manutenção do presidencialismo (p. 107); 1985 como marco da redemocratização, a transição lenta e gradual, a eleição indireta da chapa Tancredo–Sarney por colégio eleitoral e a posse de Sarney (p. 154); a Constituição extensa e detalhada, a expressão Constituição Cidadã, de Ulysses Guimarães, e as duas explicações para o detalhamento, inclusive a de Coelho (1999) sobre a constituinte congressual e o despreparo dos partidos (p. 155–156).",
        },
        {
          key: "senado-glossario-constituicoes",
          supports: "Sustenta a eleição indireta por Colégio Eleitoral desde a Constituição de 1967 e a convocação da Assembleia Nacional Constituinte pela emenda constitucional 26, em 27/11/1985.",
        },
        {
          key: "camara-30-anos-constituinte",
          supports:
            "Sustenta o início do debate em julho de 1985 na Comissão Afonso Arinos, de 50 membros, e o uso de seu anteprojeto; a instalação em 1º/2/1987; os 559 parlamentares (72 senadores e 487 deputados) e os 20 meses de trabalho em sete etapas, com comissões e subcomissões temáticas e a Comissão de Sistematização; a aprovação da redação final em 22/9/1988; os cinco milhões de formulários e as 72.719 sugestões de cidadãos, além de 12 mil de constituintes e entidades; Ulysses Guimarães como presidente da Constituinte e sua declaração às 15h50 de 5/10/1988; SUS, educação como dever do Estado e projetos de lei de cidadãos com 1% dos eleitores; e a avaliação da Constituição como principal símbolo da redemocratização.",
        },
      ],
    },
    {
      slug: "democracia-participativa",
      number: 6,
      title: "Participação e direitos depois de 1988",
      objective: "Identificar, com Coelho e Salles (2015) e a Constituição, a ampliação dos direitos de cidadania e os instrumentos de participação associados à Constituição de 1988.",
      minutes: 6,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Para Coelho e Salles (2015), a Constituição de 1988 não só consolidou a democracia representativa: também ampliou os direitos de cidadania e criou instrumentos de participação direta. Esta lição apresenta essas mudanças com base no livro dos autores, nos arts. 14 e 61 da Constituição e no infográfico da Agência Câmara sobre a Constituinte. As avaliações citadas são dos autores e da Câmara.",
        blocks: [
          { type: "heading", text: "Da cidadania regulada a direitos para todos" },
          {
            type: "paragraph",
            text: "Na Era Vargas, segundo Coelho e Salles (2015), vigorava a cidadania regulada: tinham direitos, como a previdência, os trabalhadores do mercado formal, com carteira e sindicato. Com a redemocratização, dizem os autores, a sociedade passou a reivindicar que esses direitos fossem acessados por todos, sem distinção, e a universalização de serviços sociais, a começar pela saúde pública, antes restrita aos trabalhadores do mercado formal, significou a ruptura com a cidadania regulada. O infográfico da Agência Câmara registra que, antes, só quem era filiado ao antigo Instituto Nacional de Previdência Social (INPS) podia usar os hospitais públicos, e que a Constituição criou o Sistema Único de Saúde (SUS), ao qual todo cidadão tem acesso.",
            sources: ["pnap-ciencia-politica", "camara-30-anos-constituinte"],
          },
          {
            type: "quote",
            text: "Mais do que ganhos clientelistas, mais do que acesso a direitos oriundos da posição no mercado formal de trabalho, a sociedade brasileira aspira, nesse momento, por uma cidadania plena, sem restrições.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 163",
          },
          { type: "heading", text: "Instrumentos de participação direta" },
          {
            type: "paragraph",
            text: "Para os autores, além de consolidar a democracia liberal, com seus mecanismos de representação, a Constituição criou dispositivos de democracia participativa. Nesta lição, democracia participativa é a participação direta dos cidadãos em decisões e no controle de políticas públicas, ao lado da escolha de representantes. Segundo os autores:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "Em todo o texto constitucional estão previstos mecanismos que asseguram a participação popular na gestão pública, na formulação e controle das políticas, na defesa dos direitos humanos e na aplicação dos recursos.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 167",
          },
          {
            type: "paragraph",
            text: "O art. 14 prevê três instrumentos: plebiscito, referendo e iniciativa popular. Os autores lembram, por exemplo, que a criação, a fusão e o desmembramento de municípios dependem de plebiscito com as populações envolvidas. Pelo art. 61, § 2º, um projeto de lei de iniciativa popular precisa da assinatura de pelo menos 1% do eleitorado nacional, distribuído por pelo menos cinco estados, com não menos de 0,3% dos eleitores de cada um; o infográfico da Câmara chama essa possibilidade de revolução importantíssima depois do regime militar. Até 2015, data do livro, quatro projetos de iniciativa popular tinham virado lei, entre eles o que tornou a compra de votos crime passível de cassação (Lei nº 9.840/1999) e o da ficha limpa (Lei Complementar nº 135/2010), com papel importante da Ordem dos Advogados do Brasil (OAB) e da Conferência Nacional de Bispos do Brasil (CNBB).",
            sources: ["cf88-art14", "pnap-ciencia-politica", "cf88-art61", "camara-30-anos-constituinte"],
          },
          { type: "heading", text: "Conselhos municipais" },
          {
            type: "definition",
            term: "Conselho municipal",
            text: "Segundo Coelho e Salles (2015), espaço institucional de interação entre Estado e sociedade, criado para garantir os direitos de cidadania previstos na Constituição. Não é órgão de governo nem associação da sociedade civil: tem composição paritária, com representantes do Poder Executivo e da sociedade civil organizada. Os conselhos de Saúde, de Assistência Social, de Educação e da Criança e do Adolescente são obrigatórios em todos os municípios.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Os membros da sociedade civil nos conselhos não são eleitos; Avritzer (2007), citado pelos autores, chama isso de representação por afinidade, baseada no reconhecimento da trajetória de trabalho na área. Os autores apontam um obstáculo: muitas vezes os conselhos são cooptados pelo Executivo e se tornam meros legitimadores de suas ações. Também registram, com base em Tatagiba (2002), o papel pedagógico dos conselhos na educação para a democracia e a participação. Para eles, a democracia participativa é a maior conquista política da sociedade brasileira contemporânea, mas as mudanças não são lineares: muitas vezes se combinam com traços do passado.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "example",
            title: "Situação hipotética: o conselho de saúde de Campo Sereno",
            text: "Na cidade fictícia de Campo Sereno, a prefeitura instala o conselho municipal de saúde, com metade dos assentos para o Executivo e metade para a sociedade civil organizada. Uma enfermeira com longa atuação nos postos de saúde ocupa uma das vagas sem ter sido eleita pela população: é o que Avritzer chama de representação por afinidade. Com os conceitos de Coelho e Salles (2015), a pergunta central é a autonomia: o conselho consegue discordar da prefeitura, ou apenas confirma suas decisões? O exemplo mostra a pergunta que os autores destacam; não avalia nenhum conselho real.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O livro é de 2015, e o número de leis de iniciativa popular vale até essa data; as leis citadas não estão no acervo. A federação e a descentralização, que o livro também liga à redemocratização, são tratadas no módulo Como o Brasil se organiza. As avaliações de que a democracia participativa é a maior conquista política recente e de que a iniciativa popular foi uma revolução importantíssima são dos autores e do infográfico da Câmara.",
          },
        ],
        relatedConcepts: [
          {
            term: "Universalização dos direitos",
            explanation:
              "Para Coelho e Salles (2015), o acesso de todos os cidadãos, sem restrição, aos direitos de cidadania, como a saúde pública, em ruptura com a cidadania regulada da Era Vargas.",
          },
          {
            term: "Iniciativa popular",
            explanation:
              "Apresentação de projeto de lei por cidadãos; pelo art. 61, § 2º, exige a assinatura de pelo menos 1% do eleitorado nacional, distribuído por pelo menos cinco estados.",
          },
          {
            term: "Representação por afinidade",
            explanation:
              "Para Avritzer (2007), citado por Coelho e Salles (2015), a forma de representação dos conselhos: os membros da sociedade civil não são eleitos, mas reconhecidos por sua trajetória na área.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Para Coelho e Salles (2015), o que significou a universalização de serviços sociais como a saúde pública?",
            options: [
              { id: "a", text: "A ruptura com a cidadania regulada, com direitos para todos, e não só para os trabalhadores do mercado formal." },
              { id: "b", text: "A volta do voto censitário." },
              { id: "c", text: "O fim dos conselhos municipais." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores tratam a universalização, a começar pela saúde pública, antes restrita aos trabalhadores formais, como ruptura com a cidadania regulada. O voto censitário é do Império e não tem relação com essa mudança. Os conselhos municipais foram criados nesse mesmo contexto, e não extintos.",
          },
          {
            id: "q2",
            prompt: "Pelo art. 61, § 2º, da Constituição, de que um projeto de lei de iniciativa popular precisa?",
            options: [
              { id: "a", text: "Da aprovação prévia de um conselho municipal." },
              {
                id: "b",
                text: "Da assinatura de pelo menos 1% do eleitorado nacional, distribuído por pelo menos cinco estados, com não menos de 0,3% dos eleitores de cada um.",
              },
              { id: "c", text: "Da assinatura de todos os deputados de um estado." },
            ],
            correctOptionId: "b",
            explanation:
              "O art. 61, § 2º, fixa as assinaturas mínimas de eleitores e sua distribuição pelos estados. Os conselhos municipais atuam na gestão e no controle de políticas, não na apresentação de projetos de lei. Projetos assinados por deputados são de iniciativa parlamentar, não popular.",
          },
          {
            id: "q3",
            prompt: "Segundo Coelho e Salles (2015), como são compostos os conselhos municipais?",
            options: [
              { id: "a", text: "Só por representantes eleitos pela população." },
              { id: "b", text: "Só por servidores de carreira do Executivo." },
              { id: "c", text: "De forma paritária, com representantes do Executivo e da sociedade civil organizada." },
            ],
            correctOptionId: "c",
            explanation:
              "Os autores descrevem os conselhos como paritários, com representantes do Poder Executivo e da sociedade civil organizada. Os membros da sociedade civil não são eleitos pela população: sua representação é por afinidade. E os conselhos não são formados só por servidores, porque não são órgãos de governo.",
          },
          {
            id: "q4",
            prompt: "Que obstáculo à atuação dos conselhos Coelho e Salles (2015) apontam?",
            options: [
              { id: "a", text: "A cooptação pelo Executivo, que pode torná-los meros legitimadores de suas ações." },
              { id: "b", text: "A proibição de participação da sociedade civil." },
              { id: "c", text: "A obrigação de aprovar todas as leis federais." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores registram que muitas vezes os conselhos são cooptados pelo Executivo, o que mostra a distância entre o ideal que os motivou e algumas práticas. A sociedade civil não é proibida: ela ocupa metade dos assentos. Os conselhos municipais não aprovam leis federais; essa é tarefa do Congresso.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a cidadania regulada da Era Vargas (p. 151); a reivindicação de direitos para todos, a universalização da saúde pública como ruptura com a cidadania regulada e a citação sobre a cidadania plena (p. 163–164); a democracia participativa ao lado da representativa (p. 166–167); os mecanismos de participação em todo o texto constitucional, a avaliação dos autores sobre a maior conquista política recente, as mudanças não lineares, os três instrumentos de participação, o plebiscito para criar municípios e as condições da iniciativa popular (p. 167); as quatro leis de iniciativa popular, o papel da OAB e da CNBB, os conselhos municipais e a representação por afinidade (p. 168); a cooptação dos conselhos e seu papel pedagógico (p. 169).",
        },
        {
          key: "camara-30-anos-constituinte",
          supports:
            "Sustenta que, antes de 1988, só filiados ao antigo INPS podiam usar os hospitais públicos, a criação do SUS com acesso a todo cidadão e a avaliação do infográfico de que a iniciativa popular, com a assinatura de 1% dos eleitores, foi uma revolução importantíssima depois do regime militar.",
        },
        {
          key: "cf88-art14",
          supports: "Sustenta, no art. 14, caput, o plebiscito, o referendo e a iniciativa popular como formas de exercício da soberania popular.",
        },
        {
          key: "cf88-art61",
          supports:
            "Sustenta, no art. 61, § 2º, as condições da iniciativa popular: projeto subscrito por, no mínimo, 1% do eleitorado nacional, distribuído por pelo menos cinco estados, com não menos de três décimos por cento dos eleitores de cada um.",
        },
      ],
    },
    {
      slug: "reforma-do-estado-de-1995",
      number: 7,
      title: "A Reforma do Estado de 1995",
      objective: "Descrever o contexto, as propostas e os resultados da Reforma do Estado de 1995 e distinguir o argumento da reforma das críticas registradas por Coelho e Salles (2015).",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Nos anos 1990, o governo federal propôs reorganizar a administração pública segundo o modelo chamado gerencial. Esta lição apresenta o contexto, o Plano Diretor da Reforma do Estado e o que dele avançou, com base em Coelho e Salles (2015). Os autores fazem uma crítica própria à reforma; a lição a atribui a eles e registra também o argumento de quem a propôs, sem endossar nenhum dos dois.",
        blocks: [
          { type: "heading", text: "Crise e diagnóstico" },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), houve nos anos 1990 uma tentativa, não plenamente concluída, de reforma do Estado, que incluía reformas tributária, previdenciária, política e administrativa; o livro trata da administrativa. O contexto era de crise: o Estado perdera as condições de induzir o crescimento econômico, como fazia desde os anos 1930, e a década de 1980 ficou conhecida, do ponto de vista econômico, como década perdida. Difundiu-se a ideia de que o Estado de bem-estar, com gastos excessivos, gerara uma crise fiscal e de que o modelo burocrático, baseado em concurso, carreira e mérito, já não atendia às demandas da sociedade.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Os autores lembram um antecedente: no regime militar, o Decreto-Lei nº 200, de 1967, ampliou a administração indireta, e muitas empresas públicas se organizaram segundo padrões das empresas privadas, o que é visto como primeiro esboço de administração gerencial, retomado em 1995. Para executar a reforma, foi criado o Ministério da Administração Federal e da Reforma do Estado (MARE), dirigido pelo ministro Bresser-Pereira, um de seus mentores.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "O gerencialismo e o Plano Diretor" },
          {
            type: "definition",
            term: "Gerencialismo",
            text: "Segundo Coelho e Salles (2015), a adoção de mecanismos de mercado na prestação de serviços públicos, visando maior agilidade. Enquanto a administração burocrática se apega a procedimentos, a gerencial enfatiza os resultados, com planejamento estratégico, autonomia dos gestores, descentralização e foco nas necessidades do cidadão-cliente.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "comparison",
            title: "Os quatro setores do Plano Diretor da Reforma do Estado",
            intro: "Segundo Coelho e Salles (2015), o MARE elaborou um Plano Diretor que dividia a máquina administrativa em quatro setores:",
            orderNote: "A ordem segue a apresentação do livro; não indica importância.",
            items: [
              {
                label: "NE",
                heading: "Núcleo Estratégico",
                text: "Organização: manteria o padrão burocrático, com uma cultura gerencial de avaliação de desempenho. Propriedade: estatal.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "AEE",
                heading: "Atividades Exclusivas do Estado",
                text: "Organização: agências executivas com contrato de gestão, dirigidas por gestor escolhido por critérios profissionais e cobrado por metas em indicadores de desempenho. Propriedade: estatal.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "SNE",
                heading: "Serviços Não Exclusivos",
                text: "Organização: transferência a um setor público não estatal, pela chamada publicização; fundações públicas virariam organizações sociais (OSs), entidades privadas sem fins lucrativos com contrato de gestão. Propriedade: pública não estatal, como nas OSs e nas Organizações da Sociedade Civil de Interesse Público (OSCIPs).",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "PM",
                heading: "Produção para o Mercado",
                text: "Organização: ação estatal só regulatória, por meio de agências reguladoras, e continuidade das privatizações. Propriedade: privada.",
                sources: ["pnap-ciencia-politica"],
              },
            ],
          },
          { type: "heading", text: "O que avançou" },
          {
            type: "paragraph",
            text: "Segundo os autores, dois anos depois de criado o MARE foi extinto, sem que houvesse, de fato, um amplo processo de reforma do Estado. A reforma administrativa serviu ao ajuste fiscal, com corte de gastos, inclusive com pessoal, e à criação de OSs, OSCIPs e agências reguladoras, estas as que mais avançaram, por causa das privatizações. Seguiram iniciativas como o governo eletrônico e a avaliação de desempenho dos servidores, e o arcabouço legal da reforma, como contratos de gestão e agências executivas, continua previsto na legislação.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Argumento e crítica" },
          {
            type: "comparison",
            title: "Duas leituras registradas no livro",
            orderNote: "A ordem segue o livro: primeiro o argumento da reforma, depois a crítica dos autores; a ordem não indica preferência.",
            items: [
              {
                label: "Reforma",
                heading: "O argumento de Bresser-Pereira",
                text: "Ideia central: o que é estatal não é necessariamente público, e o que é público não é necessariamente estatal. Proposta: um Estado que deixasse de ser intervencionista e passasse a ser regulador, com administração orientada por resultados. Fonte: Bresser-Pereira (1996, 1999), na apresentação de Coelho e Salles (2015).",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Crítica",
                heading: "A leitura de Coelho e Salles (2015)",
                text: "Ideia central: o diagnóstico partiu de um equívoco, porque o modelo burocrático nunca foi completamente implementado no Brasil. Argumento: a administração pública combina lógicas contraditórias, as gramáticas políticas, e, com base em Abrucio (1997), tratar o cidadão como cliente pode favorecer as clientelas mais organizadas. Ressalva: os autores reconhecem a utilidade de medidas gerenciais, como o planejamento estratégico e o controle de qualidade.",
                sources: ["pnap-ciencia-politica"],
              },
            ],
          },
          {
            type: "example",
            title: "Situação hipotética: a fundação de pesquisa de Vale do Sabiá",
            text: "Imagine uma fundação pública de pesquisa agrícola na cidade fictícia de Vale do Sabiá. Pelas categorias do Plano Diretor, ela prestaria um serviço não exclusivo do Estado e poderia virar uma organização social, com contrato de gestão e metas fixadas em indicadores. Com o argumento de Bresser-Pereira, a pergunta seria se o serviço continua público mesmo deixando de ser estatal. Com a crítica de Coelho e Salles (2015), seria se a mudança enfrenta os problemas que eles atribuem às gramáticas políticas. O exemplo mostra como cada leitura organiza a análise; não indica qual delas está certa.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O Plano Diretor, as obras de Bresser-Pereira e as leis da reforma não estão no acervo; a lição usa o resumo de Coelho e Salles (2015), escrito em 2015. A crítica ao diagnóstico da reforma é dos autores, que não apresentam dados de desempenho das organizações criadas. Outras correntes sobre o papel do Estado são tratadas nos módulos sobre ideias, como Liberalismos e Social-democracia.",
          },
        ],
        relatedConcepts: [
          {
            term: "Contrato de gestão",
            explanation:
              "Segundo Coelho e Salles (2015), instrumento do Plano Diretor pelo qual agências executivas e organizações sociais teriam autonomia para gerir recursos desde que atingissem objetivos fixados em indicadores de desempenho.",
          },
          {
            term: "Organização social (OS)",
            explanation:
              "No Plano Diretor descrito por Coelho e Salles (2015), entidade de direito privado, sem fins lucrativos, que receberia serviços não exclusivos do Estado e celebraria contrato de gestão com o Executivo.",
          },
          {
            term: "Público não estatal",
            explanation:
              "Padrão de propriedade que, segundo Coelho e Salles (2015), o Plano Diretor criaria para os serviços não exclusivos, nas OSs e nas OSCIPs; expressa a ideia de Bresser-Pereira de que o público não é necessariamente estatal.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Como Coelho e Salles (2015) definem o gerencialismo?",
            options: [
              { id: "a", text: "Como a organização, pelo Estado, dos interesses de patrões e empregados." },
              { id: "b", text: "Como o uso privado de coisas públicas para obter votos." },
              { id: "c", text: "Como a adoção de mecanismos de mercado na prestação de serviços públicos, com ênfase em resultados." },
            ],
            correctOptionId: "c",
            explanation:
              "Os autores definem o gerencialismo como a adoção de mecanismos de mercado na prestação de serviços públicos, com uma administração por resultados. A alternativa a descreve o corporativismo, e a alternativa b, o clientelismo, duas das gramáticas políticas descritas no mesmo livro.",
          },
          {
            id: "q2",
            prompt: "No Plano Diretor, o que caberia ao Estado no setor de Produção para o Mercado?",
            options: [
              { id: "a", text: "Executar diretamente as atividades, com propriedade estatal." },
              { id: "b", text: "Uma ação só regulatória, com agências reguladoras, e a continuidade das privatizações." },
              { id: "c", text: "Transferir as atividades a organizações sociais com contrato de gestão." },
            ],
            correctOptionId: "b",
            explanation:
              "No setor de Produção para o Mercado prevaleceria a propriedade privada, e a ação estatal seria só regulatória, com agências reguladoras e continuidade das privatizações. A propriedade estatal ficaria no Núcleo Estratégico e nas Atividades Exclusivas. As organizações sociais com contrato de gestão eram a proposta para os Serviços Não Exclusivos.",
          },
          {
            id: "q3",
            prompt: "Segundo Coelho e Salles (2015), o que aconteceu com o MARE?",
            options: [
              { id: "a", text: "Foi extinto dois anos depois de criado, sem que houvesse, de fato, um amplo processo de reforma do Estado." },
              { id: "b", text: "Concluiu a reforma de todos os setores ainda em 1995." },
              { id: "c", text: "Foi transformado em agência reguladora." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores registram que o MARE foi extinto dois anos depois de criado e que a reforma serviu sobretudo ao ajuste fiscal e à criação de OSs, OSCIPs e agências reguladoras. Ela não foi concluída: o próprio livro fala em tentativa não plenamente concluída. Nada indica que o ministério tenha virado agência reguladora.",
          },
          {
            id: "q4",
            prompt: "Qual é a crítica central de Coelho e Salles (2015) ao diagnóstico da reforma?",
            options: [
              { id: "a", text: "A de que a reforma deveria ter privatizado todas as empresas estatais." },
              { id: "b", text: "A de que o Estado não deveria ter criado nenhuma agência reguladora." },
              { id: "c", text: "A de que o modelo burocrático, cuja falência a reforma apontava, nunca foi completamente implementado no Brasil." },
            ],
            correctOptionId: "c",
            explanation:
              "Para os autores, não se pode atribuir as deficiências da administração pública à falência de um modelo burocrático que nunca foi completamente implementado no país. Eles não defendem privatizar todas as estatais nem condenam as agências reguladoras: reconhecem, inclusive, a utilidade de algumas medidas gerenciais.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a burocracia baseada em concurso, carreira e mérito (p. 150); o Decreto-Lei nº 200/1967 e o primeiro esboço de administração gerencial retomado em 1995 (p. 153); a reforma não plenamente concluída, a crise econômica e a década perdida, a crise fiscal atribuída ao Estado de bem-estar e a crítica ao modelo burocrático (p. 171–172); o MARE, Bresser-Pereira e o gerencialismo (p. 172); o Plano Diretor e seus quatro setores, agências executivas, contratos de gestão, OSs e OSCIPs (p. 173); o argumento de Bresser-Pereira sobre o público e o estatal, privatizações, extinção do MARE, ajuste fiscal e o que avançou (p. 174); o arcabouço legal vigente, o Estado regulador e a crítica ao diagnóstico (p. 174–175); as lógicas contraditórias da administração, a crítica à visão do cidadão-cliente e a utilidade de medidas gerenciais (p. 176–177).",
        },
      ],
    },
  ],
};
