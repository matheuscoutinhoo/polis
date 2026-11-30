import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloEconomia: SeedModule = {
  slug: "economia-no-debate-publico",
  number: 4,
  title: "Economia no debate público",
  summary:
    "Inflação e metas, Selic e objetivos do Banco Central, tributos e progressividade, leis do orçamento e dívida pública: conceitos usados nas discussões políticas.",
  area: "FUNDAMENTOS",
  stage: "FOUNDATIONS",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "inflacao-juros-e-banco-central",
      number: 1,
      title: "Inflação e metas para a inflação",
      objective: "Explicar o que é inflação, como ela é medida e como funciona o regime de metas para a inflação no Brasil.",
      minutes: 6,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "A inflação afeta o preço das compras do mês e aparece com frequência nas discussões sobre economia e política. Nesta lição, você vê o que é inflação, como ela é medida, quais causas e consequências o Banco Central (BC) aponta e como funciona o regime de metas. A lição se apoia em páginas do BC, na Lei Complementar nº 179/2021 e no livro de Coelho (2014), e descreve as regras sem avaliar se a meta é adequada.",
        blocks: [
          { type: "heading", text: "O que é inflação" },
          {
            type: "definition",
            term: "Inflação",
            text: "Segundo o Banco Central, “Inflação é o aumento dos preços de bens e serviços.” Ela diminui o poder de compra da moeda, isto é, a quantidade de coisas que se consegue comprar com o mesmo dinheiro. A inflação é medida por índices de preços; no regime de metas para a inflação, o índice usado é o IPCA (Índice Nacional de Preços ao Consumidor Amplo).",
            sources: ["bcb-o-que-e-inflacao", "bcb-metas-para-a-inflacao"],
          },
          {
            type: "example",
            title: "Situação hipotética: a mesma cesta, um ano depois",
            text: "Os valores são inventados. Em Vale do Sabiá, cidade fictícia, uma família gasta R$ 400,00 com uma cesta de compras em janeiro. Em 12 meses, os preços desses itens sobem, em média, 5%. No janeiro seguinte, a mesma cesta custa R$ 420,00 (R$ 400,00 mais 5% de R$ 400,00). Se a família continuar com R$ 400,00 para essas compras, não consegue levar tudo: o mesmo dinheiro passou a comprar menos, que é o que o BC chama de diminuição do poder de compra. Com alta de 3% no ano, a cesta custaria R$ 412,00. Um índice como o IPCA faz um acompanhamento parecido, mas com uma cesta de muitos produtos e serviços. O exemplo mostra o efeito da alta de preços sobre o poder de compra; não explica por que os preços subiram nem indica qual inflação seria aceitável.",
            sources: ["bcb-o-que-e-inflacao"],
          },
          { type: "heading", text: "Causas e consequências" },
          {
            type: "paragraph",
            text: "O BC agrupa as causas da inflação em quatro tipos: pressões de demanda, ligadas à procura por bens e serviços; pressões de custos, ligadas ao custo de produzir; inércia inflacionária, quando a inflação passada se transmite aos preços atuais; e expectativas de inflação, isto é, o que pessoas e empresas esperam que aconteça com os preços. Segundo o BC, a inflação alta gera incerteza, distorce os preços relativos, de modo que fica difícil saber se algo está caro ou barato, afeta especialmente a população mais pobre e encarece a dívida pública, tema da última lição deste módulo. O BC considera que a deflação, a queda dos preços, também é indesejável.",
            sources: ["bcb-o-que-e-inflacao"],
          },
          {
            type: "paragraph",
            text: "Um episódio histórico mostra que a inflação pode vir acompanhada de outros problemas. Coelho (2014) relata que os choques do petróleo de 1973 e de 1979 multiplicaram o preço do combustível “sobre o qual se baseava toda a economia mundial, causando inflação em todo o mundo, criando desemprego”. Segundo o autor, o período foi denominado pelos economistas de estagflação, que ele define como “estagnação econômica acompanhada de inflação”. No livro, o episódio abre a discussão sobre o renascimento das ideias liberais, assunto do módulo Liberalismos.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "O regime de metas" },
          {
            type: "paragraph",
            text: "O Brasil adota o regime de metas para a inflação desde 1999. Segundo o BC, “a meta para a inflação e o índice de preços utilizado são definidos pelo Conselho Monetário Nacional (CMN) e cabe ao Banco Central (BC) adotar as medidas necessárias para alcançá-la”. A Lei Complementar nº 179/2021 define como objetivo fundamental do BC assegurar a estabilidade de preços; os instrumentos que o BC usa são tema da próxima lição.",
            sources: ["bcb-metas-para-a-inflacao", "lcp-179-2021"],
          },
          {
            type: "comparison",
            title: "Quem faz o quê no regime de metas",
            intro: "Três órgãos aparecem na descrição do regime feita pelo BC.",
            orderNote: "A ordem segue a descrição do regime na página do Banco Central; não indica hierarquia entre os órgãos.",
            items: [
              {
                label: "CMN",
                heading: "Conselho Monetário Nacional",
                text: "Papel: define a meta para a inflação. Também define: o índice de preços usado para medir a inflação no regime.",
                sources: ["bcb-metas-para-a-inflacao"],
              },
              {
                label: "BC",
                heading: "Banco Central do Brasil",
                text: "Papel: adota as medidas necessárias para alcançar a meta. Objetivo legal: assegurar a estabilidade de preços, segundo o art. 1º da Lei Complementar nº 179/2021.",
                sources: ["bcb-metas-para-a-inflacao", "lcp-179-2021"],
              },
              {
                label: "IBGE",
                heading: "Instituto Brasileiro de Geografia e Estatística",
                text: "Papel: calcula o IPCA, o índice usado no regime. Atenção: calcular o índice não é o mesmo que definir a meta.",
                sources: ["bcb-metas-para-a-inflacao"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "Desde janeiro de 2025, a meta é contínua: todo mês, a inflação acumulada em 12 meses é comparada com a meta. Segundo o BC, em consulta de novembro de 2026, a meta é de 3,00%, com intervalo de tolerância de 1,5 ponto percentual para mais ou para menos, ou seja, de 1,50% a 4,50%. A meta é considerada descumprida se a inflação ficar fora desse intervalo por seis meses consecutivos.",
            sources: ["bcb-metas-para-a-inflacao"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As páginas do BC usadas aqui foram consultadas em novembro de 2026, e o valor da meta pode mudar por decisão do CMN. A lição não apresenta séries históricas da inflação nem das metas e não trata do que acontece quando a meta é descumprida. O relato de Coelho (2014) sobre os anos 1970 não usa a classificação de causas do BC. Debates sobre o nível adequado da meta envolvem argumentos diferentes, que não são tratados aqui.",
          },
        ],
        relatedConcepts: [
          {
            term: "Poder de compra",
            explanation: "Na definição do Banco Central, é o que a inflação diminui: a quantidade de bens e serviços que se consegue comprar com a mesma quantia de dinheiro.",
          },
          { term: "IPCA", explanation: "Índice de preços calculado pelo IBGE e usado, segundo o Banco Central, como referência no regime de metas para a inflação." },
          { term: "Deflação", explanation: "Queda dos preços de bens e serviços; segundo o Banco Central, também é indesejável." },
          { term: "Estagflação", explanation: "Segundo Coelho (2014), estagnação econômica acompanhada de inflação, como no período dos choques do petróleo dos anos 1970." },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo o Banco Central, o que a inflação provoca no poder de compra da moeda?",
            options: [
              { id: "a", text: "Aumenta: com o mesmo dinheiro, compra-se mais." },
              { id: "b", text: "Diminui: com o mesmo dinheiro, compra-se menos." },
              { id: "c", text: "Não muda, porque a inflação afeta apenas produtos importados." },
            ],
            correctOptionId: "b",
            explanation:
              "O BC define inflação como o aumento dos preços de bens e serviços, o que implica diminuição do poder de compra da moeda; no exemplo da cesta, R$ 400,00 deixam de bastar para os mesmos itens. A alternativa a inverte o efeito descrito pelo BC. A alternativa c está errada porque a inflação não se restringe a importados: o IPCA acompanha os preços de uma cesta com muitos produtos e serviços.",
          },
          {
            id: "q2",
            prompt: "No regime de metas descrito pelo Banco Central, qual é o papel do IBGE?",
            options: [
              { id: "a", text: "Definir a meta para a inflação." },
              { id: "b", text: "Adotar as medidas necessárias para alcançar a meta." },
              { id: "c", text: "Calcular o IPCA, o índice de preços usado no regime." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo o BC, o IBGE calcula o IPCA, índice usado no regime de metas. A alternativa a está errada porque a meta e o índice são definidos pelo Conselho Monetário Nacional (CMN). A alternativa b também está errada: adotar as medidas necessárias para alcançar a meta cabe ao próprio Banco Central.",
          },
          {
            id: "q3",
            prompt: "Pela regra em vigor desde janeiro de 2025, quando a meta para a inflação é considerada descumprida, segundo o Banco Central?",
            options: [
              { id: "a", text: "Quando a inflação acumulada em 12 meses fica fora do intervalo de tolerância por seis meses consecutivos." },
              { id: "b", text: "Quando a inflação de um único mês fica acima de 3,00%." },
              { id: "c", text: "Quando a taxa Selic fica acima de 4,50%." },
            ],
            correctOptionId: "a",
            explanation:
              "Desde janeiro de 2025, a meta é contínua: todo mês, a inflação acumulada em 12 meses é comparada com a meta, e ela só é considerada descumprida se ficar fora do intervalo de tolerância por seis meses seguidos. A alternativa b ignora essas duas regras, a dos 12 meses e a dos seis meses consecutivos. A alternativa c confunde os conceitos: a meta se refere à inflação medida pelo IPCA, e não à taxa Selic.",
          },
          {
            id: "q4",
            prompt: "O Banco Central agrupa as causas da inflação em quatro tipos. Qual alternativa descreve a inércia inflacionária?",
            options: [
              { id: "a", text: "Pressões ligadas à procura por bens e serviços." },
              { id: "b", text: "A transmissão da inflação passada aos preços atuais." },
              { id: "c", text: "O que pessoas e empresas esperam que aconteça com os preços." },
            ],
            correctOptionId: "b",
            explanation:
              "Na classificação do BC, a inércia inflacionária é a transmissão da inflação passada aos preços atuais. A alternativa a descreve as pressões de demanda, e a alternativa c, as expectativas de inflação: são outras duas das quatro causas, ao lado das pressões de custos.",
          },
        ],
      },
      sources: [
        {
          key: "bcb-o-que-e-inflacao",
          supports:
            "Sustenta a citação que define inflação (introdução), a diminuição do poder de compra, a medição por índices de preços, as quatro causas agrupadas pelo BC, as consequências da inflação alta (incerteza, distorção dos preços relativos, efeito sobre os mais pobres e encarecimento da dívida pública) e a avaliação de que a deflação também é indesejável.",
        },
        {
          key: "bcb-metas-para-a-inflacao",
          supports:
            "Sustenta o regime de metas desde 1999, a citação sobre os papéis do CMN e do BC (texto principal), o IPCA calculado pelo IBGE como índice do regime, a meta contínua desde janeiro de 2025, os valores da meta e do intervalo de tolerância (consulta de novembro de 2026) e a regra dos seis meses consecutivos.",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, na p. 97, o relato de que os choques do petróleo de 1973 e 1979 causaram inflação em todo o mundo e desemprego (citação literal), o nome estagflação dado ao período pelos economistas, a definição de estagflação na nota do autor e a ligação do episódio com o renascimento do liberalismo.",
        },
        { key: "lcp-179-2021", supports: "Sustenta, no art. 1º, que assegurar a estabilidade de preços é o objetivo fundamental do Banco Central." },
      ],
    },
    {
      slug: "selic-copom-e-objetivos-do-banco-central",
      number: 2,
      title: "Selic, Copom e objetivos do Banco Central",
      objective: "Identificar o que é a taxa Selic, quem decide sobre ela e quais objetivos a Constituição e a lei atribuem ao Banco Central.",
      minutes: 6,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "A taxa básica de juros é tema frequente nas discussões sobre economia. Nesta lição, você vê o que é a taxa Selic, como o Comitê de Política Monetária (Copom) decide sobre ela e o que a Constituição e a Lei Complementar nº 179/2021 dizem sobre o Banco Central (BC). A lição usa páginas do BC, a página do Tesouro Nacional sobre a dívida pública e textos legais, e descreve as regras sem avaliar as decisões.",
        blocks: [
          { type: "heading", text: "Juros e taxa Selic" },
          {
            type: "paragraph",
            text: "Nesta lição, chamamos de juros o valor pago pelo uso de dinheiro emprestado. Segundo o BC, “A taxa Selic é a taxa básica de juros da economia, que influencia outras taxas de juros do país, como taxas de empréstimos, financiamentos e aplicações financeiras.” Tecnicamente, é a taxa média das operações de um dia útil com títulos públicos federais. Esses títulos, segundo o Tesouro Nacional, são instrumentos financeiros de renda fixa emitidos pelo Governo Federal; ao emiti-los, o governo contrai a chamada dívida mobiliária. O nome Selic vem da sigla do Sistema Especial de Liquidação e de Custódia.",
            sources: ["bcb-taxa-selic", "tesouro-divida-publica-federal"],
          },
          {
            type: "definition",
            term: "Política monetária",
            text: "Nesta lição, chamamos de política monetária as decisões do BC sobre a oferta de moeda e a taxa de juros, os dois objetivos que a Constituição associa à compra e venda de títulos do Tesouro pelo BC (art. 164, § 2º). Segundo o BC, definir a Selic é o principal instrumento de política monetária que ele usa para controlar a inflação, tema da lição anterior.",
            sources: ["cf88-art164", "bcb-taxa-selic"],
          },
          { type: "heading", text: "Quem decide: o Copom" },
          {
            type: "quote",
            text: "O Comitê de Política Monetária (Copom) é o órgão do Banco Central, formado pelo seu Presidente e diretores, que define, a cada 45 dias, a taxa básica de juros da economia – a Selic.",
            sourceKey: "bcb-copom",
            locator: "Texto principal",
          },
          {
            type: "paragraph",
            text: "Os votos dos membros do comitê são divulgados, e a ata, o registro escrito da reunião, é publicada em até quatro dias úteis. Depois da decisão, o BC compra e vende títulos públicos federais para manter a taxa próxima do valor definido. A Constituição prevê esse tipo de operação: o BC “poderá comprar e vender títulos de emissão do Tesouro Nacional, com o objetivo de regular a oferta de moeda ou a taxa de juros” (art. 164, § 2º).",
            sources: ["bcb-copom", "bcb-taxa-selic", "cf88-art164"],
          },
          {
            type: "example",
            title: "Situação hipotética: o financiamento em Porto Lindo",
            text: "Em Porto Lindo, cidade fictícia, Lia pensa em financiar uma geladeira e lê que o Copom mudou a meta da Selic. Com os conceitos da lição, ela separa três perguntas. Quem decidiu? O Copom, formado pelo presidente e pelos diretores do BC. Com que objetivo legal? Assegurar a estabilidade de preços, objetivo fundamental do BC segundo a Lei Complementar nº 179/2021. Por que a notícia interessa a ela? Segundo o BC, a Selic influencia outras taxas, como as de financiamentos. O exemplo mostra como os conceitos organizam a notícia; não indica quanto a taxa do financiamento vai mudar nem se a decisão do comitê foi acertada.",
            sources: ["bcb-copom", "lcp-179-2021", "bcb-taxa-selic"],
          },
          { type: "heading", text: "Objetivos do Banco Central" },
          {
            type: "quote",
            text: "Art. 1º O Banco Central do Brasil tem por objetivo fundamental assegurar a estabilidade de preços.",
            sourceKey: "lcp-179-2021",
            locator: "art. 1º",
          },
          {
            type: "paragraph",
            text: "Esse é o primeiro artigo da Lei Complementar nº 179/2021, que trata da autonomia do Banco Central. Sem prejuízo desse objetivo, a lei também atribui ao BC zelar pela estabilidade e pela eficiência do sistema financeiro, suavizar as flutuações do nível de atividade econômica, isto é, reduzir os altos e baixos da economia, e fomentar o pleno emprego. Na descrição do próprio BC, o objetivo fundamental é “assegurar a estabilidade de preços, além de, acessoriamente, zelar pela estabilidade e pela eficiência do sistema financeiro”. A escolha dos dirigentes passa pelo Legislativo: compete ao Senado aprovar previamente, por voto secreto e após arguição pública, a escolha do presidente e dos diretores do Banco Central (CF, art. 52, III, d).",
            sources: ["lcp-179-2021", "bcb-autonomia", "cf88-art52"],
          },
          {
            type: "comparison",
            title: "Banco Central e Tesouro Nacional",
            intro: "Os dois órgãos lidam com títulos públicos, mas a Constituição e as fontes lhes atribuem papéis diferentes.",
            orderNote: "A ordem segue a do art. 164 da Constituição, que trata primeiro da emissão de moeda; não indica hierarquia entre os órgãos.",
            items: [
              {
                label: "BC",
                heading: "Banco Central do Brasil",
                text: "Moeda: exerce com exclusividade a competência da União para emitir moeda (CF, art. 164). Juros: por meio do Copom, define a meta da Selic. Títulos: pode comprar e vender títulos do Tesouro para regular a oferta de moeda ou a taxa de juros (art. 164, § 2º).",
                sources: ["cf88-art164", "bcb-copom"],
              },
              {
                label: "Tesouro",
                heading: "Tesouro Nacional",
                text: "Dívida: contrai a Dívida Pública Federal para financiar o déficit orçamentário do Governo Federal. Títulos: os títulos federais são emitidos por oferta pública (leilão) ou diretamente ao detentor. Limite: é vedado ao BC conceder empréstimos ao Tesouro, direta ou indiretamente (art. 164, § 1º).",
                sources: ["tesouro-divida-publica-federal", "cf88-art164"],
              },
            ],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Da Lei Complementar nº 179/2021, que trata da autonomia do BC, o acervo traz apenas o art. 1º; os demais dispositivos não são detalhados aqui. As páginas do BC foram consultadas em novembro de 2026. A lição não traz o valor atual da Selic nem explica como as decisões do Copom chegam aos preços. Os debates sobre o nível dos juros e sobre a autonomia do BC envolvem argumentos diferentes, que não são tratados aqui.",
          },
        ],
        relatedConcepts: [
          { term: "Copom", explanation: "Comitê do Banco Central, formado por seu presidente e seus diretores, que define a meta da taxa Selic a cada 45 dias, segundo o BC." },
          { term: "Ata do Copom", explanation: "Registro escrito da reunião do comitê; segundo o Banco Central, é publicada em até quatro dias úteis." },
          {
            term: "Título público",
            explanation: "Segundo o Tesouro Nacional, instrumento financeiro de renda fixa emitido pelo Governo Federal; a Constituição permite que o Banco Central compre e venda títulos do Tesouro (art. 164, § 2º).",
          },
          {
            term: "Pleno emprego",
            explanation: "Um dos objetivos que a Lei Complementar nº 179/2021 atribui ao Banco Central, sem prejuízo do objetivo fundamental de assegurar a estabilidade de preços.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo o Banco Central, o que é a taxa Selic?",
            options: [
              { id: "a", text: "A meta para a inflação definida pelo Conselho Monetário Nacional." },
              { id: "b", text: "A taxa básica de juros da economia, que influencia outras taxas, como as de empréstimos e financiamentos." },
              { id: "c", text: "O índice de preços calculado pelo IBGE." },
            ],
            correctOptionId: "b",
            explanation:
              "O BC define a Selic como a taxa básica de juros da economia, que influencia outras taxas, como as de empréstimos, financiamentos e aplicações financeiras. A alternativa a descreve a meta para a inflação, que o CMN define, vista na lição anterior. A alternativa c descreve o IPCA, o índice de preços calculado pelo IBGE.",
          },
          {
            id: "q2",
            prompt: "Quem define a meta da taxa Selic e com que frequência, segundo o Banco Central?",
            options: [
              { id: "a", text: "O Copom, formado pelo presidente e pelos diretores do BC, a cada 45 dias." },
              { id: "b", text: "O Senado, uma vez por ano, ao aprovar o orçamento." },
              { id: "c", text: "O Conselho Monetário Nacional, todo mês, ao comparar a inflação com a meta." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo o BC, o Copom, formado pelo presidente e pelos diretores do Banco Central, define a Selic a cada 45 dias. A alternativa b está errada: pela Constituição, o Senado aprova previamente a escolha dos dirigentes do BC, mas não define a Selic. A alternativa c confunde papéis: o CMN define a meta para a inflação, não a taxa de juros.",
          },
          {
            id: "q3",
            prompt: "O que a Constituição (art. 164) diz sobre a relação entre o Banco Central e o Tesouro Nacional?",
            options: [
              { id: "a", text: "O BC pode emprestar ao Tesouro sempre que houver déficit." },
              { id: "b", text: "O Tesouro define a taxa Selic e o BC emite os títulos da dívida." },
              { id: "c", text: "É vedado ao BC emprestar ao Tesouro, mas ele pode comprar e vender títulos do Tesouro para regular a oferta de moeda ou os juros." },
            ],
            correctOptionId: "c",
            explanation:
              "O § 1º do art. 164 veda ao Banco Central conceder empréstimos ao Tesouro, direta ou indiretamente, e o § 2º permite que ele compre e venda títulos do Tesouro para regular a oferta de moeda ou a taxa de juros. Por isso a alternativa a está errada. A alternativa b inverte os papéis: a Selic é definida pelo Copom, do BC, e os títulos são de emissão do Tesouro Nacional.",
          },
          {
            id: "q4",
            prompt: "Segundo a Lei Complementar nº 179/2021, qual é o objetivo fundamental do Banco Central?",
            options: [
              { id: "a", text: "Fomentar o pleno emprego." },
              { id: "b", text: "Assegurar a estabilidade de preços." },
              { id: "c", text: "Financiar o déficit do Governo Federal." },
            ],
            correctOptionId: "b",
            explanation:
              "O art. 1º da lei diz que o objetivo fundamental do BC é assegurar a estabilidade de preços. Fomentar o pleno emprego também é um objetivo legal do BC, mas vem sem prejuízo do objetivo fundamental, por isso a alternativa a está errada. A alternativa c também está errada: segundo o Tesouro, a dívida que financia o déficit é contraída pelo próprio Tesouro, e a Constituição veda ao BC emprestar a ele.",
          },
        ],
      },
      sources: [
        {
          key: "bcb-taxa-selic",
          supports:
            "Sustenta a citação que define a Selic como taxa básica de juros que influencia outras taxas (texto principal), a definição técnica como taxa média das operações de um dia útil com títulos públicos federais, a origem do nome e o papel da Selic como principal instrumento de política monetária para controlar a inflação.",
        },
        {
          key: "tesouro-divida-publica-federal",
          supports:
            "Sustenta a descrição dos títulos públicos federais como instrumentos de renda fixa emitidos pelo Governo Federal por leilão ou diretamente ao detentor, a dívida mobiliária como a que decorre da emissão de títulos e a definição da Dívida Pública Federal como dívida contraída pelo Tesouro para financiar o déficit orçamentário.",
        },
        {
          key: "cf88-art164",
          supports:
            "Sustenta a emissão de moeda exclusivamente pelo Banco Central (art. 164, caput), a vedação de empréstimos do BC ao Tesouro (§ 1º) e a citação sobre a compra e venda de títulos do Tesouro para regular a oferta de moeda ou a taxa de juros (§ 2º).",
        },
        {
          key: "bcb-copom",
          supports:
            "Sustenta a citação sobre a composição do Copom e a periodicidade de 45 dias (texto principal), a divulgação dos votos, a publicação da ata em até quatro dias úteis e a compra e venda de títulos públicos para manter a taxa definida.",
        },
        {
          key: "lcp-179-2021",
          supports:
            "Sustenta a citação do art. 1º (objetivo fundamental de assegurar a estabilidade de preços) e os objetivos do parágrafo único: estabilidade e eficiência do sistema financeiro, suavização das flutuações do nível de atividade econômica e fomento ao pleno emprego.",
        },
        {
          key: "bcb-autonomia",
          supports: "Sustenta a citação em que o próprio BC descreve a estabilidade de preços como objetivo fundamental e a estabilidade e a eficiência do sistema financeiro como objetivos acessórios (seção Objetivos).",
        },
        {
          key: "cf88-art52",
          supports: "Sustenta que compete privativamente ao Senado aprovar previamente, por voto secreto e após arguição pública, a escolha do presidente e dos diretores do Banco Central (art. 52, III, d).",
        },
      ],
    },
    {
      slug: "orcamento-tributos-e-divida",
      number: 3,
      title: "Tributos: de onde vem o dinheiro público",
      objective: "Identificar o que é tributo, quais são suas espécies e como parte da arrecadação da União chega a estados e municípios.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Escolas, hospitais e iluminação pública são mantidos com dinheiro público. Nesta lição, você vê de onde vem esse dinheiro, o que é tributo, quais são suas espécies e como parte da arrecadação da União chega a estados e municípios. A lição usa a Constituição, materiais da Receita Federal e do Portal da Transparência e os livros de Coelho (2014) e de Coelho e Salles (2015), e descreve as regras sem avaliar se os tributos são altos ou baixos.",
        blocks: [
          { type: "heading", text: "Receita pública e tributos" },
          {
            type: "definition",
            term: "Receita pública",
            text: "Segundo o Portal da Transparência, é o dinheiro de que o governo dispõe para manter sua estrutura e oferecer bens e serviços à sociedade, como hospitais, escolas, iluminação e saneamento. Ela vem de tributos, de aluguéis e venda de bens, de serviços, da venda de títulos do Tesouro e de indenizações. A receita prevista é uma estimativa: se a arrecadação cair, os gastos planejados precisam ser reduzidos.",
            sources: ["portal-transparencia-orcamento-da-receita"],
          },
          {
            type: "definition",
            term: "Tributo",
            text: "A Receita Federal descreve o tributo como “uma porção de dinheiro que a sociedade decidiu, por lei aprovada por seus representantes (deputados, senadores), reservar de cada cidadão e de cada empresa”, para atender a necessidades coletivas. A palavra vem do latim tributum, que o mesmo material associa à ideia de dividir entre as tribos ou, no contexto atual, repartir entre a sociedade.",
            sources: ["receita-federal-tributo-taxa-impostos"],
          },
          {
            type: "paragraph",
            text: "Duas ideias acompanham essa definição. A primeira é a lei: a Constituição proíbe União, estados, Distrito Federal e municípios de “exigir ou aumentar tributo sem lei que o estabeleça” (art. 150, I). A segunda é a obrigatoriedade: segundo Coelho (2014), cabe ao governo recolher os impostos que sustentam todos os poderes do Estado, um recolhimento “sempre compulsório e respaldado pelo uso da força se necessário for”. No material da Receita, o povo elege os legisladores que criam e mudam as leis dos tributos, a administração cobra, e prefeitos, governadores e o Presidente da República aplicam os recursos.",
            sources: ["cf88-art150", "pnap-estado-governo-mercado", "receita-federal-tributo-taxa-impostos"],
          },
          { type: "heading", text: "As espécies de tributo" },
          {
            type: "paragraph",
            text: "A Constituição permite que União, estados, Distrito Federal e municípios instituam impostos, taxas e contribuição de melhoria (art. 145). Outras espécies aparecem em artigos próprios: a União pode instituir, por lei complementar, empréstimos compulsórios para despesas extraordinárias decorrentes de calamidade pública, de guerra externa ou de sua iminência, ou para investimento público urgente e de relevante interesse nacional (art. 148); e compete exclusivamente à União instituir contribuições sociais, de intervenção no domínio econômico e de interesse das categorias profissionais ou econômicas (art. 149). O material da Receita reúne cinco espécies: impostos, taxas, contribuições especiais, contribuições de melhoria e empréstimos compulsórios.",
            sources: ["cf88-art145", "cf88-art148", "cf88-art149", "receita-federal-tributo-taxa-impostos"],
          },
          {
            type: "comparison",
            title: "Imposto, taxa e contribuição de melhoria",
            intro: "As três espécies do art. 145, na Constituição e no material da Receita.",
            orderNote: "A ordem segue a dos incisos do art. 145 da Constituição; não indica importância.",
            items: [
              {
                label: "Imposto",
                heading: "Imposto",
                text: "Na Constituição: primeira espécie listada no art. 145. Na Receita: “É um percentual ou um valor específico”. Exemplo: o Imposto de Renda, descrito como um percentual da renda destinado a “qualquer necessidade coletiva”.",
                sources: ["cf88-art145", "receita-federal-tributo-taxa-impostos"],
              },
              {
                label: "Taxa",
                heading: "Taxa",
                text: "Na Constituição: cobrada em razão do poder de polícia ou pela utilização de serviços públicos específicos e divisíveis (art. 145, II). Poder de polícia: segundo Coelho (2014), vai da fiscalização do cumprimento das normas à punição dos infratores. Na Receita: “É um $ fixo, para pagar um serviço público específico”, como a taxa de lixo e a de passaporte.",
                sources: ["cf88-art145", "pnap-estado-governo-mercado", "receita-federal-tributo-taxa-impostos"],
              },
              {
                label: "Melhoria",
                heading: "Contribuição de melhoria",
                text: "Na Constituição: decorre de obras públicas (art. 145, III). Na Receita: “É um $ para pagar obra pública que leva a valorizar imóveis privados”. Exemplos: alargamento de avenida e melhoria em parques e praças públicas.",
                sources: ["cf88-art145", "receita-federal-tributo-taxa-impostos"],
              },
            ],
          },
          { type: "heading", text: "Sobre o que incidem e para onde vão" },
          {
            type: "paragraph",
            text: "Segundo o material da Receita, os tributos incidem sobre pessoas e empresas, em compras, serviços, renda, imóveis, trabalho e movimentação financeira. A Constituição define quem pode instituir cada imposto: compete à União, por exemplo, instituir impostos sobre a renda e sobre produtos industrializados (art. 153, III e IV). Ela também reparte a arrecadação: a União entrega 50% do que arrecada com esses dois impostos e com o imposto previsto no art. 153, VIII, em parcelas; as maiores são 21,5% para o Fundo de Participação dos Estados e do Distrito Federal e 22,5% para o Fundo de Participação dos Municípios (art. 159, I).",
            sources: ["receita-federal-tributo-taxa-impostos", "cf88-art153", "cf88-art159"],
          },
          {
            type: "paragraph",
            text: "Essa repartição tem história. Segundo Coelho e Salles (2015), os fundos de participação já existiam havia muito tempo, mas, com o movimento de descentralização da década de 1980, “os recursos destinados aos municípios foram muito ampliados”. Para os autores, os municípios foram os mais beneficiados do ponto de vista tributário, mas também ganharam mais atribuições, o que penalizou os de menor capacidade administrativa.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Nem todos pagam todos os tributos. O material da Receita distingue dois casos. Há isenção quando a lei estabelece que, “para beneficiar alguma área da economia e da sociedade”, o valor do tributo será zero. Há imunidade quando a própria Constituição diz que nenhuma lei pode ser criada para fazer determinado setor pagar tributos; o material cita como exemplo igrejas e partidos políticos.",
            sources: ["receita-federal-tributo-taxa-impostos"],
          },
          {
            type: "example",
            title: "Situação hipotética: três pagamentos em Campo Sereno",
            text: "Em Campo Sereno, cidade fictícia, Rosa nota três pagamentos no mesmo mês: o Imposto de Renda sobre sua renda, a taxa de coleta de lixo e uma contribuição de melhoria cobrada depois que a prefeitura alargou a avenida da sua rua. Com os conceitos da lição, ela classifica cada um. O Imposto de Renda é um imposto, que o material da Receita associa a qualquer necessidade coletiva; a taxa paga um serviço público específico, a coleta; e a contribuição de melhoria decorre de uma obra pública que pode valorizar o imóvel. O exemplo mostra como as espécies se distinguem; não indica se os valores cobrados são adequados nem descreve as leis de um município real.",
            sources: ["receita-federal-tributo-taxa-impostos", "cf88-art145"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As fontes descrevem os tributos de forma geral: a lição não detalha a legislação de cada tributo, as alíquotas dos impostos estaduais e municipais nem valores de arrecadação, e a repartição prevista no art. 159 tem outras parcelas que não são tratadas aqui. Capacidade contributiva, progressividade e as mudanças no Imposto de Renda feitas pela Lei 15.270/2025 são tema da próxima lição.",
          },
        ],
        relatedConcepts: [
          {
            term: "Contribuinte",
            explanation: "Pessoa ou empresa que paga um tributo; a Constituição fala em garantias asseguradas ao contribuinte ao listar limites ao poder de tributar (art. 150).",
          },
          {
            term: "Poder de polícia",
            explanation: "Segundo Coelho (2014), atuação do governo que vai da fiscalização do cumprimento das normas à punição dos infratores; é uma das bases para cobrar taxas (CF, art. 145, II).",
          },
          {
            term: "Fundos de participação",
            explanation: "Fundos de estados e Distrito Federal e de municípios que recebem parte da arrecadação dos impostos federais sobre a renda e sobre produtos industrializados (CF, art. 159, I).",
          },
          {
            term: "Imunidade",
            explanation: "Segundo o material da Receita, situação em que a própria Constituição impede que uma lei faça certo setor pagar tributos, como igrejas e partidos políticos.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo a Constituição (art. 145), qual tributo decorre de obras públicas?",
            options: [
              { id: "a", text: "A taxa." },
              { id: "b", text: "A contribuição de melhoria." },
              { id: "c", text: "O empréstimo compulsório." },
            ],
            correctOptionId: "b",
            explanation:
              "O art. 145, III, prevê a contribuição de melhoria, decorrente de obras públicas; no material da Receita, ela paga obra pública que valoriza imóveis privados. A alternativa a está errada porque a taxa se liga ao poder de polícia ou a serviços públicos específicos e divisíveis, como a coleta de lixo. A alternativa c também está errada: o empréstimo compulsório, previsto no art. 148, serve a despesas extraordinárias de calamidade pública ou guerra externa e a investimento público urgente.",
          },
          {
            id: "q2",
            prompt: "O que a Constituição exige para que um tributo seja exigido ou aumentado?",
            options: [
              { id: "a", text: "Uma lei que o estabeleça." },
              { id: "b", text: "Uma decisão do Copom." },
              { id: "c", text: "Apenas um ato da Receita Federal, sem necessidade de lei." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 150, I, veda à União, aos estados, ao Distrito Federal e aos municípios exigir ou aumentar tributo sem lei que o estabeleça; a Receita também descreve o tributo como decidido por lei aprovada pelos representantes. A alternativa b está errada porque o Copom define a meta da Selic, não tributos. A alternativa c contraria o próprio art. 150, I: no material da Receita, a administração cobra os tributos, mas quem cria e muda as leis tributárias são os legisladores.",
          },
          {
            id: "q3",
            prompt: "Segundo o material da Receita Federal, qual é a diferença entre isenção e imunidade?",
            options: [
              { id: "a", text: "Na isenção, a Constituição proíbe a cobrança; na imunidade, uma lei comum fixa o tributo em zero." },
              { id: "b", text: "Não há diferença: as duas palavras indicam a mesma situação." },
              { id: "c", text: "Na isenção, uma lei decide que o tributo será zero para beneficiar alguma área; na imunidade, a própria Constituição impede que uma lei faça certo setor pagar." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo o material da Receita, a isenção vem de uma lei que zera o tributo para beneficiar alguma área da economia e da sociedade, e a imunidade vem da Constituição, que impede a cobrança de determinados setores, como igrejas e partidos políticos. A alternativa a inverte a origem das duas situações. A alternativa b está errada porque o material trata isenção e imunidade como casos diferentes.",
          },
          {
            id: "q4",
            prompt: "Segundo a Constituição (art. 159, I), o que a União faz com parte da arrecadação do imposto sobre a renda?",
            options: [
              { id: "a", text: "Entrega parcelas a fundos de participação, como o dos estados e do Distrito Federal e o dos municípios." },
              { id: "b", text: "Fica com toda a arrecadação, porque o imposto é instituído pela União." },
              { id: "c", text: "Entrega toda a arrecadação aos estados, que a repassam aos municípios." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 159, I, manda a União entregar 50% da arrecadação dos impostos sobre a renda e sobre produtos industrializados e do imposto do art. 153, VIII, com parcelas de 21,5% ao Fundo de Participação dos Estados e do Distrito Federal e de 22,5% ao Fundo de Participação dos Municípios, entre outras. A alternativa b ignora essa repartição: o imposto é instituído pela União (art. 153, III), mas parte do que ela arrecada é entregue a outros entes. A alternativa c exagera: a entrega é de uma parte, e não de toda a arrecadação, e uma das parcelas vai diretamente ao fundo dos municípios.",
          },
        ],
      },
      sources: [
        {
          key: "portal-transparencia-orcamento-da-receita",
          supports:
            "Sustenta a definição de receita pública, suas origens (tributos, aluguéis e venda de bens, serviços, venda de títulos do Tesouro e indenizações) e o caráter de estimativa da receita prevista, com a redução de gastos se a arrecadação cair.",
        },
        {
          key: "receita-federal-tributo-taxa-impostos",
          supports:
            "Sustenta a citação que define tributo (slide 4), a origem da palavra (slide 3), as cinco espécies (slide 4), as descrições citadas de imposto, taxa e contribuição de melhoria e seus exemplos (slides 5 e 6), a incidência sobre pessoas e empresas (slide 7), a divisão de papéis entre povo, legisladores, administração e governantes (slide 8) e a diferença entre isenção e imunidade, com a citação sobre a isenção (slide 14).",
        },
        { key: "cf88-art150", supports: "Sustenta a citação do art. 150, I: é vedado à União, aos estados, ao Distrito Federal e aos municípios exigir ou aumentar tributo sem lei que o estabeleça; e a menção às garantias asseguradas ao contribuinte (caput)." },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, na p. 17, a citação sobre o recolhimento dos impostos que sustentam os poderes do Estado, sempre compulsório e respaldado pelo uso da força, e a descrição do poder de polícia, que vai da fiscalização do cumprimento das normas à punição dos infratores.",
        },
        {
          key: "cf88-art145",
          supports:
            "Sustenta os tributos que União, estados, Distrito Federal e municípios podem instituir (art. 145, caput e I a III), com a taxa ligada ao poder de polícia ou à utilização de serviços públicos específicos e divisíveis e a contribuição de melhoria decorrente de obras públicas.",
        },
        {
          key: "cf88-art148",
          supports:
            "Sustenta que a União pode instituir, por lei complementar, empréstimos compulsórios para despesas extraordinárias de calamidade pública, guerra externa ou sua iminência e para investimento público urgente e de relevante interesse nacional (art. 148, I e II).",
        },
        {
          key: "cf88-art149",
          supports: "Sustenta que compete exclusivamente à União instituir contribuições sociais, de intervenção no domínio econômico e de interesse das categorias profissionais ou econômicas (art. 149, caput).",
        },
        { key: "cf88-art153", supports: "Sustenta que compete à União instituir impostos sobre a renda e sobre produtos industrializados (art. 153, III e IV)." },
        {
          key: "cf88-art159",
          supports:
            "Sustenta a entrega, pela União, de 50% da arrecadação dos impostos sobre a renda e sobre produtos industrializados e do imposto do art. 153, VIII, com parcelas de 21,5% ao Fundo de Participação dos Estados e do Distrito Federal e de 22,5% ao Fundo de Participação dos Municípios (art. 159, I, a e b).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta, na p. 159, que os fundos de participação já existiam e que a descentralização da década de 1980 ampliou muito os recursos destinados aos municípios (citação literal), além da avaliação dos autores de que os municípios foram os mais beneficiados do ponto de vista tributário, mas ganharam atribuições que penalizaram os de menor capacidade administrativa.",
        },
      ],
    },
    {
      slug: "capacidade-contributiva-e-progressividade",
      number: 4,
      title: "Capacidade contributiva e progressividade",
      objective: "Relacionar capacidade contributiva e progressividade às regras do Imposto de Renda e ao debate sobre a Lei 15.270/2025.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Como distribuir o peso dos impostos entre as pessoas é uma pergunta frequente no debate público. Nesta lição, você vê o que a Constituição diz sobre a capacidade econômica do contribuinte e sobre progressividade, e como essas ideias aparecem no caso real da Lei 15.270/2025, que mudou o Imposto de Renda. A lição usa a Constituição, orientações da Receita Federal e notícias das agências da Câmara e do Senado e do STF, e apresenta os argumentos do debate sem tomar partido.",
        blocks: [
          { type: "heading", text: "O que diz a Constituição" },
          {
            type: "paragraph",
            text: "A Constituição orienta como distribuir o peso dos impostos. Pelo art. 145, § 1º, “Sempre que possível, os impostos terão caráter pessoal e serão graduados segundo a capacidade econômica do contribuinte”, isto é, de quem paga o tributo. Para o Imposto de Renda, o art. 153, § 2º, I, diz que ele “será informado pelos critérios da generalidade, da universalidade e da progressividade, na forma da lei”. E o § 4º do art. 145 determina: “As alterações na legislação tributária buscarão atenuar efeitos regressivos.”",
            sources: ["cf88-art145", "cf88-art153"],
          },
          {
            type: "definition",
            term: "Progressividade",
            text: "Nesta lição, chamamos de progressivo o imposto cuja alíquota, o percentual cobrado, cresce à medida que cresce a base de cálculo, como a renda; e de regressivo o efeito oposto, quando o tributo pesa proporcionalmente mais para quem tem menos. A tabela mensal do Imposto de Renda é um exemplo: segundo a Receita Federal, para rendas acima de R$ 7.350 por mês, vale a cobrança “de acordo com a tabela progressiva vigente (7,5%, 15%, 22,5%, 27,5%)”. Notícias sobre o tema também usam a expressão alíquota efetiva, que a Agência Câmara define como a alíquota “encontrada após deduções e isenções”.",
            sources: ["receita-orientacao-ir", "agcamara-ir-aprovacao"],
          },
          { type: "heading", text: "Caso real: a Lei 15.270/2025" },
          {
            type: "example",
            title: "Caso real: a Lei 15.270/2025 e o Imposto de Renda",
            text: "Em 26 de novembro de 2025, foi sancionada sem vetos a Lei 15.270/2025, originada de um projeto do Poder Executivo (PL 1087/2025) que a Câmara aprovou com 493 votos favoráveis entre 493 registrados. Desde janeiro de 2026, quem tem renda mensal de até R$ 5.000,00 deixou de pagar Imposto de Renda da Pessoa Física (IRPF). Tecnicamente, a lei criou um redutor que, segundo a Agência Senado, “na prática, isenta do imposto os rendimentos mensais de até R$ 5 mil”. Num exemplo da Receita, com o desconto simplificado, quem ganha R$ 4.500,00 por mês teria R$ 200,39 de imposto pela tabela progressiva, e a redução, que pode chegar a R$ 312,89, zera esse valor. Entre R$ 5.000,01 e R$ 7.350,00, a redução é parcial: “Quanto menor a renda dentro dessa faixa, maior a redução do imposto”. Para compensar a perda de arrecadação, segundo a Agência Senado, a lei aumenta a tributação das altas rendas: quem recebe mais de R$ 600 mil por ano fica sujeito a uma alíquota mínima que parte de 0% e chega a 10% acima de R$ 1,2 milhão, incluindo dividendos; no exemplo da agência, “quem ganha R$ 900 mil anuais pagará 5% (R$ 45 mil)”. O mínimo só é exigido se o imposto já pago ficar abaixo dele. Estados, Distrito Federal e municípios, que recebem parte do Imposto de Renda pelos fundos de participação, serão compensados das reduções, segundo a agência. O caso mostra como capacidade contributiva e progressividade aparecem numa lei concreta; não avalia se as mudanças são justas ou eficazes.",
            sources: ["planalto-lei15270", "congresso-pl1087", "receita-orientacao-ir", "agsenado-ir-aprovacao", "agsenado-ir-regras", "cf88-art159"],
          },
          { type: "heading", text: "Defesa e críticas" },
          {
            type: "comparison",
            title: "Argumentos sobre a Lei 15.270/2025",
            intro: "Na tramitação, parlamentares apresentaram argumentos diferentes. Os trechos são declarações registradas pelas agências da Câmara e do Senado e por notícia do STF; não são conclusões da Polis.",
            orderNote: "A ordem segue a da notícia da Agência Câmara, que apresenta primeiro a defesa do texto e depois as críticas; não indica preferência.",
            items: [
              {
                label: "Defesa",
                heading: "Argumentos de quem defendeu o texto",
                text: "Relator no Senado: Renan Calheiros (MDB-AL) resumiu a proposta como “Quem tem menos, paga menos; quem tem mais, paga mais”. Relator na Câmara: Arthur Lira (PP-AL) disse que ela não resolveria de forma definitiva a regressividade da tributação da renda, mas seria “um primeiro passo para corrigir uma distorção tributária e social das pessoas que menos recebem”.",
                sources: ["agsenado-ir-aprovacao", "agcamara-ir-aprovacao"],
              },
              {
                label: "Críticas",
                heading: "Argumentos de quem criticou o texto",
                text: "Líder do PL na Câmara: Sóstenes Cavalcante (RJ) chamou a proposta de “troco”, muito abaixo da necessidade da população, e defendeu maior redução da carga tributária. Vice-líder da oposição: Capitão Alden (PL-BA) disse acreditar que os mais ricos transfeririam recursos para o exterior e defendeu isenção até R$ 10 mil, compensada por ações de austeridade do governo federal. No STF: ações questionam pontos da lei; numa delas, o Partido Liberal sustenta que a lei muda profundamente o Imposto de Renda “com prazo curto para entrada em vigor”.",
                sources: ["agcamara-ir-aprovacao", "stf-novas-adis-ir"],
              },
            ],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As fontes descrevem a Lei 15.270/2025 pelo texto sancionado e por orientações e notícias oficiais; a tributação de lucros e dividendos enviados ao exterior e o cálculo detalhado da tributação mínima não são tratados aqui. A lição não reproduz os números de pessoas beneficiadas e atingidas citados por parlamentares, que são estimativas, não resultados medidos. As ações no STF estavam em andamento no registro mais recente consultado, de fevereiro de 2026. A lição não avalia se a lei é justa, eficaz ou constitucional. Como a receita se transforma em gasto autorizado é tema da próxima lição, sobre o orçamento público.",
          },
        ],
        relatedConcepts: [
          {
            term: "Capacidade contributiva",
            explanation: "Nome dado nesta lição ao critério do art. 145, § 1º, da Constituição: graduar os impostos, sempre que possível, segundo a capacidade econômica do contribuinte.",
          },
          { term: "Alíquota efetiva", explanation: "Segundo a Agência Câmara, a alíquota encontrada depois de deduções e isenções." },
          {
            term: "Tabela progressiva",
            explanation: "Segundo a Receita Federal, a tabela mensal do IRPF, com alíquotas de 7,5%, 15%, 22,5% e 27,5%; acima de R$ 7.350 por mês, a cobrança segue essa tabela sem redução.",
          },
          {
            term: "Redutor",
            explanation: "Mecanismo criado pela Lei 15.270/2025 que diminui o IRPF calculado pela tabela; segundo a Agência Senado, na prática isenta rendimentos mensais de até R$ 5 mil.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo o art. 145, § 1º, da Constituição, como os impostos devem ser graduados, sempre que possível?",
            options: [
              { id: "a", text: "Segundo a capacidade econômica do contribuinte." },
              { id: "b", text: "Pelo mesmo valor fixo para todos os contribuintes." },
              { id: "c", text: "Conforme o custo do serviço público prestado a cada pessoa." },
            ],
            correctOptionId: "a",
            explanation:
              "O § 1º do art. 145 diz que, sempre que possível, os impostos terão caráter pessoal e serão graduados segundo a capacidade econômica do contribuinte. A alternativa b contraria essa graduação. A alternativa c lembra a lógica da taxa, ligada a um serviço público específico, vista na lição anterior, e não a dos impostos.",
          },
          {
            id: "q2",
            prompt: "Que critérios a Constituição associa ao Imposto de Renda no art. 153, § 2º, I?",
            options: [
              { id: "a", text: "Seletividade, em função da essencialidade do produto." },
              { id: "b", text: "Valor fixo igual para todos, cobrado por um serviço público específico." },
              { id: "c", text: "Generalidade, universalidade e progressividade, na forma da lei." },
            ],
            correctOptionId: "c",
            explanation:
              "O art. 153, § 2º, I, diz que o imposto sobre a renda será informado pelos critérios da generalidade, da universalidade e da progressividade. A alternativa a traz o critério que o mesmo artigo fixa para o imposto sobre produtos industrializados (§ 3º, I), e não para o Imposto de Renda. A alternativa b se aproxima da descrição de taxa no material da Receita.",
          },
          {
            id: "q3",
            prompt: "Segundo a Receita Federal, como fica o IRPF mensal de quem ganha entre R$ 5.000,01 e R$ 7.350,00 desde janeiro de 2026?",
            options: [
              { id: "a", text: "Fica zerado, como para quem ganha até R$ 5.000,00." },
              { id: "b", text: "Tem redução parcial: quanto menor a renda dentro dessa faixa, maior a redução." },
              { id: "c", text: "Não tem redução: vale apenas a tabela progressiva." },
            ],
            correctOptionId: "b",
            explanation:
              "A Receita explica que, nessa faixa, a redução é parcial e diminui à medida que a renda se aproxima de R$ 7.350. A alternativa a descreve quem ganha até R$ 5.000,00, para quem o imposto é zerado. A alternativa c descreve quem ganha acima de R$ 7.350, para quem continua a cobrança normal pela tabela progressiva.",
          },
          {
            id: "q4",
            prompt: "Segundo a Agência Senado, como funciona a tributação mínima das altas rendas criada pela Lei 15.270/2025?",
            options: [
              { id: "a", text: "A alíquota mínima parte de 0% acima de R$ 600 mil por ano e chega a 10% acima de R$ 1,2 milhão, e só é cobrada se o imposto já pago ficar abaixo dela." },
              { id: "b", text: "Há uma alíquota fixa de 10% sobre qualquer renda acima de R$ 5 mil por mês." },
              { id: "c", text: "Quem recebe mais de R$ 600 mil por ano passa a ser isento." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo a Agência Senado, a alíquota mínima cresce de 0% a 10% entre R$ 600 mil e R$ 1,2 milhão de renda anual, incluindo dividendos, e o mínimo só é exigido se o imposto já pago for inferior a ele. A alternativa b confunde as faixas: até R$ 5 mil por mês, a lei zera o imposto, e a redução parcial vai até R$ 7.350. A alternativa c inverte a regra: as altas rendas passam a ter um imposto mínimo, e não isenção.",
          },
          {
            id: "q5",
            prompt: "Qual alternativa descreve corretamente posições registradas pelas fontes no debate sobre a Lei 15.270/2025?",
            options: [
              { id: "a", text: "Não houve críticas, porque a Câmara aprovou o texto com 493 votos favoráveis." },
              { id: "b", text: "O relator no Senado resumiu a proposta como “quem tem mais, paga mais”, e o líder do PL na Câmara defendeu maior redução da carga tributária." },
              { id: "c", text: "O STF já declarou a lei inconstitucional." },
            ],
            correctOptionId: "b",
            explanation:
              "As agências registram a defesa do relator Renan Calheiros e a crítica do deputado Sóstenes Cavalcante, que defendeu maior redução da carga tributária. A alternativa a está errada: a votação na Câmara teve 493 votos favoráveis entre 493 registrados, mas as agências registram críticas ao texto. A alternativa c também está errada: as notícias do STF consultadas tratam de ações em andamento, sem decisão definitiva.",
          },
        ],
      },
      sources: [
        {
          key: "cf88-art145",
          supports:
            "Sustenta a citação do art. 145, § 1º, sobre a graduação dos impostos segundo a capacidade econômica do contribuinte, e a citação do § 4º sobre atenuar efeitos regressivos.",
        },
        {
          key: "cf88-art153",
          supports:
            "Sustenta a citação do art. 153, § 2º, I, sobre os critérios de generalidade, universalidade e progressividade do imposto sobre a renda (inciso III) e, na verificação, a seletividade do imposto sobre produtos industrializados (inciso IV e § 3º, I).",
        },
        {
          key: "receita-orientacao-ir",
          supports:
            "Sustenta a citação da tabela progressiva mensal (7,5%, 15%, 22,5% e 27,5%) para rendas acima de R$ 7.350, o fim do IRPF para rendas mensais de até R$ 5.000,00 desde janeiro de 2026, o exemplo de R$ 4.500,00 com desconto simplificado (R$ 200,39 pela tabela, zerados pela redução de até R$ 312,89) e a citação sobre a redução parcial entre R$ 5.000,01 e R$ 7.350,00 (seções Mensal).",
        },
        {
          key: "agcamara-ir-aprovacao",
          supports:
            "Sustenta a definição citada de alíquota efetiva (parágrafo 2), a declaração do relator Arthur Lira sobre a regressividade e a citação do “primeiro passo” (seção Justiça tributária) e as críticas de Sóstenes Cavalcante e de Capitão Alden (seção Críticas).",
        },
        {
          key: "planalto-lei15270",
          supports:
            "Sustenta a data da lei (26 de novembro de 2025), a ausência de redução acima de R$ 7.350,00 mensais (art. 3º-A, § 2º, da Lei 9.250/1995) e a tributação mínima para rendimentos anuais acima de R$ 600.000,00 a partir do exercício de 2027 (art. 16-A).",
        },
        {
          key: "congresso-pl1087",
          supports: "Sustenta a apresentação do PL 1087/2025 pelo Poder Executivo, a aprovação na Câmara com 493 votos favoráveis entre 493 registrados e a sanção sem vetos.",
        },
        {
          key: "agsenado-ir-aprovacao",
          supports:
            "Sustenta que a taxação das altas rendas foi apresentada para compensar a perda de arrecadação (parágrafo 1) e a citação do relator Renan Calheiros (declaração do relator).",
        },
        {
          key: "agsenado-ir-regras",
          supports:
            "Sustenta a citação sobre o redutor que, na prática, isenta os rendimentos mensais de até R$ 5 mil (parágrafo 2), a progressão da alíquota mínima de 0% a 10% acima de R$ 1,2 milhão, incluindo dividendos, e a citação do exemplo de R$ 900 mil (seção Altas rendas), a cobrança do mínimo só quando o imposto já pago fica abaixo dele (seção Abatimento), a compensação a estados, Distrito Federal e municípios (seção Compensação) e a existência de regras sobre lucros enviados ao exterior.",
        },
        {
          key: "cf88-art159",
          supports:
            "Sustenta que estados, Distrito Federal e municípios recebem parte da arrecadação do imposto sobre a renda pelos fundos de participação (art. 159, I, a e b).",
        },
        {
          key: "stf-novas-adis-ir",
          supports:
            "Sustenta que novas ações questionam no STF a tributação de lucros e de renda elevada e a citação do argumento do Partido Liberal na ADI 7933 sobre o prazo curto para entrada em vigor (parágrafo 2).",
        },
      ],
    },
    {
      slug: "orcamento-publico",
      number: 5,
      title: "Orçamento público: PPA, LDO e LOA",
      objective: "Descrever as três leis orçamentárias da União e o caminho do orçamento no Congresso, da proposta à execução.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Os tributos vistos nas lições anteriores financiam gastos que precisam ser autorizados por lei. Nesta lição, você vê as três leis do orçamento da União, sua passagem pelo Congresso e a execução. A lição usa a Constituição, páginas do Senado, o glossário orçamentário do Congresso e o Portal da Transparência, e descreve o processo sem avaliar prioridades de gasto.",
        blocks: [
          { type: "heading", text: "Três leis para planejar e autorizar" },
          {
            type: "paragraph",
            text: "Segundo o Senado, “Todo o dinheiro que é arrecadado e gasto pelos poderes Executivo, Legislativo e Judiciário federais precisa estar previsto em lei e ser fiscalizado pelo Congresso Nacional.” A Constituição prevê três leis orçamentárias, todas de iniciativa do Poder Executivo, isto é, propostas pelo governo: o plano plurianual, as diretrizes orçamentárias e os orçamentos anuais (art. 165).",
            sources: ["orcamento-facil-entenda-o-orcamento", "cf88-art165"],
          },
          {
            type: "comparison",
            title: "As três leis orçamentárias da União",
            intro: "Cada lei tem um horizonte, um conteúdo e um calendário próprios.",
            orderNote: "Ordem em que as leis aparecem no art. 165 da Constituição; não indica importância.",
            items: [
              {
                label: "PPA",
                heading: "Plano Plurianual",
                text: "Horizonte: quatro anos. Conteúdo: diretrizes, objetivos e metas de gastos e de financiamentos dos programas de governo, de forma regionalizada; os maiores investimentos da União devem estar previstos nele. Calendário: o governo envia o projeto até 31 de agosto do primeiro ano do mandato presidencial. Atenção: o último ano do PPA se refere ao primeiro ano de um novo governo, para que os programas não sejam interrompidos.",
                sources: ["cf88-art165", "orcamento-facil-entenda-o-orcamento", "orcamento-facil-passo-a-passo-do-ppa"],
              },
              {
                label: "LDO",
                heading: "Lei de Diretrizes Orçamentárias",
                text: "Horizonte: o ano seguinte. Conteúdo: metas e prioridades da administração federal e diretrizes de política fiscal com suas metas, em consonância com trajetória sustentável da dívida pública; orienta a elaboração da LOA e dispõe sobre mudanças na legislação tributária (art. 165, § 2º). Calendário: o projeto chega ao Congresso até 15 de abril e deve ser votado até 17 de julho.",
                sources: ["cf88-art165", "orcamento-facil-passo-a-passo-da-ldo"],
              },
              {
                label: "LOA",
                heading: "Lei Orçamentária Anual",
                text: "Horizonte: o ano seguinte. Conteúdo: prevê as receitas e fixa as despesas; reúne o orçamento fiscal, o de investimento das empresas em que a União detém a maioria do capital com direito a voto e o da seguridade social (art. 165, §§ 5º e 8º). Calendário: o projeto chega até 31 de agosto e deve ser votado até 22 de dezembro.",
                sources: ["cf88-art165", "orcamento-facil-passo-a-passo-da-loa"],
              },
            ],
          },
          { type: "heading", text: "O caminho no Congresso" },
          {
            type: "paragraph",
            text: "Os projetos das três leis e os de créditos adicionais são apreciados pelas duas Casas do Congresso Nacional (art. 166). Antes do plenário, passam por uma comissão mista permanente de senadores e deputados, que as páginas do Senado chamam de Comissão Mista de Orçamento: ela examina os projetos e emite parecer, e é nela que se apresentam as emendas, isto é, as propostas de mudança (art. 166, §§ 1º e 2º). As emendas ao projeto da LOA só podem ser aprovadas se forem compatíveis com o PPA e com a LDO e se indicarem de onde sairá o dinheiro, pela anulação de outras despesas. Para isso, não podem ser anulados os recursos de pessoal e seus encargos, do serviço da dívida, tema da próxima lição, e das transferências tributárias que a Constituição destina a estados, municípios e Distrito Federal (art. 166, § 3º).",
            sources: ["cf88-art166", "orcamento-facil-passo-a-passo-da-loa"],
          },
          {
            type: "paragraph",
            text: "Para a LOA, o Senado detalha as etapas na comissão: audiências públicas; emendas de parlamentares, bancadas estaduais e comissões; um parecer que avalia se a estimativa de receita do projeto está adequada; um parecer preliminar do relator-geral, com diretrizes; relatórios setoriais, por área; e o relatório geral. Depois, o Congresso vota o texto, e o Presidente da República sanciona a lei.",
            sources: ["orcamento-facil-passo-a-passo-da-loa"],
          },
          { type: "heading", text: "Execução, ajustes e controle" },
          {
            type: "paragraph",
            text: "Durante a execução, o governo usa o dinheiro conforme autorizado na LOA. A Constituição proíbe iniciar programas ou projetos não incluídos na lei orçamentária anual e realizar despesas acima dos valores autorizados no orçamento ou em créditos adicionais (art. 167, I e II). Segundo o Senado, o Presidente da República pode pedir ao Congresso créditos adicionais: suplementares, quando o valor autorizado foi insuficiente; especiais, quando surgem novos programas; e extraordinários, para situações urgentes. A Constituição só admite o crédito extraordinário para despesas imprevisíveis e urgentes, como as decorrentes de guerra, comoção interna ou calamidade pública (art. 167, § 3º).",
            sources: ["orcamento-facil-entenda-o-orcamento", "cf88-art167"],
          },
          {
            type: "definition",
            term: "Contingenciamento",
            text: "Segundo o glossário orçamentário do Congresso, é a “Limitação que atinge as programações aprovadas na LOA em razão da avaliação que o Governo faz periodicamente sobre o comportamento geral das receitas e despesas públicas”, considerando também a meta fiscal prevista na LDO. Em geral, o Executivo edita um decreto que limita as despesas discricionárias, aquelas cuja execução está sujeita à avaliação de oportunidade pelo gestor, como investimentos e custeio. Já as despesas obrigatórias, que a União tem a obrigação legal ou contratual de realizar, têm como maiores grupos o serviço da dívida, pessoal e encargos sociais e os benefícios da previdência social.",
            sources: ["congresso-glossario-contingenciamento", "congresso-glossario-despesa-discricionaria", "congresso-glossario-despesa-obrigatoria"],
          },
          {
            type: "paragraph",
            text: "O controle acompanha todo o processo. O Executivo publica, até trinta dias após o fim de cada bimestre, um relatório resumido da execução orçamentária (art. 165, § 3º). Segundo o Senado, o Congresso fiscaliza a execução durante todo o ano, “avaliando a arrecadação de tributos, o repasse e a aplicação dos recursos públicos”, e julga a prestação de contas feita anualmente pela Presidência da República.",
            sources: ["cf88-art165", "orcamento-facil-entenda-o-orcamento"],
          },
          {
            type: "example",
            title: "Situação hipotética: um ano no orçamento de Vila Serena",
            text: "Vila Serena é um município inventado; o exemplo aplica a ele, de forma simplificada, as etapas que as fontes descrevem para a União. 1) LDO: a Câmara Municipal aprova as metas e prioridades do ano seguinte, como reformar duas escolas. 2) LOA: a Câmara aprova o orçamento, que estima receitas de R$ 50 milhões e autoriza despesas no mesmo valor. 3) Execução: a arrecadação fica abaixo do estimado; como a receita era uma estimativa, a prefeitura limita gastos discricionários, como a reforma de uma das escolas, e mantém os obrigatórios, como os salários. 4) Contas: depois do fim do ano, a prefeitura presta contas, e a Câmara Municipal as julga. O exemplo mostra a sequência das etapas; não indica qual gasto deveria ser limitado nem descreve as regras próprias dos municípios.",
            sources: [
              "orcamento-facil-entenda-o-orcamento",
              "portal-transparencia-orcamento-da-receita",
              "congresso-glossario-contingenciamento",
              "congresso-glossario-despesa-obrigatoria",
            ],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As fontes descrevem o orçamento da União; regras e prazos de estados e municípios não são detalhados, nem as emendas individuais e de bancada de execução obrigatória, também previstas no art. 166. As leis citadas pelo glossário do Congresso no verbete contingenciamento não estão no acervo, e a lição não traz valores de orçamentos recentes. Debates sobre prioridades de gasto e sobre o tamanho do orçamento envolvem argumentos diferentes, que não são tratados aqui.",
          },
        ],
        relatedConcepts: [
          {
            term: "Emenda orçamentária",
            explanation:
              "Proposta de mudança no projeto de uma lei orçamentária; segundo a Constituição, é apresentada na comissão mista e, no caso da LOA, precisa indicar de onde sairão os recursos (art. 166, §§ 2º e 3º).",
          },
          {
            term: "Créditos adicionais",
            explanation: "Autorizações de gasto pedidas durante a execução do orçamento; segundo o Senado, podem ser suplementares, especiais ou extraordinários.",
          },
          {
            term: "Despesa discricionária",
            explanation: "Segundo o glossário orçamentário do Congresso, despesa cuja execução está sujeita à avaliação de oportunidade pelo gestor; é a que o decreto de contingenciamento costuma limitar.",
          },
          {
            term: "Comissão Mista de Orçamento",
            explanation:
              "Comissão permanente de senadores e deputados que examina e emite parecer sobre os projetos das leis orçamentárias (CF, art. 166, § 1º); o nome aparece nas páginas do Senado sobre o orçamento.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Qual lei orçamentária da União prevê as receitas e fixa as despesas da administração pública federal para o ano seguinte?",
            options: [
              { id: "a", text: "O Plano Plurianual (PPA)." },
              { id: "b", text: "A Lei de Diretrizes Orçamentárias (LDO)." },
              { id: "c", text: "A Lei Orçamentária Anual (LOA)." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo o Senado, a LOA é o Orçamento da União propriamente dito, a lei que prevê as receitas e todos os gastos da administração federal no ano seguinte; a Constituição fala em previsão da receita e fixação da despesa (art. 165, § 8º). A alternativa a está errada porque o PPA tem horizonte de quatro anos e trata de diretrizes, objetivos e metas dos programas. A alternativa b também está errada: a LDO trata do ano seguinte, mas fixa metas e prioridades que orientam a elaboração da LOA.",
          },
          {
            id: "q2",
            prompt: "Segundo a Constituição, onde são apresentadas as emendas aos projetos das leis orçamentárias?",
            options: [
              { id: "a", text: "Na comissão mista permanente de senadores e deputados, que emite parecer sobre elas." },
              { id: "b", text: "Diretamente ao Presidente da República, que as aprova antes do Congresso." },
              { id: "c", text: "Apenas no Senado, sem passar pela Câmara." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 166, § 2º, diz que as emendas são apresentadas na comissão mista, que emite parecer sobre elas, e apreciadas pelo plenário das duas Casas. A alternativa b está errada: segundo o Senado, o governo envia os projetos e o Presidente sanciona a lei, mas as emendas são apreciadas pelo Congresso. A alternativa c também está errada, porque os projetos orçamentários são apreciados pelas duas Casas do Congresso (art. 166, caput).",
          },
          {
            id: "q3",
            prompt: "Por que o último ano do PPA se refere ao primeiro ano de um novo governo, segundo o Senado?",
            options: [
              { id: "a", text: "Para que o novo governo não precise de orçamento anual no primeiro ano." },
              { id: "b", text: "Para garantir que os programas não sejam interrompidos no início do governo seguinte." },
              { id: "c", text: "Porque o PPA dura um ano e é renovado a cada eleição." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo o Senado, o período do PPA não coincide com o mandato presidencial justamente para garantir que os programas não sejam interrompidos no início do governo seguinte. A alternativa a está errada porque a LOA é votada todos os anos, inclusive no primeiro ano de um governo. A alternativa c também está errada: o PPA vale por quatro anos, e seu projeto é enviado até 31 de agosto do primeiro ano do mandato.",
          },
          {
            id: "q4",
            prompt: "Segundo o glossário orçamentário do Congresso, o que é contingenciamento?",
            options: [
              { id: "a", text: "A abertura de crédito extraordinário para guerra, comoção interna ou calamidade pública." },
              { id: "b", text: "Uma emenda parlamentar ao projeto da LOA." },
              { id: "c", text: "A limitação das programações aprovadas na LOA, após a avaliação periódica de receitas e despesas, considerando a meta fiscal da LDO." },
            ],
            correctOptionId: "c",
            explanation:
              "O glossário define contingenciamento como a limitação que atinge as programações aprovadas na LOA em razão da avaliação periódica das receitas e despesas, considerando a meta fiscal prevista na LDO. A alternativa a descreve o crédito extraordinário, que acrescenta autorização de gasto em situações urgentes (art. 167, § 3º), em vez de limitá-la. A alternativa b descreve uma emenda, que é uma proposta de mudança apresentada durante a tramitação, e não uma limitação na execução.",
          },
          {
            id: "q5",
            prompt: "Segundo o glossário do Congresso, qual destes está entre os maiores grupos de despesas obrigatórias da União?",
            options: [
              { id: "a", text: "O serviço da dívida." },
              { id: "b", text: "Os investimentos sujeitos à avaliação de oportunidade pelo gestor." },
              { id: "c", text: "As emendas apresentadas na comissão mista." },
            ],
            correctOptionId: "a",
            explanation:
              "O glossário cita como maiores grupos de despesas obrigatórias o serviço da dívida, pessoal e encargos sociais e os benefícios da previdência social. A alternativa b descreve despesas discricionárias, cuja execução depende da avaliação do gestor e que o contingenciamento costuma limitar. A alternativa c está errada porque emendas são propostas de mudança no projeto, e não um grupo de despesas.",
          },
        ],
      },
      sources: [
        {
          key: "orcamento-facil-entenda-o-orcamento",
          supports:
            "Sustenta a citação de abertura sobre arrecadação e gasto previstos em lei e fiscalizados pelo Congresso, o conteúdo do PPA e a explicação de que seu último ano se refere ao primeiro ano de um novo governo (seção A cada 4 anos), a LOA como lei que prevê receitas e todos os gastos do ano seguinte, os três tipos de créditos adicionais (Execução do Orçamento) e a citação sobre a fiscalização durante todo o ano e o julgamento das contas da Presidência (Fiscalização periódica).",
        },
        {
          key: "cf88-art165",
          supports:
            "Sustenta a iniciativa do Poder Executivo nas três leis (art. 165, caput), a forma regionalizada do PPA (§ 1º), o conteúdo da LDO (§ 2º), a composição da LOA e a previsão da receita e fixação da despesa (§§ 5º e 8º) e o relatório resumido da execução orçamentária a cada bimestre (§ 3º).",
        },
        {
          key: "orcamento-facil-passo-a-passo-do-ppa",
          supports: "Sustenta o prazo de envio do projeto do PPA até 31 de agosto do primeiro ano do mandato presidencial (etapa Apresentação).",
        },
        {
          key: "orcamento-facil-passo-a-passo-da-ldo",
          supports: "Sustenta os prazos de envio do projeto da LDO até 15 de abril e de votação até 17 de julho (etapas Apresentação e Análise).",
        },
        {
          key: "orcamento-facil-passo-a-passo-da-loa",
          supports:
            "Sustenta os prazos de envio até 31 de agosto e de votação até 22 de dezembro, o nome Comissão Mista de Orçamento e as etapas da LOA na comissão (audiências públicas, emendas, parecer da receita, parecer preliminar, relatórios setoriais e relatório geral), seguidas da votação no Congresso e da sanção presidencial.",
        },
        {
          key: "cf88-art166",
          supports:
            "Sustenta a apreciação dos projetos orçamentários e de créditos adicionais pelas duas Casas (art. 166, caput), o papel da comissão mista permanente e a apresentação de emendas nela (§§ 1º e 2º), as condições para aprovar emendas ao projeto da LOA (§ 3º) e a menção, no limite, às emendas individuais e de bancada de execução obrigatória (§§ 9º a 12).",
        },
        {
          key: "cf88-art167",
          supports:
            "Sustenta a proibição de iniciar programas não incluídos na LOA e de realizar despesas acima dos créditos orçamentários ou adicionais (art. 167, I e II) e as condições do crédito extraordinário (§ 3º).",
        },
        {
          key: "congresso-glossario-contingenciamento",
          supports: "Sustenta a citação que define contingenciamento, a referência à meta fiscal prevista na LDO e o decreto que limita as despesas discricionárias, como investimentos e custeio (verbete).",
        },
        {
          key: "congresso-glossario-despesa-discricionaria",
          supports: "Sustenta a definição de despesa discricionária como aquela cuja execução está sujeita à avaliação de oportunidade pelo gestor (verbete).",
        },
        {
          key: "congresso-glossario-despesa-obrigatoria",
          supports: "Sustenta a definição de despesa obrigatória e seus maiores grupos: serviço da dívida, pessoal e encargos sociais e benefícios da previdência social (verbete).",
        },
        {
          key: "portal-transparencia-orcamento-da-receita",
          supports: "Sustenta que a receita prevista é uma estimativa e que, se a arrecadação cair, os gastos planejados precisam ser reduzidos (seção Estimativas e arrecadação da receita).",
        },
      ],
    },
    {
      slug: "divida-publica",
      number: 6,
      title: "Dívida pública federal",
      objective: "Explicar o que é a dívida pública federal, como o Tesouro a classifica e como ela aparece no orçamento e na Constituição.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Quando as despesas do governo superam as receitas, a diferença precisa ser financiada. Nesta lição, você vê o que é a Dívida Pública Federal, como o Tesouro Nacional a classifica e como ela aparece no orçamento e nas regras da Constituição. A lição usa a página do Tesouro, o glossário orçamentário do Congresso e a Constituição, e não avalia se a dívida é alta ou baixa.",
        blocks: [
          { type: "heading", text: "O que é a dívida pública federal" },
          {
            type: "quote",
            text: "A Dívida Pública Federal (DPF) é a dívida contraída pelo Tesouro Nacional para financiar o déficit orçamentário do Governo Federal, nele incluído o refinanciamento da própria dívida",
            sourceKey: "tesouro-divida-publica-federal",
            locator: "Conceito",
          },
          {
            type: "paragraph",
            text: "Nesta lição, chamamos de refinanciamento a contratação de nova dívida para pagar a que está vencendo. O Tesouro acrescenta que a dívida também serve para realizar “operações com finalidades específicas definidas em lei”. O déficit que a dívida financia pode ser medido de duas formas, descritas no glossário orçamentário do Congresso.",
            sources: ["tesouro-divida-publica-federal"],
          },
          {
            type: "definition",
            term: "Resultado primário e resultado nominal",
            text: "O resultado nominal é a diferença entre as receitas totais, inclusive de aplicações financeiras, e as despesas totais, “inclusive despesas com juros”, em determinado período; se for negativo, há déficit nominal. O resultado primário é a diferença entre receitas primárias e despesas primárias: se for negativo, há déficit primário; se for positivo, superávit primário. Despesas primárias, segundo o mesmo glossário, são as que não têm relação com a apropriação de juros à dívida, como pessoal e encargos, outras despesas correntes e investimentos.",
            sources: ["congresso-glossario-resultado-nominal", "congresso-glossario-resultado-primario", "congresso-glossario-despesa-primaria"],
          },
          { type: "heading", text: "Títulos e contratos, reais e moeda estrangeira" },
          {
            type: "paragraph",
            text: "O Tesouro classifica a dívida de duas formas principais. Quanto à forma, ela é mobiliária quando os recursos vêm da emissão de títulos públicos e contratual quando vêm da assinatura de contratos. Os títulos públicos federais são instrumentos financeiros de renda fixa emitidos pelo Governo Federal por oferta pública (leilão) ou diretamente ao detentor; os contratos costumam ser firmados com organismos multilaterais, como o Banco Mundial e o Banco Interamericano de Desenvolvimento, com agências governamentais e com bancos privados. Quanto à moeda, a dívida é interna quando pagamentos e recebimentos ocorrem em real e externa quando ocorrem em moeda estrangeira, em geral o dólar norte-americano.",
            sources: ["tesouro-divida-publica-federal"],
          },
          {
            type: "comparison",
            title: "As duas partes da dívida federal",
            intro: "Na descrição do Tesouro, em página atualizada em 2020, as duas classificações se combinam assim.",
            orderNote: "A ordem segue a página do Tesouro; não indica qual parte é maior ou mais importante.",
            items: [
              {
                label: "DPMFi",
                heading: "Dívida Pública Mobiliária Federal interna",
                text: "Mercado: nacional. Moeda: paga em real. Forma: captada por meio da emissão de títulos públicos, daí o nome mobiliária.",
                sources: ["tesouro-divida-publica-federal"],
              },
              {
                label: "DPFe",
                heading: "Dívida Pública Federal externa",
                text: "Mercado: internacional. Moeda: paga em outras moedas que não o real. Forma: captada tanto por emissão de títulos quanto por contratos.",
                sources: ["tesouro-divida-publica-federal"],
              },
            ],
          },
          { type: "heading", text: "A dívida dentro do orçamento" },
          {
            type: "paragraph",
            text: "A dívida aparece no orçamento dos dois lados. Do lado das receitas, o glossário do Congresso registra as receitas de operações de crédito, “oriundas da colocação de títulos públicos ou da contratação de empréstimos com entidades públicas ou privadas, internas ou externas”; a LOA pode autorizar a contratação dessas operações (CF, art. 165, § 8º). Do lado das despesas, há os juros e encargos da dívida, classificados como despesa corrente, e a amortização, que paga o principal e a atualização monetária ou cambial da dívida, isto é, o valor tomado emprestado e suas atualizações, classificada como despesa de capital.",
            sources: [
              "congresso-glossario-receita-de-operacoes-de-credito",
              "cf88-art165",
              "congresso-glossario-juros-e-encargos-da-divida",
              "congresso-glossario-amortizacao-da-divida",
            ],
          },
          {
            type: "definition",
            term: "Regra de ouro",
            text: "O glossário do Congresso chama de regra de ouro a “Regra constitucional que determina que a realização de operação de crédito não pode superar as despesas de capital”, ressalvadas as operações autorizadas por créditos suplementares ou especiais aprovados pelo Poder Legislativo por maioria absoluta (CF, art. 167, III). Despesas de capital são gastos que contribuem diretamente para formar ou adquirir um bem de capital, como obras, instalações e equipamentos; a amortização da dívida é uma de suas partes.",
            sources: ["congresso-glossario-regra-de-ouro", "cf88-art167", "congresso-glossario-despesa-de-capital"],
          },
          { type: "heading", text: "Quem controla e o que pesa na dívida" },
          {
            type: "paragraph",
            text: "Outras regras ligam a dívida às instituições vistas neste módulo. Cabe ao Senado fixar, por proposta do Presidente da República, limites globais para o montante da dívida consolidada da União, dos estados, do Distrito Federal e dos municípios (art. 52, VI). A LDO estabelece as diretrizes de política fiscal e suas metas “em consonância com trajetória sustentável da dívida pública” (art. 165, § 2º). O Banco Central não pode conceder empréstimos ao Tesouro (art. 164, § 1º), como visto na lição sobre a Selic e o Copom. E, segundo o Banco Central, a inflação alta encarece a dívida pública, um dos efeitos citados na primeira lição deste módulo.",
            sources: ["cf88-art52", "cf88-art165", "cf88-art164", "bcb-o-que-e-inflacao"],
          },
          {
            type: "example",
            title: "Situação hipotética: duas manchetes em Vale do Sabiá",
            text: "Em Vale do Sabiá, cidade fictícia, uma estudante lê duas manchetes inventadas: uma diz que o governo federal vendeu títulos em leilão; a outra, que o gasto com juros da dívida subiu. Com os conceitos da lição, ela organiza as notícias. A venda de títulos forma dívida mobiliária e gera receita de operações de crédito; se os títulos forem pagos em real no mercado nacional, entram na DPMFi. O gasto com juros é despesa corrente e entra no resultado nominal, mas não no primário. Ela também pode perguntar se as operações de crédito do ano respeitam a regra de ouro. O exemplo mostra como os conceitos separam as perguntas; não indica se a dívida está alta ou baixa nem se vender títulos foi a melhor escolha.",
            sources: [
              "tesouro-divida-publica-federal",
              "congresso-glossario-receita-de-operacoes-de-credito",
              "congresso-glossario-juros-e-encargos-da-divida",
              "congresso-glossario-resultado-nominal",
              "congresso-glossario-despesa-primaria",
              "congresso-glossario-regra-de-ouro",
            ],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A página do Tesouro usada aqui foi atualizada em 2020 e não traz o valor da dívida; o acervo não traz séries de estoque, de custo ou de detentores dos títulos, e o livro do Tesouro indicado na página para aprofundar os conceitos não está no acervo. As fontes não definem a dívida consolidada mencionada no art. 52 nem informam se a regra de ouro e as metas fiscais foram cumpridas em anos específicos. Debates sobre o tamanho adequado da dívida e sobre como reduzi-la envolvem argumentos diferentes, que não são tratados aqui.",
          },
        ],
        relatedConcepts: [
          {
            term: "Título público",
            explanation: "Segundo o Tesouro, instrumento financeiro de renda fixa emitido pelo Governo Federal por leilão ou diretamente ao detentor; sua emissão forma a dívida mobiliária.",
          },
          {
            term: "Refinanciamento",
            explanation: "Nesta lição, a contratação de nova dívida para pagar a que vence; o Tesouro o inclui entre as finalidades da Dívida Pública Federal.",
          },
          { term: "Superávit primário", explanation: "Segundo o glossário orçamentário do Congresso, resultado primário positivo: receitas primárias maiores que as despesas primárias." },
          {
            term: "Amortização",
            explanation: "Pagamento do principal e da atualização monetária ou cambial da dívida; o glossário do Congresso a classifica como despesa de capital.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo o Tesouro Nacional, quando a dívida pública federal é chamada de mobiliária?",
            options: [
              { id: "a", text: "Quando decorre de contratos com organismos multilaterais." },
              { id: "b", text: "Quando decorre da emissão de títulos públicos." },
              { id: "c", text: "Quando é paga em moeda estrangeira." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo o Tesouro, a dívida é mobiliária quando os recursos são captados pela emissão de títulos públicos. A alternativa a descreve a dívida contratual, captada por contratos, como os firmados com o Banco Mundial. A alternativa c mistura as classificações: pagar em moeda estrangeira torna a dívida externa, o que se refere à moeda, e não à forma de captação.",
          },
          {
            id: "q2",
            prompt: "Qual é a diferença entre resultado primário e resultado nominal, segundo o glossário orçamentário do Congresso?",
            options: [
              { id: "a", text: "O nominal inclui as despesas com juros; o primário considera receitas e despesas primárias, que não têm relação com a apropriação de juros." },
              { id: "b", text: "O primário inclui as despesas com juros; o nominal as exclui." },
              { id: "c", text: "Não há diferença: são dois nomes para o mesmo cálculo." },
            ],
            correctOptionId: "a",
            explanation:
              "Pelo glossário, o resultado nominal compara receitas e despesas totais, inclusive as despesas com juros, e o primário compara receitas e despesas primárias, que não têm relação com a apropriação de juros à dívida. A alternativa b inverte as definições. A alternativa c está errada porque os dois cálculos tratam os juros de forma diferente e podem dar resultados distintos.",
          },
          {
            id: "q3",
            prompt: "O que a regra de ouro, baseada no art. 167, III, da Constituição, determina?",
            options: [
              { id: "a", text: "Que o Banco Central financie o Tesouro quando houver déficit." },
              { id: "b", text: "Que toda a dívida federal seja paga em real." },
              { id: "c", text: "Que as operações de crédito não superem as despesas de capital, salvo créditos suplementares ou especiais aprovados pelo Legislativo por maioria absoluta." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo o glossário do Congresso e o art. 167, III, a realização de operações de crédito não pode superar as despesas de capital, com a ressalva de créditos suplementares ou especiais aprovados por maioria absoluta. A alternativa a está errada porque a Constituição veda ao Banco Central emprestar ao Tesouro (art. 164, § 1º). A alternativa b também está errada: segundo o Tesouro, a parte externa da dívida é paga em outras moedas.",
          },
          {
            id: "q4",
            prompt: "Segundo a Constituição, quem fixa limites globais para o montante da dívida consolidada da União, dos estados, do Distrito Federal e dos municípios?",
            options: [
              { id: "a", text: "O Senado Federal, por proposta do Presidente da República." },
              { id: "b", text: "O Banco Central, ao definir a meta da Selic." },
              { id: "c", text: "O Tesouro Nacional, sem participação do Legislativo." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 52, VI, atribui privativamente ao Senado fixar esses limites, por proposta do Presidente da República. A alternativa b está errada porque a meta da Selic é definida pelo Copom com outro objetivo, o de política monetária. A alternativa c também está errada: o Tesouro contrai a dívida, mas os limites globais são fixados pelo Senado.",
          },
        ],
      },
      sources: [
        {
          key: "tesouro-divida-publica-federal",
          supports:
            "Sustenta a citação da definição de Dívida Pública Federal (Conceito), a citação sobre operações com finalidades específicas definidas em lei, as classificações quanto à forma (mobiliária e contratual) e quanto à moeda (interna e externa), a descrição dos títulos e dos contratos e a composição da DPMFi e da DPFe, em página atualizada em 2020.",
        },
        {
          key: "congresso-glossario-resultado-nominal",
          supports: "Sustenta a definição de resultado nominal, com a citação sobre as despesas com juros, e a de déficit nominal (verbete).",
        },
        { key: "congresso-glossario-resultado-primario", supports: "Sustenta a definição de resultado primário, de déficit primário e de superávit primário (verbete)." },
        {
          key: "congresso-glossario-despesa-primaria",
          supports: "Sustenta que as despesas primárias não têm relação com a apropriação de juros à dívida e os exemplos de pessoal e encargos, outras despesas correntes e investimentos (verbete).",
        },
        {
          key: "congresso-glossario-receita-de-operacoes-de-credito",
          supports: "Sustenta a citação que define as receitas de operações de crédito como receitas da colocação de títulos públicos ou da contratação de empréstimos (verbete).",
        },
        {
          key: "cf88-art165",
          supports:
            "Sustenta que a LOA pode autorizar a contratação de operações de crédito (art. 165, § 8º) e a citação do § 2º sobre as metas de política fiscal em consonância com trajetória sustentável da dívida pública.",
        },
        {
          key: "congresso-glossario-juros-e-encargos-da-divida",
          supports: "Sustenta que os juros e encargos da dívida são despesa corrente destinada ao pagamento de juros, comissões e outros encargos das operações de crédito e da dívida mobiliária (verbete).",
        },
        {
          key: "congresso-glossario-amortizacao-da-divida",
          supports: "Sustenta que a amortização paga o principal e a atualização monetária ou cambial da dívida e integra as despesas de capital (verbete).",
        },
        { key: "congresso-glossario-regra-de-ouro", supports: "Sustenta a citação que define a regra de ouro e sua base no art. 167, III, da Constituição (verbete)." },
        {
          key: "cf88-art167",
          supports: "Sustenta a vedação de operações de crédito acima das despesas de capital, com a ressalva dos créditos suplementares ou especiais aprovados por maioria absoluta (art. 167, III).",
        },
        {
          key: "congresso-glossario-despesa-de-capital",
          supports: "Sustenta a definição de despesa de capital, os exemplos de obras, instalações e equipamentos e a amortização da dívida como uma de suas partes (verbete).",
        },
        {
          key: "cf88-art52",
          supports: "Sustenta que compete privativamente ao Senado fixar, por proposta do Presidente da República, limites globais para a dívida consolidada da União, dos estados, do Distrito Federal e dos municípios (art. 52, VI).",
        },
        { key: "cf88-art164", supports: "Sustenta a vedação de empréstimos do Banco Central ao Tesouro Nacional (art. 164, § 1º)." },
        { key: "bcb-o-que-e-inflacao", supports: "Sustenta a afirmação do Banco Central de que a inflação alta encarece a dívida pública (seção Consequências da inflação)." },
      ],
    },
  ],
};
