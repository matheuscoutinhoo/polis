import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloComunismo: SeedModule = {
  slug: "comunismo",
  number: 9,
  title: "Comunismo",
  summary:
    "O comunismo segundo as fontes do acervo: a teoria de Marx sobre a história, a exploração e a revolução, com a ditadura do proletariado e a sociedade sem classes e sem Estado como ponto de chegada. Também os partidos e regimes comunistas do século XX, de Lênin, Gramsci e o eurocomunismo ao totalitarismo e às mudanças na China.",
  area: "IDEIAS",
  stage: "PERSPECTIVES",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "luta-de-classes-e-sociedade-sem-estado",
      number: 1,
      title: "Comunismo: luta de classes e materialismo histórico",
      objective:
        "Explicar como Coelho e Salles (2015), Coelho (2014) e o Manifesto Comunista apresentam a história como luta de classes e o lugar do comunismo nessa teoria.",
      minutes: 7,
      currentKeys: ["comunismo"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição abre o módulo com a teoria da história que, segundo os livros didáticos de Ricardo Corrêa Coelho e Helena da Motta Salles (2015) e de Coelho (2014), sustenta o pensamento de Marx: o materialismo histórico e a luta de classes. Usa também o Manifesto do Partido Comunista, de Karl Marx e Friedrich Engels (1848), texto programático que registra o que os autores defendiam, sem comprovar suas teses. A lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Os sentidos de comunismo nas fontes" },
          {
            type: "definition",
            term: "Comunismo, no pensamento de Marx",
            text: "Segundo Coelho e Salles (2015), o estágio que viria depois do socialismo: uma sociedade sem classes sociais e sem Estado, o “estágio superior da condição humana”.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "A palavra tem outros usos nas mesmas fontes. Marx chamava de comunismo primitivo o modo de vida anterior às primeiras civilizações. O Manifesto chama de comunismo a proposta dos próprios autores. No século XX, Coelho e Salles (2015) tratam como comunistas os regimes de países que assim se autodenominavam, e Coelho (2014) descreve a mesma forma de Estado com o nome de Estado socialista, dirigido pelo Partido Comunista. Nas duas exposições do pensamento de Marx, o socialismo é a fase transitória entre o capitalismo e o comunismo; o módulo Socialismos trata dessa fase e do Estado socialista.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado", "dominiopublico-manifesto-comunista"],
          },
          { type: "heading", text: "A história como luta de classes" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) apresentam o marxismo como “crítica e alternativa à sociedade burguesa e à ordem liberal vigente no século XIX”, com base em Marx e em Friedrich Engels. Diferentemente do liberalismo, que parte do indivíduo, o marxismo toma por ponto de partida o grupo social, isto é, as classes. No Manifesto, Marx e Engels escrevem:",
            sources: ["pnap-ciencia-politica", "dominiopublico-manifesto-comunista"],
          },
          {
            type: "quote",
            text: "A história de todas as sociedades que existiram até nossos dias tem sido a história das lutas de classes.",
            sourceKey: "dominiopublico-manifesto-comunista",
            locator: "Burgueses e Proletários (início)",
          },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), “a história como material de trabalho, a dialética como método e o materialismo como perspectiva de análise da história” formam a base do pensamento de Marx. A história teria um motor, a luta de classes, que a conduziria a certo fim independentemente da consciência dos homens, e avançaria por contradições, isto é, dialeticamente.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "definition",
            term: "Materialismo histórico",
            text: "Segundo Coelho e Salles (2015), um dos nomes que Marx dava ao seu método: materialismo histórico, quando o contrapunha ao que chamava de materialismo vulgar, e materialismo dialético, quando o contrapunha à dialética de Hegel, que considerava idealista. Nos dois casos, o movimento da história se daria no plano material das relações de produção da riqueza, e não no plano das ideias.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Modos de produção e classes" },
          {
            type: "paragraph",
            text: "Para Marx, segundo os autores, cada época tem um modo de produção dominante, que combina forças produtivas (o trabalho humano, os meios de produção e as tecnologias) e relações de produção (a propriedade e o comando da produção); as classes fundamentais seriam as ligadas a ele. Com a agricultura e a divisão social do trabalho, surgiram o excedente e as classes. A história teria conhecido quatro modos de produção dominantes: o asiático, o antigo, o feudal e o capitalista. Coelho (2014) observa que o asiático, que reunia os modos de produção estranhos à civilização ocidental, é o conceitualmente mais frágil e controverso.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          {
            type: "comparison",
            title: "Do comunismo primitivo ao capitalismo, na leitura de Marx",
            orderNote: "A ordem segue a sequência histórica descrita por Coelho e Salles (2015); não indica preferência.",
            items: [
              {
                label: "Comunismo primitivo",
                heading: "Antes das civilizações",
                text: "Classes: não havia classes, Estado nem propriedade. Vida: produção e consumo coletivos, sem excedente; absoluta igualdade, mas em meio à escassez e à miséria.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Modo antigo",
                heading: "Antiguidade",
                text: "Classes: senhores proprietários dos meios de produção, como os patrícios de Roma, e escravos. Dominação: os senhores eram donos até dos escravos, destituídos de propriedade e de direitos; as revoltas dos cativos eram frequentes.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Modo feudal",
                heading: "Idade Média",
                text: "Classes: nobreza, senhora das terras, e servos da gleba. Dominação: um sistema de obrigações e direitos mútuos e desiguais ligado ao uso da terra, que era um bem comum; os senhores se apropriavam da produção agrícola.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Modo capitalista",
                heading: "Sociedade industrial",
                text: "Classes: burguesia, proprietária de todos os meios de produção, e proletariado, dono apenas da força de trabalho. Dominação: os trabalhadores são formalmente livres e vendem a força de trabalho por salário; para Marx, isso mascararia a exploração, tema da próxima lição.",
                sources: ["pnap-ciencia-politica"],
              },
            ],
          },
          { type: "heading", text: "O Estado e a sociedade sem Estado" },
          {
            type: "paragraph",
            text: "Na teoria marxista resumida pelos autores, “a garantia da dominação da classe dominante sobre a classe dominada foi a principal razão para o surgimento e a existência do Estado”. Por isso, quando as classes fossem abolidas, o próprio Estado deixaria de existir, por ter perdido sua função. Os dois comunismos diferem: no primitivo, todos eram iguais na pobreza e em meio à escassez; na sociedade comunista pós-capitalista, seriam iguais na abundância e poderiam desenvolver plenamente o seu potencial. Como Marx imaginava chegar a ela é tema da terceira lição.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "example",
            title: "Situação hipotética: a greve na tecelagem de Campo Sereno",
            text: "Em Campo Sereno, cidade fictícia, os operários de uma tecelagem entram em greve por salário. Duas perguntas mostram a diferença de ponto de partida descrita por Coelho e Salles (2015). Partindo do indivíduo, como o liberalismo, pode-se perguntar se cada contrato de trabalho foi livremente firmado. Partindo do grupo social, como o marxismo, pode-se perguntar quem é dono dos teares e do prédio, quem tem apenas a força de trabalho para vender e como o conflito expressa a relação entre essas classes. A situação mostra como cada ponto de partida organiza a análise; não indica qual leitura é a certa nem como a greve deveria terminar.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O acervo traz só quatro trechos curtos do Manifesto, em tradução sem autoria indicada, e, de outras obras de Marx e Engels, apenas um trecho de A ideologia alemã reproduzido em livro didático; a teoria chega pelo resumo dos livros, com as interpretações de seus autores. O acervo não reúne críticas de outras correntes ao materialismo histórico nem estudos que testem a periodização de Marx.",
          },
        ],
        relatedConcepts: [
          {
            term: "Luta de classes",
            explanation:
              "Segundo Marx e Engels no Manifesto, a marca da história de todas as sociedades até então; para Coelho e Salles (2015), o motor da história no pensamento de Marx.",
          },
          {
            term: "Modo de produção",
            explanation:
              "Na leitura de Marx apresentada por Coelho e Salles (2015), a combinação de forças produtivas e relações de produção que define cada época.",
          },
          {
            term: "Comunismo primitivo",
            explanation:
              "Segundo a leitura de Marx apresentada por Coelho e Salles (2015), modo de vida anterior às civilizações, sem Estado, classes nem propriedade, e marcado pela escassez.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho e Salles (2015), qual é o ponto de partida do marxismo para explicar as relações de poder?",
            options: [
              { id: "a", text: "O grupo social, isto é, as classes, e não o indivíduo." },
              { id: "b", text: "O indivíduo, dotado de direitos naturais." },
              { id: "c", text: "A nação, acima das classes." },
            ],
            correctOptionId: "a",
            explanation:
              "Para os autores, o marxismo toma por ponto de partida o grupo social, as classes, ao contrário do liberalismo, que parte do indivíduo; a alternativa b descreve o ponto de partida liberal. A alternativa c lembra o discurso que os mesmos autores atribuem aos regimes nazifascistas, que diziam defender o interesse nacional de todo o povo, e não a teoria de Marx.",
          },
          {
            id: "q2",
            prompt: "Na teoria marxista resumida pelos autores, por que surgiu o Estado?",
            options: [
              { id: "a", text: "Para garantir a segurança, a liberdade e a propriedade dos indivíduos." },
              { id: "b", text: "Para assegurar a dominação da classe dominante sobre a classe dominada." },
              { id: "c", text: "Para organizar a produção coletiva do comunismo primitivo." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo Coelho e Salles (2015), na teoria marxista a garantia da dominação de classe foi a principal razão do surgimento do Estado. A alternativa a resume a função que os mesmos autores atribuem ao Estado no pensamento liberal. A alternativa c contraria o texto: no comunismo primitivo não havia Estado.",
          },
          {
            id: "q3",
            prompt: "Na leitura dos autores, qual é a diferença entre o comunismo primitivo e a sociedade comunista imaginada por Marx?",
            options: [
              { id: "a", text: "Nenhuma: são a mesma sociedade." },
              { id: "b", text: "O comunismo primitivo tinha Estado; a sociedade comunista teria classes." },
              { id: "c", text: "No comunismo primitivo, todos eram iguais na pobreza e na escassez; na sociedade comunista, seriam iguais na abundância." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo Coelho e Salles (2015), as duas não teriam Estado nem classes, mas diferem quanto à escassez: iguais na pobreza, antes; iguais na abundância, depois. Por isso, as alternativas a e b contrariam o texto.",
          },
          {
            id: "q4",
            prompt: "Por que, segundo os autores, Marx chamava seu método de materialismo?",
            options: [
              { id: "a", text: "Porque defendia que o consumo de bens materiais é o objetivo da vida humana." },
              { id: "b", text: "Porque rejeitava qualquer uso da dialética." },
              { id: "c", text: "Porque, para ele, o movimento da história se daria no plano material das relações de produção, e não no plano das ideias, como em Hegel." },
            ],
            correctOptionId: "c",
            explanation:
              "Coelho e Salles (2015) explicam que, para Marx, o movimento dialético da história se dá no plano concreto das relações de produção da riqueza, e não no plano das ideias, como na filosofia de Hegel. A alternativa b contraria o texto, já que Marx se inspirou na dialética hegeliana e chamava seu método também de materialismo dialético. A alternativa a não aparece nas fontes.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta, como interpretação dos autores sobre Marx: o marxismo como crítica e alternativa à ordem liberal do século XIX, com base em Marx e Engels, citado literalmente (p. 42); o grupo social como ponto de partida (p. 53); a história, a dialética e o materialismo como base do pensamento de Marx, citados literalmente (p. 54); a luta de classes como motor da história, o materialismo dialético e o histórico, as classes e o modo de produção (p. 55–56); o comunismo primitivo, o excedente e a origem do Estado, citada literalmente (p. 56); os modos de produção asiático, antigo e feudal (p. 57–58); burguesia, proletariado e igualdade formal no capitalismo (p. 58); o socialismo como fase transitória e a igualdade na abundância (p. 65); o fim do Estado e o comunismo como estágio superior, citado literalmente (p. 66); e os regimes que se autodenominavam comunistas (p. 80).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: o modo de produção asiático como o conceitualmente mais frágil e controverso (p. 40); o socialismo como fase transitória entre o capitalismo e o comunismo (p. 47); e o Estado socialista dirigido pelo Partido Comunista (p. 81–82).",
        },
        {
          key: "dominiopublico-manifesto-comunista",
          supports:
            "Sustenta o que Marx e Engels afirmavam em 1848: a história como história das lutas de classes, citada literalmente (seção Burgueses e Proletários), e o uso da palavra comunismo para a proposta dos autores (seção Proletários e Comunistas). Pela nota de escopo, o texto não comprova as teses.",
        },
      ],
    },
    {
      slug: "mais-valia-e-exploracao",
      number: 2,
      title: "Mais-valia e exploração",
      objective:
        "Explicar, com base em Coelho e Salles (2015) e Coelho (2014), como Marx descrevia a exploração no capitalismo por meio dos conceitos de fetichismo da mercadoria, mais-valia e acumulação de capital.",
      minutes: 7,
      currentKeys: ["comunismo"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata da análise do capitalismo que, segundo os livros didáticos de Coelho e Salles (2015) e de Coelho (2014), levou Marx a concluir que o sistema se baseava na exploração do proletariado pela burguesia. Os autores avisam que a teoria do valor de Marx é complexa, demonstrada por fórmulas, e apresentam só suas linhas gerais; a lição segue esse resumo e descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Liberdade formal e dominação" },
          {
            type: "paragraph",
            text: "Diferentemente de épocas anteriores, em que a classe dominante tinha meios legais para obrigar a dominada a trabalhar, no capitalismo, explicam Coelho e Salles (2015), os trabalhadores são formalmente livres e vendem a força de trabalho por um salário contratado entre as partes. Mas, segundo os autores, Marx mostra que “a igualdade formal entre burgueses e proletários perante o Estado e o mercado mascarava, de fato, a dominação e exploração dos primeiros sobre os segundos”: a quem nada possui só restaria vender a força de trabalho para sobreviver.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "definition",
            term: "Fetichismo da mercadoria",
            text: "Nome que Marx deu, segundo Coelho e Salles (2015), à aparente naturalidade das relações sociais no mercado. Ao transformar em mercadorias a terra, o capital e até a força de trabalho, o capitalismo faria com que relações de dominação entre classes adquirissem “a aparência de troca entre coisas no mercado”, regida pela lei impessoal da oferta e da demanda. A essa visão de mundo Marx chamou de ideologia; a ideologia dominante seria a da classe dominante.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "O que é mais-valia" },
          {
            type: "paragraph",
            text: "Antes de Marx, Adam Smith já havia identificado o trabalho humano como fonte da riqueza de uma sociedade. Marx, segundo os autores, foi além ao identificar na força de trabalho a origem da criação do valor. Para ele, o capital seria trabalho morto: a parte do valor produzida pelos trabalhadores que não lhes foi paga como salário, mas acumulada pelo capitalista e reinvestida na produção.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "definition",
            term: "Mais-valia",
            text: "Segundo Coelho e Salles (2015), a parte do valor criado pelo trabalho humano e não apropriada pelos trabalhadores, mas pelo capitalista; a palavra quer dizer “o valor produzido a mais e não apropriado por quem o produziu”. Coelho (2014) apresenta a mesma definição.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          {
            type: "example",
            title: "Situação hipotética: a fábrica de calçados de Coelho e Salles (2015)",
            text: "Os autores explicam o conceito com um exemplo numérico, resumido aqui. Um empresário gasta por mês R$ 500 mil em matérias-primas, aluguel de máquinas e equipamentos, energia elétrica e demais insumos para produzir 50 mil pares de sapatos, e R$ 200 mil em salários; cada par custa R$ 14,00. Vendendo o par por R$ 20,00, ele ganha R$ 6,00 por unidade, ou R$ 300 mil por mês. Na leitura de Marx apresentada pelos autores, esses R$ 300 mil seriam o valor produzido a mais pelos trabalhadores e apropriado pelo capitalista: a mais-valia. O exemplo mostra como o conceito organiza a conta; não indica se a teoria do valor de Marx está correta, e o acervo não traz outras teorias sobre a formação do lucro para comparação.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Acumulação e concorrência" },
          {
            type: "paragraph",
            text: "Para Marx, segundo os autores, “a lógica dos capitalistas é a do aumento constante da extração de mais-valia dos seus trabalhadores para poder acumular capital e reinvesti-lo na produção”. O que diferenciaria o capitalista de um marajá seria o destino da riqueza: o marajá a usa para o próprio deleite; o capitalista, para reinvestir no negócio. Essa lógica não dependeria da vontade de cada um, mas da condição de classe e da sobrevivência no mercado: a concorrência levaria a investir cada vez mais em máquinas e tecnologia e, proporcionalmente, cada vez menos em trabalho humano.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Daí viriam duas tendências: a concentração do capital, com as empresas mais produtivas eliminando as menos produtivas até o oligopólio e o monopólio; e a redução proporcional do número de trabalhadores, com aumento dos desempregados, que Marx chamou de exército industrial de reserva. Levadas às últimas consequências, conduziriam ao fim do próprio capitalismo, pois o mercado desapareceria sob o monopólio e a mais-valia dependeria de um contingente de trabalhadores cada vez menor. Os autores concluem:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "Essas e outras contradições inerentes e insuperáveis ao capitalismo levariam a humanidade – sempre segundo Marx – a defrontar-se com duas alternativas: socialismo ou barbárie.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 62",
          },
          { type: "heading", text: "Os prognósticos revistos" },
          {
            type: "paragraph",
            text: "A barbárie, explicam Coelho e Salles (2015), resultaria da acumulação da riqueza nas mãos de poucos e da extensão da miséria, já que o capitalismo tenderia a dissolver as demais classes em duas: proprietários cada vez menos numerosos e mais ricos e proletários cada vez mais numerosos. Coelho (2014) lembra que Marx, morto em 1883, fez essas projeções observando o capitalismo do século XIX, com empresas familiares dirigidas pelos donos e uma tecnologia que usava muita mão de obra. Depois, a Segunda Revolução Industrial e as sociedades por ações, geridas por administradores profissionais, mudaram o quadro: a expectativa de que o proletariado industrial se tornasse a classe majoritária “acabou sendo frustrada”, e cresceu a parcela de pessoas que não eram nem burguesas nem operárias. Com isso, escreve o autor, “as cartas do jogo político concebido estritamente em termos de luta de classes iriam embaralhar-se”.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os livros apresentam a teoria do valor de Marx só em linhas gerais e avisam que ela é complexa, demonstrada por fórmulas; O Capital e as demais obras de Marx não estão no acervo. As fontes não trazem dados sobre salários e lucros nem teorias de outras correntes que expliquem o lucro de outra forma; por isso, a lição não compara explicações nem testa a teoria.",
          },
        ],
        relatedConcepts: [
          {
            term: "Mais-valia",
            explanation: "Segundo Coelho e Salles (2015), a parte do valor criado pelo trabalho e não apropriada pelos trabalhadores, mas pelo capitalista.",
          },
          {
            term: "Exército industrial de reserva",
            explanation:
              "Nome que Marx dava, segundo Coelho e Salles (2015), ao contingente crescente de desempregados gerado pela substituição de trabalho humano por máquinas e tecnologia.",
          },
          {
            term: "Fetichismo da mercadoria",
            explanation:
              "Segundo Coelho e Salles (2015), a aparência de troca entre coisas que, para Marx, as relações de dominação entre classes ganham no mercado.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho e Salles (2015), o que Marx chamou de mais-valia?",
            options: [
              { id: "a", text: "O salário pago aos trabalhadores pela força de trabalho." },
              { id: "b", text: "A parte do valor criado pelo trabalho e não apropriada pelos trabalhadores, mas pelo capitalista." },
              { id: "c", text: "O lucro obtido apenas com a venda de mercadorias de luxo." },
            ],
            correctOptionId: "b",
            explanation:
              "Para os autores, mais-valia é a parte do valor criado pelo trabalho humano e não apropriada por quem o produziu. O salário, da alternativa a, é justamente a parte paga aos trabalhadores. A alternativa c não aparece nas fontes: no exemplo dos autores, a mais-valia surge na venda de calçados comuns.",
          },
          {
            id: "q2",
            prompt: "No exemplo numérico de Coelho e Salles (2015), o que corresponde à mais-valia?",
            options: [
              { id: "a", text: "Os R$ 200 mil pagos em salários." },
              { id: "b", text: "Os R$ 500 mil gastos em insumos." },
              { id: "c", text: "Os R$ 300 mil que resultam da diferença entre os gastos e o valor de venda dos calçados." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo os autores, os R$ 300 mil mensais, diferença entre o que o capitalista gastou em insumos e salários e o valor de venda, seriam o valor produzido a mais pelos trabalhadores e apropriado pelo capitalista. Os salários e os insumos, das alternativas a e b, são custos da produção.",
          },
          {
            id: "q3",
            prompt: "O que é o fetichismo da mercadoria, na leitura de Marx apresentada pelos autores?",
            options: [
              { id: "a", text: "A aparência de troca entre coisas que as relações de dominação entre classes ganham no mercado." },
              { id: "b", text: "O gosto dos consumidores por produtos de luxo." },
              { id: "c", text: "A proibição de vender a força de trabalho no mercado." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo Coelho e Salles (2015), Marx chamou de fetichismo da mercadoria a aparente naturalidade das relações no mercado, em que relações de dominação entre classes parecem trocas entre coisas. A alternativa b usa o sentido comum da palavra fetiche, que não é o de Marx. A alternativa c contraria o texto: no capitalismo, a força de trabalho é vendida no mercado.",
          },
          {
            id: "q4",
            prompt: "Segundo Coelho (2014), o que aconteceu com a expectativa de que o proletariado industrial se tornasse a classe majoritária?",
            options: [
              { id: "a", text: "Confirmou-se em todos os países industrializados no século XX." },
              { id: "b", text: "Foi frustrada: com as mudanças do capitalismo, cresceram posições que não eram nem burguesas nem operárias." },
              { id: "c", text: "Nunca foi formulada por Marx." },
            ],
            correctOptionId: "b",
            explanation:
              "O autor afirma que essa expectativa, formulada a partir do capitalismo do século XIX, acabou frustrada com a Segunda Revolução Industrial e as sociedades por ações, que ampliaram as posições que não eram nem burguesas nem operárias. A alternativa a contraria o texto, e a c também: segundo o autor, a projeção era de Marx.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta, como interpretação dos autores sobre Marx: a liberdade formal dos trabalhadores e a igualdade formal que mascararia a dominação, citada literalmente (p. 58); o fetichismo da mercadoria, citado literalmente, e a ideologia (p. 59); a complexidade da teoria do valor, a conclusão sobre a exploração, Adam Smith, o capital como trabalho morto e a mais-valia (p. 60); o exemplo numérico da fábrica de calçados, o sentido da palavra mais-valia e a lógica de acumulação, citados literalmente, e o capitalista e o marajá (p. 61); a concorrência, a concentração do capital, o exército industrial de reserva e a alternativa entre socialismo e barbárie, citada literalmente (p. 62); e a barbárie como acumulação de riqueza e extensão da miséria (p. 63).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: a definição de mais-valia (p. 44); a morte de Marx em 1883 (p. 51); o capitalismo observado por Marx, com empresas familiares e tecnologia intensiva em mão de obra (p. 52); a Segunda Revolução Industrial (p. 53–54); a frustração da expectativa de um proletariado majoritário, citada literalmente (p. 54); e as sociedades por ações, a gestão profissional e o embaralhamento do jogo político, citado literalmente (p. 54–55).",
        },
      ],
    },
    {
      slug: "revolucao-e-ditadura-do-proletariado",
      number: 3,
      title: "Revolução, ditadura do proletariado e fim do Estado",
      objective:
        "Descrever as etapas que, segundo Coelho e Salles (2015) e Coelho (2014), Marx previa para a revolução proletária, o sentido que ele dava à ditadura do proletariado e a sociedade sem Estado que viria depois.",
      minutes: 7,
      currentKeys: ["comunismo"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata da teoria da revolução de Marx tal como a resumem os livros didáticos de Coelho e Salles (2015) e de Coelho (2014): a consciência de classe, o papel do partido, a ditadura do proletariado e a sociedade comunista, sem classes e sem Estado. Usa também um trecho do Manifesto do Partido Comunista (1848). São propostas de Marx e interpretações dos livros; a lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Da classe em si à classe para si" },
          {
            type: "paragraph",
            text: "Para Marx, segundo Coelho e Salles (2015), o socialismo dependeria da ação deliberada do proletariado. Uma revolução de classe não seria novidade: a burguesia derrubara a monarquia francesa no fim do século XVIII e instituíra a ordem liberal, apoiada num novo projeto de mundo construído pelos pensadores liberais. O proletariado deveria seguir percurso parecido e, antes, tomar consciência dos próprios interesses; para Marx, “a tomada de consciência é um processo essencialmente político, não derivado da inserção econômica de uma classe social no processo produtivo”.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "definition",
            term: "Classe em si e classe para si",
            text: "Segundo Coelho e Salles (2015), distinção de Marx entre o grupo que vive sob condições econômicas idênticas sem ter consciência dos próprios interesses, a classe em si, e o que desenvolve essa consciência, a classe para si. Camponeses, escravos e servos da gleba, espalhados pelo território e sem contato entre si, não teriam tido condições de dar esse passo; o proletariado industrial do século XIX, concentrado pela grande indústria sob as mesmas condições de vida e de trabalho, as teria.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Caberia ao partido comunista, segundo os autores, “organizar politicamente a classe operária, desenvolvendo a sua consciência de classe e conduzindo-a na tomada do poder”.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "A ditadura do proletariado" },
          {
            type: "paragraph",
            text: "Ao tomar o poder do Estado, o proletariado deveria acabar com a propriedade privada dos meios de produção e instituir a ditadura do proletariado, pondo fim à ordem liberal. Os autores explicam o uso da palavra:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "Ao empregar o termo ‘ditadura’, Marx não estava propondo uma forma de governo mais dura ou autoritária que a dos governos liberais e monarquias parlamentares do seu tempo. Estava, simplesmente, deixando claro que aquele seria um governo de classe, e não um governo de todos.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 64",
          },
          {
            type: "paragraph",
            text: "O raciocínio se apoia numa tese que os autores resumem assim: “Em uma sociedade de classes, segundo Marx, todo governo é sempre uma ditadura da classe dominante sobre a classe dominada.” No capitalismo do século XIX, vivia-se a ditadura da burguesia, fosse sob um Estado liberal, como na Inglaterra, fosse sob uma monarquia absoluta, como na Rússia; no socialismo, viver-se-ia a do proletariado. A diferença, para Marx, é que a primeira seria a ditadura da minoria, e a segunda, a da maioria. Coelho (2014) lembra o contexto: em meados do século XIX, o voto era restrito às classes proprietárias e educadas.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "O Manifesto, de Marx e Engels, descreve essa etapa com outras palavras: “a primeira fase da revolução operária é o advento do proletariado como classe dominante, a conquista da democracia”. A leitura de Lênin, que, segundo Coelho (2014), deu à ditadura do proletariado um significado bem mais forte, é tema da próxima lição.",
            sources: ["dominiopublico-manifesto-comunista", "pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Uma sociedade sem classes e sem Estado" },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), o socialismo seria apenas uma fase transitória, em que o proletariado usaria toda a força do Estado para acabar com as classes sociais, restabelecendo a igualdade inicial entre os homens. Abolidas as classes, “o próprio Estado deixaria de existir”, pois teria perdido sua função de garantir a dominação de uma classe sobre as demais. O comunismo seria, assim, o “estágio superior da condição humana”, numa sociedade civilizada e sem Estado. Para ilustrar a condição que consideram quase idílica, os autores reproduzem um trecho de A ideologia alemã, de Marx e Engels:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "Na sociedade comunista, porém, onde cada indivíduo pode aperfeiçoar-se no campo que lhe aprouver, não tendo por isso uma esfera de atividade exclusiva, é a sociedade que regula a produção geral e me possibilita fazer hoje uma coisa, amanhã outra, caçar de manhã, pescar à tarde, pastorear à noite, fazer crítica depois da refeição",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 65–66 (trecho de A ideologia alemã, de Marx e Engels)",
          },
          {
            type: "paragraph",
            text: "Os acontecimentos, porém, tomariam outra direção. Coelho (2014) mostra que, depois da morte de Marx, a democratização abriu aos operários a possibilidade de eleger representantes e chegar ao poder pela via eleitoral, escolha que dividiu o movimento socialista, como se vê na próxima lição.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "example",
            title: "Situação hipotética: os pescadores de Porto Lindo",
            text: "Na costa fictícia de Porto Lindo, centenas de pescadores vivem em vilas distantes, em condições parecidas e sem contato entre si. Anos depois, uma grande fábrica de conservas reúne muitos deles no mesmo galpão, com os mesmos horários e salários. Os conceitos desta lição ajudam a formular perguntas: no início, esses trabalhadores formariam o que Marx chamava de classe em si? A concentração no galpão criaria as condições que, segundo Coelho e Salles (2015), Marx via para o desenvolvimento da consciência de classe? E que papel Marx atribuía ao partido nesse processo, que considerava político? A situação mostra como os conceitos organizam a análise; não indica se a consciência de classe surgiria nem que rumo os trabalhadores deveriam tomar.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A lição depende do resumo de dois livros didáticos e de trechos curtos do Manifesto; as obras em que Marx trata da revolução e do Estado não estão no acervo, além do trecho de A ideologia alemã reproduzido pelos autores. Os livros não descrevem como seria organizada, na prática, a produção na sociedade comunista nem quanto duraria a fase de transição.",
          },
        ],
        relatedConcepts: [
          {
            term: "Ditadura do proletariado",
            explanation:
              "Segundo Coelho e Salles (2015), expressão com que Marx indicava um governo da classe operária, a maioria, e não um governo mais duro ou autoritário que os de seu tempo.",
          },
          {
            term: "Consciência de classe",
            explanation:
              "Na leitura de Marx apresentada por Coelho e Salles (2015), a percepção dos próprios interesses que permitiria passar de classe em si a classe para si; para Marx, um processo essencialmente político.",
          },
          {
            term: "Estágio superior",
            explanation: "Expressão de Coelho e Salles (2015) para o comunismo no pensamento de Marx: uma sociedade civilizada, sem classes e sem Estado.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho e Salles (2015), como Marx via a tomada de consciência de classe?",
            options: [
              { id: "a", text: "Como consequência automática da posição econômica de cada classe." },
              { id: "b", text: "Como um processo essencialmente político, que caberia ao partido comunista desenvolver na classe operária." },
              { id: "c", text: "Como algo impossível para o proletariado industrial." },
            ],
            correctOptionId: "b",
            explanation:
              "Para Marx, segundo os autores, a tomada de consciência não deriva da inserção econômica, como sugere a alternativa a: é um processo político, e o partido comunista teria o papel de desenvolvê-la. A alternativa c contraria o texto: o proletariado do século XIX teria as condições que faltaram a escravos e servos.",
          },
          {
            id: "q2",
            prompt: "Como Coelho e Salles (2015) explicam o uso da palavra ditadura na expressão ditadura do proletariado?",
            options: [
              { id: "a", text: "Indicava um governo de classe, e não um governo de todos." },
              { id: "b", text: "Indicava um governo mais duro que as monarquias de seu tempo." },
              { id: "c", text: "Indicava uma sociedade sem nenhuma classe social." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores escrevem que Marx não propunha um governo mais duro ou autoritário que os de seu tempo, como diz a alternativa b, mas um governo de classe. A sociedade sem classes, da alternativa c, é o comunismo, posterior a essa fase.",
          },
          {
            id: "q3",
            prompt: "Para Marx, segundo os autores, qual seria a diferença entre a ditadura da burguesia e a ditadura do proletariado?",
            options: [
              { id: "a", text: "A primeira seria democrática, e a segunda, autoritária." },
              { id: "b", text: "Não haveria diferença, pois ambas seriam governos de todos." },
              { id: "c", text: "A primeira seria a ditadura da minoria, e a segunda, a da maioria." },
            ],
            correctOptionId: "c",
            explanation:
              "Para Marx, segundo Coelho e Salles (2015), todo governo numa sociedade de classes seria uma ditadura da classe dominante: no capitalismo, a da minoria burguesa; no socialismo, a da maioria proletária. A alternativa a não corresponde ao texto, e a b contraria a ideia de governo de classe.",
          },
          {
            id: "q4",
            prompt: "Segundo os autores, o que aconteceria com o Estado quando as classes fossem abolidas?",
            options: [
              { id: "a", text: "Deixaria de existir, por ter perdido a função de garantir a dominação de uma classe." },
              { id: "b", text: "Controlaria toda a produção de forma permanente." },
              { id: "c", text: "Passaria a ser governado por representantes eleitos de todas as classes." },
            ],
            correctOptionId: "a",
            explanation:
              "Na leitura dos autores, o próprio Estado deixaria de existir, porque sua função seria garantir a dominação de classe. A alternativa b confunde o fim com a fase de transição, em que o proletariado usaria a força do Estado. A alternativa c não aparece nas fontes, já que não haveria mais classes.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta, como interpretação dos autores sobre Marx: a revolução de classe, o exemplo da revolução burguesa e a tomada de consciência como processo político, citada literalmente (p. 63); classe em si e classe para si e o papel do partido comunista, citado literalmente (p. 63–64); as etapas da tomada do poder e o sentido da palavra ditadura, citado literalmente (p. 64); todo governo como ditadura da classe dominante, citado literalmente, a ditadura da minoria e a da maioria, o socialismo como fase transitória e a condição quase idílica (p. 65); o trecho de A ideologia alemã, citado literalmente (p. 65–66); e o fim do Estado e o comunismo como estágio superior, citados literalmente (p. 66).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: o voto restrito às classes proprietárias e educadas em meados do século XIX (p. 51); a democratização que abriu aos operários a participação eleitoral depois da morte de Marx (p. 52); e o significado mais forte da ditadura do proletariado em Lênin (p. 56).",
        },
        {
          key: "dominiopublico-manifesto-comunista",
          supports:
            "Sustenta, citado literalmente, que para Marx e Engels a primeira fase da revolução operária seria o advento do proletariado como classe dominante, a conquista da democracia (seção Proletários e Comunistas). Pela nota de escopo, o texto não comprova as teses.",
        },
      ],
    },
    {
      slug: "leninismo-gramsci-e-eurocomunismo",
      number: 4,
      title: "Lênin, Gramsci e o eurocomunismo",
      objective:
        "Comparar, com base em Coelho (2014), as leituras de Lênin, de Gramsci e do eurocomunismo sobre a revolução, o Estado e a democracia, situando-as na cisão do movimento operário.",
      minutes: 7,
      currentKeys: ["comunismo"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "No fim do século XIX, mudanças nas sociedades capitalistas levaram os marxistas a rever prognósticos de Marx. Esta lição mostra, a partir do livro didático de Ricardo Corrêa Coelho (2014), como o movimento operário se dividiu e como Lênin, Antonio Gramsci e o eurocomunismo responderam de maneiras diferentes às perguntas sobre revolução, Estado e democracia. São interpretações do autor; a lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "A cisão do movimento operário" },
          {
            type: "paragraph",
            text: "Segundo Coelho (2014), a mudança política mais importante do fim do século XIX foi a democratização das sociedades liberais, com a adoção do sufrágio universal masculino. Os operários passaram a poder eleger representantes e, eventualmente, chegar ao poder pela via eleitoral, e o movimento operário e socialista teve de escolher entre participar ou não das eleições. Uma parte aceitou as novas regras do jogo, trocando a revolução por concessões de benefícios sociais aos trabalhadores, e herdou ou fundou os partidos sociais-democratas e socialistas, que dominaram a II Internacional, fundada em 1889. A outra rejeitou a adesão à democracia burguesa, manteve-se fiel à revolução socialista e formou os partidos comunistas, que promoveram a III Internacional, em 1919, e passaram, como Lênin, a chamar os sociais-democratas de sociais-traidores. A trajetória dos primeiros é tema do módulo Social-democracia.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Lênin: imperialismo e ditadura" },
          {
            type: "paragraph",
            text: "No campo marxista, segundo o autor, firmou-se a percepção de que o capitalismo deixara de ser concorrencial para se tornar monopolista, e Lênin escreveu em 1916 o ensaio Imperialismo, fase superior do capitalismo para explicar essa fase. Ao contrário de Marx, que imaginava a revolução começando nos países capitalistas mais desenvolvidos, Lênin acreditava que ela viria justamente nos menos desenvolvidos, porque as nações dominantes conseguiriam cooptar e corromper as lideranças operárias nacionais. Como a classe operária russa era pequena, propôs a aliança entre operários e camponeses, que para Marx pareceria absurda, já que via o campesinato como classe conservadora e reacionária.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "Depois da revolução de outubro de 1917, com os bolcheviques no poder, Lênin deu especial atenção ao Estado soviético e à sua forma de governo. Coelho reproduz, em espanhol, um trecho em que ele considera uma utopia absurda passar do capitalismo ao socialismo sem coerção e sem ditadura. O autor conclui:",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "Assim, a ditadura do proletariado assumiria na União Soviética e no pensamento de Lênin um significado bem mais forte do que no de Marx, pois no tempo deste inexistia democracia no mundo, ao passo que no de Lênin essa já era a forma de governo dos países capitalistas mais desenvolvidos da Europa e dos Estados Unidos.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 56",
          },
          {
            type: "paragraph",
            text: "Para Coelho, a rejeição da democracia e a defesa intransigente da ditadura separaram as correntes marxistas de orientação leninista, ligadas à III Internacional e mais presentes na esquerda dos países da periferia do capitalismo, das correntes marxistas dos países capitalistas centrais.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Gramsci e o eurocomunismo" },
          {
            type: "paragraph",
            text: "Numa posição intermediária entre a de Lênin e a dos marxistas da Europa Ocidental do pós-guerra, Coelho situa Antonio Gramsci, que viu a ascensão do fascismo na Itália, foi preso em 1926 e escreveu no cárcere boa parte de sua obra. A partir do conceito de hegemonia de classe, usado por Lênin para a liderança do operariado na revolução, Gramsci criou o de hegemonia cultural, para explicar a manutenção do Estado capitalista e por que a revolução, que os marxistas do século XIX imaginavam inevitável, não ocorreu no século XX.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "definition",
            term: "Hegemonia cultural",
            text: "Conceito de Gramsci, segundo Coelho (2014): o Estado não se manteria nas sociedades capitalistas apenas pela força, mas exerceria o seu poder “por meio da ideologia, isto é, da hegemonia cultural dos valores burgueses, compartilhados inclusive pela classe operária”.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "Depois da morte de Gramsci, a liderança intelectual do Partido Comunista Italiano coube a Palmiro Togliatti, o que, segundo o autor, forneceu a base do eurocomunismo, orientação dominante na maior parte dos partidos comunistas da Europa Ocidental nos anos 1970 e 1980:",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "O Eurocomunismo iria se afastar ideologicamente do Partido Comunista da União Soviética ao declarar fidelidade às instituições democráticas, renunciar à revolução social como forma de construção do socialismo e procurar representar outras forças sociais além do operariado industrial, como os funcionários do setor público, as classes médias e os novos movimentos sociais.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 57–58",
          },
          {
            type: "example",
            title: "Situação hipotética: o congresso do partido de Vale Alto",
            text: "No país fictício de Vale Alto, com eleições livres, um partido comunista discute sua estratégia. Uma ala propõe disputar eleições, defender as instituições democráticas e buscar apoio entre servidores públicos, classes médias e movimentos sociais; outra sustenta que só uma ruptura revolucionária, garantida por uma ditadura, permitiria construir o socialismo. Os conceitos desta lição ajudam a identificar as posições: a primeira se aproxima do que Coelho (2014) descreve como eurocomunismo; a segunda, da orientação que o autor associa à tradição leninista. A situação não indica qual estratégia é melhor nem prevê seus resultados.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A lição se apoia em um livro didático que resume esses autores; as obras de Lênin e de Gramsci não estão no acervo, e os trechos de Lênin aparecem só em citações em espanhol reproduzidas pelo livro. O acervo não traz documentos das Internacionais nem dos partidos comunistas e não descreve partidos comunistas no Brasil; por isso, a lição não trata deles.",
          },
        ],
        relatedConcepts: [
          {
            term: "Leninismo",
            explanation:
              "Segundo Coelho (2014), orientação marxista ligada à III Internacional, marcada pela rejeição da democracia e pela defesa da ditadura como garantia das conquistas da revolução.",
          },
          {
            term: "Hegemonia cultural",
            explanation: "Conceito de Gramsci, segundo Coelho (2014), para explicar a manutenção do Estado capitalista também pela ideologia, e não só pela força.",
          },
          {
            term: "Eurocomunismo",
            explanation:
              "Segundo Coelho (2014), orientação de partidos comunistas da Europa Ocidental que declarou fidelidade às instituições democráticas e renunciou à revolução social.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho (2014), que escolha provocou a primeira grande cisão no movimento operário e socialista?",
            options: [
              { id: "a", text: "Participar ou não das eleições, depois da democratização das sociedades liberais." },
              { id: "b", text: "Apoiar ou não a monarquia czarista." },
              { id: "c", text: "Aceitar ou não a existência de classes sociais." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo o autor, com o sufrágio universal masculino, o movimento teve de decidir se participaria das eleições; uma parte aceitou e formou os partidos sociais-democratas e socialistas, e a outra formou os partidos comunistas. As alternativas b e c não correspondem à escolha descrita.",
          },
          {
            id: "q2",
            prompt: "O que mudou no sentido da ditadura do proletariado com Lênin, segundo Coelho (2014)?",
            options: [
              { id: "a", text: "Passou a significar fidelidade às instituições democráticas." },
              { id: "b", text: "Ganhou um significado bem mais forte do que em Marx, com rejeição da democracia e defesa intransigente da ditadura." },
              { id: "c", text: "Deixou de ser usada na União Soviética." },
            ],
            correctOptionId: "b",
            explanation:
              "O autor afirma que, no tempo de Lênin, a democracia já era a forma de governo dos países capitalistas mais desenvolvidos, e a expressão ganhou um sentido mais forte, com a rejeição da democracia. A alternativa a descreve o eurocomunismo, que se afastou dessa orientação, e a c contraria o texto.",
          },
          {
            id: "q3",
            prompt: "Para Gramsci, segundo Coelho (2014), como o Estado se mantinha nas sociedades capitalistas?",
            options: [
              { id: "a", text: "Apenas pela força das polícias e dos exércitos." },
              { id: "b", text: "Pela aliança entre operários e camponeses." },
              { id: "c", text: "Também pela ideologia, isto é, pela hegemonia cultural dos valores burgueses, compartilhados inclusive pela classe operária." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo o autor, Gramsci criou o conceito de hegemonia cultural para explicar que o Estado não se manteria apenas pela força, o que exclui a alternativa a. A aliança entre operários e camponeses, da alternativa b, foi proposta por Lênin para a revolução russa.",
          },
          {
            id: "q4",
            prompt: "O que caracterizou o eurocomunismo, segundo Coelho (2014)?",
            options: [
              { id: "a", text: "A fidelidade às instituições democráticas, a renúncia à revolução social e a busca de outras bases sociais além do operariado industrial." },
              { id: "b", text: "A defesa da revolução social como único caminho para o socialismo." },
              { id: "c", text: "A aliança exclusiva com os camponeses." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo o autor, o eurocomunismo se afastou do Partido Comunista da União Soviética ao declarar fidelidade às instituições democráticas, renunciar à revolução social e procurar representar servidores públicos, classes médias e novos movimentos sociais. A alternativa b descreve o contrário, e a c lembra a aliança entre operários e camponeses proposta por Lênin.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: a democratização com o sufrágio universal masculino (p. 50); a escolha entre participar ou não das eleições (p. 52); a cisão do movimento operário, a II e a III Internacional e os sociais-traidores (p. 52–53); o capitalismo monopolista e o ensaio de Lênin de 1916 (p. 55); a revolução nos países menos desenvolvidos, a aliança entre operários e camponeses, a revolução de outubro de 1917, o trecho de Lênin sobre coerção e ditadura e o significado mais forte da ditadura do proletariado, citado literalmente (p. 56); a separação entre correntes leninistas e marxistas dos países centrais (p. 56–57); Gramsci, a hegemonia cultural, citada literalmente, e Togliatti (p. 57); e o eurocomunismo, citado literalmente (p. 57–58).",
        },
      ],
    },
    {
      slug: "partidos-e-regimes-comunistas",
      number: 5,
      title: "Regimes comunistas: partido único, ideologia e terror",
      objective:
        "Identificar como Coelho e Salles (2015) aplicam aos regimes comunistas os critérios de totalitarismo de Raymond Aron, as diferenças que apontam em relação ao nazifascismo e a transformação do regime chinês.",
      minutes: 7,
      currentKeys: ["comunismo"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição mostra como o livro didático de Ricardo Corrêa Coelho e Helena da Motta Salles (2015) aplica aos regimes comunistas do século XX os critérios de totalitarismo de Raymond Aron e como descreve as mudanças no regime chinês, com um complemento de Coelho (2014). São interpretações dos autores; a lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Regimes de partido único" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) classificam os regimes comunistas entre as autocracias e, dentro delas, entre os totalitários. O termo totalitarismo, segundo os autores, surgiu com As origens do totalitarismo (1951), de Hannah Arendt, para quem a Alemanha hitlerista e a União Soviética stalinista eram seus exemplos genuínos, marcados pelo terror constante e pela pretensão de controlar totalmente os indivíduos e a sociedade. Os autores adotam os critérios mais abrangentes de Raymond Aron, que alcançam também regimes atuais, como os da Coreia do Norte e de Cuba:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "Regimes totalitários são aqueles em que o grupo governante não só detém o monopólio do acesso ao exercício do governo como também pretende exercer o controle total sobre a sociedade.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 79",
          },
          {
            type: "paragraph",
            text: "Sob o partido único, dizem os autores, organizaram-se regimes “em muitos sentidos diferentes, e até opostos”, do fascismo e do nazismo aos regimes comunistas da União Soviética (1917–1991), da China (1949–), da Coreia do Norte (1954–) e de Cuba (1959–). O período de Stálin aparece pouco no acervo: além da referência de Arendt, Coelho (2014) registra que o filósofo Louis Althusser procurou reler Marx e “resgatar sua teoria da deformação que lhe haveria imposto o stalinismo”.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Os três traços, segundo Aron" },
          {
            type: "comparison",
            title: "Os traços do totalitarismo nos regimes comunistas",
            orderNote: "A ordem segue a apresentação de Coelho e Salles (2015); não indica importância relativa.",
            items: [
              {
                label: "Partido único",
                heading: "Uma só via de acesso ao poder",
                text: "O que é: um único partido como via de acesso ao poder e ao controle do Estado, o que barra qualquer pluralismo; para os autores, talvez o traço que mais revela a natureza totalitária do regime. Nos regimes comunistas: o partido comunista.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Ideologia revolucionária",
                heading: "Mudar radicalmente a sociedade",
                text: "O que é: uma ideologia que orienta a ação do Estado e com a qual o partido busca o apoio das massas. Nos regimes comunistas: a luta de classes, sem viés racista ou genocida; o objetivo primeiro era acabar com a propriedade privada e, por meio disso, com as classes exploradoras (na revolução russa, a burguesia foi expropriada, e não eliminada fisicamente), e o de criar um novo homem estava tão presente quanto no nazifascismo.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Ideologia e terror",
                heading: "Divergência como inimizade",
                text: "O que é: nenhuma divergência da linha do partido é admitida, e todo crítico vira inimigo; para Aron, citado pelos autores, esses regimes consideram “o inimigo ideológico como mais culpado que o criminoso do direito comum”. Nos regimes comunistas: na União Soviética, a Tcheka, criada em 1917, e, de 1954 a 1991, a KGB, que podia chamar qualquer cidadão para prestar esclarecimentos sem garantia de que ele voltaria para casa.",
                sources: ["pnap-ciencia-politica"],
              },
            ],
          },
          { type: "heading", text: "Diferenças em relação ao nazifascismo" },
          {
            type: "paragraph",
            text: "Com Aron, os autores apontam três divergências. Os partidos comunistas recrutavam a militância principalmente, mas não exclusivamente, na classe operária; os nazifascistas mobilizavam as massas sem recrutar seus quadros entre os operários. Nenhum partido comunista teve o apoio das classes dirigentes, porque pregava a extinção das classes proprietárias, ao passo que parte dos grandes industriais e banqueiros apoiou fascistas e nazistas. E os regimes comunistas “pretendiam-se, e ainda se pretendem, governos da classe operária sob a forma da ditadura do proletariado”, ou, onde a classe operária era pequena, como na China e em Cuba, da maioria trabalhadora ou do povo; os nazifascistas nunca se pretenderam governos de classe.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Segundo os autores, expropriadas as classes proprietárias, esses regimes justificaram a manutenção da ditadura pela ameaça do imperialismo das nações capitalistas e por inimigos internos contrarrevolucionários. As diferenças são enormes, mas nos dois casos aparece “a pretensão do Estado em controlar totalmente a sociedade”; por isso, ambos são classificados como totalitários.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "O caso chinês" },
          {
            type: "quote",
            text: "O regime chinês é um bom exemplo de regime totalitário que foi progressivamente se transformando em autoritário.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 86",
          },
          {
            type: "paragraph",
            text: "Sob Mao Tsé-tung, segundo Coelho e Salles (2015), a China viveu um regime totalitário comunista típico e, em alguns aspectos, mais rigoroso que o soviético: nos campos de prisioneiros da Revolução Cultural, iniciada em 1966, buscava-se não só punir os dissidentes, mas recuperá-los ideologicamente. Depois da morte de Mao, com Deng Xiaoping, a Revolução Cultural terminou e começaram lentas reformas econômicas rumo ao capitalismo. Hoje convivem uma economia de mercado, com propriedade privada garantida, e o controle estrito do sistema político pelo partido único comunista; a repressão às manifestações estudantis na Praça da Paz Celestial, em 1989, mostrou que a abertura econômica não traria abertura política. Para os autores, é um caso raro e híbrido de elementos totalitários, como o partido único, e autoritários, como alguma liberdade de mercado.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "example",
            title: "Situação hipotética: os critérios de Aron em Vale Alto",
            text: "No país fictício de Vale Alto, um único partido governa há décadas em nome dos trabalhadores; a economia é planejada pelo Estado, e opositores são presos como inimigos do regime. Os critérios que Coelho e Salles (2015) tomam de Aron organizam perguntas: há partido único? Uma ideologia revolucionária orienta o Estado? A repressão se combina com ela? O Estado pretende controlar toda a sociedade ou reserva esferas de liberdade, como a propriedade privada? A situação mostra como os critérios organizam a análise; não classifica nenhum país real nem indica qual regime seria preferível.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A lição se apoia em dois livros didáticos que aplicam conceitos de Hannah Arendt e Raymond Aron, cujas obras não estão no acervo. O acervo não traz documentos dos partidos comunistas, dados sobre a repressão nem estudos sobre cada regime; Coreia do Norte e Cuba aparecem quase só em listas, e o governo de Stálin não é descrito. Também não reúne textos de defensores desses regimes.",
          },
        ],
        relatedConcepts: [
          {
            term: "Totalitarismo",
            explanation:
              "Nos critérios de Aron adotados por Coelho e Salles (2015), regime em que o grupo governante monopoliza o acesso ao governo e pretende controlar totalmente a sociedade.",
          },
          {
            term: "Partido único",
            explanation:
              "Segundo Coelho e Salles (2015), o traço que talvez revele mais claramente a natureza totalitária de um regime, por barrar qualquer forma de pluralismo.",
          },
          {
            term: "Terror de Estado",
            explanation: "Na descrição de Coelho e Salles (2015), a intimidação de críticos e opositores por polícias políticas, como a Tcheka e a KGB na União Soviética.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Por que Coelho e Salles (2015) classificam regimes comunistas e nazifascistas como totalitários, apesar das diferenças?",
            options: [
              { id: "a", text: "Porque tinham a mesma ideologia." },
              { id: "b", text: "Porque ambos tinham viés racista." },
              { id: "c", text: "Porque, nos dois casos, o grupo governante monopolizava o acesso ao governo e pretendia controlar totalmente a sociedade." },
            ],
            correctOptionId: "c",
            explanation:
              "Os autores aplicam os critérios de Aron: monopólio do acesso ao governo e pretensão de controle total da sociedade. Eles registram que as ideologias eram diferentes e que a comunista não teve viés racista ou genocida; por isso, as alternativas a e b contrariam o texto.",
          },
          {
            id: "q2",
            prompt: "Segundo os autores, qual era a ideologia revolucionária dos regimes comunistas?",
            options: [
              { id: "a", text: "A luta de classes, com o objetivo de acabar com a propriedade privada e com as classes exploradoras." },
              { id: "b", text: "O racismo, com a purificação de uma suposta raça superior." },
              { id: "c", text: "A defesa do interesse nacional de todo o povo contra outras nações." },
            ],
            correctOptionId: "a",
            explanation:
              "Para Coelho e Salles (2015), a ideologia comunista era a luta de classes, e o objetivo primeiro, acabar com a propriedade privada e com as classes exploradoras. O racismo, da alternativa b, era ingrediente da ideologia nazista, e a defesa do interesse nacional, da alternativa c, é como os autores descrevem o discurso dos regimes nazifascistas.",
          },
          {
            id: "q3",
            prompt: "Que divergência entre comunistas e nazifascistas os autores apontam, a partir de Aron, na relação com as classes dirigentes?",
            options: [
              { id: "a", text: "Os dois tiveram o mesmo apoio de grandes industriais e banqueiros." },
              { id: "b", text: "Nenhum partido comunista teve o apoio das classes dirigentes, enquanto parte delas apoiou fascistas e nazistas antes da tomada do poder." },
              { id: "c", text: "Só os partidos comunistas recrutavam seus quadros entre industriais e banqueiros." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo os autores, os partidos comunistas nunca tiveram o apoio das classes dirigentes, porque pregavam a extinção das classes proprietárias, enquanto parte dos grandes industriais e banqueiros era favorável a fascistas e nazistas. A alternativa a contraria essa divergência, e a c inverte o recrutamento, que nos partidos comunistas era feito principalmente na classe operária.",
          },
          {
            id: "q4",
            prompt: "Por que, segundo Coelho e Salles (2015), o regime chinês é um caso raro e híbrido?",
            options: [
              { id: "a", text: "Porque adotou eleições com vários partidos depois de Mao." },
              { id: "b", text: "Porque combina elementos totalitários, como o partido único, e autoritários, como alguma liberdade de mercado." },
              { id: "c", text: "Porque nunca teve partido único." },
            ],
            correctOptionId: "b",
            explanation:
              "Os autores descrevem um regime que foi totalitário sob Mao e passou a combinar o partido único com economia de mercado e propriedade privada garantida. As alternativas a e c contrariam o texto, que registra o controle do sistema político pelo partido único comunista e a repressão de 1989.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta, como interpretação dos autores: as autocracias e a obra de Hannah Arendt de 1951 (p. 77–78); a União Soviética stalinista como exemplo de Arendt, os critérios de Aron e a definição de regimes totalitários, citada literalmente (p. 79); o partido único e os regimes organizados sob ele, citados literalmente (p. 80); a ideologia revolucionária, a luta de classes, a ausência de viés racista ou genocida, a expropriação da burguesia e o novo homem (p. 81); a combinação entre ideologia e terror, com a citação de Aron, citada literalmente (p. 82); a Tcheka, a KGB e o terror de Estado na União Soviética (p. 83); as divergências entre regimes comunistas e nazifascistas, com a pretensão de governo da classe operária citada literalmente (p. 83–84); o traço comum de controle total da sociedade, citado literalmente (p. 85); o regime chinês, citado literalmente, Mao Tsé-tung, a Revolução Cultural, Deng Xiaoping e a economia de mercado (p. 86); e a repressão de 1989 e o caso raro e híbrido (p. 87).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor, que o filósofo Louis Althusser procurou reler Marx e resgatar sua teoria da deformação imposta pelo stalinismo, citado literalmente (p. 60).",
        },
      ],
    },
  ],
};
