import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloLibertarianismos: SeedModule = {
  slug: "libertarianismos",
  number: 11,
  title: "Libertarianismos",
  summary:
    "Os libertarianismos segundo as fontes do acervo: a liberdade individual e os direitos como limites às ações na leitura de Robert Nozick, o Estado mínimo e a justiça corretiva, o debate sobre tributação e redistribuição e a proposta do paternalismo libertário.",
  area: "IDEIAS",
  stage: "PERSPECTIVES",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "liberdade-individual-e-justica",
      number: 1,
      title: "Libertarianismos: liberdade individual e direitos",
      objective:
        "Reconhecer como Rocha e Galuppo (2016) descrevem a concepção de liberdade de Robert Nozick e a ideia de direitos como restrições às ações, e como Silva Júnior (2014) situa o autor.",
      minutes: 7,
      currentKeys: ["libertarianismos"],
      reviewedOn: DEEPENED_ON,
      previous: { module: "anarquismos-e-libertarianismos", lesson: "libertarianismos" },
      content: {
        intro:
          "Esta lição apresenta o ponto de partida do libertarianismo na leitura de Robert Nozick feita por Rocha e Galuppo (2016), em artigo da Revista de Informação Legislativa, do Senado, e no livro de Silva Júnior (2014). As obras de Nozick não estão no acervo; a lição descreve a leitura desses autores, sem avaliá-la.",
        blocks: [
          { type: "heading", text: "Uma vertente do liberalismo" },
          {
            type: "definition",
            term: "Libertarianismo",
            text: "Segundo Rocha e Galuppo (2016), corrente que defende uma concepção de justiça, isto é, um modo de entender o que é justo, segundo a qual o Estado só pode atuar corretivamente. Para os autores, Robert Nozick é um de seus principais autores, e o libertarianismo “pode ser considerado uma das vertentes do liberalismo político contemporâneo”.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "paragraph",
            text: "Silva Júnior (2014) inclui Nozick entre os chamados revisionistas liberais, ao lado de John Rawls e Ronald Dworkin, e não usa o rótulo libertarianismo; esse debate é apresentado no módulo Liberalismos. O acervo não descreve outras vertentes libertárias, e por isso este módulo se concentra em Nozick.",
            sources: ["ufal-ciencia-politica-3"],
          },
          { type: "heading", text: "A liberdade como direito por excelência" },
          {
            type: "paragraph",
            text: "Segundo Rocha e Galuppo (2016), Nozick parte de uma perspectiva contratualista inspirada em John Locke e de elementos da filosofia moral de Kant. Para ele, “a liberdade individual consiste no direito fundamental de todo homem viver segundo suas próprias escolhas, dispondo de seus bens e do seu tempo como bem entender, desde que respeite a igual liberdade dos outros”. No estado de natureza, as pessoas seriam plenamente livres, e o acordo que dá origem à sociedade civil não cria novos direitos: reafirma os que já existiam. A liberdade seria o direito individual por excelência, do qual decorrem os demais, com uma única limitação legítima: a mesma liberdade dos outros.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "paragraph",
            text: "Os autores citam a justificativa de Nozick para esse valor: “Organizar a própria vida de acordo com um plano geral é a maneira de que dispõe uma pessoa para dar sentido à sua vida”. Como não há consenso sobre o que é uma vida boa em sociedades plurais, os libertários defendem que cada um faça as próprias escolhas, sem intervenção de terceiros. Eles “entendem a liberdade, portanto, no sentido negativo, como ausência de interferência de outros agentes”. Citando Álvaro de Vita, os autores dizem que essa liberdade negativa, principal valor político libertário, “tem por foco a não interferência, sobretudo por parte da autoridade política […], em direitos de propriedade ou ‘titularidades’”.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          { type: "heading", text: "Direitos como restrições às ações" },
          {
            type: "paragraph",
            text: "Para definir os limites que a liberdade impõe, Nozick, na leitura dos autores, rejeita um utilitarismo de direitos, que faria da redução do total de violações o resultado a alcançar. Nessa lógica, “um utilitarista de direitos justificaria a violação da liberdade de alguém, no intuito de dissuadir outras pessoas de praticarem violações ainda mais graves”. Nozick propõe outra fórmula:",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "quote",
            text: "em vez de incorporar direitos na situação final almejada, podemos colocá-los como restrições indiretas às ações a serem praticadas",
            sourceKey: "ril-210-paternalismo-libertario-texto",
            locator: "p. 138",
          },
          {
            type: "paragraph",
            text: "As restrições são indiretas porque agem no sentido negativo: limitam os meios disponíveis para alcançar qualquer objetivo, e respeitá-las é condição de legitimidade da ação, seja qual for o fim. Os autores ligam essa ideia ao princípio kantiano da inviolabilidade do sujeito, citando Nozick: “os indivíduos são fins e não simplesmente meios; não podem ser sacrificados ou usados para a realização de outros fins sem seu consentimento. Os indivíduos são invioláveis”. Assim, ninguém pode ter seus direitos preteridos sem consentir, nem em nome de um bem social maior, e toda restrição da liberdade deve ser compensada por quem a realiza. Nas palavras dos autores, “a liberdade não comporta cálculo”.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "comparison",
            title: "Duas maneiras de tratar direitos, na leitura de Rocha e Galuppo (2016)",
            intro: "Os quadros seguem o mesmo roteiro: onde ficam os direitos, o que a fórmula permite e como ela trata o indivíduo.",
            orderNote: "A ordem segue a exposição do artigo; não indica preferência.",
            items: [
              {
                label: "Utilitarismo de direitos",
                heading: "Direitos como resultado a alcançar",
                text: "Onde ficam os direitos: na situação final desejada, como um total de violações a minimizar. O que permite: violar a liberdade de alguém para dissuadir violações mais graves de outros. Indivíduo: pode ser sacrificado em nome de um resultado geral mais favorável.",
                sources: ["ril-210-paternalismo-libertario-texto"],
              },
              {
                label: "Restrições indiretas",
                heading: "Direitos como limite aos meios",
                text: "Onde ficam os direitos: como restrições às ações, sejam quais forem seus fins. O que permite: apenas ações que não violem os direitos dos indivíduos. Indivíduo: é um fim, e não simplesmente um meio; seus direitos não podem ser preteridos sem seu consentimento.",
                sources: ["ril-210-paternalismo-libertario-texto"],
              },
            ],
          },
          { type: "heading", text: "Liberdade como ponto de partida" },
          {
            type: "paragraph",
            text: "Uma nota do artigo observa que a liberdade, assim como a igualdade, pode ser vista como resultado final da interação social, “e em especial da intervenção redistributiva estatal”, ou apenas como condição do ponto de partida; segundo os autores, as teorias libertárias adotam a segunda concepção. Silva Júnior (2014) mostra o contraste com Rawls, para quem “é preciso corrigir, ao menos em parte, a desigualdade decorrente da distribuição desigual de talentos e habilidades”, enquanto Nozick acredita que a sociedade ideal maximiza a liberdade de seus membros. As consequências para a distribuição e os impostos são tema da lição Libertarianismos: tributação e redistribuição.",
            sources: ["ril-210-paternalismo-libertario-texto", "ufal-ciencia-politica-3"],
          },
          {
            type: "example",
            title: "Situação hipotética: duas regras em Vale do Sabiá",
            text: "Na cidade fictícia de Vale do Sabiá, a Câmara discute duas regras. A primeira proíbe que um morador feche com um muro a única passagem até a casa do vizinho. A segunda obriga todos a pintar as casas de branco para deixar a cidade mais bonita. Com a leitura de Nozick feita por Rocha e Galuppo (2016), a pergunta para cada regra seria: ela protege a igual liberdade de outra pessoa, único limite legítimo à liberdade, ou restringe a escolha de alguém em nome de um resultado geral? O exemplo mostra como o conceito organiza a discussão; não indica qual regra deve ser aprovada.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O acervo não traz as obras de Nozick: as ideias dele chegam pela leitura de Rocha e Galuppo (2016) e pelo resumo de Silva Júnior (2014). O artigo menciona as titularidades sem desenvolver a noção. O acervo não descreve outras vertentes libertárias nem traz respostas de autores libertários a críticas.",
          },
        ],
        relatedConcepts: [
          {
            term: "Liberdade negativa",
            explanation: "Segundo Rocha e Galuppo (2016), a liberdade entendida como ausência de interferência de outros agentes; para os autores, é o principal valor político libertário.",
          },
          {
            term: "Restrições indiretas",
            explanation: "Na leitura de Nozick feita por Rocha e Galuppo (2016), direitos postos como limites às ações, e não como resultado final a alcançar.",
          },
          {
            term: "Inviolabilidade do indivíduo",
            explanation:
              "Princípio de inspiração kantiana que, segundo Rocha e Galuppo (2016), fundamenta as restrições indiretas: os indivíduos são fins, e não simplesmente meios.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Rocha e Galuppo (2016), qual é, para Nozick, a única limitação legítima da liberdade individual?",
            options: [
              { id: "a", text: "O bem-estar geral da sociedade, calculado pelo governo." },
              { id: "b", text: "A mesma liberdade dos outros indivíduos." },
              { id: "c", text: "A vontade da maioria expressa em eleições." },
            ],
            correctOptionId: "b",
            explanation:
              "Os autores escrevem que a liberdade sofre uma única limitação legítima, imposta pela mesma liberdade dos outros. A alternativa a descreve o tipo de cálculo que Nozick rejeita: para os autores, a liberdade não comporta cálculo. A alternativa c não aparece no artigo como limite; na leitura de Nozick, ninguém pode ter seus direitos preteridos sem consentir.",
          },
          {
            id: "q2",
            prompt: "O que são as restrições indiretas na leitura de Nozick apresentada por Rocha e Galuppo (2016)?",
            options: [
              { id: "a", text: "Direitos postos como limites às ações, que restringem os meios disponíveis para alcançar qualquer objetivo." },
              { id: "b", text: "Impostos indiretos cobrados sobre o consumo." },
              { id: "c", text: "Metas de redução do total de violações de direitos na sociedade." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo os autores, as restrições são indiretas porque agem no sentido negativo, limitando os meios. A alternativa b confunde a expressão com vocabulário tributário, que não aparece nesse ponto do artigo. A alternativa c descreve o utilitarismo de direitos, fórmula que Nozick contrapõe às restrições indiretas.",
          },
          {
            id: "q3",
            prompt: "Por que, segundo Rocha e Galuppo (2016), Nozick rejeita violar a liberdade de alguém para dissuadir violações mais graves?",
            options: [
              { id: "a", text: "Porque essa violação seria ineficiente do ponto de vista econômico." },
              { id: "b", text: "Porque apenas os tribunais poderiam decidir sobre direitos." },
              { id: "c", text: "Porque os indivíduos são fins, e não simplesmente meios, e não podem ser sacrificados sem seu consentimento." },
            ],
            correctOptionId: "c",
            explanation:
              "Os autores ligam a recusa ao princípio kantiano da inviolabilidade do sujeito. A alternativa a troca o argumento moral por um argumento de eficiência que o artigo não usa nesse ponto. A alternativa b não aparece no artigo.",
          },
          {
            id: "q4",
            prompt: "Como Silva Júnior (2014) apresenta Nozick?",
            options: [
              { id: "a", text: "Entre os revisionistas liberais, ao lado de Rawls e Dworkin, sem usar o rótulo libertarianismo." },
              { id: "b", text: "Como defensor de taxar generosamente as heranças." },
              { id: "c", text: "Como crítico da liberdade individual." },
            ],
            correctOptionId: "a",
            explanation:
              "O livro situa Nozick no debate sobre o equilíbrio entre liberdade e igualdade, com Rawls e Dworkin. A alternativa b é a recomendação que o livro atribui a Rawls. A alternativa c inverte a posição: segundo o livro, Nozick acredita que a sociedade ideal maximiza a liberdade de seus membros.",
          },
        ],
      },
      sources: [
        {
          key: "ril-210-paternalismo-libertario-texto",
          supports:
            "Artigo de Rocha e Galuppo (2016), com interpretação dos autores: o libertarianismo como concepção de justiça em que o Estado só atua corretivamente e a liberdade individual em Nozick, citada literalmente (p. 135); o estado de natureza e a liberdade negativa, citada literalmente (p. 136); Nozick como autor do libertarianismo, vertente do liberalismo político contemporâneo, o contrato que reafirma direitos e a citação sobre o plano de vida (p. 137); a liberdade como direito por excelência, o utilitarismo de direitos, as restrições indiretas, a inviolabilidade e a nota sobre a liberdade como ponto de partida, com trechos citados literalmente (p. 138); a compensação das restrições e a liberdade negativa com as titularidades, citada literalmente (p. 139).",
        },
        {
          key: "ufal-ciencia-politica-3",
          supports:
            "Livro de Silva Júnior (2014): os revisionistas liberais (p. 15) e o contraste entre Rawls, citado literalmente, e Nozick (p. 16); pela nota de escopo, o livro não usa o rótulo libertarianismo.",
        },
      ],
    },
    {
      slug: "estado-minimo-e-justica-corretiva",
      number: 2,
      title: "Libertarianismos: Estado mínimo e justiça corretiva",
      objective:
        "Explicar, segundo Rocha e Galuppo (2016), que Estado Nozick considera justificado, a diferença entre justiça corretiva e distributiva e a tensão que os autores apontam com a Constituição de 1988.",
      minutes: 7,
      currentKeys: ["libertarianismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata do papel que o libertarianismo admite para o Estado, na leitura de Nozick feita por Rocha e Galuppo (2016). Ela compara essa leitura com o uso que Coelho (2014) faz da expressão Estado mínimo para o Estado liberal do século XIX e apresenta o art. 174 da Constituição de 1988, discutido no artigo. A lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "O Estado que Nozick considera justificado" },
          {
            type: "paragraph",
            text: "Segundo Rocha e Galuppo (2016), “os libertários tendem a ver com maus olhos a interferência do Estado na liberdade individual, admitindo-a apenas para fazer cumprir contratos e proteger as pessoas contra a força, o roubo e a fraude”. Os autores citam a passagem em que Nozick resume sua posição:",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "quote",
            text: "um Estado mínimo, que se restrinja às estritas funções de proteção contra a violência, o roubo, a fraude, a coerção de contratos, e assim por diante, é justificado",
            sourceKey: "ril-210-paternalismo-libertario-texto",
            locator: "p. 139",
          },
          {
            type: "paragraph",
            text: "Nesta lição, entendemos a coerção de contratos do trecho como aquilo que os autores chamam antes de fazer cumprir contratos. Da passagem, eles inferem que, para Nozick, “não é legítima a intervenção estatal na economia, quando ela implique violação da liberdade individual”. Segundo os autores, os libertários em geral defendem o livre mercado em nome da liberdade, valor que se sobrepõe até ao argumento da eficiência econômica, e tendem a se opor a atitudes paternalistas, isto é, às que visam proteger as pessoas contra si mesmas, por violarem o direito de cada um de decidir os riscos que pretende assumir.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          { type: "heading", text: "Justiça corretiva e justiça distributiva" },
          {
            type: "comparison",
            title: "Duas dimensões da justiça, na leitura de Rocha e Galuppo (2016)",
            intro: "Os quadros seguem o mesmo roteiro: o que o Estado faz em cada dimensão e como os libertários a avaliam.",
            orderNote: "A ordem segue o texto do artigo; não indica preferência.",
            items: [
              {
                label: "Corretiva",
                heading: "Fazer cumprir e proteger",
                text: "O que o Estado faz: faz cumprir contratos e protege as pessoas contra a força, o roubo e a fraude. Posição libertária: é o único aspecto da justiça em que os libertários admitem a interferência do Estado.",
                sources: ["ril-210-paternalismo-libertario-texto"],
              },
              {
                label: "Distributiva",
                heading: "Redistribuir para igualar",
                text: "O que o Estado faz: intervém para redistribuir os bens que decorrem da vida em comum, produzindo como resultado a igualdade. Posição libertária: os libertários recusam qualquer legitimidade a essa dimensão; segundo os autores, os métodos redistributivos são execrados pela teoria libertária.",
                sources: ["ril-210-paternalismo-libertario-texto"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "A distinção ajuda a ler a definição do resumo do artigo: o libertarianismo defende uma concepção de justiça “segundo a qual o Estado só pode atuar corretivamente”. Nesta lição, chamamos de justiça corretiva a atuação descrita no primeiro quadro; o artigo não traz uma definição formal da expressão.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          { type: "heading", text: "Dois usos da expressão Estado mínimo" },
          {
            type: "paragraph",
            text: "A expressão também aparece no livro de Coelho (2014), mas para outro objeto: o Estado liberal do século XIX, apresentado no módulo Liberalismos. As fontes não ligam uma descrição à outra; a comparação a seguir é da Polis.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "comparison",
            title: "Estado mínimo em duas fontes",
            intro: "Os quadros seguem o mesmo roteiro: a que objeto a expressão se refere, que tarefas inclui e que observação os autores fazem.",
            orderNote: "A ordem segue a cronologia dos objetos descritos; não indica preferência.",
            items: [
              {
                label: "Coelho (2014)",
                heading: "O Estado liberal do século XIX",
                text: "Objeto: a organização política que interviria apenas no estritamente necessário para garantir a liberdade e a igualdade dos cidadãos, deixando o restante à regulação do mercado. Tarefas: lei e ordem, defesa, diplomacia, tribunais, prisões, impostos, finanças públicas e emissão de moeda. Observação: segundo o autor, esse Estado não era tão mínimo assim.",
                sources: ["pnap-estado-governo-mercado"],
              },
              {
                label: "Rocha e Galuppo (2016)",
                heading: "O Estado justificado para Nozick",
                text: "Objeto: o Estado restrito às funções de proteção contra a violência, o roubo e a fraude e de fazer cumprir contratos. Fundamento: a liberdade individual e a inviolabilidade dos indivíduos. Observação: segundo os autores, a intervenção na economia não é legítima quando viola a liberdade individual.",
                sources: ["ril-210-paternalismo-libertario-texto"],
              },
            ],
          },
          { type: "heading", text: "Diante da Constituição de 1988" },
          {
            type: "paragraph",
            text: "Rocha e Galuppo (2016) observam que a Constituição de 1988, cuja matriz é o Estado Democrático de Direito, atribui em diversas oportunidades ao Estado uma função ativa, que vai além da justiça meramente corretiva. O art. 1º afirma que a República “constitui-se em Estado Democrático de Direito”, e o exemplo que os autores dão é o art. 174:",
            sources: ["ril-210-paternalismo-libertario-texto", "cf88-art1"],
          },
          {
            type: "quote",
            text: "Como agente normativo e regulador da atividade econômica, o Estado exercerá, na forma da lei, as funções de fiscalização, incentivo e planejamento, sendo este determinante para o setor público e indicativo para o setor privado.",
            sourceKey: "cf88-art174",
            locator: "art. 174, caput",
          },
          {
            type: "paragraph",
            text: "Para os autores, essas funções implicam uma interferência estatal mais expressiva na liberdade individual, “alegadamente incompatível com a ideia libertária de justiça. Entretanto, talvez essa incompatibilidade seja apenas aparente”. A hipótese deles é tema da lição Libertarianismos: o paternalismo libertário. Esta lição não avalia se a Constituição é compatível ou não com o libertarianismo.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "example",
            title: "Situação hipotética: três pedidos no mercado de Vale Alto",
            text: "No mercado municipal da cidade fictícia de Vale Alto, comerciantes fazem três pedidos à prefeitura: policiamento contra furtos, um serviço para resolver disputas sobre contratos de entrega e um auxílio aos pequenos comerciantes, pago com um imposto maior sobre os grandes. Com a leitura de Nozick feita por Rocha e Galuppo (2016), os dois primeiros pedidos se encaixam na proteção contra o roubo e no cumprimento de contratos; o terceiro redistribui recursos, dimensão que os libertários recusam. Com a descrição de Coelho (2014), a pergunta seria se cada medida é estritamente necessária para garantir a liberdade e a igualdade dos cidadãos. O exemplo mostra como cada descrição organiza a discussão; não indica qual decisão é a certa nem que efeitos ela teria.",
            sources: ["ril-210-paternalismo-libertario-texto", "pnap-estado-governo-mercado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O acervo não traz a obra de Nozick: a passagem sobre o Estado mínimo chega citada por Rocha e Galuppo (2016), e o trecho não detalha o que inclui o “e assim por diante”. As fontes não ligam a descrição de Coelho (2014) à de Nozick nem trazem exemplos de Estados organizados segundo o modelo libertário. A lição não avalia se a Constituição de 1988 é compatível com essa concepção.",
          },
        ],
        relatedConcepts: [
          {
            term: "Justiça distributiva",
            explanation:
              "Segundo Rocha e Galuppo (2016), a dimensão da justiça pela qual o Estado interviria para redistribuir os bens que decorrem da vida em comum; os libertários recusam sua legitimidade.",
          },
          {
            term: "Paternalismo",
            explanation: "No uso de Rocha e Galuppo (2016) ao descrever os libertários, as atitudes que visam à proteção das pessoas contra si mesmas.",
          },
          {
            term: "Estado Democrático de Direito",
            explanation: "Matriz da Constituição de 1988, segundo Rocha e Galuppo (2016); o art. 1º afirma que a República se constitui em Estado Democrático de Direito.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Na passagem de Nozick citada por Rocha e Galuppo (2016), que Estado é justificado?",
            options: [
              { id: "a", text: "Um Estado que planeja a economia e redistribui renda." },
              { id: "b", text: "Nenhum Estado." },
              { id: "c", text: "Um Estado mínimo, restrito à proteção contra a violência, o roubo e a fraude e ao cumprimento de contratos." },
            ],
            correctOptionId: "c",
            explanation:
              "A passagem citada pelos autores justifica apenas um Estado mínimo com essas funções. A alternativa a descreve funções que, para os autores, vão além da justiça corretiva, como o planejamento do art. 174 e a redistribuição, que os libertários recusam. A alternativa b também está errada: o artigo não atribui a Nozick a recusa de todo Estado.",
          },
          {
            id: "q2",
            prompt: "O que é a dimensão distributiva da justiça, segundo Rocha e Galuppo (2016)?",
            options: [
              { id: "a", text: "A intervenção do Estado para redistribuir os bens que decorrem da vida em comum, produzindo como resultado a igualdade." },
              { id: "b", text: "A proteção das pessoas contra a força, o roubo e a fraude." },
              { id: "c", text: "A distribuição de processos entre os tribunais." },
            ],
            correctOptionId: "a",
            explanation:
              "É a dimensão a que os libertários recusam legitimidade, segundo os autores. A alternativa b descreve o aspecto corretivo, o único que os libertários admitem. A alternativa c não tem relação com o sentido em que o artigo usa a expressão.",
          },
          {
            id: "q3",
            prompt: "Em que diferem os usos da expressão Estado mínimo em Coelho (2014) e em Rocha e Galuppo (2016)?",
            options: [
              { id: "a", text: "Não diferem: as duas fontes descrevem o mesmo Estado, com as mesmas tarefas e o mesmo fundamento." },
              {
                id: "b",
                text: "Coelho descreve o Estado liberal do século XIX, com tarefas como recolher impostos e emitir moeda; Rocha e Galuppo descrevem o Estado que Nozick justifica a partir da liberdade e da inviolabilidade dos indivíduos.",
              },
              { id: "c", text: "Coelho descreve um Estado sem impostos; Rocha e Galuppo, um Estado de bem-estar social." },
            ],
            correctOptionId: "b",
            explanation:
              "As fontes usam a mesma expressão para objetos diferentes e não ligam uma descrição à outra, por isso a alternativa a está errada. A alternativa c contraria as duas: Coelho inclui a cobrança de impostos entre as tarefas do Estado liberal, e o Estado justificado por Nozick, segundo os autores, recusa a redistribuição.",
          },
          {
            id: "q4",
            prompt: "Segundo Rocha e Galuppo (2016), como as funções do art. 174 da Constituição se relacionam com a ideia libertária de justiça?",
            options: [
              { id: "a", text: "Os autores afirmam que a Constituição adota o libertarianismo." },
              { id: "b", text: "Os autores afirmam que a Constituição proíbe toda intervenção do Estado na economia." },
              {
                id: "c",
                text: "Implicam uma interferência mais expressiva na liberdade individual, alegadamente incompatível com a ideia libertária, mas talvez essa incompatibilidade seja apenas aparente.",
              },
            ],
            correctOptionId: "c",
            explanation:
              "É a formulação dos autores, que abre a discussão sobre o paternalismo libertário. A alternativa a não aparece no artigo, que fala em função ativa do Estado. A alternativa b contraria o próprio art. 174, que atribui ao Estado fiscalização, incentivo e planejamento.",
          },
        ],
      },
      sources: [
        {
          key: "ril-210-paternalismo-libertario-texto",
          supports:
            "Artigo de Rocha e Galuppo (2016), com interpretação dos autores: a definição de libertarianismo do resumo, citada literalmente (p. 135); a interferência admitida para fazer cumprir contratos e proteger contra a força, o roubo e a fraude, citada literalmente, a recusa da dimensão distributiva, a matriz do Estado Democrático de Direito, a função ativa do Estado no art. 174 e a citação sobre a incompatibilidade (p. 136); a inviolabilidade (p. 138); a passagem de Nozick sobre o Estado mínimo, citada literalmente, a inferência sobre a intervenção na economia, citada literalmente, o livre mercado e a oposição ao paternalismo (p. 139); os métodos redistributivos (p. 142).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Livro de Coelho (2014): a definição de Estado mínimo para o Estado liberal (p. 75), as tarefas desse Estado (p. 75–76) e a observação de que ele não era tão mínimo assim (p. 76).",
        },
        {
          key: "cf88-art1",
          supports: "Sustenta, citado literalmente, que a República Federativa do Brasil se constitui em Estado Democrático de Direito (art. 1º, caput).",
        },
        {
          key: "cf88-art174",
          supports: "Sustenta o texto do art. 174, caput, citado literalmente: o Estado como agente normativo e regulador da atividade econômica, com as funções de fiscalização, incentivo e planejamento.",
        },
      ],
    },
    {
      slug: "tributacao-e-paternalismo-libertario",
      number: 3,
      title: "Libertarianismos: tributação e redistribuição",
      objective:
        "Relacionar a posição de Nozick sobre distribuição e tributação, apresentada por Silva Júnior (2014) e por Rocha e Galuppo (2016), ao contraste com Rawls e ao impasse entre liberdade e igualdade.",
      minutes: 6,
      currentKeys: ["libertarianismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata da posição de Robert Nozick sobre impostos e redistribuição, tal como resumida por José Alexandre da Silva Júnior (2014), e do contraste com John Rawls. O livro não usa o rótulo libertarianismo; a ligação com a corrente vem do artigo de Rocha e Galuppo (2016). A lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Liberdade e distribuição" },
          {
            type: "paragraph",
            text: "Segundo Silva Júnior (2014), Nozick acredita que “a sociedade ideal maximiza a liberdade de seus membros” e que, para isso, a distribuição do que é produzido deve seguir o “valor que as pessoas atribuem às ações e aos serviços de cada um”. Para ele, “qualquer princípio padronizado de distribuição tende a ser subvertido por atos voluntários de indivíduos isolados”; a razão, diz o livro, é que os indivíduos percebem todos esses princípios como injustos.",
            sources: ["ufal-ciencia-politica-3"],
          },
          {
            type: "definition",
            term: "Princípio padronizado de distribuição",
            text: "Nesta lição, chamamos assim uma regra que fixa de antemão um padrão para dividir o que é produzido. A expressão é usada por Silva Júnior (2014) ao resumir Nozick, mas o livro não a define nem dá exemplos.",
            sources: ["ufal-ciencia-politica-3"],
          },
          { type: "heading", text: "Tributação e trabalho" },
          {
            type: "paragraph",
            text: "Daí a posição sobre impostos, nas palavras do livro:",
            sources: ["ufal-ciencia-politica-3"],
          },
          {
            type: "quote",
            text: "Na prática, a tributação, o confisco ou coisa que o valha para fim de um princípio distributivo significa obrigar pessoas a trabalhar certo tempo sem remuneração.",
            sourceKey: "ufal-ciencia-politica-3",
            locator: "p. 16",
          },
          {
            type: "paragraph",
            text: "Segundo o livro, quem decide trabalhar para ganhar mais do que o suficiente para suas necessidades básicas faz a opção de privilegiar bens e serviços em vez do ócio; quem faz o contrário prefere o lazer. Para Nozick, não há razão para a sociedade beneficiar estes últimos. Rocha e Galuppo (2016) descrevem a mesma recusa em termos de justiça: os libertários admitem a interferência do Estado só no aspecto corretivo e recusam a dimensão distributiva, por meio da qual o Estado “interviria para redistribuir os bens que decorrem da vida em comum”. Para os autores, os métodos redistributivos “são execrados pela teoria libertária”.",
            sources: ["ufal-ciencia-politica-3", "ril-210-paternalismo-libertario-texto"],
          },
          { type: "heading", text: "O contraste com Rawls" },
          {
            type: "comparison",
            title: "Rawls e Nozick na leitura de Silva Júnior (2014)",
            intro: "Os quadros seguem o mesmo roteiro: o que cada autor defende, o que isso implica para os impostos e o limite do trecho.",
            orderNote: "A ordem segue a apresentação do livro; não indica preferência.",
            items: [
              {
                label: "Rawls",
                heading: "Corrigir desigualdades",
                text: "O que defende: desigualdades só são toleráveis se ligadas a posições abertas a todos em igualdade de oportunidades e se beneficiarem ao máximo os menos favorecidos; é preciso corrigir, ao menos em parte, a desigualdade de talentos e habilidades e neutralizar o impacto das heranças. Implicação: taxar generosamente as heranças. Limite: resumo de Silva Júnior; a obra de Rawls não está no acervo.",
                sources: ["ufal-ciencia-politica-3"],
              },
              {
                label: "Nozick",
                heading: "Maximizar a liberdade",
                text: "O que defende: a sociedade ideal maximiza a liberdade, e a distribuição segue o valor atribuído às ações e aos serviços de cada um. Implicação: tributar para fins distributivos equivale a obrigar pessoas a trabalhar certo tempo sem remuneração. Limite: resumo de Silva Júnior, que não usa o rótulo libertarianismo; a obra de Nozick não está no acervo.",
                sources: ["ufal-ciencia-politica-3"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "O terceiro revisionista citado pelo livro, Ronald Dworkin, defende que nenhum cidadão fique abaixo de uma parcela igual dos recursos da comunidade e que cada um receba conforme suas escolhas. Rawls e Dworkin são apresentados com mais detalhe no módulo Liberalismos.",
            sources: ["ufal-ciencia-politica-3"],
          },
          { type: "heading", text: "O impasse" },
          {
            type: "paragraph",
            text: "Para Silva Júnior, os revisionistas deixam claro um impasse, e não há consenso sobre qual dos dois valores deve ser maximizado: “a tentativa de minimizar as desigualdades não pode prescindir da supressão de parte da liberdade”, e “dificilmente consegue-se privilegiar a liberdade sem aumentar a tolerância com a desigualdade”. Segundo o autor, para que os indivíduos sejam completamente livres, é preciso deixar que sofram as consequências de suas ações, e nada garante que o equilíbrio espontâneo resultante será justo ou igualitário. É a leitura do autor sobre o debate, não uma conclusão sobre qual valor deve prevalecer.",
            sources: ["ufal-ciencia-politica-3"],
          },
          {
            type: "example",
            title: "Situação hipotética: o imposto sobre heranças de Vale Alto",
            text: "No país fictício de Vale Alto, o Parlamento discute aumentar o imposto sobre heranças para financiar escolas. Os conceitos da lição ajudam a identificar os argumentos: na leitura de Silva Júnior (2014), Rawls recomenda taxar generosamente as heranças, e Nozick vê a tributação para fins distributivos como obrigar pessoas a trabalhar certo tempo sem remuneração. O impasse descrito pelo autor aparece aqui: reduzir desigualdades suprime parte da liberdade, e privilegiar a liberdade aumenta a tolerância com a desigualdade. A situação não indica qual decisão é melhor nem que efeitos o imposto teria.",
            sources: ["ufal-ciencia-politica-3"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O acervo não traz textos de Nozick nem de Rawls: as posições chegam por resumos de Silva Júnior (2014), em livro que não usa o rótulo libertarianismo, e pela leitura de Rocha e Galuppo (2016). O acervo também não traz dados sobre os efeitos de impostos nem respostas de autores libertários às críticas.",
          },
        ],
        relatedConcepts: [
          {
            term: "Princípio padronizado de distribuição",
            explanation: "Expressão usada por Silva Júnior (2014) ao resumir Nozick; nesta lição, uma regra que fixa de antemão um padrão para dividir o que é produzido.",
          },
          {
            term: "Justiça distributiva",
            explanation: "Segundo Rocha e Galuppo (2016), a dimensão da justiça pela qual o Estado redistribuiria os bens da vida em comum; os libertários recusam sua legitimidade.",
          },
          {
            term: "Revisionistas liberais",
            explanation: "Nome que Silva Júnior (2014) dá a Rawls, Dworkin e Nozick, autores que discutem o difícil equilíbrio entre liberdade e igualdade.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "No debate apresentado por Silva Júnior (2014), qual posição é atribuída a Nozick?",
            options: [
              { id: "a", text: "É preciso corrigir, ao menos em parte, a desigualdade decorrente da distribuição desigual de talentos e habilidades." },
              { id: "b", text: "A sociedade ideal maximiza a liberdade de seus membros, e a distribuição segue o valor atribuído às ações e aos serviços de cada um." },
              { id: "c", text: "Nenhum cidadão deve ficar abaixo de uma parcela igual dos recursos da comunidade." },
            ],
            correctOptionId: "b",
            explanation:
              "É assim que o livro resume a posição de Nozick. A alternativa a é a posição atribuída a Rawls, com quem Nozick é contraposto. A alternativa c é a proposta que o livro atribui a Dworkin.",
          },
          {
            id: "q2",
            prompt: "Na leitura de Silva Júnior (2014), como Nozick vê a tributação para fins distributivos?",
            options: [
              { id: "a", text: "Como forma de neutralizar o impacto das heranças." },
              { id: "b", text: "Como a melhor forma de maximizar a liberdade." },
              { id: "c", text: "Como obrigar pessoas a trabalhar certo tempo sem remuneração." },
            ],
            correctOptionId: "c",
            explanation:
              "O livro resume assim a posição de Nozick. A alternativa a corresponde à recomendação atribuída a Rawls, e a alternativa b contraria a posição de Nozick, para quem esse tipo de tributação restringe a liberdade de quem trabalha.",
          },
          {
            id: "q3",
            prompt: "Que impasse Silva Júnior (2014) identifica no debate entre os revisionistas liberais?",
            options: [
              { id: "a", text: "Reduzir desigualdades exige suprimir parte da liberdade, e privilegiar a liberdade aumenta a tolerância com a desigualdade." },
              { id: "b", text: "Liberdade e igualdade nunca entram em conflito." },
              { id: "c", text: "Todos os autores concordam sobre qual valor deve ser maximizado." },
            ],
            correctOptionId: "a",
            explanation:
              "Para o autor, não há consenso sobre qual dos dois valores deve ser maximizado, e cada escolha tem um custo para o outro. As alternativas b e c contrariam essa leitura. O livro descreve o impasse sem dizer qual valor deve prevalecer.",
          },
          {
            id: "q4",
            prompt: "Segundo Rocha e Galuppo (2016), como os libertários tratam a dimensão distributiva da justiça?",
            options: [
              { id: "a", text: "Admitem-na apenas no caso das heranças." },
              { id: "b", text: "Recusam-lhe qualquer legitimidade e admitem a interferência do Estado apenas no aspecto corretivo." },
              { id: "c", text: "Consideram-na a principal função do Estado." },
            ],
            correctOptionId: "b",
            explanation:
              "Os autores escrevem que os libertários restringem a interferência estatal ao aspecto corretivo da justiça e recusam qualquer legitimidade à dimensão distributiva. A alternativa a mistura a posição libertária com a recomendação que Silva Júnior atribui a Rawls, e a alternativa c inverte a posição descrita.",
          },
        ],
      },
      sources: [
        {
          key: "ufal-ciencia-politica-3",
          supports:
            "Livro de Silva Júnior (2014), com trechos curtos: os revisionistas liberais (p. 15); a posição de Nozick sobre liberdade, distribuição, princípios padronizados, trabalho e ócio e a tributação, citada literalmente, a de Rawls sobre desigualdades, talentos e heranças e a concepção de igualdade de Dworkin (p. 16); a parcela igual de recursos em Dworkin, as escolhas individuais e o impasse entre liberdade e igualdade, citado literalmente (p. 17). Pela nota de escopo, o livro não usa o rótulo libertarianismo.",
        },
        {
          key: "ril-210-paternalismo-libertario-texto",
          supports:
            "Artigo de Rocha e Galuppo (2016): a recusa libertária da dimensão distributiva da justiça, citada literalmente (p. 136), e os métodos redistributivos execrados pela teoria libertária, citados literalmente (p. 142).",
        },
      ],
    },
    {
      slug: "paternalismo-libertario",
      number: 4,
      title: "Libertarianismos: o paternalismo libertário",
      objective:
        "Distinguir o paternalismo libertário do libertarianismo e identificar, segundo Rocha e Galuppo (2016), seus instrumentos, o debate sobre sua coerência e a proposta de aplicá-lo no Brasil por meio da indução.",
      minutes: 7,
      currentKeys: ["libertarianismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata de uma ideia que junta duas palavras que parecem opostas: paternalismo libertário. Ela se apoia no artigo de Rocha e Galuppo (2016), que discute a proposta de Cass Sunstein e Richard Thaler e sua aplicação no quadro da Constituição de 1988. A lição descreve a leitura dos autores, sem avaliá-la.",
        blocks: [
          { type: "heading", text: "Uma dificuldade para o libertarianismo" },
          {
            type: "quote",
            text: "Apesar de o libertarianismo defender uma concepção de justiça segundo a qual o Estado só pode atuar corretivamente, há dificuldade em colocar essa concepção em prática, pois, de acordo com estudos de análise econômica comportamental, o ordenamento jurídico influencia inevitavelmente o comportamento das pessoas, mesmo sem coerção.",
            sourceKey: "ril-210-paternalismo-libertario-texto",
            locator: "p. 135",
          },
          {
            type: "paragraph",
            text: "Segundo os autores, Sunstein e Thaler usam essa análise para mostrar que o direito sempre influencia escolhas. As normas-padrão tendem a ser mantidas, mesmo quando é possível escolher outra opção: o artigo cita um exemplo dado por Sunstein e Thaler em 2003, de países como a França e a Itália, cuja legislação presumia o consentimento para a doação de órgãos após a morte e onde 90% das pessoas mantinham os órgãos disponíveis, contra no máximo 20% nos Estados Unidos, onde era preciso manifestar a vontade de doar. As pessoas também usam pontos de partida oferecidos pelas normas para interpretar fatos, e suas escolhas variam conforme a formulação do problema. Como toda sociedade precisa de normas, o Estado, segundo os autores, “inevitavelmente interfere nas escolhas individuais, ainda que de maneira não coercitiva”.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "paragraph",
            text: "Os estudos indicam ainda que as pessoas têm preferências contraditórias, dificuldade de autocontrole e cometem erros sistemáticos. Isso cria problemas para a ideia do homo economicus, “tão cara às teorias da justiça de origem liberal, como a de Robert Nozick”. Em nota, os autores definem o homo economicus como a ideia de um homem “perfeitamente racional e capaz de fundamentar suas decisões exclusivamente por razões econômicas”.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          { type: "heading", text: "O que é o paternalismo libertário" },
          {
            type: "definition",
            term: "Paternalismo libertário",
            text: "Segundo Rocha e Galuppo (2016), o nome que Sunstein e Thaler dão a uma interferência não coercitiva e planejada, que procura conduzir as escolhas das pessoas para melhorar suas vidas, daí o paternalismo, mas que “insiste em preservar a liberdade de escolha (libertário), permitindo que as pessoas facilmente (com um custo muito baixo) possam evitar as opções paternalistas”. Para ser coerente com o libertarianismo, a melhora deve ser medida pelos critérios das próprias pessoas.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "paragraph",
            text: "Os autores explicam que o verbo usado por Sunstein e Thaler é nudge e preferem traduzi-lo como incitar. Quem organiza o contexto em que as pessoas decidem é chamado de arquiteto de escolhas; o Estado poderia usar de forma planejada as normas-padrão, os pontos de partida e a formulação das mensagens, indo além da justiça meramente corretiva, mas sem impor custos indevidos a quem prefere não seguir a opção sugerida.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          { type: "heading", text: "Coerente com o libertarianismo?" },
          {
            type: "paragraph",
            text: "Para Rocha e Galuppo (2016), a proposta não destoa das premissas libertárias: os indivíduos não são usados como simples instrumentos, porque a liberdade de escolha é preservada, e o fim buscado é o bem-estar deles segundo seus próprios critérios. Para os autores, “a afirmação de que a teoria libertária é necessariamente antipaternalista está equivocada”: quem pensa assim, como Sandel, teria uma concepção de paternalismo estreita demais. O critério que propõem está na forma da condução:",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "quote",
            text: "se a liberdade de escolha é preservada, o paternalismo é libertário; se a liberdade de escolha é cerceada, o paternalismo não pode ser considerado libertário.",
            sourceKey: "ril-210-paternalismo-libertario-texto",
            locator: "p. 142",
          },
          {
            type: "comparison",
            title: "Libertarianismo e paternalismo libertário, na leitura de Rocha e Galuppo (2016)",
            intro: "Os quadros seguem o mesmo roteiro: o foco de cada ideia, o papel do Estado e o que acontece com a liberdade de escolha.",
            orderNote: "A ordem segue a exposição do artigo; não indica preferência.",
            items: [
              {
                label: "Libertarianismo",
                heading: "Uma concepção de justiça",
                text: "Foco: a liberdade individual como direito por excelência, na versão de Nozick. Papel do Estado: atuar apenas corretivamente, num Estado mínimo. Liberdade de escolha: as escolhas cabem aos próprios sujeitos, sem intervenção de terceiros.",
                sources: ["ril-210-paternalismo-libertario-texto"],
              },
              {
                label: "Paternalismo libertário",
                heading: "Uma forma de intervenção",
                text: "Foco: o bem-estar das pessoas, segundo seus próprios critérios, diante dos limites da racionalidade. Papel do Estado: organizar o contexto das decisões com normas-padrão, pontos de partida e formulações. Liberdade de escolha: preservada, porque a opção sugerida pode ser evitada com custo muito baixo.",
                sources: ["ril-210-paternalismo-libertario-texto"],
              },
            ],
          },
          { type: "heading", text: "Indução no quadro da Constituição de 1988" },
          {
            type: "paragraph",
            text: "Na parte final, os autores tratam da intervenção do Estado no domínio econômico, cujos princípios estão nos arts. 170 a 179 da Constituição. Ela pode ser direta, quando o Estado atua como agente econômico, ou indireta, quando cria normas que ordenam a atividade econômica, como prevê o art. 174. Com base em Eros Grau, os autores distinguem duas posturas de intervenção indireta: a direção, com normas obrigatórias que proíbem ou estimulam condutas por meio de sanções, e a indução, que “é realizada mediante normas desprovidas de cogência, que deixam aberta a possibilidade de não seguir o comando normativo”. Para eles, a indução se aproxima do paternalismo libertário; entre os exemplos, citam regimes tributários definidos por padrão, dos quais se pode sair, e a divulgação de informações sobre os bens oferecidos no mercado.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "example",
            title: "Situação hipotética: a conta de luz de Serra Clara",
            text: "A prefeitura fictícia de Serra Clara quer reduzir o consumo de energia e discute três propostas: multar quem passar de um limite; inscrever automaticamente todos num plano de economia, do qual qualquer pessoa pode sair com um clique; e proibir certos aparelhos. Pelo critério de Rocha e Galuppo (2016), a segunda seria paternalismo libertário, porque conduz a escolha mas a preserva com custo muito baixo; a primeira se aproxima da direção, com sanção, e a terceira cerceia a escolha. O exemplo mostra como o critério classifica as propostas; não indica qual deve ser adotada nem prevê seus efeitos.",
            sources: ["ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As obras de Sunstein, Thaler, Sandel e Eros Grau não estão no acervo: as ideias deles chegam pela leitura de Rocha e Galuppo (2016). O artigo é de 2016, e a lição não reproduz as normas específicas que ele cita como exemplo, que podem ter mudado. O acervo não traz dados sobre os efeitos dessas políticas no Brasil nem a opinião de autores libertários sobre a proposta.",
          },
        ],
        relatedConcepts: [
          {
            term: "Homo economicus",
            explanation:
              "Na nota de Rocha e Galuppo (2016), a ideia de um homem perfeitamente racional, que decide apenas por razões econômicas; segundo os autores, os estudos comportamentais trazem problemas para ela.",
          },
          {
            term: "Arquiteto de escolhas",
            explanation: "Termo de Thaler e Sunstein citado por Rocha e Galuppo (2016) para quem organiza o contexto em que as pessoas tomam decisões.",
          },
          {
            term: "Intervenção por indução",
            explanation:
              "Segundo Rocha e Galuppo (2016), com base em Eros Grau, a intervenção feita por normas sem cogência, que deixam aberta a possibilidade de não seguir o comando.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Rocha e Galuppo (2016), o que torna um paternalismo libertário?",
            options: [
              { id: "a", text: "Ser praticado por um Estado mínimo." },
              { id: "b", text: "Preservar a liberdade de escolha, permitindo evitar a opção sugerida com custo muito baixo." },
              { id: "c", text: "Proibir as escolhas que prejudicam o próprio indivíduo." },
            ],
            correctOptionId: "b",
            explanation:
              "Para os autores, o que define o paternalismo libertário é a forma da condução: a liberdade de escolha é preservada. A alternativa a não é o critério; o artigo diz, ao contrário, que essa intervenção exige ir além da justiça meramente corretiva. A alternativa c cerceia a escolha e, pelo critério dos autores, não seria libertária.",
          },
          {
            id: "q2",
            prompt: "Que ideia, tão cara às teorias da justiça de origem liberal, os estudos de análise econômica comportamental põem em questão, segundo os autores?",
            options: [
              { id: "a", text: "A do homo economicus, um homem perfeitamente racional que decide apenas por razões econômicas." },
              { id: "b", text: "A do estado de natureza." },
              { id: "c", text: "A da separação entre os Poderes." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores afirmam que as descobertas sobre falhas nas escolhas individuais trazem problemas para o homo economicus, ideia cara a teorias como a de Nozick. As alternativas b e c tratam de temas que o artigo não liga aos estudos comportamentais.",
          },
          {
            id: "q3",
            prompt: "Como Rocha e Galuppo (2016), com base em Eros Grau, distinguem direção e indução?",
            options: [
              { id: "a", text: "A direção usa normas sem cogência; a indução usa sanções punitivas." },
              { id: "b", text: "As duas são formas de intervenção direta, em que o Estado atua como agente econômico." },
              { id: "c", text: "A direção usa normas obrigatórias com sanções; a indução usa normas sem cogência, que deixam aberta a possibilidade de não seguir o comando." },
            ],
            correctOptionId: "c",
            explanation:
              "É a distinção apresentada no artigo. A alternativa a inverte as duas posturas. A alternativa b confunde as posturas com a intervenção direta: direção e indução são, no artigo, formas de intervenção indireta, por meio de normas.",
          },
          {
            id: "q4",
            prompt: "Os autores concordam com a afirmação de que a teoria libertária é necessariamente antipaternalista?",
            options: [
              { id: "a", text: "Não: consideram a afirmação equivocada, baseada numa concepção de paternalismo estreita demais." },
              { id: "b", text: "Sim, e por isso rejeitam o paternalismo libertário." },
              { id: "c", text: "Sim, mas apenas no campo econômico." },
            ],
            correctOptionId: "a",
            explanation:
              "Rocha e Galuppo (2016) escrevem que essa afirmação está equivocada e que quem pensa assim, como Sandel, tem uma concepção de paternalismo estreita demais. As alternativas b e c contrariam essa posição: para os autores, o paternalismo libertário não destoa das premissas libertárias.",
          },
        ],
      },
      sources: [
        {
          key: "ril-210-paternalismo-libertario-texto",
          supports:
            "Artigo de Rocha e Galuppo (2016), com interpretação dos autores: a dificuldade de pôr em prática a concepção libertária, citada literalmente (p. 135); Sunstein e Thaler e o paternalismo libertário (p. 136–137); as normas-padrão, o exemplo da doação de órgãos, os pontos de partida e a formulação dos problemas (p. 139–140); a interferência inevitável do Estado, citada literalmente (p. 140); os limites da racionalidade, o homo economicus, citado literalmente, a definição de paternalismo libertário, citada literalmente, o critério da melhora e a tradução de nudge (p. 141); a ida além da justiça corretiva, a coerência com o libertarianismo, a crítica a Sandel e o critério, citados literalmente (p. 141–142); a intervenção direta e indireta e o arquiteto de escolhas (p. 143); direção e indução segundo Eros Grau, citada literalmente (p. 144); os regimes tributários por padrão e a divulgação de informações (p. 145).",
        },
      ],
    },
  ],
};
