import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloTemasTransversais: SeedModule = {
  slug: "temas-transversais",
  number: 12,
  title: "Temas transversais",
  summary:
    "O módulo trata de temas que atravessam as correntes: o ambientalismo e o desenvolvimento sustentável, com o debate sobre o licenciamento ambiental; a Agenda 2030 e os ODS; a escala esquerda-direita; o nacionalismo; e o populismo, registrando o que as fontes não definem, como o progressismo.",
  area: "IDEIAS",
  stage: "CONTEXT",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "ambientalismo-e-desenvolvimento-sustentavel",
      number: 1,
      title: "Ambientalismo e desenvolvimento sustentável",
      objective:
        "Relacionar o ambientalismo e a ideia de desenvolvimento sustentável às normas brasileiras sobre meio ambiente e ao debate sobre o licenciamento ambiental.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição mostra como o ambientalismo ganhou força como movimento e como a ideia de desenvolvimento sustentável entrou na agenda internacional, segundo o estudo de Roseli Senna Ganem (2012), consultora legislativa da Câmara dos Deputados. Depois, apresenta como a Constituição de 1988 e a Lei nº 6.938, de 1981, combinam proteção ambiental e desenvolvimento e acompanha um caso real: o debate sobre a Lei Geral do Licenciamento Ambiental. A lição descreve os argumentos, sem avaliá-los.",
        blocks: [
          { type: "heading", text: "Do movimento à agenda internacional" },
          {
            type: "paragraph",
            text: "Segundo Ganem (2012), os primeiros acordos internacionais de proteção da flora e da fauna, do fim do século XIX e do começo do século XX, tinham cunho utilitário e finalidades econômicas explícitas. Uma abordagem mais ampla firmou-se a partir do começo do século XX, com um movimento internacional de conservação da natureza que defendia políticas públicas voltadas para o conjunto das espécies e seus habitats. Para a autora, porém, “o ambientalismo só ganhou força como movimento social a partir da década de 1960”, época de protestos, eventos e acordos internacionais. Esse fortalecimento, a cooperação científica e a publicidade crescente sobre os problemas ambientais levaram à Conferência das Nações Unidas para o Meio Ambiente Humano, em Estocolmo, em 1972.",
            sources: ["camara-bd-ganem-biodiversidade"],
          },
          {
            type: "definition",
            term: "Ambientalismo",
            text: "Nesta lição, chamamos de ambientalismo o movimento social que, segundo Ganem (2012), ganhou força a partir da década de 1960, com protestos, eventos e acordos internacionais sobre a proteção da natureza e os problemas ambientais. As fontes do acervo não trazem uma definição formal do termo nem o descrevem como corrente política, com autores e programa próprios.",
            sources: ["camara-bd-ganem-biodiversidade"],
          },
          {
            type: "paragraph",
            text: "Em Estocolmo, segundo a autora, houve conflitos entre países desenvolvidos e em desenvolvimento; a declaração final apontou o desenvolvimento econômico e o combate à pobreza como pré-condições para reduzir a degradação ambiental e consagrou a soberania dos Estados para explorar seus próprios recursos naturais. Em 1980, a Estratégia Mundial para a Conservação, da União Internacional para a Conservação da Natureza (UICN), teve como objetivo conciliar a conservação da natureza e o desenvolvimento.",
            sources: ["camara-bd-ganem-biodiversidade"],
          },
          {
            type: "definition",
            term: "Desenvolvimento sustentável",
            text: "Segundo Ganem (2012), conceito que o Relatório Brundtland, chamado Nosso Futuro Comum, de 1987, introduziu na agenda internacional, colocando “a sustentabilidade ecológica lado a lado com o crescimento econômico e a justiça social entre os componentes essenciais do bem-estar humano”. O estudo não reproduz a definição do relatório; registra que, em 2002, o pensamento dominante era o de que a proteção e o uso sustentável da biodiversidade são pré-requisitos para o desenvolvimento, e não alternativas a ele.",
            sources: ["camara-bd-ganem-biodiversidade"],
          },
          { type: "heading", text: "Meio ambiente na Constituição e na lei" },
          {
            type: "quote",
            text: "Art. 225. Todos têm direito ao meio ambiente ecologicamente equilibrado, bem de uso comum do povo e essencial à sadia qualidade de vida, impondo-se ao Poder Público e à coletividade o dever de defendê-lo e preservá-lo para as presentes e futuras gerações.",
            sourceKey: "cf88-art225",
            locator: "art. 225, caput",
          },
          {
            type: "paragraph",
            text: "Para assegurar esse direito, o § 1º do mesmo artigo incumbe ao poder público, entre outras tarefas, “exigir, na forma da lei, para instalação de obra ou atividade potencialmente causadora de significativa degradação do meio ambiente, estudo prévio de impacto ambiental, a que se dará publicidade”. A Lei nº 6.938, de 1981, que trata da Política Nacional do Meio Ambiente, define meio ambiente como “o conjunto de condições, leis, influências e interações de ordem física, química e biológica, que permite, abriga e rege a vida em todas as suas formas” e afirma que essa política visará “à compatibilização do desenvolvimento econômico-social com a preservação da qualidade do meio ambiente e do equilíbrio ecológico”.",
            sources: ["cf88-art225", "lei-6938-1981"],
          },
          {
            type: "paragraph",
            text: "A mesma lei inclui entre os instrumentos dessa política o licenciamento de atividades efetiva ou potencialmente poluidoras e exige prévio licenciamento ambiental para construir, instalar, ampliar e fazer funcionar estabelecimentos e atividades que usam recursos ambientais e podem poluir ou degradar o meio ambiente. Já o art. 170 da Constituição inclui a defesa do meio ambiente entre os princípios da ordem econômica, ao lado da livre iniciativa e da livre concorrência. Segundo Coelho e Salles (2015), a proteção do meio ambiente e dos recursos naturais está entre as competências partilhadas por União, estados e municípios.",
            sources: ["lei-6938-1981", "cf88-art170", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "Proteger e destravar: um debate real" },
          {
            type: "paragraph",
            text: "A Lei nº 15.190, de 2025, chamada Lei Geral do Licenciamento Ambiental, estabelece normas gerais para o licenciamento previsto no art. 10 da Lei nº 6.938 e, segundo a ficha da norma no Senado, regulamenta o inciso IV do § 1º do art. 225 da Constituição. O debate sobre ela reuniu argumentos de proteção ambiental e de destravamento de obras e investimentos, como mostra o caso a seguir.",
            sources: ["planalto-lei15190", "senado-norma-lei15190"],
          },
          {
            type: "example",
            title: "Caso real: a aprovação da Lei Geral do Licenciamento Ambiental",
            text: "Em 21 de maio de 2025, o Senado aprovou, por 54 votos a 13, o projeto da Lei Geral do Licenciamento Ambiental. Segundo a Agência Senado, o texto uniformiza procedimentos para a emissão de licenças e simplifica a concessão para empreendimentos de menor impacto, e vários parlamentares o apontaram como iniciativa para destravar o Brasil; a relatora afirmou que a falta de uma lei única “trava iniciativas importantes, gera litígios desnecessários e desestimula investimentos responsáveis”. Uma carta aberta de quase 100 entidades de setores produtivos apoiou o texto; entidades ligadas ao meio ambiente e aos direitos humanos o criticaram, e uma delas falou em “desmonte de procedimentos de licenciamento”. Senadores mostraram preocupação com a Licença por Adesão e Compromisso (LAC), descrita pela agência como autodeclaratória. A lei foi publicada em 8 de agosto de 2025, com vetos, e o Congresso derrubou parte deles em novembro. Partidos e associações questionam pontos da lei no Supremo Tribunal Federal; um dos autores sustenta que a flexibilização do licenciamento viola o direito ao meio ambiente equilibrado e os princípios da precaução e da proibição de retrocesso social. O caso mostra como as ideias da lição aparecem num debate concreto; não indica qual lado tem razão.",
            sources: ["agsenado-lgla-debate", "agsenado-lgla-sancao", "agsenado-lgla-vetos-derrubados", "stf-adis-lgla"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Ganem (2012) trata sobretudo da conservação da biodiversidade e não reproduz a definição de desenvolvimento sustentável do Relatório Brundtland; o acervo não define ambientalismo nem descreve grupos ambientalistas brasileiros ou seus autores. Os livros didáticos do acervo não tratam de sustentabilidade. As notícias registram declarações, que não são fatos verificados, e a lição não avalia os efeitos da nova lei. As metas internacionais de desenvolvimento sustentável são tema da próxima lição.",
          },
        ],
        relatedConcepts: [
          {
            term: "Conservar e preservar",
            explanation:
              "Na terminologia da gestão ambiental apresentada por Ganem (2012), preservar é manter os ecossistemas íntegros, sem manejo; conservar inclui a preservação e outras estratégias, como o manejo sustentável e a recuperação de áreas degradadas.",
          },
          {
            term: "Estudo prévio de impacto ambiental",
            explanation:
              "Exigência que a Constituição de 1988 (art. 225, § 1º, IV) impõe, na forma da lei, para a instalação de obra ou atividade potencialmente causadora de significativa degradação do meio ambiente, com publicidade.",
          },
          {
            term: "Licenciamento ambiental",
            explanation:
              "Instrumento da Política Nacional do Meio Ambiente (Lei nº 6.938/1981, art. 9º, IV); o prévio licenciamento é exigido para atividades que usam recursos ambientais e podem poluir ou degradar o meio ambiente (art. 10).",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Ganem (2012), a partir de quando o ambientalismo ganhou força como movimento social?",
            options: [
              { id: "a", text: "Desde o fim do século XIX, com as primeiras convenções sobre espécies." },
              { id: "b", text: "A partir da década de 1960." },
              { id: "c", text: "Somente depois da Rio+20." },
            ],
            correctOptionId: "b",
            explanation:
              "A autora afirma que o ambientalismo só ganhou força como movimento social a partir da década de 1960. As convenções do fim do século XIX, da alternativa a, tinham cunho utilitário e finalidades econômicas; a Rio+20, da alternativa c, é muito posterior e não marca o surgimento do movimento.",
          },
          {
            id: "q2",
            prompt: "O que o Relatório Brundtland fez, segundo Ganem?",
            options: [
              { id: "a", text: "Proibiu os Estados de explorar seus próprios recursos naturais." },
              { id: "b", text: "Criou a Política Nacional do Meio Ambiente." },
              { id: "c", text: "Introduziu o conceito de desenvolvimento sustentável na agenda internacional, ao lado do crescimento econômico e da justiça social." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo Ganem, o relatório, de 1987, introduziu o conceito e pôs a sustentabilidade ecológica ao lado do crescimento econômico e da justiça social. A alternativa a contraria a Declaração de Estocolmo, que consagrou a soberania dos Estados sobre seus recursos; a alternativa b confunde o relatório com a Lei nº 6.938, de 1981, uma norma brasileira.",
          },
          {
            id: "q3",
            prompt: "Que objetivo da Política Nacional do Meio Ambiente, na Lei nº 6.938/1981, combina desenvolvimento e proteção ambiental?",
            options: [
              { id: "a", text: "A compatibilização do desenvolvimento econômico-social com a preservação da qualidade do meio ambiente e do equilíbrio ecológico." },
              { id: "b", text: "A substituição do licenciamento por autodeclarações em todos os casos." },
              { id: "c", text: "A exploração dos recursos naturais sem limites, para garantir o crescimento." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 4º, I, da lei prevê essa compatibilização. A alternativa b não está na lei, que inclui o licenciamento entre os instrumentos da política e o exige previamente para atividades poluidoras; a alternativa c contraria o objetivo de preservar a qualidade ambiental.",
          },
          {
            id: "q4",
            prompt: "No debate sobre a Lei Geral do Licenciamento Ambiental, que argumento foi apresentado contra o texto, segundo a Agência Senado e o STF?",
            options: [
              { id: "a", text: "Que a falta de uma lei única trava iniciativas e desestimula investimentos." },
              { id: "b", text: "Que a flexibilização do licenciamento violaria o direito ao meio ambiente equilibrado e representaria um desmonte de procedimentos." },
              { id: "c", text: "Que o licenciamento deveria passar a ser feito apenas pelo Supremo Tribunal Federal." },
            ],
            correctOptionId: "b",
            explanation:
              "Entidades críticas falaram em desmonte de procedimentos, e autores de ações no STF sustentam a violação do direito ao meio ambiente equilibrado. A alternativa a resume o argumento da relatora a favor do projeto; a alternativa c não aparece nas fontes.",
          },
        ],
      },
      sources: [
        {
          key: "camara-bd-ganem-biodiversidade",
          supports:
            "Estudo de Roseli Senna Ganem, consultora legislativa da Câmara (Cadernos Aslegis, 2012), lido no texto integral. Sustenta, como síntese da autora: a distinção entre preservar e conservar (p. 98); os primeiros acordos e o movimento internacional de conservação (p. 99); o ambientalismo como movimento social a partir da década de 1960, citado literalmente (p. 100); a Conferência de Estocolmo e sua declaração (p. 101); a Estratégia Mundial para a Conservação (p. 102); o Relatório Brundtland e o conceito de desenvolvimento sustentável, citado literalmente (p. 102–103); e o pensamento dominante em 2002 (p. 108).",
        },
        {
          key: "cf88-art225",
          supports:
            "Sustenta a citação do caput do art. 225 e o dever do poder público de exigir estudo prévio de impacto ambiental, citado literalmente (art. 225, § 1º, IV); pela nota de escopo, o artigo não define por si só o procedimento de licenciamento.",
        },
        {
          key: "lei-6938-1981",
          supports:
            "Sustenta a definição de meio ambiente (art. 3º, I) e o objetivo de compatibilizar o desenvolvimento econômico-social com a preservação da qualidade do meio ambiente (art. 4º, I), citados literalmente, e o licenciamento como instrumento da política e exigência prévia para atividades poluidoras (art. 9º, IV, e art. 10).",
        },
        {
          key: "cf88-art170",
          supports:
            "Sustenta que a defesa do meio ambiente está entre os princípios da ordem econômica, fundada também na livre iniciativa, com a livre concorrência entre os princípios (art. 170, caput e incisos IV e VI).",
        },
        {
          key: "pnap-ciencia-politica",
          supports: "Sustenta que a proteção do meio ambiente e dos recursos naturais aparece entre as competências partilhadas por União, estados e municípios, em quadro adaptado de Souza (2005) (p. 161).",
        },
        {
          key: "planalto-lei15190",
          supports: "Sustenta que a Lei nº 15.190/2025, Lei Geral do Licenciamento Ambiental, estabelece normas gerais para o licenciamento previsto no art. 10 da Lei nº 6.938 (art. 1º).",
        },
        {
          key: "senado-norma-lei15190",
          supports: "Sustenta, pela ementa registrada na base de legislação do Senado, que a lei regulamenta o inciso IV do § 1º do art. 225 da Constituição.",
        },
        {
          key: "agsenado-lgla-debate",
          supports:
            "Notícia da Agência Senado de 21/05/2025: sustenta a aprovação por 54 votos a 13, a descrição do texto, a menção a destravar o Brasil, a fala da relatora, citada literalmente, a carta aberta de quase 100 entidades, as críticas de entidades ambientais e de direitos humanos, com citação, e a preocupação com a LAC autodeclaratória. Declarações não são fatos verificados.",
        },
        {
          key: "agsenado-lgla-sancao",
          supports: "Sustenta a publicação da Lei Geral do Licenciamento Ambiental em 8 de agosto de 2025, com vetos.",
        },
        {
          key: "agsenado-lgla-vetos-derrubados",
          supports: "Sustenta que o Congresso Nacional derrubou, em 27 de novembro de 2025, o veto a 52 pontos da lei.",
        },
        {
          key: "stf-adis-lgla",
          supports:
            "Sustenta que partidos e associações questionam pontos da lei no STF e o argumento de um dos autores de que a flexibilização do licenciamento viola o direito ao meio ambiente equilibrado e os princípios da precaução e da proibição de retrocesso social.",
        },
      ],
    },
    {
      slug: "ods-e-agenda-2030",
      number: 2,
      title: "Agenda 2030 e os Objetivos de Desenvolvimento Sustentável",
      objective: "Descrever a origem, os temas e as dimensões dos Objetivos de Desenvolvimento Sustentável segundo o Ministério do Meio Ambiente e Mudança do Clima.",
      minutes: 6,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição apresenta a Agenda 2030 e os 17 Objetivos de Desenvolvimento Sustentável (ODS), com base em duas páginas do Ministério do Meio Ambiente e Mudança do Clima (MMA) e no estudo de Ganem (2012) sobre as conferências da ONU. Ela descreve compromissos e instituições; não avalia se as metas estão sendo cumpridas.",
        blocks: [
          { type: "heading", text: "Um compromisso até 2030" },
          {
            type: "paragraph",
            text: "Segundo o MMA, a Agenda 2030 “pode ser considerada como um novo esforço e oportunidade global para promover o desenvolvimento sustentável”. Ela “visa alcançar o equilíbrio entre a prosperidade humana com a proteção do planeta” e se compromete com 17 objetivos e 169 metas, que buscam, entre outras coisas, acabar com a pobreza e a fome e combater as mudanças climáticas. O ministério participa da Agenda 2030, que, segundo a página, faz parte de um protocolo internacional da Organização das Nações Unidas (ONU).",
            sources: ["mma-agenda-2030-ods"],
          },
          {
            type: "paragraph",
            text: "A página de histórico do ministério informa que as negociações foram concluídas em agosto de 2015 e que os ODS foram adotados em setembro daquele ano, na Cúpula das Nações Unidas para o Desenvolvimento Sustentável. O processo começou em 2013, seguindo um mandato da Conferência Rio+20, e os ODS “deverão orientar as políticas nacionais e as atividades de cooperação internacional até o ano de 2030, sucedendo e atualizando os Objetivos de Desenvolvimento do Milênio (ODM)”. Segundo o MMA, o Brasil participou de todas as sessões da negociação intergovernamental.",
            sources: ["mma-historico-ods"],
          },
          {
            type: "definition",
            term: "Objetivos de Desenvolvimento Sustentável (ODS)",
            text: "Segundo o MMA, os 17 objetivos e 169 metas da Agenda 2030, com temas como erradicação da pobreza, segurança alimentar e agricultura, saúde, educação, igualdade de gênero, redução das desigualdades, energia, água e saneamento, padrões sustentáveis de produção e de consumo, mudança do clima, cidades sustentáveis, proteção dos oceanos e dos ecossistemas terrestres, crescimento econômico inclusivo, infraestrutura, governança e meios de implementação. O primeiro objetivo, por exemplo, é acabar com a pobreza em todas as suas formas, em todos os lugares.",
            sources: ["mma-historico-ods"],
          },
          { type: "heading", text: "Quatro dimensões" },
          {
            type: "comparison",
            title: "As quatro dimensões dos ODS, segundo o MMA",
            intro: "A página do MMA, que cita como fonte a ONU Brasil, distribui os 17 objetivos em quatro dimensões, mas não indica quais objetivos pertencem a cada uma.",
            orderNote: "A ordem é a da página do MMA; não indica importância.",
            items: [
              {
                label: "Social",
                heading: "Necessidades humanas",
                text: "O que abrange, segundo o MMA: as necessidades humanas, de saúde, educação, melhoria da qualidade de vida e justiça.",
                sources: ["mma-historico-ods"],
              },
              {
                label: "Econômica",
                heading: "Uso dos recursos",
                text: "O que abrange, segundo o MMA: o uso e o esgotamento dos recursos naturais, a produção de resíduos e o consumo de energia, entre outros temas.",
                sources: ["mma-historico-ods"],
              },
              {
                label: "Ambiental",
                heading: "Preservação e conservação",
                text: "O que abrange, segundo o MMA: a preservação e a conservação do meio ambiente, com ações que vão da reversão do desmatamento e da proteção das florestas e da biodiversidade ao combate à desertificação, ao uso sustentável dos oceanos e a medidas efetivas contra as mudanças climáticas.",
                sources: ["mma-historico-ods"],
              },
              {
                label: "Institucional",
                heading: "Capacidade de executar",
                text: "O que abrange, segundo o MMA: as capacidades de colocar em prática os ODS.",
                sources: ["mma-historico-ods"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "O desenho mostra que o desenvolvimento sustentável, nessa agenda, não se limita ao meio ambiente: a página do MMA observa que uma das dimensões dos ODS está ligada diretamente ao meio ambiente, ao lado das dimensões social, econômica e institucional.",
            sources: ["mma-agenda-2030-ods", "mma-historico-ods"],
          },
          { type: "heading", text: "Antes e depois de 2015" },
          {
            type: "paragraph",
            text: "O estudo de Ganem (2012), escrito antes da adoção dos ODS, mostra compromissos anteriores. A Cúpula Mundial sobre Desenvolvimento Sustentável de 2002, a Rio+10, fixou metas como reduzir significativamente o ritmo de perda de biodiversidade até 2010. Na Rio+20, segundo a autora, um dos dois temas centrais foi a Economia Verde, com poucos avanços na discussão sobre instrumentos econômicos; o documento final, O Futuro que Queremos, determinou a organização de um grupo de trabalho para estudar indicadores complementares ao PIB que incluíssem o valor dos recursos naturais e a qualidade de vida.",
            sources: ["camara-bd-ganem-biodiversidade"],
          },
          {
            type: "paragraph",
            text: "No Brasil, segundo o MMA, a Comissão Nacional para os Objetivos de Desenvolvimento Sustentável foi criada pelo Decreto nº 8.892, de 2016, para internalizar, difundir e dar transparência ao processo de implementação da Agenda 2030; em 2019, o decreto foi revogado e a comissão, extinta. O Decreto nº 11.704, de 2023, instituiu novamente a comissão (CNODS), com composição ampliada, como instância colegiada paritária e consultiva, ligada à Secretaria de Governo da Presidência da República. Para o ministério, “A boa governança, a integração de políticas e a participação social são questões cruciais para a implementação bem-sucedida dos ODS no Brasil.”",
            sources: ["mma-historico-ods", "mma-agenda-2030-ods"],
          },
          {
            type: "example",
            title: "Situação hipotética: o plano de Vale do Sabiá",
            text: "A prefeitura da cidade fictícia de Vale do Sabiá decide organizar seu plano de governo pelas quatro dimensões dos ODS. Uma obra de saneamento entra em discussão, e o objetivo 6, sobre água e saneamento, é lembrado. Um técnico classifica a obra na dimensão social, porque afeta a saúde; outro, na ambiental, porque reduz a poluição dos rios; um terceiro lembra que a execução depende da capacidade da prefeitura, o que remete à dimensão institucional. As dimensões descritas pelo MMA ajudam a ver vários lados da mesma decisão; o exemplo não indica como classificar a obra, pois a página do ministério não distribui os objetivos entre as dimensões, nem diz se a obra deve ser feita.",
            sources: ["mma-historico-ods"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As páginas do MMA listam os 17 objetivos, mas não as 169 metas, não explicam como os objetivos se distribuem nas dimensões e não avaliam o cumprimento da Agenda no Brasil. O acervo não traz o documento da ONU nem os relatórios indicados nas páginas. Ganem (2012) foi escrito antes da adoção dos ODS e trata das metas anteriores sobre biodiversidade.",
          },
        ],
        relatedConcepts: [
          {
            term: "Objetivos de Desenvolvimento do Milênio (ODM)",
            explanation: "Segundo o MMA, objetivos que os ODS sucederam e atualizaram; a página não os descreve.",
          },
          {
            term: "Rio+20",
            explanation:
              "Conferência cujo mandato, segundo o MMA, deu início ao processo dos ODS; para Ganem (2012), teve a Economia Verde como um de seus dois temas centrais.",
          },
          {
            term: "CNODS",
            explanation: "Comissão Nacional para os Objetivos de Desenvolvimento Sustentável; segundo o MMA, instância colegiada paritária e consultiva, instituída novamente em 2023.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo o MMA, quando e onde os ODS foram adotados?",
            options: [
              { id: "a", text: "Em 1972, na Conferência de Estocolmo." },
              { id: "b", text: "Em 2002, na Rio+10." },
              { id: "c", text: "Em setembro de 2015, na Cúpula das Nações Unidas para o Desenvolvimento Sustentável." },
            ],
            correctOptionId: "c",
            explanation:
              "A página de histórico do MMA registra a adoção em setembro de 2015, depois de negociações concluídas em agosto. Estocolmo, em 1972, e a Rio+10, em 2002, são conferências anteriores descritas por Ganem (2012); a Rio+10 fixou metas sobre biodiversidade, não os ODS.",
          },
          {
            id: "q2",
            prompt: "Qual dimensão dos ODS, segundo o MMA, diz respeito às capacidades de colocar em prática os objetivos?",
            options: [
              { id: "a", text: "Institucional." },
              { id: "b", text: "Social." },
              { id: "c", text: "Econômica." },
            ],
            correctOptionId: "a",
            explanation:
              "Na descrição do MMA, a dimensão institucional trata das capacidades de colocar em prática os ODS. A social se relaciona às necessidades humanas, como saúde e educação; a econômica, ao uso e ao esgotamento dos recursos naturais, aos resíduos e à energia.",
          },
          {
            id: "q3",
            prompt: "O que aconteceu com a Comissão Nacional para os ODS, segundo o MMA?",
            options: [
              { id: "a", text: "Existe sem interrupção desde 2015." },
              { id: "b", text: "Foi criada em 2016, extinta em 2019 e instituída novamente em 2023, com composição ampliada." },
              { id: "c", text: "Foi substituída pelo próprio Ministério do Meio Ambiente." },
            ],
            correctOptionId: "b",
            explanation:
              "O MMA registra a criação pelo Decreto nº 8.892/2016, a revogação e a extinção em 2019 e a nova instituição pelo Decreto nº 11.704/2023. A alternativa a ignora a interrupção; a alternativa c não tem apoio na página, que descreve a CNODS ligada à Secretaria de Governo da Presidência.",
          },
          {
            id: "q4",
            prompt: "Que objetivos os ODS sucederam e atualizaram?",
            options: [
              { id: "a", text: "As metas da Rio+10 para a biodiversidade." },
              { id: "b", text: "Os princípios da Declaração de Estocolmo." },
              { id: "c", text: "Os Objetivos de Desenvolvimento do Milênio (ODM)." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo o MMA, os ODS sucedem e atualizam os ODM. As metas da Rio+10 e a Declaração de Estocolmo são compromissos anteriores descritos por Ganem (2012), mas a página do ministério não os apresenta como antecessores diretos dos ODS.",
          },
        ],
      },
      sources: [
        {
          key: "mma-agenda-2030-ods",
          supports:
            "Página do MMA: sustenta, com citações literais, a Agenda 2030 como novo esforço global para promover o desenvolvimento sustentável, o equilíbrio entre prosperidade humana e proteção do planeta, os 17 objetivos e 169 metas e a boa governança, a integração de políticas e a participação social como questões cruciais; e a participação do MMA e a dimensão ligada diretamente ao meio ambiente.",
        },
        {
          key: "mma-historico-ods",
          supports:
            "Página do MMA: sustenta a conclusão das negociações e a adoção dos ODS em 2015, o processo iniciado em 2013 com mandato da Rio+20, a orientação das políticas até 2030 e a sucessão dos ODM (citada literalmente), a participação do Brasil, a lista de temas e de objetivos, as quatro dimensões e a trajetória da CNODS (Decretos nº 8.892/2016 e nº 11.704/2023).",
        },
        {
          key: "camara-bd-ganem-biodiversidade",
          supports:
            "Sustenta as metas da Rio+10, de 2002 (p. 106), e, sobre a Rio+20, a Economia Verde como um dos dois temas centrais e o grupo de trabalho sobre indicadores complementares ao PIB (p. 116).",
        },
      ],
    },
    {
      slug: "esquerda-direita-e-progressismo",
      number: 3,
      title: "Esquerda, direita e a palavra progressista",
      objective: "Explicar a origem e os critérios da distinção entre esquerda e direita e reconhecer o que as fontes dizem, e não dizem, sobre o progressismo.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata da escala esquerda-direita: de onde vêm os termos, que critérios os autores usam para separá-los e por que é difícil classificar partidos nela. As fontes são um artigo de Fernando Scheeffer (2018), publicado pela Câmara dos Deputados, os livros didáticos de Coelho (2014) e de Coelho e Salles (2015) e a monografia de Mendes (2009). No fim, a lição registra como a palavra progressista aparece nas fontes, que não definem o progressismo. A lição descreve, sem classificar partidos ou pessoas.",
        blocks: [
          { type: "heading", text: "De onde vêm os termos" },
          {
            type: "paragraph",
            text: "Segundo Scheeffer (2018), os termos surgiram na Revolução Francesa, em 1789, quando os representantes que elaboravam a primeira constituição francesa se posicionaram em lugares diferentes do plenário. De modo simplificado, à esquerda sentaram-se delegados identificados com o igualitarismo e com a busca de uma reforma social; à direita, um grupo identificado com a aristocracia e o conservadorismo. A origem é espacial, mas os termos passaram a indicar perfis político-ideológicos distintos.",
            sources: ["camara-bd-scheeffer-espectro-ideologico"],
          },
          {
            type: "paragraph",
            text: "Sobre o sentido atual das palavras, o autor identifica três grandes interpretações: uma minoria de autores acredita que elas mantêm o sentido que tinham na Revolução Francesa; outros defendem que não faz mais sentido usá-las; e um terceiro grupo, a grande maioria, propõe atualizar seus significados.",
            sources: ["camara-bd-scheeffer-espectro-ideologico"],
          },
          { type: "heading", text: "Que critério separa esquerda e direita" },
          {
            type: "definition",
            term: "Esquerda e direita, no critério de Bobbio",
            text: "Na síntese de Scheeffer (2018), para Norberto Bobbio a esquerda prioriza a igualdade em detrimento da liberdade, enquanto, para a direita, a liberdade deve ser conservada, mantendo desigualdades tidas como naturais. Mendes (2009) usa a mesma acepção: seriam de esquerda as forças e as lideranças políticas “animadas e inspiradas pela perspectiva da igualdade”, critério pelo qual ele inclui o anarquismo nesse campo.",
            sources: ["camara-bd-scheeffer-espectro-ideologico", "camara-bd-mendes-anarquismo-1917"],
          },
          {
            type: "paragraph",
            text: "Outro critério frequente é o papel do Estado. Coelho (2014) usa a imagem de um pêndulo: nas sociedades capitalistas, o Estado fica à esquerda e o mercado à direita, e a sociedade oscila entre esses princípios opostos, ora com mais liberdade de mercado, ora com mais intervenção do Estado. O próprio autor considera a imagem insuficiente para explicar como as relações entre Estado e mercado se estabelecem em cada momento e prefere a figura da espiral, porque essas relações nunca se repetem. Scheeffer adverte, com base em Couto (2014), que reduzir a escala à maior ou menor intervenção estatal é uma grande simplificação, pois alguns intervencionismos podem ser de direita.",
            sources: ["pnap-estado-governo-mercado", "camara-bd-scheeffer-espectro-ideologico"],
          },
          { type: "heading", text: "O centro e a polarização" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) afirmam que, no Brasil, como em todos os regimes democráticos, a vida política gravita em torno de dois polos que reúnem os partidos e expressam posições opostas. Para explicar esse caráter dual, citam o cientista político francês Maurice Duverger:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "o centro não existe em política: pode existir partido de centro, mas não tendência de centro, doutrina de centro.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 138",
          },
          {
            type: "paragraph",
            text: "Na mesma passagem, Duverger chama de centro o lugar em que se juntam os moderados das tendências opostas, sempre dividido entre centro-esquerda e centro-direita. Os autores concluem que a polarização entre direita e esquerda é inerente aos regimes democráticos e que, embora essas noções possam ter perdido o significado e a clareza que tinham décadas atrás, a polarização permanece.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Classificar partidos" },
          {
            type: "paragraph",
            text: "Scheeffer observa que há várias formas de situar partidos na escala: estudar manifestos e programas, ouvir especialistas, perguntar aos próprios políticos ou à população. Para ele, a análise do comportamento efetivo, como os votos dos parlamentares, é um dos métodos mais importantes. Ao comparar a classificação tradicional dos partidos brasileiros com 24 votações nominais de caráter ideológico na Câmara, entre 2011 e 2015, o autor encontrou dissonâncias importantes em relação ao que a Ciência Política costuma apontar. Ele separa temas clássicos, como intervenção na economia, tributos e legislação trabalhista, dos chamados novos temas, associados pelo autor a questões pós-materialistas e culturais.",
            sources: ["camara-bd-scheeffer-espectro-ideologico"],
          },
          {
            type: "paragraph",
            text: "Nesse quadro, questões pós-materialistas, como qualidade de vida, preservação ambiental e autoexpressão, ganham espaço depois de alcançada a segurança material. Segundo o autor, as questões ambientais ainda se relacionam com as distinções clássicas, porque envolvem mais ou menos regulação estatal, o que não ocorre com as questões morais. A esquerda também muda com o tempo: o artigo de Ribeiro (2023) trata do momento em que o pensamento político de esquerda no Brasil “se abriu aos valores democráticos e passou a falar a linguagem dos direitos humanos”.",
            sources: ["camara-bd-scheeffer-espectro-ideologico", "ril-238-cultura-politica-esquerda"],
          },
          {
            type: "example",
            title: "Situação hipotética: duas votações na Câmara de Porto Lindo",
            text: "Na Câmara Municipal da cidade fictícia de Porto Lindo, um vereador vota a favor de aumentar um tributo para financiar escolas públicas e, na semana seguinte, vota com outro grupo de colegas num projeto sobre um tema moral. Pelos critérios da lição, a classificação dele depende da pergunta: no tema clássico dos tributos para financiar serviços do Estado, o voto se aproxima do que Scheeffer (2018) descreve como posição de esquerda; nos temas morais, o autor observa que as posições não seguem necessariamente as distinções clássicas. O exemplo mostra como o critério muda a classificação; não indica onde o vereador deveria estar nem qual voto é o certo.",
            sources: ["camara-bd-scheeffer-espectro-ideologico"],
          },
          { type: "heading", text: "E o progressismo?" },
          {
            type: "paragraph",
            text: "As fontes do acervo não definem o progressismo. A palavra progressista aparece nelas em outros sentidos: Coelho e Salles (2015) relatam que, para Marx, o capitalismo desempenhou o papel progressista de libertar o homem das condições de dominação das sociedades tradicionais; Pinto (2017) escreve que não se pode atribuir ao nacionalismo latino-americano uma natureza de direita ou de esquerda, reacionário ou progressista. Nos dois casos, a palavra qualifica um papel ou uma posição, sem nomear uma corrente.",
            sources: ["pnap-ciencia-politica", "camara-bd-pinto-laclau-populismo"],
          },
          {
            type: "limit",
            title: "Sem definição de progressismo",
            text: "Como nenhuma fonte do acervo define o progressismo, a lição não o define, não o classifica como corrente ou movimento e não o associa a partidos, grupos ou pessoas.",
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Scheeffer (2018) resume autores como Bobbio, Giddens e Heywood, cujas obras não estão no acervo, e apresenta a sua sistematização das diferenças entre esquerda e direita como simplificadora, feita para fins didáticos. Coelho (2014) usa esquerda e direita para descrever o papel do Estado e do mercado, não para classificar partidos. A lição não posiciona partidos, pessoas ou correntes na escala; o nacionalismo e o populismo, temas das próximas lições, também são difíceis de situar nela.",
          },
        ],
        relatedConcepts: [
          {
            term: "Escala esquerda-direita",
            explanation: "Escala usada para classificar partidos; segundo Scheeffer (2018), há várias formas de fazer essa classificação, e os resultados podem divergir.",
          },
          {
            term: "Pós-materialismo",
            explanation:
              "Na síntese de Scheeffer (2018), a valorização de questões como qualidade de vida, preservação ambiental e autoexpressão depois de alcançada a segurança material.",
          },
          {
            term: "Polarização",
            explanation:
              "Para Coelho e Salles (2015), a oposição entre direita e esquerda, inerente aos regimes democráticos, que permanece mesmo que essas noções tenham perdido clareza.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Scheeffer (2018), de onde vêm os termos esquerda e direita?",
            options: [
              { id: "a", text: "Da Revolução Francesa, quando os representantes se posicionaram em lugares diferentes do plenário." },
              { id: "b", text: "Da Revolução Russa de 1917." },
              { id: "c", text: "Da Constituição brasileira de 1988." },
            ],
            correctOptionId: "a",
            explanation:
              "O autor situa a origem em 1789, nos trabalhos da primeira constituição francesa. As alternativas b e c citam marcos que as fontes não associam à origem dos termos; a Constituição de 1988 é muito posterior ao uso da distinção.",
          },
          {
            id: "q2",
            prompt: "No critério de Bobbio, resumido por Scheeffer e adotado por Mendes (2009), o que distingue a esquerda?",
            options: [
              { id: "a", text: "A defesa do mercado autorregulado." },
              { id: "b", text: "A prioridade dada à igualdade." },
              { id: "c", text: "A recusa de participar de eleições." },
            ],
            correctOptionId: "b",
            explanation:
              "Para Bobbio, segundo Scheeffer, a esquerda prioriza a igualdade; Mendes chama de esquerda as forças animadas pela perspectiva da igualdade. A alternativa a corresponde, na imagem do pêndulo de Coelho (2014), ao polo da direita; a alternativa c não aparece nas fontes como critério.",
          },
          {
            id: "q3",
            prompt: "Segundo Duverger, citado por Coelho e Salles (2015), o que é o centro?",
            options: [
              { id: "a", text: "Uma doutrina própria, independente da esquerda e da direita." },
              { id: "b", text: "O partido que sempre vence as eleições." },
              { id: "c", text: "O lugar em que se juntam os moderados das tendências opostas; pode haver partido de centro, mas não doutrina de centro." },
            ],
            correctOptionId: "c",
            explanation:
              "Duverger afirma que o centro não existe em política como tendência ou doutrina, embora possa existir partido de centro. A alternativa a contraria diretamente a citação; a alternativa b não tem apoio nas fontes.",
          },
          {
            id: "q4",
            prompt: "O que as fontes do acervo dizem sobre o progressismo?",
            options: [
              { id: "a", text: "Não o definem; a palavra progressista aparece em outros sentidos, como o papel que Marx atribuía ao capitalismo." },
              { id: "b", text: "Definem-no como a ala moderada da direita." },
              { id: "c", text: "Descrevem-no como uma corrente com autores e programa próprios." },
            ],
            correctOptionId: "a",
            explanation:
              "Nenhuma fonte do acervo define o progressismo; a palavra aparece como qualificação, em Coelho e Salles (2015) e em Pinto (2017). As alternativas b e c atribuem às fontes definições que elas não trazem.",
          },
        ],
      },
      sources: [
        {
          key: "camara-bd-scheeffer-espectro-ideologico",
          supports:
            "Artigo de Fernando Scheeffer (E-legis, 2018), lido no texto integral do PDF da Biblioteca Digital da Câmara. Sustenta: os métodos de classificação, o comportamento efetivo e a comparação com 24 votações nominais na Câmara (2011–2015), com dissonâncias (resumo e introdução, p. 119–121); a origem dos termos na Revolução Francesa e as três interpretações atuais (p. 121); o critério de Bobbio e a advertência sobre reduzir a escala ao tamanho do Estado (p. 122); os temas clássicos e a sistematização feita para fins didáticos (p. 124); e as questões pós-materialistas, os novos temas e a relação das questões ambientais e morais com as distinções clássicas (p. 124–125).",
        },
        {
          key: "camara-bd-mendes-anarquismo-1917",
          supports: "Sustenta a acepção de esquerda de Bobbio adotada pelo autor, citada literalmente, e a inclusão do anarquismo nesse campo (p. 14).",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor, o movimento pendular entre liberdade de mercado e intervenção do Estado (p. 21), o Estado situado à esquerda e o mercado à direita (p. 22) e a insuficiência da imagem do pêndulo, substituída pela da espiral (p. 23).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a apresentação de Duverger como cientista político francês (p. 132), a citação sobre o centro, os dois polos da vida política democrática e a permanência da polarização (p. 138), e o papel progressista que Marx atribuía ao capitalismo (p. 66).",
        },
        {
          key: "ril-238-cultura-politica-esquerda",
          supports:
            "Sustenta, como tese do autor, o momento em que o pensamento político de esquerda no Brasil se abriu aos valores democráticos e passou a falar a linguagem dos direitos humanos (resumo, citado literalmente).",
        },
        {
          key: "camara-bd-pinto-laclau-populismo",
          supports: "Sustenta a passagem segundo a qual não se pode atribuir ao nacionalismo na América Latina uma natureza de direita ou de esquerda, reacionário ou progressista (p. 32).",
        },
      ],
    },
    {
      slug: "nacionalismo",
      number: 4,
      title: "Nacionalismo",
      objective: "Identificar como as fontes do acervo descrevem o nacionalismo em diferentes momentos e por que ele é difícil de situar na escala esquerda-direita.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição mostra como as fontes do acervo tratam o nacionalismo: como corrente que dividiu o Congresso na primeira década da República, segundo Ana Luiza Backes (2011), consultora legislativa da Câmara dos Deputados; como traço do período Vargas, segundo Coelho e Salles (2015); e como bandeira que, para Pinto (2017), não pertence nem à esquerda nem à direita. A lição descreve esses usos, sem avaliá-los.",
        blocks: [
          { type: "heading", text: "Um divisor de águas na República" },
          {
            type: "paragraph",
            text: "Para Backes (2011), “O nacionalismo foi um importante divisor de águas na República Velha, especialmente na sua primeira década.” Nos primeiros anos da República, a atuação de potências estrangeiras em momentos-chave acirrou os ânimos: durante a Revolta da Armada, navios portugueses acolheram revoltosos e outros países ameaçaram intervir; a França invadiu o Amapá, e ingleses invadiram a ilha de Trindade. Segundo a autora, não importa decidir se as ameaças à soberania eram reais ou exageradas: o que interessa é que “o nacionalismo e a defesa altaneira da Nação tornam-se um importante catalizador das energias políticas”.",
            sources: ["camara-bd-backes-nacionalismo"],
          },
          {
            type: "definition",
            term: "Corrente nacionalista, em Backes",
            text: "Na tese de Backes (2011), o conjunto de forças, sobretudo os chamados florianistas, que reivindicavam a herança de Floriano Peixoto, e os jacobinos, que no início da República resistiam no Congresso a medidas econômicas exigidas por banqueiros estrangeiros. Várias de suas lideranças defendiam o intervencionismo do Estado, a proteção à indústria, críticas ao liberalismo e um forte nacionalismo. A autora ressalta que “não se pretende defender que existia uma organização nacionalista coesa e organizada”.",
            sources: ["camara-bd-backes-nacionalismo"],
          },
          {
            type: "paragraph",
            text: "Um episódio de 1896 ilustra o quadro. A Itália apresentou reclamações de cidadãos italianos que se diziam lesados em negócios privados no Brasil, e o governo aceitou resolvê-las por protocolos com arbitragem internacional, que dependiam de votação no Congresso. Muitos parlamentares viram nisso uma perda de soberania; o público lotou as galerias, e uma petição contrária aos protocolos foi apresentada à Câmara, segundo Backes “a primeira petição popular apresentada à Câmara dos Deputados em toda sua história”. O acordo acabou rejeitado por unanimidade.",
            sources: ["camara-bd-backes-nacionalismo"],
          },
          {
            type: "paragraph",
            text: "Backes observa que, nesses debates, a soberania ameaçada e os direitos da Nação ocupavam todo o espaço, sem lugar para os direitos individuais, e que a maior parte das intervenções nacionalistas parecia mais próxima da concepção positivista, que privilegia o Estado; a maior parte dos jacobinos defendia, por exemplo, o direito de expulsar anarquistas como essencial à soberania, tema que o módulo Anarquismos trata para o ano de 1917. A mobilização jacobina obrigava os parlamentares a se posicionar como defensores ou traidores da Pátria, o que dificultava aprovar as reformas pedidas pelos credores. Para a autora, a elite cafeeira paulista só consolidou sua hegemonia, isto é, seu predomínio, depois de conter e isolar essa corrente, num arranjo que reforçou o poder regional dos governadores.",
            sources: ["camara-bd-backes-nacionalismo"],
          },
          { type: "heading", text: "O todo antes das partes" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) associam o nacionalismo a outro momento. Ao descrever o período Vargas, em que a legislação corporativa buscava organizar os interesses de patrões e empregados a partir do Estado, os autores escrevem:",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "No Brasil desse período, o todo vem antes das partes, o Estado precede a sociedade e a organiza, e os interesses individuais são subsumidos dentro dos interesses maiores da Nação – não por acaso esse é o período do auge do nacionalismo no País.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 151",
          },
          {
            type: "paragraph",
            text: "Barros (2019), em estudo sobre o populismo, observa que o povo também pode ser constituído politicamente por afetos nacionalistas: “Os mitos fundadores de uma nação são exaltados e os patriotas são chamados a lutarem contra os entreguistas da pátria ou contra identidades que ameaçam a identidade nacional.” Esse uso aproxima o nacionalismo do populismo, tema da próxima lição.",
            sources: ["camara-bd-barros-discurso-populista"],
          },
          { type: "heading", text: "Nem de esquerda nem de direita?" },
          {
            type: "paragraph",
            text: "Pinto (2017), ao comentar a obra de Ernesto Laclau, toma o nacionalismo na América Latina como exemplo clássico de um tema recorrente nos embates políticos de muitos países desde que se tornaram independentes, no século XIX:",
            sources: ["camara-bd-pinto-laclau-populismo"],
          },
          {
            type: "quote",
            text: "Mas a ele não é possível atribuir uma natureza ideológica de direita ou de esquerda, reacionário ou progressista, pois tem funcionado como um significante flutuante associado tanto a governos militares ditatoriais, como a discursos radicais de esquerda anti-imperialistas.",
            sourceKey: "camara-bd-pinto-laclau-populismo",
            locator: "p. 32",
          },
          {
            type: "definition",
            term: "Significante flutuante",
            text: "Na definição de Laclau citada por Pinto (2017), aquele que “se despreende de cadeia de equivalências e fica como que a disposição de diferentes articulações discursivas”; ou seja, um símbolo que fica à disposição de discursos políticos diferentes. Scheeffer (2018), resumindo Heywood, registra ainda o debate sobre se o nacionalismo é uma ideologia por si só ou apenas um adorno de outras ideologias, chamadas de anfitriãs.",
            sources: ["camara-bd-pinto-laclau-populismo", "camara-bd-scheeffer-espectro-ideologico"],
          },
          {
            type: "example",
            title: "Situação hipotética: o empréstimo de Porto Lindo",
            text: "Na cidade fictícia de Porto Lindo, a Câmara Municipal precisa aprovar um empréstimo de bancos estrangeiros que exigem, em troca, cortes de despesas e novos impostos. Um grupo de vereadores chama o acordo de submissão aos credores e organiza atos públicos em defesa da autonomia da cidade; outro diz que, sem o empréstimo, a cidade perderá credibilidade. Com a análise de Backes (2011), a pergunta deixa de ser só quem está certo: como o apelo à soberania afeta a capacidade de o governo obter apoio na Câmara? Com Pinto (2017), cabe perguntar se a bandeira da autonomia pertence a um lado da escala esquerda-direita. O exemplo organiza a discussão; não indica qual decisão é a certa.",
            sources: ["camara-bd-backes-nacionalismo", "camara-bd-pinto-laclau-populismo"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As fontes tratam do nacionalismo em momentos e lugares específicos: o Congresso da primeira década da República (Backes, 2011), o período Vargas (Coelho e Salles, 2015) e a América Latina, num comentário de Pinto (2017). Nenhuma traz uma definição geral de nacionalismo nem textos de autores que se declarem nacionalistas. Backes estuda debates parlamentares, e não uma organização coesa.",
          },
        ],
        relatedConcepts: [
          {
            term: "Soberania",
            explanation:
              "Nos debates descritos por Backes (2011), valor invocado pelos nacionalistas contra a arbitragem internacional de reclamações privadas e contra as exigências de credores estrangeiros.",
          },
          {
            term: "Jacobinos",
            explanation: "Segundo Backes (2011), parlamentares nacionalistas do início da República que polarizavam os debates e realizavam mobilizações populares.",
          },
          {
            term: "Corporativismo",
            explanation: "Segundo Coelho e Salles (2015), a organização dos interesses de patrões e empregados a partir do Estado, característica do período Vargas.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Backes (2011), que papel o nacionalismo teve na primeira década da República?",
            options: [
              { id: "a", text: "Foi a doutrina oficial do governo de Campos Sales." },
              { id: "b", text: "Foi um importante divisor de águas, que polarizava os debates no Congresso." },
              { id: "c", text: "Não teve presença no Congresso, apenas na imprensa." },
            ],
            correctOptionId: "b",
            explanation:
              "Para Backes, o nacionalismo foi um importante divisor de águas e polarizava os debates parlamentares. A alternativa a inverte o quadro: segundo a autora, o governo de Campos Sales precisou conter e isolar a corrente nacionalista; a alternativa c contraria o estudo, baseado justamente nos debates do Congresso.",
          },
          {
            id: "q2",
            prompt: "Segundo Coelho e Salles (2015), o que caracterizava o período Vargas?",
            options: [
              { id: "a", text: "O predomínio dos interesses individuais sobre os interesses da Nação." },
              { id: "b", text: "A ausência de qualquer organização dos interesses pelo Estado." },
              { id: "c", text: "O todo vinha antes das partes, e os interesses individuais eram subsumidos nos interesses maiores da Nação." },
            ],
            correctOptionId: "c",
            explanation:
              "Os autores descrevem esse período como o auge do nacionalismo no país, com o Estado precedendo e organizando a sociedade. A alternativa a inverte a citação; a alternativa b contraria a descrição da legislação corporativa, que organizava os interesses de patrões e empregados a partir do Estado.",
          },
          {
            id: "q3",
            prompt: "Por que, para Pinto (2017), não se pode atribuir ao nacionalismo latino-americano uma natureza de direita ou de esquerda?",
            options: [
              { id: "a", text: "Porque funcionou como significante flutuante, associado tanto a governos militares ditatoriais quanto a discursos de esquerda anti-imperialistas." },
              { id: "b", text: "Porque só existiu em governos de esquerda." },
              { id: "c", text: "Porque é sempre uma ideologia completa, com programa próprio." },
            ],
            correctOptionId: "a",
            explanation:
              "Pinto descreve o nacionalismo como significante flutuante, usado por discursos opostos. A alternativa b contraria a própria citação, que menciona governos militares ditatoriais; a alternativa c apresenta como certo o que, segundo Scheeffer (2018), é objeto de debate: se o nacionalismo é ideologia por si só ou adorno de outras.",
          },
          {
            id: "q4",
            prompt: "Como Backes (2011) descreve a corrente nacionalista do início da República?",
            options: [
              { id: "a", text: "Como uma organização coesa, com programa único e direção central." },
              { id: "b", text: "Como um conjunto de forças, sobretudo florianistas e jacobinos, sem organização coesa, que polarizava os debates." },
              { id: "c", text: "Como um partido nacional que governou todo o período." },
            ],
            correctOptionId: "b",
            explanation:
              "A autora afirma não pretender defender a existência de uma organização nacionalista coesa e organizada, mas mostra que o tema polarizava os debates. As alternativas a e c atribuem à corrente uma organização que o estudo expressamente não afirma.",
          },
        ],
      },
      sources: [
        {
          key: "camara-bd-backes-nacionalismo",
          supports:
            "Artigo de Ana Luiza Backes, consultora legislativa da Câmara (Cadernos Aslegis, 2011), lido no texto integral. Sustenta, como tese da autora: as forças nacionalistas, florianistas e jacobinas, e a resistência às medidas exigidas pelos banqueiros (p. 95); o nacionalismo como divisor de águas, citado literalmente (p. 96); as intervenções estrangeiras e o nacionalismo como catalisador das energias políticas, citado literalmente (p. 97); as posições das lideranças florianistas (p. 97–98); a questão dos protocolos italianos e a primeira petição popular, citada literalmente (p. 98–100); a rejeição unânime, a defesa da expulsão de anarquistas e a proximidade com a concepção positivista (p. 102); a ressalva sobre a falta de organização coesa, citada literalmente (p. 103); a polarização entre defensores e traidores da Pátria (p. 104); e a contenção da corrente, a hegemonia cafeeira e o regionalismo (p. 109–110).",
        },
        {
          key: "pnap-ciencia-politica",
          supports: "Sustenta a legislação corporativa do período Vargas (p. 150) e a citação sobre o auge do nacionalismo no país (p. 151), como interpretação dos autores.",
        },
        {
          key: "camara-bd-barros-discurso-populista",
          supports: "Sustenta, como síntese do autor, a constituição do povo por afetos nacionalistas, citada literalmente (p. 13).",
        },
        {
          key: "camara-bd-pinto-laclau-populismo",
          supports:
            "Sustenta o nacionalismo latino-americano como exemplo de significante flutuante, citado literalmente, e a definição de significante flutuante de Laclau, citada literalmente (p. 32).",
        },
        {
          key: "camara-bd-scheeffer-espectro-ideologico",
          supports: "Sustenta, na síntese de Heywood feita pelo autor, o debate sobre se o nacionalismo é ideologia por si só ou adorno de ideologias anfitriãs (p. 125).",
        },
      ],
    },
    {
      slug: "nacionalismo-populismo-e-progressismo",
      number: 5,
      title: "Populismo: um termo impreciso e vários enquadramentos",
      objective: "Comparar os enquadramentos do populismo nas fontes do acervo e reconhecer por que o termo é considerado impreciso.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata do populismo, termo que Coelho e Salles (2015) consideram impreciso por seu uso amplo e indiscriminado. Ela compara quatro maneiras de entendê-lo, com base no livro desses autores e em estudos publicados pela Câmara dos Deputados e pelo Senado: Barros (2019), Pinto (2017) e Godoy e Costa (2023). A lição descreve os enquadramentos, sem classificar governos ou líderes como populistas.",
        blocks: [
          { type: "heading", text: "Um termo de muitos usos" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) lembram que o populismo é um termo incorporado ao jargão político e que, “Por causa de sua ampla e indiscriminada utilização, é um termo bastante impreciso”, o que permite atribuir-lhe conotações diferentes conforme o momento e o discurso. Na academia, foi uma categoria central para analisar o Brasil, sobretudo entre 1945 e 1964, também com controvérsias. Barros (2019), em dissertação defendida no centro de formação da Câmara dos Deputados, observa que, menos na academia e mais na mídia, a palavra é usada para designar pejorativamente fenômenos políticos.",
            sources: ["pnap-ciencia-politica", "camara-bd-barros-discurso-populista"],
          },
          { type: "heading", text: "Quatro enquadramentos" },
          {
            type: "comparison",
            title: "Quatro maneiras de entender o populismo",
            intro: "Os quadros seguem o mesmo roteiro: o que é o populismo, traço central e limite, conforme a fonte.",
            orderNote: "A ordem segue a apresentação de Barros (2019), seguida do enquadramento crítico; não indica preferência.",
            items: [
              {
                label: "Sociologia brasileira",
                heading: "O Estado de Compromisso",
                text: "O que é: segundo Coelho e Salles (2015), “a relação direta estabelecida entre o governo e as massas, com os contornos de classe sendo diluídos”. Traço central: na leitura de Weffort, depois de 1930 nenhum grupo detinha sozinho o poder, e o Estado de Compromisso se apoiava nas massas populares urbanas por meio de líderes. Limite: Barros registra críticas, como a de Ângela de Castro Gomes, que prefere falar em trabalhismo para destacar o papel ativo dos trabalhadores.",
                sources: ["pnap-ciencia-politica", "camara-bd-barros-discurso-populista"],
              },
              {
                label: "Ideacional",
                heading: "Uma ideologia hospedeira",
                text: "O que é: para Mudde e Kaltwasser, na síntese de Barros (2019), uma ideologia hospedeira, sem programa político próprio, que depende de outra ideologia para ter conteúdo claro. Traço central: a sociedade dividida em dois campos homogêneos e antagônicos, o povo e a elite; por isso, um líder pode ser considerado populista “independentemente de ser de esquerda, direita, nativista, extremista ou religioso”. Limite: Barros nota que essa divisão parece ausente da ideia de Estado de Compromisso.",
                sources: ["camara-bd-barros-discurso-populista"],
              },
              {
                label: "Discursivo",
                heading: "A construção do povo",
                text: "O que é: para Ernesto Laclau, segundo Barros (2019) e Pinto (2017), uma forma de constituição do político, em que demandas não atendidas se tornam equivalentes diante de um adversário comum e formam um povo. Traço central: um nome ou símbolo passa a representar todas essas demandas. Limite: para Pinto, o populismo “não consegue se realizar totalmente como projeto político em cenários de concorrência democrática”.",
                sources: ["camara-bd-barros-discurso-populista", "camara-bd-pinto-laclau-populismo"],
              },
              {
                label: "Crítico",
                heading: "Uma ameaça às instituições",
                text: "O que é: para Godoy e Costa (2023), um fenômeno que ameaça a democracia e que, segundo os autores, evoluiu a ponto de se infiltrar no Poder Judiciário. Traço central: as cortes atuam como pontos de veto (veto points), isto é, instâncias capazes de barrar decisões, contra essas ameaças; o risco apontado é o de decisões que transcendem a lei. Limite: o acervo traz só o resumo do artigo.",
                sources: ["ril-240-populismo-judiciario"],
              },
            ],
          },
          {
            type: "definition",
            term: "Significante vazio",
            text: "Na teoria de Laclau resumida por Barros (2019), o nome ou símbolo que, embora venha de uma das demandas, passa a representar todas as que se tornaram equivalentes diante de um adversário comum. Barros cita como exemplo a expressão Diretas Já, que condensou as mais diversas demandas na época da redemocratização.",
            sources: ["camara-bd-barros-discurso-populista"],
          },
          { type: "heading", text: "Povo, elite e líder" },
          {
            type: "paragraph",
            text: "Apesar das diferenças, os enquadramentos convergem em alguns pontos. Barros considera populista o discurso que transmite ideias de divisão social, forma uma identidade popular engajada, oferece símbolos que unem as diferentes identidades do povo e culpa uma elite como inimiga. Para o autor, não há populismo sem crises políticas, de representação ou econômicas, que multiplicam as demandas insatisfeitas. Pinto, citando Panizza, destaca duas características centrais, “o desprezo às instituições e a centralidade do líder como capaz de substituí-las”, traços que, para ela, podem reforçar a proximidade entre populismo e autoritarismo.",
            sources: ["camara-bd-barros-discurso-populista", "camara-bd-pinto-laclau-populismo"],
          },
          {
            type: "paragraph",
            text: "Barros propõe, ao final, a sua própria síntese: populismo seria um fenômeno ou tipo de discurso político que, “independente da ideologia que o acompanha, tende a se manifestar em democracias permeadas por crises de hegemonia política”, cuja característica principal é a ideia de divisão social, geralmente não classista. O nacionalismo, visto na lição anterior, pode ser um dos afetos mobilizados nessa construção do povo.",
            sources: ["camara-bd-barros-discurso-populista"],
          },
          {
            type: "example",
            title: "Situação hipotética: três leituras do mesmo discurso",
            text: "Numa escola fictícia de Vale do Sabiá, três grupos analisam o mesmo discurso de um governante fictício, e todos usam a palavra populismo. O primeiro, com o enquadramento ideacional, procura no texto a divisão entre um povo puro e uma elite. O segundo, com Laclau, procura um nome ou símbolo que reúna demandas diferentes. O terceiro, com Godoy e Costa (2023), pergunta se as ações daquele governo ameaçam as instituições e se os tribunais funcionam como pontos de veto. A professora pede que cada grupo diga, antes de tudo, em que sentido usou a palavra. O exemplo mostra como o enquadramento muda a pergunta; não classifica o governante nem indica qual leitura é a certa.",
            sources: ["camara-bd-barros-discurso-populista", "ril-240-populismo-judiciario"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As fontes não oferecem uma definição única de populismo: cada enquadramento vem de autores apresentados por Coelho e Salles (2015), Barros (2019) e Pinto (2017), e o acervo não traz as obras de Weffort, Laclau, Mudde e Kaltwasser ou Panizza. Do artigo de Godoy e Costa (2023), o acervo traz só o resumo. Barros analisa discursos de Vargas, Goulart e Lacerda; a lição não reproduz essas análises nem classifica governos, partidos ou líderes.",
          },
        ],
        relatedConcepts: [
          {
            term: "Estado de Compromisso",
            explanation:
              "Expressão de Weffort apresentada por Coelho e Salles (2015) e por Barros (2019) para o arranjo do pós-1930, em que nenhum grupo detinha sozinho o poder e o Estado se apoiava nas massas populares urbanas.",
          },
          {
            term: "Ideologia hospedeira",
            explanation: "Na síntese de Barros (2019) sobre Mudde e Kaltwasser, ideologia sem programa próprio, que depende de outra para ter conteúdo político claro.",
          },
          {
            term: "Pontos de veto (veto points)",
            explanation: "Expressão de Godoy e Costa (2023) para a atuação das cortes contra as ameaças dos regimes populistas à democracia.",
          },
          {
            term: "Trabalhismo",
            explanation: "Termo que Ângela de Castro Gomes, segundo Barros (2019), prefere a populismo para destacar o papel ativo dos trabalhadores na relação com o Estado.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Por que Coelho e Salles (2015) consideram populismo um termo impreciso?",
            options: [
              { id: "a", text: "Porque só se aplica a governos militares." },
              { id: "b", text: "Porque foi definido pela Constituição de 1988." },
              { id: "c", text: "Por causa de sua ampla e indiscriminada utilização, que permite atribuir-lhe conotações diferentes." },
            ],
            correctOptionId: "c",
            explanation:
              "Os autores atribuem a imprecisão ao uso amplo e indiscriminado do termo. A alternativa a não aparece nas fontes, que associam o populismo sobretudo ao período democrático de 1945 a 1964; a alternativa b é falsa, pois a Constituição não define populismo.",
          },
          {
            id: "q2",
            prompt: "No enquadramento ideacional resumido por Barros (2019), qual é o traço central do populismo?",
            options: [
              { id: "a", text: "A divisão da sociedade em dois campos homogêneos e antagônicos: o povo e a elite." },
              { id: "b", text: "Um programa econômico próprio e detalhado." },
              { id: "c", text: "A defesa de uma classe social específica contra as demais." },
            ],
            correctOptionId: "a",
            explanation:
              "Para Mudde e Kaltwasser, na síntese de Barros, o populismo opõe o povo à elite. A alternativa b contraria a ideia de ideologia hospedeira, sem programa próprio; a alternativa c contraria a síntese de Barros, para quem a divisão social do populismo é geralmente não classista.",
          },
          {
            id: "q3",
            prompt: "Para Laclau, segundo Barros, o que é um significante vazio?",
            options: [
              { id: "a", text: "Uma palavra sem nenhum significado político." },
              { id: "b", text: "Um nome ou símbolo que passa a representar várias demandas que se tornaram equivalentes, como Diretas Já na redemocratização." },
              { id: "c", text: "Um tribunal que barra decisões do governo." },
            ],
            correctOptionId: "b",
            explanation:
              "O significante vazio condensa demandas diferentes, como no exemplo de Diretas Já citado por Barros. A alternativa a confunde vazio com sem sentido; a alternativa c descreve os pontos de veto de Godoy e Costa (2023), outro conceito.",
          },
          {
            id: "q4",
            prompt: "Qual é o enquadramento de Godoy e Costa (2023)?",
            options: [
              { id: "a", text: "Tratam o populismo apenas como linguagem a ser identificada em discursos." },
              { id: "b", text: "Concluem que o populismo se realiza totalmente como projeto político em democracias competitivas." },
              { id: "c", text: "Tratam o populismo como fenômeno que pode ameaçar a democracia e descrevem as cortes como pontos de veto." },
            ],
            correctOptionId: "c",
            explanation:
              "Godoy e Costa adotam um enquadramento crítico e afirmam que as cortes atuam como veto points contra as ameaças dos regimes populistas. A alternativa a descreve a abordagem de Barros (2019), que estuda a linguagem populista; a alternativa b inverte a tese de Pinto (2017).",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta, como interpretação dos autores: a imprecisão do termo, citada literalmente, o uso acadêmico no período 1945–1964 e a leitura de Weffort sobre o Estado de Compromisso (p. 152); e a definição de populismo em destaque, citada literalmente (p. 153).",
        },
        {
          key: "camara-bd-barros-discurso-populista",
          supports:
            "Dissertação de mestrado de Caio Carvalho Correia Barros (Cefor/Câmara dos Deputados, 2019), lida no texto integral. Sustenta, como síntese do autor: o enquadramento ideacional de Mudde e Kaltwasser, com citação (p. 11); a crítica de Ângela de Castro Gomes e o termo trabalhismo (p. 18); a tensão entre a divisão social e o Estado de Compromisso (p. 21–22); o populismo em Laclau, as demandas equivalentes e o significante vazio, com o exemplo das Diretas Já (p. 23–25); a crise como origem das articulações populistas (p. 26); os elementos do discurso populista (p. 29); o uso pejorativo do termo na mídia (p. 97); e a síntese final do autor, citada literalmente (p. 100).",
        },
        {
          key: "camara-bd-pinto-laclau-populismo",
          supports:
            "Artigo de Céli Regina Jardim Pinto (E-legis, 2017), lido no texto integral. Sustenta a conclusão de que o populismo não consegue se realizar totalmente como projeto político em cenários de concorrência democrática, citada literalmente (p. 22), e as características centrais do populismo segundo Panizza, citadas literalmente, com a proximidade com o autoritarismo (p. 36–37).",
        },
        {
          key: "ril-240-populismo-judiciario",
          supports:
            "Sustenta, pelo resumo, o enquadramento crítico de Godoy e Costa (2023): as cortes como veto points contra as ameaças dos regimes populistas, a infiltração do populismo no Poder Judiciário e as decisões que transcendem a lei.",
        },
      ],
    },
  ],
};
