import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloOrganizacao: SeedModule = {
  slug: "como-o-brasil-se-organiza",
  number: 2,
  title: "Como o Brasil se organiza",
  summary:
    "A separação dos Poderes e o controle mútuo entre eles; o Legislativo, o Executivo e o Judiciário da União; e a federação — União, estados, Distrito Federal e municípios —, com suas competências e a descentralização depois de 1988.",
  area: "INSTITUICOES",
  stage: "FOUNDATIONS",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "os-tres-poderes",
      number: 1,
      title: "Separação dos Poderes e controle mútuo",
      objective: "Explicar a separação dos Poderes descrita pelos livros didáticos e identificar, na Constituição, mecanismos pelos quais um Poder limita o outro.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição apresenta a separação das funções do Estado entre Poderes, a forma como a Constituição de 1988 a adota e alguns controles recíprocos entre eles. As fontes são Coelho (2014), Coelho e Salles (2015), Silva Júnior (2014), a Constituição e registros oficiais de uma lei de 2025. O texto descreve o desenho institucional; não avalia o desempenho de nenhum Poder.",
        blocks: [
          { type: "heading", text: "Três funções do Estado" },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), Montesquieu distinguiu três funções do Estado. A legislativa institui as normas que regem as relações dos cidadãos entre si e com o Estado; a executiva usa instrumentos administrativos e coercitivos para assegurar o cumprimento dessas normas; a judiciária julga “a adequação ou inadequação dos casos e atos particulares às normas gerais”. Ao propor que cada função coubesse a um corpo diferente, Montesquieu se opunha ao poder absoluto dos monarcas: concentrar incumbências em um único indivíduo, como o rei, ou em um único organismo, como a assembleia, tenderia ao abuso de poder.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "Ao propor a divisão funcional do poder, Montesquieu não pretendia dividir o poder do Estado – o que seria contraditório com o caráter monopolista do poder estatal –, mas apenas separar funções diferentes em corpos distintos dentro do mesmo Estado.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 26",
          },
          {
            type: "paragraph",
            text: "Para Coelho (2014), essa teoria, pensada para evitar que o Estado se tornasse tirânico, deu origem à separação entre Executivo, Legislativo e Judiciário “tal como os conhecemos hoje”. Coelho e Salles (2015) consideram imprecisa, porém, a expressão separação dos Poderes: o poder do Estado é uno e indivisível, e o que se divide são as funções.",
            sources: ["pnap-estado-governo-mercado", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "Os Poderes na Constituição de 1988" },
          {
            type: "quote",
            text: "Art. 2º São Poderes da União, independentes e harmônicos entre si, o Legislativo, o Executivo e o Judiciário.",
            sourceKey: "cf88-art2",
            locator: "art. 2º",
          },
          {
            type: "paragraph",
            text: "No Brasil, segundo Coelho e Salles (2015), a Constituição define e delimita as competências de cada Poder, e o art. 60, § 4º, III, impede que seja votada proposta de emenda tendente a abolir a separação dos Poderes. Para os mesmos autores, no período democrático aberto depois do regime militar, o Legislativo e o Judiciário foram fortalecidos “para contrabalançar o Poder Executivo, que havia sido hipertrofiado historicamente”.",
            sources: ["pnap-ciencia-politica", "cf88-art60"],
          },
          {
            type: "definition",
            term: "Poderes e funções",
            text: "Para Coelho e Salles (2015), os Poderes são as estruturas do Estado dotadas pela Constituição de autonomia umas em relação às outras; as funções são a natureza de cada ato, “independentemente do Poder constituído de onde emanam”. Assim, um mesmo Poder pode praticar atos de mais de uma função.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Quando um Poder exerce outra função" },
          {
            type: "paragraph",
            text: "Para Coelho e Salles (2015), as competências de cada Poder não coincidem com as três funções. Nos exemplos dos autores, o presidente exerce função legislativa ao editar um decreto que regulamenta uma lei, porque cria normas complementares; a Receita Federal, órgão do Executivo, exerce função judiciária ao multar um contribuinte; o Senado também a exerce ao julgar o presidente por crime de responsabilidade, em processo de impeachment, como em 1992; e o STF exerceu função legislativa ao fixar, no caso da reserva indígena Raposa Serra do Sol, condições que não estavam no decreto examinado.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Controles recíprocos" },
          {
            type: "paragraph",
            text: "Silva Júnior (2014) associa o presidencialismo, que Coelho e Salles (2015) apontam entre os traços do caso brasileiro, a vetos cruzados: um centro de poder pode barrar as ações de outro. Nessa leitura, Legislativo e Executivo têm bases eleitorais distintas e, ao contrário do que ocorre no parlamentarismo, “são estimulados a ter interesses distintos e por isso exercerem uma fiscalização e um controle mútuo”. Coelho (2014) lembra os tribunais: a preponderância do governo exige deles “a constante vigilância da adequação dos atos de governo à legislação”.",
            sources: ["ufal-ciencia-politica-3", "pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          {
            type: "comparison",
            title: "Alguns controles previstos na Constituição",
            orderNote: "A ordem acompanha o caminho de uma lei, do veto ao STF, e termina na composição do tribunal; não indica que um controle pese mais que outro.",
            items: [
              {
                label: "Veto",
                heading: "O Executivo diante do Legislativo",
                text: "Quem age: o presidente. O que pode fazer: vetar, no todo ou em parte, o projeto que considere inconstitucional ou contrário ao interesse público. Onde está: arts. 66, § 1º, e 84, V.",
                sources: ["cf88-art66", "cf88-art84"],
              },
              {
                label: "Derrubada do veto",
                heading: "O Legislativo diante do Executivo",
                text: "Quem age: deputados e senadores, em sessão conjunta. O que pode fazer: rejeitar o veto por maioria absoluta; além disso, o Congresso fiscaliza e controla os atos do Executivo. Onde está: arts. 66, § 4º, e 49, X.",
                sources: ["cf88-art66", "cf88-art49"],
              },
              {
                label: "ADI",
                heading: "O Judiciário diante das leis",
                text: "Quem age: o Supremo Tribunal Federal (STF). O que pode fazer: julgar a ação direta de inconstitucionalidade (ADI), que examina se uma lei ou ato normativo federal ou estadual contraria a Constituição. Onde está: art. 102, I, a.",
                sources: ["cf88-art102"],
              },
              {
                label: "Nomeação",
                heading: "Executivo e Senado na composição do STF",
                text: "Quem age: o presidente e o Senado. O que podem fazer: o presidente nomeia os ministros do STF depois que a maioria absoluta do Senado aprova a escolha. Onde está: art. 101, parágrafo único.",
                sources: ["cf88-art101"],
              },
            ],
          },
          { type: "heading", text: "Caso real: uma lei e os três Poderes" },
          {
            type: "example",
            title: "Caso real: a Lei 15.270/2025, do projeto às ações no STF",
            text: "Em março de 2025, o Poder Executivo apresentou à Câmara o projeto que se tornaria a Lei 15.270/2025, sobre o Imposto de Renda. A Câmara aprovou um substitutivo em 1º de outubro, por 493 votos favoráveis entre 493, e o Senado manteve essa versão em 5 de novembro. A lei, de 26 de novembro de 2025, foi sancionada sem vetos. Depois, confederações empresariais, a OAB e um partido levaram ao STF ações diretas de inconstitucionalidade contra pontos dela; em dezembro, o relator de duas ações prorrogou um prazo da lei, em decisão a ser submetida ao Plenário. O caso mostra cada Poder agindo dentro de suas atribuições; não indica se a lei é adequada nem antecipa o julgamento.",
            sources: ["congresso-pl1087", "agsenado-ir-aprovacao", "planalto-lei15270", "stf-dividendos-prazo", "stf-novas-adis-ir"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os livros didáticos resumem Montesquieu, cuja obra não está no acervo. Os controles do quadro são exemplos; cada Poder é detalhado nas próximas lições, e as etapas de uma lei, no módulo Leis, eleições e partidos. As fontes do caso real vão até fevereiro de 2026, sem o julgamento definitivo das ações.",
          },
        ],
        relatedConcepts: [
          {
            term: "Separação funcional dos poderes",
            explanation:
              "Segundo Coelho (2014), teoria formulada por Montesquieu para evitar que o Estado abusasse do poder, distribuindo as funções legislativa, executiva e judiciária entre corpos distintos.",
          },
          {
            term: "Freios e contrapesos",
            explanation:
              "Segundo Silva Júnior (2014), sistema associado a uma rede de vetos cruzados entre os poderes, em vez de uma delegação de poder em uma só direção; o autor aponta que sistemas presidencialistas tendem a separar e contrapor os poderes constitucionais.",
          },
          {
            term: "Cláusula pétrea",
            explanation: "Limite do art. 60, § 4º: não pode ser votada a proposta de emenda tendente a abolir, entre outros pontos, a separação dos Poderes.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho e Salles (2015), o que Montesquieu propôs ao recomendar que as funções do Estado fossem exercidas por corpos diferentes?",
            options: [
              { id: "a", text: "Separar funções diferentes em corpos distintos dentro do mesmo Estado, para evitar a concentração de poder." },
              { id: "b", text: "Dividir o Estado em três Estados soberanos, cada um com uma função." },
              { id: "c", text: "Concentrar as três funções na assembleia, por ser o órgão mais representativo." },
            ],
            correctOptionId: "a",
            explanation:
              "Para Coelho e Salles (2015), Montesquieu não pretendia dividir o poder do Estado, mas separar funções em corpos distintos dentro do mesmo Estado, para evitar a concentração de incumbências e o abuso de poder. Dividir o Estado em Estados soberanos contrariaria o caráter monopolista do poder estatal, ressaltado pelos autores. E concentrar tudo em um único organismo, como a assembleia, é justamente o que Montesquieu considerava perigoso.",
          },
          {
            id: "q2",
            prompt: "Segundo Coelho e Salles (2015), quando o presidente da República edita um decreto que regulamenta uma lei, qual função do Estado ele exerce?",
            options: [
              { id: "a", text: "Função judiciária, porque aplica a lei a um caso particular." },
              { id: "b", text: "Função legislativa, porque edita normas complementares." },
              { id: "c", text: "Apenas função executiva, porque decretos só podem ser editados pelo Executivo." },
            ],
            correctOptionId: "b",
            explanation:
              "Os autores classificam o decreto que regulamenta uma lei como edição de normas complementares, portanto função legislativa exercida pelo Executivo. A função judiciária aparece em outro exemplo deles: a multa da Receita Federal, que julga um ato particular diante da lei. É verdade que o decreto é editado pelo Executivo, mas os autores separam o Poder de onde o ato emana e a natureza do ato.",
          },
          {
            id: "q3",
            prompt: "Uma proposta de emenda constitucional pretende abolir a separação dos Poderes. O que prevê o art. 60, § 4º, da Constituição?",
            options: [
              { id: "a", text: "Ela pode ser votada normalmente, como qualquer outra emenda." },
              { id: "b", text: "Ela só pode ser aprovada se houver plebiscito." },
              { id: "c", text: "Ela não pode nem ser objeto de deliberação." },
            ],
            correctOptionId: "c",
            explanation:
              "O art. 60, § 4º, III, diz que não será objeto de deliberação a proposta de emenda tendente a abolir a separação dos Poderes; por isso, ela não chega a ser votada. O dispositivo não prevê votação normal nem plebiscito para esse caso: ele impede a própria deliberação. A forma federativa de Estado e os direitos e garantias individuais estão na mesma lista.",
          },
          {
            id: "q4",
            prompt: "No caso da Lei 15.270/2025, qual alternativa descreve a atuação dos Poderes registrada nas fontes oficiais?",
            options: [
              { id: "a", text: "O Congresso apresentou o projeto, o STF sancionou a lei e o Executivo julga as ações contra ela." },
              { id: "b", text: "O Executivo apresentou o projeto e sancionou a lei, o Congresso a aprovou e ações no STF questionam pontos dela." },
              { id: "c", text: "O Executivo aprovou o texto em Plenário, o Senado julga as ações e o STF sancionou a lei." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo o registro do Congresso, o Poder Executivo apresentou o projeto, que foi aprovado pela Câmara e pelo Senado e sancionado sem vetos; depois, entidades e um partido apresentaram ADIs ao STF. Sancionar é atribuição do presidente, e não do STF. Julgar ADIs cabe ao STF (art. 102, I, a), e não ao Executivo ou ao Senado; votar em Plenário é tarefa das Casas do Congresso.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta as três funções do Estado segundo Montesquieu e sua preocupação com a concentração de poder (p. 26), a separação de funções, e não do poder, e a imprecisão da expressão separação dos Poderes (p. 26–27), a distribuição constitucional das competências entre os Poderes no Brasil (p. 27), os exemplos de Poderes que exercem outras funções (p. 27–28), a distinção entre Poderes e funções (p. 29), o presidencialismo entre os traços do caso brasileiro (p. 156) e o fortalecimento do Legislativo e do Judiciário para contrabalançar o Executivo (p. 170).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta que Montesquieu formulou a teoria da separação funcional dos poderes para evitar a tirania, origem dos três Poderes atuais (p. 15), e que a preponderância do governo exige a vigilância dos tribunais sobre os atos de governo (p. 17).",
        },
        {
          key: "ufal-ciencia-politica-3",
          supports:
            "Sustenta a noção de sistema de freios e contrapesos e de vetos cruzados (p. 60–61), a associação do presidencialismo à separação de poderes, a bases eleitorais distintas e ao controle mútuo entre Legislativo e Executivo (p. 61–62) e a síntese de que sistemas presidencialistas tendem a separar e contrapor os poderes (p. 63).",
        },
        { key: "cf88-art2", supports: "Sustenta que Legislativo, Executivo e Judiciário são os Poderes da União, independentes e harmônicos entre si (art. 2º)." },
        {
          key: "cf88-art60",
          supports: "Sustenta que não será objeto de deliberação a proposta de emenda tendente a abolir a separação dos Poderes (art. 60, § 4º, III).",
        },
        {
          key: "cf88-art66",
          supports:
            "Sustenta o veto total ou parcial por inconstitucionalidade ou contrariedade ao interesse público (art. 66, § 1º) e sua apreciação em sessão conjunta, com rejeição pela maioria absoluta de deputados e senadores (art. 66, § 4º).",
        },
        { key: "cf88-art84", supports: "Sustenta a competência privativa do presidente para vetar projetos de lei, total ou parcialmente (art. 84, V)." },
        { key: "cf88-art49", supports: "Sustenta a competência exclusiva do Congresso para fiscalizar e controlar os atos do Poder Executivo (art. 49, X)." },
        {
          key: "cf88-art102",
          supports: "Sustenta a competência do STF para processar e julgar a ação direta de inconstitucionalidade de lei ou ato normativo federal ou estadual (art. 102, I, a).",
        },
        {
          key: "cf88-art101",
          supports: "Sustenta que os ministros do STF são nomeados pelo presidente depois de aprovada a escolha pela maioria absoluta do Senado (art. 101, parágrafo único).",
        },
        {
          key: "congresso-pl1087",
          supports:
            "Sustenta a apresentação do PL 1087/2025 pelo Poder Executivo em 18/03/2025, a aprovação do substitutivo na Câmara em 01/10/2025, com 493 votos favoráveis entre 493, e a sanção sem vetos.",
        },
        {
          key: "agsenado-ir-aprovacao",
          supports: "Sustenta que o Senado aprovou, em 5 de novembro de 2025, o projeto na versão aprovada pela Câmara, com ajustes apenas de redação.",
        },
        { key: "planalto-lei15270", supports: "Sustenta a data da lei, 26 de novembro de 2025, registrada no título do texto oficial." },
        {
          key: "stf-dividendos-prazo",
          supports:
            "Sustenta que a Lei 15.270/2025 alterou regras do Imposto de Renda, as ADIs da CNC, da CNI e da OAB contra ela e a prorrogação de prazo decidida pelo relator, a ser submetida a referendo do Pleno do STF.",
        },
        {
          key: "stf-novas-adis-ir",
          supports: "Sustenta as ADIs 7933, do Partido Liberal, e 7934, da Confederação Nacional de Serviços, contra pontos da Lei 15.270/2025.",
        },
      ],
    },
    {
      slug: "poder-legislativo",
      number: 2,
      title: "Poder Legislativo: Congresso, Câmara e Senado",
      objective: "Descrever a composição do Congresso Nacional e as atribuições de representar, legislar e fiscalizar exercidas pela Câmara dos Deputados e pelo Senado Federal.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição apresenta o Poder Legislativo da União: o Congresso Nacional, suas duas Casas e o que cada uma faz. As fontes são a Constituição, as descrições institucionais da Câmara e do Senado e a leitura de Coelho e Salles (2015) sobre a representação. O texto descreve as regras; não avalia o trabalho dos parlamentares.",
        blocks: [
          { type: "heading", text: "Um Congresso, duas Casas" },
          {
            type: "paragraph",
            text: "Pelo art. 44, o Poder Legislativo da União é exercido pelo Congresso Nacional, composto pela Câmara dos Deputados e pelo Senado Federal, e cada legislatura dura quatro anos. Segundo a Câmara, a legislatura é o “período de quatro anos que abrange o mandato de cada deputado eleito”. Coelho e Salles (2015) lembram que o Legislativo existe também nas outras esferas: as Assembleias Legislativas nos estados, a Câmara Distrital no Distrito Federal e as Câmaras municipais nos municípios.",
            sources: ["cf88-art44", "camara-papel-e-estrutura", "pnap-ciencia-politica"],
          },
          {
            type: "comparison",
            title: "Câmara e Senado lado a lado",
            orderNote: "A ordem segue os arts. 45 e 46 da Constituição; não indica hierarquia entre as Casas.",
            items: [
              {
                label: "Câmara dos Deputados",
                heading: "Representantes do povo",
                text: "Quem representa: o povo. Como se elege: pelo sistema proporcional, em cada estado, território e no Distrito Federal. Quantos: o total e as bancadas são fixados por lei complementar, proporcionalmente à população, com no mínimo oito e no máximo setenta deputados por unidade. Mandato: uma legislatura, de quatro anos. Onde está: arts. 44 e 45.",
                sources: ["cf88-art45", "cf88-art44", "camara-papel-e-estrutura"],
              },
              {
                label: "Senado Federal",
                heading: "Representantes dos estados e do DF",
                text: "Quem representa: os estados e o Distrito Federal. Como se elege: pelo princípio majoritário. Quantos: três senadores por unidade, o mesmo número para todas. Mandato: oito anos, com renovação alternada de um terço e de dois terços das cadeiras a cada quatro anos. Onde está: art. 46.",
                sources: ["cf88-art46"],
              },
            ],
          },
          { type: "heading", text: "Representar o povo e representar os estados" },
          {
            type: "paragraph",
            text: "Os dois critérios produzem resultados diferentes. Para Coelho e Salles (2015), o piso de oito e o teto de setenta deputados, somados a bancadas fixas que não acompanham a variação do eleitorado, distorcem a representação na Câmara: na estimativa dos autores, é como se o voto de um habitante de Roraima pesasse 14 vezes mais do que o de um habitante de São Paulo. No Senado, o critério é a igualdade entre as unidades da federação. Os mesmos autores observam que os estados não estão representados no Executivo da União, “apenas no Senado Federal”.",
            sources: ["pnap-ciencia-politica", "cf88-art46"],
          },
          { type: "heading", text: "Legislar e fiscalizar" },
          {
            type: "paragraph",
            text: "A Câmara descreve seu papel em três funções: representar o cidadão, votar as leis e fiscalizar o governo. A Constituição distribui essas tarefas. Pelo art. 48, cabe ao Congresso, com a sanção do presidente, dispor sobre todas as matérias de competência da União, como o sistema tributário e o orçamento. O art. 49 reúne as competências exclusivas do Congresso, que dispensam a sanção, entre elas julgar anualmente as contas do presidente e “fiscalizar e controlar, diretamente, ou por qualquer de suas Casas, os atos do Poder Executivo”. Parte dessa fiscalização é o controle externo, que o art. 71 põe a cargo do Congresso, com o auxílio do Tribunal de Contas da União (TCU).",
            sources: ["camara-papel-e-estrutura", "cf88-art48", "cf88-art49", "cf88-art71"],
          },
          {
            type: "paragraph",
            text: "Cada Casa tem ainda competências privativas, que só ela exerce. À Câmara cabe autorizar, por dois terços de seus membros, a instauração de processo contra o presidente, o vice-presidente e os ministros de Estado (art. 51, I). Ao Senado cabe processar e julgar o presidente nos crimes de responsabilidade e aprovar previamente, por voto secreto, a escolha de autoridades como o procurador-geral da República e o presidente e os diretores do Banco Central (art. 52, I e III). O Senado também fixa, por proposta do presidente, limites globais para a dívida da União, dos estados, do Distrito Federal e dos municípios (art. 52, VI).",
            sources: ["cf88-art51", "cf88-art52"],
          },
          { type: "heading", text: "Plenário e comissões" },
          {
            type: "paragraph",
            text: "As duas Casas trabalham em Plenário e em comissões. Segundo o Senado, o Plenário reúne todos os senadores e é “a instância máxima de deliberação”; a Câmara o descreve como o “órgão máximo de deliberação da Casa”. As comissões reúnem grupos de parlamentares por tema e podem ser permanentes ou temporárias. Segundo a Câmara, todas as propostas que tramitam na Casa precisam ser analisadas pelas comissões dos temas correspondentes. O Senado destaca que suas comissões podem apreciar algumas proposições de forma terminativa, isto é, sem passar pelo Plenário, e investigar fato determinado em comissão parlamentar de inquérito (CPI).",
            sources: ["senado-funcionamento", "camara-papel-e-estrutura"],
          },
          {
            type: "example",
            title: "Situação hipotética: a fiscalização de um programa federal",
            text: "Deputados de uma comissão recebem queixas sobre atrasos em um programa federal de obras em Vale do Sabiá, cidade fictícia. Pela Constituição, a comissão pode realizar audiência pública com entidades da sociedade civil e convocar o ministro responsável para prestar informações (art. 58, § 2º), e a Mesa da Câmara pode lhe enviar pedido escrito de informações (art. 50, § 2º). Se um terço dos deputados assinar o requerimento, a Câmara pode criar uma CPI, com poderes de investigação próprios das autoridades judiciais, para apurar o fato por prazo certo; as conclusões, se for o caso, seguem ao Ministério Público (art. 58, § 3º). O exemplo mostra os instrumentos de fiscalização; não indica se o programa tem problemas nem qual seria a conclusão.",
            sources: ["cf88-art58", "cf88-art50"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os trechos citados não esgotam os arts. 44 a 58 da Constituição. Esta lição não explica como os votos se convertem em cadeiras nem as etapas de votação de um projeto, temas do módulo Leis, eleições e partidos. A estimativa de distorção é de Coelho e Salles (2015), com dados do livro, e não foi atualizada.",
          },
        ],
        relatedConcepts: [
          {
            term: "Legislatura",
            explanation: "Segundo a Câmara, período de quatro anos que abrange o mandato de cada deputado eleito; o art. 44 fixa essa duração.",
          },
          {
            term: "Competência privativa",
            explanation:
              "Atribuição que a Constituição reserva a uma só Casa, como autorizar processo contra o presidente (Câmara, art. 51, I) ou julgá-lo por crime de responsabilidade (Senado, art. 52, I).",
          },
          {
            term: "Comissão parlamentar de inquérito (CPI)",
            explanation:
              "Comissão criada a requerimento de um terço dos membros de uma Casa para apurar fato determinado, por prazo certo, com poderes de investigação próprios das autoridades judiciais (art. 58, § 3º).",
          },
          {
            term: "Controle externo",
            explanation: "Fiscalização a cargo do Congresso Nacional, exercida com o auxílio do Tribunal de Contas da União (art. 71).",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo a Constituição, quem os senadores representam?",
            options: [
              { id: "a", text: "O povo, em número proporcional à população de cada estado." },
              { id: "b", text: "Os estados e o Distrito Federal, com três senadores por unidade." },
              { id: "c", text: "Os partidos políticos, conforme a votação de cada um." },
            ],
            correctOptionId: "b",
            explanation:
              "Pelo art. 46, o Senado compõe-se de representantes dos estados e do Distrito Federal, eleitos pelo princípio majoritário, três por unidade. Representar o povo, com bancadas proporcionais à população, é o critério da Câmara (art. 45). E o art. 46 não reparte as cadeiras do Senado conforme a votação dos partidos: cada unidade elege seus senadores pelo princípio majoritário.",
          },
          {
            id: "q2",
            prompt: "Pelo art. 45, § 1º, como se define o número de deputados federais de cada estado?",
            options: [
              { id: "a", text: "Proporcionalmente à população, com no mínimo oito e no máximo setenta por unidade." },
              { id: "b", text: "Três por estado, como no Senado." },
              { id: "c", text: "Por decisão de cada Assembleia Legislativa." },
            ],
            correctOptionId: "a",
            explanation:
              "O § 1º do art. 45 manda fixar o total e as bancadas por lei complementar, proporcionalmente à população, com ajustes para que nenhuma unidade tenha menos de oito ou mais de setenta deputados. Três por unidade é a regra do Senado (art. 46, § 1º). E a definição cabe a lei complementar, não às Assembleias Legislativas.",
          },
          {
            id: "q3",
            prompt: "Qual destas atribuições a Constituição reserva privativamente ao Senado Federal?",
            options: [
              { id: "a", text: "Autorizar, por dois terços de seus membros, a instauração de processo contra o presidente." },
              { id: "b", text: "Julgar anualmente as contas prestadas pelo presidente." },
              { id: "c", text: "Processar e julgar o presidente nos crimes de responsabilidade." },
            ],
            correctOptionId: "c",
            explanation:
              "O art. 52, I, dá ao Senado a competência de processar e julgar o presidente nos crimes de responsabilidade. Autorizar a instauração do processo, por dois terços, é competência privativa da Câmara (art. 51, I). Julgar as contas do presidente é competência exclusiva do Congresso Nacional (art. 49, IX), e não de uma só Casa.",
          },
          {
            id: "q4",
            prompt: "O que caracteriza uma comissão parlamentar de inquérito (CPI), segundo o art. 58, § 3º?",
            options: [
              { id: "a", text: "É criada pelo presidente da República para investigar os ministros." },
              { id: "b", text: "Tem poderes de investigação próprios das autoridades judiciais e apura fato determinado, por prazo certo." },
              { id: "c", text: "Julga e condena os investigados ao fim do prazo." },
            ],
            correctOptionId: "b",
            explanation:
              "Pelo art. 58, § 3º, a CPI é criada pela Câmara, pelo Senado ou pelas duas Casas, a requerimento de um terço de seus membros, e tem poderes de investigação próprios das autoridades judiciais para apurar fato determinado por prazo certo. Não é criada pelo presidente da República. Também não condena: suas conclusões, se for o caso, são encaminhadas ao Ministério Público, para que promova a responsabilidade dos infratores.",
          },
        ],
      },
      sources: [
        {
          key: "cf88-art44",
          supports: "Sustenta que o Poder Legislativo é exercido pelo Congresso Nacional, composto pela Câmara e pelo Senado, e que cada legislatura dura quatro anos (art. 44).",
        },
        {
          key: "camara-papel-e-estrutura",
          supports:
            "Sustenta os três papéis da Câmara (representar o cidadão, votar as leis e fiscalizar o governo), a definição de legislatura, o Plenário como órgão máximo de deliberação e a análise das propostas pelas comissões temáticas.",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a existência do Legislativo nas esferas estadual, distrital e municipal (p. 30), as distorções de representação na Câmara causadas pelo piso, pelo teto e pelas bancadas fixas (p. 118) e a observação de que os estados estão representados apenas no Senado (p. 157).",
        },
        {
          key: "cf88-art45",
          supports:
            "Sustenta que a Câmara se compõe de representantes do povo eleitos pelo sistema proporcional (art. 45, caput), com bancadas fixadas por lei complementar, proporcionais à população, entre oito e setenta deputados (art. 45, § 1º).",
        },
        {
          key: "cf88-art46",
          supports:
            "Sustenta que o Senado representa os estados e o DF, eleitos pelo princípio majoritário (art. 46, caput), três por unidade, com mandato de oito anos (§ 1º) e renovação alternada de um e dois terços (§ 2º).",
        },
        {
          key: "cf88-art48",
          supports: "Sustenta que cabe ao Congresso, com a sanção do presidente, dispor sobre as matérias de competência da União, como sistema tributário e orçamento (art. 48, caput, I e II).",
        },
        {
          key: "cf88-art49",
          supports: "Sustenta as competências exclusivas do Congresso de julgar anualmente as contas do presidente (art. 49, IX) e de fiscalizar e controlar os atos do Executivo (art. 49, X).",
        },
        { key: "cf88-art71", supports: "Sustenta que o controle externo, a cargo do Congresso, é exercido com o auxílio do Tribunal de Contas da União (art. 71, caput)." },
        {
          key: "cf88-art51",
          supports: "Sustenta a competência privativa da Câmara para autorizar, por dois terços, a instauração de processo contra o presidente, o vice e os ministros (art. 51, I).",
        },
        {
          key: "cf88-art52",
          supports:
            "Sustenta as competências privativas do Senado de julgar o presidente nos crimes de responsabilidade (art. 52, I), aprovar a escolha do procurador-geral e dos dirigentes do Banco Central (art. 52, III) e fixar limites para a dívida dos entes (art. 52, VI).",
        },
        {
          key: "senado-funcionamento",
          supports:
            "Sustenta que o Plenário reúne todos os senadores e é a instância máxima de deliberação, que as comissões podem ser permanentes ou temporárias e que elas apreciam proposições terminativamente e investigam em CPI.",
        },
        {
          key: "cf88-art58",
          supports: "Sustenta as audiências públicas e a convocação de ministros pelas comissões (art. 58, § 2º, II e III) e as regras das comissões parlamentares de inquérito (art. 58, § 3º).",
        },
        { key: "cf88-art50", supports: "Sustenta que as Mesas da Câmara e do Senado podem encaminhar pedidos escritos de informação a ministros de Estado (art. 50, § 2º)." },
      ],
    },
    {
      slug: "poder-executivo",
      number: 3,
      title: "Poder Executivo: presidente, ministros e administração",
      objective: "Identificar quem exerce o Poder Executivo, as principais atribuições do presidente e o papel dos decretos e das agências reguladoras na execução das leis.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata do Poder Executivo da União: quem o exerce, o que a Constituição atribui ao presidente e aos ministros e por que, segundo os livros didáticos, ele tem papel preponderante. Também explica decretos regulamentares e agências reguladoras, com um caso documentado. As fontes são a Constituição, o Senado, Coelho (2014), Coelho e Salles (2015) e registros oficiais; o texto descreve, sem avaliar governos.",
        blocks: [
          { type: "heading", text: "Quem exerce o Executivo" },
          {
            type: "paragraph",
            text: "Pelo art. 76, o Poder Executivo é exercido pelo presidente da República, auxiliado pelos ministros de Estado. Segundo o Senado, o presidente é “eleito por maioria absoluta, ou seja, com mais de 50% dos votos válidos (sem contar brancos e nulos)”; o mandato é de quatro anos, a partir de 5 de janeiro do ano seguinte ao da eleição (art. 82). Os ministros são escolhidos entre brasileiros maiores de 21 anos no exercício dos direitos políticos; cabe a eles orientar, coordenar e supervisionar os órgãos de sua área, referendar atos e decretos do presidente e expedir instruções para a execução das leis (art. 87).",
            sources: ["cf88-art76", "senado-verifica-poder-executivo", "cf88-art82", "cf88-art87"],
          },
          {
            type: "paragraph",
            text: "Segundo o Senado, o Executivo existe nas três esferas, com presidente, governadores e prefeitos, e responde pela administração direta, formada por ministérios e órgãos ligados à Presidência, e pela indireta, que reúne “autarquias, fundações, empresas públicas e sociedades de economia mista”.",
            sources: ["senado-verifica-poder-executivo"],
          },
          { type: "heading", text: "As atribuições do presidente" },
          {
            type: "paragraph",
            text: "O art. 84 lista o que compete privativamente ao presidente. Entre outros itens, ele nomeia e exonera os ministros, dirige a administração federal com o auxílio deles, inicia o processo legislativo nos casos previstos, sanciona, promulga e faz publicar as leis e veta projetos. Pode dispor, por decreto, sobre a organização e o funcionamento da administração federal, quando isso não aumentar despesas nem criar ou extinguir órgãos. Nomeia, depois de aprovação do Senado, os ministros do STF, o procurador-geral da República e o presidente e os diretores do Banco Central, e pode editar medidas provisórias com força de lei, tema do módulo Leis, eleições e partidos.",
            sources: ["cf88-art84"],
          },
          { type: "heading", text: "Por que o Executivo tem peso maior" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) afirmam que, seja o Estado unitário ou federativo, o Executivo tem papel preponderante, o que não significa que suas funções sejam mais importantes: segundo os autores, Rousseau via no Legislativo o poder central, e Montesquieu dava ao Judiciário o papel fundamental de mediar a relação entre quem manda e quem legisla. A explicação que oferecem é o controle dos instrumentos de coerção: é o Executivo que recolhe os impostos que sustentam todos os Poderes, garante a segurança interna e tem as Forças Armadas a ele subordinadas. Para Coelho (2014), é o governo “que transforma em atos a vontade do Estado”.",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          {
            type: "definition",
            term: "Administração Pública",
            text: "Coelho e Salles (2015) apresentam duas abordagens complementares. Para o Direito Administrativo, ela é “o conjunto de atividades executadas pelo Estado com vistas à realização do interesse público”; para a Ciência Política, “o meio pelo qual o Estado exerce regularmente o seu poder sobre a sociedade”. Nos exemplos dos autores, o policiamento das ruas, a escola pública e o controle do tráfego aéreo são, ao mesmo tempo, serviços e exercício de poder, porque impõem regras a quem os usa.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Decretos e agências reguladoras" },
          {
            type: "paragraph",
            text: "O art. 84, IV, permite ao presidente “expedir decretos e regulamentos para sua fiel execução”, isto é, para a execução das leis. Nesta lição, chamamos de regulamentação esse detalhamento da lei por normas do Executivo; para Coelho e Salles (2015), trata-se de função legislativa exercida pelo Executivo. Há limite: o Congresso pode sustar os atos normativos do Executivo “que exorbitem do poder regulamentar” (art. 49, V). A Lei 15.100/2025, sobre o uso de celulares e outros aparelhos por estudantes, foi regulamentada pelo Decreto 12.385/2025, que, segundo o Ministério da Educação, remeteu ao Conselho Nacional de Educação a emissão de diretrizes mais detalhadas.",
            sources: ["cf88-art84", "pnap-ciencia-politica", "cf88-art49", "senado-norma-decreto12385", "mec-cne-diretrizes"],
          },
          {
            type: "paragraph",
            text: "As agências reguladoras são outra peça. Coelho (2014) as relaciona às privatizações dos anos 1990, quando o Estado passou a regular os mercados recém-criados, “por meio da criação de agências reguladoras específicas para cada mercado”. Coelho e Salles (2015) as situam na reforma do Estado de 1995 e as definem como autarquias especiais com independência política e financeira, criadas para assegurar a competição em serviços e atividades antes controlados pelo poder público.",
            sources: ["pnap-estado-governo-mercado", "pnap-ciencia-politica"],
          },
          {
            type: "example",
            title: "Caso real: o ECA Digital entre lei, decreto e agência",
            text: "A Lei 15.211/2025, o Estatuto Digital da Criança e do Adolescente, criou obrigações para fornecedores de serviços digitais. Segundo a Agência Senado, o texto previa uma autoridade que seguiria a Lei das Agências Reguladoras, o que implica “a realização de consultas públicas antes da edição ou alteração de normas”. Um decreto de 2025 deu à Autoridade Nacional de Proteção de Dados (ANPD) a tarefa de zelar pela lei, regulamentar parte dela e fiscalizar seu cumprimento; em 2026, segundo o Ministério da Justiça, a ANPD foi transformada em agência reguladora. O Decreto 12.880/2026 regulamenta a lei e atribui à ANPD a regulamentação e a fiscalização. A regulamentação não pode resultar em “mecanismos de vigilância massiva, genérica ou indiscriminada”, e a suspensão ou a proibição de atividades só pode ser imposta pelo Judiciário. O caso mostra como lei, decreto e agência se combinam; não avalia a eficácia das regras.",
            sources: ["planalto-lei15211", "agsenado-eca-aprovacao", "anpd-eca-digital", "mjsp-lei15352-eca", "planalto-decreto12880"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os trechos do art. 84 não esgotam as atribuições do presidente. A definição de agência reguladora de Coelho e Salles (2015) refere-se às agências criadas nas desestatizações dos anos 1990, e a lei geral das agências não está no acervo. Do Decreto 12.880/2026, só a ementa e o art. 1º foram conferidos.",
          },
        ],
        relatedConcepts: [
          {
            term: "Decreto regulamentar",
            explanation: "Norma editada pelo presidente para a fiel execução das leis (art. 84, IV); segundo Coelho e Salles (2015), ao editá-la o Executivo exerce função legislativa.",
          },
          {
            term: "Administração direta e indireta",
            explanation: "Segundo o Senado, a direta reúne ministérios e órgãos ligados à Presidência; a indireta, autarquias, fundações, empresas públicas e sociedades de economia mista.",
          },
          {
            term: "Agência reguladora",
            explanation:
              "Para Coelho e Salles (2015), autarquia especial com independência política e financeira, criada para assegurar a competição em setores antes controlados pelo poder público.",
          },
          {
            term: "Ministro de Estado",
            explanation: "Auxiliar do presidente que orienta, coordena e supervisiona os órgãos de sua área e referenda atos e decretos presidenciais (art. 87).",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho e Salles (2015), o que explica a preponderância do Executivo sobre os demais Poderes?",
            options: [
              { id: "a", text: "Suas funções são mais importantes que as dos outros Poderes." },
              { id: "b", text: "A Constituição permite que ele revise as decisões do Judiciário." },
              { id: "c", text: "Ele controla os instrumentos de coerção do Estado." },
            ],
            correctOptionId: "c",
            explanation:
              "Os autores fundam a primazia do Executivo no controle dos instrumentos de coerção: é ele que recolhe impostos, garante a segurança interna e tem as Forças Armadas subordinadas. Eles ressalvam que esse destaque não significa que suas funções sejam mais importantes. E as fontes da lição não atribuem ao Executivo a revisão de decisões judiciais; julgar a constitucionalidade de leis e atos normativos cabe ao STF.",
          },
          {
            id: "q2",
            prompt: "Para que servem os decretos e regulamentos previstos no art. 84, IV, da Constituição?",
            options: [
              { id: "a", text: "Para a fiel execução das leis." },
              { id: "b", text: "Para alterar leis aprovadas pelo Congresso sem nova votação." },
              { id: "c", text: "Para substituir o Judiciário no julgamento de casos particulares." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 84, IV, permite ao presidente expedir decretos e regulamentos para a fiel execução das leis. Mudar a lei por decreto não está previsto; o art. 49, V, permite ao Congresso sustar atos normativos do Executivo que exorbitem do poder regulamentar. E julgar casos particulares é a função judiciária, embora Coelho e Salles (2015) apontem situações em que órgãos do Executivo, como a Receita Federal ao multar, exercem essa função.",
          },
          {
            id: "q3",
            prompt: "No caso do ECA Digital, quais penalidades só podem ser impostas pelo Poder Judiciário, segundo a Agência Senado?",
            options: [
              { id: "a", text: "A advertência e a multa." },
              { id: "b", text: "A suspensão e a proibição de atividades." },
              { id: "c", text: "Nenhuma: todas as penalidades cabem à ANPD." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo a Agência Senado, as penalidades mais severas, a suspensão ou a proibição de atividades, só poderão ser impostas pelo Judiciário. Advertência e multa estão entre as penalidades previstas, mas não entre as que a notícia reserva ao Judiciário. Por isso, também não é correto dizer que todas cabem à ANPD, que recebeu a tarefa de regulamentar e fiscalizar a lei.",
          },
          {
            id: "q4",
            prompt: "Segundo Coelho (2014), que mudança trazida pelas privatizações dos anos 1990 está ligada às agências reguladoras?",
            options: [
              { id: "a", text: "O Estado passou de produtor e fornecedor de infraestrutura a regulador dos mercados recém-criados." },
              { id: "b", text: "O Estado deixou de cobrar impostos das empresas privatizadas." },
              { id: "c", text: "As agências passaram a aprovar leis no lugar do Congresso." },
            ],
            correctOptionId: "a",
            explanation:
              "Para Coelho (2014), com as privatizações o Estado passou de produtor de insumos e fornecedor de infraestrutura a agente regulador dos mercados recém-criados, por meio de agências específicas para cada mercado. O autor não relaciona as agências ao fim da cobrança de impostos. E as agências regulam e fiscalizam setores, mas não aprovam leis, tarefa do Legislativo.",
          },
        ],
      },
      sources: [
        { key: "cf88-art76", supports: "Sustenta que o Poder Executivo é exercido pelo presidente da República, auxiliado pelos ministros de Estado (art. 76)." },
        {
          key: "senado-verifica-poder-executivo",
          supports:
            "Sustenta a eleição do presidente por maioria absoluta dos votos válidos, o auxílio de ministros e secretários, a organização do Executivo nas três esferas e a responsabilidade pela administração direta e indireta.",
        },
        { key: "cf88-art82", supports: "Sustenta que o mandato do presidente é de quatro anos, com início em 5 de janeiro do ano seguinte ao da eleição (art. 82)." },
        {
          key: "cf88-art87",
          supports:
            "Sustenta os requisitos para ser ministro de Estado (art. 87, caput) e suas competências de orientar, coordenar e supervisionar órgãos, referendar atos e decretos e expedir instruções para a execução das leis (art. 87, parágrafo único, I e II).",
        },
        {
          key: "cf88-art84",
          supports:
            "Sustenta as competências privativas do presidente citadas (art. 84, I a VI, XIV e XXVI), entre elas expedir decretos e regulamentos para a fiel execução das leis (art. 84, IV).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta o decreto regulamentar como função legislativa exercida pelo Executivo (p. 28), a preponderância do Executivo e sua explicação pelo controle da coerção (p. 34–35), as duas abordagens da Administração Pública e os exemplos de serviço e poder (p. 36–37) e as agências reguladoras na reforma de 1995 e sua definição (p. 173–174).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta que é o governo que transforma em atos a vontade do Estado (p. 17) e que, com as privatizações dos anos 1990, o Estado passou a regular mercados por meio de agências específicas para cada mercado (p. 103).",
        },
        { key: "cf88-art49", supports: "Sustenta a competência exclusiva do Congresso para sustar atos normativos do Executivo que exorbitem do poder regulamentar (art. 49, V)." },
        { key: "senado-norma-decreto12385", supports: "Sustenta que o Decreto 12.385/2025 regulamenta a Lei 15.100/2025, sobre o uso de aparelhos eletrônicos portáteis por estudantes." },
        { key: "mec-cne-diretrizes", supports: "Sustenta que o Decreto 12.385/2025 remeteu ao Conselho Nacional de Educação a função de emitir diretrizes mais detalhadas, segundo o MEC." },
        {
          key: "planalto-lei15211",
          supports:
            "Sustenta as obrigações da Lei 15.211/2025 para fornecedores de serviços digitais (art. 7º) e a proibição de regulamentação que resulte em vigilância massiva, genérica ou indiscriminada (art. 37, parágrafo único).",
        },
        {
          key: "agsenado-eca-aprovacao",
          supports:
            "Sustenta que a autoridade prevista seguiria a Lei das Agências Reguladoras, com consultas públicas antes de editar normas, e que suspensão e proibição de atividades só poderão ser impostas pelo Judiciário.",
        },
        {
          key: "anpd-eca-digital",
          supports: "Sustenta que o Decreto 12.622/2025 conferiu à ANPD a competência para zelar pela lei, regulamentar parte de seus dispositivos e fiscalizar seu cumprimento.",
        },
        { key: "mjsp-lei15352-eca", supports: "Sustenta que a lei sancionada em 2026 transformou a ANPD em agência reguladora, vinculada ao Ministério da Justiça e Segurança Pública." },
        {
          key: "planalto-decreto12880",
          supports: "Sustenta que o Decreto 12.880/2026 regulamenta a Lei 15.211/2025 (ementa) e atribui à ANPD a regulamentação e a fiscalização (art. 1º, parágrafo único).",
        },
      ],
    },
    {
      slug: "poder-judiciario",
      number: 4,
      title: "Poder Judiciário e controle de constitucionalidade",
      objective: "Reconhecer os órgãos do Judiciário, o papel do STF na guarda da Constituição e os instrumentos usados para questionar leis e garantir as decisões do tribunal.",
      minutes: 6,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição apresenta o Poder Judiciário: seus órgãos, o Supremo Tribunal Federal (STF) e as ações usadas para examinar se uma lei respeita a Constituição. As fontes são a Constituição, materiais do STF e do Senado, Coelho e Salles (2015) e notícias oficiais de casos de 2025 e 2026. O texto descreve as decisões registradas; não avalia se foram acertadas.",
        blocks: [
          { type: "heading", text: "Os órgãos do Judiciário" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) definem a função judiciária como a prerrogativa de julgar se casos e atos particulares estão adequados às normas gerais. O art. 92 lista os órgãos que a exercem: o STF, o Conselho Nacional de Justiça, o Superior Tribunal de Justiça (STJ), o Tribunal Superior do Trabalho e os tribunais e juízes federais, do trabalho, eleitorais, militares e dos estados e do Distrito Federal. Segundo um especial do Senado, nos juízos de primeira instância “se iniciam, na maioria das vezes, as ações judiciais”, e o STJ cuida do direito nacional infraconstitucional, isto é, das normas que regulamentam dispositivos da Constituição. Os municípios não têm Judiciário próprio e dependem dos tribunais estaduais, observam Coelho e Salles (2015).",
            sources: ["pnap-ciencia-politica", "cf88-art92", "senado-especial-poder-judiciario"],
          },
          { type: "heading", text: "O STF, guarda da Constituição" },
          {
            type: "paragraph",
            text: "Pelo art. 102, compete ao STF, “precipuamente, a guarda da Constituição”, e o tribunal se descreve como “o órgão de cúpula do Poder Judiciário”. Ele tem onze ministros, escolhidos entre cidadãos com mais de 35 e menos de 70 anos, de notável saber jurídico e reputação ilibada, e nomeados pelo presidente depois de aprovação da maioria absoluta do Senado (art. 101). Segundo o material didático do STF, um processo pode chegar ao tribunal depois de percorrer outras instâncias, e “o Supremo dará a palavra final”; há também processos que chegam diretamente a ele. Alguns casos são julgados por todos os ministros, no plenário presencial ou virtual; outros, por turmas ou individualmente.",
            sources: ["cf88-art102", "stf-institucional", "cf88-art101", "stf-com-voce"],
          },
          { type: "heading", text: "Ações para examinar leis" },
          {
            type: "definition",
            term: "Ação direta de inconstitucionalidade (ADI)",
            text: "Ação que o STF processa e julga para examinar se uma lei ou um ato normativo federal ou estadual contraria a Constituição (art. 102, I, a). Segundo o tribunal, julgá-la está entre suas principais atribuições, ao lado da ação declaratória de constitucionalidade e da arguição de descumprimento de preceito fundamental (ADPF).",
            sources: ["cf88-art102", "stf-institucional"],
          },
          {
            type: "paragraph",
            text: "Nem todos podem propor uma ADI. O art. 103 lista quem pode: o presidente da República; as Mesas do Senado, da Câmara e das Assembleias Legislativas; os governadores; o procurador-geral da República; o Conselho Federal da Ordem dos Advogados do Brasil (OAB); partido político com representação no Congresso; e confederação sindical ou entidade de classe de âmbito nacional. As decisões definitivas de mérito (aqui, as que julgam a questão em si) têm “eficácia contra todos e efeito vinculante” para os demais órgãos do Judiciário e para a administração pública de todas as esferas (art. 102, § 2º).",
            sources: ["cf88-art103", "cf88-art102"],
          },
          {
            type: "paragraph",
            text: "Dois instrumentos aparecem nos casos recentes. O STF julga o pedido de medida cautelar nas ADIs (art. 102, I, p); nesta lição, chamamos de liminar essa decisão provisória, tomada antes do julgamento definitivo, como nos pedidos para “suspender a eficácia dos pontos questionados até o julgamento definitivo”. Nas ações contra a Lei 15.270/2025, o relator prorrogou um prazo da lei em dezembro de 2025, em decisão a ser submetida a referendo do Plenário, e negou o pedido cautelar da OAB. O STF também julga a reclamação, prevista para “a preservação de sua competência e garantia da autoridade de suas decisões” (art. 102, I, l).",
            sources: ["cf88-art102", "stf-novas-adis-ir", "stf-dividendos-prazo"],
          },
          { type: "heading", text: "Caso real: o STF e a Justiça Eleitoral" },
          {
            type: "paragraph",
            text: "A Justiça Eleitoral é formada pelo Tribunal Superior Eleitoral (TSE), pelos tribunais regionais eleitorais, pelos juízes eleitorais e pelas juntas eleitorais (art. 118). Segundo o especial do Senado, compete a ela, principalmente, “a organização, a fiscalização e a apuração das eleições que ocorrem no país, e a diplomação dos eleitos”.",
            sources: ["cf88-art118", "senado-especial-poder-judiciario"],
          },
          {
            type: "example",
            title: "Caso real: a prorrogação da votação em 25 de outubro de 2026",
            text: "No dia do segundo turno, uma coligação apresentou ao STF a Reclamação 101673 contra três municípios baianos que reduziram a oferta de transporte coletivo. Alegava desacordo com uma decisão anterior do tribunal, na ADPF 1013, segundo a qual o poder público deve fornecer transporte coletivo gratuito em dias de eleição. O ministro Cristiano Zanin concedeu liminar e estendeu a votação até as 19h nos locais onde as urnas não tinham sido fechadas às 17h; as urnas já fechadas não foram reabertas. Segundo o presidente do TSE, não havia norma que autorizasse a prorrogação, e a decisão foi cumprida integralmente, sem comprometimento da apuração. O caso mostra uma reclamação, uma liminar e a relação entre o STF e a Justiça Eleitoral; não avalia a decisão nem registra desdobramentos posteriores.",
            sources: ["stf-prorrogacao-votacao", "agsenado-lula-reeleito", "agcamara-tse-presidente"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Esta lição não detalha as competências do STJ, dos tribunais regionais e das justiças especializadas, nem o julgamento de autoridades pelo STF. O especial do Senado é de 2005, e números de tribunais citados nele não foram usados. As fontes não registram o julgamento definitivo das ADIs sobre a Lei 15.270/2025 nem desdobramentos da Reclamação 101673.",
          },
        ],
        relatedConcepts: [
          {
            term: "Efeito vinculante",
            explanation:
              "Pelo art. 102, § 2º, as decisões definitivas de mérito em ADI e em ação declaratória de constitucionalidade valem contra todos e obrigam os demais órgãos do Judiciário e a administração pública.",
          },
          {
            term: "Liminar",
            explanation: "Nesta lição, decisão provisória tomada antes do julgamento definitivo; nas ADIs sobre a Lei 15.270/2025, a decisão do relator seria submetida a referendo do Plenário do STF.",
          },
          { term: "Reclamação", explanation: "Ação julgada pelo STF para preservar sua competência e garantir a autoridade de suas decisões (art. 102, I, l)." },
          {
            term: "Justiça Eleitoral",
            explanation: "Ramo do Judiciário formado por TSE, tribunais regionais, juízes e juntas eleitorais (art. 118); segundo o Senado, organiza, fiscaliza e apura as eleições e diploma os eleitos.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo o art. 103 da Constituição, quem pode propor uma ação direta de inconstitucionalidade?",
            options: [
              { id: "a", text: "Qualquer cidadão com título de eleitor." },
              { id: "b", text: "Uma câmara municipal." },
              { id: "c", text: "Partido político com representação no Congresso Nacional." },
            ],
            correctOptionId: "c",
            explanation:
              "O art. 103, VIII, inclui o partido político com representação no Congresso. A lista não inclui cidadãos individualmente. Também não inclui câmaras municipais: entre os órgãos legislativos, aparecem as Mesas do Senado, da Câmara, das Assembleias Legislativas e da Câmara Legislativa do Distrito Federal.",
          },
          {
            id: "q2",
            prompt: "Para que serve a reclamação julgada pelo STF, segundo o art. 102, I, l?",
            options: [
              { id: "a", text: "Para preservar a competência do tribunal e garantir a autoridade de suas decisões." },
              { id: "b", text: "Para propor uma nova lei ao Congresso Nacional." },
              { id: "c", text: "Para recorrer de qualquer decisão de um juiz de primeira instância." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 102, I, l, prevê a reclamação para preservar a competência do STF e garantir a autoridade de suas decisões; foi o instrumento usado no caso da votação de 2026, que alegava desacordo com uma decisão anterior do tribunal. A reclamação não serve para propor leis. Nem é um recurso geral contra qualquer decisão: segundo o STF, um processo comum pode percorrer outras instâncias antes de chegar ao tribunal.",
          },
          {
            id: "q3",
            prompt: "O que ocorreu na Reclamação 101673, segundo as fontes oficiais?",
            options: [
              { id: "a", text: "O STF anulou o segundo turno e marcou nova votação." },
              { id: "b", text: "Uma liminar estendeu a votação até as 19h nos locais onde as urnas ainda estavam abertas às 17h." },
              { id: "c", text: "O TSE reabriu, por decisão própria, as urnas que já tinham sido fechadas." },
            ],
            correctOptionId: "b",
            explanation:
              "O ministro Cristiano Zanin concedeu liminar e estendeu a votação até as 19h nos locais onde as urnas não tinham sido fechadas às 17h. A decisão não anulou a eleição nem marcou nova votação. E, segundo a Agência Senado, as urnas já fechadas não foram reabertas; o presidente do TSE afirmou que a decisão do STF foi cumprida.",
          },
          {
            id: "q4",
            prompt: "Qual é o efeito das decisões definitivas de mérito do STF em ADI, segundo o art. 102, § 2º?",
            options: [
              { id: "a", text: "Valem apenas para quem propôs a ação." },
              { id: "b", text: "Dependem de aprovação do Senado para produzir efeitos." },
              { id: "c", text: "Têm eficácia contra todos e efeito vinculante para o Judiciário e a administração pública." },
            ],
            correctOptionId: "c",
            explanation:
              "O § 2º do art. 102 diz que essas decisões produzem eficácia contra todos e efeito vinculante em relação aos demais órgãos do Judiciário e à administração pública direta e indireta, nas esferas federal, estadual e municipal. Por isso, não valem apenas para o autor da ação. O dispositivo também não condiciona esses efeitos à aprovação do Senado.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports: "Sustenta a definição da função judiciária (p. 26) e a inexistência de Judiciário municipal, com a dependência dos municípios em relação aos tribunais estaduais (p. 30).",
        },
        { key: "cf88-art92", supports: "Sustenta a lista de órgãos do Poder Judiciário (art. 92, I a VII)." },
        {
          key: "senado-especial-poder-judiciario",
          supports:
            "Sustenta que as ações judiciais começam, na maioria das vezes, na primeira instância, o papel do STJ na guarda do direito nacional infraconstitucional e as competências principais da Justiça Eleitoral.",
        },
        {
          key: "cf88-art102",
          supports:
            "Sustenta a guarda da Constituição pelo STF e o julgamento da ADI (art. 102, caput e I, a), da reclamação (I, l) e da medida cautelar em ADI (I, p) e a eficácia contra todos e o efeito vinculante das decisões de mérito (§ 2º).",
        },
        {
          key: "stf-institucional",
          supports: "Sustenta a descrição do STF como órgão de cúpula do Judiciário e a lista de suas principais atribuições, como julgar ADI, ação declaratória de constitucionalidade e ADPF.",
        },
        {
          key: "cf88-art101",
          supports: "Sustenta a composição do STF, os requisitos dos ministros e sua nomeação pelo presidente após aprovação da maioria absoluta do Senado (art. 101).",
        },
        {
          key: "stf-com-voce",
          supports:
            "Sustenta que um processo pode percorrer outras instâncias antes de chegar ao STF, que o Supremo dá a palavra final, que há processos que chegam diretamente a ele e as formas de julgamento (plenário, turmas ou individual).",
        },
        { key: "cf88-art103", supports: "Sustenta a lista de quem pode propor a ação direta de inconstitucionalidade e a ação declaratória de constitucionalidade (art. 103, I a IX)." },
        {
          key: "stf-novas-adis-ir",
          supports: "Sustenta o pedido de liminar para suspender a eficácia de pontos da Lei 15.270/2025 até o julgamento definitivo das ADIs 7933 e 7934.",
        },
        {
          key: "stf-dividendos-prazo",
          supports: "Sustenta a prorrogação de prazo decidida pelo relator em dezembro de 2025, a ser submetida a referendo do Pleno, e a negativa do pedido cautelar da OAB na ADI 7917.",
        },
        { key: "cf88-art118", supports: "Sustenta que TSE, tribunais regionais eleitorais, juízes eleitorais e juntas eleitorais são os órgãos da Justiça Eleitoral (art. 118)." },
        {
          key: "stf-prorrogacao-votacao",
          supports:
            "Sustenta a Reclamação 101673 contra três municípios baianos, a alegação de desacordo com a ADPF 1013 e a liminar que estendeu a votação até as 19h nos locais onde as urnas seguiam abertas.",
        },
        { key: "agsenado-lula-reeleito", supports: "Sustenta que a prorrogação valeu onde as urnas ainda estavam abertas e que as urnas já fechadas não foram reabertas." },
        {
          key: "agcamara-tse-presidente",
          supports: "Sustenta as declarações do presidente do TSE de que não havia norma que autorizasse a prorrogação e de que a decisão foi cumprida sem comprometer a apuração.",
        },
      ],
    },
    {
      slug: "uniao-estados-e-municipios",
      number: 5,
      title: "Federação: União, estados, Distrito Federal e municípios",
      objective: "Explicar o que caracteriza a federação brasileira e como se organizam a União, os estados, o Distrito Federal e os municípios.",
      minutes: 6,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "O Brasil é uma federação: União, estados, Distrito Federal e municípios têm autonomia, nos termos da Constituição. Esta lição explica o que isso significa, como cada ente se organiza e que limites protegem o arranjo, com base na Constituição, em Coelho (2014) e em Coelho e Salles (2015), além de um caso de 2025. O texto descreve a organização; não avalia governos.",
        blocks: [
          { type: "heading", text: "Centros de poder com autonomia" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) contrastam dois tipos de organização interna do Estado. Nos Estados unitários há uma única ordem política, jurídica e administrativa; podem existir autoridades locais, mas sem autonomia política. Somente nos Estados federativos há “diferentes centros de poder e efetiva autonomia entre diferentes esferas de governo”, e a separação entre Executivo, Legislativo e Judiciário da esfera federal se reproduz nas esferas subnacionais.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "definition",
            term: "Autonomia",
            text: "Coelho e Salles (2015) explicam a autonomia política pelo que falta às autoridades locais dos Estados unitários: a prerrogativa de “governarem-se de acordo com as suas próprias normas e de formularem as suas próprias políticas”. Pelo art. 18, União, estados, Distrito Federal e municípios são “todos autônomos, nos termos desta Constituição”.",
            sources: ["pnap-ciencia-politica", "cf88-art18"],
          },
          {
            type: "paragraph",
            text: "O art. 1º descreve a República como formada pela “união indissolúvel dos Estados e Municípios e do Distrito Federal”, e o art. 60, § 4º, I, impede que seja votada proposta de emenda tendente a abolir a forma federativa de Estado.",
            sources: ["cf88-art1", "cf88-art60"],
          },
          { type: "heading", text: "Uma federação de três níveis" },
          {
            type: "paragraph",
            text: "Segundo Coelho (2014), a Constituição de 1988 elevou os municípios e o Distrito Federal à categoria de membros da federação, antes restrita à União e aos estados, e criou uma federação sui generis, isto é, singular, composta por três entes federativos. Coelho e Salles (2015) chamam o arranjo de “triplo federalismo, tal qual o modelo belga”. Na leitura de Souza (1996) apresentada pelos autores, o federalismo brasileiro sempre teve como motivação acomodar demandas de elites com objetivos conflitantes e foi também um meio de amortecer as disparidades regionais.",
            sources: ["pnap-estado-governo-mercado", "pnap-ciencia-politica"],
          },
          {
            type: "comparison",
            title: "Como cada ente se organiza",
            intro: "Os quadros seguem o mesmo roteiro: norma básica, quem governa, quem legisla e quem julga.",
            orderNote: "A ordem segue o Título III da Constituição; não indica hierarquia entre os entes.",
            items: [
              {
                label: "União",
                heading: "Esfera federal",
                text: "Norma básica: a Constituição Federal. Quem governa: o presidente da República. Quem legisla: o Congresso Nacional. Quem julga: os tribunais federais, segundo o quadro de Coelho e Salles (2015).",
                sources: ["pnap-ciencia-politica"],
              },
              {
                label: "Estados",
                heading: "Esfera estadual",
                text: "Norma básica: as Constituições e leis que adotarem, observados os princípios da Constituição Federal (art. 25). Quem governa: o governador. Quem legisla: a Assembleia Legislativa. Quem julga: os tribunais estaduais. Detalhe: cabem aos estados as competências que a Constituição não lhes veda (art. 25, § 1º).",
                sources: ["cf88-art25", "pnap-ciencia-politica"],
              },
              {
                label: "Municípios",
                heading: "Esfera municipal",
                text: "Norma básica: a lei orgânica, votada em dois turnos e aprovada por dois terços da Câmara Municipal (art. 29). Quem governa: o prefeito. Quem legisla: a Câmara Municipal. Quem julga: não há Judiciário municipal; por isso, segundo Coelho e Salles (2015), a autonomia dos municípios é parcial, e eles dependem dos tribunais estaduais.",
                sources: ["cf88-art29", "pnap-ciencia-politica"],
              },
              {
                label: "Distrito Federal",
                heading: "Traços de estado e de município",
                text: "Norma básica: a lei orgânica aprovada pela Câmara Legislativa (art. 32). Divisão: não pode ser dividido em municípios. Competências: recebe as competências legislativas reservadas aos estados e aos municípios (art. 32, § 1º). Quem governa: o governador.",
                sources: ["cf88-art32"],
              },
            ],
          },
          { type: "heading", text: "Autonomia com limites" },
          {
            type: "paragraph",
            text: "Autonomia não significa ausência da União. Na federação, segundo Coelho e Salles (2015), os Poderes federais têm presença ativa dentro dos estados-membros. A Constituição, porém, limita a intervenção: “A União não intervirá nos Estados nem no Distrito Federal, exceto para” os casos que lista, como manter a integridade nacional, garantir o livre exercício dos Poderes nas unidades da federação e assegurar princípios como a autonomia municipal (art. 34). Os estados, por sua vez, têm representação própria na União: o Senado Federal compõe-se de representantes dos estados e do Distrito Federal (art. 46).",
                        sources: ["pnap-ciencia-politica", "cf88-art34", "cf88-art46"],
          },
          {
            type: "example",
            title: "Caso real: uma lei nacional aplicada pelas redes de ensino",
            text: "A Lei 15.100/2025 proibiu o uso de aparelhos eletrônicos portáteis pessoais por estudantes durante a aula, o recreio e os intervalos, em todas as etapas da educação básica, nas escolas públicas e privadas. Segundo o Ministério da Educação, porém, “os estados e municípios, em parceria com as comunidades escolares, serão responsáveis por definir os formatos mais adequados para a implementação da lei”. O decreto que regulamentou a lei determina, segundo o ministério, que as escolas fixem em seus regimentos internos e propostas pedagógicas regras como a forma de guardar os aparelhos e as consequências do descumprimento. O caso mostra a convivência entre uma regra nacional e decisões locais; não indica se a lei é adequada nem mede seus efeitos.",
            sources: ["planalto-lei15100", "senado-norma-lei15100", "mec-sancao-celular", "mec-cne-diretrizes"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Esta lição não trata dos bens de cada ente, dos territórios federais nem das regras de criação de municípios. As listas de competências são tema da próxima lição, “Competências e descentralização”. O caso real descreve a divisão de tarefas segundo o Ministério da Educação; as fontes não informam como cada rede aplicou a lei.",
          },
        ],
        relatedConcepts: [
          {
            term: "Ente federativo",
            explanation:
              "Cada membro da federação. Segundo Coelho (2014), desde 1988 a federação brasileira tem três entes, o federal, o estadual e o municipal, e o Distrito Federal também foi elevado a membro.",
          },
          {
            term: "Lei orgânica",
            explanation: "Norma básica do município e do Distrito Federal, votada em dois turnos e aprovada por dois terços do respectivo Legislativo (arts. 29 e 32).",
          },
          { term: "Intervenção federal", explanation: "Atuação da União em um estado ou no Distrito Federal, admitida pelo art. 34 apenas nos casos que ele lista." },
          {
            term: "Cláusula pétrea",
            explanation: "Limite do art. 60, § 4º: não pode ser votada a proposta de emenda tendente a abolir a forma federativa de Estado.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo o art. 18 da Constituição, como ficam a União, os estados, o Distrito Federal e os municípios?",
            options: [
              { id: "a", text: "Todos são autônomos, nos termos da Constituição." },
              { id: "b", text: "Os municípios são subordinados aos estados, e os estados, à União." },
              { id: "c", text: "Só a União é autônoma; os demais entes executam suas decisões." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 18 diz que esses entes são “todos autônomos, nos termos desta Constituição”. Autonomia não significa ausência de regras: cada ente age dentro do que a Constituição prevê, e a União só pode intervir nos estados nos casos do art. 34. As outras opções descrevem uma subordinação que não aparece no art. 18.",
          },
          {
            id: "q2",
            prompt: "Segundo Coelho e Salles (2015), por que a autonomia dos municípios brasileiros é parcial?",
            options: [
              { id: "a", text: "Porque os prefeitos são nomeados pelos governadores." },
              { id: "b", text: "Porque não existe Poder Judiciário municipal, e os municípios dependem dos tribunais estaduais." },
              { id: "c", text: "Porque os municípios não podem ter leis próprias." },
            ],
            correctOptionId: "b",
            explanation:
              "Para os autores, a autonomia municipal se restringe ao Executivo e ao Legislativo: não há Judiciário municipal, e os municípios dependem dos tribunais estaduais. Os prefeitos não são nomeados por governadores; o art. 29 prevê a eleição de prefeito, vice-prefeito e vereadores. E os municípios têm leis próprias, a começar pela lei orgânica.",
          },
          {
            id: "q3",
            prompt: "Qual afirmação sobre o Distrito Federal está de acordo com o art. 32 da Constituição?",
            options: [
              { id: "a", text: "Ele é dividido em municípios, como os estados." },
              { id: "b", text: "Ele não tem Poder Legislativo próprio." },
              { id: "c", text: "Ele não pode ser dividido em municípios e recebe as competências legislativas de estados e municípios." },
            ],
            correctOptionId: "c",
            explanation:
              "O art. 32 veda a divisão do Distrito Federal em municípios e, no § 1º, atribui a ele as competências legislativas reservadas aos estados e aos municípios. Ele tem Legislativo próprio, a Câmara Legislativa, que aprova sua lei orgânica.",
          },
          {
            id: "q4",
            prompt: "Segundo o Ministério da Educação, quem define os formatos de implementação da Lei 15.100/2025?",
            options: [
              { id: "a", text: "Os estados e municípios, em parceria com as comunidades escolares." },
              { id: "b", text: "Somente o Ministério da Educação, para todo o país." },
              { id: "c", text: "O Supremo Tribunal Federal, caso a caso." },
            ],
            correctOptionId: "a",
            explanation:
              "O MEC informou que estados e municípios, com as comunidades escolares, definiriam os formatos mais adequados de implementação, considerando as particularidades locais. A lei é nacional, mas, segundo o ministério, a forma de aplicá-la não é decidida só por ele. O STF não aparece nas fontes do caso.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a distinção entre Estados unitários e federativos e a definição de autonomia política (p. 29–30), o quadro dos Poderes em cada esfera e a autonomia parcial dos municípios, sem Judiciário próprio (p. 30), a presença ativa da União nos estados-membros (p. 33) e o triplo federalismo e a leitura de Souza (p. 158).",
        },
        {
          key: "cf88-art18",
          supports: "Sustenta que União, estados, Distrito Federal e municípios são todos autônomos, nos termos da Constituição (art. 18, caput).",
        },
        { key: "cf88-art1", supports: "Sustenta que a República é formada pela união indissolúvel dos estados, municípios e Distrito Federal (art. 1º, caput)." },
        { key: "cf88-art60", supports: "Sustenta que não será objeto de deliberação a proposta de emenda tendente a abolir a forma federativa de Estado (art. 60, § 4º, I)." },
        {
          key: "pnap-estado-governo-mercado",
          supports: "Sustenta que a Constituição de 1988 elevou municípios e Distrito Federal a membros da federação, criando uma federação sui generis com três entes federativos (p. 16).",
        },
        {
          key: "cf88-art25",
          supports: "Sustenta que os estados se organizam por suas Constituições e leis, observados os princípios da Constituição (art. 25, caput), e as competências que não lhes são vedadas (art. 25, § 1º).",
        },
        { key: "cf88-art29", supports: "Sustenta que o município se rege por lei orgânica votada em dois turnos e aprovada por dois terços da Câmara Municipal (art. 29, caput) e a eleição de prefeito e vereadores (art. 29, I)." },
        {
          key: "cf88-art32",
          supports: "Sustenta que o Distrito Federal não pode ser dividido em municípios e se rege por lei orgânica (art. 32, caput), com competências legislativas de estados e municípios (§ 1º) e governador eleito (§ 2º).",
        },
        {
          key: "cf88-art34",
          supports: "Sustenta que a União só intervém nos estados e no DF nos casos listados, entre eles manter a integridade nacional, garantir o livre exercício dos Poderes e assegurar a autonomia municipal (art. 34, I, IV e VII, c).",
        },
        { key: "cf88-art46", supports: "Sustenta que o Senado Federal se compõe de representantes dos estados e do Distrito Federal (art. 46, caput)." },
        { key: "planalto-lei15100", supports: "Sustenta a proibição do uso de aparelhos eletrônicos portáteis pessoais por estudantes na aula, no recreio e nos intervalos (art. 2º)." },
        { key: "senado-norma-lei15100", supports: "Sustenta, pela ementa, que a lei vale para os estabelecimentos públicos e privados de ensino da educação básica." },
        {
          key: "mec-sancao-celular",
          supports: "Sustenta que, segundo o MEC, estados e municípios, com as comunidades escolares, definem os formatos de implementação da lei, considerando as particularidades locais.",
        },
        {
          key: "mec-cne-diretrizes",
          supports: "Sustenta que, segundo o MEC, o decreto determina que as escolas estabeleçam em regimentos e propostas pedagógicas regras como a guarda dos aparelhos e as consequências do descumprimento.",
        },
      ],
    },
    {
      slug: "competencias-e-descentralizacao",
      number: 6,
      title: "Competências e descentralização",
      objective: "Distinguir os tipos de competência previstos na Constituição e relacioná-los à descentralização descrita por Coelho e Salles (2015).",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição mostra como a Constituição distribui tarefas e o poder de fazer leis entre União, estados, Distrito Federal e municípios e como essa divisão funcionou depois de 1988, segundo Coelho e Salles (2015). Um caso de 2025 mostra competências em disputa no STF. O texto apresenta regras e leituras; não indica qual arranjo é melhor.",
        blocks: [
          { type: "heading", text: "Quem pode fazer o quê" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) apontam, entre as novidades da federação, um ordenamento com esferas de governo autônomas, “regido por uma constituição que determina a distribuição das competências entre a União e os Estados-membros”. Nesta lição, competência é a atribuição que a Constituição dá a um ente, seja para executar uma tarefa, seja para fazer leis sobre um assunto.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "comparison",
            title: "Quatro listas de competências",
            orderNote: "A ordem segue a numeração dos artigos; não indica importância.",
            items: [
              {
                label: "Art. 21",
                heading: "Tarefas da União",
                text: "Quem: a União. O que diz: “Compete à União” uma lista de tarefas. Exemplos: manter relações com Estados estrangeiros, assegurar a defesa nacional, emitir moeda e organizar e fiscalizar a proteção de dados pessoais.",
                sources: ["cf88-art21"],
              },
              {
                label: "Art. 22",
                heading: "Leis que só a União faz",
                text: "Quem: a União, privativamente. O que diz: só ela legisla sobre certas matérias. Exemplos: direito civil, penal, eleitoral e do trabalho, trânsito e transporte e diretrizes e bases da educação nacional. Ressalva: lei complementar pode autorizar os estados a legislar sobre questões específicas dessas matérias.",
                sources: ["cf88-art22"],
              },
              {
                label: "Art. 23",
                heading: "Tarefas comuns a todos",
                text: "Quem: União, estados, Distrito Federal e municípios. O que diz: são competências comuns. Exemplos: cuidar da saúde, proporcionar os meios de acesso à educação, proteger o meio ambiente e combater a poluição. Ressalva: leis complementares fixarão normas para a cooperação entre os entes.",
                sources: ["cf88-art23"],
              },
              {
                label: "Art. 24",
                heading: "Leis feitas em concorrência",
                text: "Quem: União, estados e Distrito Federal. O que diz: legislam concorrentemente. Exemplos: direito tributário, orçamento, proteção do meio ambiente e educação. Regra: a União se limita a estabelecer normas gerais, e os estados suplementam.",
                sources: ["cf88-art24"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "Os municípios aparecem no art. 30: legislam sobre assuntos de interesse local, suplementam a legislação federal e a estadual no que couber, prestam serviços como o transporte coletivo e mantêm programas de educação infantil e de ensino fundamental e serviços de saúde “com a cooperação técnica e financeira da União e do Estado”. Segundo o Senado, na prática os prefeitos administram postos de saúde e Unidades de Pronto Atendimento, e os governadores comandam as polícias militar e civil.",
            sources: ["cf88-art30", "senado-verifica-poder-executivo"],
          },
          { type: "heading", text: "Normas gerais e normas suplementares" },
          {
            type: "paragraph",
            text: "Na competência concorrente, a União estabelece normas gerais, o que não exclui a competência suplementar dos estados. Sem lei federal sobre normas gerais, os estados exercem a competência legislativa plena, para atender a suas peculiaridades. Se depois surgir lei federal sobre normas gerais, ela “suspende a eficácia da lei estadual, no que lhe for contrário” (art. 24, §§ 1º a 4º).",
            sources: ["cf88-art24"],
          },
          {
            type: "example",
            title: "Situação hipotética: uma lei ambiental em Serra Clara",
            text: "O estado fictício de Serra Clara quer criar regras próprias de controle da poluição, tema de competência concorrente (art. 24, VI). Se já existe lei federal com normas gerais, o estado pode suplementá-la. Se não existe, pode legislar de forma plena; mas, se uma lei federal sobre normas gerais vier depois, os trechos estaduais contrários a ela ficam com a eficácia suspensa. O município de Vale Alto pode legislar sobre assuntos de interesse local e suplementar as leis federal e estadual no que couber (art. 30, I e II). O exemplo mostra como cada regra organiza a pergunta; não indica se uma lei concreta respeitou esses limites.",
            sources: ["cf88-art24", "cf88-art30"],
          },
          { type: "heading", text: "A descentralização depois de 1988" },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), a década de 1980 assistiu a um movimento de descentralização, mais especificamente de municipalização, ligado à luta pela democracia. Os autores registram que ele foi defendido tanto pela direita, com o argumento da falência do Estado de bem-estar social, quanto pela esquerda, para a qual o poder exercido mais perto do cidadão é mais fácil de controlar. Os municípios nunca tinham tido tantos recursos e tanta autonomia, mas receberam também mais atribuições, o que penalizou os de menor capacidade administrativa.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "A Constituição também estabeleceu competências partilhadas, como saúde, educação e meio ambiente. Para os autores, uma consequência negativa foi a diluição de responsabilidades: “o cidadão passou a não saber a quem dirigir suas reivindicações”. Eles registram ainda a disputa entre municípios por investimentos, que Melo (1996) chamou de hobbesianismo municipal, e, nos anos 1990, a vinculação de parte das receitas de estados e municípios à saúde e à educação básica. Na leitura de Arretche (1996) apresentada pelos autores, a democracia depende menos da escala de governo e mais da natureza das instituições, e a descentralização exige intervenções seletivas do governo central.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Caso real: competências no licenciamento ambiental" },
          {
            type: "example",
            title: "Caso real: a Lei Geral do Licenciamento Ambiental no STF",
            text: "A Lei 15.190/2025 estabelece normas gerais para o licenciamento ambiental e se aplica aos órgãos da União, dos estados, do Distrito Federal e dos municípios, observadas as atribuições da Lei Complementar 140/2011. Ao sancioná-la, o governo vetou dispositivos que transferiam, “de forma ampla”, aos estados e ao Distrito Federal a definição de parâmetros e critérios para licenciamentos. O Congresso derrubou vetos, e, segundo a Agência Senado, os trechos originalmente aprovados “dão certa autonomia aos entes federativos com relação às diretrizes ambientais da União”. Na ADI 7916, a Rede Sustentabilidade e uma associação de órgãos municipais de meio ambiente argumentam que a lei tenta mudar, por lei ordinária, o regime de competências para o licenciamento, que só lei complementar poderia alterar. O caso mostra competências em disputa entre Poderes e entes; não antecipa o julgamento.",
            sources: ["planalto-lei15190", "agsenado-lgla-sancao", "agsenado-lgla-vetos-derrubados", "stf-adis-lgla"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os trechos dos arts. 21 a 24 e 30 não esgotam esses artigos, e a Lei Complementar 140/2011 não está no acervo. Os autores citados por Coelho e Salles (2015), como Souza, Melo e Arretche, aparecem aqui pelo resumo deles. As fontes não trazem valores atuais de repasses entre os entes.",
          },
        ],
        relatedConcepts: [
          {
            term: "Competência concorrente",
            explanation: "Pelo art. 24, União, estados e Distrito Federal legislam sobre os mesmos temas; a União fixa normas gerais, e os estados suplementam.",
          },
          { term: "Competência comum", explanation: "Tarefa atribuída a todos os entes ao mesmo tempo, como cuidar da saúde e proteger o meio ambiente (art. 23)." },
          {
            term: "Descentralização",
            explanation:
              "Segundo Coelho e Salles (2015), movimento de transferência de recursos e atribuições aos entes subnacionais, que no Brasil dos anos 1980 assumiu a forma de municipalização.",
          },
          {
            term: "Hobbesianismo municipal",
            explanation: "Nome dado por Melo (1996), segundo Coelho e Salles (2015), à disputa entre municípios por investimentos industriais, com benefícios fiscais e isenções tributárias.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Na competência concorrente do art. 24, qual é o papel da União?",
            options: [
              { id: "a", text: "Legislar sozinha sobre o tema, sem participação dos estados." },
              { id: "b", text: "Estabelecer normas gerais, sem excluir a competência suplementar dos estados." },
              { id: "c", text: "Apenas executar as leis aprovadas pelos estados." },
            ],
            correctOptionId: "b",
            explanation:
              "Pelo art. 24, §§ 1º e 2º, a competência da União se limita às normas gerais, e isso não exclui a competência suplementar dos estados. Legislar sozinha é o caso das matérias do art. 22, de competência privativa da União. E a União não se limita a executar leis estaduais: edita as normas gerais, que suspendem a eficácia da lei estadual contrária (§ 4º).",
          },
          {
            id: "q2",
            prompt: "Segundo Coelho e Salles (2015), qual foi uma consequência negativa das competências partilhadas?",
            options: [
              { id: "a", text: "O fim da autonomia dos municípios." },
              { id: "b", text: "A extinção dos fundos de participação de estados e municípios." },
              { id: "c", text: "A diluição de responsabilidades: o cidadão passou a não saber a quem dirigir suas reivindicações." },
            ],
            correctOptionId: "c",
            explanation:
              "Os autores apontam a diluição de responsabilidades e acrescentam que faltam mecanismos que estimulem a cooperação entre os entes. Eles não falam em fim da autonomia municipal: registram que os municípios nunca tinham tido tantos recursos e tanta autonomia. E os fundos de participação não foram extintos; segundo os autores, os recursos destinados aos municípios foram ampliados.",
          },
          {
            id: "q3",
            prompt: "Na leitura de Arretche (1996) apresentada por Coelho e Salles (2015), do que depende principalmente a concretização da democracia?",
            options: [
              { id: "a", text: "Da natureza das instituições que processam as decisões, mais do que da escala de governo." },
              { id: "b", text: "Da transferência de todas as políticas para os municípios." },
              { id: "c", text: "Da centralização de todas as decisões no governo federal." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo os autores, Arretche conclui que a democracia depende menos da escala ou do nível de governo e mais da natureza das instituições que processam as decisões. Por isso, municipalizar tudo não é a condição principal. E a autora também não defende centralizar tudo: sustenta que a descentralização exige intervenções seletivas do governo central para corrigir rumos.",
          },
          {
            id: "q4",
            prompt: "O que argumentam os autores da ADI 7916 sobre a Lei 15.190/2025, segundo o STF?",
            options: [
              { id: "a", text: "Que a lei deveria ter sido aprovada por plebiscito." },
              { id: "b", text: "Que o licenciamento ambiental cabe apenas aos municípios." },
              { id: "c", text: "Que o regime de competências federativas para o licenciamento só poderia mudar por lei complementar." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo o STF, a Rede Sustentabilidade e a Anamma sustentam que a lei pretende modificar por lei ordinária o regime de competências disciplinado na Lei Complementar 140/2011, o que exigiria lei complementar. A notícia não menciona plebiscito. E a própria Lei 15.190/2025 se aplica a órgãos da União, dos estados, do Distrito Federal e dos municípios; o argumento não é o de uma competência apenas municipal.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a distribuição constitucional de competências como novidade da federação (p. 32), a descentralização e a municipalização dos anos 1980 e seus defensores à direita e à esquerda (p. 158–159), o aumento de recursos e de atribuições dos municípios (p. 159), as competências partilhadas e a diluição de responsabilidades (p. 160–161), a vinculação de receitas nos anos 1990 (p. 161), o hobbesianismo municipal segundo Melo (p. 164) e a leitura de Arretche (p. 165–166).",
        },
        {
          key: "cf88-art21",
          supports: "Sustenta as tarefas da União citadas: relações com Estados estrangeiros e defesa nacional (art. 21, I e III), emissão de moeda (VII) e proteção de dados pessoais (XXVI).",
        },
        {
          key: "cf88-art22",
          supports:
            "Sustenta a competência privativa da União para legislar sobre direito civil, penal, eleitoral e do trabalho (art. 22, I), trânsito e transporte (XI) e diretrizes e bases da educação (XXIV), e a autorização aos estados por lei complementar (parágrafo único).",
        },
        {
          key: "cf88-art23",
          supports: "Sustenta as competências comuns de cuidar da saúde (art. 23, II), dar acesso à educação (V) e proteger o meio ambiente (VI) e as leis complementares de cooperação (parágrafo único).",
        },
        {
          key: "cf88-art24",
          supports: "Sustenta a competência legislativa concorrente sobre direito tributário, orçamento, meio ambiente e educação (art. 24, I, II, VI e IX) e as regras de normas gerais, suplementação e competência plena (§§ 1º a 4º).",
        },
        {
          key: "cf88-art30",
          supports: "Sustenta as competências dos municípios de legislar sobre interesse local e suplementar leis (art. 30, I e II), prestar o transporte coletivo (V) e manter educação e saúde com cooperação da União e do estado (VI e VII).",
        },
        {
          key: "senado-verifica-poder-executivo",
          supports: "Sustenta que governadores comandam as polícias militar e civil e que prefeitos administram postos de saúde e Unidades de Pronto Atendimento.",
        },
        {
          key: "planalto-lei15190",
          supports: "Sustenta que a lei estabelece normas gerais para o licenciamento (art. 1º, caput) e se aplica aos órgãos dos quatro entes, observada a Lei Complementar 140/2011 (art. 1º, § 1º).",
        },
        {
          key: "agsenado-lgla-sancao",
          supports: "Sustenta o veto aos dispositivos que transferiam de forma ampla aos estados e ao Distrito Federal a definição de parâmetros e critérios para licenciamentos.",
        },
        {
          key: "agsenado-lgla-vetos-derrubados",
          supports: "Sustenta a derrubada de vetos pelo Congresso e que os trechos originalmente aprovados dão certa autonomia aos entes federativos em relação às diretrizes ambientais da União.",
        },
        {
          key: "stf-adis-lgla",
          supports:
            "Sustenta o argumento da ADI 7916, da Rede Sustentabilidade e da Anamma, de que o regime de competências para o licenciamento só poderia mudar por lei complementar, e que os vetos a dispositivos sobre competências foram derrubados.",
        },
      ],
    },
  ],
};
