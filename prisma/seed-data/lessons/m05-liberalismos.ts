import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloLiberalismos: SeedModule = {
  slug: "liberalismos",
  number: 5,
  title: "Liberalismos",
  summary:
    "Os liberalismos segundo as fontes do acervo: o jusnaturalismo e os direitos naturais, o Estado liberal e o Estado mínimo, o encontro com a democracia, Keynes e seus críticos, o neoliberalismo e o debate contemporâneo entre liberdade e igualdade.",
  area: "IDEIAS",
  stage: "PERSPECTIVES",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "individuo-direitos-e-limites-ao-poder",
      number: 1,
      title: "Liberalismos: o indivíduo, os direitos naturais e os limites ao poder",
      objective:
        "Identificar o que Hobbes, Locke, Montesquieu e Rousseau têm em comum e em que divergem, segundo os livros didáticos do acervo, e por que os direitos naturais limitariam o poder do Estado.",
      minutes: 7,
      currentKeys: ["liberalismos"],
      reviewedOn: DEEPENED_ON,
      previous: { module: "liberalismos-e-conservadorismos", lesson: "liberalismos" },
      content: {
        intro:
          "Esta lição trata do ponto de partida do liberalismo segundo os livros didáticos de Coelho (2014) e de Coelho e Salles (2015): o jusnaturalismo e os direitos naturais que limitariam o poder do Estado. Os livros resumem Hobbes, Locke, Montesquieu e Rousseau, cujas obras não estão no acervo. A lição descreve essas ideias, sem avaliá-las.",
        blocks: [
          { type: "heading", text: "Contra o poder absoluto" },
          {
            type: "paragraph",
            text: "Segundo Coelho (2014), o liberalismo se estruturou, com base em filósofos ingleses e franceses dos séculos XVII e XVIII, “em oposição ao poder absoluto exercido pelas monarquias hereditárias da Europa, que invocavam o direito divino como fonte de sua legitimidade”. Pela ideia de direito divino, o poder do governante vinha da unção de Deus.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "definition",
            term: "Jusnaturalismo",
            text: "Corrente filosófica que, segundo Coelho (2014), predominou na Europa nos séculos XVII e XVIII e, ao contrário da tradição anterior e da posterior, buscou no indivíduo, e não no grupo, a origem do direito e da ordem política legítima. No glossário de Coelho e Salles (2015), com base em Bobbio, é a doutrina segundo a qual existe um Direito Natural, anterior e superior ao direito positivo, isto é, às normas fixadas pelo Estado.",
            sources: ["pnap-estado-governo-mercado", "pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Os dois livros destacam quatro pensadores com influência decisiva na formação do pensamento liberal: Thomas Hobbes (1588–1679), John Locke (1632–1704), Montesquieu (1689–1755) e Jean-Jacques Rousseau (1712–1778). O pensamento de cada um é bastante singular e, em muitos pontos, oposto ao dos outros; juntos, eles formam o alicerce do liberalismo. Coelho (2014) faz uma ressalva: “Com exceção de Locke, o pensamento dos outros três não pode ser considerado propriamente liberal.”",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Premissas em comum" },
          {
            type: "paragraph",
            text: "Para Coelho e Salles (2015), a teoria do Direito Natural partiu de premissas comuns aos quatro autores: a vida em sociedade não é o ambiente natural do homem, mas um artifício fundado em um contrato; antes dela havia um estado de natureza, regido pelo Direito Natural; só a razão permite conhecer os direitos naturais; e o Direito Natural é a única base legítima do Direito Civil. No estado de natureza, todos seriam iguais e portadores de direitos aos quais não poderiam renunciar: o direito à liberdade e o direito à propriedade. Para explicar a saída desse estado, os quatro deram a mesma resposta: “por segurança e para proteção dos bens e da vida de cada um”.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Quatro caminhos até o contrato" },
          {
            type: "comparison",
            title: "O estado de natureza e o contrato, na leitura dos livros didáticos",
            intro: "Os quadros seguem o mesmo roteiro: o estado de natureza, a origem do conflito e o contrato.",
            orderNote: "A ordem segue a apresentação de Coelho e Salles (2015); não indica preferência.",
            items: [
              {
                label: "Hobbes",
                heading: "Guerra de todos contra todos",
                text: "Estado de natureza: uma guerra generalizada de todos contra todos, em que o homem seria o lobo do próprio homem. Contrato: cada um transfere o direito de usar a própria força a um ser artificial e coletivo, o Leviatã, que não é outra coisa senão o Estado. Resultado: troca-se a liberdade natural pela liberdade civil e a independência pela segurança.",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Montesquieu",
                heading: "A guerra começa na sociedade",
                text: "Estado de natureza: não é um estado de guerra. Conflito: foi a vida em sociedade, e não a natureza humana, que tornou os homens desiguais e os pôs em guerra. Contrato: para Coelho (2014), Montesquieu e Rousseau veem no pacto social uma forma de restituir a paz.",
                sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
              },
              {
                label: "Rousseau",
                heading: "O bom selvagem",
                text: "Estado de natureza: o homem seria o bom selvagem, incapaz de fazer mal ao semelhante por estar imbuído de compaixão. Conflito: surge com as diferenças entre os homens, sobretudo com o advento e o desejo da propriedade. Contrato: segundo Coelho (2014), também uma forma de restituir a paz.",
                sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
              },
              {
                label: "Locke",
                heading: "Mais segurança, sem guerra",
                text: "Estado de natureza: uma vida boa, que não teria degenerado em guerra. Contrato: as pessoas se unem para viver com segurança, conforto e paz, gozando das propriedades que tiverem. Diferença: para Coelho (2014), Locke sequer considera um estado de guerra na origem do pacto.",
                sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
              },
            ],
          },
          { type: "heading", text: "Direitos que limitam o poder" },
          {
            type: "paragraph",
            text: "Apesar das divergências, os quatro concordam, segundo Coelho e Salles (2015), que os direitos naturais à liberdade e à propriedade têm de ser preservados sob a ordem civil; renunciar a eles, mesmo voluntariamente, seria sempre ilegítimo. Por isso, o liberalismo os trata como direitos inalienáveis, que deveriam ser mantidos como cláusulas pétreas, ou imutáveis, em qualquer contrato social. Afinal, os homens teriam aberto mão do uso da própria força justamente para que o Estado garantisse esses direitos. Daí a conclusão dos autores:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "Assim, a ação do Estado que se opuser a esses direitos básicos será sempre ilegítima, e a um poder ilegítimo nenhum indivíduo se encontra moralmente obrigado a se submeter.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 48",
          },
          {
            type: "paragraph",
            text: "Locke chegou a justificar o direito de rebelião contra o abuso do poder do Estado. Os autores ressalvam que essa origem do Estado não tem comprovação histórica, o que não incomodava os jusnaturalistas, cujo método era racional e dedutivo. Na Constituição de 1988, o art. 5º garante “aos brasileiros e aos estrangeiros residentes no País a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e à propriedade”, e o art. 60, § 4º, determina que não será objeto de deliberação a proposta de emenda tendente a abolir os direitos e garantias individuais. Os trechos listam direitos e limites; não classificam a Constituição numa corrente de pensamento.",
            sources: ["pnap-ciencia-politica", "cf88-art5", "cf88-art60"],
          },
          {
            type: "example",
            title: "Situação hipotética: a ilha sem governo de Porto Lindo",
            text: "Os moradores da ilha fictícia de Porto Lindo vivem sem governo e discutem se devem criar um. Com Hobbes, tal como os livros o descrevem, a pergunta seria se a falta de um poder comum leva à guerra de todos contra todos; com Locke, se um acordo daria mais segurança à vida e às propriedades que já existem; com Rousseau, se os conflitos nasceram das diferenças e do desejo de propriedade. O exemplo mostra como cada leitura organiza a pergunta; não indica qual delas está certa.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os livros resumem Hobbes, Locke, Montesquieu e Rousseau, cujas obras não estão no acervo, e não estudam cada pensador em detalhe. A lição não trata dos demais incisos do art. 5º nem das outras matérias do art. 60, § 4º.",
          },
        ],
        relatedConcepts: [
          {
            term: "Estado de natureza",
            explanation:
              "Segundo Coelho e Salles (2015), o estágio em que a humanidade ainda não vivia organizada em sociedade nem submetida ao Estado, no qual os indivíduos gozariam da mais plena liberdade.",
          },
          {
            term: "Contrato social",
            explanation:
              "Na leitura de Coelho e Salles (2015), o acordo que, para os jusnaturalistas, funda a vida em sociedade, entendida como um artifício e não como o ambiente natural do homem.",
          },
          {
            term: "Direito positivo",
            explanation:
              "No glossário de Coelho e Salles (2015), o sistema de normas fixadas pelo Estado, ao qual o jusnaturalismo opõe um Direito Natural anterior e superior.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho (2014), qual dos quatro pensadores que formaram a base do pensamento liberal pode ser considerado propriamente liberal?",
            options: [
              { id: "a", text: "Hobbes." },
              { id: "b", text: "Rousseau." },
              { id: "c", text: "Locke." },
            ],
            correctOptionId: "c",
            explanation:
              "O autor afirma que, com exceção de Locke, o pensamento dos outros três não pode ser considerado propriamente liberal, embora os quatro, em conjunto, formem o alicerce do liberalismo. Hobbes e Rousseau, das alternativas a e b, estão nessa base, mas o autor não os classifica como liberais.",
          },
          {
            id: "q2",
            prompt: "Segundo Coelho e Salles (2015), por que, para os quatro autores, a humanidade teria deixado o estado de natureza?",
            options: [
              { id: "a", text: "Por segurança e para proteção dos bens e da vida de cada um." },
              { id: "b", text: "Por ordem de reis que invocavam o direito divino." },
              { id: "c", text: "Porque, para todos eles, o estado de natureza era uma guerra de todos contra todos." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores dizem que, apesar de descreverem a passagem de formas distintas, os quatro deram a mesma resposta: segurança e proteção dos bens e da vida. A alternativa b descreve a base de legitimidade das monarquias absolutas, à qual o liberalismo se opôs. A alternativa c generaliza a visão de Hobbes: Montesquieu, Rousseau e Locke não identificavam o estado de natureza com a guerra.",
          },
          {
            id: "q3",
            prompt: "Na leitura dos livros didáticos, em que Montesquieu e Rousseau divergem de Hobbes?",
            options: [
              { id: "a", text: "Para eles, o Estado deveria ter poder ilimitado." },
              {
                id: "b",
                text: "Para eles, o estado de natureza não era um estado de guerra; o conflito surge com a vida em sociedade ou com as diferenças entre os homens.",
              },
              { id: "c", text: "Para eles, os direitos naturais podiam ser renunciados voluntariamente." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo Coelho e Salles (2015), Montesquieu atribui a desigualdade e a guerra à vida em sociedade, e Rousseau associa os conflitos às diferenças entre os homens, sobretudo à propriedade. A alternativa a não corresponde a nenhum dos dois nos livros, que apresentam o liberalismo em oposição ao poder absoluto. A alternativa c contraria o ponto em que os quatro concordam: renunciar aos direitos naturais seria sempre ilegítimo.",
          },
          {
            id: "q4",
            prompt: "Segundo Coelho e Salles (2015), como os jusnaturalistas avaliam uma ação do Estado contra a liberdade e a propriedade dos indivíduos?",
            options: [
              { id: "a", text: "Como legítima, se for aprovada pela maioria." },
              { id: "b", text: "Como legítima, se trouxer mais segurança." },
              { id: "c", text: "Como sempre ilegítima; e ninguém está moralmente obrigado a se submeter a um poder ilegítimo." },
            ],
            correctOptionId: "c",
            explanation:
              "Para os autores, os homens abriram mão da própria força justamente para que o Estado garantisse esses direitos; agir contra eles contraria a razão de existir do Estado. A alternativa a não aparece nos livros como critério: a relação do liberalismo com o governo da maioria é tema da lição Liberalismos: o encontro com a democracia. A alternativa b inverte a lógica: a segurança é o motivo do contrato, não uma autorização para violar os direitos que ele protege.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta a formação do liberalismo em oposição ao poder absoluto e ao direito divino, citada literalmente (p. 26); o predomínio do jusnaturalismo, o indivíduo como origem do direito e a ressalva, citada literalmente, de que só Locke é propriamente liberal (p. 29); o pacto como forma de restituir a paz para Montesquieu e Rousseau e a ausência de estado de guerra em Locke (p. 32); e a unção de Deus como fundamento do direito divino (p. 35).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta o jusnaturalismo, o glossário com base em Bobbio e os quatro pensadores com suas datas (p. 43); as premissas comuns e o estado de natureza (p. 44); os direitos naturais e a resposta comum, citada literalmente (p. 45); Hobbes, Montesquieu, Rousseau e Locke (p. 45–48); a preservação dos direitos naturais, as cláusulas pétreas e a conclusão citada literalmente (p. 48); o direito de rebelião, a falta de comprovação histórica e o método racional e dedutivo (p. 49).",
        },
        {
          key: "cf88-art5",
          supports: "Sustenta que o art. 5º, caput, garante a brasileiros e a estrangeiros residentes no País a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e à propriedade, citado literalmente.",
        },
        {
          key: "cf88-art60",
          supports: "Sustenta que, pelo art. 60, § 4º, IV, não será objeto de deliberação a proposta de emenda tendente a abolir os direitos e garantias individuais.",
        },
      ],
    },
    {
      slug: "estado-liberal-e-estado-minimo",
      number: 2,
      title: "Liberalismos: Estado liberal, Estado mínimo e mercado",
      objective:
        "Descrever, com base nos livros didáticos do acervo, a ideia de mercado autorregulável, as tarefas do Estado liberal do século XIX e como os autores situam o Brasil diante desse modelo.",
      minutes: 7,
      currentKeys: ["liberalismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata do Estado liberal do século XIX, também conhecido como Estado mínimo, segundo Coelho (2014). Com esse livro e o de Coelho e Salles (2015), ela mostra o papel atribuído ao mercado, as tarefas que cabiam ao Estado e como os autores descrevem o caso brasileiro. A lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "O mercado autorregulável" },
          {
            type: "paragraph",
            text: "Segundo Coelho (2014), a teoria econômica clássica introduziu o conceito de mercado, que o autor define como “um sistema de trocas do qual participam agentes e instituições interessados em vender ou comprar um bem ou prestar ou receber um serviço”. Na leitura que o livro faz de Adam Smith, os indivíduos, guiados por interesses egoístas, entrariam em concorrência, e dessa competição resultariam o equilíbrio econômico e o bem coletivo. Ao Estado caberia assegurar a concorrência, impedindo que os produtores formassem cartéis. Para o autor, “mercado autorregulável e concorrência são a pedra de toque do liberalismo econômico”.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "definition",
            term: "Estado mínimo",
            text: "Segundo Coelho (2014), outro nome do Estado liberal: a organização política que interviria apenas no estritamente necessário para garantir a liberdade e a igualdade dos cidadãos, deixando todas as demais dimensões da vida social à regulação do mercado. Na mesma passagem, o autor chama de liberal a ordem política em que todos os indivíduos são livres e independentes, não submetidos ao poder de nenhuma outra pessoa, mas todos igualmente submetidos à lei.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "O que cabia ao Estado liberal" },
          {
            type: "paragraph",
            text: "O Estado liberal, diz Coelho (2014), ganhou forma no século XIX, depois de lutas contra o poder ilimitado dos reis e contra o que os liberais julgavam ser intervenção excessiva do Estado, inclusive a proteção social aos pobres. Na Inglaterra, Bentham, Malthus, Ricardo e Spencer criticaram a Lei dos Pobres como contrária à independência dos indivíduos numa sociedade livre. Cabia ao Estado manter a lei e a ordem: defesa, diplomacia, tribunais, prisões e proteção da propriedade, da vida e do direito de ir e vir. Para isso, recolhia impostos, administrava as finanças públicas e emitia a moeda. Daí a observação do autor:",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "Como se pode perceber, o Estado mínimo dos liberais não era tão mínimo assim, embora fosse bem menor do que as demais formas de Estado que iriam lhe suceder.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 76",
          },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) descrevem as regras desses regimes liberais. A primeira é o império da lei: ninguém, “nem o rei, nem o primeiro-ministro, nem tampouco os mais ricos e poderosos”, está acima dela. A segunda, decorrência lógica da primeira, é a divisão de poderes entre Executivo, Legislativo e Judiciário, conforme a prescrição de Montesquieu. Os autores listam ainda direitos civis, como as liberdades de expressão, de reunião, de religião e de ir e vir e o direito à propriedade, e direitos políticos, como a representação com voto restrito, tema da próxima lição.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Mercado, trabalho e pobreza" },
          {
            type: "paragraph",
            text: "A ideia por trás desse Estado, segundo Coelho (2014), era a de que o mercado se regularia sozinho, o que dava ao campo econômico autonomia em relação ao político. O autor cita Karl Polanyi, para quem só sob o Estado liberal trabalho, terra e dinheiro se transformaram em mercadorias, embora não o sejam de fato: seriam mercadorias fictícias. Os exemplos do livro vêm da Inglaterra do século XIX: o trabalho infantil nas minas de carvão só foi proibido em 1842; a mendicância e o auxílio direto aos pobres eram proibidos, salvo nas workhouses, casas onde quem não se sustentava podia morar, comer e trabalhar em condições duras, para ser estimulado a procurar trabalho no mercado. Só em 1875 a contratação coletiva nas fábricas foi permitida: na ótica estritamente liberal, o Estado só deveria reconhecer indivíduos, e não grupos.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "E o Brasil?" },
          {
            type: "paragraph",
            text: "Coelho (2014) afirma que o Brasil não conheceu um Estado tipicamente liberal como os da Europa Ocidental e dos Estados Unidos. Dois fatores impedem, para o autor, classificar como liberais o Império e a Primeira República: a escravidão, “que é a negação da liberdade e igualdade civis que caracterizam o liberalismo”, e a falta de participação efetiva dos cidadãos, com resultados eleitorais manipulados pela oligarquia. Na regulação das relações econômicas e sociais, porém, o Estado brasileiro foi, segundo ele, equivalente aos Estados liberais. Coelho e Salles (2015) chamam a República Velha de simulacro de liberalismo e retomam, de outro autor, a expressão laissez faire repressivo: a resposta à crescente organização dos trabalhadores era a repressão, o que contrariava os princípios liberais. Laissez faire, explicam, é o princípio liberal da não intervenção do Estado nas atividades econômicas dos indivíduos.",
            sources: ["pnap-estado-governo-mercado", "pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Esse Estado sobreviveu, segundo Coelho (2014), à chegada da democracia, mas não à crise iniciada em 1929, depois da qual nem os liberais mais convictos acreditavam que o mercado fosse autorregulável; o tema volta na lição Liberalismos: Keynes e seus críticos. Em artigo da Revista de Informação Legislativa, do Senado, Moraes (2014) organiza a trajetória do Estado em três etapas: Estado Liberal, Estado Social e Estado Democrático de Direito.",
            sources: ["pnap-estado-governo-mercado", "ril-204-estado-liberal-estado-democratico"],
          },
          {
            type: "example",
            title: "Situação hipotética: os pedidos da feira de Vale do Sabiá",
            text: "Na cidade fictícia de Vale do Sabiá, feirantes fazem três pedidos à prefeitura: policiamento contra furtos, uma regra que impeça grandes atacadistas de combinar preços e um restaurante municipal com refeições baratas. Com a descrição de Coelho (2014), as perguntas seriam: a medida está entre as tarefas de ordem pública do Estado liberal? Serve para assegurar a concorrência, papel que o livro atribui ao Estado na leitura de Adam Smith? Ou, nesse modelo, ficaria a cargo do mercado? O exemplo mostra como o conceito organiza a discussão; não indica qual decisão é a certa.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os livros resumem Adam Smith, Bentham, Malthus, Ricardo, Spencer e Polanyi, cujas obras não estão no acervo, e os exemplos de leis vêm quase todos da Inglaterra. O acervo não traz dados sobre o tamanho ou os gastos dos Estados liberais do século XIX. Do artigo de Moraes (2014), o acervo traz só o sumário.",
          },
        ],
        relatedConcepts: [
          {
            term: "Império da lei",
            explanation: "Segundo Coelho e Salles (2015), o princípio pelo qual ninguém está acima da lei; a divisão de poderes seria sua decorrência lógica.",
          },
          {
            term: "Laissez faire",
            explanation: "Expressão que, segundo Coelho e Salles (2015), designa o princípio liberal da não intervenção do Estado nas atividades econômicas dos indivíduos.",
          },
          {
            term: "Mercadorias fictícias",
            explanation: "Termo de Karl Polanyi, citado por Coelho (2014), para trabalho, terra e dinheiro, que não seriam mercadorias de fato.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "No livro de Coelho (2014), o que a expressão Estado mínimo designa?",
            options: [
              { id: "a", text: "Um Estado que intervém no mercado por meio de políticas públicas para assegurar um padrão mínimo de bem-estar." },
              {
                id: "b",
                text: "A organização política que interviria apenas no estritamente necessário para garantir a liberdade e a igualdade dos cidadãos, deixando o restante à regulação do mercado.",
              },
              { id: "c", text: "A ausência de Estado: não haveria impostos, tribunais nem polícia." },
            ],
            correctOptionId: "b",
            explanation:
              "Coelho (2014) usa a expressão como outro nome do Estado liberal do século XIX. A alternativa a descreve o Estado de bem-estar social, que, segundo o mesmo autor, sucedeu o Estado liberal. A alternativa c confunde mínimo com inexistente: o autor lista entre as tarefas desse Estado os tribunais, a ordem pública e a cobrança de impostos.",
          },
          {
            id: "q2",
            prompt: "Por que Coelho (2014) afirma que o Estado mínimo dos liberais não era tão mínimo assim?",
            options: [
              { id: "a", text: "Porque ele controlava todo o processo produtivo." },
              { id: "b", text: "Porque ele mantinha políticas sociais universais de educação e saúde." },
              {
                id: "c",
                text: "Porque, além da lei e da ordem, da defesa, dos tribunais e das prisões, ele recolhia impostos, administrava as finanças públicas e emitia moeda.",
              },
            ],
            correctOptionId: "c",
            explanation:
              "A observação vem logo depois da lista de tarefas do Estado liberal, que inclui impostos, finanças públicas e moeda. A alternativa a descreve o Estado socialista, tema do módulo Socialismos. A alternativa b não combina com o modelo: segundo o autor, o Estado liberal chegava a proibir o auxílio direto aos pobres, salvo nas workhouses.",
          },
          {
            id: "q3",
            prompt: "Segundo Coelho e Salles (2015), o que significa o princípio do império da lei nos regimes liberais?",
            options: [
              { id: "a", text: "Que ninguém, nem o rei nem os mais ricos e poderosos, está acima da lei." },
              { id: "b", text: "Que a lei vale apenas para quem pode votar." },
              { id: "c", text: "Que o governante pode legislar sozinho quando julgar necessário." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores definem o império da lei como a submissão de todos à constituição e às leis. A alternativa b contraria essa submissão geral, que vale para todos e não só para os eleitores. A alternativa c contraria a divisão de poderes, que os autores apresentam como decorrência lógica do império da lei: quando o Executivo passa a legislar, o equilíbrio entre os Poderes acaba.",
          },
          {
            id: "q4",
            prompt: "Por que, segundo Coelho (2014), o Império e a Primeira República no Brasil não podem ser classificados como liberais?",
            options: [
              { id: "a", text: "Porque o Estado brasileiro controlava toda a economia." },
              { id: "b", text: "Pela escravidão, que nega a liberdade e a igualdade civis, e pela falta de participação efetiva dos cidadãos." },
              { id: "c", text: "Porque não havia nenhuma eleição no país." },
            ],
            correctOptionId: "b",
            explanation:
              "O autor aponta esses dois fatores. A alternativa a contraria o livro, segundo o qual, na regulação das relações econômicas e sociais, o Estado brasileiro foi equivalente aos Estados liberais. A alternativa c também contraria o texto: havia eleições, inclusive com sufrágio universal masculino na Primeira República, mas os resultados eram manipulados pela oligarquia.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: o conceito de mercado, com a definição citada literalmente, e a leitura de Adam Smith (p. 19–20); a pedra de toque do liberalismo econômico, citada literalmente (p. 21); a formação do Estado liberal, a crítica à Lei dos Pobres e o nome Estado mínimo (p. 73–74); as definições de liberal e de Estado mínimo e as tarefas do Estado (p. 75); os impostos, as finanças e a moeda, a observação citada literalmente, o mercado autorregulável, Polanyi e o trabalho infantil (p. 76); as workhouses e a contratação coletiva (p. 77); a crise de 1929 (p. 78); o caso brasileiro, com a citação sobre a escravidão (p. 79–80); o Estado de bem-estar social como sucessor do Estado liberal (p. 86).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta as características dos regimes liberais (p. 92), o império da lei, citado literalmente, e a divisão de poderes (p. 93); e a República Velha como simulacro de liberalismo, a expressão laissez faire repressivo e a definição de laissez faire (p. 149).",
        },
        {
          key: "ril-204-estado-liberal-estado-democratico",
          supports: "Sustenta, pelo sumário do artigo de Moraes (2014), a organização da trajetória do Estado em Estado Liberal, Estado Social e Estado Democrático de Direito, como interpretação do autor.",
        },
      ],
    },
    {
      slug: "democracia-keynes-e-neoliberalismo",
      number: 3,
      title: "Liberalismos: o encontro com a democracia",
      objective:
        "Explicar por que, segundo os livros didáticos do acervo, liberalismo e democracia foram vistos como inconciliáveis, como se formaram as democracias liberais e o que distingue as democracias não liberais.",
      minutes: 7,
      currentKeys: ["liberalismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição acompanha a relação entre liberalismo e democracia, de princípios tidos como inconciliáveis às democracias liberais e ao debate sobre sua crise. Ela se apoia em Coelho e Salles (2015), em Coelho (2014), na Constituição de 1988 e no resumo de um artigo da Revista de Informação Legislativa. A lição descreve as interpretações dos autores, sem avaliá-las.",
        blocks: [
          { type: "heading", text: "Princípios inconciliáveis" },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), “durante muito tempo, liberalismo e democracia foram vistos como princípios inconciliáveis”. Para o liberalismo, todo indivíduo tem direitos irrevogáveis que qualquer governo deve respeitar, seja de um só, de poucos ou de muitos. Já na concepção aristotélica de democracia, dominante da Antiguidade até o século XIX, a maioria governa em seu próprio interesse, em detrimento da minoria e sem reconhecer limite ao seu poder. Como o liberalismo exige que o poder do Estado seja sempre limitado pelos direitos naturais, os dois princípios pareciam excludentes. Coelho (2014) cita o liberal inglês John Stuart Mill:",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "A democracia não será jamais a melhor forma de governo [...] a não ser que possa ser organizada de maneira a não permitir, que nenhuma classe, nem mesmo a mais numerosa, possa reduzir todo o resto à insignificância política.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 36",
          },
          {
            type: "paragraph",
            text: "O temor da tirania da maioria, observa Coelho (2014), não era exclusivo dos liberais. Para evitar esse risco, eles recomendavam restringir a participação política às classes educadas e proprietárias e garantir às minorias o direito de expressão na assembleia de representantes. A primeira recomendação caiu com o advento da democracia; a segunda, segundo o autor, tornou-se uma das cláusulas pétreas das democracias liberais.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Voto restrito e direito das minorias" },
          {
            type: "paragraph",
            text: "Os mecanismos de restrição eram, segundo os dois livros, o voto censitário, que exigia renda mínima para votar e renda ainda maior para se candidatar, e o voto plural, que dava mais peso ao voto dos eleitores mais educados. Como só uma pequena parcela de homens educados ou proprietários participava das eleições, Coelho e Salles (2015) concluem que os regimes liberais “têm, necessariamente, de ser considerados autocracias”: a maioria dos governados não influía na escolha do governo. Ao mesmo tempo, a liberdade de as minorias se reunirem e se manifestarem era, para os autores, um direito central desses regimes: impede que uma maioria tiranize a minoria e permite que a minoria de hoje se torne maioria.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "A democratização" },
          {
            type: "paragraph",
            text: "Na virada do século XIX para o XX, depois de uma longa luta dos trabalhadores pelo direito ao voto, diversas sociedades liberais europeias tornaram-se democráticas ao adotar o sufrágio universal masculino, o que deu origem ao termo sociedades liberais democráticas. Segundo Coelho (2014), todo cidadão do sexo masculino passou a poder votar e ser votado independentemente da renda, com voto de mesmo peso. Contra a expectativa geral, diz o autor, a experiência do século XX mostrou que democracia e capitalismo podiam conviver. Coelho e Salles (2015) lembram que a teoria jusnaturalista tinha aberto esse caminho:",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "Ao romper com o Direito divino e introduzir as noções de representação e soberania popular como bases de qualquer regime político legítimo, a teoria jusnaturalista abriu caminho para o surgimento da democracia dois séculos mais tarde.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 51",
          },
          {
            type: "paragraph",
            text: "A teoria da democracia também mudou. Segundo Coelho e Salles (2015), no século XX ela ganhou contornos mais processuais e compatíveis com os princípios liberais: Joseph Schumpeter a definiu como livre competição entre elites pelo voto dos eleitores, com império da lei e liberdades de manifestação e de imprensa. Para Coelho (2014), a democracia dos modernos passou a ser vista como indissociável do liberalismo e a ser adjetivada de liberal. A Constituição de 1988 afirma que “todo o poder emana do povo” e que a soberania popular será exercida pelo sufrágio universal e pelo voto direto e secreto, “com valor igual para todos”.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado", "cf88-art1", "cf88-art14"],
          },
          {
            type: "definition",
            term: "Regime democrático liberal",
            text: "Na definição de Coelho e Salles (2015), aquele em que “o governo resulta da escolha da maioria por meio de eleições periódicas, livres e justas” e que conserva as características dos regimes liberais quanto à organização do Estado e aos direitos civis e políticos dos cidadãos.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Democracias não liberais e crise" },
          {
            type: "paragraph",
            text: "A ligação, porém, não é necessária, segundo Coelho e Salles (2015). Na terceira onda de democratização, iniciada nos anos 1970, muitos regimes novos não combinaram democracia com liberalismo. Os autores adotam o termo democracia não liberal, de Fareed Zakaria: esses regimes são democracias porque os governos saem do voto popular em eleições periódicas, livres e justas, mas lhes falta uma ou mais características dos regimes liberais, especialmente a separação entre os poderes. Para os autores, no início do século XXI, “democracia e liberalismo voltaram a ser termos claramente separáveis”.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Em artigo de 2023 na Revista de Informação Legislativa, do Senado, Simão, Rodovalho e Teodoro investigam a crise da democracia liberal no Brasil e no mundo. Segundo o resumo, eles entendem que “a recessão democrática decorre de questões estruturais, como os descontentamentos econômico e cultural”, e que o respeito às normas democráticas informais pode ser a chave para salvaguardar o regime democrático.",
            sources: ["ril-240-democracia-liberal-encruzilhada"],
          },
          {
            type: "example",
            title: "Situação hipotética: as eleições de Campo Sereno",
            text: "No país fictício de Campo Sereno, eleições periódicas, livres e justas escolhem o presidente. Eleito, ele passa a legislar por decreto, sem o Congresso, e propõe que os votos de eleitores com diploma valham o dobro. Com os conceitos de Coelho e Salles (2015), a escolha pelo voto popular faz do país uma democracia; legislar sem o Legislativo afeta a separação entre os poderes, característica dos regimes liberais; e o voto com peso desigual lembra o voto plural do século XIX. O exemplo mostra como os conceitos classificam cada medida; não diz qual é melhor nem prevê o que aconteceria.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os livros resumem Mill, Schumpeter e Zakaria, cujas obras não estão no acervo. Coelho e Salles (2015) citam exemplos de países dos anos 1990 que a lição não reproduz, e a lição não classifica países atuais. Do artigo de Simão, Rodovalho e Teodoro (2023), o acervo traz só o resumo.",
          },
        ],
        relatedConcepts: [
          {
            term: "Voto censitário",
            explanation: "Mecanismo que, segundo Coelho e Salles (2015), estabelecia patamares mínimos de renda para votar e renda ainda mais elevada para se candidatar.",
          },
          {
            term: "Tirania da maioria",
            explanation: "Temor, registrado por Coelho (2014), de que a maioria governasse sem respeitar os direitos da minoria; segundo o autor, não era exclusivo dos liberais.",
          },
          {
            term: "Democracia não liberal",
            explanation:
              "Termo de Zakaria adotado por Coelho e Salles (2015) para regimes com eleições periódicas, livres e justas, mas sem uma ou mais características dos regimes liberais.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho e Salles (2015), por que liberalismo e democracia pareciam inconciliáveis?",
            options: [
              { id: "a", text: "Porque o liberalismo defendia o direito divino dos reis." },
              {
                id: "b",
                text: "Porque o liberalismo limitava o poder do Estado pelos direitos naturais, enquanto a democracia dos antigos não reconhecia limites ao poder da maioria.",
              },
              { id: "c", text: "Porque os liberais defendiam o voto de todos os adultos, e os democratas não." },
            ],
            correctOptionId: "b",
            explanation:
              "Os autores explicam a incompatibilidade pelo choque entre direitos que limitam qualquer governo e a concepção aristotélica de democracia, em que a maioria não reconhece limites. A alternativa a inverte a história: o liberalismo se formou contra o direito divino. A alternativa c contraria os livros: os liberais restringiam o voto, com mecanismos como o voto censitário e o voto plural.",
          },
          {
            id: "q2",
            prompt: "O que era o voto plural, segundo os livros didáticos do acervo?",
            options: [
              { id: "a", text: "Um mecanismo que conferia peso maior ao voto dos eleitores mais educados." },
              { id: "b", text: "A possibilidade de votar em vários partidos na mesma eleição." },
              { id: "c", text: "O sufrágio universal masculino adotado na virada do século XIX para o XX." },
            ],
            correctOptionId: "a",
            explanation:
              "Coelho (2014) e Coelho e Salles (2015) descrevem o voto plural como um dos mecanismos com que os regimes liberais restringiam a participação das classes populares. A alternativa b não aparece nas fontes. A alternativa c descreve o oposto: com o sufrágio universal masculino, cada voto passou a ter o mesmo peso.",
          },
          {
            id: "q3",
            prompt: "Para Coelho e Salles (2015), o que distingue as democracias não liberais das democracias liberais?",
            options: [
              { id: "a", text: "A ausência de eleições." },
              { id: "b", text: "A adoção do voto obrigatório." },
              { id: "c", text: "A falta de uma ou mais características dos regimes liberais, especialmente a separação entre os poderes." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo os autores, as democracias não liberais são democracias justamente porque os governos saem de eleições periódicas, livres e justas; por isso, a alternativa a está errada. O que lhes falta são características dos regimes liberais, sobretudo a separação entre os poderes. O voto obrigatório, da alternativa b, não é usado pelos autores como critério de distinção.",
          },
          {
            id: "q4",
            prompt: "Segundo Coelho (2014), o que aconteceu com as duas recomendações liberais para evitar a tirania da maioria?",
            options: [
              {
                id: "a",
                text: "A restrição da participação política caiu com a democracia; a garantia de expressão das minorias tornou-se uma das cláusulas pétreas das democracias liberais.",
              },
              { id: "b", text: "As duas continuam em vigor nas democracias liberais." },
              { id: "c", text: "As duas foram abandonadas ainda no século XIX." },
            ],
            correctOptionId: "a",
            explanation:
              "O autor afirma que a primeira recomendação caiu por terra com o advento da democracia e que a segunda se tornou uma das cláusulas pétreas das democracias liberais. A alternativa b ignora a queda das restrições ao voto, e a alternativa c ignora a permanência do direito das minorias.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta, como interpretação dos autores: liberalismo e democracia como inconciliáveis, citado literalmente, a concepção aristotélica de democracia e a citação sobre a teoria jusnaturalista (p. 51); a incompatibilidade entre os princípios (p. 52); os regimes liberais com voto restrito (p. 92); o voto censitário, o voto plural, a classificação dos regimes liberais como autocracias, citada literalmente, e o direito das minorias (p. 97); a democratização pelo sufrágio universal masculino e as sociedades liberais democráticas (p. 98); a terceira onda e a nota sobre Zakaria (p. 101); a definição de regime democrático liberal, citada literalmente, e a definição de Schumpeter (p. 102); as democracias não liberais e a separação entre democracia e liberalismo, citada literalmente (p. 108–109).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: a citação de John Stuart Mill, o temor da tirania da maioria e as duas recomendações liberais (p. 36); a convivência entre democracia e capitalismo (p. 50); a democracia dos modernos como indissociável do liberalismo e adjetivada de liberal (p. 67); o voto censitário, o voto plural e o sufrágio universal masculino, com voto de mesmo peso (p. 78).",
        },
        {
          key: "cf88-art1",
          supports: "Sustenta, citado literalmente, que todo o poder emana do povo (art. 1º, parágrafo único).",
        },
        {
          key: "cf88-art14",
          supports: "Sustenta que a soberania popular é exercida pelo sufrágio universal e pelo voto direto e secreto, com valor igual para todos, citado literalmente (art. 14, caput).",
        },
        {
          key: "ril-240-democracia-liberal-encruzilhada",
          supports:
            "Sustenta, pelo resumo do artigo de Simão, Rodovalho e Teodoro (2023), a investigação das causas da crise da democracia liberal no Brasil e no mundo e a interpretação, citada literalmente, de que a recessão democrática decorre de questões estruturais, além do papel atribuído às normas democráticas informais.",
        },
      ],
    },
    {
      slug: "keynes-e-seus-criticos",
      number: 4,
      title: "Liberalismos: Keynes e seus críticos",
      objective:
        "Relacionar, segundo Coelho (2014), o fim da crença no mercado autorregulável à proposta de Keynes e às objeções de Hayek e Friedman dentro do próprio campo liberal.",
      minutes: 7,
      currentKeys: ["liberalismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata de uma divergência dentro do campo liberal no século XX: quanto o Estado deve intervir na economia. Ela se apoia no livro didático de Coelho (2014), que resume Keynes, Hayek, Friedman e Schumpeter. A lição descreve as posições, sem avaliá-las.",
        blocks: [
          { type: "heading", text: "O fim da crença no mercado autorregulável" },
          {
            type: "paragraph",
            text: "Segundo Coelho (2014), o Estado liberal sobreviveu à chegada da democracia, mas não à crise que eclodiu com a quebra da Bolsa de Nova Iorque, em 1929. Para o autor, a complexidade da economia tinha chegado a tal ponto que “mesmo os mais convictos liberais não eram mais capazes de acreditar que o mercado fosse autorregulável”. O autor descreve também uma revisão de ideias: os liberais do século XIX viam a pobreza como fruto da falta de desenvolvimento econômico, que o mercado livre traria naturalmente; como a pobreza persistiu, as insuficiências do mercado passaram a ser vistas como causa da pobreza, cabendo ao Estado supri-las. Para os liberais, resume o autor, era preciso explicar duas mudanças:",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "Para os liberais, duas importantes mudanças ocorridas nas sociedades capitalistas durante o século XX, que desafiavam a interpretação liberal dominante no século XIX, precisariam ser explicadas: a compatibilidade entre democracia e economia de mercado, e a convivência entre esta e a crescente intervenção do Estado no domínio das relações econômicas.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 61",
          },
          { type: "heading", text: "A proposta de Keynes" },
          {
            type: "paragraph",
            text: "A primeira mudança foi tema da lição anterior; esta lição trata da segunda. No pós-guerra, segundo Coelho (2014), predominou o pensamento do economista inglês John Maynard Keynes (1883–1946), para quem o capitalismo não funcionaria no seu ponto máximo de eficiência regulado apenas pelas leis do mercado: precisaria da intervenção deliberada do governo. O Estado não conseguiria impedir o movimento cíclico da economia, em que períodos de expansão são seguidos de períodos de recessão, mas poderia tornar menos profundas as fases de queda e aliviar seus efeitos sobre o emprego e o bem-estar.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "definition",
            term: "Agente anticíclico",
            text: "Na leitura de Keynes apresentada por Coelho (2014), o papel do Estado nos períodos de recessão: induzir os investimentos privados reduzindo as taxas básicas de juros e aumentar o gasto público com investimentos diretos em infraestrutura e obras públicas. Assim, o Estado estimularia as empresas a investir, o que criaria empregos e geraria demanda.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "Keynes defendia ainda, segundo o autor, instituições internacionais de coordenação monetária e macroeconômica entre os países, proposta adotada na conferência de Bretton Woods, em 1944, que deu origem ao Banco Mundial e ao Fundo Monetário Internacional (FMI). Como economista formado no pensamento liberal, Keynes concordava que, no longo prazo, o mercado ajustaria a economia; o problema das recessões, porém, era de curto prazo, pois, na frase que Coelho chama de célebre, “a longo prazo, todos estaremos mortos”.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Os críticos: Hayek e Friedman" },
          {
            type: "quote",
            text: "Embora predominante, a posição de Keynes nunca foi consensual no meio liberal, encontrando a oposição de alguns importantes economistas, como o austríaco Friedrich von Hayek (1899-1992) e o americano Milton Friedman (1912–2006), que se mantiveram fiéis aos princípios do liberalismo econômico clássico e firmes na convicção de que ao Estado basta ter uma política monetária austera para que os mecanismos de mercado façam os ajustes necessários à economia.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 62",
          },
          {
            type: "paragraph",
            text: "Nesta lição, chamamos de política monetária as decisões do poder público sobre a moeda e os juros; o livro não define a expressão. Coelho (2014) chama Friedman de maior opositor de Keynes e registra uma frase dele sobre a divergência no tempo: “num certo sentido [no curto prazo], todos [isto é, os economistas liberais] somos keynesianos agora; mas em outro [no longo prazo], ninguém mais é Keynesiano”.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "comparison",
            title: "Keynes e seus críticos, na leitura de Coelho (2014)",
            intro: "Os quadros seguem o mesmo roteiro: o diagnóstico, o papel do Estado e o horizonte de tempo.",
            orderNote: "A ordem segue a apresentação do livro; não indica preferência.",
            items: [
              {
                label: "Keynes",
                heading: "Intervenção deliberada nas recessões",
                text: "Diagnóstico: regulado só pelas leis do mercado, o capitalismo não atinge sua máxima eficiência. Papel do Estado: agir como agente anticíclico, com juros menores e investimento público. Tempo: as recessões são um problema de curto prazo, que não pode esperar o ajuste de longo prazo.",
                sources: ["pnap-estado-governo-mercado"],
              },
              {
                label: "Hayek e Friedman",
                heading: "Fidelidade ao liberalismo econômico clássico",
                text: "Diagnóstico: os mecanismos de mercado fazem os ajustes necessários à economia. Papel do Estado: basta ter uma política monetária austera. Tempo: na frase de Friedman citada pelo autor, no longo prazo ninguém mais é keynesiano.",
                sources: ["pnap-estado-governo-mercado"],
              },
            ],
          },
          { type: "heading", text: "O grande ponto da discórdia" },
          {
            type: "paragraph",
            text: "Coelho (2014) resume assim o saldo dessas mudanças:",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "no campo liberal, a anterior crença em um mercado autorregulado deu lugar ao reconhecimento da necessidade de intervenção do Estado na economia, embora a extensão dessa intervenção viesse a se tornar no grande ponto da discórdia.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 67",
          },
          {
            type: "paragraph",
            text: "Entre os pensadores de raízes liberais que atualizaram essa matriz, o livro inclui o austríaco Joseph Schumpeter (1883–1950), que cunhou a expressão destruição criadora para explicar a dinâmica do capitalismo: na citação reproduzida pelo autor, “a chave que liga o motor e o mantém funcionando é a inovação”. O Estado que se formou depois de 1929 foi chamado pelo sociólogo Claus Offe de Welfare state keynesiano; o Estado de bem-estar social é tema do módulo Social-democracia.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "example",
            title: "Situação hipotética: a recessão de Vale Alto",
            text: "No país fictício de Vale Alto, as vendas caem e o desemprego aumenta. Uma conselheira propõe baixar os juros básicos e construir estradas e escolas para estimular as empresas; outro conselheiro propõe manter uma política monetária austera e deixar que os mecanismos de mercado façam os ajustes. Com a leitura de Coelho (2014), é possível reconhecer na primeira proposta o Estado agente anticíclico atribuído a Keynes e, na segunda, a posição que o autor atribui a Hayek e Friedman. O exemplo mostra como os conceitos organizam o debate; não indica qual proposta é melhor nem prevê seus efeitos.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O livro de Coelho (2014) resume Keynes, Hayek, Friedman e Schumpeter, cujas obras não estão no acervo, e trata as objeções de Hayek e Friedman em poucas linhas, sem detalhar seus argumentos. A lição não traz dados sobre os resultados das políticas keynesianas. A definição de política monetária usada aqui é editorial.",
          },
        ],
        relatedConcepts: [
          {
            term: "Ciclo econômico",
            explanation:
              "Segundo Coelho (2014), o movimento da economia capitalista em que períodos de expansão são seguidos de períodos de recessão, até um novo equilíbrio entre oferta e demanda.",
          },
          {
            term: "Bretton Woods",
            explanation: "Conferência de 1944 que, segundo Coelho (2014), adotou a proposta de coordenação internacional associada a Keynes e deu origem ao Banco Mundial e ao FMI.",
          },
          {
            term: "Destruição criadora",
            explanation: "Expressão cunhada por Joseph Schumpeter, segundo Coelho (2014), para explicar a dinâmica do capitalismo, movida pela inovação.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Na leitura de Keynes apresentada por Coelho (2014), o que o Estado deveria fazer nos períodos de recessão?",
            options: [
              { id: "a", text: "Manter uma política monetária austera e esperar o ajuste do mercado." },
              { id: "b", text: "Assumir o controle de todo o processo produtivo." },
              { id: "c", text: "Reduzir as taxas básicas de juros e ampliar o investimento público em infraestrutura e obras." },
            ],
            correctOptionId: "c",
            explanation:
              "Para Keynes, segundo o autor, o Estado deveria agir como agente anticíclico, estimulando os investimentos. A alternativa a resume a posição que o livro atribui a Hayek e Friedman, críticos de Keynes. A alternativa b descreve o Estado socialista, tema do módulo Socialismos; Keynes, ao contrário, se formou no pensamento liberal e via o mercado como capaz de ajustar a economia no longo prazo.",
          },
          {
            id: "q2",
            prompt: "Segundo Coelho (2014), o que Hayek e Friedman defendiam?",
            options: [
              { id: "a", text: "Que ao Estado basta ter uma política monetária austera para que os mecanismos de mercado façam os ajustes necessários." },
              { id: "b", text: "Que o Estado deveria agir como agente anticíclico, com investimento público." },
              { id: "c", text: "Que os mercados funcionam sem nenhuma regra." },
            ],
            correctOptionId: "a",
            explanation:
              "O autor descreve os dois como fiéis aos princípios do liberalismo econômico clássico e firmes nessa convicção. A alternativa b é a proposta de Keynes, à qual eles se opunham. A alternativa c não é atribuída a eles no livro; Coelho (2014) afirma, aliás, que todos os mercados estão sempre sujeitos a alguma forma de regulação.",
          },
          {
            id: "q3",
            prompt: "Segundo Coelho (2014), o que a frase de Keynes “a longo prazo, todos estaremos mortos” indica?",
            options: [
              { id: "a", text: "Que o mercado nunca ajustaria a economia." },
              {
                id: "b",
                text: "Que, embora o mercado pudesse ajustar a economia no longo prazo, as recessões eram um problema de curto prazo que pedia a ação do Estado.",
              },
              { id: "c", text: "Que o Estado deveria deixar de intervir na economia." },
            ],
            correctOptionId: "b",
            explanation:
              "O autor explica que Keynes, como economista formado no pensamento liberal, concordava com o ajuste de longo prazo, mas via urgência no curto prazo. A alternativa a contraria essa concordância. A alternativa c inverte a conclusão: a frase justifica a intervenção do Estado nas recessões.",
          },
          {
            id: "q4",
            prompt: "Segundo Coelho (2014), o que se tornou o grande ponto da discórdia no campo liberal?",
            options: [
              { id: "a", text: "A existência da propriedade privada." },
              { id: "b", text: "A adoção do sufrágio universal masculino." },
              { id: "c", text: "A extensão da intervenção do Estado na economia." },
            ],
            correctOptionId: "c",
            explanation:
              "Para o autor, a crença no mercado autorregulado deu lugar ao reconhecimento da necessidade de intervenção, e a discórdia passou a ser sobre quanto intervir. A alternativa a não aparece no livro como objeto de disputa entre liberais. A alternativa b trata da democratização, outra mudança do período, que o autor não descreve como o ponto da discórdia econômica.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: a regulação presente em todos os mercados (p. 20); os desafios dos liberais no século XX, citados literalmente, e o pensamento de Keynes sobre eficiência, ciclos e o Estado como agente anticíclico (p. 61); Bretton Woods, a oposição de Hayek e Friedman, citada literalmente, as frases sobre o longo prazo e a de Friedman, citadas literalmente, e a destruição criadora de Schumpeter, citada literalmente (p. 61–63); o saldo citado literalmente e as raízes liberais de Schumpeter (p. 67); a crise de 1929 e a frase sobre os liberais convictos, citada literalmente (p. 78); o nome Welfare state keynesiano (p. 86); a revisão da relação entre pobreza e mercado (p. 87).",
        },
      ],
    },
    {
      slug: "neoliberalismo",
      number: 5,
      title: "Liberalismos: o neoliberalismo",
      objective:
        "Descrever, segundo Coelho (2014), o contexto, a agenda e as diferenças do neoliberalismo em relação ao liberalismo do século XIX, separando a descrição do uso polêmico do termo.",
      minutes: 7,
      currentKeys: ["liberalismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata do renascimento das ideias liberais a partir do fim dos anos 1970, que recebeu o nome de neoliberalismo. Ela se apoia no livro didático de Coelho (2014), que propõe analisar o tema de forma descritiva. A lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "O pêndulo e a crise dos anos 1970" },
          {
            type: "paragraph",
            text: "Coelho (2014) usa a imagem de um pêndulo para as relações entre Estado e mercado: quando os mecanismos de mercado se mostram insuficientes para estimular o investimento e o bem-estar, a sociedade se inclina para a intervenção do Estado; quando essa intervenção passa a ser vista como empecilho ao investimento privado, começa o movimento oposto. Nos anos 1970, os choques do petróleo de 1973 e de 1979 causaram inflação e desemprego e encerraram três décadas de expansão; os economistas chamaram o período de estagflação, que o livro define como estagnação econômica acompanhada de inflação, e essa crise também é tema do módulo Social-democracia. Nas palavras do autor, “o liberalismo, tal como uma fênix, renasceu das suas próprias cinzas”.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Nome, protagonistas e agenda" },
          {
            type: "definition",
            term: "Neoliberalismo",
            text: "Segundo Coelho (2014), o nome que se convencionou dar ao renascimento das ideias liberais na virada dos anos 1970 para os 1980, quando o modelo de forte intervenção do Estado parecia esgotado. Foi protagonizado pelos governos de Margaret Thatcher, no Reino Unido (1979–1990), e de Ronald Reagan, nos Estados Unidos (1981–1989).",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "A agenda neoliberal, diz o autor, foi aplicada depois em vários países, inclusive sob governos socialistas, como o de Felipe González, na Espanha (1982–1996), e se apoiava em um tripé: desregulamentação, privatizações e abertura dos mercados. Seus defensores argumentavam que o excesso de regras estatais inibia os investimentos privados; que as leis trabalhistas do Estado de bem-estar social inibiam as contratações; que as empresas estatais eram ineficientes e deficitárias, e sua venda liberaria recursos para educação, saúde e assistência social; e que a concorrência internacional modernizaria a economia.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "Ao examinar essa agenda, percebemos que não se trata de um mero retorno aos “velhos e bons” princípios liberais, havendo algo de realmente novo – que justificaria o prefixo “neo” – diferenciando-a da agenda liberal que resultaria na formação do Estado liberal no século XIX.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 100",
          },
          {
            type: "comparison",
            title: "Liberais do século XIX e neoliberais, na leitura de Coelho (2014)",
            intro: "Os quadros seguem o mesmo roteiro: o Estado, os mercados e a assistência.",
            orderNote: "A ordem segue a cronologia descrita pelo autor; não indica preferência.",
            items: [
              {
                label: "Século XIX",
                heading: "Retração do Estado",
                text: "Estado: deixar de intervir nas relações econômicas entre os agentes privados. Mercados: funcionariam como mecanismo autorregulador. Assistência: a assistência pública aos mais pobres era vista como contrária à autodependência de cidadãos iguais, com exceção das workhouses inglesas.",
                sources: ["pnap-estado-governo-mercado"],
              },
              {
                label: "Neoliberais",
                heading: "Crítica ao excesso de regulação",
                text: "Estado: as críticas não se dirigem à intervenção em geral, mas à intervenção em certas esferas, como os mercados de trabalho, de capitais e de bens e serviços. Mercados: não seriam autorreguláveis e precisariam de regulação; o problema seria o excesso dela. Assistência: as políticas sociais manteriam seu lugar como direitos de cidadania, umas temporárias e focadas nos mais pobres, como a transferência de renda e o seguro-desemprego, outras universais, como educação e saúde pública.",
                sources: ["pnap-estado-governo-mercado"],
              },
            ],
          },
          { type: "heading", text: "Efeitos descritos pelo autor" },
          {
            type: "paragraph",
            text: "Segundo Coelho (2014), as reformas de inspiração neoliberal foram aplicadas a partir dos anos 1980 em praticamente todo o mundo capitalista onde havia alguma forma de Estado de bem-estar social, com profundidade e sucesso variáveis. Em todos os lugares, porém, o autor identifica um mesmo fenômeno: o aumento das disparidades de renda entre ricos e pobres. Outro resultado, imprevisto, foi a globalização, que ele atribui à combinação das reformas com as mudanças tecnológicas da informática e das comunicações. No Brasil, as privatizações dos anos 1990, em setores como telecomunicações, siderurgia, petroquímica e energia elétrica, levaram o Estado a passar de produtor de insumos e fornecedor de infraestrutura a regulador dos novos mercados, por meio de agências reguladoras, conforme o modelo inglês.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "Para o autor, o Estado neoliberal é o mais difícil de analisar, por falta de distância no tempo. A crise financeira de 2008 seria um possível sinal de nova virada do pêndulo rumo ao Estado, mas ele ressalva que essa não passa de uma hipótese e que a experiência histórica não autoriza imaginar um retorno às formas anteriores de Estado.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Um termo em disputa" },
          {
            type: "paragraph",
            text: "Coelho (2014) registra que, nos anos 1990, as palavras neoliberalismo e globalização foram repetidas em jornais e discursos políticos “sem que, no entanto, se lhes conferisse um conteúdo preciso”, e que neoliberalismo e neoliberal foram usados “sempre que a intenção fosse atacar e destratar o interlocutor”. Uns pregavam reformas em nome da adaptação ao mundo globalizado; outros defendiam o Estado e os direitos dos menos favorecidos. O autor propõe examinar o tema sine ira et studio, “sem ódio e sem preconceito”, despindo as palavras de suas conotações valorativas para fazer uma análise descritiva. O curso Doutrina Política: Liberalismo, do Instituto Legislativo Brasileiro (ILB), do Senado, dedica ao tema a unidade O Argumento Neoliberal.",
            sources: ["pnap-estado-governo-mercado", "ilb-doutrina-liberalismo"],
          },
          {
            type: "example",
            title: "Situação hipotética: a companhia telefônica de Porto Lindo",
            text: "No país fictício de Porto Lindo, a companhia estatal de telefonia é a única do setor, e o governo propõe vendê-la e criar uma agência para regular o novo mercado. Um grupo argumenta que a empresa é ineficiente e deficitária e que a venda liberaria recursos para educação e saúde; outro se coloca na defesa do Estado e dos direitos dos menos favorecidos. Com a descrição de Coelho (2014), é possível reconhecer no primeiro grupo os argumentos que o autor atribui aos defensores das privatizações. Chamar um dos lados de neoliberal, porém, não resolve a discussão: segundo o mesmo autor, o termo foi muitas vezes usado para atacar o interlocutor. O exemplo não indica qual decisão é melhor nem prevê seus efeitos.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A lição se apoia em um único livro didático, que descreve a agenda neoliberal de forma geral, sem detalhar as medidas de cada governo citado. O acervo não reúne textos de defensores ou de críticos do neoliberalismo nem dados sobre os resultados das reformas. Do curso do ILB, o acervo traz só a ementa.",
          },
        ],
        relatedConcepts: [
          {
            term: "Estagflação",
            explanation: "Segundo Coelho (2014), estagnação econômica acompanhada de inflação; nome que os economistas deram ao período aberto pelos choques do petróleo dos anos 1970.",
          },
          {
            term: "Globalização",
            explanation: "Para Coelho (2014), resultado da combinação entre as reformas neoliberais em escala mundial e as mudanças tecnológicas da informática e das comunicações.",
          },
          {
            term: "Agência reguladora",
            explanation: "No caso brasileiro descrito por Coelho (2014), órgão criado para regular cada mercado aberto pelas privatizações dos anos 1990, conforme o modelo inglês.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho (2014), em que tripé se apoiava a agenda neoliberal?",
            options: [
              { id: "a", text: "Estatização de empresas, planejamento central e proteção do mercado interno." },
              { id: "b", text: "Desregulamentação, privatizações e abertura dos mercados." },
              { id: "c", text: "Voto censitário, voto plural e direito das minorias." },
            ],
            correctOptionId: "b",
            explanation:
              "O autor descreve a agenda com esse tripé. A alternativa a reúne medidas de expansão do Estado, como estatizações e planejamento, que o livro associa a outras formas de Estado e que a agenda neoliberal criticava. A alternativa c lista mecanismos dos regimes liberais do século XIX, vistos na lição Liberalismos: o encontro com a democracia.",
          },
          {
            id: "q2",
            prompt: "O que diferencia, para Coelho (2014), a agenda neoliberal da agenda liberal do século XIX?",
            options: [
              { id: "a", text: "Os neoliberais recusavam toda assistência pública aos mais pobres." },
              { id: "b", text: "Nada: o neoliberalismo é um retorno puro aos princípios do século XIX." },
              {
                id: "c",
                text: "Os neoliberais admitiam que os mercados precisam de regulação, criticavam o seu excesso e mantinham as políticas sociais como direitos de cidadania.",
              },
            ],
            correctOptionId: "c",
            explanation:
              "Para o autor, as críticas neoliberais se dirigiam ao excesso de intervenção em certas esferas, e não à intervenção em geral. A recusa da assistência pública, da alternativa a, é atribuída por ele aos liberais do século XIX. A alternativa b contraria o trecho citado na lição, segundo o qual há algo de realmente novo que justificaria o prefixo neo.",
          },
          {
            id: "q3",
            prompt: "Que proposta Coelho (2014) faz diante do uso polêmico do termo neoliberalismo?",
            options: [
              { id: "a", text: "Despir as palavras de suas conotações valorativas e fazer uma análise descritiva." },
              { id: "b", text: "Abandonar o termo e usar apenas a palavra globalização." },
              { id: "c", text: "Usar o termo para identificar os adversários no debate." },
            ],
            correctOptionId: "a",
            explanation:
              "O autor propõe examinar o tema sem ódio e sem preconceito, de forma descritiva. A alternativa b não resolve o problema que ele aponta: globalização também foi repetida sem conteúdo preciso. A alternativa c descreve justamente o uso polêmico que o autor registra, o de atacar e destratar o interlocutor.",
          },
          {
            id: "q4",
            prompt: "Segundo Coelho (2014), que fenômeno se produziu em todos os lugares onde as reformas de inspiração neoliberal foram aplicadas?",
            options: [
              { id: "a", text: "O fim das políticas sociais universais." },
              { id: "b", text: "O aumento das disparidades de renda entre ricos e pobres." },
              { id: "c", text: "O retorno ao Estado de bem-estar social." },
            ],
            correctOptionId: "b",
            explanation:
              "O autor afirma que, apesar das variações entre países, em todos os lugares as disparidades de renda aumentaram. A alternativa a contraria a descrição da agenda, em que políticas universais, como educação e saúde, manteriam seu lugar. A alternativa c contraria o autor, para quem a experiência histórica não autoriza imaginar um retorno às formas anteriores de Estado.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: o movimento pendular (p. 22–23); o fim do período de expansão (p. 96); os choques do petróleo, a estagflação e o renascimento do liberalismo, citado literalmente (p. 97); o nome neoliberalismo, Thatcher e Reagan, o uso polêmico dos termos, a defesa dos menos favorecidos e a proposta de análise descritiva, com trechos citados literalmente (p. 98–99); o tripé e os argumentos da agenda (p. 99–100); a diferença em relação ao liberalismo do século XIX, citada literalmente, e as workhouses (p. 100); a regulação dos mercados, as políticas sociais, as disparidades de renda e a globalização (p. 100–101); as privatizações no Brasil e as agências reguladoras (p. 103); a dificuldade da análise e a hipótese sobre 2008 (p. 104); e, na explicação do quiz, o planejamento central e as estatizações associados a outras formas de Estado (p. 82, 89).",
        },
        {
          key: "ilb-doutrina-liberalismo",
          supports: "Sustenta, pela ementa pública, que a segunda unidade do curso Doutrina Política: Liberalismo, do Instituto Legislativo Brasileiro (Senado), se chama O Argumento Neoliberal.",
        },
      ],
    },
    {
      slug: "liberdade-e-igualdade",
      number: 6,
      title: "Liberalismos: liberdade e igualdade",
      objective:
        "Comparar, segundo Silva Júnior (2014), as respostas de Rawls e Dworkin à tensão entre liberdade e igualdade e situar Nozick nesse debate.",
      minutes: 7,
      currentKeys: ["liberalismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata de um debate da teoria liberal contemporânea: como conciliar liberdade e igualdade. Ela se apoia no livro de Silva Júnior (2014), que resume John Rawls, Ronald Dworkin e Robert Nozick, e em um artigo da Revista de Informação Legislativa. A lição descreve as posições, sem indicar qual deve prevalecer.",
        blocks: [
          { type: "heading", text: "Uma tensão moderna" },
          {
            type: "paragraph",
            text: "Segundo Silva Júnior (2014), para os modernos a liberdade corresponde, no sentido mais geral, a não ser impedido de fazer o que se deseja, definição que o autor atribui a Benjamin Constant. Nesses termos, a liberdade plena só se realizaria com a anulação do poder coercitivo da sociedade; sem esse poder, porém, seria impossível construir uma base igualitária. Por isso os dois valores podem entrar em rota de colisão: “propiciar a liberdade plena não é garantir que todos sejam igualmente livres”.",
            sources: ["ufal-ciencia-politica-3"],
          },
          {
            type: "definition",
            term: "Revisionistas liberais",
            text: "Nome que Silva Júnior (2014) dá a Rawls, Dworkin e Nozick, autores no centro da polêmica sobre o difícil equilíbrio entre igualdade e liberdade. A questão principal, segundo o livro, é como manter o incentivo à cooperação numa ordem social que permite diferenças abissais entre os mais privilegiados e os menos favorecidos, o que leva à necessidade de um sistema de justiça distributiva que corrija essas desigualdades.",
            sources: ["ufal-ciencia-politica-3"],
          },
          { type: "heading", text: "Rawls: quando a desigualdade é tolerável" },
          {
            type: "paragraph",
            text: "Rawls, na leitura de Silva Júnior (2014), propõe um contrato social baseado numa teoria geral da justiça: a cooperação gera resultados melhores que os esforços individuais, mas há conflito sobre a divisão dos benefícios. Para Rawls, “as instituições são justas quando não se fazem distinções arbitrárias entre as pessoas, na atribuição de direitos e deveres básicos”. A desigualdade poderia ser tolerada sob duas condições: estar ligada a posições e cargos abertos a todos em igualdade de oportunidades, o princípio da igualdade de oportunidades, e ser estabelecida para o máximo benefício dos menos favorecidos, o princípio da diferença. Rawls considera ainda que é preciso corrigir, ao menos em parte, a desigualdade de talentos e habilidades e neutralizar o impacto das heranças; como não parece razoável impedir os pais de favorecer os filhos, a recomendação é taxar generosamente as heranças.",
            sources: ["ufal-ciencia-politica-3"],
          },
          { type: "heading", text: "Dworkin: igualdade de recursos e escolhas" },
          {
            type: "paragraph",
            text: "Para Dworkin, segundo o livro, o ponto mais controverso entre os revisionistas é a concepção de igualdade. Há quem acredite que os cidadãos se tornam mais iguais quando o governo trata todos do mesmo modo, o princípio da neutralidade, e quem defenda que a igualdade depende da intervenção direta do governo, o princípio da intervenção. O problema da primeira posição seria criar uma sociedade de descompromissados, em que as pessoas não se veem como parte de uma comunidade; o desafio da segunda, encontrar um princípio que modere a intervenção. Dworkin sugere como limite a moralidade privada: nenhum governo pode impor sacrifícios ou restrições para levar alguém a abandonar o modo de vida que escolheu livremente. A intervenção deve concentrar-se na dimensão econômica, e o governo não deve admitir que “nenhum cidadão tenha menos que uma parcela igual dos recursos da comunidade” para que outros tenham mais. Não se trata de eliminar as desigualdades: cada um receberia conforme suas escolhas, e quem trabalhasse mais receberia mais.",
            sources: ["ufal-ciencia-politica-3"],
          },
          { type: "heading", text: "Nozick e o impasse" },
          {
            type: "paragraph",
            text: "O terceiro revisionista, Nozick, acredita, segundo Silva Júnior (2014), que a sociedade ideal maximiza a liberdade de seus membros. Em artigo da Revista de Informação Legislativa, Rocha e Galuppo (2016) apresentam Nozick como um dos principais autores do libertarianismo, “que pode ser considerado uma das vertentes do liberalismo político contemporâneo”. A posição dele é desenvolvida no módulo Libertarianismos.",
            sources: ["ufal-ciencia-politica-3", "ril-210-paternalismo-libertario-texto"],
          },
          {
            type: "comparison",
            title: "Três respostas na leitura de Silva Júnior (2014)",
            intro: "Os quadros seguem o mesmo roteiro: o que cada autor põe em primeiro plano e o que isso implica para a distribuição.",
            orderNote: "A ordem segue a apresentação do livro; não indica preferência.",
            items: [
              {
                label: "Rawls",
                heading: "Desigualdade só sob condições",
                text: "Em primeiro plano: uma concepção pública de justiça que sustente a cooperação. Distribuição: desigualdades toleradas se ligadas a posições abertas a todos e se beneficiarem ao máximo os menos favorecidos; heranças taxadas generosamente.",
                sources: ["ufal-ciencia-politica-3"],
              },
              {
                label: "Dworkin",
                heading: "Recursos iguais, escolhas diferentes",
                text: "Em primeiro plano: a concepção de igualdade. Distribuição: ninguém abaixo de uma parcela igual dos recursos da comunidade; cada um recebe conforme as escolhas que faz.",
                sources: ["ufal-ciencia-politica-3"],
              },
              {
                label: "Nozick",
                heading: "Liberdade maximizada",
                text: "Em primeiro plano: a liberdade dos membros da sociedade. Distribuição: segue o valor que as pessoas atribuem às ações e aos serviços de cada um. Observação: Silva Júnior não usa o rótulo libertarianismo; o tema é desenvolvido no módulo Libertarianismos.",
                sources: ["ufal-ciencia-politica-3"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "Para Silva Júnior, os revisionistas deixam claro o impasse moderno entre igualdade e liberdade, e não há consenso sobre qual dos dois deve ser maximizado. De um lado, “a tentativa de minimizar as desigualdades não pode prescindir da supressão de parte da liberdade”; de outro, “dificilmente consegue-se privilegiar a liberdade sem aumentar a tolerância com a desigualdade”. É a leitura do autor sobre o debate, não uma conclusão sobre qual valor deve prevalecer.",
            sources: ["ufal-ciencia-politica-3"],
          },
          {
            type: "example",
            title: "Situação hipotética: o fundo de bolsas de Serra Clara",
            text: "A cidade fictícia de Serra Clara decide como distribuir bolsas de estudo de um fundo municipal. Com a leitura de Rawls feita por Silva Júnior (2014), as perguntas seriam se as vagas ficam abertas a todos em igualdade de oportunidades e se a regra beneficia ao máximo os menos favorecidos; com a de Dworkin, se alguém fica abaixo de uma parcela igual dos recursos e se as diferenças refletem escolhas; com a de Nozick, se a distribuição segue o valor atribuído às ações e aos serviços de cada um. O exemplo mostra como cada autor formula a pergunta; não indica qual regra é a certa.",
            sources: ["ufal-ciencia-politica-3"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Silva Júnior (2014) resume Rawls, Dworkin e Nozick em poucas páginas, e as obras deles não estão no acervo. A lição não trata das críticas de outras correntes a esses autores, que o acervo não reúne, nem da unidade seguinte do mesmo livro, sobre os chamados neo-republicanos, que discutem a preferência dos modernos por um tipo específico de liberdade.",
          },
        ],
        relatedConcepts: [
          {
            term: "Princípio da diferença",
            explanation: "Na leitura de Rawls apresentada por Silva Júnior (2014), a condição de que as desigualdades sejam estabelecidas para o máximo benefício dos menos favorecidos.",
          },
          {
            term: "Princípio da igualdade de oportunidades",
            explanation: "Segundo Silva Júnior (2014), a condição rawlsiana de que as desigualdades estejam ligadas a posições e cargos abertos a todos em igualdade de oportunidades.",
          },
          {
            term: "Moralidade privada",
            explanation:
              "Limite que, segundo Silva Júnior (2014), Dworkin propõe à intervenção do governo: não impor sacrifícios para levar alguém a abandonar o modo de vida que escolheu livremente.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Na leitura de Rawls apresentada por Silva Júnior (2014), sob que condições a desigualdade pode ser tolerada?",
            options: [
              { id: "a", text: "Quando resulta do valor que as pessoas atribuem às ações e aos serviços de cada um." },
              { id: "b", text: "Quando está ligada a posições abertas a todos em igualdade de oportunidades e beneficia ao máximo os menos favorecidos." },
              { id: "c", text: "Em nenhum caso: toda desigualdade deve ser eliminada." },
            ],
            correctOptionId: "b",
            explanation:
              "O livro apresenta essas duas condições, o princípio da igualdade de oportunidades e o princípio da diferença. A alternativa a é a posição atribuída a Nozick. A alternativa c não corresponde a nenhum dos autores: Rawls tolera desigualdades sob condições, e Dworkin, segundo o livro, não pretende eliminá-las.",
          },
          {
            id: "q2",
            prompt: "Que limite Dworkin propõe à intervenção do governo, segundo Silva Júnior (2014)?",
            options: [
              { id: "a", text: "A moralidade privada: o governo não pode impor sacrifícios para levar alguém a abandonar o modo de vida que escolheu livremente." },
              { id: "b", text: "O governo não deve intervir na dimensão econômica." },
              { id: "c", text: "O governo deve tratar todos do mesmo modo e não intervir, como no princípio da neutralidade." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo o livro, Dworkin aceita a intervenção, mas a modera pela moralidade privada. A alternativa b inverte a proposta: a intervenção deve concentrar-se justamente na dimensão econômica. A alternativa c descreve a posição que Dworkin critica, por levar a uma sociedade de descompromissados.",
          },
          {
            id: "q3",
            prompt: "Que impasse Silva Júnior (2014) identifica no debate entre os revisionistas liberais?",
            options: [
              { id: "a", text: "Liberdade e igualdade nunca entram em conflito." },
              { id: "b", text: "Todos os autores concordam que a liberdade deve ser maximizada." },
              { id: "c", text: "Reduzir desigualdades exige suprimir parte da liberdade, e privilegiar a liberdade aumenta a tolerância com a desigualdade." },
            ],
            correctOptionId: "c",
            explanation:
              "Para o autor, não há consenso sobre qual dos dois valores deve ser maximizado, e cada escolha tem um custo para o outro. A alternativa a contraria a tensão descrita desde o início da unidade. A alternativa b contraria a divergência entre os três autores, já que Rawls e Dworkin admitem corrigir desigualdades.",
          },
          {
            id: "q4",
            prompt: "Como Rocha e Galuppo (2016) situam o libertarianismo, corrente de que Nozick é apresentado como um dos principais autores?",
            options: [
              { id: "a", text: "Como uma das vertentes do liberalismo político contemporâneo." },
              { id: "b", text: "Como uma vertente do marxismo." },
              { id: "c", text: "Como uma recusa de qualquer forma de Estado." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores afirmam que o libertarianismo pode ser considerado uma das vertentes do liberalismo político contemporâneo; por isso Nozick aparece, em Silva Júnior (2014), entre os revisionistas liberais. A alternativa b não tem apoio no artigo. A alternativa c também não: segundo os mesmos autores, Nozick considera justificado um Estado mínimo, tema do módulo Libertarianismos.",
          },
        ],
      },
      sources: [
        {
          key: "ufal-ciencia-politica-3",
          supports:
            "Sustenta, como interpretação do autor: a liberdade dos modernos segundo Constant e a tensão com a igualdade, citada literalmente, os revisionistas liberais e a necessidade de justiça distributiva, e o contrato social e os parâmetros de justiça de Rawls, citados literalmente (p. 15); as condições para tolerar a desigualdade, a correção de talentos e heranças, a posição de Nozick e a concepção de igualdade de Dworkin (p. 16); o limite da moralidade privada, a parcela igual de recursos, citada literalmente, as escolhas individuais e o impasse, citado literalmente (p. 17); e o ponto de partida dos neo-republicanos (p. 21).",
        },
        {
          key: "ril-210-paternalismo-libertario-texto",
          supports:
            "Sustenta, como interpretação de Rocha e Galuppo (2016), que Nozick é um dos principais autores do libertarianismo, que pode ser considerado uma das vertentes do liberalismo político contemporâneo, citado literalmente (p. 137), e que Nozick considera justificado um Estado mínimo (p. 139).",
        },
      ],
    },
  ],
};
