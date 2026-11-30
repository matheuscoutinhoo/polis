import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloAnarquismos: SeedModule = {
  slug: "anarquismos",
  number: 10,
  title: "Anarquismos",
  summary:
    "Os anarquismos segundo as fontes do acervo: a recusa da autoridade e do Estado, a autoridade legítima em Bakunin, o federalismo e o contrato em Proudhon, as divergências com os comunistas, o anarcossindicalismo e o anarcocomunismo, a experiência operária no Brasil e o debate sobre a expulsão de estrangeiros no Congresso em 1917.",
  area: "IDEIAS",
  stage: "PERSPECTIVES",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "autoridade-e-estado",
      number: 1,
      title: "Anarquismos: autoridade, poder e Estado",
      objective: "Identificar como as fontes do acervo definem o anarquismo, por que o Estado é o alvo central da sua crítica e em que anarquismo difere de anarquia.",
      minutes: 6,
      currentKeys: ["anarquismos"],
      reviewedOn: DEEPENED_ON,
      previous: { module: "anarquismos-e-libertarianismos", lesson: "anarquismos" },
      content: {
        intro:
          "Esta lição apresenta o que as fontes do acervo entendem por anarquismo: uma recusa do poder e da dominação que tem no Estado o seu alvo central. A principal fonte é a monografia de Maurício Matos Mendes (2009), publicada pela Câmara dos Deputados, que reúne definições de vários autores; a lição usa também trechos de Mikhail Bakunin e o livro didático de Coelho e Salles (2015). A lição descreve essas ideias, sem avaliá-las.",
        blocks: [
          { type: "heading", text: "Muitas definições" },
          {
            type: "paragraph",
            text: "Segundo Mendes (2009), o anarquismo, como outras teorias políticas, tem diversas definições: algumas destacam as relações entre as pessoas; outras, a relação delas com a autoridade representada pelo Estado; outras ainda, as duas coisas. O plural do título deste módulo acompanha essa variedade. O autor parte de Pierre-Joseph Proudhon, que apresenta como um dos pensadores clássicos do anarquismo: para Proudhon, a sociedade ideal, que ele chamava de anarquia, seria a da igualdade e da liberdade entre todos os indivíduos, e as forças que oprimem o indivíduo seriam “a autoridade, o governo, o poder, o Estado, todas designando a mesma coisa”.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "definition",
            term: "Anarquismo",
            text: "Na definição de L. Susan Brown que Mendes (2009) considera a mais adequada ao seu estudo, os anarquistas “se opõem à idéia de que o poder e a dominação são necessários para a sociedade” e, por isso, defendem formas mais cooperativas e anti-hierárquicas, isto é, sem hierarquias, de organização econômica, política e social. Brown observa que a compreensão popular vê o anarquismo como um movimento violento contra o Estado, mas o descreve como uma tradição mais sutil do que a simples oposição ao poder do governo.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "paragraph",
            text: "Outra definição reunida por Mendes, a de David Wieck, descreve o anarquismo como uma ideia política e social que “expressa negação de todo poder, soberania, dominação, e divisão hierárquica, e o desejo de sua dissolução”. Por isso, para Wieck, o anarquismo é mais do que ser contra o Estado, embora o governo seja “o foco central da crítica anarquista”.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          { type: "heading", text: "O Estado como alvo" },
          {
            type: "paragraph",
            text: "Para Mendes, a principal base do ideário anarquista é “a não formação de Estado como instituição política”. Ele contrapõe o anarquismo ao contratualismo, tradição que tem em Hobbes, Locke e Rousseau seus pensadores paradigmáticos: se o contratualismo parte da necessidade do Estado para organizar a sociedade, o anarquismo nega essa necessidade e funda nisso toda a sua teoria. Como um autor anarquista pensou a vida em comum sem esse Estado é tema da terceira lição deste módulo.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "paragraph",
            text: "Os trechos de Bakunin reunidos no acervo vão na mesma direção. O autor escreve que “a igreja e o Estado são minhas duas ovelhas negras” e projeta que “não haverá necessidade de organização, nem de direção nem de legislação políticas”, três coisas que, para ele, emanam da vontade do soberano ou da votação de um parlamento eleito pelo sufrágio universal, regra em que, como explicam Coelho e Salles (2015), todo cidadão tem direito de eleger e ser eleito. Como o trecho de Bakunin começa no meio de uma frase, ele não mostra em que situação o autor faz essa projeção.",
            sources: ["dominiopublico-bakunin-deus-e-o-estado", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "Anarquia não é o mesmo que anarquismo" },
          {
            type: "definition",
            term: "Anarquia, na ciência política",
            text: "No livro de Coelho e Salles (2015), situação de uma sociedade em que não existe uma instância que exerça com exclusividade a força física sobre os seus membros; nesse caso, a rigor, não se pode falar na existência de um Estado. Os autores seguem a definição de Max Weber, para quem o Estado se caracteriza pelo monopólio do uso legítimo da força física.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "A mesma palavra aparece, portanto, com dois sentidos nas fontes. Em Coelho e Salles, anarquia descreve uma situação de fato, a falta de uma instância com o monopólio da força; na leitura de Proudhon feita por Mendes, anarquia é o nome de uma sociedade ideal de igualdade e liberdade. Anarquismo, por sua vez, é o nome da corrente de ideias. O trecho do livro didático não trata da corrente, e as fontes não dizem que os anarquistas defendam a situação descrita por Coelho e Salles.",
            sources: ["pnap-ciencia-politica", "camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "example",
            title: "Situação hipotética: duas notícias no jornal de Campo Sereno",
            text: "Na cidade fictícia de Campo Sereno, um jornal publica duas notícias no mesmo dia. A primeira afirma que um bairro vive em anarquia porque grupos armados disputam o controle das ruas e nenhuma autoridade consegue impor a lei. A segunda relata que uma associação de moradores que se apresenta como anarquista decidiu funcionar sem presidente nem diretoria, com decisões tomadas em assembleia. Com os conceitos da lição, cada notícia leva a uma pergunta diferente: na primeira, se ainda existe uma instância que exerça com exclusividade a força física, no sentido de Coelho e Salles (2015); na segunda, se a proposta recusa o poder e a hierarquia, como na definição de Brown adotada por Mendes (2009). O exemplo mostra como cada conceito organiza a pergunta; não indica se alguma das situações é boa ou ruim.",
            sources: ["pnap-ciencia-politica", "camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As definições de Proudhon, Wieck e Brown chegam ao acervo pela monografia de Mendes (2009), as duas últimas em tradução livre do autor, e não pelas obras originais. Os trechos de Bakunin são curtos e vêm de um texto do próprio autor, que registra a posição dele sem comprová-la. O acervo não traz uma definição aceita por todas as vertentes nem textos de outros autores anarquistas; o anarcocapitalismo não tem fonte no acervo e não é tratado neste módulo.",
          },
        ],
        relatedConcepts: [
          {
            term: "Anti-hierarquia",
            explanation: "Na definição de Brown adotada por Mendes (2009), a defesa de formas mais cooperativas e sem hierarquias de organização econômica, política e social.",
          },
          {
            term: "Monopólio da força",
            explanation: "Na definição de Weber seguida por Coelho e Salles (2015), traço que caracteriza o Estado: o uso legítimo e exclusivo da força física sobre os membros de uma sociedade.",
          },
          {
            term: "Contratualismo",
            explanation: "Segundo Mendes (2009), tradição que parte da necessidade do Estado como mecanismo de organização da sociedade; o anarquismo nega essa necessidade.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Na definição de Brown que Mendes (2009) considera a mais adequada, a que os anarquistas se opõem?",
            options: [
              { id: "a", text: "À ideia de que o poder e a dominação são necessários para a sociedade." },
              { id: "b", text: "Apenas aos governos que não foram eleitos." },
              { id: "c", text: "A qualquer forma de cooperação na economia." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo Brown, citada por Mendes, os anarquistas se opõem à ideia de que o poder e a dominação são necessários e, por isso, defendem formas mais cooperativas e anti-hierárquicas de organização. A alternativa b reduz a crítica a governos não eleitos, o que o trecho não diz; a alternativa c inverte a definição, que defende justamente formas mais cooperativas.",
          },
          {
            id: "q2",
            prompt: "Segundo Coelho e Salles (2015), o que caracteriza uma situação de anarquia?",
            options: [
              { id: "a", text: "A presença de um partido anarquista no governo." },
              { id: "b", text: "A ausência de uma instância que exerça com exclusividade a força física sobre os membros de uma sociedade." },
              { id: "c", text: "A escolha dos governantes por sufrágio universal." },
            ],
            correctOptionId: "b",
            explanation:
              "Os autores usam o termo no quadro da definição de Estado de Weber: sem uma instância com o monopólio da força, não se pode falar, a rigor, em Estado. A alternativa a confunde a situação com o nome da corrente, de que o trecho não trata; a alternativa c descreve uma forma de escolher governantes, sem relação com a definição.",
          },
          {
            id: "q3",
            prompt: "Na leitura de Proudhon feita por Mendes (2009), o que a autoridade, o governo, o poder e o Estado têm em comum?",
            options: [
              { id: "a", text: "São instâncias diferentes, e só o Estado oprime o indivíduo." },
              { id: "b", text: "São formas de cooperação entre iguais." },
              { id: "c", text: "Designam a mesma coisa: as forças que oprimem o indivíduo." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo Mendes, para Proudhon as forças opressoras do indivíduo são a autoridade, o governo, o poder e o Estado, todas designando a mesma coisa. A alternativa a separa o que o autor identifica; a alternativa b atribui a essas forças o papel oposto ao que Proudhon lhes dá.",
          },
          {
            id: "q4",
            prompt: "Por que, para Mendes (2009), o anarquismo se opõe ao contratualismo?",
            options: [
              { id: "a", text: "Porque o contratualismo recusa qualquer forma de acordo entre as pessoas." },
              { id: "b", text: "Porque o contratualismo parte da necessidade do Estado para organizar a sociedade, e o anarquismo nega essa necessidade." },
              { id: "c", text: "Porque o anarquismo defende um soberano com poder absoluto." },
            ],
            correctOptionId: "b",
            explanation:
              "Mendes afirma que o contratualismo pressupõe o Estado como mecanismo de organização da sociedade, enquanto o anarquismo nega essa necessidade e funda nisso a sua teoria. A alternativa a é falsa: o contratualismo se baseia justamente num contrato; a alternativa c descreve o soberano de Hobbes, um contratualista, e não a posição anarquista.",
          },
        ],
      },
      sources: [
        {
          key: "camara-bd-mendes-anarquismo-1917",
          supports:
            "Monografia de especialização de Maurício Matos Mendes (Cefor/Câmara dos Deputados, 2009). Sustenta, como síntese do autor: as diversas definições de anarquismo e a leitura de Proudhon, com a citação sobre autoridade, governo, poder e Estado (p. 14); a definição de Wieck, citada literalmente (p. 14–15); a definição de Brown, adotada pelo autor e citada literalmente (p. 15); a não formação do Estado como base do ideário anarquista (p. 9); e a oposição entre contratualismo e anarquismo, com Hobbes, Locke e Rousseau como autores paradigmáticos do contratualismo (p. 15–16).",
        },
        {
          key: "dominiopublico-bakunin-deus-e-o-estado",
          supports:
            "Texto primário de Mikhail Bakunin (Deus e o Estado), em edição que reproduz a de 1882, com tradução de Plínio Augusto Coelho. Sustenta os trechos citados: a igreja e o Estado como duas ovelhas negras do autor (p. 27) e a projeção de que não haverá necessidade de organização, direção e legislação políticas (p. 23). Pela nota de escopo, registra a posição de um autor anarquista, sem comprová-la, e uma das vertentes do anarquismo.",
        },
        {
          key: "pnap-ciencia-politica",
          supports: "Sustenta a definição de Estado segundo Weber e a de situação de anarquia, como interpretação dos autores (p. 21), e a regra do sufrágio universal, em que todo cidadão tem direito de eleger e ser eleito (p. 116).",
        },
      ],
    },
    {
      slug: "autoridade-legitima-e-ciencia",
      number: 2,
      title: "Bakunin: autoridade legítima, ciência e liberdade",
      objective: "Distinguir, nos trechos de Deus e o Estado reunidos no acervo, a autoridade que Bakunin aceita da que ele rejeita.",
      minutes: 5,
      currentKeys: ["anarquismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição examina uma distinção presente nos trechos de Deus e o Estado, de Mikhail Bakunin, reunidos no acervo: a diferença entre a autoridade que o autor aceita e a que ele rejeita. A edição disponível no portal Domínio Público, do Ministério da Educação, reproduz a de 1882, apresentada por Carlo Cafiero e Elisée Reclus, com tradução de Plínio Augusto Coelho. Por ser um texto do próprio autor, registra a posição dele, sem comprová-la; a lição a descreve, sem avaliá-la.",
        blocks: [
          { type: "heading", text: "Rejeitar toda autoridade?" },
          {
            type: "paragraph",
            text: "Na lição anterior, viu-se que as fontes descrevem o anarquismo como recusa do poder e da dominação. Nos trechos de Bakunin, porém, essa recusa não alcança qualquer autoridade. O próprio autor formula a pergunta e responde:",
            sources: ["dominiopublico-bakunin-deus-e-o-estado"],
          },
          {
            type: "quote",
            text: "Decorre daí que rejeito toda autoridade? Longe de mim este pensamento. Quando se trata de botas, apelo para a autoridade dos sapateiros",
            sourceKey: "dominiopublico-bakunin-deus-e-o-estado",
            locator: "p. 26",
          },
          {
            type: "paragraph",
            text: "O exemplo das botas indica o tipo de autoridade que Bakunin aceita: a de quem conhece um ofício ou um assunto. Nesta lição, chamamos essa forma de autoridade do saber; a expressão é um rótulo de trabalho, que não aparece no texto do autor. O trecho não diz que a pessoa seja obrigada a seguir o sapateiro: o autor fala em apelar para a autoridade dele quando o assunto são botas.",
            sources: ["dominiopublico-bakunin-deus-e-o-estado"],
          },
          { type: "heading", text: "A ciência e o cientista" },
          {
            type: "paragraph",
            text: "Bakunin estende a distinção à ciência: “Reconhecemos a autoridade absoluta da ciência, mas rejeitamos a infalibilidade e a universalidade do cientista.” Infalibilidade e universalidade indicam, aqui, a ideia de que o cientista nunca erra e entende de tudo. O autor separa, assim, o conhecimento que a ciência produz da pessoa que o produz: o primeiro tem autoridade; a segunda não deve ser tratada como alguém acima do erro ou competente em qualquer assunto.",
            sources: ["dominiopublico-bakunin-deus-e-o-estado"],
          },
          {
            type: "definition",
            term: "Autoridade legítima, em Bakunin",
            text: "Nos trechos do acervo, a autoridade que o autor chama de exclusivamente legítima por ser “racional e conforme à liberdade humana”. Fora dela, Bakunin declara “todas as outras autoridades mentirosas, arbitrárias e funestas”; funestas quer dizer nocivas. Os trechos não explicam o que torna uma autoridade racional.",
            sources: ["dominiopublico-bakunin-deus-e-o-estado"],
          },
          { type: "heading", text: "Duas autoridades lado a lado" },
          {
            type: "comparison",
            title: "A autoridade que Bakunin aceita e a que rejeita",
            intro: "Os dois quadros seguem o mesmo roteiro: exemplos do texto, critério do autor e limite do trecho.",
            orderNote: "A ordem segue a dos trechos no texto de Bakunin; não indica preferência.",
            items: [
              {
                label: "Aceita",
                heading: "A autoridade do saber",
                text: "Exemplos do texto: o sapateiro, quando se trata de botas, e a ciência, cuja autoridade o autor chama de absoluta. Critério: o autor só reconhece como legítima a autoridade que considera racional e conforme à liberdade humana. Limite: os trechos não dizem como reconhecer, em cada caso, quem tem esse saber.",
                sources: ["dominiopublico-bakunin-deus-e-o-estado"],
              },
              {
                label: "Rejeita",
                heading: "As demais autoridades",
                text: "Exemplos do texto: a infalibilidade e a universalidade atribuídas ao cientista e, em outra passagem, a igreja e o Estado, que o autor chama de suas duas ovelhas negras. Critério: fora da autoridade legítima, todas as outras seriam mentirosas, arbitrárias e funestas. Limite: os trechos não explicam por que cada uma delas mereceria essas qualificações.",
                sources: ["dominiopublico-bakunin-deus-e-o-estado"],
              },
            ],
          },
          {
            type: "example",
            title: "Situação hipotética: a horta do bairro",
            text: "Na cidade fictícia de Vale Alto, moradores de um bairro criam uma horta num terreno público vazio. Para decidir o que plantar, consultam uma agrônoma, assim como Bakunin diz apelar para a autoridade dos sapateiros quando se trata de botas. Depois, a prefeitura publica uma regra com horários de uso do terreno, e um morador passa a dizer que entende de tudo na horta, inclusive do que nunca estudou. Com a distinção do autor, a pergunta passa a ser se cada uma dessas autoridades é racional e conforme à liberdade humana e se alguma delas reivindica a infalibilidade que Bakunin rejeita. O exemplo mostra como a distinção organiza a discussão; não diz qual resposta é a certa nem se a visão de Bakunin é correta.",
            sources: ["dominiopublico-bakunin-deus-e-o-estado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O acervo reúne apenas cinco trechos curtos de Deus e o Estado, em tradução. Eles não reconstroem o argumento completo do autor, não explicam o que torna uma autoridade racional e não mostram como a distinção se aplicaria a instituições concretas. É a posição de um autor, em uma das vertentes do anarquismo; o acervo não traz respostas de outros autores a ela.",
          },
        ],
        relatedConcepts: [
          {
            term: "Infalibilidade",
            explanation: "Qualidade de quem nunca erra; nos trechos do acervo, Bakunin rejeita a infalibilidade do cientista, embora reconheça a autoridade da ciência.",
          },
          {
            term: "Autoridade do saber",
            explanation: "Rótulo usado nesta lição para a autoridade que Bakunin aceita, como a do sapateiro quando se trata de botas; a expressão não está no texto do autor.",
          },
          {
            term: "Texto primário",
            explanation: "Texto escrito pelo próprio autor de uma corrente, como Deus e o Estado; registra a posição que ele defendia, mas não a comprova.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Como Bakunin responde, nos trechos do acervo, à pergunta sobre rejeitar toda autoridade?",
            options: [
              { id: "a", text: "Diz que rejeita toda autoridade, inclusive a dos especialistas." },
              { id: "b", text: "Diz que, quando se trata de botas, apela para a autoridade dos sapateiros." },
              { id: "c", text: "Diz que aceita qualquer autoridade reconhecida por lei." },
            ],
            correctOptionId: "b",
            explanation:
              "Bakunin pergunta se rejeita toda autoridade e responde: “Longe de mim este pensamento”; quando se trata de botas, apela para a autoridade dos sapateiros. A alternativa a contraria essa resposta. A alternativa c não tem apoio nos trechos: o autor declara mentirosas, arbitrárias e funestas as autoridades que não considera legítimas, sem mencionar a lei como critério.",
          },
          {
            id: "q2",
            prompt: "Na frase de Bakunin sobre a ciência, o que ele rejeita?",
            options: [
              { id: "a", text: "A autoridade absoluta da ciência." },
              { id: "b", text: "Todo conhecimento produzido por especialistas." },
              { id: "c", text: "A infalibilidade e a universalidade do cientista." },
            ],
            correctOptionId: "c",
            explanation:
              "O autor reconhece a autoridade absoluta da ciência, mas rejeita a infalibilidade e a universalidade do cientista, isto é, a ideia de que ele nunca erra e entende de tudo. A alternativa a inverte a frase; a alternativa b generaliza a rejeição para todo conhecimento, o que o trecho não faz.",
          },
          {
            id: "q3",
            prompt: "Segundo os trechos, que critério torna uma autoridade legítima para Bakunin?",
            options: [
              { id: "a", text: "Ser racional e conforme à liberdade humana." },
              { id: "b", text: "Ser escolhida pela maioria em votação." },
              { id: "c", text: "Ser exercida pela igreja ou pelo Estado." },
            ],
            correctOptionId: "a",
            explanation:
              "Bakunin chama de exclusivamente legítima a autoridade racional e conforme à liberdade humana e declara as demais mentirosas, arbitrárias e funestas. A alternativa b não aparece nos trechos como critério; a alternativa c contraria o texto, em que a igreja e o Estado são chamados de duas ovelhas negras do autor.",
          },
        ],
      },
      sources: [
        {
          key: "dominiopublico-bakunin-deus-e-o-estado",
          supports:
            "Texto primário de Mikhail Bakunin (Deus e o Estado), em edição que reproduz a de 1882, apresentada por Carlo Cafiero e Elisée Reclus, com tradução de Plínio Augusto Coelho. Sustenta os trechos citados: não rejeita toda autoridade e apela para a autoridade dos sapateiros (p. 26); reconhece a autoridade absoluta da ciência e rejeita a infalibilidade e a universalidade do cientista (p. 27); considera exclusivamente legítima a autoridade racional e conforme à liberdade humana e declara as demais mentirosas, arbitrárias e funestas (p. 27); chama a igreja e o Estado de suas duas ovelhas negras (p. 27). Pela nota de escopo, registra a posição de um autor, sem comprová-la, e uma das vertentes do anarquismo.",
        },
      ],
    },
    {
      slug: "federalismo-mutualismo-e-contrato",
      number: 3,
      title: "Proudhon: federalismo, mutualismo e contrato",
      objective: "Comparar o contrato social dos autores contratualistas, na síntese de Mendes (2009), com o contrato livre e a federação atribuídos a Proudhon.",
      minutes: 7,
      currentKeys: ["anarquismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Se o anarquismo recusa o Estado, como organizar a vida em comum? Esta lição apresenta a resposta que Mendes (2009) encontra em Pierre-Joseph Proudhon, lido por dois comentadores, Francisco Trindade e Piozzi, e a compara com o contrato social de Hobbes, Locke e Rousseau, também na síntese de Mendes. A lição descreve essas interpretações, sem avaliá-las.",
        blocks: [
          { type: "heading", text: "Dois princípios" },
          {
            type: "paragraph",
            text: "Segundo Mendes (2009), o professor português Francisco Trindade vê dois princípios na base do ideário da anarquia em Proudhon: a luta contra a autoridade, “sob a sua forma política, econômica e moral”, chamada de princípio negativo, e a luta pela liberdade e pelo bem-estar, chamada de princípio positivo. Na mesma leitura, o regime da autoridade se exprime pela centralização, no plano político, e pela exploração e pela concorrência, no plano econômico. Seria preciso destruir a autoridade e, a partir daí, edificar uma sociedade de liberdade e de bem-estar: liberdade política por meio do federalismo e liberdade econômica por meio do mutualismo.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "definition",
            term: "Mutualismo",
            text: "Segundo nota de Mendes (2009), a proposta de Proudhon de uma gestão descentralizada da economia, com companhias obreiras, isto é, de trabalhadores, que atuariam de forma federada pela troca mútua de produtos e serviços; os trabalhadores participariam da propriedade e da direção da empresa. Mendes registra que o conceito e os limites do mutualismo estão entre os pontos mais debatidos e controversos da obra de Proudhon.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          { type: "heading", text: "A economia no lugar do governo" },
          {
            type: "paragraph",
            text: "Para Trindade, ainda segundo Mendes, o principal problema a resolver, em Proudhon, é o econômico: “O Estado político deve desaparecer.” A comentadora Piozzi, também citada por Mendes, segue a mesma linha: para Proudhon, ordem e liberdade não viriam da mudança das formas políticas, mas de uma reorganização da economia que, “ao reconciliar interesses, torna leis e magistrados desnecessários”.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "paragraph",
            text: "Mendes ressalva que a ausência do Estado não significa, para Proudhon, que as pessoas viveriam sem um instrumento para organizar suas relações. A lei autoritária representada pelo Estado seria substituída pelo contrato concebido livremente, por uma vontade livre, por meio do sistema federativo.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "definition",
            term: "Federalismo, em Proudhon",
            text: "Na leitura de Piozzi citada por Mendes (2009), a forma política que Proudhon propõe para inibir o arbítrio: “Num sistema horizontal, que liga os indivíduos às comunas e as comunas à federação, cada membro adquire o direito – e o dever – de dirigir o organismo social”. O trecho não define comuna; pela estrutura descrita, ela fica entre os indivíduos e a federação.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          { type: "heading", text: "Dois tipos de contrato" },
          {
            type: "comparison",
            title: "O contrato social em quatro autores, na síntese de Mendes (2009)",
            intro:
              "Mendes resume três teóricos do contrato social, apoiado em comentadores como Norberto Bobbio e os autores reunidos por Francisco Weffort, e os compara a Proudhon. Os quadros seguem o mesmo roteiro: ponto de partida, pacto e poder resultante.",
            orderNote: "A ordem segue a exposição de Mendes; não indica preferência.",
            items: [
              {
                label: "Hobbes",
                heading: "Pacto de submissão",
                text: "Ponto de partida: no estado de natureza, todos seriam inimigos uns dos outros e viveriam em guerra permanente. Pacto: os indivíduos alienam, em conjunto, todos os seus direitos a um poder soberano. Poder resultante: o Estado soberano, com poder absoluto, que só admite como limite a defesa da própria vida pelo súdito.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
              {
                label: "Locke",
                heading: "Pacto de consentimento",
                text: "Ponto de partida: direitos naturais, como a vida, a liberdade e a propriedade, anteriores e superiores ao Estado. Pacto: os homens concordam livremente em formar a sociedade civil para preservar esses direitos. Poder resultante: limitado; se o Estado atenta contra o direito de propriedade, surge o direito de resistir a ele.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
              {
                label: "Rousseau",
                heading: "Vontade geral",
                text: "Ponto de partida: a igualdade perdida com a instituição da propriedade privada. Pacto: cada indivíduo entregaria todos os seus direitos à comunidade, e o Estado resultaria da vontade geral. Poder resultante: ilimitado e absoluto; se o governo não corresponder aos anseios populares, o povo pode substituí-lo, refazendo o contrato.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
              {
                label: "Proudhon",
                heading: "Contrato livre",
                text: "Ponto de partida: a recusa da lei autoritária do Estado. Pacto: um contrato livremente debatido, individualmente consentido e assinado por todos os que participam. Poder resultante: nenhum poder separado dos indivíduos; segundo Mendes, o Estado, para Proudhon, é a federação de indivíduos livres.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "Mendes usa essa comparação para formular uma pergunta. Ele adota como premissa que o Estado brasileiro das duas primeiras décadas do século XX era uma República fundada num contrato social constitucionalizado e indaga “como é possível a um anarquista agir em face destes limites, dos quais a legislação é a principal expressão, sem que esteja em permanente contradição com os princípios da sua filosofia?” A resposta do autor, que passa pela atuação nos sindicatos, é tema da quinta lição deste módulo.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "example",
            title: "Situação hipotética: a cooperativa de Vale Alto",
            text: "Na cidade fictícia de Vale Alto, artesãos criam uma cooperativa e discutem as regras de funcionamento. Uma proposta prevê um estatuto debatido e assinado por cada associado, com trocas de produtos entre oficinas que se organizam em federação; outra prevê uma diretoria com poder de decidir por todos, sem consulta. As ideias da lição organizam a discussão: a primeira proposta se aproxima do contrato livre e do mutualismo que Mendes (2009) atribui a Proudhon; a segunda, de um pacto em que os membros transferem poder a uma instância separada deles, como nos contratualistas. O exemplo mostra como os conceitos organizam a pergunta; não indica qual proposta é melhor nem se a cooperativa funcionaria.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Proudhon, Hobbes, Locke e Rousseau chegam ao acervo por resumos de comentadores, como Trindade, Piozzi, Bobbio e os autores reunidos por Weffort, feitos na monografia de Mendes (2009); as obras originais não estão no acervo. Mendes avisa que não aprofunda a discussão sobre a paternidade da doutrina anarquista nem o modelo de Estado de cada contratualista. As fontes não descrevem experiências concretas de federações ou de companhias organizadas segundo essas ideias.",
          },
        ],
        relatedConcepts: [
          {
            term: "Princípio negativo e princípio positivo",
            explanation:
              "Na leitura de Trindade citada por Mendes (2009), os dois princípios do ideário de Proudhon: a luta contra a autoridade e a luta pela liberdade e pelo bem-estar.",
          },
          {
            term: "Contrato comutativo",
            explanation:
              "Na citação de Proudhon reproduzida por Mendes (2009), a natureza do contrato social que ele propõe: baseado em trocas, ele não só deixa o contratante livre como aumenta a sua liberdade.",
          },
          {
            term: "Estado de natureza",
            explanation: "Na síntese de Mendes (2009), a situação anterior ao contrato social; em Hobbes, uma guerra de todos contra todos.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Na leitura de Trindade citada por Mendes (2009), quais são os dois princípios do ideário anarquista em Proudhon?",
            options: [
              { id: "a", text: "A luta contra a autoridade, chamada de princípio negativo, e a luta pela liberdade e pelo bem-estar, chamada de princípio positivo." },
              { id: "b", text: "A centralização política e a livre concorrência." },
              { id: "c", text: "A conquista do Estado e a ditadura do proletariado." },
            ],
            correctOptionId: "a",
            explanation:
              "Trindade, citado por Mendes, identifica esses dois princípios como a essência do pensamento de Proudhon. A alternativa b inverte o sentido: centralização e concorrência são justamente expressões do regime da autoridade que Proudhon quer destruir. A alternativa c descreve a tendência comunista, tema da próxima lição.",
          },
          {
            id: "q2",
            prompt: "Segundo a síntese de Mendes, o que substituiria a lei autoritária do Estado em Proudhon?",
            options: [
              { id: "a", text: "Um soberano escolhido por todos os cidadãos." },
              { id: "b", text: "O contrato concebido livremente, por meio do sistema federativo." },
              { id: "c", text: "Um parlamento eleito por sufrágio universal." },
            ],
            correctOptionId: "b",
            explanation:
              "Mendes afirma que, para Proudhon, a ausência do Estado não significa viver sem um instrumento que organize as relações: a lei autoritária seria substituída pelo contrato livre, por meio da federação. A alternativa a lembra o soberano dos contratualistas; a alternativa c mantém a lei produzida por um poder separado dos indivíduos, o que Proudhon recusa.",
          },
          {
            id: "q3",
            prompt: "Na comparação feita por Mendes, que autor descreve um pacto em que os indivíduos alienam todos os direitos a um soberano com poder absoluto?",
            options: [
              { id: "a", text: "Locke." },
              { id: "b", text: "Proudhon." },
              { id: "c", text: "Hobbes." },
            ],
            correctOptionId: "c",
            explanation:
              "Na síntese de Mendes, em Hobbes os indivíduos alienam todos os seus direitos a um poder soberano, que só admite como limite a defesa da própria vida. Em Locke, o pacto é de consentimento e o poder do Estado é limitado; em Proudhon, o contrato é livre e não cria um poder separado dos indivíduos.",
          },
          {
            id: "q4",
            prompt: "O que é o mutualismo, na nota de Mendes sobre Proudhon?",
            options: [
              { id: "a", text: "As sociedades de ajuda mútua que, no Brasil, protegiam seus associados na falta de previdência pública." },
              { id: "b", text: "Uma gestão descentralizada da economia, com companhias de trabalhadores federadas que trocam produtos e serviços." },
              { id: "c", text: "A estatização das empresas sob o controle do proletariado." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo a nota de Mendes, o mutualismo de Proudhon se baseava na gestão descentralizada da economia, com companhias obreiras federadas pela troca mútua de produtos e serviços. As sociedades mútuas da alternativa a aparecem em outra passagem de Mendes, como associações brasileiras do período, e não correspondem ao conceito de Proudhon; a alternativa c descreve a centralização da produção pelo Estado, que o mutualismo recusa.",
          },
        ],
      },
      sources: [
        {
          key: "camara-bd-mendes-anarquismo-1917",
          supports:
            "Sustenta, como síntese do autor a partir de comentadores: os princípios negativo e positivo, a centralização, a exploração e a concorrência como expressões do regime da autoridade e o federalismo e o mutualismo como caminhos da liberdade, com citação de Trindade (p. 20); a nota sobre o mutualismo (p. 20); o problema econômico e o desaparecimento do Estado político, com citações de Trindade e Piozzi (p. 20–21); o contrato livre e o sistema federativo, com a citação de Piozzi (p. 21); o contrato social de Proudhon como contrato comutativo e o Estado como federação de indivíduos livres (p. 22); a síntese de Hobbes, Locke e Rousseau, apoiada em Bobbio e em comentadores reunidos por Weffort (p. 16–19); e a pergunta do autor sobre a ação anarquista nos limites do Estado contratual, citada literalmente (p. 19). A menção às sociedades mútuas, usada numa alternativa da verificação, está na p. 27.",
        },
      ],
    },
    {
      slug: "anarquistas-e-comunistas",
      number: 4,
      title: "Anarquistas e comunistas: o Estado e a organização",
      objective: "Comparar as posições de anarquistas e comunistas sobre o Estado, a organização e a ação política, segundo as fontes do acervo.",
      minutes: 6,
      currentKeys: ["anarquismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Segundo Mendes (2009), anarquistas e comunistas tinham um ponto em comum: “a superação do Estado burguês e capitalista”. Esta lição mostra em que eles divergiam, com base na monografia de Mendes, que reproduz a descrição de Sferra (1987), num trecho de Marx e Engels e nos livros didáticos de Coelho (2014) e de Coelho e Salles (2015). A lição descreve as posições, sem avaliá-las.",
        blocks: [
          { type: "heading", text: "Um objetivo comum, caminhos diferentes" },
          {
            type: "paragraph",
            text: "Para Mendes, as duas correntes tinham profundas divergências sobre como superar esse Estado e como organizar a sociedade seguinte; essas diferenças marcavam a condução das ações políticas e, muitas vezes, a disputa pela direção de setores sociais, como o movimento operário brasileiro. O autor se apoia em Sferra (1987), para quem os movimentos proletários do fim do século XIX e do começo do século XX queriam resistir ao capitalismo e superá-lo, mas eram radicalmente diferentes nas propostas de ação política.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "comparison",
            title: "Duas tendências no movimento operário, segundo Sferra (1987)",
            intro: "Mendes (2009) reproduz a descrição de Sferra. Os quadros seguem o mesmo roteiro: organização, caminho e Estado.",
            orderNote: "A ordem segue a exposição de Sferra citada por Mendes; não indica preferência.",
            items: [
              {
                label: "Centralista (comunista)",
                heading: "Partido e conquista do Estado",
                text: "Organização: a classe trabalhadora, “organizada e disciplinada em um partido revolucionário”, sob a direção de um grupo de vanguarda. Caminho: desenvolver a consciência e a organização da classe. Estado: a classe lutaria pelo poder político e se apoderaria do Estado, implantando um novo Estado, baseado no poder da classe trabalhadora.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
              {
                label: "Federalista (anarquista)",
                heading: "Liberdade e associação livre",
                text: "Organização: contrária a toda direção central e unificada do movimento dos trabalhadores, nacional ou local. Caminho: o despertar da liberdade e a agitação das massas, deixando a indivíduos ou grupos a tarefa de criar uma nova ordem social baseada na associação livre. Estado: segundo Mendes, mesmo apropriado pelo proletariado, o Estado manteria sua condição de opressor e deveria ser substituído pela federação livre.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
            ],
          },
          { type: "heading", text: "O Estado na transição" },
          {
            type: "paragraph",
            text: "A divergência mais profunda, segundo Mendes, dizia respeito ao Estado. Em nota, o autor a resume: o Estado era “considerado possível meio de superação do capitalismo pelos comunistas, se controlado pelo proletariado, e considerado meio de opressão pelos anarquistas, independentemente de quem o controlasse”. Mendes toma como parâmetro o comunismo de Marx da época da Primeira Internacional, entre 1864 e 1876.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "paragraph",
            text: "Do lado comunista, o Manifesto do Partido Comunista, de Marx e Engels, afirma que o proletariado utilizará sua supremacia política para “centralizar todos os instrumentos de produção nas mãos do Estado”. Segundo Coelho e Salles (2015), essa seria uma fase de transição: quando as classes fossem abolidas, “o próprio Estado deixaria de existir”. Do lado anarquista, Mendes registra que seria necessária a destruição completa do Estado existente e sua substituição pela federação livre. Em nota, ele cita, por meio de uma obra de Daniel Guérin, a explicação de Bakunin, de 1868, para não ser comunista:",
            sources: ["dominiopublico-manifesto-comunista", "pnap-ciencia-politica", "camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "quote",
            text: "concentra e faz absorver todas as potencialidades do Estado, porque conduz necessariamente à centralização da propriedade nas mãos do Estado, enquanto eu defendo a abolição do Estado",
            sourceKey: "camara-bd-mendes-anarquismo-1917",
            locator: "p. 23",
          },
          { type: "heading", text: "Críticas e convivência" },
          {
            type: "paragraph",
            text: "O acervo registra também uma crítica no sentido inverso. Coelho (2014) reproduz, em espanhol, um trecho em que Lênin, que comandou o Estado soviético depois da revolução de 1917 na Rússia, chama de utopia absurda supor que se possa passar do capitalismo ao socialismo sem coerção e sem ditadura e qualifica essa ideia como um absurdo democrático-pequeno-burguês e anarquista. O acervo não traz respostas de autores anarquistas a essa crítica.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "No Brasil, segundo Mendes, as duas concepções atuaram “ora em conjunto na condução das lutas operárias, ora em disputa pela hegemonia do movimento operário”, isto é, pela direção dele. Como os anarquistas atuaram nos sindicatos é tema da próxima lição.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "example",
            title: "Situação hipotética: a assembleia da fábrica de Porto Lindo",
            text: "Na cidade fictícia de Porto Lindo, no começo do século XX, operários de uma fábrica discutem como enfrentar os patrões. Um grupo propõe filiar-se a um partido que dirija a luta em escala nacional e, se possível, conquiste o Estado; outro propõe que cada associação decida sozinha, sem receber instruções de um centro, e que a meta seja substituir o Estado por uma federação livre. Com as tendências descritas por Sferra, citada por Mendes (2009), a discussão ganha uma pergunta precisa: que papel cada proposta dá ao Estado e a uma direção central? O exemplo organiza a discussão; não indica qual caminho é o certo nem reproduz um episódio real.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As posições chegam ao acervo por intermediários: Sferra e Guérin, citados por Mendes (2009); o Manifesto, em tradução do portal Domínio Público; e Lênin, em trecho em espanhol reproduzido por Coelho (2014). O acervo não traz respostas anarquistas à crítica de Lênin nem descreve como as duas correntes conviveram em outros países. O módulo Comunismo trata das ideias de Marx e dos regimes comunistas.",
          },
        ],
        relatedConcepts: [
          {
            term: "Federação livre",
            explanation: "Segundo Mendes (2009), a forma de organização que, para os anarquistas, deveria substituir o Estado destruído.",
          },
          {
            term: "Vanguarda",
            explanation:
              "Na descrição de Sferra citada por Mendes (2009), o grupo que, na tendência comunista, dirigiria a classe trabalhadora com uma compreensão clara da missão histórica do proletariado.",
          },
          {
            term: "Hegemonia",
            explanation: "Palavra usada por Mendes (2009) para a direção de setores sociais, como o movimento operário, disputada por anarquistas e comunistas.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Mendes (2009), que ponto anarquistas e comunistas tinham em comum?",
            options: [
              { id: "a", text: "A defesa de um partido revolucionário único." },
              { id: "b", text: "A manutenção do Estado depois da revolução." },
              { id: "c", text: "A superação do Estado burguês e capitalista." },
            ],
            correctOptionId: "c",
            explanation:
              "Mendes afirma que as duas correntes tinham como ponto comum a superação do Estado burguês e capitalista, mas divergiam profundamente sobre como fazê-lo. A alternativa a descreve só a tendência comunista; a alternativa b contraria tanto os anarquistas, que querem destruir o Estado, quanto a perspectiva de Marx de que o Estado deixaria de existir.",
          },
          {
            id: "q2",
            prompt: "Na tendência federalista descrita por Sferra, como deveria ser a direção do movimento dos trabalhadores?",
            options: [
              { id: "a", text: "Centralizada num partido de vanguarda." },
              { id: "b", text: "Sem direção central e unificada, nacional ou local." },
              { id: "c", text: "Subordinada a um governo eleito." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo Sferra, citada por Mendes, a tendência anarquista e federalista era contrária a toda direção central e unificada do movimento. A alternativa a descreve a tendência centralista, ou comunista; a alternativa c não aparece nas fontes como proposta de nenhuma das duas tendências.",
          },
          {
            id: "q3",
            prompt: "Na nota em que Mendes resume a divergência, como cada corrente via o Estado?",
            options: [
              { id: "a", text: "Para os comunistas, o Estado controlado pelo proletariado seria meio de superar o capitalismo; para os anarquistas, seria opressão, independentemente de quem o controlasse." },
              { id: "b", text: "Para as duas correntes, o Estado deveria ser destruído imediatamente." },
              { id: "c", text: "Os anarquistas aceitavam o Estado, desde que fosse controlado por eles." },
            ],
            correctOptionId: "a",
            explanation:
              "Esse é o resumo de Mendes. A alternativa b ignora a fase de transição em que, para os comunistas, o proletariado usaria o Estado; a alternativa c contraria a posição anarquista registrada por Mendes, para quem o Estado manteria a condição de opressor mesmo apropriado pelo proletariado.",
          },
          {
            id: "q4",
            prompt: "Que crítica ao anarquismo Coelho (2014) reproduz?",
            options: [
              { id: "a", text: "A de Marx, para quem o Estado deveria continuar existindo depois de abolidas as classes." },
              { id: "b", text: "A de Lênin, para quem seria utopia absurda passar do capitalismo ao socialismo sem coerção e sem ditadura." },
              { id: "c", text: "A de Sferra, para quem os anarquistas defendiam um partido de vanguarda." },
            ],
            correctOptionId: "b",
            explanation:
              "Coelho reproduz, em espanhol, o trecho de Lênin que qualifica essa ideia como absurdo democrático-pequeno-burguês e anarquista. A alternativa a contraria Coelho e Salles (2015), segundo os quais, para Marx, o Estado deixaria de existir com o fim das classes; a alternativa c inverte a descrição de Sferra, que associa a vanguarda à tendência comunista.",
          },
        ],
      },
      sources: [
        {
          key: "camara-bd-mendes-anarquismo-1917",
          supports:
            "Sustenta, como síntese do autor apoiada em Sferra (1987): o ponto comum e as divergências entre comunistas e anarquistas e as duas tendências, centralista e federalista, com citações (p. 23–24); a nota sobre o papel do Estado para cada corrente e o parâmetro do comunismo de Marx da Primeira Internacional (p. 23); a citação de Bakunin por meio de Guérin (p. 23); a destruição do Estado e a federação livre para os anarquistas (p. 24); e a atuação conjunta ou em disputa das duas concepções no Brasil, citada literalmente (p. 25).",
        },
        {
          key: "dominiopublico-manifesto-comunista",
          supports:
            "Texto programático de Marx e Engels; sustenta a citação de que o proletariado utilizará sua supremacia política para centralizar os instrumentos de produção nas mãos do Estado (seção Proletários e Comunistas). Registra o que os autores defendiam, sem comprovar as teses.",
        },
        {
          key: "pnap-ciencia-politica",
          supports: "Sustenta, como interpretação dos autores, o socialismo como fase de transição e o fim do Estado quando as classes fossem abolidas, citado literalmente (p. 65–66).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta o trecho de Lênin reproduzido em espanhol sobre a passagem ao socialismo sem coerção nem ditadura e o comando do Estado soviético depois da revolução de 1917 (p. 56).",
        },
      ],
    },
    {
      slug: "anarcossindicalismo-e-anarcocomunismo",
      number: 5,
      title: "Anarcossindicalismo e anarcocomunismo: sindicatos e greve",
      objective: "Diferenciar anarcossindicalistas e anarcocomunistas quanto ao papel dos sindicatos e ao uso da greve, segundo as fontes reunidas por Mendes (2009).",
      minutes: 6,
      currentKeys: ["anarquismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Se o anarquismo recusa o Estado, como atuar em sindicatos, que representam trabalhadores dentro de um Estado organizado? Esta lição mostra como Mendes (2009), com base em Sferra (1987) e Toledo (2007), descreve duas faces do anarquismo no movimento operário, o anarcossindicalismo e o anarcocomunismo, e a presença anarquista nos sindicatos brasileiros. A lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Um dilema para os anarquistas" },
          {
            type: "paragraph",
            text: "Mendes (2009) formula o problema assim: como o anarquismo enfrentou, no Brasil, a contradição entre organizar um sindicato, instrumento de representação de classe no interior de um Estado organizado, e os fundamentos de sua visão política? Para o autor, “A atuação no movimento operário e nas organizações sindicais divide os anarquistas.” Ele lembra, com Toledo (2007), que no Brasil do fim do século XIX e do início do século XX “o Estado era sentido pelos trabalhadores quase que exclusivamente como fonte de opressão”.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "comparison",
            title: "Duas faces do anarquismo no movimento operário",
            intro: "Mendes reproduz a descrição de Sferra (1987). Os quadros seguem o mesmo roteiro: organização e greve.",
            orderNote: "A ordem segue a exposição de Mendes; não indica preferência.",
            items: [
              {
                label: "Anarcossindicalistas",
                heading: "O sindicato como escola de luta",
                text: "Organização: as associações criadas para defender os interesses dos trabalhadores fariam com que eles adquirissem consciência da repressão e se acostumassem à luta coletiva e à solidariedade; ainda assim, defendiam organizações estritamente anarquistas dentro e fora dos sindicatos. Greve: fazer propaganda educativa e organizar associações de resistência para conquistar direitos, mesmo parciais, que levassem o operariado a compreender seu papel social.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
              {
                label: "Anarcocomunistas",
                heading: "Pequenos grupos e greve geral",
                text: "Organização: pequenos grupos, formados sob a influência dos “impulsos naturais até a solidariedade e a ajuda mútua”; segundo Sferra, não davam importância à liberdade individual, mas à liberdade coletiva desses grupos, que construiriam por si mesmos a nova sociedade. Greve: negavam a greve parcial como caminho para a greve geral; para eles, “A única greve destinada à conquista de seus direitos é a greve geral revolucionária e expropriadora.”",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
            ],
          },
          {
            type: "definition",
            term: "Greve geral revolucionária",
            text: "Para os anarcocomunistas, segundo Sferra citada por Mendes (2009), a greve entendida como insurreição popular, rebelião aberta e constante de todos os oprimidos contra todas as formas de dominação, inclusive as que os prendem à moral, à religião e ao capitalismo. A greve parcial, embora justificável, apenas minoraria as condições da classe trabalhadora, sem conduzir à revolução.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          { type: "heading", text: "Quem estava nos sindicatos" },
          {
            type: "paragraph",
            text: "Os sindicatos não eram só dos anarquistas. Segundo Mendes, neles atuavam também socialistas, sindicalistas revolucionários e trabalhadores sem ligação com correntes políticas, interessados em resolver problemas econômicos e melhorar suas condições de trabalho e de vida. Para Toledo (2007), citada por Mendes, o ingresso dos anarquistas no movimento operário nas duas primeiras décadas do século XX muitas vezes tinha caráter apenas tático: servia para difundir suas ideias ou para deter o avanço de socialistas e de outras tendências. Mendes usa como sinal desse caráter tático um artigo de 1912 de Gigi Damiani, citado por Toledo:",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "quote",
            text: "No sindicato tem lugar para todo mundo: quem paga as quotas e faz greve quando há ordem é sempre um bom companheiro, mesmo se é nacionalista e católico.",
            sourceKey: "camara-bd-mendes-anarquismo-1917",
            locator: "p. 26",
          },
          { type: "heading", text: "Uma experiência plural" },
          {
            type: "paragraph",
            text: "Mendes conclui que ver a intervenção anarquista no movimento operário como ação tática, dentro de uma estratégia de ampliar os espaços de disputa política, limita as contradições entre os fundamentos do anarquismo e a realidade em que o movimento estava inserido. Ele acrescenta que a experiência brasileira do sindicalismo revolucionário só encontra paralelo na da França e surgiu da prática sindical de militantes de diferentes tendências; por isso, não pode ser reduzida ao anarquismo. Os anarquistas atuavam também na educação, na cultura e em sociedades de ajuda mútua.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "example",
            title: "Situação hipotética: a assembleia dos tecelões de Vale do Sabiá",
            text: "Na cidade fictícia de Vale do Sabiá, no começo do século XX, um sindicato de tecelões discute o próximo passo. Uma corrente propõe uma greve pela jornada de oito horas, para conquistar esse direito e mostrar aos trabalhadores a força da organização; outra recusa greves parciais e defende preparar uma greve geral. Com as categorias de Sferra, citada por Mendes (2009), a primeira proposta se aproxima da estratégia anarcossindicalista de conquistar direitos parciais como forma de educar o operariado; a segunda, da visão anarcocomunista da greve geral revolucionária. O exemplo mostra como as categorias organizam a discussão; não diz qual proposta teria mais apoio nem qual é a certa.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As duas correntes são descritas por Sferra (1987) e Toledo (2007) por meio da monografia de Mendes (2009); o acervo não traz textos de militantes anarcossindicalistas ou anarcocomunistas, além do trecho de Damiani citado por Toledo. Mendes observa que Sferra não se refere expressamente ao movimento operário brasileiro. As fontes não informam quantos sindicatos seguiam cada orientação.",
          },
        ],
        relatedConcepts: [
          {
            term: "Sindicalismo revolucionário",
            explanation:
              "Segundo Mendes (2009), experiência que, no Brasil, surgiu da prática sindical de militantes de diferentes tendências e que, por isso, não se reduz ao anarquismo.",
          },
          {
            term: "Ajuda mútua",
            explanation:
              "Na descrição de Sferra citada por Mendes (2009), um dos impulsos naturais que, para os anarcocomunistas, levariam pequenos grupos a construir por si mesmos a nova sociedade.",
          },
          {
            term: "Greve parcial",
            explanation: "Greve por direitos limitados; segundo Sferra, os anarcocomunistas a consideravam justificável, mas incapaz de conduzir à revolução.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Para os anarcossindicalistas, segundo Sferra citada por Mendes (2009), qual era o papel das associações de trabalhadores?",
            options: [
              { id: "a", text: "Fazer os trabalhadores adquirirem consciência da repressão e se acostumarem à luta coletiva e à solidariedade." },
              { id: "b", text: "Substituir os partidos na disputa por cargos no governo." },
              { id: "c", text: "Recusar qualquer greve parcial." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo Sferra, os anarcossindicalistas viam nas associações de defesa dos trabalhadores um meio de formar consciência e hábito de luta coletiva. A alternativa b não aparece nas fontes; a alternativa c descreve a posição dos anarcocomunistas, que negavam a greve parcial como caminho para a greve geral.",
          },
          {
            id: "q2",
            prompt: "Que tipo de greve os anarcocomunistas consideravam a única destinada à conquista de seus direitos?",
            options: [
              { id: "a", text: "A greve parcial por salários e jornada." },
              { id: "b", text: "A greve de uma categoria, negociada com o Estado." },
              { id: "c", text: "A greve geral revolucionária e expropriadora." },
            ],
            correctOptionId: "c",
            explanation:
              "Para os anarcocomunistas, segundo Sferra, só a greve geral revolucionária e expropriadora levaria à conquista de seus direitos; a greve parcial, da alternativa a, seria justificável, mas apenas minoraria as condições da classe trabalhadora. A alternativa b supõe uma negociação com o Estado que as fontes não atribuem a essa corrente.",
          },
          {
            id: "q3",
            prompt: "Segundo Toledo, citada por Mendes, como era muitas vezes o ingresso dos anarquistas no movimento operário?",
            options: [
              { id: "a", text: "Exclusivo: só anarquistas atuavam nos sindicatos." },
              { id: "b", text: "Proibido pelos próprios anarquistas." },
              { id: "c", text: "Tático: servia para difundir suas ideias ou deter o avanço de outras tendências." },
            ],
            correctOptionId: "c",
            explanation:
              "Toledo afirma que esse ingresso muitas vezes tinha caráter apenas tático. A alternativa a contraria Mendes, que registra socialistas, sindicalistas revolucionários e trabalhadores sem filiação nos sindicatos; a alternativa b é desmentida pela própria atuação anarquista nos sindicatos, que as fontes descrevem.",
          },
          {
            id: "q4",
            prompt: "Por que, para Mendes, o sindicalismo revolucionário no Brasil não pode ser reduzido ao anarquismo?",
            options: [
              { id: "a", text: "Porque surgiu da prática sindical de militantes de diferentes tendências políticas." },
              { id: "b", text: "Porque foi criado por uma lei do governo federal." },
              { id: "c", text: "Porque os anarquistas se recusavam a participar de qualquer sindicato." },
            ],
            correctOptionId: "a",
            explanation:
              "Mendes afirma que essa experiência, que só encontra paralelo na da França, surgiu da prática sindical envolvendo militantes de diferentes tendências. A alternativa b não tem apoio nas fontes; a alternativa c contraria o relato de Mendes sobre a presença anarquista nos sindicatos.",
          },
        ],
      },
      sources: [
        {
          key: "camara-bd-mendes-anarquismo-1917",
          supports:
            "Sustenta, como síntese do autor a partir de Sferra (1987) e Toledo (2007): o dilema entre organizar sindicatos e os fundamentos anarquistas e a divisão dos anarquistas, citada literalmente, com a citação de Toledo sobre o Estado como fonte de opressão (p. 25); as posições de anarcossindicalistas e anarcocomunistas e a greve geral revolucionária, com citações de Sferra (p. 25–26); a presença de outras correntes nos sindicatos, o caráter tático da atuação anarquista e o trecho de Damiani, citado literalmente (p. 26); e a conclusão do autor, o paralelo com a França e a atuação anarquista na educação, na cultura e nas sociedades mútuas (p. 27).",
        },
      ],
    },
    {
      slug: "experiencia-no-brasil-e-debates",
      number: 6,
      title: "Anarquismos no Brasil: a experiência operária e as greves de 1917",
      objective:
        "Relacionar a presença anarquista no movimento operário brasileiro ao contexto de 1917 e reconhecer o debate entre historiadores sobre o caráter das greves.",
      minutes: 7,
      currentKeys: ["anarquismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata da experiência anarquista no Brasil no começo do século XX, com foco no ano de 1917. As fontes são a monografia de Mendes (2009), publicada pela Câmara dos Deputados, que reúne historiadores do período, e o livro didático de Coelho (2014). Como os historiadores não concordam sobre o caráter das greves de 1917, a lição apresenta as interpretações lado a lado, sem escolher entre elas.",
        blocks: [
          { type: "heading", text: "Imigrantes e sindicatos" },
          {
            type: "paragraph",
            text: "Segundo Mendes (2009), a ação política anarquista no Brasil começou ainda no final do século XIX e teve intensa atividade na primeira década do século XX. A partir de 1907, sob repressão intensa, o movimento apresentou algum declínio, embora diversas greves tenham ocorrido; só a partir de 1914 a massa operária deu sinais de retomada, com as grandes greves de 1917. Para Mendes, a presença anarquista no movimento sindical, que no Brasil ficou conhecida como anarcossindicalismo, foi essencial para a organização dos trabalhadores brasileiros e imigrantes.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "paragraph",
            text: "Os imigrantes tinham peso nessa história. Mendes cita o historiador Edgard Carone, para quem, já no fim do Império, o elemento estrangeiro predominava, em número e em ideias, entre os operários. Na leitura de Carone, o movimento operário foi predominantemente anarquista até os anos 1920, em grande parte pela origem espanhola, italiana e portuguesa dos imigrantes, que traziam tendências libertárias mais arraigadas em seus países do que o marxismo.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          { type: "heading", text: "1917: carestia, guerra e greves" },
          {
            type: "paragraph",
            text: "Mendes escolhe o ano de 1917 por reunir três aspectos. O primeiro é a carestia: com a Primeira Guerra Mundial, o Brasil passou a exportar alimentos para a chamada Tríplice Entente, o que, sobretudo a partir de 1915, reduziu a oferta interna, elevou os preços e provocou desabastecimento. O segundo é a retomada do movimento operário, com a reorganização da Confederação Operária de São Paulo e, segundo Carone, o impacto da Revolução Russa. O terceiro é a retomada da expulsão de estrangeiros pelo Estado, tema da próxima lição. Em maio de 1917, começou uma onda de greves que se estendeu ao Paraná, a Minas Gerais e ao Rio Grande do Sul.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "definition",
            term: "Carestia",
            text: "Segundo nota de Mendes (2009), termo usado até o início da década de 1970 para caracterizar uma situação de elevado custo de vida e inflação alta; hoje, o termo mais próximo seria inflação.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          { type: "heading", text: "Greve operária ou greve revolucionária?" },
          {
            type: "comparison",
            title: "O caráter das greves de 1917, segundo os historiadores citados por Mendes (2009)",
            intro: "Mendes registra que não há consenso entre os estudiosos do período. Os quadros seguem o mesmo roteiro: tese, argumento e papel atribuído aos anarquistas.",
            orderNote: "A ordem segue a exposição de Mendes; não indica preferência.",
            items: [
              {
                label: "Toledo (2007)",
                heading: "Uma greve operária",
                text: "Tese: a greve de 1917 foi uma greve operária, “ligada mais ao movimento sindical que às organizações anarquistas”. Argumento: as reivindicações expressavam necessidades imediatas, como o fim do trabalho de crianças, a jornada de oito horas e o direito de sindicalização, e exigiam a ação do Estado e dos empregadores. Papel dos anarquistas: os libertários participaram intensamente, mas sem dar à greve caráter revolucionário.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
              {
                label: "Carone (1975)",
                heading: "Uma fase revolucionária",
                text: "Tese: 1917 inaugura a fase revolucionária das greves, que até 1919 atingem intensidade e grau tático nunca alcançados. Argumento: o operariado toma consciência de que pode conquistar o poder, mas lhe falta organização partidária. Papel dos anarquistas: para Carone, essas greves representam objetivamente “a falência das idéias anarquistas”, e a conscientização política passaria a ser liderada pelos comunistas nos anos seguintes.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
              {
                label: "Maram (1979)",
                heading: "Um caráter atribuído",
                text: "Tese: segundo o governo da época, as greves de 1917 e 1918 teriam assumido caráter insurrecional. Argumento: na leitura de Maram apresentada por Toledo, o Estado teria associado as greves ao levante armado para legitimar a violenta repressão. Papel dos anarquistas: teriam tentado atribuir às greves um caráter revolucionário que elas não tinham.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
            ],
          },
          { type: "heading", text: "Depois de 1917" },
          {
            type: "paragraph",
            text: "O livro didático de Coelho (2014) ajuda a situar o período. Segundo o autor, só a partir da Lei Eloy Chaves, de 1923, que criou as Caixas de Aposentadoria e Pensão, o Estado brasileiro mostrou alguma preocupação com a questão social, antes considerada caso de polícia, expressão que ele atribui ao presidente Washington Luís; os anos anteriores a essa lei foram marcados por diversos movimentos grevistas e intensa agitação operária. Sobre os sindicatos, o livro registra:",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "Se nos anos de 1910 os patrões e o governo viram-se, por diversas vezes, desafiados por movimentos reivindicatórios organizados pelos sindicatos, o mesmo não aconteceu nos anos de 1920, que foram marcados pelo recesso do movimento operário e decadência dos sindicatos anarquistas, que tiveram grande força na década anterior.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 91–92",
          },
          {
            type: "paragraph",
            text: "Coelho conclui que não se pode creditar à pressão do movimento operário organizado a concessão de benefícios sociais no imediato pós-1930. Mendes, por sua vez, defende que a ação anarquista e sindical do começo do século foi fundamental para fixar limites legais de direitos trabalhistas hoje vigentes, como a limitação da jornada de trabalho e o descanso semanal remunerado, e registra que outros autores, como Pereira (2007), buscam esses fundamentos apenas na Consolidação das Leis do Trabalho, no Estado Novo e no populismo de Vargas. São interpretações diferentes de um mesmo período.",
            sources: ["pnap-estado-governo-mercado", "camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "example",
            title: "Situação hipotética: a greve na tecelagem de Serra Clara",
            text: "Na cidade fictícia de Serra Clara, em 1917, operários de uma tecelagem entram em greve contra a alta dos preços dos alimentos e pela jornada de oito horas; parte da direção do sindicato é anarquista. Os conceitos da lição ajudam a formular perguntas: as reivindicações são necessidades imediatas, como lê Toledo, ou sinais de uma fase revolucionária, como lê Carone? O caráter insurrecional é dos grevistas ou é atribuído a eles por quem os reprime, como sugere Maram? A situação não reproduz um episódio real nem indica qual interpretação é a certa.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A lição se apoia em sínteses: Mendes (2009) reúne Carone, Toledo e Maram, e Coelho (2014) trata do tema em poucas linhas. O acervo não traz documentos dos sindicatos nem jornais operários. Mendes limita sua pesquisa a Rio de Janeiro, São Paulo e Rio Grande do Sul, por serem os estados de maior expressão na época, e registra que houve experiências importantes em outros estados.",
          },
        ],
        relatedConcepts: [
          {
            term: "Questão social",
            explanation:
              "Expressão usada por Coelho (2014); segundo o autor, só a partir da Lei Eloy Chaves, de 1923, o Estado brasileiro mostrou alguma preocupação com ela, antes tratada como caso de polícia.",
          },
          {
            term: "Anarcossindicalismo",
            explanation: "Segundo Mendes (2009), o nome pelo qual ficou conhecida no Brasil a presença anarquista no movimento sindical.",
          },
          {
            term: "Greve revolucionária",
            explanation:
              "Na nota de Mendes (2009), movimento social de natureza proletária capaz de alterar as estruturas de poder de um Estado num determinado momento histórico.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Mendes (2009), o que é carestia?",
            options: [
              { id: "a", text: "Uma situação de elevado custo de vida e inflação alta." },
              { id: "b", text: "Uma greve geral revolucionária." },
              { id: "c", text: "A proibição de exportar alimentos." },
            ],
            correctOptionId: "a",
            explanation:
              "Mendes define carestia como situação de elevado custo de vida e inflação alta, termo usado até o início da década de 1970. A alternativa b descreve um tipo de greve, que é outro aspecto do ano de 1917; a alternativa c inverte o contexto, pois a carestia se agravou com a exportação de alimentos durante a guerra.",
          },
          {
            id: "q2",
            prompt: "Para Toledo (2007), citada por Mendes, a greve de 1917 foi:",
            options: [
              { id: "a", text: "Uma insurreição dirigida pelas organizações anarquistas." },
              { id: "b", text: "Um movimento sem nenhuma participação de libertários." },
              { id: "c", text: "Uma greve operária, ligada mais ao movimento sindical que às organizações anarquistas." },
            ],
            correctOptionId: "c",
            explanation:
              "Toledo considera a greve de 1917 uma greve operária, ligada mais ao movimento sindical, embora os libertários tenham participado dela intensamente. A alternativa a aproxima-se da leitura que ela contesta; a alternativa b contraria o próprio registro da autora sobre a participação intensa dos libertários.",
          },
          {
            id: "q3",
            prompt: "Como Carone, citado por Mendes, interpreta as greves de 1917 a 1919?",
            options: [
              { id: "a", text: "Como greves sem caráter revolucionário, voltadas só a necessidades imediatas." },
              { id: "b", text: "Como a fase revolucionária das greves, que representaria a falência das ideias anarquistas." },
              { id: "c", text: "Como movimentos sem relação com os imigrantes." },
            ],
            correctOptionId: "b",
            explanation:
              "Para Carone, 1917 inaugura a fase revolucionária das greves, que objetivamente representam a falência das ideias anarquistas. A alternativa a descreve a leitura de Toledo; a alternativa c contraria Carone, que atribui o predomínio anarquista no movimento operário à origem dos imigrantes.",
          },
          {
            id: "q4",
            prompt: "Segundo Coelho (2014), o que aconteceu com os sindicatos anarquistas nos anos 1920?",
            options: [
              { id: "a", text: "Chegaram ao governo federal." },
              { id: "b", text: "Surgiram pela primeira vez no país." },
              { id: "c", text: "Entraram em decadência, depois de terem tido grande força na década anterior." },
            ],
            correctOptionId: "c",
            explanation:
              "O autor descreve os anos 1920 como marcados pelo recesso do movimento operário e pela decadência dos sindicatos anarquistas, que tiveram grande força nos anos 1910. As alternativas a e b contrariam o texto: os sindicatos já existiam e eram fortes na década anterior, e nada indica que tenham chegado ao governo.",
          },
        ],
      },
      sources: [
        {
          key: "camara-bd-mendes-anarquismo-1917",
          supports:
            "Sustenta, como síntese do autor: o início e as fases da ação anarquista no Brasil (p. 11–12) e o anarcossindicalismo como essencial à organização dos trabalhadores (p. 28); a preponderância do elemento estrangeiro, segundo Carone (p. 29), e o predomínio anarquista até os anos 1920 pela origem dos imigrantes (p. 45); os três aspectos de 1917, a exportação de alimentos e a carestia (p. 32–34), com a definição de carestia em nota (p. 32); a onda de greves de maio de 1917 (p. 43); as leituras de Toledo, Carone e Maram, com citações (p. 31, 44–45); a contribuição do anarquismo aos direitos trabalhistas e a posição de Pereira (p. 9–10); a definição de greve revolucionária (p. 31); e os limites geográficos da pesquisa (p. 11).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: a Lei Eloy Chaves e a questão social como caso de polícia (p. 90); os movimentos grevistas anteriores a 1923 e a leitura de que os benefícios do pós-1930 não podem ser creditados à pressão operária (p. 91); e a força dos sindicatos anarquistas nos anos 1910 e sua decadência nos anos 1920, citada literalmente (p. 91–92).",
        },
      ],
    },
    {
      slug: "expulsao-de-estrangeiros",
      number: 7,
      title: "A Câmara e a expulsão de estrangeiros em 1917",
      objective: "Identificar como a expulsão de estrangeiros foi debatida no Congresso em 1917 e o que Mendes (2009) conclui sobre a reação do Estado ao anarquismo.",
      minutes: 7,
      currentKeys: ["anarquismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição acompanha o debate sobre a expulsão de estrangeiros no Congresso Nacional em 1917, quando muitos anarquistas eram imigrantes. A fonte é a monografia de Mendes (2009), que pesquisou os registros do Plenário da Câmara dos Deputados entre maio de 1917 e maio de 1918 e transcreve discursos na grafia original. A lição descreve as posições registradas, sem avaliá-las.",
        blocks: [
          { type: "heading", text: "A pergunta da pesquisa" },
          {
            type: "paragraph",
            text: "Segundo Mendes (2009), alguns autores apontam a existência de uma política de Estado na repressão ao anarquismo, com o uso, entre outros instrumentos, da expulsão de estrangeiros. O autor estabelece um critério para testar essa hipótese: para ser considerada ação do Estado, a repressão “deve ser efetivada de forma concatenada por todos os Poderes da República e não apenas por uma parte deles”, o que exige também a participação do Poder Legislativo. Por isso, ele examinou os registros do Plenário da Câmara de 3 de maio de 1917 a 1º de maio de 1918, período da Terceira Sessão Ordinária da 9ª Legislatura.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "definition",
            term: "Expulsão de estrangeiros",
            text: "Nesta lição, chamamos de expulsão a medida pela qual o governo retira do território nacional um estrangeiro; Mendes (2009) também usa a palavra deportação. Na época, a expulsão era regulada pela Lei nº 2.741, de 1913, de autoria do senador Adolpho Gordo, que retirou o prazo de dois anos de residência que impedia a expulsão na lei anterior, de 1907. Segundo Mendes, o Supremo Tribunal Federal vinha julgando a lei de 1913 inconstitucional em pedidos de habeas corpus, que admitia para garantir o direito de permanência no território.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          { type: "heading", text: "Repressão e protesto no Plenário" },
          {
            type: "paragraph",
            text: "Os registros mostram deputados que denunciavam a repressão às greves. Em julho de 1917, segundo Mendes, o deputado Maurício de Lacerda, do Distrito Federal, contestou a afirmação do chefe de Polícia de que os presos eram “todos estrangeiros, anarchistas e agitadores”, citando um ofício da Federação Operária segundo o qual a maioria era de brasileiros. Em novembro, ao discutir o estado de sítio, Lacerda disse que a medida não visava de fato os traidores na guerra e que “querem contra os anarchistas ( e ahi é o ponto), contra os operários, contra as greves”; lembrou ainda que, contra os estrangeiros, já existia o direito de expulsão.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          { type: "heading", text: "O debate sobre a expulsão" },
          {
            type: "comparison",
            title: "Três posições no Congresso de 1917, segundo Mendes (2009)",
            intro:
              "As falas são de parlamentares da época, registradas no Diário do Congresso e transcritas por Mendes na grafia original. Os quadros seguem o mesmo roteiro: posição e argumento.",
            orderNote: "A ordem segue a cronologia dos debates; não indica preferência.",
            items: [
              {
                label: "Expulsão ampla",
                heading: "Senador Adolpho Gordo, em setembro",
                text: "Posição: o Estado brasileiro tem o direito de expulsar qualquer estrangeiro, independentemente do tempo de permanência no país, como expressão da soberania. Argumento: outros países usam essa prerrogativa, e negar a faculdade de expulsar, quando todos expulsam, entre outros, os anarquistas considerados perigosos, seria “tornar o Brasil um asylo de todos esses elementos detestáveis”.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
              {
                label: "Expulsão com limites",
                heading: "Senador João Luiz Alves, na mesma sessão",
                text: "Posição: em teoria, contra o direito de expulsão; diante do direito constituído, a favor dele, mas não em qualquer situação. Argumento: o estrangeiro com imóveis no Brasil, casado com brasileira ou com filhos brasileiros não pode ser expulso, porque a Constituição o trata como cidadão; e só o Poder Executivo federal pode decretar a expulsão: “Fora disto é o arbítrio, é a violência”.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
              {
                label: "Contra punir opiniões",
                heading: "Deputado Barbosa Lima, em dezembro",
                text: "Posição: contra o projeto que ampliava as hipóteses de expulsão. Argumento: os ideais republicanos e liberais da Constituição são incompatíveis com a punição por crime de opinião; a mesma doutrina pregada por um brasileiro não levaria à expulsão, de modo que o estrangeiro seria punido “não pelo que pregou mas por ser estrangeiro”.",
                sources: ["camara-bd-mendes-anarquismo-1917"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "O projeto discutido em dezembro era o Projeto de Lei nº 333, de 1917, do deputado Afrânio de Mello Franco. Ele permitia ao Executivo expulsar estrangeiros que comprometessem a segurança nacional ou a tranquilidade pública, ampliava de dois para seis anos o prazo de residência que impedia a expulsão e autorizava impedir a entrada de várias categorias de estrangeiros, entre elas a dos anarquistas. A Comissão de Constituição e Justiça deu parecer favorável; os deputados Gonçalves Maia e Celso Bayma, vencidos, alegaram ofensa ao art. 72 da Constituição, que assegurava igualdade de direitos entre brasileiros e estrangeiros. O projeto ficou na Ordem do Dia até o fim da sessão de 1917 sem ser votado e não voltou à pauta em 1918.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          { type: "heading", text: "O que o estudo conclui" },
          {
            type: "paragraph",
            text: "Mendes encontra “razoáveis indícios da hipótese levantada”, mas afirma que não pode concluir, com segurança, que a expulsão de estrangeiros tenha sido uma política do Estado brasileiro com os três Poderes envolvidos. Para ele, não há dúvida de que o Executivo reprimiu o anarquismo; o Supremo Tribunal Federal decidia caso a caso e não era unânime; e, no Legislativo, houve ação coordenada de parte dos membros das duas Casas, mas sem unanimidade. Na leitura do autor, essa falta de unanimidade deixava ao Executivo a decisão sobre aplicar a expulsão, e a própria conformação do Legislativo e o espírito democrático de alguns parlamentares funcionaram como resistência ao uso pleno do aparato de repressão.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "example",
            title: "Situação hipotética: o trabalho de história em Campo Sereno",
            text: "Numa escola fictícia de Campo Sereno, dois estudantes leem a monografia de Mendes para um trabalho. Um conclui que houve uma política de Estado contra os anarquistas; o outro, que não houve. Com o critério do autor, a pergunta muda: os três Poderes agiram de forma concatenada? O Executivo expulsava, o Supremo decidia caso a caso e o Legislativo debatia sem unanimidade. O exemplo mostra como o critério organiza a discussão; não decide a questão, que o próprio Mendes deixa em aberto.",
            sources: ["camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A lição se baseia na leitura que Mendes (2009) faz dos Diários do Congresso; os discursos aparecem em trechos escolhidos pelo autor, e algumas passagens do Senado entram apenas para ilustrar o encadeamento dos fatos. O acervo não traz o texto das leis de 1907 e de 1913, as decisões do Supremo Tribunal Federal nem dados sobre quantos estrangeiros foram expulsos. Mendes apresenta o seu trabalho como um dos passos necessários para estudar o tema, e não como conclusão definitiva.",
          },
        ],
        relatedConcepts: [
          {
            term: "Habeas corpus",
            explanation: "Pedido à Justiça que, segundo Mendes (2009), o Supremo Tribunal Federal admitia, na época, para garantir a estrangeiros o direito de permanência no território.",
          },
          {
            term: "Crime de opinião",
            explanation:
              "Expressão dos debates de 1917 registrados por Mendes (2009) para a punição de alguém pelas ideias que defende; parlamentares como Barbosa Lima a consideravam incompatível com a Constituição.",
          },
          {
            term: "Política de Estado",
            explanation: "No critério de Mendes (2009), ação efetivada de forma concatenada por todos os Poderes da República, e não apenas por uma parte deles.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Para Mendes (2009), que condição seria necessária para caracterizar a repressão ao anarquismo como ação do Estado?",
            options: [
              { id: "a", text: "Que tivesse sido decidida pelo chefe de Polícia da capital." },
              { id: "b", text: "Que fosse efetivada de forma concatenada por todos os Poderes da República, inclusive o Legislativo." },
              { id: "c", text: "Que tivesse sido aprovada em plebiscito." },
            ],
            correctOptionId: "b",
            explanation:
              "Mendes afirma que, para ser ação do Estado, a repressão deveria envolver de forma concatenada todos os Poderes, e não apenas parte deles; por isso pesquisou a Câmara. A alternativa a reduz a ação a uma autoridade policial, o que contraria o critério; a alternativa c não aparece nas fontes.",
          },
          {
            id: "q2",
            prompt: "Que argumento o deputado Barbosa Lima usou contra o projeto de 1917?",
            options: [
              { id: "a", text: "O estrangeiro seria punido não pelo que pregou, mas por ser estrangeiro, o que contrariava os ideais republicanos e liberais da Constituição." },
              { id: "b", text: "A expulsão deveria valer para qualquer estrangeiro, sem exceção." },
              { id: "c", text: "Só os estados deveriam poder expulsar estrangeiros." },
            ],
            correctOptionId: "a",
            explanation:
              "Barbosa Lima condenou a punição por crime de opinião e apontou que a mesma doutrina, pregada por um brasileiro, não levaria à expulsão. A alternativa b resume a posição do senador Adolpho Gordo; a alternativa c contraria o senador João Luiz Alves, para quem só o Executivo federal poderia expulsar.",
          },
          {
            id: "q3",
            prompt: "O que aconteceu com o Projeto de Lei nº 333, de 1917?",
            options: [
              { id: "a", text: "Foi aprovado e sancionado ainda em 1917." },
              { id: "b", text: "Foi rejeitado por unanimidade." },
              { id: "c", text: "Ficou na Ordem do Dia até o fim da sessão de 1917 sem ser votado e não voltou à pauta em 1918." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo Mendes, o projeto recebeu parecer favorável da Comissão de Constituição e Justiça, mas não foi votado até o fim da sessão e deixou a pauta em 1918. A alternativa a contraria esse registro; a alternativa b também, pois o parecer da comissão foi favorável e, nela, só dois deputados ficaram vencidos.",
          },
          {
            id: "q4",
            prompt: "Qual é a conclusão de Mendes sobre a hipótese de uma política de Estado contra os anarquistas?",
            options: [
              { id: "a", text: "Há razoáveis indícios, mas não é possível afirmar com segurança que os três Poderes estivessem envolvidos." },
              { id: "b", text: "Está comprovada por documentos dos três Poderes." },
              { id: "c", text: "Não há nenhum indício de repressão ao anarquismo." },
            ],
            correctOptionId: "a",
            explanation:
              "Mendes encontra razoáveis indícios, mas não afirma que a expulsão tenha sido política de Estado com os três Poderes, porque o Judiciário decidia caso a caso e o Legislativo não era unânime. A alternativa b exagera a conclusão; a alternativa c contraria o autor, para quem não há dúvida de que o Executivo reprimiu o anarquismo.",
          },
        ],
      },
      sources: [
        {
          key: "camara-bd-mendes-anarquismo-1917",
          supports:
            "Sustenta, como síntese e interpretação do autor a partir dos Diários do Congresso: a hipótese de política de Estado, no resumo (p. 5), e o critério da ação concatenada dos Poderes, citado literalmente (p. 10); o período pesquisado (p. 11); a Lei nº 2.741/1913, de Adolpho Gordo, e o julgamento de inconstitucionalidade em habeas corpus (p. 54), a retirada do prazo de dois anos e a lei de 1907 (p. 57); a contestação de Maurício de Lacerda ao chefe de Polícia, com citação (p. 50), e o discurso sobre o estado de sítio, citado literalmente (p. 42); as posições de Adolpho Gordo e João Luiz Alves, com citações (p. 54–56), e de Barbosa Lima, com citação (p. 61–62); o Projeto nº 333/1917, o parecer, os votos vencidos e o fim da tramitação (p. 59–60 e 63); e as conclusões do autor, com citação (p. 64–66).",
        },
      ],
    },
  ],
};
