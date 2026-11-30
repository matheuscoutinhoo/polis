import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloConservadorismos: SeedModule = {
  slug: "conservadorismos",
  number: 6,
  title: "Conservadorismos",
  summary:
    "Os conservadorismos segundo as fontes do acervo: a continuidade e a reforma na definição de João Camilo de Oliveira Torres, as posições vizinhas à corrente, a leitura de Burke, o conservadorismo brasileiro inicial e o Partido Conservador do Império. O módulo termina com o lugar que os livros didáticos dão à corrente entre as ideologias, os partidos e o eixo esquerda-direita.",
  area: "IDEIAS",
  stage: "PERSPECTIVES",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "tradicao-e-continuidade",
      number: 1,
      title: "Conservadorismos: continuidade e reforma",
      objective: "Identificar como João Camilo de Oliveira Torres define o conservadorismo e como relaciona continuidade histórica e reforma.",
      minutes: 6,
      currentKeys: ["conservadorismos"],
      reviewedOn: DEEPENED_ON,
      previous: { module: "liberalismos-e-conservadorismos", lesson: "conservadorismos" },
      content: {
        intro:
          "Esta lição apresenta a definição de conservadorismo proposta por João Camilo de Oliveira Torres no livro Os construtores do Império, republicado pela Câmara dos Deputados em 2017, e uma leitura próxima de Guilherme Defina (2023). O foco é a ideia de continuidade e o modo como o autor descreve a atitude conservadora diante das reformas. O plural do título indica que as fontes registram variações da corrente, tratadas nas próximas lições. A lição descreve essas ideias, sem avaliar se são certas ou erradas.",
        blocks: [
          { type: "heading", text: "Uma definição de autor" },
          {
            type: "paragraph",
            text: "Torres (2017) começa reconhecendo a dificuldade: para ele, não é fácil definir o conservadorismo, “antes um ‘estado de espírito’ do que um sistema racionalmente fundado” (p. 23). O autor lembra que outros estudiosos tentaram descrever a corrente em listas de itens — Russell Kirk, por exemplo, em seis pontos, entre eles o tradicionalismo e a distinção entre mudança e reforma — e então propõe a sua própria definição. O livro foi escrito na década de 1960: o prefácio é datado de 1963 (p. 22).",
            sources: ["camara-bd-torres-construtores-imperio"],
          },
          {
            type: "definition",
            term: "Conservadorismo",
            text: "Na definição de Torres (2017, p. 23), posição política que reconhece que a existência das comunidades está sujeita a determinadas condições e que as mudanças sociais, para serem justas e válidas, não podem quebrar a continuidade entre o passado e o futuro. A mesma formulação aparece na descrição da obra na Biblioteca Digital da Câmara e é citada por Defina (2023, p. 304).",
            sources: ["camara-bd-torres-construtores-imperio", "ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "quote",
            text: "o traço mais característico da psicologia conservadora consiste, exatamente, no fato de que não considera viáveis as transformações e mudanças feitas sem o sentido da continuidade histórica",
            sourceKey: "camara-bd-torres-construtores-imperio",
            locator: "p. 23",
          },
          { type: "heading", text: "Conservar reformando" },
          {
            type: "paragraph",
            text: "A definição não rejeita a mudança; ela impõe uma condição. Torres explica que o conservador considera impraticáveis as reformas fundadas unicamente na vontade humana, sem respeito às condições preexistentes, e admite reformar “por meio de um processo de cautelosa adaptação do existente às novas condições” (p. 23). Diante das reformas, escreve o autor, “O princípio central é: somente podemos conservar reformando.” (p. 25). Segundo ele, os conservadores, habitualmente, não começam as reformas; em casos especiais, quando uma reforma se impõe para evitar a revolução, podem tomar a iniciativa e, feita a reforma, costumam aceitá-la e adaptá-la às condições existentes (p. 25).",
            sources: ["camara-bd-torres-construtores-imperio"],
          },
          {
            type: "paragraph",
            text: "Torres resume esse estilo reformista em duas notas. A primeira: que a reforma seja verdadeira, isto é, que altere algo que já existe sem modificá-lo em suas estruturas essenciais; como exemplos, ele cita a passagem das monarquias absolutas a parlamentares e a incorporação de reformas sociais ao Estado liberal de direito (p. 25–26). A segunda: que as reformas obedeçam aos princípios tradicionais, “não quebrando a continuidade entre o passado, o presente e o futuro” (p. 26). Dessa ênfase na mudança cautelosa, segundo o autor, vem o apego dos conservadores aos regimes mistos e às soluções de compromisso, resumido no provérbio que ele chama de conservador por excelência: devagar e sempre (p. 26–27).",
            sources: ["camara-bd-torres-construtores-imperio"],
          },
          { type: "heading", text: "Para que serve o conservadorismo, segundo Torres" },
          {
            type: "paragraph",
            text: "Na parte sobre os fins do conservadorismo, Torres atribui à corrente uma função de estabilização: impedir que as transformações façam o vagão saltar fora dos trilhos (p. 29). Para ele, “o conservadorismo não procura deter as reformas ou impedir as transformações, mas dar-lhes um tom moderado e tranquilo, acomodá-las às condições gerais da sociedade, naturalizá-las, em suma.” (p. 29). O autor recorre à distinção de Bertrand de Jouvenel entre o dux, o líder que comanda as transformações, e o rex, que as consagra, e conclui que os conservadores fazem o povo se acostumar com as reformas feitas por outros, tirando-lhes o tom de novidade agressiva (p. 29–30).",
            sources: ["camara-bd-torres-construtores-imperio"],
          },
          {
            type: "paragraph",
            text: "Defina (2023) chega a uma leitura próxima. Para ele, o pensamento conservador “age objetivando conciliar as condições de manutenção de determinadas tradições e costumes do passado com as exigências da mudança histórica” (p. 296) e, por isso, não nega nem pretende rejeitar a mudança. As lições sobre Burke e sobre o conservadorismo brasileiro mostram como o mesmo autor compara as formas que essa ideia assumiu na Europa e no Brasil.",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "example",
            title: "Situação hipotética: a reforma do mercado municipal de Serra Clara",
            text: "Na cidade fictícia de Serra Clara, o prédio centenário do mercado municipal precisa de obras. Uma proposta demole o prédio e constrói outro, com novo uso; outra reforma por etapas, troca a parte elétrica e mantém as bancas e a feira de sábado. Com as duas notas de Torres, as perguntas seriam: a mudança altera as estruturas essenciais do mercado ou o adapta às novas condições? Ela mantém a continuidade entre o passado, o presente e o futuro da cidade? E, com a distinção entre dux e rex, quem propõe a mudança e quem a consagra depois de feita? Nenhuma dessas perguntas proíbe a obra. O exemplo mostra como os conceitos organizam a discussão; não indica qual proposta é a certa.",
            sources: ["camara-bd-torres-construtores-imperio"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As definições desta lição são de Torres, que no prefácio declara: “Comecei liberal; o livro saiu conservador” (p. 19). São, portanto, a leitura de um simpatizante da corrente, escrita na década de 1960. As obras de Kirk e de Jouvenel, que ele menciona, não estão no acervo, nem críticas ao conservadorismo feitas por autores de outras correntes. A leitura de Defina (2023) vem de um artigo de autor em formação de graduação.",
          },
        ],
        relatedConcepts: [
          {
            term: "Continuidade histórica",
            explanation: "Segundo Torres (2017), o sentido que as mudanças precisam preservar para serem viáveis: a ligação entre o passado, o presente e o futuro de uma comunidade.",
          },
          {
            term: "Reforma",
            explanation: "Para Torres (2017), alteração de algo que já existe sem modificar suas estruturas essenciais, feita por cautelosa adaptação às novas condições; o autor a contrapõe à revolução.",
          },
          {
            term: "Dux e rex",
            explanation: "Distinção de Bertrand de Jouvenel citada por Torres (2017): o dux comanda as transformações; o rex as consagra. Torres atribui ao conservadorismo o papel de consagrar as reformas.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Na definição de Torres (2017), que condição as mudanças sociais precisam cumprir para serem justas e válidas?",
            options: [
              { id: "a", text: "Romper com as instituições anteriores para começar de novo." },
              { id: "b", text: "Não quebrar a continuidade entre o passado e o futuro." },
              { id: "c", text: "Nenhuma, porque toda mudança social é rejeitada." },
            ],
            correctOptionId: "b",
            explanation:
              "Torres define o conservadorismo pela exigência de que as mudanças não quebrem a continuidade entre o passado e o futuro. A alternativa a descreve justamente a ruptura que essa condição recusa, e a c contradiz o autor, que admite reformas e afirma que só se conserva reformando.",
          },
          {
            id: "q2",
            prompt: "Segundo Torres, como os conservadores costumam se posicionar diante das reformas?",
            options: [
              { id: "a", text: "Habitualmente não as começam, mas podem tomar a iniciativa para evitar uma revolução e, feita a reforma, a aceitam e a adaptam." },
              { id: "b", text: "Tomam sempre a iniciativa de todas as reformas." },
              { id: "c", text: "Recusam qualquer reforma, mesmo depois de aprovada." },
            ],
            correctOptionId: "a",
            explanation:
              "O autor escreve que os conservadores, habitualmente, não começam as reformas, mas podem tomar a iniciativa quando a reforma evita uma revolução e, depois, a aceitam e a consagram. A alternativa b contraria esse hábito descrito por ele; a c descreve a recusa de toda mudança, que Torres associa ao imobilismo, tema da próxima lição.",
          },
          {
            id: "q3",
            prompt: "Usando a distinção de Jouvenel citada por Torres, que papel o autor atribui ao conservadorismo?",
            options: [
              { id: "a", text: "O do dux, que comanda as transformações." },
              { id: "b", text: "O de impedir qualquer transformação." },
              { id: "c", text: "O do rex, que consagra e naturaliza as reformas feitas por outros." },
            ],
            correctOptionId: "c",
            explanation:
              "Para Torres, o dux comanda as transformações e o rex as consagra; a função do conservadorismo seria consagrar e naturalizar as reformas que outros fazem. A alternativa a inverte os papéis, e a b contraria a afirmação do autor de que o conservadorismo não procura deter as reformas.",
          },
          {
            id: "q4",
            prompt: "No exemplo do mercado de Serra Clara, o que as duas notas de Torres permitem fazer?",
            options: [
              { id: "a", text: "Proibir qualquer obra no prédio." },
              { id: "b", text: "Perguntar se a obra preserva as estruturas essenciais e a continuidade, sem decidir sozinhas qual proposta adotar." },
              { id: "c", text: "Concluir que a demolição é sempre a melhor escolha." },
            ],
            correctOptionId: "b",
            explanation:
              "As notas servem para formular perguntas: a mudança altera as estruturas essenciais? Mantém a continuidade entre passado, presente e futuro? Elas não proíbem a obra, como sugere a alternativa a, nem escolhem a demolição, como afirma a c.",
          },
        ],
      },
      sources: [
        {
          key: "camara-bd-torres-construtores-imperio",
          supports:
            "Sustenta a dificuldade de definir o conservadorismo, a menção a Kirk, a definição do autor e a citação literal sobre a continuidade histórica (p. 23); a reforma por cautelosa adaptação (p. 23); o princípio de conservar reformando e a atitude dos conservadores diante das reformas (p. 25); as duas notas do estilo reformista, os regimes mistos e o provérbio devagar e sempre (p. 25–27); a função de naturalizar as reformas e a distinção entre dux e rex (p. 29–30); a data do prefácio (p. 22) e a declaração do autor sobre sua posição (p. 19). A mesma definição consta da descrição da obra na Biblioteca Digital da Câmara.",
        },
        {
          key: "ufmg-temporalidades-pensamento-conservador",
          supports:
            "Sustenta, como interpretação do autor, que o pensamento conservador procura conciliar a manutenção de tradições com as exigências da mudança histórica (p. 296) e que o artigo cita a definição de Torres (p. 304); pela página do artigo, que o autor estava em formação de graduação.",
        },
      ],
    },
    {
      slug: "conservadorismo-e-posicoes-vizinhas",
      number: 2,
      title: "Conservadorismo e posições vizinhas: imobilismo, reação e progresso",
      objective: "Comparar o conservadorismo com o imobilismo, o reacionarismo e o progressismo, segundo a classificação de Torres (2017) e a leitura de Defina (2023).",
      minutes: 6,
      currentKeys: ["conservadorismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição mostra como Torres (2017) distingue o conservadorismo de posições que considera aparentadas ou opostas — o imobilismo, o reacionarismo e o progressismo — e como Defina (2023) situa a corrente entre as ideologias da modernidade. A classificação é dos autores e usa termos deles; a lição a reproduz para explicá-la, não para adotá-la.",
        blocks: [
          { type: "heading", text: "O conservadorismo entre as ideologias modernas" },
          {
            type: "paragraph",
            text: "Defina (2023) parte da noção de ideologia, que resume como “um conjunto da estrutura da consciência de um grupo social e seu estilo de pensamento” (p. 288). Para o autor, assim como o socialismo e o liberalismo, o conservadorismo nasceu na modernidade como reação às mudanças sociais, econômicas, políticas e culturais orientadas pelo Iluminismo europeu (p. 291). Ele cita, por meio de outros autores, o sociólogo Karl Mannheim, para quem o conservadorismo moderno “surge como movimento consciente de oposição ao movimento ‘progressista’, ou ao pensamento liberal-burguês” (p. 291). Nessa leitura, a corrente se define em relação a outras.",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          { type: "heading", text: "Quatro atitudes diante do tempo" },
          {
            type: "paragraph",
            text: "Torres (2017) registra que há autores que distinguem várias modalidades de conservadorismo, mas prefere outro caminho: distinguir a corrente das posições que lhe são aparentadas (p. 23–24). O critério é a atitude diante do tempo e, sobretudo, diante das reformas (p. 25). O quadro abaixo resume a classificação do autor, com as imagens que ele usa.",
            sources: ["camara-bd-torres-construtores-imperio"],
          },
          {
            type: "comparison",
            title: "Quatro atitudes diante do tempo, segundo Torres",
            intro: "Cada quadro segue o mesmo roteiro: como a posição vê o tempo e o que faz diante das reformas.",
            orderNote: "A ordem segue a exposição de Torres (2017); não indica preferência.",
            items: [
              {
                label: "Imobilismo",
                heading: "Nada deve mudar",
                text: "Diante do tempo: nega o tempo e reage a qualquer mudança, mesmo para melhor ou inócua (p. 24). Diante das reformas: nada quer reformar; Torres usa a imagem da casa em ruínas que deve ficar como está porque abrigou a infância (p. 25).",
                sources: ["camara-bd-torres-construtores-imperio"],
              },
              {
                label: "Reacionarismo",
                heading: "O tempo deve voltar",
                text: "Diante do tempo: também nega o tempo, de modo mais radical, pois pretende que ele reflua; nas palavras do autor, “quer que o rio volte à fonte, que a árvore retorne à condição de semente” (p. 24). Diante das reformas: condena as transformações de uma época recente; Torres usa a imagem de quem construiria um castelo medieval em Brasília (p. 24–25).",
                sources: ["camara-bd-torres-construtores-imperio"],
              },
              {
                label: "Conservadorismo",
                heading: "Passado e futuro",
                text: "Diante do tempo: “O conservador reconhece o tempo, mas como sendo passado e futuro.” (p. 24); não nega o passado nem o futuro. Diante das reformas: só se conserva reformando; para o autor, o novo poderá ser bom se não diferir do velho (p. 24–25).",
                sources: ["camara-bd-torres-construtores-imperio"],
              },
              {
                label: "Progressismo",
                heading: "O novo é sempre bom",
                text: "Diante do tempo: acredita que a história realiza, automaticamente, um progresso continuado, e que o novo é sempre bom (p. 24). Diante das reformas: em sua forma aguda, que Torres chama de revolucionarismo, quer destruir tudo e começar de novo; progressistas e revolucionários, diz ele, nada querem conservar (p. 25).",
                sources: ["camara-bd-torres-construtores-imperio"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "Torres também agrupa essas posições de outro modo. Para ele, imobilismo, reacionarismo e revolucionarismo seriam posições anti-históricas, enquanto o conservadorismo e o progressismo, que chama de irmãos, admitem que a história é continuidade (p. 27). Na formulação do autor, “A posição autenticamente conservadora é integralmente histórica”, em contraste com o imobilismo, que nega a transição, o reacionarismo, que pretende negar a irreversibilidade da história, e o revolucionarismo, que “postula um futuro construído no vazio” (p. 27). Os adjetivos, como autêntico e verdadeiro, são do autor.",
            sources: ["camara-bd-torres-construtores-imperio"],
          },
          { type: "heading", text: "Outras distinções nas fontes" },
          {
            type: "paragraph",
            text: "Defina (2023) traça distinções semelhantes. Ao comentar Burke, afirma que o pensamento conservador “comporta a mudança em seu bojo, diferentemente, por exemplo, dos pensamentos reacionário e tradicionalista, que possuem sustentações doutrinárias distintas” (p. 293). Sobre o tempo, contrasta, com base em Bernardo Ricupero, o pensamento progressista, que “se refere ao presente como o início do futuro”, e o conservador, que supõe o futuro “como o mais avançado estágio alcançado pelo passado” (p. 296). Torres e Defina coincidem num ponto: nenhum dos dois descreve o conservadorismo como recusa de toda mudança.",
            sources: ["ufmg-temporalidades-pensamento-conservador", "camara-bd-torres-construtores-imperio"],
          },
          {
            type: "example",
            title: "Situação hipotética: a estação desativada de Vale do Sabiá",
            text: "Na cidade fictícia de Vale do Sabiá, uma estação de trem desativada divide a Câmara Municipal. Uma vereadora quer deixar o prédio exatamente como está, sem obra alguma; outro quer reabrir a linha com os horários e os vagões de décadas atrás; um terceiro quer restaurar a estação, manter a fachada e instalar ali uma biblioteca; um quarto quer demolir tudo e erguer um edifício moderno. A classificação de Torres permite nomear cada atitude diante do tempo — imobilista, reacionária, conservadora e revolucionária, nos termos do autor —, mas não diz qual proposta atende melhor à cidade, nem se as pessoas reais se encaixam inteiramente em um só tipo. O exemplo mostra como a classificação organiza o debate; não indica qual resposta é a certa.",
            sources: ["camara-bd-torres-construtores-imperio"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A classificação em quatro posições é de Torres, que escreve como simpatizante dos conservadores e usa adjetivos valorativos, como autêntico e verdadeiro. O acervo não traz a descrição que progressistas, reacionários ou revolucionários fariam de si mesmos. Mannheim e Ricupero aparecem apenas citados por Defina, e suas obras não estão no acervo.",
          },
        ],
        relatedConcepts: [
          {
            term: "Ideologia",
            explanation: "Segundo Defina (2023), estrutura da consciência de um grupo social e seu estilo de pensamento, sempre ligada ao momento histórico em que surgiu.",
          },
          {
            term: "Imobilismo",
            explanation: "Na classificação de Torres (2017), posição que não aceita qualquer mudança e pretende que a situação atual se mantenha sem modificação.",
          },
          {
            term: "Reacionarismo",
            explanation: "Na classificação de Torres (2017), posição que nega o tempo de modo mais radical que o imobilismo, pois pretende que ele reflua e condena as transformações de uma época recente.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Na classificação de Torres (2017), o que distingue o reacionário do imobilista?",
            options: [
              { id: "a", text: "O reacionário aceita reformas lentas; o imobilista, reformas rápidas." },
              { id: "b", text: "O reacionário quer que o tempo reflua; o imobilista quer que nada mude." },
              { id: "c", text: "Os dois admitem que a história é continuidade." },
            ],
            correctOptionId: "b",
            explanation:
              "Para Torres, os dois negam o tempo, mas o reacionário o faz de modo mais radical, querendo que o rio volte à fonte, enquanto o imobilista quer manter tudo como está. A alternativa a atribui a eles uma aceitação de reformas que o autor não descreve, e a c corresponde ao que ele diz do conservadorismo e do progressismo, não dessas duas posições.",
          },
          {
            id: "q2",
            prompt: "Segundo Defina (2023), como o conservadorismo surgiu?",
            options: [
              { id: "a", text: "Na modernidade, como reação às mudanças orientadas pelo Iluminismo europeu, assim como o socialismo e o liberalismo." },
              { id: "b", text: "Na Antiguidade, antes do surgimento das ideologias." },
              { id: "c", text: "No século XX, como reação ao Estado de bem-estar social." },
            ],
            correctOptionId: "a",
            explanation:
              "Defina afirma que, do mesmo modo que o socialismo e o liberalismo, o conservadorismo teve sua gênese na modernidade como reação às mudanças orientadas pelo Iluminismo. As alternativas b e c situam a corrente em épocas que o autor não indica; o Estado de bem-estar social é tema do módulo Social-democracia.",
          },
          {
            id: "q3",
            prompt: "Em Vale do Sabiá, qual proposta corresponde à atitude que Torres chama de conservadora?",
            options: [
              { id: "a", text: "Deixar o prédio exatamente como está." },
              { id: "b", text: "Demolir a estação e erguer um edifício moderno." },
              { id: "c", text: "Restaurar a estação, manter a fachada e dar-lhe um novo uso." },
            ],
            correctOptionId: "c",
            explanation:
              "Para Torres, o conservador admite reformar, adaptando o existente às novas condições sem romper a continuidade. Deixar tudo como está, alternativa a, corresponde ao imobilismo; demolir para começar de novo, alternativa b, ao revolucionarismo, forma aguda do progressismo na classificação do autor. A classificação nomeia atitudes; não diz qual proposta é melhor.",
          },
          {
            id: "q4",
            prompt: "Que distinção Defina (2023) faz entre o pensamento conservador e os pensamentos reacionário e tradicionalista?",
            options: [
              { id: "a", text: "Os três rejeitam qualquer mudança." },
              { id: "b", text: "O pensamento conservador comporta a mudança; os outros dois têm sustentações doutrinárias distintas." },
              { id: "c", text: "Os três são nomes diferentes para a mesma corrente." },
            ],
            correctOptionId: "b",
            explanation:
              "Defina escreve que o pensamento conservador comporta a mudança em seu bojo, diferentemente dos pensamentos reacionário e tradicionalista, que têm outras bases doutrinárias. Por isso, a alternativa a contraria o autor quanto ao conservadorismo, e a c apaga a distinção que ele faz.",
          },
        ],
      },
      sources: [
        {
          key: "camara-bd-torres-construtores-imperio",
          supports:
            "Sustenta a preferência do autor por distinguir posições aparentadas (p. 23–24); a descrição do imobilismo, do reacionarismo, do conservadorismo e do progressismo, com as citações literais (p. 24–25); a atitude de cada posição diante das reformas e o revolucionarismo como forma aguda do progressismo (p. 25); e a distinção entre posições anti-históricas e históricas, citada literalmente (p. 27).",
        },
        {
          key: "ufmg-temporalidades-pensamento-conservador",
          supports:
            "Sustenta, como interpretação do autor: a noção de ideologia (p. 288); a gênese do conservadorismo na modernidade como reação às mudanças orientadas pelo Iluminismo e a citação de Mannheim (p. 291); a distinção em relação aos pensamentos reacionário e tradicionalista (p. 293); e o contraste, com base em Ricupero, entre as visões progressista e conservadora do tempo (p. 296).",
        },
      ],
    },
    {
      slug: "burke-e-a-revolucao-francesa",
      number: 3,
      title: "Burke e a crítica à Revolução Francesa",
      objective: "Descrever, segundo a leitura de Defina (2023), como Edmund Burke relacionou revolução, tradição e mudança.",
      minutes: 7,
      currentKeys: ["conservadorismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição apresenta Edmund Burke (1729–1797), apontado por Defina (2023) como fundador do pensamento conservador clássico, a partir do artigo desse autor na revista Temporalidades, publicada no portal de periódicos da Universidade Federal de Minas Gerais (UFMG). A obra de Burke não está no acervo: o que se lê aqui é a leitura de Defina, que se apoia em outros comentadores, e uma menção a Burke no livro de Silva Júnior (2014). A lição descreve essas ideias, sem avaliá-las.",
        blocks: [
          { type: "heading", text: "Um livro escrito em 1790" },
          {
            type: "paragraph",
            text: "Segundo Defina (2023), o pensamento conservador europeu surgiu no fim do século XVIII com Reflexões sobre a Revolução na França, de Burke, publicada pela primeira vez em 1790, um ano após o início da Revolução Francesa (1789–1799) (p. 291). A obra reunia cartas que Burke enviou a Charles Dupont, jovem revolucionário francês que lhe pedira uma opinião sobre a revolução (p. 291). Em nota, Defina registra que Burke era então membro do parlamento inglês, filiado ao Partido Whig, que o próprio artigo descreve como liberal (p. 292).",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "definition",
            term: "Conservadorismo clássico",
            text: "Na leitura de Defina (2023), pensamento conservador nascido na Europa com as reflexões de Burke, cujas bases estão na manutenção de determinadas instituições e tradições do passado. O autor o distingue do conservadorismo que se formou no Brasil, tema da próxima lição.",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "quote",
            text: "enquanto Burke fundara as bases do pensamento conservador clássico na manutenção de determinadas instituições e tradições pretéritas",
            sourceKey: "ufmg-temporalidades-pensamento-conservador",
            locator: "Resumo",
          },
          { type: "heading", text: "Duas revoluções comparadas" },
          {
            type: "paragraph",
            text: "Defina explica que Burke traça um paralelo entre a Revolução Francesa e a Revolução Gloriosa inglesa (1688–1689). Segundo o artigo, “A principal crítica de Burke à revolução na França concentra-se, segundo o pensador, na falsa concepção de que essa revolução integrava as virtudes da revolução inglesa de 1688.” (p. 292). A Revolução Gloriosa deu origem ao Bill of Rights, de 1689, que, na leitura citada por Defina, teria garantido a liberdade, a vida e a propriedade dos súditos ingleses contra abusos do absolutismo e estabelecido regras para a sucessão do trono (p. 292). O ponto destacado é que, na Inglaterra, o parlamento jamais anulou o princípio da hereditariedade do poder real, ao contrário do que ocorreu na França (p. 292).",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "paragraph",
            text: "Daí a conclusão de Defina: a coroa inglesa deixou de ser absolutista e passou a ser constitucional, mas manteve a hereditariedade; a declaração de direitos regulou a sucessão e absorveu a mudança sem abandonar a proteção das liberdades (p. 292–293). Por isso, segundo o autor, o pensamento conservador “comporta a mudança em seu bojo” (p. 293). A revolução na França seria de outro tipo. Defina cita o comentador Jamerson Souza, para quem, em Burke, esse tipo insurrecional de revolução “é tomado, de maneira unilateral, como momento de decadência e degradação, no qual a ordem estabelecida é destruída e as tradições, rebaixadas” (p. 293).",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          { type: "heading", text: "Tradição, Common Law e ordem moral" },
          {
            type: "paragraph",
            text: "Outro eixo da leitura de Defina é o Common Law, a lei comum inglesa, que o autor descreve como construída pelos indivíduos ao longo dos séculos “de baixo para cima, isto é, sem a imposição por intermédio do Estado ou de alguma autoridade”, com base em tradições e costumes (p. 293). Para Burke, segundo o artigo, os direitos britânicos se apoiavam nesse patrimônio herdado, o que permitiu à Revolução Gloriosa fazer uma reforma constitucional sobre ele (p. 293).",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "paragraph",
            text: "A mesma lógica aparece em outros pontos do artigo. Burke criticaria relações de troca e monetárias sem regulação moral: na leitura de Defina, elas deveriam estar sujeitas a uma ordem econômica “dependente de uma ordem moral” (p. 294). A sociedade, por sua vez, dependeria de laços de afeto e lealdade formados de baixo para cima, na família, em associações, escolas, instituições religiosas e locais de trabalho; quando é ordenada de cima para baixo, por uma ditadura revolucionária ou por uma burocracia impessoal, esses laços se desfazem (p. 295). Defina cita ainda Roger Scruton: “As tradições sociais importantes não são apenas costumes arbitrários que devem sobreviver ou não no mundo moderno. São formas de conhecimento.” (p. 295).",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          { type: "heading", text: "Burke e os partidos" },
          {
            type: "paragraph",
            text: "No acervo, Burke aparece também no livro didático de Silva Júnior (2014), em outro contexto. Ao expor a teoria da democracia de Joseph Schumpeter, o autor registra que, para Schumpeter, “o partido não é um grupo de homens que busca promover o bem-estar público baseado em algum princípio comum” — definição que Silva Júnior associa a Burke, citando o discurso aos eleitores de Bristol, de 1774 (p. 42 e 54). Para Schumpeter, ao contrário, o partido é um grupo de indivíduos que age em conjunto na disputa pelo poder político (p. 42). A contraposição está no livro de Silva Júnior; o artigo de Defina não trata desse ponto.",
            sources: ["ufal-ciencia-politica-3"],
          },
          {
            type: "example",
            title: "Situação hipotética: as regras da feira de Porto Lindo",
            text: "Na cidade fictícia de Porto Lindo, os feirantes organizam há décadas, por acordos entre eles, a ordem das barracas e os horários. A prefeitura propõe substituir esses costumes por um decreto detalhado. Com a leitura de Burke apresentada por Defina, surgem perguntas: esses acordos guardam um conhecimento acumulado, formado de baixo para cima? Um decreto imposto de cima para baixo desfaria laços de confiança entre os feirantes? Outras perguntas continuam abertas, como a de saber se os costumes tratam todos os feirantes com igualdade. O exemplo mostra como os conceitos organizam a discussão; não indica qual resposta é a certa.",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As obras de Burke não estão no acervo. A lição depende da leitura de Defina (2023), artigo de autor em formação de graduação que se apoia em comentadores como John Pocock, Roger Scruton e Jamerson Souza, e de uma menção no livro de Silva Júnior (2014). O acervo não traz outras interpretações de Burke além das que Defina cita, nem o texto do Bill of Rights.",
          },
        ],
        relatedConcepts: [
          {
            term: "Revolução Gloriosa",
            explanation: "Revolução inglesa de 1688–1689 que, segundo Defina (2023), deu origem ao Bill of Rights e tornou a coroa constitucional, preservando o princípio da hereditariedade.",
          },
          {
            term: "Common Law",
            explanation: "Na leitura de Defina (2023), lei comum inglesa construída ao longo dos séculos a partir de tradições e costumes, de baixo para cima, sem imposição do Estado.",
          },
          {
            term: "Partido (definição associada a Burke)",
            explanation: "Segundo Silva Júnior (2014), grupo que busca promover o bem-estar público com base em algum princípio comum; Schumpeter rejeita essa definição.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Defina (2023), qual era a principal crítica de Burke à Revolução Francesa?",
            options: [
              { id: "a", text: "O fato de ela ter mantido a monarquia hereditária." },
              { id: "b", text: "A falsa concepção de que ela integrava as virtudes da revolução inglesa de 1688." },
              { id: "c", text: "A defesa que ela fazia do Common Law." },
            ],
            correctOptionId: "b",
            explanation:
              "Defina escreve que a principal crítica de Burke se concentrava na falsa concepção de que a revolução na França integrava as virtudes da inglesa de 1688. A alternativa a inverte o argumento: foi a Inglaterra que manteve a hereditariedade, anulada na França. O Common Law, alternativa c, é a tradição inglesa que Burke valorizava, segundo o artigo.",
          },
          {
            id: "q2",
            prompt: "Por que, na leitura de Defina, o pensamento conservador “comporta a mudança em seu bojo”?",
            options: [
              { id: "a", text: "Porque Burke defendia que toda revolução é positiva." },
              { id: "b", text: "Porque o conservadorismo rejeita as tradições." },
              { id: "c", text: "Porque a declaração de direitos inglesa absorveu mudanças, como o fim do absolutismo, sem abandonar a proteção das liberdades e a hereditariedade." },
            ],
            correctOptionId: "c",
            explanation:
              "Para Defina, a Revolução Gloriosa tornou a coroa constitucional e regulou a sucessão, absorvendo a mudança sem abandonar a salvaguarda das liberdades nem o princípio hereditário. A alternativa a contradiz a crítica de Burke à Revolução Francesa, e a b contradiz a ênfase do autor nas tradições.",
          },
          {
            id: "q3",
            prompt: "Como Defina descreve o Common Law?",
            options: [
              { id: "a", text: "Como lei construída ao longo dos séculos, de baixo para cima, com base em tradições e costumes." },
              { id: "b", text: "Como um código imposto pelo Estado de uma só vez." },
              { id: "c", text: "Como a constituição escrita da França revolucionária." },
            ],
            correctOptionId: "a",
            explanation:
              "O artigo descreve o Common Law como construído pelos indivíduos ao longo dos séculos, de baixo para cima, sem imposição do Estado ou de alguma autoridade. A alternativa b descreve o oposto, e a c confunde a tradição inglesa com a França, que é o alvo da crítica de Burke.",
          },
          {
            id: "q4",
            prompt: "No livro de Silva Júnior (2014), qual é a diferença entre a definição de partido associada a Burke e a de Schumpeter?",
            options: [
              { id: "a", text: "As duas definições são idênticas." },
              { id: "b", text: "Para Schumpeter, o partido deve defender a revolução." },
              { id: "c", text: "Na definição associada a Burke, o partido busca o bem-estar público com base num princípio comum; para Schumpeter, é um grupo que age em conjunto na disputa pelo poder." },
            ],
            correctOptionId: "c",
            explanation:
              "Silva Júnior registra que Schumpeter rejeita a definição de partido como grupo que promove o bem-estar público com base em algum princípio comum, associada a Burke, e define o partido como um grupo que age em conjunto na disputa pelo poder político. Por isso, a alternativa a apaga a diferença, e a b atribui a Schumpeter uma ideia que o livro não apresenta.",
          },
        ],
      },
      sources: [
        {
          key: "ufmg-temporalidades-pensamento-conservador",
          supports:
            "Sustenta, como interpretação do autor: Burke como fundador do conservadorismo clássico (resumo, citado literalmente; p. 287); a publicação de Reflexões sobre a Revolução na França em 1790 e as cartas a Charles Dupont (p. 291); a filiação de Burke ao Partido Whig, a comparação entre as revoluções francesa e inglesa, a principal crítica de Burke, citada literalmente, o Bill of Rights e a hereditariedade (p. 292); a mudança absorvida pela reforma inglesa, a citação de Souza e o Common Law (p. 292–293); a ordem econômica dependente da ordem moral (p. 294); e os laços formados de baixo para cima e a citação de Scruton (p. 295).",
        },
        {
          key: "ufal-ciencia-politica-3",
          supports:
            "Sustenta que, ao expor Schumpeter, o autor registra a definição de partido associada a Burke, citada literalmente, e a definição de Schumpeter (p. 42), com referência ao discurso de Burke aos eleitores de Bristol, de 1774 (p. 54).",
        },
      ],
    },
    {
      slug: "conservadorismo-no-brasil-e-debates",
      number: 4,
      title: "O conservadorismo brasileiro inicial: reformar para conservar",
      objective: "Relacionar, segundo Defina (2023), as especificidades do conservadorismo brasileiro inicial ao passado colonial, à recepção de Burke e à escravidão.",
      minutes: 7,
      currentKeys: ["conservadorismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata do pensamento conservador que se formou no Brasil entre o fim do século XVIII e as primeiras décadas do XIX, segundo o artigo de Guilherme Defina (2023), que o compara com o conservadorismo de Burke, tema da lição anterior. Também confronta essa leitura com a dos livros didáticos sobre o conservadorismo europeu. A lição descreve interpretações de autores, sem avaliá-las.",
        blocks: [
          { type: "heading", text: "Um conservadorismo sem passado colonial a defender" },
          {
            type: "paragraph",
            text: "Defina (2023) parte de uma observação de John Pocock: “É provavelmente a natureza do ‘passado’ e do ‘compromisso’ que vão diferenciar o conservadorismo de uma sociedade para outra.” (p. 289). No caso brasileiro, o passado era colonial. O artigo cita Christian Lynch para descrever o Império luso-brasileiro de 1812: “Tratava-se de uma comunidade tradicional, rural e analfabeta, dispersa por um imenso território despovoado, quase inacessível aos agentes do Estado.” (p. 297).",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "paragraph",
            text: "A partir daí, o autor sustenta que, no Brasil e na América Latina, o pensamento conservador surgiu negando o passado colonial, diferentemente da Europa, onde o conservadorismo clássico buscou harmonizar passado e presente (p. 297). Com base em Bernardo Ricupero, explica que os conservadores na América tinham dificuldade em valorizar o passado colonial, porque isso equivaleria a valorizar a dominação das antigas metrópoles e pôr em questão a própria independência (p. 298). Faltava também, segundo Defina, uma lei comum como a inglesa: na América Latina, valores e leis haviam sido impostos de cima para baixo pelo pacto colonial (p. 298).",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "quote",
            text: "o incipiente pensamento conservador brasileiro – que teve como seus principais expoentes, por exemplo, José da Silva Lisboa (1756-1835) – se baseou essencialmente na negação do passado colonial pautado na tentativa de conciliação entre o advento do liberalismo econômico internacional e a manutenção interna do sistema escravocrata",
            sourceKey: "ufmg-temporalidades-pensamento-conservador",
            locator: "Resumo",
          },
          { type: "heading", text: "Silva Lisboa e a recepção de Burke" },
          {
            type: "paragraph",
            text: "O principal exemplo de Defina é José da Silva Lisboa (1756–1835), que viria a ser visconde de Cairu. Em 1808, nas Observações sobre o comércio franco no Brasil, ele defendeu a abertura dos portos brasileiros à Inglaterra e aos Estados Unidos e o fim do monopólio comercial (p. 302). Intérprete do liberalismo econômico de Adam Smith, Silva Lisboa também “traduziu, comentou e difundiu as ideias de Edmund Burke” e, em 1812, a pedido do conde de Linhares, publicou extratos das obras de Burke (p. 302–303). Para o autor, “Silva Lisboa não era contra a mudança, mas sim contra a revolução.” (p. 303).",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "paragraph",
            text: "Um trecho de Silva Lisboa reproduzido no artigo resume essa atitude: “Adotemos da antiguidade o que é bom, e venerável, e não o que se mostra irracional e caduco.” (p. 302). Defina associa essa geração à ideia de reformar para conservar, também atribuída a Dom Rodrigo de Sousa Coutinho, que observava com temor as agitações revolucionárias no continente (p. 299 e 301). Para Lynch, citado pelo autor, a difusão antecipada de ideias britânicas acenava com a “possibilidade de um reformismo lento e gradual, menos fatal às instituições” (p. 302).",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          { type: "heading", text: "Liberalismo econômico e escravidão" },
          {
            type: "paragraph",
            text: "O ponto mais sensível da tese é a relação com a escravidão. Defina recorre a Paulo Mercadante, para quem a preocupação da intelectualidade de 1822 era harmonizar, “antes de tudo, a revolução nas relações externas de produção com o escravismo nas relações internas de produção” (p. 300). A revolução externa, explica o artigo, era a abertura ao mercado internacional depois da Independência; o escravismo seguia como base interna. Ainda segundo Mercadante, o pensamento conservador brasileiro defendeu, “por todo o longo percurso de sua preeminência política, o instituto da escravatura e o liberalismo econômico” (p. 300). Para Defina, a recepção de Burke no Brasil a partir da década de 1810 estava associada à prevenção de uma possível revolução nacional (p. 301), e o maior traço distintivo da identidade conservadora brasileira seria “a ausência de qualquer pensamento político radical” (p. 300).",
            sources: ["ufmg-temporalidades-pensamento-conservador"],
          },
          { type: "heading", text: "Uma leitura sobre a Europa, outra sobre o Brasil" },
          {
            type: "comparison",
            title: "Conservadorismo e liberalismo em duas leituras",
            intro: "As duas leituras tratam de lugares diferentes e vêm de fontes com propósitos diferentes.",
            orderNote: "A ordem segue a data de publicação das fontes; não indica preferência.",
            items: [
              {
                label: "Coelho e Salles (2015)",
                heading: "Europa no século XIX",
                text: "O que afirmam: ao longo do século XIX, o liberalismo “se impôs completamente ao pensamento conservador, varrendo-o do cenário político” (p. 42); Coelho (2014) repete a formulação (p. 26–27). Tipo de fonte: livros didáticos que tratam liberalismo e marxismo como matrizes e mencionam o conservadorismo só de passagem.",
                sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
              },
              {
                label: "Defina (2023)",
                heading: "Brasil no início do século XIX",
                text: "O que afirma: o conservadorismo brasileiro inicial combinou-se com o liberalismo econômico e com a manutenção da escravidão (p. 300–301). Tipo de fonte: artigo acadêmico que se apoia em Lynch, Mercadante e Ricupero e registra que, depois, surgiram no Brasil diversos conservadorismos, muitas vezes conflitantes entre si (p. 303–304).",
                sources: ["ufmg-temporalidades-pensamento-conservador"],
              },
            ],
          },
          {
            type: "example",
            title: "Situação hipotética: o trabalho escolar sobre a Independência",
            text: "Uma estudante prepara um trabalho sobre as ideias políticas na Independência e encontra duas leituras no acervo: para Coelho e Salles (2015), o liberalismo varreu o pensamento conservador do cenário europeu no século XIX; para Defina (2023), o conservadorismo brasileiro inicial se combinou com o liberalismo econômico. Ela se pergunta se uma leitura desmente a outra. Os conceitos da lição ajudam a organizar a resposta: as leituras tratam de lugares diferentes e se apoiam em autores distintos, que o acervo não reproduz por inteiro. Para ir além, ela precisaria consultar as obras citadas, como as de Lynch e Mercadante. A situação não indica qual leitura é a correta.",
            sources: ["pnap-ciencia-politica", "ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O acervo não traz os textos de Silva Lisboa nem as obras de Lynch, Mercadante, Ricupero e Pocock: o que se lê aqui são as leituras deles reproduzidas por Defina (2023), em artigo de autor em formação de graduação. As outras vertentes conservadoras brasileiras que o artigo menciona, como o conservadorismo estatista, não são descritas. O Partido Conservador do Império, tema da próxima lição, é apresentado por outra fonte, o livro de Torres.",
          },
        ],
        relatedConcepts: [
          {
            term: "Reformar para conservar",
            explanation: "Ideia que Defina (2023) atribui a intelectuais e políticos do início do século XIX, como Dom Rodrigo de Sousa Coutinho: antecipar reformas para conservar a ordem e prevenir uma revolução.",
          },
          {
            term: "Liberalismo econômico",
            explanation: "Ideias liberais sobre a economia, como a abertura dos portos defendida por Silva Lisboa; segundo Defina (2023), o conservadorismo brasileiro inicial tentou conciliá-lo com a manutenção da escravidão.",
          },
          {
            term: "Pacto colonial",
            explanation: "Na leitura de Defina (2023), relação em que valores e leis foram impostos de cima para baixo pela metrópole, o que impediu que se formasse no Brasil uma lei comum como a inglesa.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Defina (2023), o que diferenciou o conservadorismo brasileiro inicial do conservadorismo clássico europeu?",
            options: [
              { id: "a", text: "Ter surgido negando o passado colonial, em vez de buscar harmonizar passado e presente." },
              { id: "b", text: "Ter sido fundado por Burke no Brasil." },
              { id: "c", text: "Não ter nenhuma relação com ideias liberais." },
            ],
            correctOptionId: "a",
            explanation:
              "Para Defina, no Brasil e na América Latina o pensamento conservador surgiu negando o passado colonial, enquanto na Europa buscou harmonizar passado e presente. Burke é o autor europeu cujas ideias foram recebidas no Brasil, não um fundador local, como sugere a alternativa b; e o conservadorismo brasileiro inicial se combinou com o liberalismo econômico, o que contraria a alternativa c.",
          },
          {
            id: "q2",
            prompt: "Por que, segundo Ricupero citado por Defina, os conservadores na América tinham dificuldade em valorizar o passado colonial?",
            options: [
              { id: "a", text: "Porque não conheciam a história colonial." },
              { id: "b", text: "Porque isso equivaleria a valorizar a dominação das antigas metrópoles e pôr em questão a independência." },
              { id: "c", text: "Porque a lei proibia mencionar o passado colonial." },
            ],
            correctOptionId: "b",
            explanation:
              "O artigo explica que valorizar o passado colonial seria valorizar a dominação das metrópoles e colocar em questão a própria independência do país. As alternativas a e c apresentam razões que não aparecem na fonte.",
          },
          {
            id: "q3",
            prompt: "Na leitura de Defina, como José da Silva Lisboa se posicionava?",
            options: [
              { id: "a", text: "Era contra qualquer mudança e defendia o monopólio comercial." },
              { id: "b", text: "Defendia uma revolução nos moldes franceses." },
              { id: "c", text: "Defendia a abertura dos portos e difundia Burke; não era contra a mudança, mas contra a revolução." },
            ],
            correctOptionId: "c",
            explanation:
              "Defina registra que Silva Lisboa defendeu a abertura dos portos e o fim do monopólio comercial, traduziu e difundiu Burke e, segundo o autor, não era contra a mudança, mas contra a revolução. A alternativa a contradiz sua crítica ao monopólio, e a b contradiz sua oposição à Revolução Francesa.",
          },
          {
            id: "q4",
            prompt: "Segundo Mercadante, citado por Defina, o que o pensamento conservador brasileiro defendeu durante sua preeminência política?",
            options: [
              { id: "a", text: "O instituto da escravatura e o liberalismo econômico." },
              { id: "b", text: "O Common Law inglês e a monarquia absoluta." },
              { id: "c", text: "A revolução jacobina e a abolição imediata." },
            ],
            correctOptionId: "a",
            explanation:
              "Na citação de Mercadante, o pensamento conservador defendeu, por todo o período de sua preeminência, o instituto da escravatura e o liberalismo econômico, procurando ajustá-los à realidade do país. O Common Law, alternativa b, não existia no Brasil segundo o próprio artigo, e a revolução, alternativa c, era justamente o que essa geração queria prevenir.",
          },
        ],
      },
      sources: [
        {
          key: "ufmg-temporalidades-pensamento-conservador",
          supports:
            "Sustenta, como interpretação do autor e dos autores que ele cita: a tese do resumo, citada literalmente (p. 287); a observação de Pocock sobre passado e compromisso (p. 289); a descrição do Império luso-brasileiro de 1812 por Lynch e a negação do passado colonial (p. 297); a dificuldade apontada por Ricupero e a ausência de lei comum (p. 298); a ideia de reformar para conservar (p. 299 e 301); a harmonização entre revolução externa e escravismo, a defesa da escravatura e do liberalismo econômico e a ausência de pensamento radical, segundo Mercadante (p. 300); a recepção de Burke ligada à prevenção da revolução (p. 301); Silva Lisboa, a abertura dos portos, a citação de Cairu e a difusão de Burke (p. 302–303); e a existência posterior de diversos conservadorismos (p. 303–304).",
        },
        {
          key: "pnap-ciencia-politica",
          supports: "Sustenta a leitura de que, ao longo do século XIX, o liberalismo se impôs ao pensamento conservador na Europa, citada literalmente (p. 42).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports: "Sustenta a mesma formulação sobre o liberalismo e o pensamento conservador no século XIX (p. 26–27).",
        },
      ],
    },
    {
      slug: "partido-conservador-no-imperio",
      number: 5,
      title: "O Partido Conservador no Império, segundo Torres",
      objective: "Identificar como Torres (2017) descreve os ideais, a base social e os paradoxos do Partido Conservador no Império, separando relato e avaliação do autor.",
      minutes: 7,
      currentKeys: ["conservadorismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição apresenta o Partido Conservador do Império do Brasil tal como descrito por João Camilo de Oliveira Torres em Os construtores do Império, livro republicado pela Câmara dos Deputados. Torres declara no prefácio que começou o estudo com simpatias liberais e terminou o livro como conservador; por isso, a lição indica o que é relato e o que é avaliação dele. Uma leitura diferente, reproduzida por Defina (2023), aparece na última seção. A lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Saquaremas e luzias" },
          {
            type: "paragraph",
            text: "No Império, conservadores e liberais eram conhecidos pelos apelidos de saquaremas e luzias (p. 56). Torres apresenta o Partido Conservador como representante da ideia conservadora no Brasil e faz uma ressalva: “Sendo Partido Conservador, o nosso não era propriamente um partido reacionário, embora conhecesse alas realmente hostis a qualquer forma de progresso, ou então a transformações específicas, como, por exemplo, a Abolição” (p. 30). Ele acrescenta que a Abolição também foi combatida por alas escravagistas de outros partidos, como o Liberal (p. 30). Entre os líderes, cita Bernardo Pereira de Vasconcelos, que considera o fundador do partido, Honório Hermeto Carneiro Leão, marquês de Paraná, Eusébio de Queirós e Paulino José Soares de Sousa, visconde de Uruguai, e registra a divisão entre puros e moderados (p. 55).",
            sources: ["camara-bd-torres-construtores-imperio"],
          },
          { type: "heading", text: "Unidade nacional, Constituição e autoridade" },
          {
            type: "paragraph",
            text: "Numa tentativa de definição, Torres afirma que “o Partido Conservador lutava pela unidade nacional e considerava como instrumento adequado o conjunto de instituições consubstanciadas na Constituição de 25 de março de 1824.” (p. 31). Para os conservadores, segundo ele, a liberdade dependia da lei e de uma autoridade imparcial, e nada a simbolizaria melhor do que o poder do monarca (p. 31). Por isso defendiam o imperador como “primeiro representante da nação”, posição que o autor considera fiel ao texto da Constituição imperial (p. 35).",
            sources: ["camara-bd-torres-construtores-imperio"],
          },
          {
            type: "quote",
            text: "tinham como dogma fundamental que a liberdade somente está devidamente protegida se encontra o apoio de uma autoridade forte e imparcial.",
            sourceKey: "camara-bd-torres-construtores-imperio",
            locator: "p. 31",
          },
          {
            type: "comparison",
            title: "Conservadores e liberais, segundo Torres",
            intro: "O quadro resume como Torres descreve as duas correntes; as caracterizações são dele.",
            orderNote: "A ordem segue a exposição de Torres (2017); não indica preferência.",
            items: [
              {
                label: "Conservadores (saquaremas)",
                heading: "Liberdade sob a lei",
                text: "Fonte da liberdade: uma autoridade forte e imparcial e o império da lei (p. 31). Monarquia: condição de liberdade e encarnação da unidade nacional (p. 33). Poder Moderador: defesa da autoridade do imperador (p. 21). Base eleitoral: as zonas agrícolas de latifúndio escravocrata, onde, segundo o autor, dominavam (p. 54).",
                sources: ["camara-bd-torres-construtores-imperio"],
              },
              {
                label: "Liberais (luzias)",
                heading: "Liberdade pela eleição",
                text: "Fonte da liberdade: para Torres, os liberais partiam do princípio de que “a condição fundamental da liberdade reside na eleição” (p. 32). Monarquia: uma situação de fato, um acidente útil, que poderia ser mantida enquanto servisse (p. 33). Poder Moderador: preferiam um parlamentarismo à inglesa, com o imperador governando de acordo com as maiorias parlamentares (p. 21). Base eleitoral: os centros urbanos; Torres destaca a força liberal em Minas Gerais, onde o peso das cidades era maior (p. 36 e 54).",
                sources: ["camara-bd-torres-construtores-imperio"],
              },
            ],
          },
          { type: "heading", text: "Um eleitorado pequeno e um provérbio" },
          {
            type: "paragraph",
            text: "Torres também descreve os limites da vida eleitoral. O censo, que excluía do voto as atividades de remuneração baixa, deixava de fora grande parte dos trabalhadores rurais, e a escravidão completava a exclusão (p. 53–54); na eleição de janeiro de 1886, que escolheu o último Parlamento do Império, compareceram 117.671 eleitores (p. 52). Sobre a prática dos dois partidos, ele comenta um provérbio da época: “Nada tão parecido a um ‘saquarema’ como um ‘luzia’ no poder” (p. 53). Para o autor, os liberais criticavam os abusos dos conservadores, mas, no governo, usavam os mesmos processos; daí a fórmula “diferentes os programas, idênticos os processos políticos” (p. 56–57).",
            sources: ["camara-bd-torres-construtores-imperio"],
          },
          { type: "heading", text: "A Abolição: duas leituras" },
          {
            type: "paragraph",
            text: "É sobre a escravidão que as fontes do acervo mais divergem. Torres atribui as leis abolicionistas a governos conservadores e as explica pelo princípio de que “Não se conserva senão reformando” (p. 217). Defina (2023) reproduz a leitura de Paulo Mercadante, que enfatiza outro aspecto do pensamento conservador. O quadro coloca as duas lado a lado.",
            sources: ["camara-bd-torres-construtores-imperio", "ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "comparison",
            title: "O Partido Conservador e a Abolição em duas leituras",
            orderNote: "A ordem segue a sequência da lição; não indica preferência.",
            items: [
              {
                label: "Torres (2017)",
                heading: "Leis de governos conservadores",
                text: "O que afirma: “Todas as leis abolicionistas estão ligadas a governos conservadores.” (p. 216), do fim do tráfico, sob gabinete em que Eusébio era ministro da Justiça, à Lei do Ventre Livre, de 1871, à Lei dos Sexagenários e à Lei Áurea, aprovada sob João Alfredo (p. 216). O que o próprio autor registra: alas do partido eram hostis à Abolição, e o barão de Cotegipe, antecessor de João Alfredo, era escravagista intransigente (p. 30 e 56).",
                sources: ["camara-bd-torres-construtores-imperio"],
              },
              {
                label: "Mercadante, citado por Defina (2023)",
                heading: "Defesa da escravatura",
                text: "O que afirma: o pensamento conservador brasileiro defendeu, “por todo o longo percurso de sua preeminência política, o instituto da escravatura e o liberalismo econômico” (p. 300). Contexto acrescentado por Defina: “Existiam vozes a favor da abolição imediata até 1870 de poucos, tanto entre liberais quanto entre conservadores.” (p. 300).",
                sources: ["ufmg-temporalidades-pensamento-conservador"],
              },
            ],
          },
          {
            type: "example",
            title: "Situação hipotética: o painel do museu de Campo Sereno",
            text: "O museu da cidade fictícia de Campo Sereno prepara um painel sobre os partidos do Império e consulta o acervo. A curadoria encontra a leitura de Torres, que liga as leis abolicionistas a governos conservadores, e a de Mercadante, reproduzida por Defina, que associa o pensamento conservador à defesa da escravatura. Os conceitos da lição ajudam a montar o painel: separar relato de avaliação, indicar quem afirma o quê e lembrar que Torres escreve como simpatizante do partido. O exemplo mostra como organizar a apresentação das leituras; não indica qual delas é a correta.",
            sources: ["camara-bd-torres-construtores-imperio", "ufmg-temporalidades-pensamento-conservador"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Torres escreveu na década de 1960 como admirador declarado dos saquaremas, e suas avaliações sobre liberais, eleições e Abolição são dele. O acervo não traz documentos do período, a obra de Mercadante nem estudos recentes de historiadores sobre o partido além do artigo de Defina; os números eleitorais vêm do próprio livro de Torres. A lição não trata das experiências das pessoas escravizadas nem de outras fontes sobre a Abolição, que o acervo não reúne.",
          },
        ],
        relatedConcepts: [
          {
            term: "Saquaremas e luzias",
            explanation: "Apelidos dos conservadores e dos liberais no Império, segundo Torres (2017).",
          },
          {
            term: "Poder Moderador",
            explanation: "Poder exercido pelo imperador na Constituição de 1824; segundo Torres (2017), os conservadores defendiam essa autoridade e viam o imperador como primeiro representante da nação, enquanto os liberais preferiam um parlamentarismo à inglesa.",
          },
          {
            term: "Censo eleitoral",
            explanation: "Exigência de renda para votar; segundo Torres (2017), excluía do voto grande parte dos trabalhadores rurais no Império.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Torres (2017), qual era o dogma fundamental dos saquaremas?",
            options: [
              { id: "a", text: "Que a liberdade só está protegida com o apoio de uma autoridade forte e imparcial." },
              { id: "b", text: "Que a liberdade depende da ausência de qualquer poder." },
              { id: "c", text: "Que todos os cargos de autoridade devem ser eletivos." },
            ],
            correctOptionId: "a",
            explanation:
              "Torres escreve que o dogma fundamental dos saquaremas era que a liberdade só está protegida com o apoio de uma autoridade forte e imparcial. A alternativa b corresponde à tendência que os conservadores atribuíam às doutrinas de Rousseau, segundo o autor, e a c ao princípio liberal de que a liberdade reside na eleição.",
          },
          {
            id: "q2",
            prompt: "Como Torres explica o provérbio que compara saquaremas e luzias no poder?",
            options: [
              { id: "a", text: "Os liberais nunca chegaram ao governo." },
              { id: "b", text: "Os liberais criticavam os abusos dos conservadores, mas, no governo, usavam os mesmos processos." },
              { id: "c", text: "Os conservadores adotaram o programa dos liberais." },
            ],
            correctOptionId: "b",
            explanation:
              "Para Torres, o provérbio ironizava os liberais que combatiam os abusos dos conservadores e, no poder, repetiam os mesmos processos: diferentes os programas, idênticos os processos. A alternativa a contraria os resultados eleitorais que o autor apresenta, com vitórias liberais, e a c troca o sentido do provérbio, que trata dos processos, não dos programas.",
          },
          {
            id: "q3",
            prompt: "Que duas leituras sobre a Abolição a lição apresenta?",
            options: [
              { id: "a", text: "Torres e Mercadante concordam que o Partido Liberal fez todas as leis abolicionistas." },
              { id: "b", text: "Nenhuma das fontes trata da escravidão." },
              { id: "c", text: "Torres liga as leis abolicionistas a governos conservadores; Mercadante, citado por Defina, afirma que o pensamento conservador defendeu a escravatura." },
            ],
            correctOptionId: "c",
            explanation:
              "Torres sustenta que todas as leis abolicionistas estão ligadas a governos conservadores, embora registre alas hostis à Abolição no partido. Mercadante, citado por Defina, afirma que o pensamento conservador defendeu o instituto da escravatura durante sua preeminência. A alternativa a não corresponde a nenhuma das fontes, e a b contraria o conteúdo das duas.",
          },
          {
            id: "q4",
            prompt: "Segundo Torres, onde os conservadores dominavam eleitoralmente?",
            options: [
              { id: "a", text: "Nas zonas agrícolas de latifúndio escravocrata." },
              { id: "b", text: "Nos centros urbanos, com forte presença do comércio." },
              { id: "c", text: "Em nenhuma região, pois não disputavam eleições." },
            ],
            correctOptionId: "a",
            explanation:
              "O autor conclui que nas zonas agrícolas de latifúndio escravocrata dominavam os conservadores, enquanto a urbanização favorecia forças liberais, como em Minas Gerais. A alternativa b descreve a base que ele atribui aos liberais, e a c contradiz os resultados eleitorais que ele mesmo apresenta.",
          },
        ],
      },
      sources: [
        {
          key: "camara-bd-torres-construtores-imperio",
          supports:
            "Sustenta, como relato e interpretação do autor: sua declaração no prefácio (p. 19); a defesa do Poder Moderador pelos conservadores e o parlamentarismo à inglesa dos liberais (p. 21); o partido não propriamente reacionário e as alas hostis à Abolição, citado literalmente (p. 30); a unidade nacional, a Constituição de 1824 e o dogma fundamental, citados literalmente (p. 31); a eleição como princípio liberal (p. 32); a monarquia para liberais e conservadores (p. 33); o imperador como primeiro representante da nação (p. 35); a força liberal nos centros urbanos (p. 36); o eleitorado de 1886 (p. 52); o censo, a escravidão e o provérbio (p. 53); a base social dos partidos (p. 54); os líderes e as alas (p. 55–56); as razões do provérbio (p. 56–57); e as leis abolicionistas sob governos conservadores e o princípio de conservar reformando (p. 216–217).",
        },
        {
          key: "ufmg-temporalidades-pensamento-conservador",
          supports:
            "Sustenta a citação de Mercadante sobre a defesa da escravatura e do liberalismo econômico pelo pensamento conservador e a nota sobre as poucas vozes pela abolição imediata até 1870 (p. 300).",
        },
      ],
    },
    {
      slug: "conservadorismo-e-espectro-politico",
      number: 6,
      title: "Conservadorismo, partidos e o eixo esquerda-direita",
      objective: "Relacionar o lugar que os livros didáticos do acervo dão ao conservadorismo com a organização dos partidos e com o eixo esquerda-direita.",
      minutes: 6,
      currentKeys: ["conservadorismos"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição mostra onde o conservadorismo aparece nos livros didáticos de Coelho (2014) e de Coelho e Salles (2015): como pensamento do século XIX superado pelo liberalismo na Europa, como nome de partido em sistemas bipartidários e, indiretamente, no debate sobre esquerda e direita. Também compara essas menções com o uso que Torres (2017) faz do Partido Conservador britânico. A lição descreve, sem classificar partidos ou pessoas.",
        blocks: [
          { type: "heading", text: "Duas matrizes e uma menção histórica" },
          {
            type: "paragraph",
            text: "Os dois livros didáticos do acervo organizam o pensamento político em torno de duas matrizes. Coelho (2014) afirma que, entre as correntes que explicam as relações entre Estado e mercado, “podemos identificar duas posições principais que aglutinam essas diferentes visões: a liberal e a marxista” (p. 26). Coelho e Salles (2015) dizem que liberalismo e marxismo orientam a ação da maior parte dos grupos políticos em disputa nas sociedades ocidentais (p. 43). O conservadorismo entra nessa narrativa como o pensamento que o liberalismo derrotou no século XIX:",
            sources: ["pnap-estado-governo-mercado", "pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "Ao longo do século XIX, o liberalismo se impôs completamente ao pensamento conservador, varrendo-o do cenário político e reorganizando as sociedades europeias conforme os seus princípios.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 42",
          },
          {
            type: "paragraph",
            text: "A mesma formulação aparece em Coelho (2014, p. 26–27). Os livros não dedicam seção própria ao conservadorismo, nem explicam o que restou dele depois do século XIX. Torres (2017), em sentido diferente, trata a corrente como viva e aponta como representantes da posição conservadora o Partido Conservador do Império do Brasil e, tradicionalmente, o Partido Conservador britânico (p. 24).",
            sources: ["pnap-estado-governo-mercado", "camara-bd-torres-construtores-imperio"],
          },
          { type: "heading", text: "Conservadores como partido" },
          {
            type: "definition",
            term: "Sistema bipartidário",
            text: "Segundo Coelho e Salles (2015, p. 132–133), sistema de partidos em que duas grandes agremiações se alternam no poder, como nos países anglo-saxões; no restante das democracias vigora o sistema multipartidário, com três ou mais partidos em disputa.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "É nesse contexto que o conservadorismo aparece como nome de partido: “Nos países anglo-saxões é o sistema bipartidário que impera: democratas e republicanos, nos Estados Unidos; conservadores e trabalhistas, na Grã-Bretanha e Austrália.” (p. 132). Os autores explicam o arranjo pelo sistema eleitoral. Na Grã-Bretanha, de voto majoritário em turno único, os eleitores sabem quem governará assim que os votos são apurados: “Se o vencedor for o partido conservador, então todo o governo será composto de conservadores” (p. 130). Pela terceira lei do cientista político francês Maurice Duverger, citada no livro, o escrutínio majoritário de turno único “tende a um sistema dualista, com alternância de grandes partidos independentes” (p. 132–133).",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Torres (2017) observa a mesma alternância por outro ângulo. Para ele, a sucessão entre um governo reformista e um conservador seria uma sabedoria dos ingleses, destinada a fazer as reformas ganharem depressa a fisionomia das coisas conhecidas (p. 29). Os livros didáticos explicam a alternância britânica pelo sistema eleitoral; Torres, pela função que atribui ao conservadorismo. São ênfases diferentes, de fontes com propósitos diferentes.",
            sources: ["camara-bd-torres-construtores-imperio"],
          },
          { type: "heading", text: "Esquerda, direita e centro" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) afirmam que, nas democracias, “a vida política se organiza e gravita em torno de dois polos que aglutinam os diferentes partidos e expressam posições políticas opostas” (p. 138). Citam Duverger, para quem “o centro não existe em política: pode existir partido de centro, mas não tendência de centro, doutrina de centro”; o centro seria o lugar onde se juntam os moderados da direita e da esquerda (p. 138). Os autores ressalvam: “Ainda que no mundo contemporâneo as noções de esquerda e direita possam ter perdido o significado e a clareza que tinham décadas atrás”, a polarização permanece (p. 138).",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "paragraph",
            text: "Nenhum dos livros coloca o conservadorismo num dos polos. Em Coelho (2014), esquerda e direita aparecem com outro sentido, na imagem de um pêndulo que oscila entre o “Estado, situado à esquerda”, e o mercado, à direita (p. 22): o eixo trata de Estado e mercado, não de conservação e mudança. Associar o conservadorismo a um dos lados seria uma inferência que as fontes desta lição não fazem.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "example",
            title: "Situação hipotética: o mapa dos partidos de Vale Alto",
            text: "Numa aula sobre o país fictício de Vale Alto, três grupos tentam situar os partidos locais. O primeiro usa os nomes: o Partido Conservador de Vale Alto seria o conservador. O segundo usa o pêndulo de Coelho e pergunta quem defende mais Estado e quem defende mais mercado. O terceiro usa as tendências de Duverger e observa como os partidos se agrupam no segundo turno. Os resultados não coincidem. O exemplo mostra que a classificação depende do critério escolhido; não indica onde cada partido deveria ficar.",
            sources: ["pnap-estado-governo-mercado", "pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os livros didáticos do acervo não tratam o conservadorismo em seção própria nem o situam no eixo esquerda-direita; Torres menciona o Partido Conservador britânico apenas de passagem. O acervo não traz programas de partidos conservadores atuais, dados sobre o comportamento desses partidos nem pesquisas que classifiquem partidos brasileiros. A lição não classifica nenhum partido real.",
          },
        ],
        relatedConcepts: [
          {
            term: "Matrizes liberal e marxista",
            explanation: "Segundo Coelho (2014) e Coelho e Salles (2015), as duas posições principais que organizam o pensamento político nos livros; o conservadorismo aparece como pensamento superado pelo liberalismo no século XIX.",
          },
          {
            term: "Leis de Duverger",
            explanation: "Relações entre sistemas eleitorais e sistemas de partidos citadas por Coelho e Salles (2015); a terceira afirma que o voto majoritário em turno único tende a um sistema dualista.",
          },
          {
            term: "Centro",
            explanation: "Para Duverger, citado por Coelho e Salles (2015), lugar em que se juntam os moderados da direita e da esquerda; pode haver partido de centro, mas não doutrina de centro.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "O que os livros didáticos do acervo dizem sobre o pensamento conservador na Europa do século XIX?",
            options: [
              { id: "a", text: "Que se tornou a matriz dominante do pensamento ocidental." },
              { id: "b", text: "Que o liberalismo se impôs a ele, varrendo-o do cenário político." },
              { id: "c", text: "Que se fundiu com o marxismo." },
            ],
            correctOptionId: "b",
            explanation:
              "Coelho e Salles (2015) e Coelho (2014) escrevem que, ao longo do século XIX, o liberalismo se impôs completamente ao pensamento conservador. As matrizes dominantes nos livros são a liberal e a marxista, o que contraria a alternativa a; uma fusão com o marxismo, alternativa c, não aparece nas fontes.",
          },
          {
            id: "q2",
            prompt: "Segundo a terceira lei de Duverger citada por Coelho e Salles (2015), a que tende o voto majoritário em turno único?",
            options: [
              { id: "a", text: "A um sistema de muitos partidos rígidos e estáveis." },
              { id: "b", text: "Ao desaparecimento dos partidos." },
              { id: "c", text: "A um sistema dualista, com alternância de grandes partidos independentes." },
            ],
            correctOptionId: "c",
            explanation:
              "A terceira lei afirma que o escrutínio majoritário de turno único tende a um sistema dualista, como o britânico, com conservadores e trabalhistas. A alternativa a corresponde à primeira lei, sobre a representação proporcional, e a b não aparece no livro.",
          },
          {
            id: "q3",
            prompt: "No pêndulo descrito por Coelho (2014), o que fica à esquerda e o que fica à direita?",
            options: [
              { id: "a", text: "O Estado à esquerda e o mercado à direita." },
              { id: "b", text: "O liberalismo à esquerda e o conservadorismo à direita." },
              { id: "c", text: "O liberalismo à esquerda e o marxismo à direita." },
            ],
            correctOptionId: "a",
            explanation:
              "Na imagem de Coelho, a sociedade oscila entre o Estado, situado à esquerda, e o mercado, à direita. O eixo trata da relação entre Estado e mercado; o livro não situa o conservadorismo nesse pêndulo, como faz a alternativa b, nem posiciona as matrizes como na c.",
          },
          {
            id: "q4",
            prompt: "No exemplo de Vale Alto, por que os três grupos chegam a resultados diferentes?",
            options: [
              { id: "a", text: "Porque um dos grupos errou as contas." },
              { id: "b", text: "Porque usam critérios diferentes: o nome dos partidos, a posição entre Estado e mercado e o agrupamento no segundo turno." },
              { id: "c", text: "Porque as fontes classificam todos os partidos de Vale Alto." },
            ],
            correctOptionId: "b",
            explanation:
              "Cada grupo aplica um critério distinto, tirado das fontes da lição, e a classificação muda conforme o critério. A alternativa a supõe um erro que o exemplo não descreve, e a c contraria o próprio exemplo: Vale Alto é fictício, e as fontes não classificam partidos.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta a imagem do pêndulo com o Estado à esquerda e o mercado à direita (p. 22), as duas posições principais, liberal e marxista, citadas literalmente (p. 26), e a formulação de que o liberalismo se impôs ao pensamento conservador no século XIX (p. 26–27).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a citação sobre o pensamento conservador no século XIX (p. 42); liberalismo e marxismo como fundamentos que orientam a maioria dos grupos políticos (p. 43); o governo inteiramente conservador ou trabalhista na Grã-Bretanha (p. 130); o sistema bipartidário e as leis de Duverger (p. 132–133); o agrupamento à esquerda e à direita no segundo turno francês (p. 133–134); e os dois polos, o centro segundo Duverger e a perda de clareza das noções de esquerda e direita (p. 138).",
        },
        {
          key: "camara-bd-torres-construtores-imperio",
          supports:
            "Sustenta, como interpretação do autor, o Partido Conservador do Império e o britânico como representantes da posição conservadora (p. 24) e a alternância inglesa entre governos reformistas e conservadores (p. 29).",
        },
      ],
    },
  ],
};
