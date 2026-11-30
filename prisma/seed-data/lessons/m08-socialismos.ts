import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloSocialismos: SeedModule = {
  slug: "socialismos",
  number: 8,
  title: "Socialismos",
  summary:
    "Os socialismos segundo as fontes do acervo: os usos da palavra, a proposta de acabar com a propriedade privada dos meios de produção na fase de transição descrita por Marx e a distinção entre socialismo científico e utópico. Também o Estado socialista do século XX, com o controle estatal da produção, o planejamento e o partido, e seus resultados, reformas e crise.",
  area: "IDEIAS",
  stage: "PERSPECTIVES",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "propriedade-classes-e-transicao",
      number: 1,
      title: "Socialismos: propriedade, classes e transição",
      objective:
        "Identificar o que as fontes do acervo chamam de socialismo, relacionando a propriedade dos meios de produção, as classes sociais e a fase de transição descrita por Marx.",
      minutes: 7,
      currentKeys: ["socialismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição apresenta o que as fontes do acervo, sobretudo os livros didáticos de Ricardo Corrêa Coelho e Helena da Motta Salles (2015) e de Coelho (2014), chamam de socialismo: os usos da palavra, a proposta de acabar com a propriedade privada dos meios de produção e a fase de transição que, na leitura de Marx, levaria do capitalismo ao comunismo. A lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Uma palavra, vários usos" },
          {
            type: "paragraph",
            text: "O nome socialismo reúne propostas e experiências diferentes. A ementa de um curso do Instituto Legislativo Brasileiro (ILB), do Senado, isto é, o resumo do seu programa, divide o tema em três unidades: conceitos, a utopia socialista e o socialismo real. Nos dois livros didáticos do acervo, a palavra socialista também aparece em sentidos distintos:",
            sources: ["ilb-doutrina-socialismo", "pnap-estado-governo-mercado"],
          },
          {
            type: "comparison",
            title: "Três usos da palavra nos livros do acervo",
            orderNote: "A ordem segue a cronologia dos temas nas fontes; não indica preferência.",
            items: [
              {
                label: "Fase",
                heading: "A transição imaginada por Marx",
                text: "Segundo Coelho e Salles (2015) e Coelho (2014), a fase transitória, no pensamento de Marx, entre o capitalismo e o comunismo, em que o proletariado usaria a força do Estado para acabar com as classes.",
                sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
              },
              {
                label: "Partidos",
                heading: "Os partidos que aceitaram as eleições",
                text: "Segundo Coelho (2014), na cisão do movimento operário do fim do século XIX, a parte que aceitou disputar eleições herdou ou fundou os partidos sociais-democratas e socialistas; a outra formou os partidos comunistas.",
                sources: ["pnap-estado-governo-mercado"],
              },
              {
                label: "Estado",
                heading: "O Estado socialista do século XX",
                text: "Para Coelho (2014), a forma de Estado surgida na Rússia depois da revolução de 1917, com controle estatal de todo o processo produtivo e representação pelo Partido Comunista.",
                sources: ["pnap-estado-governo-mercado"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "Os livros relacionam socialismo e comunismo conforme o assunto. Na exposição de Marx, os termos indicam etapas: o socialismo seria a passagem, e o comunismo, o “estágio superior da condição humana”, sem classes e sem Estado. Para os Estados do século XX, os nomes se cruzam: Coelho (2014) os chama de socialistas, dirigidos pelo Partido Comunista, mas, no balanço final do livro, classifica a União Soviética e a China de Mao Tsé-tung como comunistas. Coelho e Salles (2015) falam em regimes socialistas e em regimes comunistas, de países que assim se autodenominavam. A teoria de Marx e os regimes comunistas são tema do módulo Comunismo.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Meios de produção e classes" },
          {
            type: "definition",
            term: "Meios de produção",
            text: "Na leitura de Marx apresentada por Coelho e Salles (2015), recursos como a terra, as máquinas e os equipamentos, que, com o trabalho humano e as tecnologias, formam as forças produtivas. As relações de produção envolvem a propriedade sobre esses fatores e sobre o produto do trabalho e o comando do processo de produção.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Nessa leitura, a propriedade separa as classes. Segundo os autores, as classes sociais seriam definidas por sua inserção no processo produtivo; no capitalismo, as fundamentais seriam a burguesia, “proprietária de todos os meios de produção”, e o proletariado, “destituído de toda propriedade, exceto a da sua força de trabalho”. Os trabalhadores são formalmente livres e vendem a força de trabalho por salário; para Marx, porém, essa igualdade formal mascararia a dominação,             porque a quem nada possui só restaria vender a força de trabalho para sobreviver.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "A transição" },
          {
            type: "paragraph",
                        text: "Para Marx, segundo Coelho e Salles (2015), o socialismo dependeria da ação deliberada do proletariado, organizado em partido político para tomar o poder do Estado. Ao tomá-lo, o proletariado deveria, primeiro:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "acabar com a propriedade privada dos meios de produção, que é a base material – a infraestrutura sobre a qual a burguesia exerce o seu poder sobre o proletariado",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 64",
          },
          {
            type: "paragraph",
            text: "Em seguida, deveria instituir a chamada ditadura do proletariado, pondo fim à ordem liberal; o sentido dessa expressão é tratado no módulo Comunismo. Aqui importa o lugar da etapa: para os autores, “o socialismo seria apenas uma fase transitória do capitalismo ao comunismo, durante a qual o proletariado utilizaria toda a força do Estado para acabar com a sociedade de classes”. Abolidas as classes, o próprio Estado deixaria de existir, por ter perdido sua função.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Coelho (2014) descreve a mesma sequência. O Manifesto do Partido Comunista, de Karl Marx e Friedrich Engels (1848), que chama de comunismo a proposta dos autores, trata a primeira fase da revolução em termos de propriedade: o proletariado usaria sua supremacia política “para arrancar pouco a pouco todo capital à burguesia, para centralizar todos os instrumentos de produção nas mãos do Estado”. E afirma que “o que caracteriza o comunismo não é a abolição da propriedade em geral, mas a abolição da propriedade burguesa”. É um texto programático: registra o que os autores defendiam, sem comprovar suas teses.",
            sources: ["pnap-estado-governo-mercado", "dominiopublico-manifesto-comunista"],
          },
          { type: "heading", text: "Uma pergunta dos próprios autores" },
          {
            type: "example",
            title: "Situação hipotética: a companhia de energia de Porto Lindo",
            text: "No estado fictício de Porto Lindo, o governo é dono da companhia de energia e de um banco; fazendas, lojas e fábricas são de particulares. Seria um Estado socialista? Coelho e Salles (2015) propõem pergunta parecida numa atividade: o Estado brasileiro tornou-se dono de muitas empresas desde o governo Vargas, o que, escrevem, não permite afirmar que tenha se tornado socialista; o leitor deve explicar por quê. Os conceitos desta lição ajudam: na proposta de Marx resumida pelos autores, o proletariado tomaria o poder do Estado para acabar com a propriedade privada dos meios de produção e com as classes, e o Estado socialista descrito por Coelho (2014) controlava todo o processo produtivo. A situação organiza a pergunta; não indica se alguma dessas escolhas é desejável.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A lição se apoia em resumos didáticos do pensamento de Marx e em dois trechos do Manifesto, em tradução sem autoria indicada; as obras de Marx não estão no acervo, e do curso do ILB há só a página pública. As fontes não detalham como a propriedade seria organizada na transição,             e os livros citam os partidos socialistas que aceitaram as eleições sem descrever seus programas.",
          },
        ],
        relatedConcepts: [
          {
            term: "Meios de produção",
            explanation:
              "Na leitura de Marx apresentada por Coelho e Salles (2015), recursos como a terra, as máquinas e os equipamentos, que, com o trabalho humano e as tecnologias, formam as forças produtivas.",
          },
          {
            term: "Fase de transição",
            explanation:
              "Segundo Coelho e Salles (2015), o lugar do socialismo no pensamento de Marx: a etapa entre o capitalismo e o comunismo em que o proletariado usaria a força do Estado para acabar com as classes.",
          },
          {
            term: "Socialismo real",
            explanation:
              "Nome de uma das unidades do curso do ILB sobre socialismo, separada da unidade sobre a utopia socialista; o acervo traz apenas a ementa do curso.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho e Salles (2015), qual é o lugar do socialismo no pensamento de Marx?",
            options: [
              { id: "a", text: "A etapa final, em que o Estado controlaria a produção de forma permanente." },
              { id: "b", text: "Uma fase transitória entre o capitalismo e o comunismo." },
              { id: "c", text: "O modo de vida anterior às primeiras civilizações." },
            ],
            correctOptionId: "b",
            explanation:
              "Para os autores, o socialismo seria uma fase transitória, em que o proletariado usaria a força do Estado para acabar com a sociedade de classes. A alternativa a inverte a sequência: abolidas as classes, o Estado deixaria de existir no comunismo. A alternativa c descreve o que Marx chamava de comunismo primitivo, anterior às civilizações.",
          },
          {
            id: "q2",
            prompt: "Segundo Coelho e Salles (2015), como Marx via a liberdade dos trabalhadores assalariados no capitalismo?",
            options: [
              { id: "a", text: "Como liberdade plena, porque o salário é contratado livremente entre as partes." },
              { id: "b", text: "Como igualdade formal que mascararia a dominação, já que quem nada possui precisa vender a força de trabalho para sobreviver." },
              { id: "c", text: "Como escravidão legal, igual à da Antiguidade." },
            ],
            correctOptionId: "b",
            explanation:
              "Os autores explicam que, no capitalismo, os trabalhadores são formalmente livres e vendem a força de trabalho por um salário contratado; para Marx, essa igualdade formal mascarava a dominação e a exploração. A alternativa a descreve só a aparência que, para Marx, esconderia essa relação. A alternativa c contraria o texto: os autores distinguem o capitalismo dos modos de produção anteriores, em que a classe dominante tinha meios legais para obrigar a dominada a trabalhar.",
          },
          {
            id: "q3",
            prompt: "Segundo Coelho (2014), que escolha separou os partidos sociais-democratas e socialistas do Ocidente dos partidos comunistas?",
            options: [
              { id: "a", text: "Aceitar as novas regras do jogo e disputar eleições ou manter-se fiel à revolução socialista." },
              { id: "b", text: "Defender ou não a abolição imediata do Estado." },
              { id: "c", text: "Aceitar ou não a propriedade coletiva de algumas terras." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo o autor, com a democratização, parte do movimento operário aceitou participar das eleições, trocando a revolução por concessões de benefícios sociais, e herdou ou fundou os partidos sociais-democratas e socialistas; a outra parte manteve-se fiel à revolução e formou os partidos comunistas. As alternativas b e c não correspondem ao critério que o autor descreve para essa cisão.",
          },
          {
            id: "q4",
            prompt: "Segundo o Manifesto, de Marx e Engels, o que caracteriza o comunismo?",
            options: [
              { id: "a", text: "A abolição de toda forma de propriedade." },
              { id: "b", text: "A manutenção do capital nas mãos da burguesia, com salários mais altos." },
              { id: "c", text: "A abolição da propriedade burguesa, e não da propriedade em geral." },
            ],
            correctOptionId: "c",
            explanation:
              "O Manifesto afirma que o que caracteriza o comunismo não é a abolição da propriedade em geral, mas a da propriedade burguesa; a alternativa a ignora essa distinção. A alternativa b contraria a proposta de arrancar pouco a pouco todo capital à burguesia. O Manifesto registra o que os autores defendiam, sem comprovar suas teses.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta, como interpretação dos autores sobre Marx: os meios de produção, as forças produtivas, as relações de produção e as classes definidas pela inserção no processo produtivo (p. 55–56); a burguesia e o proletariado, citados literalmente, a liberdade formal dos trabalhadores e a dominação que ela mascararia (p. 58); a organização da classe operária em partido para tomar o poder (p. 63); as etapas da transição, com o fim da propriedade privada dos meios de produção, citado literalmente, e a ditadura do proletariado (p. 64); o socialismo como fase transitória, citado literalmente (p. 65); o fim do Estado e o comunismo como estágio superior, citado literalmente (p. 66); a atividade sobre as empresas estatais desde o governo Vargas (p. 69); os regimes socialistas com fundamentos no marxismo (p. 73) e os regimes que se autodenominavam comunistas (p. 80).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: o socialismo como fase transitória em Marx e a sequência da tomada do poder pelo proletariado (p. 46–47); a cisão do movimento operário, com os partidos sociais-democratas e socialistas de um lado e os comunistas de outro, depois da morte de Marx (p. 51–53); a revolução de outubro de 1917 (p. 56); as formas de Estado do século XX (p. 71–72); o Estado socialista, com controle estatal de todo o processo produtivo (p. 81) e representação pelo Partido Comunista (p. 82); e a classificação da União Soviética e da China de Mao Tsé-tung como comunistas no balanço final do livro (p. 106).",
        },
        {
          key: "dominiopublico-manifesto-comunista",
          supports:
            "Sustenta o que Marx e Engels propunham em 1848, citado literalmente: usar a supremacia política do proletariado para arrancar pouco a pouco todo capital à burguesia e centralizar os instrumentos de produção nas mãos do Estado, e a abolição da propriedade burguesa, e não da propriedade em geral, como traço do comunismo (seção Proletários e Comunistas). Pela nota de escopo, o texto não comprova as teses.",
        },
        {
          key: "ilb-doutrina-socialismo",
          supports:
            "Sustenta que o ILB, do Senado, oferece curso sobre socialismo cujo conteúdo programático tem as unidades Conceitos, A utopia Socialista e O Socialismo real (página pública do curso); o conteúdo completo exige cadastro gratuito.",
        },
      ],
    },
    {
      slug: "socialismo-utopico-e-cientifico",
      number: 2,
      title: "Socialismo utópico e socialismo científico",
      objective:
        "Explicar a distinção entre socialismo científico e socialismo utópico tal como Coelho e Salles (2015) e Coelho (2014) a apresentam no pensamento de Marx.",
      minutes: 6,
      currentKeys: ["socialismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata de uma distinção que, segundo os livros didáticos de Coelho e Salles (2015) e de Coelho (2014), o próprio Marx fazia: o seu socialismo seria científico, e o de outros filósofos do seu tempo, utópico. Apresenta o critério dessa distinção, as condições que Marx considerava necessárias para o socialismo e o que os autores registram sobre o rumo que a história tomou. São interpretações dos autores; a lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Científico e utópico" },
          {
            type: "definition",
            term: "Socialismo científico",
            text: "Nome que Marx dava ao socialismo que defendia, segundo Coelho e Salles (2015). Para Marx, sua teoria da revolução e da tomada do poder pelo proletariado “nada tem de utópica, pois se encontra cientificamente embasada”, porque sua avaliação da história seguiria o método do materialismo dialético.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Do outro lado ficaria o socialismo utópico, “proposto por outros filósofos do seu tempo”, nas palavras de Coelho e Salles (2015). Coelho (2014) explica o critério que separaria os dois:",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "Por isso, Marx iria chamar o socialismo por ele propugnado de “socialismo científico”, diferenciando-o das demais formas de socialismo propostas por outros filósofos do seu tempo, que, por não estarem fundamentadas na avaliação da história conduzida pelo método do materialismo dialético, seriam utópicas.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 47",
          },
          {
            type: "paragraph",
            text: "Utópico, nesse uso, é a qualificação que Marx dava a essas propostas, segundo os dois livros, que não dizem quem eram esses filósofos nem descrevem o que propunham. A ementa do curso do ILB, do Senado, também reserva uma unidade à utopia socialista, separada da unidade sobre o socialismo real, mas o acervo não traz o conteúdo dessas unidades.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado", "ilb-doutrina-socialismo"],
          },
          { type: "heading", text: "O método e as condições" },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), o pensamento de Marx se apoiava na história, na dialética e no materialismo: a história teria um motor, a luta de classes, e avançaria por contradições no plano das relações materiais de produção, e não no plano das ideias. Essa teoria da história é tema do módulo Comunismo. Aqui interessa uma consequência apontada pelos autores: por ser científico, o socialismo de Marx não poderia ser instituído em qualquer sociedade e “dependeria de determinadas condições objetivas”, que seriam as do capitalismo industrial plenamente desenvolvido. Coelho (2014) resume: para Marx, “o pleno desenvolvimento do capitalismo era uma condição necessária para a implantação do socialismo”.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Pós-capitalista, e não anticapitalista" },
          {
            type: "paragraph",
            text: "Para Marx, segundo Coelho e Salles (2015), o capitalismo teve um papel progressista: libertou o homem das formas de dominação das sociedades tradicionais e soltou as amarras que impediam o pleno desenvolvimento das forças produtivas. Só sob o capitalismo teriam surgido as condições para o aumento da riqueza social e a superação da escassez. Daí a conclusão dos autores:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "Por isso, a perspectiva de Marx não pode jamais ser tomada por anticapitalista, como a de alguns socialistas utópicos, mas sim pós-capitalista.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 66",
          },
          {
            type: "paragraph",
            text: "Na mesma leitura, a burguesia foi revolucionária ao promover o desenvolvimento do capitalismo; quando o capitalismo e a ordem burguesa deixassem de trazer progresso, deixariam de ser revolucionários e se tornariam reacionários. Segundo os autores, Marx via essa situação nas sociedades industriais da Europa do século XIX, como a Inglaterra e a Bélgica, e foi com essa convicção que participou, em 1864, da fundação da Associação Internacional dos Trabalhadores, depois conhecida como Primeira Internacional Socialista.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "O que as fontes registram depois" },
          {
            type: "paragraph",
            text: "Os mesmos autores observam que os acontecimentos tomariam “uma direção diferente da imaginada por Marx”. Os regimes socialistas do século XX, que têm fundamentos no marxismo, surgiram em países como Rússia, China e Cuba, cujo capitalismo era ainda pouco desenvolvido, e não nas sociedades altamente industrializadas onde Marx esperava o socialismo. Para Coelho e Salles (2015), as teorias influenciam a ação humana, mas o resultado dessa ação “diverge bastante das perspectivas teóricas que a animaram”. O Estado socialista que surgiu nesses países é tema da próxima lição.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "example",
            title: "Situação hipotética: a proposta do grêmio de Campo Sereno",
            text: "No país fictício de Campo Sereno, a economia é quase toda agrícola e há poucas fábricas. Um grêmio estudantil discute uma proposta de implantar ali o socialismo. Os conceitos desta lição ajudam a formular perguntas: na leitura de Marx apresentada pelos autores, existiriam no país as condições objetivas do capitalismo industrial plenamente desenvolvido? Como Marx qualificaria uma proposta que não partisse dessa avaliação da história? E o que os autores registram sobre os países pouco industrializados onde, no século XX, surgiram regimes socialistas? A situação mostra como a distinção organiza a discussão; não indica se a proposta seria viável ou desejável, e o acervo não traz a resposta que os socialistas chamados de utópicos dariam.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os livros apresentam a distinção do ponto de vista de Marx: não identificam os socialistas chamados de utópicos nem descrevem suas propostas, e o acervo não traz textos deles. As obras de Marx também não estão no acervo; a lição depende do resumo dos livros didáticos. Do curso do ILB, o acervo traz só a ementa, que não explica o que o curso entende por utopia socialista.",
          },
        ],
        relatedConcepts: [
          {
            term: "Socialismo científico",
            explanation: "Segundo Coelho e Salles (2015), nome que Marx dava à sua proposta, por considerá-la apoiada no método do materialismo dialético.",
          },
          {
            term: "Socialismo utópico",
            explanation:
              "Segundo Coelho e Salles (2015) e Coelho (2014), qualificação que Marx dava às propostas socialistas de outros filósofos de seu tempo; os livros não as descrevem.",
          },
          {
            term: "Condições objetivas",
            explanation:
              "Na leitura de Coelho e Salles (2015), as condições de que o socialismo de Marx dependeria: as do capitalismo industrial plenamente desenvolvido.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho e Salles (2015), por que Marx chamava seu socialismo de científico?",
            options: [
              { id: "a", text: "Porque já havia sido testado com sucesso em vários países." },
              { id: "b", text: "Porque dispensava a ação política do proletariado." },
              { id: "c", text: "Porque considerava sua avaliação da história conduzida pelo método do materialismo dialético." },
            ],
            correctOptionId: "c",
            explanation:
              "Para os autores, Marx considerava sua teoria da revolução cientificamente embasada porque sua avaliação da história seguiria o método do materialismo dialético. As fontes não falam em experiências anteriores bem-sucedidas, como sugere a alternativa a. A alternativa b contraria o texto: o socialismo dependeria da ação deliberada do proletariado organizado em partido.",
          },
          {
            id: "q2",
            prompt: "Segundo os autores, por que a perspectiva de Marx deve ser tomada como pós-capitalista, e não anticapitalista?",
            options: [
              { id: "a", text: "Porque, para Marx, o capitalismo criaria as condições para superar a escassez, e o socialismo dependeria do seu pleno desenvolvimento." },
              { id: "b", text: "Porque Marx defendia manter o capitalismo com reformas sociais." },
              { id: "c", text: "Porque Marx negava qualquer papel histórico à burguesia." },
            ],
            correctOptionId: "a",
            explanation:
              "Para Marx, segundo Coelho e Salles (2015), o capitalismo teve papel progressista ao desenvolver as forças produtivas e criar as condições para superar a escassez; por isso, o socialismo viria depois dele. A alternativa b lembra a escolha dos partidos que, segundo Coelho (2014), trocaram a revolução por concessões de benefícios sociais, e não a posição de Marx. A alternativa c contraria o texto: para Marx, a burguesia foi revolucionária e cumpriu um papel histórico.",
          },
          {
            id: "q3",
            prompt: "O que Coelho e Salles (2015) registram sobre os países onde surgiram os regimes socialistas do século XX?",
            options: [
              { id: "a", text: "Eram as sociedades capitalistas mais industrializadas, como Marx previa." },
              { id: "b", text: "Eram países como Rússia, China e Cuba, cujo capitalismo era pouco desenvolvido, ao contrário do que Marx esperava." },
              { id: "c", text: "Eram apenas a Inglaterra e a Bélgica." },
            ],
            correctOptionId: "b",
            explanation:
              "Os autores afirmam que esses regimes têm fundamentos no marxismo, embora Marx esperasse o socialismo nas sociedades capitalistas altamente industrializadas, e não em países como Rússia, China e Cuba. A alternativa a inverte esse registro. Inglaterra e Bélgica aparecem no livro como exemplos das sociedades que Marx observava no século XIX, e não como países que se tornaram socialistas.",
          },
          {
            id: "q4",
            prompt: "O que os livros do acervo informam sobre os socialistas chamados de utópicos?",
            options: [
              { id: "a", text: "Descrevem em detalhe as comunidades que eles fundaram." },
              { id: "b", text: "Reproduzem textos deles ao lado dos de Marx." },
              { id: "c", text: "Registram que Marx assim qualificava propostas de outros filósofos de seu tempo, sem descrevê-las." },
            ],
            correctOptionId: "c",
            explanation:
              "Os livros mencionam o socialismo utópico como contraponto ao científico, na visão de Marx; não dizem quem eram esses filósofos nem descrevem suas propostas, e o acervo não traz textos deles. Por isso, as alternativas a e b não correspondem ao acervo.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta, como interpretação dos autores sobre Marx: a história, a dialética e o materialismo como base do seu pensamento e a luta de classes como motor da história (p. 54–55); a teoria da revolução cientificamente embasada e as condições objetivas, citadas literalmente, a distinção entre socialismo científico e utópico, o papel progressista do capitalismo e a perspectiva pós-capitalista, citada literalmente (p. 66); a burguesia revolucionária que se tornaria reacionária, a Inglaterra e a Bélgica, a fundação da Associação Internacional dos Trabalhadores em 1864 e a direção diferente da imaginada por Marx, citada literalmente (p. 66–67); os regimes socialistas em países como Rússia, China e Cuba (p. 73); e a divergência entre teorias e resultados da ação humana, citada literalmente (p. 74).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: a distinção entre o socialismo científico e as demais formas de socialismo, consideradas utópicas por não se fundarem no materialismo dialético, citada literalmente (p. 47); e o pleno desenvolvimento do capitalismo como condição necessária do socialismo para Marx, citado literalmente (p. 48).",
        },
        {
          key: "ilb-doutrina-socialismo",
          supports:
            "Sustenta que o conteúdo programático do curso do ILB sobre socialismo tem uma unidade sobre a utopia socialista e outra sobre o socialismo real (página pública do curso); o conteúdo das unidades exige cadastro gratuito.",
        },
      ],
    },
    {
      slug: "estado-socialista-no-seculo-xx",
      number: 3,
      title: "O Estado socialista no século XX: produção, plano e partido",
      objective:
        "Identificar as características que Coelho (2014) atribui ao Estado socialista do século XX: o controle estatal da produção, a representação pelo Partido Comunista e o planejamento central.",
      minutes: 7,
      currentKeys: ["socialismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição descreve o Estado socialista do século XX segundo o livro didático de Ricardo Corrêa Coelho (2014), com um complemento de Coelho e Salles (2015): sua origem, a propriedade e a produção, o papel do Partido Comunista e o planejamento central. Resultados, reformas e crise ficam para a próxima lição. São interpretações dos autores; a lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Um Estado no extremo do pêndulo" },
          {
            type: "paragraph",
            text: "Coelho (2014) identifica no século XX quatro padrões de relação entre Estado e mercado: o Estado liberal, até a Primeira Guerra Mundial; o Estado de bem-estar social e o Estado socialista, contemporâneos um do outro; e o chamado Estado neoliberal, que emergiria do declínio de ambos. Segundo o autor, o primeiro Estado socialista surgiu na Rússia, depois da revolução de outubro de 1917, inspirada na doutrina marxista-leninista, que pretendia subverter completamente as bases da organização social, política e econômica da Rússia czarista. Para descrevê-lo, Coelho usa a imagem de um pêndulo entre Estado e mercado, em que o socialista ocuparia o extremo oposto ao do liberal.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "comparison",
            title: "Estado liberal e Estado socialista, segundo Coelho (2014)",
            orderNote: "A ordem segue a apresentação do autor, que trata primeiro do Estado liberal; não indica preferência.",
            items: [
              {
                label: "Estado liberal",
                heading: "Mais mercado, menos Estado",
                text: "Regulação: o mercado teria o maior papel na regulação das relações sociais, e o Estado, o menor. Classes: pretendia-se equidistante das classes sociais e neutro em relação aos seus interesses. Valores: o direito à propriedade privada e a liberdade econômica.",
                sources: ["pnap-estado-governo-mercado"],
              },
              {
                label: "Estado socialista",
                heading: "Mais Estado, menos mercado",
                text: "Regulação: o Estado ocuparia o maior papel já desempenhado na regulação da vida social, e o mercado, o menor. Classes: reivindicava a representação da maioria trabalhadora, antes oprimida pelos capitalistas. Valores: a propriedade privada e a liberdade econômica seriam frontalmente negadas.",
                sources: ["pnap-estado-governo-mercado"],
              },
            ],
          },
          { type: "heading", text: "Produção sob controle do Estado" },
          {
            type: "quote",
            text: "A primeira característica fundamental do Estado socialista é o controle estatal de todo o processo produtivo.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 81",
          },
          {
            type: "paragraph",
            text: "Segundo o autor, a forma de propriedade variava: era estatal no caso de fábricas, bancos e grandes estabelecimentos comerciais, e coletiva no caso de algumas terras, como os kolkhozes da União Soviética. Em qualquer caso, a produção, a distribuição de bens e a prestação de serviços ficavam sob rígido controle do Estado, e o mercado, sem espaço para a competição e a iniciativa privada, sucumbia à regulação estatal. Coelho e Salles (2015) descrevem o mesmo arranjo: na União Soviética, a terra era de propriedade coletiva ou estatal, e os demais meios de produção, só de propriedade estatal.",
            sources: ["pnap-estado-governo-mercado", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "O partido como representante" },
          {
            type: "paragraph",
            text: "A representação da maioria trabalhadora, segundo Coelho (2014), se daria por meio do Partido Comunista, “único legítimo representante dos seus interesses”. Toda discordância em relação à atuação do Estado e à direção do partido era considerada desvio e traição e, como tal, punida. O autor registra que Hannah Arendt e Raymond Aron formularam o conceito de totalitarismo para definir esse regime e resume a essência do conceito:",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "A essência do totalitarismo estaria na intenção de controlar todas as instâncias da vida social – a ponto de diluir as fronteiras entre o Estado e a sociedade civil – e na reivindicação do monopólio da verdade.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 82",
          },
          {
            type: "paragraph",
            text: "Para o autor, essa pretensão aparece até no nome do jornal oficial do Partido Comunista da União Soviética, Pravda, que em russo significa verdade. Coelho observa que o conceito abrange também a Alemanha nazista e a Itália fascista do entreguerras; sua aplicação aos regimes comunistas é tema do módulo Comunismo.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Planejamento central e expansão" },
          {
            type: "definition",
            term: "Planejamento central",
            text: "Nesta lição, chamamos de planejamento central a organização da economia por planos definidos pelo Estado, como os planos quinquenais de investimento e de desenvolvimento industrial que Coelho (2014) descreve na União Soviética.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "Com os recursos sob o controle do Estado e a direção do Partido Comunista, a União Soviética adotou os planos quinquenais, que o autor considera “a primeira e provavelmente mais bem-sucedida experiência de planejamento central de Estado”. Em praticamente duas décadas, segundo Coelho, o país deixou de ser basicamente agrário, com indústria incipiente, e se tornou uma potência industrial, a força decisiva na derrota militar da Alemanha nazista.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "Depois da Segunda Guerra Mundial, com o avanço militar soviético, tornaram-se socialistas a Polônia, a Hungria, a Tchecoslováquia, a Romênia, a Bulgária e a parte oriental da Alemanha, que integrariam o Pacto de Varsóvia. Outros países chegaram ao socialismo por forças próprias de resistência à ocupação nazista, como a Iugoslávia, ou por processos revolucionários internos, como a China, sob a liderança de Mao Tsé-tung, a Coreia do Norte, o Vietnã, o Laos, o Camboja, Cuba, Angola e Moçambique. Coelho anota que nenhum dos que chegaram ao socialismo por meios próprios conhecia antes uma ordem liberal-democrática.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "example",
            title: "Situação hipotética: o plano quinquenal de Vale Alto",
            text: "No país fictício de Vale Alto, fábricas e bancos são estatais, parte das terras é trabalhada em fazendas coletivas, e um plano de cinco anos define quanto cada fábrica e cada fazenda deve produzir. Um único partido diz representar os trabalhadores, e quem critica o plano é tratado como traidor. Os conceitos desta lição levantam perguntas: quem decide o que produzir? Que espaço resta para a iniciativa privada e para a concorrência? Quem fala em nome dos trabalhadores, e o que acontece com quem discorda? A situação não indica se o modelo é desejável nem prevê os resultados de Vale Alto; os resultados que Coelho (2014) registra nas experiências reais são tema da próxima lição.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A lição se apoia sobretudo na descrição de um livro didático, que apresenta interpretações e avaliações do autor, como a de que os planos quinquenais foram provavelmente a mais bem-sucedida experiência de planejamento central. O acervo não traz os planos, dados econômicos, documentos oficiais nem estudos específicos sobre cada país socialista, e o livro não explica como os planos eram elaborados. O conceito de totalitarismo vem de Arendt e Aron, cujas obras não estão no acervo.",
          },
        ],
        relatedConcepts: [
          {
            term: "Kolkhozes",
            explanation:
              "Exemplo dado por Coelho (2014) e por Coelho e Salles (2015) de propriedade coletiva de terras na União Soviética, também sob controle do Estado.",
          },
          {
            term: "Planos quinquenais",
            explanation:
              "Segundo Coelho (2014), planos soviéticos de investimento e de desenvolvimento industrial, que o autor considera a primeira experiência de planejamento central de Estado.",
          },
          {
            term: "Totalitarismo",
            explanation:
              "Conceito formulado por Hannah Arendt e Raymond Aron, segundo Coelho (2014), cuja essência estaria na intenção de controlar todas as instâncias da vida social e na reivindicação do monopólio da verdade.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho (2014), qual é a primeira característica fundamental do Estado socialista?",
            options: [
              { id: "a", text: "A intervenção no mercado por meio de políticas públicas, mantendo a iniciativa privada." },
              { id: "b", text: "A ausência de Estado." },
              { id: "c", text: "O controle estatal de todo o processo produtivo." },
            ],
            correctOptionId: "c",
            explanation:
              "O autor aponta o controle estatal de todo o processo produtivo. A alternativa a descreve o Estado de bem-estar social, tema do módulo Social-democracia. A alternativa b corresponde ao horizonte do comunismo em Marx, tratado no módulo Comunismo.",
          },
          {
            id: "q2",
            prompt: "Como Coelho (2014) descreve a propriedade no Estado socialista?",
            options: [
              { id: "a", text: "Estatal no caso de fábricas, bancos e grandes estabelecimentos comerciais, e coletiva no caso de algumas terras, sempre sob rígido controle do Estado." },
              { id: "b", text: "Privada nas grandes empresas e estatal apenas nas terras." },
              { id: "c", text: "Exclusivamente cooperativa, sem controle do Estado." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo o autor, a propriedade podia ser estatal ou coletiva, como a dos kolkhozes, mas todas as atividades econômicas ficavam sob rígido controle do Estado. A alternativa b inverte o arranjo descrito, e a c contraria o controle estatal que o autor aponta como primeira característica.",
          },
          {
            id: "q3",
            prompt: "No Estado socialista descrito por Coelho (2014), como se dava a representação dos trabalhadores?",
            options: [
              { id: "a", text: "Por vários partidos que disputavam eleições livres." },
              { id: "b", text: "Pelo Partido Comunista, tido como único legítimo representante, com punição das discordâncias." },
              { id: "c", text: "Por um Estado que se pretendia neutro diante das classes sociais." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo o autor, o Estado socialista reivindicava a representação da maioria trabalhadora por meio do Partido Comunista, e as discordâncias eram consideradas desvio e traição. A alternativa c descreve como o autor caracteriza o Estado liberal. A alternativa a não corresponde ao modelo descrito.",
          },
          {
            id: "q4",
            prompt: "Segundo Coelho (2014), como outros países se tornaram socialistas depois da Segunda Guerra Mundial?",
            options: [
              { id: "a", text: "Com o avanço militar soviético, por forças próprias de resistência à ocupação nazista ou por processos revolucionários internos." },
              { id: "b", text: "Somente por ocupação militar soviética." },
              { id: "c", text: "Por eleições, depois de longa experiência liberal-democrática." },
            ],
            correctOptionId: "a",
            explanation:
              "O autor distingue os países que se tornaram socialistas com o avanço militar soviético, como a Polônia e a Hungria; a Iugoslávia, por suas forças de resistência; e países como China, Vietnã e Cuba, por processos revolucionários internos. A alternativa b fica incompleta, e a c contraria a observação de que nenhum dos países que chegaram ao socialismo por meios próprios conhecia antes uma ordem liberal-democrática.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: a revolução de outubro de 1917 (p. 56); os quatro padrões de relação entre Estado e mercado no século XX (p. 71–72); o surgimento do Estado socialista de uma revolução inspirada na doutrina marxista-leninista, a imagem do pêndulo, o controle estatal de todo o processo produtivo, citado literalmente, as formas de propriedade estatal e coletiva e o desaparecimento do mercado (p. 81); a negação da propriedade privada e da liberdade econômica, a neutralidade pretendida pelo Estado liberal, a representação pelo Partido Comunista, citada literalmente, a punição das discordâncias, o conceito de totalitarismo de Arendt e Aron, citado literalmente, o jornal Pravda e os planos quinquenais, citados literalmente (p. 82); a industrialização, a derrota da Alemanha nazista e os países que se tornaram socialistas depois da Segunda Guerra Mundial (p. 83); e a fórmula mais Estado e menos mercado sob os estados socialistas (p. 106).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta, como interpretação dos autores, que na União Soviética havia propriedade coletiva e estatal da terra e só propriedade estatal sobre os demais meios de produção (p. 95).",
        },
      ],
    },
    {
      slug: "reformas-e-crise-do-socialismo-real",
      number: 4,
      title: "Socialismo real: resultados, reformas e crise",
      objective:
        "Relacionar os resultados que Coelho (2014) atribui aos Estados socialistas às reformas dos anos 1980 e à crise que levou ao fim da União Soviética, distinguindo esse percurso do da China e do Vietnã.",
      minutes: 7,
      currentKeys: ["socialismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição apresenta como o livro didático de Ricardo Corrêa Coelho (2014) descreve as experiências históricas dos Estados socialistas: os resultados que registra, a estagnação, as reformas propostas por Mikhail Gorbatchov, a queda dos regimes do Leste europeu e as reformas de mercado na China e no Vietnã, com complementos de Coelho e Salles (2015). São interpretações e avaliações dos autores; a lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Resultados registrados" },
          {
            type: "paragraph",
            text: "A ementa do curso do ILB, do Senado, dedica uma unidade ao socialismo real, separada da unidade sobre a utopia socialista. Ao descrever as experiências dos Estados socialistas, Coelho (2014) registra resultados em mais de uma direção. O primeiro:",
            sources: ["ilb-doutrina-socialismo", "pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "Orientados mais pelo princípio da igualdade social do que pelo da liberdade individual, os estados socialistas conseguiram efetivamente produzir sociedades bem mais igualitárias, do ponto de vista do acesso dos seus cidadãos a bens e serviços, do que os estados nas sociedades capitalistas.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 83",
          },
          {
            type: "paragraph",
            text: "O autor dá exemplos: poucos anos depois da Revolução Cubana, o nível educacional e de saúde da população de Cuba ultrapassaria em muito o de qualquer outra sociedade latino-americana; a União Soviética faria notáveis progressos tecnológicos, rivalizando com os Estados Unidos na corrida espacial e colocando o primeiro homem no espaço; e a China chegaria ao clube das potências nucleares. Registra também o outro lado: “em nenhum país socialista – nem mesmo nos mais ricos – a escassez de produtos básicos de alimentação e de higiene pessoal seria superada”.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Estagnação" },
          {
            type: "paragraph",
            text: "Segundo Coelho (2014), nos primeiros anos depois da Segunda Guerra Mundial o padrão de consumo, saúde e educação diferia pouco entre a Europa Ocidental, capitalista, e a Oriental, socialista. Com o tempo, a diferença aumentou muito em favor dos ocidentais, cujo bem-estar material cresceu por trinta anos, enquanto o dos vizinhos orientais estava estagnado havia bastante tempo. No fim dos anos 1970, o padrão de vida ocidental também parou de subir, mas num patamar bem superior, e alguns governos ocidentais iniciaram reformas orientadas para o mercado. O autor pergunta, então, o que dizer do lado oriental, “onde o Estado havia ocupado todo o espaço da iniciativa privada e o crescimento econômico estagnado bem antes”.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Glasnost e perestroika" },
          {
            type: "paragraph",
            text: "Nesse impasse surgiu, pela primeira vez na história da União Soviética, uma iniciativa governamental de abertura do sistema. O último presidente soviético, Mikhail Gorbatchov, propôs uma reforma dupla, que Coelho (2014) descreve assim:",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "comparison",
            title: "As duas reformas de Gorbatchov",
            orderNote: "A ordem segue a apresentação de Coelho (2014); não indica preferência.",
            items: [
              {
                label: "Glasnost",
                heading: "Abertura política",
                text: "Significado: transparência. Objetivo: retirar os rígidos controles políticos sobre os cidadãos, dando-lhes mais oportunidades de expressão. Desfecho registrado: avançou desde o início; com a descompressão política, a oposição e a contestação ao regime cresceram enormemente, na União Soviética e nos países do Pacto de Varsóvia.",
                sources: ["pnap-estado-governo-mercado"],
              },
              {
                label: "Perestroika",
                heading: "Abertura econômica",
                text: "Significado: abertura da economia para a introdução de alguns mecanismos de mercado. Desfecho registrado: para o autor, “veio a ser um rotundo fracasso”; com o insucesso, o descontentamento popular só aumentou, comprometendo de vez a estratégia de mudar o regime por dentro.",
                sources: ["pnap-estado-governo-mercado"],
              },
            ],
          },
          { type: "heading", text: "Queda no Leste, outro rumo na Ásia" },
          {
            type: "paragraph",
            text: "No fim dos anos 1980, segundo Coelho (2014), os regimes socialistas da Europa Oriental começaram a cair, um a um, até que, no início dos anos 1990, a própria União Soviética iria “desmoronar como um castelo de cartas”. Em outra passagem, o autor liga a dissolução do bloco socialista, e com ela o fim da Guerra Fria, às contradições internas dos mundos capitalista e socialista, somadas a mudanças tecnológicas do fim do século XX.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "Na China e no Vietnã, a sorte das reformas de mercado foi outra: nenhuma abertura política foi concedida, e o mercado avançou em regiões específicas e delimitadas, com efeitos que o autor considera positivos sobre o conjunto da economia. Coelho e Salles (2015) acrescentam que, na China, a economia de mercado, com propriedade privada garantida pelo Estado, convive com o controle estrito do sistema político pelo partido único comunista, e que, apesar das liberdades de mercado, o direito de circulação dos indivíduos é bastante restrito. A classificação do regime chinês é tema do módulo Comunismo. Para Coelho (2014), fica uma pergunta:",
            sources: ["pnap-estado-governo-mercado", "pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "Mas até quando a abertura dos mercados chinês e vietnamita com adoção de pluralismo econômico poderá avançar sem colocar em questão o controle monopolista do poder político exercido pelos respectivos partidos comunistas é uma questão que segue em aberto.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 85",
          },
          {
            type: "example",
            title: "Situação hipotética: as duas aberturas de Vale Alto",
            text: "No país fictício de Vale Alto, de economia planejada e partido único, o governo discute duas propostas: permitir jornais independentes e críticas públicas ao governo, ou autorizar fazendas e oficinas privadas em algumas regiões, mantendo o controle político do partido. Os conceitos desta lição ajudam a separar as perguntas: qual proposta mexe no sistema político e qual mexe na economia? Que combinações dessas aberturas Coelho (2014) registra na União Soviética, na China e no Vietnã, e com que desfechos? A situação não indica qual caminho seria melhor nem prevê o que aconteceria em Vale Alto.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A lição se apoia sobretudo em um livro didático que apresenta interpretações e avaliações do autor, como a de que a perestroika foi um fracasso. O acervo não traz dados econômicos, séries de consumo, documentos das reformas nem estudos específicos sobre cada país, e a comparação entre Leste e Oeste é a descrição do autor. Os livros também não detalham as causas da queda de cada regime; a lição não acrescenta explicações que não estejam nas fontes.",
          },
        ],
        relatedConcepts: [
          {
            term: "Socialismo real",
            explanation:
              "Nome de uma unidade do curso do ILB sobre socialismo, separada da unidade sobre a utopia socialista; nesta lição, as experiências históricas descritas por Coelho (2014).",
          },
          {
            term: "Glasnost",
            explanation:
              "Segundo Coelho (2014), reforma proposta por Gorbatchov, cujo nome significa transparência, para retirar os rígidos controles políticos sobre os cidadãos.",
          },
          {
            term: "Perestroika",
            explanation: "Segundo Coelho (2014), abertura da economia soviética a alguns mecanismos de mercado, que o autor considera um fracasso.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Que resultados dos Estados socialistas Coelho (2014) registra?",
            options: [
              { id: "a", text: "Apenas resultados positivos." },
              { id: "b", text: "Abundância de produtos e consumo sempre crescente." },
              { id: "c", text: "Sociedades mais igualitárias no acesso a bens e serviços, mas sem superar a escassez de produtos básicos." },
            ],
            correctOptionId: "c",
            explanation:
              "O autor registra as duas coisas: mais igualdade no acesso a bens e serviços, com exemplos de Cuba e da União Soviética, e a escassez de produtos básicos, nunca superada, além da estagnação em relação ao Oeste. Por isso, a alternativa a fica incompleta, e a b contraria o texto.",
          },
          {
            id: "q2",
            prompt: "Segundo Coelho (2014), o que aconteceu com as reformas propostas por Gorbatchov?",
            options: [
              { id: "a", text: "A glasnost avançou e a perestroika fracassou; a contestação cresceu, e a União Soviética se desfez no início dos anos 1990." },
              { id: "b", text: "As duas reformas fortaleceram o regime soviético." },
              { id: "c", text: "Só a perestroika chegou a ser aplicada, com sucesso." },
            ],
            correctOptionId: "a",
            explanation:
              "Coelho descreve o avanço da glasnost, o fracasso da perestroika, o aumento da contestação e do descontentamento e a queda dos regimes do Leste europeu e da União Soviética. As alternativas b e c contrariam essa descrição.",
          },
          {
            id: "q3",
            prompt: "O que diferencia as reformas na China e no Vietnã das reformas soviéticas, segundo Coelho (2014)?",
            options: [
              { id: "a", text: "Na China e no Vietnã, houve abertura política sem reformas de mercado." },
              { id: "b", text: "Na China e no Vietnã, as reformas de mercado avançaram sem abertura política." },
              { id: "c", text: "Não há diferença: nos dois casos, os partidos comunistas deixaram o poder." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo o autor, na China e no Vietnã nenhuma abertura política foi concedida, e o mercado avançou em regiões delimitadas; na União Soviética, a abertura política avançou, e a econômica fracassou. A alternativa a inverte essa descrição, e a c contraria o texto, que registra o controle monopolista do poder pelos partidos comunistas nesses dois países.",
          },
          {
            id: "q4",
            prompt: "Por que, para Coelho (2014), o futuro do modelo chinês e vietnamita é uma questão em aberto?",
            options: [
              { id: "a", text: "Porque não se sabe até quando a abertura dos mercados poderá avançar sem questionar o controle monopolista do poder político pelos partidos comunistas." },
              { id: "b", text: "Porque esses países já adotaram eleições com vários partidos." },
              { id: "c", text: "Porque o autor prevê com certeza o fim do mercado nesses países." },
            ],
            correctOptionId: "a",
            explanation:
              "O autor deixa a questão em aberto: não afirma o que acontecerá, apenas pergunta até quando o pluralismo econômico poderá avançar sem pôr em questão o controle político dos partidos comunistas. A alternativa b contraria o texto, e a c atribui ao autor uma previsão que ele não faz.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: a dissolução do bloco socialista e o fim da Guerra Fria ligados às contradições internas e a mudanças tecnológicas (p. 72); a igualdade no acesso a bens e serviços, citada literalmente, os exemplos de Cuba, da União Soviética e da China e a escassez de produtos básicos, citada literalmente (p. 83); a diferença crescente de padrão de vida entre Leste e Oeste, as reformas de mercado no Ocidente, a pergunta sobre o lado oriental, citada literalmente, e a iniciativa de abertura de Gorbatchov (p. 84); a glasnost e a perestroika e seus desfechos, com o fracasso da perestroika citado literalmente, a queda dos regimes do Leste europeu e da União Soviética, citada literalmente, e as reformas na China e no Vietnã, com a questão em aberto citada literalmente (p. 84–85).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta, como interpretação dos autores: a convivência, na China, entre economia de mercado com propriedade privada garantida e o controle do sistema político pelo partido único comunista (p. 86–87); e a restrição ao direito de circulação dos indivíduos na China atual (p. 95).",
        },
        {
          key: "ilb-doutrina-socialismo",
          supports:
            "Sustenta que o conteúdo programático do curso do ILB sobre socialismo separa a unidade A utopia Socialista da unidade O Socialismo real (página pública do curso).",
        },
      ],
    },
  ],
};
