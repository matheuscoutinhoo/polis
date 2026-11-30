import { DEEPENED_ON } from "../publishers";
import { licaoCorrelacaoCausalidade } from "./m14-l2-correlacao-causalidade";
import type { SeedModule } from "./types";

export const moduloLeituraCritica: SeedModule = {
  slug: "leitura-critica",
  number: 14,
  title: "Leitura crítica",
  summary:
    "Como ler informação política com método: fato, declaração e opinião; desinformação e serviços de checagem; números, tabelas e gráficos; correlação e causalidade; e como se estima o efeito de uma política pública.",
  area: "LEITURA_CRITICA",
  stage: "CONTEXT",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "fato-opiniao-e-desinformacao",
      number: 1,
      title: "Fato, declaração e opinião",
      objective: "Distinguir fatos verificáveis, declarações, opiniões e projeções e localizar o registro que confirma cada tipo de afirmação.",
      minutes: 6,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Uma mesma notícia pode misturar fatos, declarações, opiniões e previsões. Esta lição apresenta a definição de verdade factual do glossário do Programa de Combate à Desinformação do Supremo Tribunal Federal (STF), o critério de quatro tipos de afirmação usado pela Polis e as regras de checagem do Senado e da Câmara, e os aplica a um caso real: o segundo turno das eleições de 2026. A lição mostra como separar as afirmações; não avalia as decisões citadas.",
        blocks: [
          { type: "heading", text: "Fatos e questões opinativas" },
          {
            type: "paragraph",
            text: "O glossário do Programa de Combate à Desinformação do STF define verdade factual como a verdade dos fatos, que pode ser encontrada em termos objetivos, pela simples observação do mundo, e a contrapõe às questões opinativas:",
            sources: ["stf-glossario-desinformacao"],
          },
          {
            type: "quote",
            text: "Ao contrário do que ocorre com questões opinativas (sujeitas a subjetivismos e diferentes visões), a verdade factual finca pé na realidade, sendo, por isso, passível de ser desvendada de forma incontroversa, desde que os indivíduos que a procuram estejam de boa-fé.",
            sourceKey: "stf-glossario-desinformacao",
            locator: "p. 20",
          },
          {
            type: "paragraph",
            text: "O exemplo do glossário é a frase “A seleção brasileira jogou de amarelo”, que pode ser conferida. O mesmo glossário chama de válido o conhecimento baseado em informações confiáveis e “passíveis de serem confirmadas a partir de verificações fáticas, conjunturais, documentais ou científicas”. As definições são operacionais: segundo o próprio texto, refletem a realidade do programa e não pretendem substituir conceitos de outras instâncias técnicas, corporativas ou acadêmicas.",
            sources: ["stf-glossario-desinformacao"],
          },
          { type: "heading", text: "Quatro tipos de afirmação" },
          {
            type: "paragraph",
            text: "A Polis usa, como critério editorial próprio, quatro tipos de afirmação. Os serviços de checagem do Congresso seguem uma divisão parecida: o Senado Verifica não checa juízo de valor e orientação política, e o Comprove, da Câmara, avisa: “Não checamos opiniões, conceitos amplos nem tendências.”",
            sources: ["senado-verifica-politica-de-uso", "camara-comprove-politica-de-uso"],
          },
          {
            type: "comparison",
            title: "Critério usado pela Polis: quatro tipos de afirmação",
            orderNote: "Ordem do critério da Polis: do que se confere em registros ao que trata do futuro; não é uma classificação oficial.",
            items: [
              {
                label: "1",
                heading: "Fato verificável",
                text: "O que é: algo que pode ser conferido em um registro, como uma lei publicada, uma decisão judicial ou um resultado oficial. Como conferir: localizar o registro e ler o trecho. O que não prova: sozinho, não diz se uma decisão foi boa ou ruim.",
                sources: [],
              },
              {
                label: "2",
                heading: "Declaração",
                text: "O que é: aquilo que uma pessoa ou instituição disse, com autoria e data. Como conferir: achar a gravação, a nota ou a publicação original; o Senado Verifica começa identificando data, autor, fonte e origem da informação. O que não prova: mostra que a fala aconteceu, não que o conteúdo dela seja verdadeiro.",
                sources: ["senado-verifica-politica-de-uso"],
              },
              {
                label: "3",
                heading: "Opinião ou interpretação",
                text: "O que é: uma avaliação que depende de valores ou de um raciocínio. Como conferir: identificar quem avalia, com quais argumentos e a partir de quais dados. O que não prova: concordar ou discordar não a transforma em fato, e serviços como o Comprove não checam opiniões.",
                sources: ["camara-comprove-politica-de-uso"],
              },
              {
                label: "4",
                heading: "Projeção",
                text: "O que é: uma afirmação sobre o futuro, como uma previsão ou estimativa. Como conferir: ver quem projeta e com quais dados e hipóteses. O que não prova: não é um resultado; só poderá ser comparada com o que acontecer depois.",
                sources: [],
              },
            ],
          },
          { type: "heading", text: "Um caso real: o segundo turno de 2026" },
          {
            type: "example",
            title: "Caso real: resultado, decisão, declarações e avaliação no segundo turno de 2026",
            text: "Fato verificável: segundo a Agência Câmara, com dados do Tribunal Superior Eleitoral (TSE), Luiz Inácio Lula da Silva (PT) foi reeleito com 51,79% dos votos válidos, contra 48,21% de Flávio Bolsonaro (PL). Também é verificável, em notícia oficial do STF, que o ministro Cristiano Zanin estendeu a votação até as 19h nos locais onde as urnas não tinham sido fechadas às 17h. Declarações: segundo a Agência Senado, Lula disse que “Ninguém é obrigado a gostar do presidente eleito, mas ele foi eleito para governar para todos”, e Flávio afirmou: “As eleições deveriam ter sido anuladas.” Avaliação de autoridade: segundo a Agência Câmara, o presidente do TSE, ministro Kassio Nunes Marques, disse que não havia norma que autorizasse a prorrogação e que não houve comprometimento da apuração. As declarações provam o que cada um disse; a avaliação do ministro tem peso institucional, mas continua atribuída a ele. O caso mostra como separar os tipos de afirmação; não avalia a decisão de prorrogar a votação nem o pedido de anulação.",
            sources: ["agcamara-lula-reeleito", "stf-prorrogacao-votacao", "agsenado-lula-reeleito", "agcamara-tse-presidente"],
          },
          { type: "heading", text: "Como conferir cada tipo" },
          {
            type: "paragraph",
            text: "Para cada tipo, a pergunta muda. Diante de um fato, procura-se o registro original: no caso de 2026, a notícia do STF sobre a decisão e os resultados que as agências da Câmara e do Senado atribuem ao TSE. Diante de uma declaração, confere-se quem falou, quando e onde, como faz a metodologia do Senado Verifica, que identifica data, autor, fonte e origem da informação antes de apurar sua veracidade. Diante de uma opinião, identificam-se os argumentos e os dados em que ela se apoia. Diante de uma projeção, registra-se quem a fez e com que hipóteses. A próxima lição, Desinformação e checagem, trata do que acontece quando afirmações falsas ou imprecisas circulam.",
            sources: ["stf-prorrogacao-votacao", "senado-verifica-politica-de-uso"],
          },
          {
            type: "limit",
            title: "Sobre o critério e o caso",
            text: "Os quatro tipos de afirmação são um critério editorial da Polis; as fontes oficiais consultadas distinguem fatos de opiniões, mas não usam exatamente essa divisão. As definições do glossário do STF são operacionais, feitas para o programa do tribunal. Os resultados de 2026 vêm de notícias da Câmara e do Senado que citam o TSE, cujo portal não pôde ser consultado; as duas agências registram percentuais finais ligeiramente diferentes, tema da lição Números, tabelas e gráficos.",
          },
        ],
        relatedConcepts: [
          {
            term: "Verdade factual",
            explanation:
              "Segundo o glossário do programa do STF, a verdade dos fatos, que pode ser encontrada em termos objetivos, pela observação do mundo, ao contrário das questões opinativas.",
          },
          {
            term: "Conhecimento válido",
            explanation:
              "Para o mesmo glossário, conhecimento baseado em informações confiáveis e passíveis de confirmação por verificações fáticas, conjunturais, documentais ou científicas.",
          },
          {
            term: "Declaração atribuída",
            explanation: "No critério da Polis, o que uma pessoa ou instituição disse, com autoria e data; prova que a fala ocorreu, não que seu conteúdo seja verdadeiro.",
          },
          { term: "Projeção", explanation: "No critério da Polis, afirmação sobre o futuro, que só pode ser comparada com o que acontecer depois." },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Pelo critério usado pela Polis, o que a frase “O diretor da escola afirmou que a reforma do prédio terminou” comprova?",
            options: [
              { id: "a", text: "Que a reforma do prédio terminou." },
              { id: "b", text: "Que o diretor fez essa afirmação." },
              { id: "c", text: "Que a reforma foi bem feita." },
            ],
            correctOptionId: "b",
            explanation:
              "Uma declaração atribuída comprova que a pessoa disse aquilo, não que o conteúdo seja verdadeiro. Para saber se a reforma terminou, é preciso conferir um registro, como um documento de entrega da obra. Dizer que ela foi bem feita já seria uma opinião.",
          },
          {
            id: "q2",
            prompt: "Qual destas frases é uma opinião ou interpretação, pelo critério usado pela Polis?",
            options: [
              { id: "a", text: "“O horário publicado no diário oficial vai até as 21h.”" },
              { id: "b", text: "“A secretária disse que a praça recebeu mil visitantes.”" },
              { id: "c", text: "“A nova praça é o lugar mais agradável da cidade.”" },
              { id: "d", text: "“O número de visitantes deve crescer no próximo ano.”" },
            ],
            correctOptionId: "c",
            explanation:
              "“Mais agradável” é uma avaliação que depende de valores e gostos; nenhum registro pode confirmá-la. A frase a pode ser conferida no diário oficial, a b é uma declaração atribuída à secretária e a d é uma projeção sobre o futuro.",
          },
          {
            id: "q3",
            prompt: "No glossário do programa do STF, o que caracteriza a verdade factual?",
            options: [
              { id: "a", text: "Poder ser encontrada em termos objetivos, pela observação do mundo, ao contrário das questões opinativas." },
              { id: "b", text: "Ser a opinião da maioria das pessoas." },
              { id: "c", text: "Ter sido dita por uma autoridade." },
            ],
            correctOptionId: "a",
            explanation:
              "O glossário define a verdade factual como a verdade dos fatos, que pode ser encontrada em termos objetivos, e a opõe às questões opinativas, sujeitas a subjetivismos e diferentes visões. A opinião da maioria continua sendo opinião. E uma afirmação não vira fato por ter sido dita por uma autoridade: continua sendo uma declaração atribuída.",
          },
          {
            id: "q4",
            prompt: "No caso do segundo turno de 2026, que tipo de afirmação é a fala do presidente do TSE de que não houve comprometimento da apuração?",
            options: [
              { id: "a", text: "Um fato verificável, porque foi dita por uma autoridade." },
              { id: "b", text: "Uma projeção sobre o resultado." },
              { id: "c", text: "Uma declaração com a avaliação de uma autoridade, atribuída ao ministro." },
            ],
            correctOptionId: "c",
            explanation:
              "A fala, registrada pela Agência Câmara, é a avaliação do presidente do TSE: prova que ele a fez e tem peso institucional, mas continua sendo uma avaliação atribuída a ele. Ser dita por uma autoridade não a transforma em registro, como o resultado oficial ou a decisão do STF. Também não é projeção, porque trata do que já tinha ocorrido.",
          },
        ],
      },
      sources: [
        {
          key: "stf-glossario-desinformacao",
          supports:
            "Sustenta a definição de verdade factual, o contraste com as questões opinativas e o exemplo da seleção (p. 20); a definição de conhecimento válido (p. 9); e o caráter operacional das definições do glossário (p. 5).",
        },
        {
          key: "senado-verifica-politica-de-uso",
          supports:
            "Sustenta a metodologia do Senado Verifica, que identifica data, autor, fonte e origem da informação e apura sua veracidade, e o que o serviço não checa, como juízo de valor e orientação política.",
        },
        { key: "camara-comprove-politica-de-uso", supports: "Sustenta a regra do Comprove de não checar opiniões, conceitos amplos nem tendências." },
        {
          key: "agcamara-lula-reeleito",
          supports: "Sustenta o resultado do segundo turno de 2026 segundo o TSE: 51,79% dos votos válidos para Lula (PT) e 48,21% para Flávio Bolsonaro (PL).",
        },
        {
          key: "stf-prorrogacao-votacao",
          supports: "Sustenta a decisão do ministro Cristiano Zanin que estendeu a votação até as 19h nos locais onde as urnas não tinham sido fechadas às 17h.",
        },
        {
          key: "agsenado-lula-reeleito",
          supports:
            "Sustenta as declarações de Lula, de que ninguém é obrigado a gostar do presidente eleito, mas ele foi eleito para governar para todos, e de Flávio Bolsonaro, de que as eleições deveriam ter sido anuladas.",
        },
        {
          key: "agcamara-tse-presidente",
          supports:
            "Sustenta as avaliações do presidente do TSE, ministro Kassio Nunes Marques: não havia norma que autorizasse a prorrogação, e não houve comprometimento da apuração.",
        },
      ],
    },
    {
      slug: "desinformacao-e-checagem",
      number: 2,
      title: "Desinformação e checagem",
      objective: "Reconhecer as definições de desinformação e de desordem informacional adotadas pelo STF e descrever como funcionam os serviços públicos de checagem.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata do que acontece quando afirmações falsas, alteradas ou imprecisas circulam. Ela apresenta as definições do Programa de Combate à Desinformação do STF, as regras dos serviços de checagem do Senado e da Câmara, as dicas de checagem da Câmara e a política federal de educação midiática. A lição descreve esses instrumentos; não avalia sua eficácia.",
        blocks: [
          { type: "heading", text: "O que é desinformação" },
          {
            type: "quote",
            text: "Desinformação é toda declaração pública nociva baseada em dados falsos, alterados ou imprecisos",
            sourceKey: "stf-programa-combate-desinformacao",
            locator: "Você sabe o que é desinformação?",
          },
          {
            type: "paragraph",
            text: "Nociva quer dizer que causa dano. Segundo a página do programa, nos últimos anos a desinformação vem sendo usada para atacar grupos minorizados e socialmente vulneráveis, contaminar o debate público, minar o apoio à democracia e gerar desconfiança ou revolta contra pessoas, grupos ou instituições. O glossário do mesmo programa usa outra formulação, sem falar em declaração pública nem em dano: desinformação é “a disseminação de informações incorretas ou imprecisas com potencial de confundir, induzir a erro ou distorcer a percepção da realidade”. O programa foi instituído pela Resolução nº 742, de 27 de agosto de 2021, e tem três eixos: compreender a desinformação, reduzir o impacto das fake news e recuperar a confiança das pessoas.",
            sources: ["stf-programa-combate-desinformacao", "stf-glossario-desinformacao"],
          },
          {
            type: "definition",
            term: "Notícias falsas e fake news",
            text: "No glossário do STF, notícias falsas são uma modalidade de desinformação que imita elementos jornalísticos, como títulos, imagens e citação de fontes, para dar credibilidade a fatos falsos ou descontextualizados. O glossário desaconselha a expressão fake news: ela se banalizou, ganhou conotação política, estigmatiza o jornalismo profissional e é imprecisa, já que desinformação é um termo mais abrangente, que inclui, por exemplo, os deepfakes, falsificações realistas produzidas com inteligência artificial.",
            sources: ["stf-glossario-desinformacao"],
          },
          { type: "heading", text: "Desordem informacional" },
          {
            type: "paragraph",
            text: "O glossário chama de desordem informacional a situação em que a abundância de informações e dados, muitas vezes contraditórios ou imprecisos, “dificulta a capacidade das pessoas de discernir fatos, opiniões, notícias falsas, manipulações etc.”. Segundo o texto, o fenômeno ficou evidente na internet e nas redes sociais, onde a velocidade de disseminação supera a capacidade de verificação e análise crítica, o que abre terreno para a desinformação. No verbete sobre polarização, o glossário acrescenta que, em geral, especialistas consideram que ela amplifica a desinformação, porque pessoas com opiniões fortes são mais propensas a compartilhar conteúdos sensacionalistas.",
            sources: ["stf-glossario-desinformacao"],
          },
          { type: "heading", text: "Quem checa e como" },
          {
            type: "paragraph",
            text: "Segundo o glossário do STF, a checagem de fatos é um ramo especializado do jornalismo: por meio de um processo que inclui a apresentação das fontes, as agências de checagem conferem o grau de veracidade de mensagens virais ou declarações públicas relevantes. O Congresso também mantém serviços próprios, cada um limitado aos assuntos da sua Casa:",
            sources: ["stf-glossario-desinformacao"],
          },
          {
            type: "comparison",
            title: "Dois serviços públicos de checagem",
            orderNote: "Ordem alfabética dos serviços (Comprove, Senado Verifica); não indica preferência.",
            items: [
              {
                label: "Câmara",
                heading: "Comprove",
                text: "Como funciona: canal de WhatsApp da Câmara dos Deputados. O que checa: exclusivamente informações sobre a atividade legislativa, a estrutura e a administração da Câmara e a atuação dos deputados no mandato. O que não checa: opiniões, conceitos amplos, tendências, atos da vida privada e campanhas eleitorais. Resposta: um selo com explicação: Fato, Falso ou Impreciso.",
                sources: ["camara-comprove-politica-de-uso"],
              },
              {
                label: "Senado",
                heading: "Senado Verifica",
                text: "Como funciona: pedidos feitos pelos canais de atendimento do Senado e analisados pela Secretaria de Comunicação Social da Casa. O que checa: proposições e atividades legislativas, estrutura e administração do Senado e atividades dos senadores nas funções regimentais. O que não checa: juízo de valor, orientação política, conceitos amplos e opiniões pessoais que extrapolam a atividade legislativa. Método: identifica data, autor, fonte e origem, apura e aplica os selos Fato, Fake e Impreciso.",
                sources: ["senado-verifica-politica-de-uso"],
              },
            ],
          },
          { type: "heading", text: "Sinais de alerta e educação midiática" },
          {
            type: "paragraph",
            text: "Nas dicas de checagem do Comprove, a Câmara recomenda, entre outros pontos: desconfiar de mensagens alarmistas ou que se dizem exclusivas; identificar a fonte da informação e pesquisar sobre ela; checar se a notícia saiu em outros veículos de imprensa ou sites; desconfiar de textos com muitos adjetivos ou que pedem para compartilhar com o “maior número de pessoas”; observar sinais de edição em fotos, vídeos e áudios; ler a notícia até o fim; e não passar adiante mensagens de autenticidade duvidosa, ainda que se concorde com o conteúdo.",
            sources: ["camara-comprove-dicas-de-checagem"],
          },
          {
            type: "paragraph",
            text: "O glossário do STF descreve duas estratégias. O debunking, ou desmascaramento, expõe os elementos falsos, incorretos ou descontextualizados de uma afirmação pública. O prebunking é preventivo: constrói com antecedência mecanismos de resistência contra notícias falsas, com alertas, campanhas educativas e dicas de identificação. Para o glossário, a educação midiática desenvolve a capacidade de lidar criticamente com conteúdos digitais; no governo federal, ela é objeto da Estratégia Brasileira de Educação Midiática, política pública coordenada pela Secretaria de Comunicação Social da Presidência da República (Secom) para promover competências críticas, éticas e cidadãs de compreensão, análise, produção e circulação de conteúdos.",
            sources: ["stf-glossario-desinformacao", "secom-educacao-midiatica"],
          },
          {
            type: "example",
            title: "Situação hipotética: a mensagem sobre a ponte de Porto Lindo",
            text: "Moradores da cidade fictícia de Porto Lindo recebem pelo celular uma mensagem inventada para este exemplo: “URGENTE! A Câmara Municipal aprovou ontem, em segredo, o fechamento da ponte. Compartilhe com todos antes que apaguem!”. Seguindo as dicas do Comprove, uma moradora nota o tom alarmista e o pedido de compartilhamento, procura a fonte, que não aparece, e verifica que nenhum veículo publicou a notícia. Depois, procura o registro original: a pauta e a ata da sessão no site da Câmara Municipal. Enquanto não encontra confirmação, não repassa a mensagem. O exemplo mostra passos de checagem; não indica se a mensagem é verdadeira ou falsa.",
            sources: ["camara-comprove-dicas-de-checagem"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As definições do glossário são operacionais, feitas para o programa do STF, e a própria página do tribunal avisa que elas não substituem conceitos de outras instâncias. O Comprove e o Senado Verifica checam só conteúdos sobre as próprias Casas. O acervo não traz avaliações sobre a eficácia desses serviços, do programa do STF ou da Estratégia Brasileira de Educação Midiática, nem os documentos da estratégia.",
          },
        ],
        relatedConcepts: [
          {
            term: "Desordem informacional",
            explanation:
              "Para o glossário do STF, situação em que a abundância de informações, muitas vezes contraditórias ou imprecisas, dificulta distinguir fatos, opiniões, notícias falsas e manipulações.",
          },
          {
            term: "Debunking e prebunking",
            explanation:
              "No glossário do STF, a exposição dos elementos falsos de uma afirmação pública e a construção antecipada de resistência contra notícias falsas.",
          },
          {
            term: "Agência de checagem",
            explanation:
              "Segundo o glossário do STF, organização de um ramo especializado do jornalismo que confere o grau de veracidade de mensagens virais ou declarações públicas, apresentando as fontes.",
          },
          {
            term: "Educação midiática",
            explanation:
              "Para o glossário do STF, o desenvolvimento da capacidade de lidar criticamente com conteúdos digitais; é tema de uma política pública federal coordenada pela Secom.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Qual definição de desinformação aparece na página do Programa de Combate à Desinformação do STF?",
            options: [
              { id: "a", text: "Toda opinião contrária a uma instituição." },
              { id: "b", text: "Toda declaração pública nociva baseada em dados falsos, alterados ou imprecisos." },
              { id: "c", text: "Qualquer notícia publicada sem a assinatura de um jornalista." },
            ],
            correctOptionId: "b",
            explanation:
              "A página do programa define desinformação como declaração pública nociva baseada em dados falsos, alterados ou imprecisos. Uma opinião contrária a uma instituição não é, só por isso, desinformação: o próprio glossário do STF distingue questões opinativas de fatos. A falta de assinatura não aparece na definição.",
          },
          {
            id: "q2",
            prompt: "Por que o glossário do STF desaconselha a expressão fake news?",
            options: [
              {
                id: "a",
                text: "Porque o termo se banalizou, ganhou conotação política, estigmatiza o jornalismo profissional e é menos abrangente que desinformação.",
              },
              { id: "b", text: "Porque fake news é um crime previsto na Constituição." },
              { id: "c", text: "Porque só as agências de checagem podem usar o termo." },
            ],
            correctOptionId: "a",
            explanation:
              "O glossário lista quatro razões: banalização, conotação política, estigmatização do jornalismo profissional e imprecisão, já que desinformação é um termo mais abrangente. Nenhuma fonte desta lição trata a expressão como crime previsto na Constituição, e o glossário não reserva o termo às agências de checagem.",
          },
          {
            id: "q3",
            prompt: "O que o Comprove, da Câmara, checa?",
            options: [
              { id: "a", text: "Qualquer informação que circule nas redes, inclusive opiniões." },
              { id: "b", text: "As campanhas eleitorais dos deputados federais." },
              { id: "c", text: "Informações sobre a atividade legislativa, a estrutura e a administração da Câmara e a atuação dos deputados no mandato." },
            ],
            correctOptionId: "c",
            explanation:
              "A política de uso diz que o Comprove checa exclusivamente esses conteúdos. Ele não checa opiniões, conceitos amplos nem tendências, e exclui expressamente as campanhas eleitorais de deputados federais.",
          },
          {
            id: "q4",
            prompt: "Uma mensagem diz: “URGENTE! Compartilhe antes que apaguem!”. Quais sinais de alerta das dicas do Comprove ela apresenta?",
            options: [
              { id: "a", text: "Tom alarmista e pedido para compartilhar com muitas pessoas." },
              { id: "b", text: "Sinais de edição em fotos ou vídeos." },
              { id: "c", text: "Áudio de autenticidade duvidosa." },
            ],
            correctOptionId: "a",
            explanation:
              "As dicas pedem para desconfiar de mensagens alarmistas e das que pedem compartilhamento com o maior número de pessoas, e a frase reúne os dois sinais. Edição de imagens e áudios duvidosos também são sinais de alerta nas dicas, mas não aparecem nessa mensagem, que é só texto.",
          },
        ],
      },
      sources: [
        {
          key: "stf-programa-combate-desinformacao",
          supports:
            "Sustenta a definição de desinformação da página do programa; seus usos (atacar grupos minorizados e vulneráveis, contaminar o debate público, minar o apoio à democracia e gerar desconfiança ou revolta); a instituição pela Resolução nº 742, de 27/8/2021; os três eixos; e o aviso de que as definições do glossário não substituem conceitos de outras instâncias.",
        },
        {
          key: "stf-glossario-desinformacao",
          supports:
            "Sustenta a checagem de fatos pelas agências (p. 6); debunking e deepfakes (p. 10); a definição de desinformação do glossário (p. 11); desordem informacional e educação midiática (p. 12); as razões para desaconselhar a expressão fake news (p. 13); notícias falsas (p. 17); polarização e prebunking (p. 18).",
        },
        {
          key: "camara-comprove-politica-de-uso",
          supports:
            "Sustenta o Comprove como canal de WhatsApp da Câmara; o que checa e o que não checa (opiniões, conceitos amplos, tendências, vida privada, campanhas eleitorais); e a resposta com os selos Fato, Falso ou Impreciso.",
        },
        {
          key: "senado-verifica-politica-de-uso",
          supports:
            "Sustenta o funcionamento do Senado Verifica pelos canais de atendimento, com checagem pela Secretaria de Comunicação Social do Senado; o que é e o que não é checado; e a metodologia, com identificação de data, autor, fonte e origem, apuração e selos Fato, Fake e Impreciso.",
        },
        {
          key: "camara-comprove-dicas-de-checagem",
          supports:
            "Sustenta as dicas de checagem: desconfiar de mensagens alarmistas ou exclusivas, identificar a fonte, checar outros veículos, desconfiar de textos com muitos adjetivos ou pedidos de compartilhamento, observar edição em imagens, vídeos e áudios, ler até o fim e não repassar mensagens de autenticidade duvidosa.",
        },
        {
          key: "secom-educacao-midiatica",
          supports:
            "Sustenta a Estratégia Brasileira de Educação Midiática como política pública coordenada pela Secom da Presidência, com o objetivo de promover competências críticas, éticas e cidadãs de compreensão, análise, produção e circulação de conteúdos.",
        },
      ],
    },
    {
      slug: "graficos-tabelas-e-numeros",
      number: 3,
      title: "Números, tabelas e gráficos",
      objective: "Ler um número da vida pública perguntando o que ele mede, sobre qual base, em que momento, com qual critério e a partir de quem.",
      minutes: 6,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Números dão precisão ao debate público, mas cada um depende de escolhas: o que se conta, sobre qual total, quando e a partir de quem. Esta lição usa casos reais documentados no acervo, como a taxa de renovação da Câmara e os resultados do segundo turno de 2026, e orientações do guia de avaliação de políticas da Casa Civil e do IBGE Educa. A lição ensina a fazer perguntas aos números; não avalia as instituições que os divulgaram.",
        blocks: [
          { type: "heading", text: "Todo número tem um critério" },
          {
            type: "example",
            title: "Caso real: a taxa de renovação da Câmara em 2026",
            text: "Em 5 de outubro de 2026, a Agência Câmara informou que 173 dos 513 deputados federais eleitos exerceriam o primeiro mandato, uma taxa de renovação de 33,72%. A notícia foi atualizada depois: o percentual divulgado no início era de 35,67% e foi alterado por causa de uma mudança no conceito de deputado novo. Antes, era deputado novo quem nunca tinha sido eleito ou tomado posse como efetivo; depois, passou a ser quem nunca exerceu o mandato na Câmara, nem mesmo como suplente. A eleição era a mesma; mudou a definição do que se contava. O caso mostra que a definição vem antes do número; não indica qual critério é melhor.",
            sources: ["agcamara-renovacao"],
          },
          {
            type: "paragraph",
            text: "Por isso, a primeira pergunta diante de uma taxa é o que exatamente foi contado. Nesta lição, chamamos de critério a regra que decide o que entra na contagem.",
            sources: [],
          },
          { type: "heading", text: "Percentual de quê?" },
          {
            type: "definition",
            term: "Base de um percentual",
            text: "Nesta lição, base é o total sobre o qual se calcula um percentual. No segundo turno de 2026, segundo a Agência Câmara, Lula teve 51,79% dos votos válidos e, segundo o TSE, 19,22% dos eleitores aptos deixaram de votar. As duas porcentagens têm bases diferentes: uma se refere aos votos válidos; a outra, a todos os eleitores aptos, que, segundo o presidente do TSE, eram mais de 158 milhões. Como a base dos eleitores aptos é maior, a mesma quantidade de votos representa uma parte menor dela. As fontes do acervo não definem voto válido; a Agência Senado registra que brancos e nulos somaram 3,24%.",
            sources: ["agcamara-lula-reeleito", "agcamara-tse-presidente", "agsenado-lula-reeleito"],
          },
          {
            type: "paragraph",
            text: "Também vale perguntar como os percentuais se somam. Na pesquisa do Ministério da Educação (MEC) sobre a lei que restringe celulares nas escolas, “92% dos gestores escolares afirmam que a legislação já está sendo implementada nas instituições, sendo que 45% consideram o processo consolidado e 47% avaliam que a implementação está em curso”: o número maior é a soma de duas respostas diferentes. Na mesma pesquisa, a restrição do celular em todos os espaços escolares passou de 20% para 48% das escolas. Nesta lição, ponto percentual é a diferença entre dois percentuais: de 20% para 48%, a alta é de 28 pontos percentuais, o que é diferente de dizer que cresceu 28%.",
            sources: ["mec-pesquisa-2026"],
          },
          { type: "heading", text: "Quando e segundo quem" },
          {
            type: "paragraph",
            text: "Números de apuração mudam ao longo da noite. Segundo a Agência Senado, Lula foi considerado reeleito pelo TSE às 21h08, com 97,69% da apuração concluída, quando tinha 51,74% dos válidos; ao fim da apuração, às 22h33, tinha 51,78%. A Agência Câmara publicou 51,79%. A abstenção aparece como 19,22% na Agência Câmara e como 19,21% na Agência Senado e na fala do presidente do TSE. As fontes não explicam essas pequenas diferenças. Por isso, ao citar um número, convém anotar a fonte, a data ou o horário e se ele é parcial ou final.",
            sources: ["agsenado-lula-reeleito", "agcamara-lula-reeleito", "agcamara-tse-presidente"],
          },
          { type: "heading", text: "Pesquisas, tabelas e gráficos" },
          {
            type: "paragraph",
            text: "Em uma pesquisa, importa saber quem respondeu. A do MEC divulgou, nessa primeira etapa, a percepção dos gestores escolares; os dados de professores ficariam para depois. A notícia informa dados representativos das escolas públicas e privadas. Segundo o guia de avaliação de políticas da Casa Civil, com amostragem probabilística os resultados podem ser generalizados para toda a população, “dentro dos limites estatísticos de erro”; já a amostragem não probabilística não permite estabelecer margem de erro nem garantir que a amostra represente a população de interesse.",
            sources: ["mec-pesquisa-2026", "casacivil-guia-avaliacao-ex-post"],
          },
          {
            type: "paragraph",
            text: "Tabelas pedem leitura atenta. Ao ler uma tabela sobre a representação dos estados na Câmara, Coelho e Salles (2015) concluem que, na prática, é como se o voto de um habitante de Roraima pesasse 14 vezes mais do que o de um habitante de São Paulo. Em gráficos, uma atividade do IBGE Educa cita a habilidade EF09MA21 da BNCC: identificar, em gráficos divulgados pela mídia, elementos que podem induzir a erros de leitura, às vezes de propósito, como escalas inapropriadas e legendas não explicitadas corretamente.",
            sources: ["pnap-ciencia-politica", "ibge-educa-graficos-e-tabelas"],
          },
          {
            type: "example",
            title: "Situação hipotética: dois gráficos da mesma pesquisa em Vale do Sabiá",
            text: "Os números são inventados. Uma pesquisa em Vale do Sabiá mostra 52% de aprovação a uma praça nova e 48% de desaprovação. No primeiro gráfico de barras, o eixo vertical começa no zero, e as duas barras ficam quase do mesmo tamanho. No segundo, o eixo começa em 45%: a barra de 52% parece mais que o dobro da de 48%, embora a diferença seja de 4 pontos percentuais. Nesta lição, escala é a régua do gráfico, que define onde começam e terminam os eixos. O exemplo mostra por que olhar a escala antes de comparar barras; não diz se a pesquisa é boa nem se a praça é aprovada.",
            sources: [],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Do material do IBGE Educa, o acervo traz só a habilidade citada, e a página não pôde ser consultada de novo. As fontes não definem voto válido nem explicam as pequenas diferenças entre as agências. Critério, base, ponto percentual e escala são definições de trabalho desta lição. A lição não ensina a calcular margens de erro.",
          },
        ],
        relatedConcepts: [
          { term: "Base de um percentual", explanation: "Nesta lição, o total sobre o qual o percentual é calculado, como os votos válidos ou os eleitores aptos." },
          { term: "Ponto percentual", explanation: "Nesta lição, a diferença entre dois percentuais: de 20% para 48%, são 28 pontos percentuais." },
          {
            term: "Amostragem probabilística",
            explanation: "Segundo o guia da Casa Civil, a que permite generalizar os resultados de uma amostra para toda a população, dentro dos limites estatísticos de erro.",
          },
          {
            term: "Escala de um gráfico",
            explanation:
              "Nesta lição, a régua que define onde começam e terminam os eixos; a habilidade EF09MA21 citada pelo IBGE Educa inclui escalas inapropriadas entre os elementos que podem induzir a erros de leitura.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Por que a taxa de renovação da Câmara divulgada em 2026 mudou de 35,67% para 33,72%?",
            options: [
              { id: "a", text: "Porque houve uma nova eleição." },
              { id: "b", text: "Porque mudou o conceito de deputado novo usado na contagem." },
              { id: "c", text: "Porque o número de cadeiras da Câmara diminuiu." },
            ],
            correctOptionId: "b",
            explanation:
              "A atualização da notícia informa que o percentual foi alterado por causa da mudança de conceito sobre deputado novo, que passou a excluir quem já tinha exercido o mandato como suplente. Não houve nova eleição, e o total continuou sendo de 513 deputados.",
          },
          {
            id: "q2",
            prompt: "Lula teve 51,79% dos votos válidos, e 19,22% dos eleitores aptos deixaram de votar. O que se pode dizer desses dois percentuais?",
            options: [
              { id: "a", text: "Que têm bases diferentes: um se refere aos votos válidos; o outro, aos eleitores aptos." },
              { id: "b", text: "Que, somados, dão o total de eleitores." },
              { id: "c", text: "Que um deles está errado, porque não somam 100%." },
            ],
            correctOptionId: "a",
            explanation:
              "Cada percentual é calculado sobre um total diferente, por isso não faz sentido somá-los nem esperar que fechem 100%. A base dos votos válidos é menor que a dos eleitores aptos, que, segundo o presidente do TSE, passavam de 158 milhões.",
          },
          {
            id: "q3",
            prompt: "Na pesquisa do MEC, a restrição do celular em todos os espaços escolares passou de 20% para 48% das escolas. Qual é a diferença, em pontos percentuais?",
            options: [
              { id: "a", text: "48 pontos percentuais." },
              { id: "b", text: "20 pontos percentuais." },
              { id: "c", text: "28 pontos percentuais." },
            ],
            correctOptionId: "c",
            explanation:
              "A diferença entre 48% e 20% é de 28 pontos percentuais. O número 48 é o percentual final, e 20, o inicial; nenhum deles, sozinho, mede a variação.",
          },
          {
            id: "q4",
            prompt: "Segundo o guia da Casa Civil, o que a amostragem não probabilística não permite?",
            options: [
              { id: "a", text: "Fazer perguntas fechadas nos questionários." },
              { id: "b", text: "Estabelecer a margem de erro da pesquisa e garantir que a amostra represente a população de interesse." },
              { id: "c", text: "Entrevistar gestores escolares." },
            ],
            correctOptionId: "b",
            explanation:
              "O guia afirma que, sem uma probabilidade de seleção atribuída a cada unidade, não é possível estabelecer margem de erro nem garantir representatividade. Perguntas fechadas dizem respeito ao formato do questionário, não ao tipo de amostragem; e entrevistar gestores é uma escolha de quem se quer ouvir.",
          },
        ],
      },
      sources: [
        {
          key: "agcamara-renovacao",
          supports:
            "Sustenta os 173 deputados de primeiro mandato entre os 513 eleitos, a taxa de 33,72%, o percentual inicial de 35,67% e a mudança no conceito de deputado novo, com as duas definições.",
        },
        {
          key: "agcamara-lula-reeleito",
          supports: "Sustenta os 51,79% dos votos válidos de Lula e, segundo o TSE, os 19,22% de eleitores aptos que deixaram de votar.",
        },
        {
          key: "agcamara-tse-presidente",
          supports: "Sustenta, segundo o presidente do TSE, os mais de 158 milhões de eleitores aptos no segundo turno e a abstenção de 19,21%.",
        },
        {
          key: "agsenado-lula-reeleito",
          supports:
            "Sustenta a reeleição declarada pelo TSE às 21h08, com 97,69% da apuração concluída e 51,74% dos válidos; o resultado final de 51,78% às 22h33; a abstenção de 19,21%; e os 3,24% de votos brancos e nulos.",
        },
        {
          key: "mec-pesquisa-2026",
          supports:
            "Sustenta a citação sobre os 92% de gestores que afirmam que a lei já está sendo implementada (45% consolidado e 47% em curso); a restrição em todos os espaços, de 20% para 48% das escolas; a divulgação, na primeira etapa, da percepção dos gestores, com dados de professores para depois; e os dados representativos das escolas públicas e privadas.",
        },
        {
          key: "casacivil-guia-avaliacao-ex-post",
          supports:
            "Sustenta que a amostragem probabilística permite generalizar resultados para toda a população dentro dos limites estatísticos de erro (p. 247) e que a não probabilística não permite estabelecer margem de erro nem garantir representatividade (Boxe 5, p. 265).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a leitura de Coelho e Salles (2015) da tabela de representação na Câmara: na prática, é como se o voto de um habitante de Roraima pesasse 14 vezes mais do que o de um habitante de São Paulo (p. 117–118).",
        },
        {
          key: "ibge-educa-graficos-e-tabelas",
          supports:
            "Sustenta a habilidade EF09MA21 da BNCC: identificar, em gráficos divulgados pela mídia, elementos que podem induzir, às vezes propositadamente, erros de leitura, como escalas inapropriadas e legendas não explicitadas corretamente.",
        },
      ],
    },
    licaoCorrelacaoCausalidade,
    {
      slug: "avaliacao-de-impacto",
      number: 5,
      title: "Como se estima o efeito de uma política",
      objective:
        "Explicar o contrafactual e por que comparações simples, de antes e depois ou entre participantes e não participantes, não bastam para medir o impacto de uma política.",
      minutes: 6,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Se a correlação e a percepção não provam causa, como se mede o efeito de uma política? Esta lição apresenta o raciocínio da avaliação de impacto descrito no guia da Casa Civil: o contrafactual, as duas comparações que o guia chama de ingênuas, o viés de seleção e o sorteio como método de referência. A lição explica conceitos; não ensina cálculos nem avalia políticas reais.",
        blocks: [
          { type: "heading", text: "O contrafactual" },
          {
            type: "quote",
            text: "Para se calcular o impacto de uma política sobre um beneficiário, é preciso observar, ao mesmo tempo, o que aconteceu com ele ao ser atendido pela política e o que teria acontecido se não tivesse participado.",
            sourceKey: "casacivil-guia-avaliacao-ex-post",
            locator: "Boxe 3, p. 264",
          },
          {
            type: "definition",
            term: "Contrafactual",
            text: "É a segunda parte dessa comparação: o que teria acontecido sem a política. Segundo o guia, a diferença entre as duas situações é o efeito causado pela política, isto é, o seu impacto, mas não é possível observar as duas ao mesmo tempo. Por isso, o contrafactual precisa ser estimado, e os métodos de avaliação diferem justamente na forma de estimá-lo.",
            sources: ["casacivil-guia-avaliacao-ex-post"],
          },
          {
            type: "paragraph",
            text: "O guia recomenda pensar a avaliação antes mesmo da implementação da política, para garantir dados de antes da intervenção, a chamada linha de base, e permitir a construção de um grupo de comparação.",
            sources: ["casacivil-guia-avaliacao-ex-post"],
          },
          { type: "heading", text: "Duas comparações ingênuas" },
          {
            type: "paragraph",
            text: "O guia discute duas formas de comparação que chama de ingênuas, usadas com frequência por não especialistas em discussões sobre os efeitos de políticas. Nenhuma delas gera estimativas confiáveis, mas as duas ajudam a entender os problemas que os outros métodos enfrentam:",
            sources: ["casacivil-guia-avaliacao-ex-post"],
          },
          {
            type: "comparison",
            title: "As comparações que o guia considera insuficientes",
            orderNote: "A ordem segue o guia; as duas comparações têm o mesmo problema de fundo: não isolam os outros fatores.",
            items: [
              {
                label: "1",
                heading: "Antes e depois",
                text: "Como funciona: compara o indicador do grupo atendido antes e depois da política e trata a diferença como efeito. Suposição escondida: a de que nenhum outro fator agiu ao longo do tempo, ou de que todos se anularam. Conclusão do guia: a simples diferença de antes e depois não fornece uma estimativa confiável do impacto.",
                sources: ["casacivil-guia-avaliacao-ex-post"],
              },
              {
                label: "2",
                heading: "Participantes e não participantes",
                text: "Como funciona: compara quem participou com um grupo qualquer que não participou e trata esse grupo como se fosse o contrafactual. Suposição escondida: a de que os grupos seriam iguais sem a política. Problema apontado: eles podem diferir em características observáveis e não observáveis, como motivação, que influenciam tanto a decisão de participar quanto os resultados.",
                sources: ["casacivil-guia-avaliacao-ex-post"],
              },
            ],
          },
          { type: "heading", text: "Viés de seleção" },
          {
            type: "paragraph",
            text: "A segunda comparação esbarra no que o guia chama de viés de seleção: ele ocorre quando certas características afetam, ao mesmo tempo, quem é selecionado para a política e os resultados esperados. No exemplo do guia, se a inscrição num curso de qualificação for voluntária, os mais motivados podem ser justamente os que se inscrevem; como eles também se esforçam mais para conseguir emprego, um resultado melhor pode vir da motivação, e não do curso.",
            sources: ["casacivil-guia-avaliacao-ex-post"],
          },
          { type: "heading", text: "Sorteio e grupo de controle" },
          {
            type: "paragraph",
            text: "Para o guia, a identificação do contrafactual fica mais fácil quando os participantes, o grupo de tratamento, e os não participantes, o grupo de controle, são escolhidos de forma aleatória. Se as vagas de um curso forem menos que os candidatos, um sorteio pode decidir quem as recebe; com muitos candidatos, sorteados e não sorteados tendem a ser parecidos em tudo, inclusive no que não se observa, e a diferença posterior entre eles pode ser atribuída à política. Por isso, o guia considera a seleção aleatorizada o método de referência. Quando o sorteio não é possível, há métodos não experimentais, que usam hipóteses para construir um grupo de comparação.",
            sources: ["casacivil-guia-avaliacao-ex-post"],
          },
          {
            type: "paragraph",
            text: "O guia distingue ainda dois tipos de validade. A validade interna é a capacidade de estimar uma relação causal; a validade externa, a possibilidade de generalizar o resultado para uma população além do grupo avaliado, por exemplo ao levar um programa bem avaliado a outro lugar.",
            sources: ["casacivil-guia-avaliacao-ex-post"],
          },
          {
            type: "example",
            title: "Situação hipotética: o reforço escolar de Vale do Sabiá",
            text: "Os números são inventados. Em Vale do Sabiá, cidade fictícia, a prefeitura cria aulas de reforço, e a aprovação nas escolas participantes sobe de 80% para 86%. Comparar só o antes e o depois ignora outros fatores, como um programa estadual criado no mesmo ano. Comparar com as escolas que não aderiram também é arriscado: talvez tenham aderido justamente as escolas com equipes mais empenhadas, um caso de viés de seleção. Se houvesse mais escolas interessadas do que vagas, um sorteio permitiria comparar grupos parecidos, e a diferença entre sorteadas e não sorteadas estimaria o efeito do reforço. O exemplo mostra o raciocínio do guia; não indica se o programa funciona.",
            sources: ["casacivil-guia-avaliacao-ex-post"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O guia apresenta vários métodos não experimentais que esta lição não detalha. Segundo o próprio guia, executar uma avaliação de impacto exige instrumental estatístico e matemático avançado, embora interpretar os resultados não exija. A lição não avalia nenhuma política real.",
          },
        ],
        relatedConcepts: [
          { term: "Contrafactual", explanation: "Segundo o guia da Casa Civil, o que teria acontecido sem a política; não é observável e precisa ser estimado." },
          {
            term: "Grupo de controle",
            explanation: "Segundo o guia, o grupo de não participantes usado para representar o contrafactual; a seleção aleatória torna os grupos comparáveis.",
          },
          {
            term: "Viés de seleção",
            explanation: "Para o guia, distorção que ocorre quando certas características afetam ao mesmo tempo a seleção dos beneficiários e os resultados esperados.",
          },
          {
            term: "Validade externa",
            explanation: "Segundo o guia, a possibilidade de generalizar o resultado de uma avaliação para uma população além do grupo avaliado.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "O que é o contrafactual, na avaliação de impacto?",
            options: [
              { id: "a", text: "O que teria acontecido sem a política." },
              { id: "b", text: "O que aconteceu com os participantes depois da política." },
              { id: "c", text: "A média do indicador antes da política." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo o guia, o contrafactual é o que teria acontecido com os beneficiários se não tivessem participado; ele não é observável e precisa ser estimado. O que aconteceu com os participantes é o resultado observado, a outra metade da comparação. Usar a média de antes como contrafactual é justamente a comparação de antes e depois que o guia considera insuficiente.",
          },
          {
            id: "q2",
            prompt: "Por que, segundo o guia, a simples comparação de antes e depois não fornece uma estimativa confiável do impacto?",
            options: [
              { id: "a", text: "Porque os dados de antes da política são sempre falsos." },
              { id: "b", text: "Porque o método só vale para políticas federais." },
              { id: "c", text: "Porque supõe que nenhum outro fator agiu ao longo do tempo, ou que todos se anularam." },
            ],
            correctOptionId: "c",
            explanation:
              "O guia explica que essa comparação carrega a suposição de que outros fatores não atuaram, ou atuaram de forma muito específica, ao longo do tempo, o que é muito improvável. O problema não está nos dados de antes, que o guia considera imprescindíveis como linha de base, nem no nível de governo da política.",
          },
          {
            id: "q3",
            prompt: "Um curso de inscrição voluntária atrai os trabalhadores mais motivados. Que problema isso cria ao comparar inscritos e não inscritos?",
            options: [
              { id: "a", text: "Um problema de validade externa." },
              { id: "b", text: "Viés de seleção: a motivação pode explicar parte da diferença nos resultados." },
              { id: "c", text: "Nenhum, porque a motivação não influencia a busca de emprego." },
            ],
            correctOptionId: "b",
            explanation:
              "É o exemplo do guia: os mais motivados se inscrevem e também se esforçam mais para conseguir emprego, então parte da diferença pode vir da motivação, e não do curso. Validade externa trata de generalizar resultados para outra população, que é outro problema. E o guia parte justamente da ideia de que a motivação pode influenciar o resultado.",
          },
          {
            id: "q4",
            prompt: "Por que o guia considera a seleção aleatorizada o método de referência?",
            options: [
              { id: "a", text: "Porque é sempre o método mais barato." },
              { id: "b", text: "Porque dispensa a coleta de dados." },
              { id: "c", text: "Porque gera grupos de tratamento e de controle parecidos, inclusive em características não observáveis." },
            ],
            correctOptionId: "c",
            explanation:
              "Com sorteio e muitos candidatos, os grupos tendem a ser equivalentes em tudo, e a diferença posterior pode ser atribuída à política. O guia não diz que o método é o mais barato: lista recursos financeiros e humanos e a escala da intervenção entre os fatores da escolha. E a avaliação continua dependendo de dados sobre os dois grupos.",
          },
        ],
      },
      sources: [
        {
          key: "casacivil-guia-avaliacao-ex-post",
          supports:
            "Sustenta a linha de base e o instrumental estatístico exigido, com interpretação acessível (p. 262); o planejamento prévio da avaliação e o contrafactual, com o impacto como diferença entre as duas situações e a necessidade de estimá-lo (p. 264); o viés de seleção e o exemplo do curso voluntário (p. 265–266); as duas comparações ingênuas, os grupos de tratamento e de controle e as validades interna e externa (p. 266); a comparação de antes e depois (p. 266–267); a comparação entre tratados e não tratados e os métodos experimentais e não experimentais (p. 268); o sorteio de vagas e a seleção aleatorizada como método de referência, com os fatores da escolha do método (p. 268–269).",
        },
      ],
    },
  ],
};
