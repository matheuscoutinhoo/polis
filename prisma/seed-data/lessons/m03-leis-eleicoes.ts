import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloLeisEleicoes: SeedModule = {
  slug: "leis-eleicoes-e-partidos",
  number: 3,
  title: "Leis, eleições e partidos",
  summary:
    "Como uma lei é feita, da proposta à sanção ou ao veto, e as regras próprias das medidas provisórias e das emendas à Constituição; o que é representação política, como funcionam os sistemas majoritário e proporcional, o que a lei diz sobre os partidos e como regras eleitorais e partidos se influenciam.",
  area: "INSTITUICOES",
  stage: "FOUNDATIONS",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "como-uma-lei-e-feita",
      number: 1,
      title: "Como uma lei é feita",
      objective: "Acompanhar o caminho de um projeto de lei ordinária no Congresso Nacional, da apresentação ao envio para a sanção.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Notícias falam em projetos apresentados, aprovados em comissão, votados no Plenário ou devolvidos à outra Casa. Esta lição acompanha esse caminho para o projeto de lei ordinária, da apresentação ao envio para a sanção, tema da próxima lição. Ela se baseia na Constituição, em páginas da Câmara e do Senado, em Coelho e Salles (2015) e em casos reais do acervo, e descreve as regras sem avaliar as leis citadas.",
        blocks: [
          { type: "heading", text: "Tipos de norma e quem pode propor" },
          {
            type: "definition",
            term: "Processo legislativo",
            text: "Segundo o Senado, é o conjunto de ações que têm por objetivo a elaboração de normas legais, como leis e decretos. A Constituição lista sete tipos de norma elaborados nesse processo: emendas à Constituição, leis complementares, leis ordinárias, leis delegadas, medidas provisórias, decretos legislativos e resoluções (art. 59). Segundo a Câmara, cada tipo segue um caminho próprio, chamado tramitação; o das medidas provisórias e o das emendas à Constituição são tema da lição 3.",
            sources: ["senado-faq-o-que-e-processo-legislativo", "cf88-art59", "camara-entenda-processo-legislativo"],
          },
          {
            type: "paragraph",
            text: "Pela Constituição, podem propor leis ordinárias e complementares qualquer deputado ou senador, as comissões da Câmara, do Senado ou do Congresso, o presidente da República, o Supremo Tribunal Federal (STF), os Tribunais Superiores, o procurador-geral da República e os cidadãos (art. 61). Alguns assuntos, como a criação de cargos públicos na administração direta e autárquica, são de iniciativa privativa do presidente (art. 61, § 1º). Na iniciativa popular, o projeto é apresentado à Câmara com a assinatura de pelo menos 1% do eleitorado nacional, distribuído por no mínimo cinco estados, com pelo menos 0,3% dos eleitores de cada um (art. 61, § 2º). Segundo Coelho e Salles (2015), quatro projetos de iniciativa popular haviam virado lei entre 1988 e a publicação do livro, entre eles o da ficha limpa (Lei Complementar nº 135/2010).",
            sources: ["cf88-art61", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "Por onde o projeto começa" },
          {
            type: "paragraph",
            text: "Segundo a Câmara, todos os projetos de lei começam a tramitar na Câmara dos Deputados, exceto os apresentados por senador ou por comissão do Senado, que começam pelo Senado. A Constituição determina que os projetos do presidente da República, do STF e dos Tribunais Superiores comecem na Câmara (art. 64). A Casa onde o projeto começa é chamada pela Constituição de Casa iniciadora; a outra é a Casa revisora, que revê o texto aprovado pela primeira (art. 65).",
            sources: ["camara-entenda-processo-legislativo", "cf88-art64", "cf88-art65"],
          },
          { type: "heading", text: "Comissões e Plenário" },
          {
            type: "paragraph",
            text: "Na Câmara, o presidente da Casa distribui o projeto para até três comissões temáticas, as comissões de mérito, que analisam o conteúdo. Em cada uma, um relator analisa as sugestões de mudança dos deputados, chamadas emendas, e a comissão vota o parecer dele. Por último vem a admissibilidade: a Comissão de Finanças e Tributação (CFT) avalia se as propostas que criam gastos ou tratam de finanças públicas estão adequadas ao Orçamento, e a Comissão de Constituição e Justiça e de Cidadania (CCJC) avalia se todas estão de acordo com a Constituição. A proposta considerada inadmissível por uma delas é arquivada.",
            sources: ["camara-entenda-processo-legislativo"],
          },
          {
            type: "definition",
            term: "Caráter conclusivo",
            text: "A Constituição permite que as comissões discutam e votem projetos de lei sem passar pelo Plenário, na forma do regimento, salvo se houver recurso de um décimo dos membros da Casa (art. 58, § 2º, I). Segundo a Câmara, se todas as comissões aprovam o projeto, ele vai direto para o Senado, ou para a sanção, se já tiver passado por lá; se umas aprovam e outras rejeitam, ele vai ao Plenário. No Senado, as comissões também podem apreciar algumas proposições de forma terminativa, isto é, dispensada a atuação do Plenário.",
            sources: ["cf88-art58", "camara-entenda-processo-legislativo", "senado-funcionamento"],
          },
          {
            type: "quote",
            text: "A maioria dos projetos em tramitação na Câmara só precisa passar pelas comissões. Ou seja, tem tramitação conclusiva nas comissões.",
            sourceKey: "camara-entenda-processo-legislativo",
            locator: "Projeto de lei ordinária — Não vão ao Plenário",
          },
          {
            type: "paragraph",
            text: "Outros projetos precisam ser votados no Plenário, que reúne todos os deputados. Segundo a Câmara, entre eles estão os de lei complementar, de código, de iniciativa popular e em regime de urgência, e os conclusivos que receberam pareceres divergentes ou foram alvo de recurso. Para votar um projeto de lei ordinária, é preciso a presença de 257 deputados, a maioria absoluta, e a aprovação depende da maioria simples dos votos, em turno único, conforme a regra geral do art. 47 da Constituição. Os destaques, trechos separados do texto principal, são votados depois.",
            sources: ["camara-entenda-processo-legislativo", "cf88-art47"],
          },
          { type: "heading", text: "A outra Casa revisa" },
          {
            type: "paragraph",
            text: "O projeto aprovado por uma Casa é revisto pela outra, em um só turno de discussão e votação. Se a Casa revisora o aprovar, ele é enviado à sanção ou à promulgação; se o rejeitar, é arquivado; se o emendar, volta à Casa iniciadora (art. 65). Segundo a Câmara, nessa volta a Casa iniciadora analisa apenas as alterações e pode mantê-las ou recuperar o texto original. Foi o caso do ECA Digital: apresentado por um senador em 2022, o projeto foi aprovado pela Câmara com mudanças em agosto de 2025 e voltou ao Senado, que aprovou a versão final. Já no projeto do Poder Executivo que originou a Lei 15.270/2025, o Senado manteve a versão da Câmara, apenas com ajustes de redação, e o texto seguiu para a sanção.",
            sources: ["cf88-art65", "camara-entenda-processo-legislativo", "agcamara-eca-aprovacao", "agsenado-eca-aprovacao", "congresso-pl1087", "agsenado-ir-aprovacao"],
          },
          {
            type: "example",
            title: "Caso real: a lei dos celulares nas escolas",
            text: "1) Em 2015, um deputado apresentou na Câmara o projeto que deu origem à Lei 15.100/2025 (PL 104/2015). 2) Em 2024, a Comissão de Educação aprovou o parecer em 30 de outubro, e a CCJC aprovou o projeto em 11 de dezembro, em caráter conclusivo: segundo a Agência Câmara, ele seguiria ao Senado, a menos que houvesse recurso para votá-lo no Plenário. 3) Em 17 de dezembro, o texto foi enviado ao Senado, onde tramitou como PL 4.932/2024. 4) No dia seguinte, o Plenário do Senado aprovou um requerimento de urgência e o projeto. 5) A lei foi sancionada em 13 de janeiro de 2025. O caso mostra como, na Câmara, a decisão das comissões bastou; não avalia o conteúdo da lei.",
            sources: ["camara-api-pl104", "agcamara-ccjc-celular", "senado-pl4932", "agsenado-celular", "planalto-lei15100"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os regimentos internos da Câmara, do Senado e do Congresso, que detalham prazos, recursos e regimes de urgência, não estão no acervo. Os casos reais foram resumidos a partir de registros oficiais de tramitação e de notícias institucionais, que não cobrem os debates de cada votação.",
          },
        ],
        relatedConcepts: [
          {
            term: "Casa iniciadora e Casa revisora",
            explanation: "Pela Constituição (art. 65), a Casa onde o projeto começa e a que o revê; se a revisora emendar o texto, ele volta à iniciadora.",
          },
          {
            term: "Comissão de mérito",
            explanation: "Segundo a Câmara, comissão temática que analisa o conteúdo de um projeto; cada projeto pode ser distribuído a até três delas.",
          },
          {
            term: "Destaque",
            explanation: "Segundo a Câmara, trecho separado do texto principal para votação posterior, usado para confirmar ou retirar partes da proposta.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Um projeto de lei foi apresentado por um senador. Segundo a Câmara, por qual Casa ele começa a tramitar?",
            options: [
              { id: "a", text: "Pela Câmara dos Deputados, como todos os projetos de lei." },
              { id: "b", text: "Pelo Senado Federal." },
              { id: "c", text: "Por uma comissão mista de deputados e senadores." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo a Câmara, os projetos de lei começam na Câmara dos Deputados, exceto os apresentados por senador ou por comissão do Senado, que começam pelo Senado. A alternativa a trata a regra geral como se não tivesse exceções. A comissão mista de deputados e senadores aparece na tramitação das medidas provisórias, tema de outra lição, e não no início de um projeto de lei.",
          },
          {
            id: "q2",
            prompt: "Na Câmara, o que significa dizer que um projeto tramita em caráter conclusivo?",
            options: [
              { id: "a", text: "Que ele já foi sancionado e virou lei." },
              { id: "b", text: "Que ele só pode ser votado em sessão conjunta do Congresso." },
              { id: "c", text: "Que as comissões podem decidir sobre ele sem votação no Plenário, salvo recurso." },
            ],
            correctOptionId: "c",
            explanation:
              "A Constituição permite que as comissões votem projetos dispensando o Plenário, salvo recurso de um décimo dos membros da Casa (art. 58, § 2º, I), e a Câmara informa que a maioria dos projetos tramita assim. O termo se refere à decisão das comissões, e não ao fim do processo: o projeto ainda passa pela outra Casa e pela sanção. A sessão conjunta de deputados e senadores é usada, por exemplo, para analisar vetos, e não na tramitação conclusiva.",
          },
          {
            id: "q3",
            prompt: "Um projeto aprovado pela Câmara foi emendado pelo Senado, que atuou como Casa revisora. O que acontece em seguida, pela Constituição?",
            options: [
              { id: "a", text: "O projeto volta à Câmara, Casa iniciadora, que analisa as alterações." },
              { id: "b", text: "O projeto é arquivado, porque as duas Casas discordaram." },
              { id: "c", text: "O projeto vai direto à sanção com o texto do Senado." },
            ],
            correctOptionId: "a",
            explanation:
              "Pelo art. 65, parágrafo único, o projeto emendado volta à Casa iniciadora; segundo a Câmara, ela analisa apenas as alterações e pode mantê-las ou recuperar o texto original. O arquivamento ocorre quando a Casa revisora rejeita o projeto, e não quando o emenda. O envio à sanção ocorre quando a revisora aprova o projeto, como no caso da Lei 15.270/2025, em que o Senado manteve a versão da Câmara.",
          },
          {
            id: "q4",
            prompt: "Segundo a Câmara, qual é o papel da Comissão de Constituição e Justiça e de Cidadania (CCJC) na tramitação de um projeto de lei?",
            options: [
              { id: "a", text: "Votar o texto final no lugar do Plenário em todos os casos." },
              { id: "b", text: "Avaliar se a proposta está de acordo com a Constituição; a considerada inconstitucional é arquivada." },
              { id: "c", text: "Verificar se a proposta está adequada ao Orçamento federal." },
            ],
            correctOptionId: "b",
            explanation:
              "Segundo a Câmara, todas as propostas passam por último pela CCJC, que avalia se estão de acordo com a Constituição; a proposta considerada inadmissível é arquivada. A adequação ao Orçamento é avaliada pela Comissão de Finanças e Tributação (CFT), nas propostas que criam gastos ou tratam de finanças públicas. A CCJC não substitui o Plenário em todos os casos: alguns projetos, como os de lei complementar, sempre vão ao Plenário.",
          },
        ],
      },
      sources: [
        { key: "senado-faq-o-que-e-processo-legislativo", supports: "Define processo legislativo como o conjunto de ações que têm por objetivo a elaboração de normas legais." },
        { key: "cf88-art59", supports: "Lista os sete tipos de norma elaborados no processo legislativo (art. 59)." },
        {
          key: "camara-entenda-processo-legislativo",
          supports:
            "Sustenta que cada tipo de proposta tem tramitação própria (Introdução); o início dos projetos na Câmara, salvo os de senador ou de comissão do Senado; a distribuição a até três comissões de mérito, o relator e as emendas; a admissibilidade na CFT e na CCJC e o arquivamento; a tramitação conclusiva; os projetos que vão ao Plenário, o quórum de 257 deputados, a maioria simples em turno único e os destaques; e a análise das alterações pela Casa iniciadora (seção Projeto de lei ordinária, passos 1 a 6).",
        },
        {
          key: "cf88-art61",
          supports: "Sustenta quem pode propor leis (art. 61, caput), um exemplo de matéria de iniciativa privativa do presidente (§ 1º, II, a) e as assinaturas exigidas na iniciativa popular (§ 2º).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta que, desde 1988 até a publicação do livro, quatro projetos de iniciativa popular haviam se tornado leis, entre eles o da ficha limpa, a Lei Complementar nº 135/2010 (p. 168).",
        },
        { key: "cf88-art64", supports: "Sustenta que os projetos do presidente da República, do STF e dos Tribunais Superiores começam na Câmara dos Deputados (art. 64, caput)." },
        {
          key: "cf88-art65",
          supports:
            "Sustenta a revisão do projeto pela outra Casa em um só turno, o envio à sanção ou à promulgação, o arquivamento em caso de rejeição e a volta à Casa iniciadora quando o projeto é emendado (art. 65 e parágrafo único).",
        },
        { key: "cf88-art58", supports: "Sustenta que as comissões podem discutir e votar projetos de lei dispensando o Plenário, salvo recurso de um décimo dos membros da Casa (art. 58, § 2º, I)." },
        { key: "senado-funcionamento", supports: "Sustenta que as comissões do Senado podem apreciar terminativamente algumas proposições, dispensada a atuação do Plenário (seção Órgãos)." },
        { key: "cf88-art47", supports: "Sustenta a regra geral de deliberação por maioria dos votos, presente a maioria absoluta dos membros de cada Casa (art. 47)." },
        { key: "agcamara-eca-aprovacao", supports: "Sustenta que o PL 2.628/2022, de autoria do Senado, foi aprovado pela Câmara com mudanças em 20 de agosto de 2025." },
        {
          key: "agsenado-eca-aprovacao",
          supports: "Sustenta que o projeto do ECA Digital foi apresentado por um senador em 2022, modificado na Câmara e aprovado pelo Senado na votação final de 27 de agosto de 2025.",
        },
        { key: "congresso-pl1087", supports: "Sustenta a apresentação do PL 1.087/2025 pelo Poder Executivo na Câmara, em março de 2025." },
        { key: "agsenado-ir-aprovacao", supports: "Sustenta que o Senado aprovou o relatório que manteve a versão da Câmara, apenas com ajustes de redação, e que o projeto seguiu para a sanção." },
        {
          key: "camara-api-pl104",
          supports: "Sustenta a apresentação do PL 104/2015 na Câmara por um deputado, a aprovação do parecer na Comissão de Educação em 30/10/2024 e a remessa ao Senado em 17/12/2024.",
        },
        { key: "agcamara-ccjc-celular", supports: "Sustenta a aprovação do projeto na CCJC em caráter conclusivo e a possibilidade de recurso para votação no Plenário da Câmara." },
        { key: "senado-pl4932", supports: "Sustenta a aprovação do requerimento de urgência no Plenário do Senado em 18/12/2024 e a transformação do PL 4.932/2024 em norma jurídica." },
        { key: "agsenado-celular", supports: "Sustenta a aprovação do projeto pelo Plenário do Senado em 18/12/2024." },
        { key: "planalto-lei15100", supports: "Sustenta a data da Lei nº 15.100, de 13 de janeiro de 2025, resultado da tramitação descrita no caso real." },
      ],
    },
    {
      slug: "sancao-veto-e-promulgacao",
      number: 2,
      title: "Sanção, veto e promulgação",
      objective: "Diferenciar sanção, veto e promulgação e acompanhar o que o Congresso faz com um veto.",
      minutes: 6,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Aprovado no Congresso, o projeto de lei vai ao presidente da República, que pode sancioná-lo ou vetá-lo, no todo ou em parte. Esta lição explica essas decisões, a análise do veto pelo Congresso e a promulgação, com base na Constituição, em textos da Câmara e do Congresso, em Silva Júnior (2014) e em casos reais registrados no acervo. Ela descreve as regras e os casos, sem avaliar o conteúdo dos vetos.",
        blocks: [
          { type: "heading", text: "Sanção: o projeto vira lei" },
          {
            type: "paragraph",
            text: "A Casa em que a votação terminou envia o projeto ao presidente da República, que, se concordar, o sanciona (art. 66). A Constituição atribui ao presidente a competência de sancionar, promulgar e fazer publicar as leis (art. 84, IV). Se ele não se manifestar no prazo de quinze dias, o silêncio importa sanção, isto é, vale como se ele tivesse sancionado (art. 66, § 3º). A sanção pode ser integral: a Lei 15.270/2025, por exemplo, foi sancionada sem vetos.",
            sources: ["cf88-art66", "cf88-art84", "congresso-pl1087"],
          },
          {
            type: "quote",
            text: "Se o presidente sancionar (ratificar) o projeto, ele se torna lei e é publicado no Diário Oficial da União. Mas o presidente pode vetar uma parte do projeto ou todo ele.",
            sourceKey: "camara-entenda-processo-legislativo",
            locator: "Passo a passo — sanção e veto",
          },
          { type: "heading", text: "Veto total ou parcial" },
          {
            type: "definition",
            term: "Veto",
            text: "Segundo o Glossário Legislativo do Congresso, é o instrumento usado pelo presidente da República para recusar a sanção de um projeto de lei, no todo ou em parte, por inconstitucionalidade ou por contrariedade ao interesse público. Pela Constituição, o presidente tem quinze dias úteis, contados do recebimento, para vetar, e deve comunicar os motivos ao presidente do Senado em 48 horas (art. 66, § 1º). O veto parcial só pode abranger o texto inteiro de um artigo, parágrafo, inciso ou alínea (art. 66, § 2º).",
            sources: ["congresso-glossario-veto", "cf88-art66"],
          },
          {
            type: "paragraph",
            text: "Ao tratar dos sistemas presidencialistas em geral, Silva Júnior (2014), com base em Haggard e McCubbins, descreve o direito de vetar, inteira ou parcialmente, como um recurso que confere ao presidente “alto poder reativo”. O autor acrescenta que, em geral, o Legislativo dispõe de mecanismos de proteção e que, em alguns casos, pode até derrubar o veto sem grandes esforços. A regra brasileira para a derrubada aparece a seguir.",
            sources: ["ufal-ciencia-politica-3"],
          },
          { type: "heading", text: "O Congresso decide: manter ou derrubar" },
          {
            type: "paragraph",
            text: "O veto é analisado em sessão conjunta de deputados e senadores, em até trinta dias a contar do recebimento, e só pode ser rejeitado pelo voto da maioria absoluta dos deputados e senadores (art. 66, § 4º). Segundo a Agência Senado, isso significa 257 votos de deputados e 41 de senadores, contados separadamente. Segundo a Câmara, se o veto for mantido, a lei fica como está; se for derrubado, os trechos vetados passam a integrar a lei. Se os trinta dias terminarem sem deliberação, o veto é colocado na ordem do dia da sessão seguinte, e as demais proposições ficam sobrestadas, isto é, suspensas, até a votação final (art. 66, § 6º).",
            sources: ["cf88-art66", "agsenado-lgla-sancao", "camara-entenda-processo-legislativo"],
          },
          {
            type: "paragraph",
            text: "É a situação do Veto 32/2025, aplicado a três dispositivos do projeto que deu origem ao ECA Digital. Segundo a página do veto no Congresso, ele foi recebido em 18 de setembro de 2025, consta como sobrestando a pauta desde 18 de outubro de 2025 e, incluído na ordem do dia de 18 de junho de 2026, não foi apreciado; na consulta de 21 de novembro de 2026, seguia em tramitação.",
            sources: ["congresso-vet32", "planalto-vep1307-2025"],
          },
          { type: "heading", text: "Promulgação e publicação" },
          {
            type: "paragraph",
            text: "A Constituição distingue três atos do presidente: sancionar, promulgar e fazer publicar as leis (art. 84, IV). Quando o veto é derrubado, o projeto é enviado ao presidente da República para promulgação (art. 66, § 5º). Se ele não promulgar a lei em 48 horas, no caso de sanção pelo silêncio ou de veto derrubado, o presidente do Senado a promulga; se este não o fizer no mesmo prazo, a tarefa cabe ao vice-presidente do Senado (art. 66, § 7º). Segundo a Câmara, a lei sancionada é publicada no Diário Oficial da União.",
            sources: ["cf88-art84", "cf88-art66", "camara-entenda-processo-legislativo"],
          },
          {
            type: "example",
            title: "Caso real: os vetos à Lei Geral do Licenciamento Ambiental",
            text: "1) Em 8 de agosto de 2025, a Lei 15.190/2025 foi publicada com 63 dos 400 dispositivos do projeto aprovado pelo Congresso vetados pelo presidente da República. 2) O Veto 29/2025 foi apreciado em sessão conjunta em 27 de novembro de 2025. Segundo a Agência Senado, por maioria de votos em ambas as Casas, o Congresso derrubou o veto a 52 pontos da lei. 3) Segundo a mesma agência, foi informado um acordo entre governo e oposição para deixar para depois os itens 32 a 38, sobre a Licença Ambiental Especial; a página do veto registra a apreciação desses itens como adiada. 4) A parte do veto rejeitada foi publicada no Diário Oficial da União em 8 de dezembro de 2025, e o texto compilado da lei passou a indicar a promulgação das partes vetadas. O caso mostra as etapas do art. 66; não avalia o conteúdo dos vetos nem o da lei.",
            sources: ["agsenado-lgla-sancao", "congresso-vet29", "agsenado-lgla-vetos-derrubados", "senado-norma-lei15190", "planalto-lei15190"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As fontes não definem promulgação nem detalham como a sessão conjunta vota cada item de um veto; o Regimento Comum do Congresso não está no acervo. A situação do Veto 32/2025 é a registrada na consulta de 21 de novembro de 2026. A lição não trata do questionamento de leis no Supremo Tribunal Federal, assunto do módulo Como o Brasil se organiza.",
          },
        ],
        relatedConcepts: [
          {
            term: "Sanção",
            explanation: "Concordância do presidente da República com o projeto aprovado, que assim se torna lei (art. 66); pelo § 3º, o silêncio depois de quinze dias também importa sanção.",
          },
          {
            term: "Veto parcial",
            explanation: "Recusa de parte do projeto; pela Constituição, só pode alcançar o texto inteiro de artigo, parágrafo, inciso ou alínea (art. 66, § 2º).",
          },
          {
            term: "Sessão conjunta",
            explanation:
              "Segundo a Câmara, sessão da Câmara e do Senado em que o Congresso analisa os vetos; para derrubar um veto, é preciso a maioria absoluta dos deputados e a dos senadores (art. 66, § 4º).",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "O presidente da República recebeu um projeto aprovado pelo Congresso e não se manifestou no prazo de quinze dias. Pela Constituição, qual é o efeito?",
            options: [
              { id: "a", text: "O projeto é arquivado." },
              { id: "b", text: "O projeto volta à Casa iniciadora para nova votação." },
              { id: "c", text: "O silêncio importa sanção." },
            ],
            correctOptionId: "c",
            explanation:
              "Pelo art. 66, § 3º, decorrido o prazo de quinze dias, o silêncio do presidente importa sanção. Não há arquivamento por falta de manifestação: na Constituição, o arquivamento aparece quando a Casa revisora rejeita o projeto (art. 65). A volta à Casa iniciadora ocorre quando a Casa revisora emenda o texto, e não por silêncio do presidente.",
          },
          {
            id: "q2",
            prompt: "O presidente quer vetar só uma palavra de um artigo de um projeto. O que diz a Constituição?",
            options: [
              { id: "a", text: "O veto parcial só pode abranger o texto inteiro de artigo, parágrafo, inciso ou alínea." },
              { id: "b", text: "O presidente pode vetar qualquer palavra, desde que comunique os motivos." },
              { id: "c", text: "O veto parcial é proibido; o presidente só pode vetar o projeto inteiro." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 66, § 2º, determina que o veto parcial abranja o texto integral de artigo, de parágrafo, de inciso ou de alínea; vetar só uma palavra não se encaixa nessa regra. A comunicação dos motivos em 48 horas (art. 66, § 1º) é obrigatória, mas não amplia o alcance do veto. O veto parcial existe: o § 1º permite vetar o projeto total ou parcialmente.",
          },
          {
            id: "q3",
            prompt: "Na sessão conjunta, a derrubada de um veto recebeu 300 votos de deputados e 35 de senadores. Segundo a regra descrita pela Agência Senado, o que acontece?",
            options: [
              { id: "a", text: "O veto é derrubado, porque a soma dos votos das duas Casas passa de 298." },
              { id: "b", text: "O veto é mantido, porque faltaram votos de senadores: são necessários 41, contados separadamente." },
              { id: "c", text: "O veto vai ao Supremo Tribunal Federal para desempate." },
            ],
            correctOptionId: "b",
            explanation:
              "Pelo art. 66, § 4º, o veto só é rejeitado pelo voto da maioria absoluta dos deputados e senadores; segundo a Agência Senado, isso significa 257 votos de deputados e 41 de senadores, contados separadamente. Por isso, somar os votos das duas Casas não basta, e 35 senadores ficam abaixo do mínimo. O art. 66 não prevê envio do veto ao STF.",
          },
          {
            id: "q4",
            prompt: "O que acontece quando o prazo de trinta dias para o Congresso analisar um veto termina sem deliberação?",
            options: [
              { id: "a", text: "O veto é considerado mantido automaticamente." },
              { id: "b", text: "O veto é considerado derrubado automaticamente." },
              { id: "c", text: "O veto entra na ordem do dia da sessão seguinte, e as demais proposições ficam sobrestadas até a votação final." },
            ],
            correctOptionId: "c",
            explanation:
              "Pelo art. 66, § 6º, esgotado o prazo sem deliberação, o veto é colocado na ordem do dia da sessão imediata, sobrestadas as demais proposições, até sua votação final. A Constituição não prevê manutenção nem derrubada automática pelo fim do prazo. A página do Veto 32/2025, sobre o ECA Digital, registra essa situação.",
          },
        ],
      },
      sources: [
        {
          key: "cf88-art66",
          supports:
            "Sustenta o envio do projeto ao presidente e a sanção (caput), os quinze dias úteis e a comunicação dos motivos em 48 horas (§ 1º), o alcance do veto parcial (§ 2º), a sanção pelo silêncio (§ 3º), a sessão conjunta e a maioria absoluta (§ 4º), o envio para promulgação (§ 5º), o sobrestamento das demais proposições (§ 6º) e a promulgação pelo presidente ou pelo vice-presidente do Senado (§ 7º).",
        },
        { key: "cf88-art84", supports: "Sustenta a competência do presidente para sancionar, promulgar e fazer publicar as leis (art. 84, IV)." },
        { key: "congresso-pl1087", supports: "Sustenta que a sanção do PL 1.087/2025, que deu origem à Lei 15.270/2025, foi encerrada sem vetos." },
        {
          key: "camara-entenda-processo-legislativo",
          supports:
            "Sustenta que o projeto sancionado vira lei e é publicado no Diário Oficial da União, que o presidente pode vetar todo o projeto ou parte dele e os efeitos da manutenção e da derrubada do veto (seção Projeto de lei ordinária, passo 7).",
        },
        { key: "congresso-glossario-veto", supports: "Define o veto como recusa da sanção, no todo ou em parte, por inconstitucionalidade ou por contrariedade ao interesse público." },
        {
          key: "ufal-ciencia-politica-3",
          supports: "Sustenta a leitura, com base em Haggard e McCubbins, do veto como fonte de alto poder reativo do presidente e os mecanismos de proteção do Legislativo (p. 62).",
        },
        {
          key: "agsenado-lgla-sancao",
          supports:
            "Sustenta a publicação da Lei 15.190/2025 com 63 dos 400 dispositivos vetados e a regra de 257 votos de deputados e 41 de senadores, computados separadamente, para rejeitar um veto.",
        },
        {
          key: "congresso-vet32",
          supports:
            "Sustenta o recebimento do Veto 32/2025 em 18/09/2025, o sobrestamento da pauta a partir de 18/10/2025, a inclusão na ordem do dia de 18/06/2026 sem apreciação e a situação em tramitação na consulta de 21/11/2026.",
        },
        { key: "planalto-vep1307-2025", supports: "Sustenta que o veto parcial ao projeto do ECA Digital alcançou três dispositivos." },
        { key: "congresso-vet29", supports: "Sustenta a apreciação do Veto 29/2025 em sessão conjunta em 27/11/2025 e o adiamento dos itens 29.25.032 a 29.25.038." },
        {
          key: "agsenado-lgla-vetos-derrubados",
          supports: "Sustenta a derrubada do veto a 52 pontos da lei por maioria em ambas as Casas e o acordo informado para sobrestar os itens 32 a 38, sobre a Licença Ambiental Especial.",
        },
        { key: "senado-norma-lei15190", supports: "Sustenta a publicação da parte do veto rejeitada no Diário Oficial da União de 08/12/2025." },
        { key: "planalto-lei15190", supports: "Sustenta que o texto compilado da lei indica a promulgação de partes vetadas (art. 22)." },
      ],
    },
    {
      slug: "medidas-provisorias-e-emendas-constitucionais",
      number: 3,
      title: "Medidas provisórias e emendas à Constituição",
      objective: "Comparar a medida provisória e a emenda à Constituição com a lei ordinária quanto a quem propõe, prazos, maiorias exigidas e limites.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Nem toda norma segue o caminho do projeto de lei ordinária. Esta lição explica a medida provisória, editada pelo presidente da República, e a emenda à Constituição, e compara as maiorias exigidas para cada tipo de norma. Ela se baseia na Constituição, em páginas da Câmara e do Senado e em Silva Júnior (2014), e descreve as regras sem avaliar o uso desses instrumentos.",
        blocks: [
          { type: "heading", text: "Medida provisória: força de lei desde a edição" },
          {
            type: "definition",
            term: "Medida provisória (MP)",
            text: "Em caso de relevância e urgência, o presidente da República pode adotar medidas provisórias, com força de lei, e deve submetê-las de imediato ao Congresso (art. 62; art. 84, XXVI). Segundo a Câmara, a MP tem força de lei desde a edição e vale por até 120 dias: a Constituição fixa sessenta dias, prorrogáveis uma vez por igual período, com o prazo suspenso durante o recesso do Congresso (art. 62, §§ 3º, 4º e 7º). Se não for convertida em lei nesse prazo, a MP perde a eficácia desde a edição.",
            sources: ["cf88-art62", "cf88-art84", "camara-entenda-processo-legislativo"],
          },
          {
            type: "paragraph",
            text: "Uma comissão mista de deputados e senadores examina a MP e emite parecer; depois, ela é votada no Plenário de cada Casa, começando pela Câmara (art. 62, §§ 8º e 9º). Se não for apreciada em 45 dias, entra em regime de urgência, e as demais deliberações da Casa em que estiver ficam sobrestadas até a votação (art. 62, § 6º); a Câmara diz que a MP tranca a pauta. Quando o Congresso altera o texto, a MP passa a se chamar projeto de lei de conversão e vai à sanção ou ao veto, continuando em vigor até essa decisão (art. 62, § 12); aprovada sem alterações, é promulgada pelo Congresso, segundo a Câmara. A MP rejeitada ou que perdeu a eficácia não pode ser reeditada na mesma sessão legislativa (art. 62, § 10), que, segundo o Senado, ocorre a cada ano, em dois períodos.",
            sources: ["cf88-art62", "camara-entenda-processo-legislativo", "senado-funcionamento"],
          },
          {
            type: "paragraph",
            text: "A Constituição proíbe MP sobre alguns assuntos, entre eles nacionalidade, cidadania, direitos políticos, partidos políticos e direito eleitoral; direito penal, processual penal e processual civil; organização do Judiciário e do Ministério Público; orçamento, com uma ressalva; e matéria já disciplinada em projeto aprovado pelo Congresso e pendente de sanção ou veto (art. 62, § 1º).",
            sources: ["cf88-art62"],
          },
          {
            type: "paragraph",
            text: "Silva Júnior (2014), com base em Haggard e McCubbins, trata a medida provisória como um mecanismo proativo do presidente em sistemas presidencialistas: ela “permite ao presidente jogar para o parlamento o custo social e político de reverter os efeitos de ações já implementadas”. Outro instrumento do Executivo é a urgência constitucional: o presidente pode pedir urgência para projetos de sua iniciativa e, se cada Casa não se manifestar em até 45 dias, suas demais deliberações ficam sobrestadas, exceto as que têm prazo constitucional (art. 64, §§ 1º e 2º). Segundo a Agência Senado, ao sancionar com vetos a Lei Geral do Licenciamento Ambiental, em 2025, o presidente assinou uma MP e um projeto de lei com urgência constitucional para recompor em parte os dispositivos vetados.",
            sources: ["ufal-ciencia-politica-3", "cf88-art64", "agsenado-lgla-sancao"],
          },
          {
            type: "example",
            title: "Situação hipotética: o relógio de uma medida provisória",
            text: "Depois de enchentes no Vale do Sabiá, região fictícia, o presidente da República edita uma MP com regras temporárias para reconstruir estradas. 1) Publicada, a MP já vale como lei e vai ao Congresso. 2) Se não for apreciada em 45 dias, as demais deliberações da Casa em que estiver ficam sobrestadas. 3) Se a votação não terminar nas duas Casas em sessenta dias, a vigência é prorrogada por mais sessenta. 4) Se o Congresso mudar o texto, ele vira projeto de lei de conversão e vai à sanção; se a MP não for convertida no prazo, perde a eficácia desde a edição. O exemplo mostra a sequência de prazos; não indica se a medida seria adequada nem se haveria relevância e urgência.",
            sources: ["cf88-art62", "camara-entenda-processo-legislativo"],
          },
          { type: "heading", text: "Emenda à Constituição: regras mais rígidas" },
          {
            type: "paragraph",
            text: "A Constituição pode ser emendada por proposta de pelo menos um terço dos membros da Câmara ou do Senado, do presidente da República ou de mais da metade das Assembleias Legislativas (art. 60); segundo a Câmara, um terço equivale a 171 deputados ou 27 senadores. Na Câmara, a proposta de emenda à Constituição (PEC) começa pela CCJC, que analisa a admissibilidade, e o mérito vai a uma comissão especial;             depois, a PEC é votada em dois turnos no Plenário de cada Casa, com a maioria indicada na comparação a seguir.",
            sources: ["cf88-art60", "camara-entenda-processo-legislativo"],
          },
          {
            type: "definition",
            term: "Cláusulas pétreas",
            text: "É o nome que a Câmara dá aos limites do art. 60, § 4º: não pode ser objeto de deliberação a proposta de emenda tendente a abolir a forma federativa de Estado; o voto direto, secreto, universal e periódico; a separação dos Poderes; e os direitos e garantias individuais. Segundo a Câmara, a PEC não pode violar esses limites, e sua admissibilidade é analisada pela CCJC.",
            sources: ["cf88-art60", "camara-entenda-processo-legislativo"],
          },
          { type: "heading", text: "Maiorias diferentes para normas diferentes" },
          {
            type: "comparison",
            title: "Quanto cada norma exige",
            intro: "As regras abaixo valem para a votação em cada Casa.",
            orderNote: "A ordem vai da exigência menor para a maior; não indica importância.",
            items: [
              {
                label: "Lei ordinária",
                heading: "Maioria dos votos",
                text: "Quórum: presença da maioria absoluta dos membros; na Câmara, 257 deputados. Aprovação: maioria simples dos votos, em turno único, segundo a Câmara, conforme a regra geral do art. 47. Depois: sanção ou veto do presidente (art. 66).",
                sources: ["camara-entenda-processo-legislativo", "cf88-art47", "cf88-art66"],
              },
              {
                label: "Lei complementar",
                heading: "Maioria absoluta",
                text: "Aprovação: maioria absoluta (art. 69). Na Câmara: precisa ser votada no Plenário, segundo a Câmara. Relação com a MP: matéria reservada a lei complementar não pode ser tratada por medida provisória (art. 62, § 1º, III).",
                sources: ["cf88-art69", "camara-entenda-processo-legislativo", "cf88-art62"],
              },
              {
                label: "Emenda à Constituição",
                heading: "Três quintos, dois turnos",
                text: "Aprovação: três quintos dos membros, em dois turnos, em cada Casa (art. 60, § 2º); na Câmara, 308 deputados. Limites: não pode tender a abolir as cláusulas pétreas (§ 4º). Depois: o art. 60 não prevê sanção; a emenda é promulgada pelas Mesas da Câmara e do Senado (§ 3º).",
                sources: ["cf88-art60", "camara-entenda-processo-legislativo"],
              },
            ],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A lição não trata das leis delegadas, dos decretos legislativos e das resoluções, também listados no art. 59. O acervo não traz números de MPs e PECs editadas ou aprovadas, nem a tramitação da MP assinada na sanção da Lei Geral do Licenciamento Ambiental. A leitura de Silva Júnior (2014) trata de sistemas presidencialistas em geral, e não especificamente do Brasil.",
          },
        ],
        relatedConcepts: [
          {
            term: "Projeto de lei de conversão",
            explanation: "Segundo a Câmara, nome que a medida provisória recebe quando o Congresso altera seu texto; ele vai à sanção ou ao veto.",
          },
          {
            term: "Urgência constitucional",
            explanation:
              "Pedido do presidente da República para que projetos de sua iniciativa sejam apreciados em até 45 dias em cada Casa, sob pena de sobrestamento das demais deliberações (art. 64, §§ 1º e 2º).",
          },
          {
            term: "Sessão legislativa",
            explanation: "Segundo o Senado, período anual de trabalho do Congresso, em dois períodos: de 2 de fevereiro a 17 de julho e de 1º de agosto a 22 de dezembro.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo a Constituição e a Câmara, a partir de quando uma medida provisória tem força de lei?",
            options: [
              { id: "a", text: "Desde a edição pelo presidente da República." },
              { id: "b", text: "Só depois do parecer da comissão mista." },
              { id: "c", text: "Só depois de aprovada pela Câmara e pelo Senado e sancionada." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 62 dá às medidas provisórias força de lei, e a Câmara explica que essa força vale desde a edição. O parecer da comissão mista é uma etapa da análise pelo Congresso, mas a MP já vale antes dele. A votação na Câmara e no Senado decide se a MP será convertida em lei; se isso não ocorrer no prazo, ela perde a eficácia desde a edição (art. 62, § 3º).",
          },
          {
            id: "q2",
            prompt: "Qual destes assuntos a Constituição proíbe que seja tratado por medida provisória?",
            options: [
              { id: "a", text: "Regras temporárias para obras federais de reconstrução." },
              { id: "b", text: "Direito eleitoral e partidos políticos." },
              { id: "c", text: "Nenhum: a MP pode tratar de qualquer assunto se houver relevância e urgência." },
            ],
            correctOptionId: "b",
            explanation:
              "O art. 62, § 1º, veda MP sobre nacionalidade, cidadania, direitos políticos, partidos políticos e direito eleitoral, entre outros assuntos. A alternativa c está errada porque relevância e urgência são pressupostos da MP, mas não afastam as vedações do § 1º. Obras de reconstrução não aparecem na lista do § 1º; isso não basta, sozinho, para validar uma MP sobre o tema, que também depende de relevância e urgência.",
          },
          {
            id: "q3",
            prompt: "Do que depende a aprovação de uma proposta de emenda à Constituição?",
            options: [
              { id: "a", text: "Da maioria simples dos votos, em turno único, em cada Casa." },
              { id: "b", text: "Da maioria absoluta, em turno único, em sessão conjunta." },
              { id: "c", text: "De três quintos dos votos dos membros de cada Casa, em dois turnos." },
            ],
            correctOptionId: "c",
            explanation:
              "Pelo art. 60, § 2º, a proposta é votada em cada Casa, em dois turnos, e só é aprovada com três quintos dos votos dos respectivos membros nos dois; na Câmara, segundo a Casa, são 308 deputados. A maioria simples em turno único é a regra do projeto de lei ordinária. A maioria absoluta é exigida, por exemplo, para leis complementares (art. 69), e a sessão conjunta aparece na análise de vetos, e não na votação de emendas.",
          },
          {
            id: "q4",
            prompt: "Uma proposta de emenda pretende abolir o voto secreto. O que diz a Constituição?",
            options: [
              {
                id: "a",
                text: "Ela não pode ser objeto de deliberação, porque o voto direto, secreto, universal e periódico está entre os limites do art. 60, § 4º.",
              },
              { id: "b", text: "Ela pode ser aprovada por três quintos dos membros em dois turnos, como qualquer emenda." },
              { id: "c", text: "Ela pode ser aprovada, mas depende de sanção do presidente para valer." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 60, § 4º, impede a deliberação de proposta de emenda tendente a abolir o voto direto, secreto, universal e periódico, um dos limites que a Câmara chama de cláusulas pétreas. Por isso, a regra geral de três quintos em dois turnos não se aplica a essa proposta. Além disso, o art. 60 não prevê sanção: as emendas aprovadas são promulgadas pelas Mesas da Câmara e do Senado (§ 3º).",
          },
        ],
      },
      sources: [
        {
          key: "cf88-art62",
          supports:
            "Sustenta a relevância e a urgência e a força de lei (caput), as matérias vedadas (§ 1º), o prazo de sessenta dias, a suspensão no recesso, a prorrogação e a perda de eficácia (§§ 3º, 4º e 7º), o regime de urgência após 45 dias (§ 6º), o início na Câmara e a comissão mista (§§ 8º e 9º), a vedação de reedição (§ 10) e a vigência até a sanção ou o veto do projeto de lei de conversão (§ 12).",
        },
        { key: "cf88-art84", supports: "Sustenta a competência do presidente para editar medidas provisórias com força de lei (art. 84, XXVI)." },
        {
          key: "camara-entenda-processo-legislativo",
          supports:
            "Sustenta a força de lei desde a edição, a validade de até 120 dias, o trancamento da pauta depois do 45º dia, o projeto de lei de conversão e a promulgação da MP aprovada sem alterações (seção Medida provisória); os 171 deputados ou 27 senadores, a análise na CCJC e na comissão especial, os 308 votos em dois turnos e as cláusulas pétreas (seção Proposta de emenda à Constituição); e o quórum, a maioria simples e a votação obrigatória dos projetos de lei complementar no Plenário (seção Projeto de lei ordinária).",
        },
        { key: "senado-funcionamento", supports: "Sustenta que a sessão legislativa ordinária ocorre a cada ano, em dois períodos (seção Funcionamento)." },
        { key: "ufal-ciencia-politica-3", supports: "Sustenta a leitura da medida provisória como mecanismo proativo do presidente, com base em Haggard e McCubbins (p. 62)." },
        { key: "cf88-art64", supports: "Sustenta o pedido de urgência do presidente para projetos de sua iniciativa e o sobrestamento após 45 dias em cada Casa (art. 64, §§ 1º e 2º)." },
        {
          key: "agsenado-lgla-sancao",
          supports:
            "Sustenta que, ao sancionar a Lei 15.190/2025 com vetos, o presidente assinou uma medida provisória e um projeto de lei com urgência constitucional para recompor em parte os dispositivos vetados.",
        },
        {
          key: "cf88-art60",
          supports:
            "Sustenta quem pode propor emendas (art. 60, caput), os dois turnos com três quintos (§ 2º), a promulgação pelas Mesas (§ 3º) e os limites do § 4º.",
        },
        { key: "cf88-art69", supports: "Sustenta que as leis complementares são aprovadas por maioria absoluta (art. 69)." },
        { key: "cf88-art47", supports: "Sustenta a regra geral de deliberação por maioria dos votos, presente a maioria absoluta dos membros (art. 47)." },
        { key: "cf88-art66", supports: "Sustenta que o projeto de lei aprovado vai à sanção ou ao veto do presidente da República (art. 66, caput e § 1º)." },
      ],
    },
    {
      slug: "representacao-politica",
      number: 4,
      title: "Representação política",
      objective: "Explicar, com base nas fontes, o que liga representantes e representados e quais debates cercam essa relação.",
      minutes: 6,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Votar em alguém é escolher quem vai decidir em nome do eleitor. Esta lição apresenta o conceito de representação política e os debates sobre a relação entre eleitores e eleitos (voto prospectivo e retrospectivo, mandato e independência, prestação de contas), a partir de Coelho e Salles (2015) e de Silva Júnior (2014). Ela descreve as posições dos autores resumidos nesses livros, sem indicar qual é a correta.",
        blocks: [
          { type: "heading", text: "O que é representação" },
          {
            type: "definition",
            term: "Representação política",
            text: "Coelho e Salles (2015) descrevem as democracias contemporâneas como baseadas em mecanismos de representação popular: os votos individuais dos cidadãos, dados a um candidato ou a um partido, resultam em representantes eleitos para exercer as funções do Executivo e do Legislativo. Segundo os autores, no Brasil e nas demais democracias representativas, a representação segue três regras: o sufrágio universal, pelo qual todo cidadão tem direito de eleger e ser eleito; o sufrágio igual, que dá peso igual ao voto de cada eleitor; e o sufrágio secreto, que protege a escolha do eleitor de pressões externas.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "o que conecta a democracia à representação é o fato de os governos serem eleitos. Mais especificamente, a eleição cria uma ligação necessária entre eleitor e eleito.",
            sourceKey: "ufal-ciencia-politica-3",
            locator: "p. 56",
          },
          {
            type: "paragraph",
            text: "A frase é de Silva Júnior (2014), que resume Przeworski. Segundo o autor, a ideia de que a democracia é um método de escolha de elites levou a teoria democrática a se ocupar de duas questões: a competição entre as elites e a relação entre representantes e representados. A eleição permite ao eleitor escolher, entre as alternativas apresentadas, a que mais se aproxima de suas demandas.",
            sources: ["ufal-ciencia-politica-3"],
          },
          { type: "heading", text: "Olhar para frente ou para trás" },
          {
            type: "comparison",
            title: "Duas formas de avaliar quem foi eleito",
            intro: "Silva Júnior (2014), com base em Manin e outros autores, descreve dois critérios para julgar se um governo é representativo.",
            orderNote: "A ordem segue a apresentação de Silva Júnior (2014); não indica preferência.",
            items: [
              {
                label: "Prospectivo",
                heading: "O voto escolhe propostas",
                text: "Ponto de partida: na campanha, partidos e candidatos fazem propostas e explicam como elas afetariam o bem-estar dos cidadãos. Papel do eleitor: escolher as propostas que quer ver implementadas. Papel do eleito: pô-las em prática. Risco apontado pelo autor: engessar a ação dos representantes.",
                sources: ["ufal-ciencia-politica-3"],
              },
              {
                label: "Retrospectivo",
                heading: "O voto julga o desempenho",
                text: "Ponto de partida: os representantes se antecipam aos anseios do eleitorado, esperando aprovação na eleição seguinte. Papel do eleitor: aprovar ou não a conduta do representante, reconduzindo-o ao cargo ou destituindo-o. Risco apontado pelo autor: maior espaço para a manipulação de preferências. Na leitura de Downs apresentada pelo autor, é esse o voto que decide as eleições.",
                sources: ["ufal-ciencia-politica-3"],
              },
            ],
          },
          { type: "heading", text: "Mandato ou independência?" },
          {
            type: "paragraph",
            text: "Segundo Silva Júnior (2014), a tensão entre os dois modelos pode ser resumida numa pergunta: “um representante deve fazer o que seus eleitores querem ou o que ele acha melhor?”. O autor cita Pitkin, para quem a polêmica sobre o mandato e a independência é um debate teórico que nunca parece se resolver, e observa que dificilmente o eleitor tem preferência formada sobre tudo. Também registra que “nenhuma democracia tem como critério de destituição dos representantes o desrespeito às promessas feitas durante a campanha”. Para Mansbridge, também resumida pelo autor, há mais de um caminho para legitimar a representação, e a decisão do eleitor pode se basear no que ocorre durante as eleições, entre elas ou ao longo da legislatura.",
            sources: ["ufal-ciencia-politica-3"],
          },
          { type: "heading", text: "Prestação de contas" },
          {
            type: "definition",
            term: "Accountability vertical",
            text: "Segundo Silva Júnior (2014), é a forma mais restrita de prestação de contas e depende de dois elementos: responsividade, quando os representantes agem em favor dos interesses dos representados, e responsabilização, quando são obrigados a agir assim. O autor a descreve como uma relação entre principal, o eleitor, e agente, o representante. Eleições intermitentes e a assimetria de informação entre os atores dificultam essa relação: o eleitor tem uma só oportunidade de julgar o representante, depois de um longo período e de uma série de ações dele.",
            sources: ["ufal-ciencia-politica-3"],
          },
          {
            type: "paragraph",
            text: "Numa concepção mais ampla, atribuída a O'Donnell, o representante presta contas a diferentes instituições, mesmo que elas não possam nomeá-lo nem removê-lo, e a accountability se divide em eleitoral, horizontal e social. Segundo Silva Júnior (2014), poucos autores questionam a necessidade de accountability na democracia: abolir a responsividade e a responsabilização significaria prescindir da democracia representativa.",
            sources: ["ufal-ciencia-politica-3"],
          },
          {
            type: "example",
            title: "Situação hipotética: a promessa da ponte em Campo Sereno",
            text: "Na campanha, uma vereadora de Campo Sereno, cidade fictícia, promete votar pela construção de uma ponte. Eleita, ela recebe estudos que apontam um custo maior que o previsto e vota contra. Com o modelo prospectivo, a pergunta é se ela cumpriu a proposta escolhida pelos eleitores. Com o retrospectivo, a pergunta passa a ser como os eleitores vão julgar seu desempenho na eleição seguinte. Com o debate entre mandato e independência, pergunta-se se ela devia seguir o que os eleitores queriam ou o que achou melhor. E, com a accountability, se há outras instituições a que ela deve prestar contas além dos eleitores. O exemplo mostra como cada conceito organiza a pergunta; não indica qual resposta é a certa.",
            sources: ["ufal-ciencia-politica-3"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Os autores resumidos por Silva Júnior (2014), como Przeworski, Manin, Pitkin, Mansbridge e O'Donnell, não estão no acervo; a lição segue o resumo do livro. O livro só nomeia a accountability horizontal e a social, sem detalhá-las, e as fontes não trazem dados sobre como os eleitores brasileiros avaliam seus representantes. A distribuição das vagas da Câmara entre os estados aparece na lição A conta do sistema proporcional.",
          },
        ],
        relatedConcepts: [
          { term: "Sufrágio igual", explanation: "Segundo Coelho e Salles (2015), regra que impõe peso igual para o voto de todo eleitor, com direito a apenas um voto por eleitor." },
          {
            term: "Responsividade",
            explanation: "Segundo Silva Júnior (2014), situação em que os representantes agem em favor dos interesses dos representados; com a responsabilização, compõe a accountability vertical.",
          },
          {
            term: "Voto retrospectivo",
            explanation: "Segundo Silva Júnior (2014), voto que aprova ou não a conduta do representante; na leitura de Downs apresentada pelo autor, é o que decide as eleições.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Silva Júnior (2014), o que caracteriza o voto retrospectivo?",
            options: [
              { id: "a", text: "O eleitor escolhe, durante a campanha, as propostas que quer ver implementadas." },
              { id: "b", text: "O eleitor avalia a conduta do representante e decide se o reconduz ao cargo." },
              { id: "c", text: "O eleitor deixa de votar porque o custo de se informar é alto." },
            ],
            correctOptionId: "b",
            explanation:
              "No voto retrospectivo, segundo o autor, o eleitor aprova ou não a conduta do representante, podendo reconduzi-lo ou destituí-lo. A escolha de propostas durante a campanha descreve o voto prospectivo. A abstenção diante do custo da informação é outro ponto da teoria de Downs apresentada pelo autor, que trata o não voto como ação racional nesses casos; ela não define o voto retrospectivo.",
          },
          {
            id: "q2",
            prompt: "Para Silva Júnior (2014), quais são os dois elementos da accountability vertical?",
            options: [
              { id: "a", text: "Responsividade e responsabilização." },
              { id: "b", text: "Plebiscito e referendo." },
              { id: "c", text: "Sufrágio universal e sufrágio secreto." },
            ],
            correctOptionId: "a",
            explanation:
              "O autor define a accountability vertical pela presença de responsividade, quando os representantes agem em favor dos interesses dos representados, e de responsabilização, quando são obrigados a agir assim. Plebiscito e referendo são instrumentos de participação direta, tratados no módulo Fundamentos da política. Sufrágio universal e secreto são regras da representação descritas por Coelho e Salles (2015), e não elementos da accountability.",
          },
          {
            id: "q3",
            prompt: "Qual pergunta resume, segundo Silva Júnior (2014), a tensão entre mandato e independência?",
            options: [
              { id: "a", text: "O representante deve ser eleito pelo sistema majoritário ou pelo proporcional?" },
              { id: "b", text: "O eleitor pode cobrar o representante só nas eleições ou também entre elas?" },
              { id: "c", text: "Um representante deve fazer o que seus eleitores querem ou o que ele acha melhor?" },
            ],
            correctOptionId: "c",
            explanation:
              "O autor sintetiza a tensão nessa pergunta e cita Pitkin, para quem a polêmica sobre mandato e independência nunca parece se resolver. A escolha entre sistemas eleitorais é tema das próximas lições. A pergunta sobre quando o eleitor pode cobrar o representante aparece no debate sobre accountability, e não é a síntese que o autor dá para a tensão entre mandato e independência.",
          },
          {
            id: "q4",
            prompt: "Segundo Coelho e Salles (2015), o que garante o sufrágio secreto?",
            options: [
              { id: "a", text: "O sigilo da escolha do eleitor, protegendo-o de pressões externas." },
              { id: "b", text: "O peso igual do voto de cada eleitor." },
              { id: "c", text: "O direito de todo cidadão de eleger e ser eleito." },
            ],
            correctOptionId: "a",
            explanation:
              "Os autores definem o sufrágio secreto como a garantia do sigilo da escolha, que protege o eleitor de pressões externas. O peso igual do voto define o sufrágio igual, e o direito de eleger e ser eleito define o sufrágio universal; segundo os autores, as três regras sustentam a representação nas democracias representativas.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports: "Sustenta a definição de representação nas democracias contemporâneas (p. 115) e as regras do sufrágio universal, igual e secreto (p. 116).",
        },
        {
          key: "ufal-ciencia-politica-3",
          supports:
            "Sustenta a ligação entre eleitor e eleito e as duas preocupações da teoria democrática (p. 56), os modelos prospectivo e retrospectivo e seus riscos (p. 56–57), o debate entre mandato e independência e a visão de Mansbridge (p. 57), a accountability vertical e a concepção ampla (p. 57–58) e a leitura de Downs sobre o voto retrospectivo (p. 44) e a abstenção (p. 47).",
        },
      ],
    },
    {
      slug: "eleicoes-e-partidos",
      number: 5,
      title: "Sistema majoritário e sistema proporcional",
      objective: "Diferenciar os sistemas majoritário e proporcional e identificar como cada cargo é eleito no Brasil.",
      minutes: 6,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "No Brasil, o mesmo eleitor vota, na mesma eleição, em cargos preenchidos por regras diferentes. Esta lição compara o sistema majoritário e o proporcional, explica a maioria absoluta e o segundo turno, a eleição para o Senado e as etapas que encerram a eleição, a diplomação e a posse. Ela se baseia na Constituição, em textos da Câmara e do Senado e em Coelho e Salles (2015), e descreve as regras sem dizer qual sistema é melhor.",
        blocks: [
          { type: "heading", text: "Dois sistemas na mesma eleição" },
          {
            type: "quote",
            text: "No Brasil, existe uma combinação de pleitos regidos pelo princípio majoritário e pleitos regidos pelo sistema proporcional.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 118",
          },
          {
            type: "comparison",
            title: "Majoritário e proporcional",
            intro:
              "Segundo Coelho e Salles (2015), o sistema majoritário vale para os cargos do Executivo e para o Senado, e o proporcional, para a Câmara dos Deputados, as Assembleias Legislativas, a Câmara Distrital e as Câmaras de Vereadores.",
            orderNote: "Ordem alfabética; não indica preferência.",
            items: [
              {
                label: "Majoritário",
                heading: "Vence quem tem mais votos",
                text: "Mecanismo: vence a eleição quem recebe mais votos, segundo o glossário da Câmara para 2026. Cargos: presidente da República, governadores, prefeitos e senadores. Base na Constituição: o Senado é eleito segundo o princípio majoritário (art. 46), e o presidente precisa da maioria absoluta dos votos, com possibilidade de segundo turno (art. 77).",
                sources: ["camara-eleicoes-2026-glossario-eleitor", "cf88-art46", "cf88-art77"],
              },
              {
                label: "Proporcional",
                heading: "Vagas divididas entre partidos",
                text: "Mecanismo: as vagas conquistadas pertencem aos partidos ou às federações, segundo o mesmo glossário, e o voto dado a um candidato conta também como voto no partido, segundo a Agência Câmara. Cargos: deputados federais, estaduais e distritais e vereadores. Base na Constituição: a Câmara dos Deputados é eleita pelo sistema proporcional em cada estado, território e no Distrito Federal (art. 45).",
                sources: ["camara-eleicoes-2026-glossario-eleitor", "agencia-camara-sistema-proporcional", "cf88-art45"],
              },
            ],
          },
          { type: "heading", text: "Maioria absoluta e segundo turno" },
          {
            type: "paragraph",
            text: "Pela Constituição, é eleito presidente o candidato que, registrado por partido político, obtiver a maioria absoluta dos votos, sem contar os brancos e os nulos. Se ninguém alcançar essa maioria na primeira votação, há nova eleição em até vinte dias após a proclamação do resultado, entre os dois candidatos mais votados, e vence quem obtiver a maioria dos votos válidos (art. 77, §§ 2º e 3º). A mesma regra vale para governador (art. 28) e, nos municípios com mais de duzentos mil eleitores, para prefeito (art. 29, II). Segundo Coelho e Salles (2015), na eleição presidencial o país forma uma única circunscrição eleitoral: todos os eleitores escolhem entre os mesmos candidatos, e o peso do voto de cada um é igual.",
            sources: ["cf88-art77", "cf88-art28", "cf88-art29", "pnap-ciencia-politica"],
          },
          {
            type: "definition",
            term: "Maioria absoluta",
            text: "Nesta lição, chamamos de maioria absoluta mais da metade dos votos considerados na conta. Na eleição presidencial, a Constituição exclui dessa conta os votos em branco e os nulos (art. 77, § 2º). A Agência Câmara chama de válidos os votos dados em candidatos e em partidos e registra que brancos e nulos não influenciam o resultado.",
            sources: ["cf88-art77", "agencia-camara-sistema-proporcional"],
          },
          {
            type: "example",
            title: "Caso real: o segundo turno presidencial de 2026",
            text: "Segundo a Agência Câmara, no primeiro turno da eleição presidencial de 2026, Flávio Bolsonaro (PL) obteve 47,03% dos votos válidos, e Luiz Inácio Lula da Silva (PT), 45,16%. Como nenhum candidato alcançou a maioria absoluta, os dois disputaram o segundo turno, marcado no calendário eleitoral para 25 de outubro. Nessa data, Lula foi reeleito com 51,79% dos votos válidos, contra 48,21%. O caso mostra a regra do art. 77 em funcionamento; não avalia os candidatos nem o resultado.",
            sources: ["agcamara-lula-reeleito", "agsenado-calendario-2026", "cf88-art77"],
          },
          { type: "heading", text: "Senado: os mais votados" },
          {
            type: "paragraph",
            text: "Cada estado e o Distrito Federal elegem três senadores, com mandato de oito anos. A representação é renovada de quatro em quatro anos, alternadamente, por um e por dois terços, e cada senador é eleito com dois suplentes (art. 46). Segundo Coelho e Salles (2015), mesmo quando são eleitos dois senadores por estado, a eleição de cada um é nominal e majoritária: ganham os dois candidatos mais votados, independentemente de seus partidos. No exemplo hipotético dos autores, o Partido Azul lança os candidatos A e B, e o Amarelo, C e D; A e C são eleitos por terem as maiores votações individuais, embora os dois candidatos do Azul somem mais que o dobro dos votos dos dois do Amarelo.",
            sources: ["cf88-art46", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "Depois da votação: diplomação e posse" },
          {
            type: "paragraph",
            text: "A eleição se encerra em duas etapas. A diplomação é, segundo o glossário da Câmara, o ato oficial da Justiça Eleitoral que atesta que o candidato foi efetivamente eleito e está apto a tomar posse. Depois vem a posse. Pela Constituição, o mandato do presidente começa em 5 de janeiro do ano seguinte ao da eleição (art. 82), e a posse dos governadores ocorre em 6 de janeiro (art. 28). No calendário de 2026 divulgado pelo TSE e reproduzido pela Agência Senado, o prazo para a diplomação dos eleitos termina em 18 de dezembro de 2026, e senadores e deputados federais tomam posse em 1º de fevereiro de 2027.",
            sources: ["camara-eleicoes-2026-glossario-eleitor", "cf88-art82", "cf88-art28", "agsenado-calendario-2026"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A conta que distribui as vagas no sistema proporcional é o tema da próxima lição. As fontes desta lição não tratam de campanha, propaganda e financiamento, e os trechos usados da Constituição não detalham a eleição de prefeitos em municípios com até duzentos mil eleitores. As datas de diplomação e posse de 2026 são previsões do calendário eleitoral.",
          },
        ],
        relatedConcepts: [
          {
            term: "Segundo turno",
            explanation:
              "Nova votação entre os dois candidatos mais votados, realizada quando ninguém alcança a maioria absoluta na primeira (art. 77, § 3º); vale para presidente, governador e prefeito de município com mais de duzentos mil eleitores.",
          },
          {
            term: "Circunscrição eleitoral",
            explanation:
              "Segundo Coelho e Salles (2015), o território cujos eleitores escolhem o ocupante de um cargo: o país inteiro, na eleição para presidente; o estado, para governador; o município, para prefeito.",
          },
          {
            term: "Diplomação",
            explanation: "Segundo o glossário da Câmara para 2026, ato oficial da Justiça Eleitoral que atesta que o candidato foi eleito e está apto a tomar posse.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo a Constituição, por qual sistema são eleitos os deputados federais?",
            options: [
              { id: "a", text: "Pelo princípio majoritário, com três eleitos por estado." },
              { id: "b", text: "Por escolha das Assembleias Legislativas." },
              { id: "c", text: "Pelo sistema proporcional, em cada estado, território e no Distrito Federal." },
            ],
            correctOptionId: "c",
            explanation:
              "O art. 45 determina que a Câmara dos Deputados seja eleita pelo sistema proporcional em cada estado, território e no Distrito Federal. A regra majoritária, com três senadores por estado, vale para o Senado (art. 46). A Constituição descreve os deputados como representantes do povo eleitos, e não escolhidos pelas Assembleias Legislativas.",
          },
          {
            id: "q2",
            prompt: "Numa eleição presidencial fictícia, o candidato mais votado obteve 48% dos votos válidos no primeiro turno. O que acontece, pela Constituição?",
            options: [
              { id: "a", text: "Ele é eleito, porque teve mais votos que os outros candidatos." },
              { id: "b", text: "Há segundo turno entre os dois candidatos mais votados, em até vinte dias após a proclamação do resultado." },
              { id: "c", text: "O Congresso Nacional escolhe o presidente entre os dois mais votados." },
            ],
            correctOptionId: "b",
            explanation:
              "Pelo art. 77, § 2º, é eleito no primeiro turno quem obtém a maioria absoluta dos votos, sem contar brancos e nulos; 48% não alcançam essa maioria. Pelo § 3º, há então nova eleição em até vinte dias entre os dois mais votados, e vence quem obtiver a maioria dos votos válidos. Ter mais votos que os demais basta, por exemplo, na eleição de senadores, e não na de presidente. A escolha pelo Congresso não está prevista nesse caso.",
          },
          {
            id: "q3",
            prompt:
              "Num estado, dois senadores serão eleitos. Os candidatos do Partido Azul somaram mais que o dobro dos votos dos candidatos do Partido Amarelo, mas C, do Amarelo, foi o segundo mais votado individualmente. Segundo Coelho e Salles (2015), quem é eleito?",
            options: [
              { id: "a", text: "Os dois candidatos mais votados individualmente, o que inclui C." },
              { id: "b", text: "Os dois candidatos do Azul, porque o partido teve mais votos no total." },
              { id: "c", text: "Um candidato de cada partido, obrigatoriamente." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo os autores, a eleição de cada senador é nominal e majoritária: são eleitos os dois candidatos mais votados, independentemente dos partidos. A soma dos votos do partido decide vagas no sistema proporcional, e não no Senado. Não há regra que obrigue a eleger um candidato de cada partido; no exemplo dos autores, A e C são eleitos porque tiveram as maiores votações individuais.",
          },
          {
            id: "q4",
            prompt: "Segundo o glossário da Câmara para as eleições de 2026, o que é a diplomação?",
            options: [
              { id: "a", text: "A posse do eleito no cargo, que ocorre depois da eleição." },
              { id: "b", text: "O registro da candidatura de um filiado a partido." },
              { id: "c", text: "O ato oficial da Justiça Eleitoral que atesta que o candidato foi eleito e está apto a tomar posse." },
            ],
            correctOptionId: "c",
            explanation:
              "O glossário define a diplomação como ato oficial da Justiça Eleitoral que atesta que o candidato foi efetivamente eleito e está apto a tomar posse. A posse é a etapa seguinte; no caso do presidente, o mandato começa em 5 de janeiro (art. 82). O registro de candidatura ocorre antes da eleição e não se confunde com a diplomação.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a combinação dos sistemas majoritário e proporcional no Brasil e os cargos de cada um (p. 118–119), a circunscrição única e o peso igual do voto na eleição presidencial (p. 119), as circunscrições do estado e do município para governadores e prefeitos (p. 121) e a eleição nominal e majoritária dos senadores, com o exemplo dos partidos Azul e Amarelo (p. 121–122).",
        },
        {
          key: "camara-eleicoes-2026-glossario-eleitor",
          supports: "Sustenta as definições de sistema majoritário, de sistema proporcional (vagas pertencentes a partidos ou federações) e de diplomação.",
        },
        {
          key: "agencia-camara-sistema-proporcional",
          supports:
            "Sustenta que, no sistema proporcional, o voto no candidato conta também para o partido, que deputados federais, estaduais e vereadores são eleitos por esse sistema e que votos válidos são os dados em candidatos e partidos, sem influência de brancos e nulos.",
        },
        { key: "cf88-art45", supports: "Sustenta que a Câmara dos Deputados é eleita pelo sistema proporcional em cada estado, território e no Distrito Federal (art. 45, caput)." },
        {
          key: "cf88-art46",
          supports:
            "Sustenta o princípio majoritário no Senado, os três senadores por unidade com mandato de oito anos, a renovação alternada por um e dois terços e os dois suplentes (art. 46, caput e §§ 1º a 3º).",
        },
        {
          key: "cf88-art77",
          supports:
            "Sustenta a exigência de registro por partido e de maioria absoluta, sem brancos e nulos, e o segundo turno entre os dois mais votados em até vinte dias (art. 77, §§ 2º e 3º).",
        },
        { key: "cf88-art28", supports: "Sustenta que a eleição de governador segue o art. 77 e que a posse ocorre em 6 de janeiro (art. 28, caput)." },
        { key: "cf88-art29", supports: "Sustenta que as regras do art. 77 se aplicam à eleição de prefeito nos municípios com mais de duzentos mil eleitores (art. 29, II)." },
        { key: "cf88-art82", supports: "Sustenta que o mandato presidencial começa em 5 de janeiro do ano seguinte ao da eleição (art. 82)." },
        {
          key: "agcamara-lula-reeleito",
          supports: "Sustenta os percentuais de votos válidos dos dois candidatos no primeiro e no segundo turno da eleição presidencial de 2026.",
        },
        {
          key: "agsenado-calendario-2026",
          supports:
            "Sustenta a data do segundo turno (25 de outubro), o prazo para a diplomação (18/12/2026) e a posse de senadores e deputados federais (1º/2/2027) no calendário eleitoral de 2026.",
        },
      ],
    },
    {
      slug: "quociente-eleitoral-e-lista-aberta",
      number: 6,
      title: "A conta do sistema proporcional",
      objective: "Calcular, com números fictícios, como as vagas do sistema proporcional são distribuídas e diferenciar lista aberta e lista fechada.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "No sistema proporcional, saber quem foi eleito exige uma conta. Esta lição mostra como se define o número de vagas de cada estado na Câmara, como os quocientes eleitoral e partidário dividem as vagas entre partidos e federações, o que mudou nas sobras e o que distingue a lista aberta, usada no Brasil, da lista fechada. Ela se baseia no Código Eleitoral, na Constituição, em textos da Câmara e do STF e em Coelho e Salles (2015), e descreve regras e críticas sem dizer qual modelo é melhor.",
        blocks: [
          { type: "heading", text: "Quantas vagas cada estado tem" },
          {
            type: "paragraph",
            text: "O número total de deputados federais e a representação de cada estado e do Distrito Federal são fixados por lei complementar, proporcionalmente à população, com ajustes para que nenhuma unidade tenha menos de oito nem mais de setenta deputados (art. 45, § 1º). Coelho e Salles (2015) argumentam que esse mínimo e esse máximo, somados a bancadas estaduais que não acompanham a variação do eleitorado, produzem distorções: São Paulo seria sub-representado, e os estados do Norte, sobretudo Roraima, sobrerrepresentados. Com os dados que apresentam, os autores dizem que é como se o voto de um habitante de Roraima pesasse 14 vezes mais que o de um habitante de São Paulo.",
            sources: ["cf88-art45", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "Os quocientes" },
          {
            type: "definition",
            term: "Quociente eleitoral",
            text: "É o resultado da divisão do número de votos válidos pelo número de vagas a preencher; a fração é desprezada se for igual ou inferior a meio e arredondada para cima se for superior (Código Eleitoral, Lei nº 4.737/1965, art. 106). Segundo a Agência Câmara, votos válidos são os dados em candidatos e em partidos; brancos e nulos não influenciam o resultado. O glossário da Câmara para 2026 descreve o quociente eleitoral como o número mínimo de votos que um partido precisa atingir para eleger deputados e vereadores.",
            sources: ["lei-4737-1965-arts-106-108", "agencia-camara-sistema-proporcional", "camara-eleicoes-2026-glossario-eleitor"],
          },
          {
            type: "definition",
            term: "Quociente partidário",
            text: "Indica quantas vagas cada partido obtém nessa etapa: divide-se a votação do partido, que soma os votos dados aos seus candidatos e à legenda, pelo quociente eleitoral, sempre desprezada a fração (art. 107). No cálculo, segundo a Agência Câmara, a federação equivale a um partido. As vagas ficam com os candidatos do partido que tiveram votos em número igual ou superior a 10% do quociente eleitoral, na ordem da votação nominal de cada um (art. 108); a Agência Câmara chama essa exigência, criada em 2015, de cláusula de barreira individual.",
            sources: ["lei-4737-1965-arts-106-108", "agencia-camara-sistema-proporcional"],
          },
          {
            type: "example",
            title: "Situação hipotética: 10 vagas e 100.000 votos válidos",
            text: "Os números são inventados. 1) Quociente eleitoral: 100.000 ÷ 10 = 10.000. Se a conta desse 10.000,4, o quociente seria 10.000; se desse 10.000,6, seria 10.001. 2) Quociente partidário: o Partido A teve 48.000 votos (4,8: 4 vagas); o B, 31.000 (3,1: 3 vagas); a Federação C, 15.500 (1,55: 1 vaga); o Partido D, 5.500 (0,55: nenhuma vaga nesta etapa). Aqui a fração é desprezada mesmo quando passa de meio. 3) Votação mínima: 10% de 10.000 são 1.000 votos. No Partido B, os três mais votados tiveram 9.000, 4.000 e 1.100 votos e ficam com as 3 vagas: o terceiro se elege com bem menos que o quociente, graças à votação do partido. Quem tivesse menos de 1.000 votos não poderia ser eleito por essa regra. 4) Os quocientes partidários preencheram 8 das 10 vagas; as 2 restantes são as sobras. O exemplo mostra a lógica da conta; não reproduz a distribuição das sobras.",
            sources: ["lei-4737-1965-arts-106-108", "agencia-camara-sistema-proporcional"],
          },
          { type: "heading", text: "As sobras" },
          {
            type: "paragraph",
            text: "As vagas não preenchidas pelos quocientes partidários são as sobras, distribuídas numa etapa seguinte que esta lição não detalha. Segundo o STF, em 2024 o tribunal invalidou a regra do Código Eleitoral que restringia a segunda etapa de distribuição das sobras aos partidos que atingissem 80% do quociente eleitoral e aos candidatos que atingissem 20%; com isso, todos os partidos passaram a poder participar do rateio. O tribunal também invalidou a regra que entregava as vagas aos candidatos mais votados quando nenhum partido atingia o quociente. Em março de 2025, decidiu que esse entendimento vale desde as eleições de 2022.",
            sources: ["stf-noticia-sobras-eleitorais-2025"],
          },
          { type: "heading", text: "Lista aberta e lista fechada" },
          {
            type: "paragraph",
            text: "Segundo Coelho e Salles (2015), há basicamente dois tipos de sistema proporcional: o de lista aberta, empregado no Brasil, e o de lista fechada, empregado na Argentina. Na lista aberta, as cadeiras são distribuídas entre os partidos conforme a proporção de votos de cada lista, e “a votação nominal serve apenas para classificar os candidatos de uma lista”. Por isso, segundo os autores, é frequente que um candidato seja eleito com menos votos do que outro, de outro partido, que ficou de fora. Os autores e a Agência Câmara descrevem também o puxador de votos: o candidato muito votado cuja votação ajuda a eleger outros nomes da mesma lista.",
            sources: ["pnap-ciencia-politica", "agencia-camara-sistema-proporcional"],
          },
          {
            type: "comparison",
            title: "Lista aberta e lista fechada",
            orderNote: "A ordem segue a apresentação de Coelho e Salles (2015); não indica preferência.",
            items: [
              {
                label: "Lista aberta",
                heading: "O eleitor ordena a lista",
                text: "Quem ordena: o eleitor, com o voto nominal. Vantagem apontada por Coelho e Salles (2015): maior margem de escolha entre muitos candidatos. Críticas registradas pelos autores: não deixa claro ao eleitor quem ele está elegendo, favorece o individualismo e incentiva a disputa interna entre candidatos do mesmo partido. Leitura de Silva Júnior (2014): enfatiza a figura do candidato e tende a transformar o partido em coadjuvante.",
                sources: ["pnap-ciencia-politica", "ufal-ciencia-politica-3"],
              },
              {
                label: "Lista fechada",
                heading: "O partido ordena a lista",
                text: "Quem ordena: a direção partidária, e não o eleitor. Vantagens apontadas por Coelho e Salles (2015): é mais compreensível para o eleitor, fortalece os partidos e torna previsível a composição da bancada. Críticas registradas pelos autores: impede a renovação dos quadros parlamentares e dá enorme poder às lideranças; citando Michels, dizem que o controle da burocracia partidária se torna ainda maior. Leitura de Silva Júnior (2014): incentiva a responsividade do candidato ao líder do partido.",
                sources: ["pnap-ciencia-politica", "ufal-ciencia-politica-3"],
              },
            ],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Coelho e Salles (2015) descrevem regras em vigor quando o livro foi escrito, como as coligações nas eleições proporcionais, que a Constituição hoje proíbe (veja a lição Partidos políticos); por isso a lição usa o livro apenas para os conceitos. A lição não detalha o cálculo das sobras, e as fontes não trazem o número atual de deputados de cada estado.",
          },
        ],
        relatedConcepts: [
          {
            term: "Sobras",
            explanation: "Vagas que restam depois da distribuição pelos quocientes partidários; segundo o STF, desde as eleições de 2022 todos os partidos podem participar do rateio.",
          },
          {
            term: "Puxador de votos",
            explanation: "Segundo Coelho e Salles (2015) e a Agência Câmara, candidato muito votado cuja votação ajuda a eleger outros candidatos da mesma lista.",
          },
          {
            term: "Lista fechada",
            explanation: "Segundo Coelho e Salles (2015), sistema em que a direção do partido define a ordem dos candidatos eleitos com os votos dados ao partido.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt:
              "Numa eleição fictícia, o quociente eleitoral é 10.000 e um partido recebe 26.000 votos válidos. Pela regra do quociente partidário (art. 107 do Código Eleitoral), quantas vagas esse partido obtém nessa etapa?",
            options: [
              { id: "a", text: "2" },
              { id: "b", text: "3" },
              { id: "c", text: "26" },
            ],
            correctOptionId: "a",
            explanation:
              "26.000 ÷ 10.000 = 2,6. No quociente partidário, a fração é sempre desprezada (art. 107), então o partido obtém 2 vagas nessa etapa; a Agência Câmara usa o mesmo exemplo. O arredondamento para cima quando a fração passa de meio vale para o quociente eleitoral (art. 106), e não para o partidário. O número 26 confunde votos, em milhares, com vagas.",
          },
          {
            id: "q2",
            prompt:
              "Num estado com quociente eleitoral de 50.000, um candidato teve 4.000 votos, e seu partido conquistou vagas suficientes para que ele ficasse entre os eleitos pela ordem de votação. Pelo art. 108 do Código Eleitoral, ele pode ocupar a vaga?",
            options: [
              { id: "a", text: "Sim, porque a ordem de votação dentro do partido é o único critério." },
              { id: "b", text: "Sim, desde que o partido tenha atingido 80% do quociente eleitoral." },
              { id: "c", text: "Não, porque não alcançou 10% do quociente eleitoral, isto é, 5.000 votos." },
            ],
            correctOptionId: "c",
            explanation:
              "O art. 108 exige que o candidato tenha votos em número igual ou superior a 10% do quociente eleitoral; com quociente de 50.000, o mínimo é 5.000. Por isso, a ordem de votação não é o único critério. A exigência de 80% do quociente para o partido era uma regra das sobras que, segundo o STF, o tribunal invalidou em 2024; ela não tratava das vagas obtidas pelo quociente partidário.",
          },
          {
            id: "q3",
            prompt: "Segundo Coelho e Salles (2015), o que diferencia a lista fechada da lista aberta?",
            options: [
              { id: "a", text: "Na lista fechada, cada partido apresenta um só candidato por estado." },
              { id: "b", text: "Na lista fechada, a direção partidária define a ordem dos eleitos; na aberta, os votos nominais dos eleitores definem essa ordem." },
              { id: "c", text: "Na lista fechada, as vagas são divididas pelo sistema majoritário." },
            ],
            correctOptionId: "b",
            explanation:
              "Para os autores, a diferença está em quem define a ordem dos candidatos eleitos com os votos dados ao partido: na lista fechada, a direção partidária; na aberta, o eleitor, cuja votação nominal classifica os candidatos da lista. Um só candidato por partido em cada circunscrição é característica do voto distrital, que os autores descrevem como majoritário. As duas listas pertencem ao sistema proporcional.",
          },
          {
            id: "q4",
            prompt: "Segundo o STF, o que mudou na distribuição das sobras eleitorais?",
            options: [
              { id: "a", text: "Todos os partidos passaram a poder participar do rateio, e não só os que atingiam 80% do quociente eleitoral." },
              { id: "b", text: "As sobras passaram a ser distribuídas apenas aos candidatos mais votados de cada estado." },
              { id: "c", text: "As sobras deixaram de existir, porque todas as vagas são preenchidas pelo quociente partidário." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo o STF, em 2024 o tribunal invalidou a regra que restringia a segunda etapa das sobras aos partidos que atingissem 80% do quociente eleitoral e aos candidatos que atingissem 20%; com isso, todos os partidos passaram a poder participar do rateio, entendimento que vale desde as eleições de 2022. O tribunal também invalidou a regra que entregava as vagas aos mais votados quando nenhum partido atingia o quociente, o que afasta a alternativa b. As sobras continuam existindo: são as vagas que os quocientes partidários não preenchem.",
          },
        ],
      },
      sources: [
        {
          key: "cf88-art45",
          supports: "Sustenta que o número de deputados por unidade é fixado por lei complementar, proporcionalmente à população, entre oito e setenta (art. 45, § 1º).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta as distorções de representação na Câmara e a comparação entre Roraima e São Paulo (p. 117–118), os dois tipos de lista e seu uso no Brasil e na Argentina (p. 122), a votação nominal como critério de classificação e a maior margem de escolha (p. 123), o puxador de votos e as críticas à lista aberta (p. 125) e as características e críticas da lista fechada, com a menção a Michels (p. 126–127).",
        },
        {
          key: "lei-4737-1965-arts-106-108",
          supports: "Sustenta as regras do quociente eleitoral (art. 106), do quociente partidário (art. 107) e da votação mínima de 10% (art. 108), aplicadas no exemplo hipotético.",
        },
        {
          key: "agencia-camara-sistema-proporcional",
          supports:
            "Sustenta a definição de votos válidos, a soma dos votos nos candidatos e na legenda, a equivalência entre federação e partido no cálculo, o exemplo de 26 mil votos, o puxador de votos e a criação, em 2015, da cláusula de barreira individual de 10%. Não é usada para as sobras.",
        },
        { key: "camara-eleicoes-2026-glossario-eleitor", supports: "Sustenta a definição de quociente eleitoral como número mínimo de votos para um partido eleger deputados e vereadores." },
        {
          key: "stf-noticia-sobras-eleitorais-2025",
          supports:
            "Sustenta a invalidação, em 2024, da regra de 80% e 20% para a segunda etapa das sobras e da regra dos mais votados quando nenhum partido atinge o quociente, e a decisão de 2025 de que o entendimento vale desde as eleições de 2022.",
        },
        { key: "ufal-ciencia-politica-3", supports: "Sustenta que a lista aberta enfatiza o candidato e a lista fechada incentiva a responsividade ao líder do partido (p. 59)." },
      ],
    },
    {
      slug: "partidos-politicos",
      number: 7,
      title: "Partidos políticos",
      objective: "Identificar o que define um partido político e as principais regras que a Constituição e a lei impõem aos partidos.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Partidos aparecem em todas as etapas da eleição: só pode concorrer quem é filiado, e no sistema proporcional as vagas pertencem a partidos e federações. Esta lição reúne definições de partido e as regras sobre criação, registro, alianças, fidelidade e recursos. Ela se baseia na Constituição, na Lei dos Partidos Políticos, em glossários do Congresso e da Câmara e em Silva Júnior (2014), e não trata do programa de nenhum partido.",
        blocks: [
          { type: "heading", text: "O que é um partido" },
          {
            type: "paragraph",
            text: "O Glossário Legislativo do Congresso define partido político como uma organização formada por pessoas com interesse ou ideologia comuns, que se associam com o fim de assumir o poder para implantar um programa de governo. Pela Lei nº 9.096/1995, o partido é uma pessoa jurídica de direito privado, ou seja, uma entidade privada, e não um órgão do Estado; ele se destina a assegurar, no interesse do regime democrático, a autenticidade do sistema representativo e a defender os direitos fundamentais (art. 1º).",
            sources: ["congresso-glossario-partido-politico", "lei-9096-1995"],
          },
          {
            type: "comparison",
            title: "Duas definições na teoria política",
            intro: "Silva Júnior (2014) resume como dois autores da teoria democrática definem os partidos.",
            orderNote: "A ordem segue a apresentação de Silva Júnior (2014); não indica preferência.",
            items: [
              {
                label: "Schumpeter",
                heading: "Um grupo na disputa pelo poder",
                text: "Definição: na leitura de Silva Júnior (2014), Schumpeter não vê o partido como um grupo que promove o bem-estar público com base em princípios comuns, mas como um grupo de indivíduos que resolve agir de forma conjunta na disputa pelo poder político. Programa: um partido não se define pela plataforma que oferece num momento, assim como uma loja não se define pelas marcas que vende.",
                sources: ["ufal-ciencia-politica-3"],
              },
              {
                label: "Downs",
                heading: "Uma equipe em busca de cargos",
                text: "Definição: para Downs, segundo Silva Júnior (2014), o partido é uma equipe que busca controlar o aparato de governo obtendo cargos em eleições, mesmo que seus membros discordem sobre algumas políticas. Programa: as ideologias funcionam como armas na disputa pelo poder e reduzem custos de informação para eleitores e governos; num sistema de dois partidos, eles tenderiam a convergir para o centro, se os eleitores estivessem distribuídos de forma equilibrada.",
                sources: ["ufal-ciencia-politica-3"],
              },
            ],
          },
          { type: "heading", text: "Regras da Constituição" },
          {
            type: "paragraph",
            text: "O partido é condição para disputar eleições: a filiação partidária é uma das condições de elegibilidade (art. 14, § 3º, V), e o candidato a presidente precisa ser registrado por partido político (art. 77, § 2º). A Constituição garante a liberdade de criar, fundir, incorporar e extinguir partidos, respeitados a soberania nacional, o regime democrático, o pluripartidarismo (a existência de vários partidos) e os direitos fundamentais. Os partidos devem ter caráter nacional, não podem receber recursos de entidades ou governos estrangeiros nem se subordinar a eles, prestam contas à Justiça Eleitoral e têm funcionamento parlamentar de acordo com a lei (art. 17).",
            sources: ["cf88-art14", "cf88-art77", "cf88-art17"],
          },
          {
            type: "paragraph",
            text: "Os partidos têm autonomia para definir sua estrutura interna e seu funcionamento, e seus estatutos devem estabelecer normas de disciplina e fidelidade partidária (art. 17, § 1º). Depois de adquirir personalidade jurídica, registram o estatuto no Tribunal Superior Eleitoral (§ 2º). Pela Lei nº 9.096/1995, só é admitido o registro de partido que comprove, em dois anos, o apoio de eleitores não filiados equivalente a pelo menos 0,5% dos votos da última eleição geral para a Câmara, sem contar brancos e nulos, distribuídos por um terço ou mais dos estados (art. 7º, § 1º).",
            sources: ["cf88-art17", "lei-9096-1995"],
          },
          { type: "heading", text: "Alianças, fidelidade e recursos" },
          {
            type: "paragraph",
            text: "Segundo o glossário da Câmara para 2026, os partidos podem se unir de duas formas. A coligação é uma união temporária para disputar eleições majoritárias; a Constituição a admite nessas eleições e a proíbe nas proporcionais (art. 17, § 1º). A federação reúne dois ou mais partidos que atuam como se fossem uma única legenda por pelo menos quatro anos e vale também nas eleições proporcionais; no cálculo dos votos, segundo a Agência Câmara, ela equivale a um partido.",
            sources: ["camara-eleicoes-2026-glossario-eleitor", "cf88-art17", "agencia-camara-sistema-proporcional"],
          },
          {
            type: "paragraph",
            text: "Deputados federais, estaduais e distritais e vereadores que se desligam do partido pelo qual foram eleitos perdem o mandato, salvo se o partido concordar ou em outras hipóteses de justa causa previstas em lei (art. 17, § 6º); o glossário chama de janela partidária o período em que podem trocar de partido sem esse risco. O glossário também define o Fundo Eleitoral, dinheiro público distribuído aos partidos em anos de eleição para financiar campanhas, e a cláusula de barreira, regra que limita o acesso ao Fundo Partidário e ao tempo gratuito de rádio e TV dos partidos sem um número mínimo de votos ou de deputados eleitos. A Constituição mede esse mínimo pelos votos válidos para a Câmara ou pelo número de deputados federais eleitos, distribuídos por pelo menos um terço das unidades da Federação (art. 17, § 3º), e reserva parcelas dos recursos de campanha para candidaturas de mulheres e de pessoas pretas e pardas (§§ 8º e 9º).",
            sources: ["cf88-art17", "camara-eleicoes-2026-glossario-eleitor"],
          },
          {
            type: "example",
            title: "Situação hipotética: um vereador de Porto Lindo quer mudar de partido",
            text: "Em Porto Lindo, cidade fictícia, um vereador eleito pelo sistema proporcional discorda da direção do seu partido e pensa em se filiar a outro. Com o art. 17, § 6º, a primeira pergunta é se a saída teria a concordância do partido ou uma hipótese de justa causa prevista em lei; sem isso, ele perderia o mandato. Com a janela partidária, pergunta-se se a troca ocorreria no período em que é permitida sem esse risco. Com a fidelidade partidária, pergunta-se o que o estatuto prevê sobre disciplina. O exemplo mostra quais regras organizam a decisão; não indica se a troca seria certa ou errada.",
            sources: ["cf88-art17", "camara-eleicoes-2026-glossario-eleitor"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Da Lei nº 9.096/1995, o acervo traz só os arts. 1º e 7º; a lei que define a justa causa para trocar de partido não está no acervo. Os percentuais e o número de deputados do art. 17, § 3º, não são detalhados porque o acervo traz só o texto atual do artigo, sem informar como ele se aplica a cada eleição. A relação entre sistema eleitoral e número de partidos é o tema da próxima lição.",
          },
        ],
        relatedConcepts: [
          { term: "Pluripartidarismo", explanation: "Existência de vários partidos; a Constituição o inclui entre os princípios que a criação de partidos deve resguardar (art. 17)." },
          {
            term: "Federação partidária",
            explanation: "Segundo o glossário da Câmara para 2026, união de dois ou mais partidos que atuam como uma única legenda por pelo menos quatro anos, inclusive nas eleições proporcionais.",
          },
          {
            term: "Janela partidária",
            explanation: "Segundo o mesmo glossário, período em que deputados e vereadores podem trocar de partido sem correr o risco de perder o mandato.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Pela Lei nº 9.096/1995, qual é a natureza jurídica de um partido político?",
            options: [
              { id: "a", text: "Órgão do Poder Legislativo." },
              { id: "b", text: "Pessoa jurídica de direito privado." },
              { id: "c", text: "Órgão da Justiça Eleitoral." },
            ],
            correctOptionId: "b",
            explanation:
              "O art. 1º da Lei nº 9.096/1995 define o partido como pessoa jurídica de direito privado, destinada a assegurar a autenticidade do sistema representativo e a defender os direitos fundamentais. O partido não integra o Legislativo, embora tenha funcionamento parlamentar de acordo com a lei (art. 17, IV, da Constituição). A Justiça Eleitoral recebe o registro do estatuto e a prestação de contas dos partidos, mas eles não fazem parte dela.",
          },
          {
            id: "q2",
            prompt: "Segundo o glossário da Câmara para as eleições de 2026, o que diferencia a federação partidária da coligação?",
            options: [
              { id: "a", text: "Não há diferença: os dois termos significam a mesma coisa." },
              { id: "b", text: "A federação é um órgão da Justiça Eleitoral, e a coligação é um partido político." },
              {
                id: "c",
                text: "A federação dura pelo menos quatro anos e vale também nas eleições proporcionais; a coligação é temporária e serve para eleições majoritárias.",
              },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo o glossário, na federação dois ou mais partidos atuam como se fossem uma única legenda por, no mínimo, quatro anos, e ela vale também nas eleições proporcionais; a coligação é uma união temporária para disputar eleições majoritárias, e a Constituição a proíbe nas proporcionais (art. 17, § 1º). Nos dois casos, trata-se de uniões de partidos, e não de órgãos da Justiça Eleitoral.",
          },
          {
            id: "q3",
            prompt: "Uma pessoa quer se candidatar a deputada federal, mas não é filiada a nenhum partido. O que diz a Constituição?",
            options: [
              { id: "a", text: "A filiação partidária é uma das condições de elegibilidade." },
              { id: "b", text: "A filiação só é exigida de candidatos a presidente." },
              { id: "c", text: "A filiação é facultativa para cargos do Legislativo." },
            ],
            correctOptionId: "a",
            explanation:
              "O art. 14, § 3º, V, lista a filiação partidária entre as condições de elegibilidade, sem restringi-la a um cargo. O art. 77, § 2º, exige que o candidato a presidente seja registrado por partido, mas isso não limita a exigência a esse cargo. Nenhum dos trechos da Constituição citados torna a filiação facultativa para o Legislativo.",
          },
          {
            id: "q4",
            prompt: "Na leitura de Silva Júnior (2014), como Schumpeter define um partido?",
            options: [
              { id: "a", text: "Como um grupo que promove o bem-estar público com base em princípios comuns." },
              { id: "b", text: "Como uma pessoa jurídica de direito privado registrada na Justiça Eleitoral." },
              { id: "c", text: "Como um grupo de indivíduos que resolve agir de forma conjunta na disputa pelo poder político." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo Silva Júnior (2014), Schumpeter rejeita a ideia de partido como grupo que promove o bem-estar público com base em princípios comuns e o define como um grupo que age em conjunto na disputa pelo poder; por isso, para ele, um partido não se define pela plataforma que oferece. A pessoa jurídica de direito privado é a definição legal da Lei nº 9.096/1995, e não a de Schumpeter.",
          },
        ],
      },
      sources: [
        {
          key: "congresso-glossario-partido-politico",
          supports: "Sustenta a definição de partido como organização de pessoas com interesse ou ideologia comuns que se associam para assumir o poder e implantar um programa de governo.",
        },
        {
          key: "lei-9096-1995",
          supports: "Sustenta a natureza de pessoa jurídica de direito privado e a finalidade dos partidos (art. 1º) e o apoio mínimo de eleitores exigido para o registro do estatuto (art. 7º, § 1º).",
        },
        {
          key: "ufal-ciencia-politica-3",
          supports: "Sustenta as definições de partido atribuídas a Schumpeter (p. 42) e a Downs (p. 44) e a leitura de Downs sobre ideologias e convergência ao centro (p. 46–47).",
        },
        { key: "cf88-art14", supports: "Sustenta que a filiação partidária é condição de elegibilidade (art. 14, § 3º, V)." },
        { key: "cf88-art77", supports: "Sustenta que o candidato a presidente deve ser registrado por partido político (art. 77, § 2º)." },
        {
          key: "cf88-art17",
          supports:
            "Sustenta a liberdade de criação de partidos e seus preceitos (art. 17, caput), a autonomia, a fidelidade e a proibição de coligações nas eleições proporcionais (§ 1º), o registro no TSE (§ 2º), os critérios de acesso ao fundo partidário e ao rádio e à TV (§ 3º), a perda do mandato por desfiliação (§ 6º) e as parcelas de recursos para candidaturas de mulheres e de pessoas pretas e pardas (§§ 8º e 9º).",
        },
        {
          key: "camara-eleicoes-2026-glossario-eleitor",
          supports: "Sustenta as definições de coligação, federação partidária, janela partidária, Fundo Eleitoral e cláusula de barreira.",
        },
        { key: "agencia-camara-sistema-proporcional", supports: "Sustenta que, no cálculo de votos do sistema proporcional, a federação equivale a um partido." },
      ],
    },
    {
      slug: "sistemas-eleitorais-e-partidarios",
      number: 8,
      title: "Sistemas eleitorais e sistemas de partidos",
      objective: "Relacionar as regras eleitorais ao número de partidos e à formação de maiorias de governo, segundo as fontes.",
      minutes: 7,
      currentKeys: [],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "As regras que transformam votos em cadeiras influenciam quantos partidos chegam ao parlamento e como os governos formam maioria. Esta lição apresenta as visões majoritária e proporcional das regras eleitorais, o voto distrital e o sistema misto, as chamadas leis de Duverger e a leitura que Coelho e Salles (2015) fazem do caso brasileiro. Ela registra os argumentos dos autores, sem indicar qual sistema é melhor.",
        blocks: [
          { type: "heading", text: "Duas visões sobre as regras eleitorais" },
          {
            type: "quote",
            text: "Algumas estão voltadas para maximizar a clareza de responsabilidade, enquanto outras buscam maximizar a inclusão de interesses a serem representados.",
            sourceKey: "ufal-ciencia-politica-3",
            locator: "p. 59",
          },
          {
            type: "comparison",
            title: "Clareza de responsabilidade ou inclusão",
            intro:
              "Silva Júnior (2014) chama as primeiras regras de majoritárias e as segundas de proporcionalistas; Coelho e Salles (2015) apontam vantagens e problemas de cada uma.",
            orderNote: "A ordem segue a apresentação de Silva Júnior (2014); não indica preferência.",
            items: [
              {
                label: "Visão majoritária",
                heading: "Clareza para cobrar",
                text: "Ideia central: a eleição é o momento em que o eleitor avalia o desempenho de quem governa, e para isso precisa ter clareza sobre os atos do representante. Meio: concentração de poder e regra do ganhador leva tudo, com distritos que elegem um só representante. Vantagem apontada por Coelho e Salles (2015): a governabilidade, porque amplia a representação da maioria. Problema apontado pelos mesmos autores: a exclusão das minorias.",
                sources: ["ufal-ciencia-politica-3", "pnap-ciencia-politica"],
              },
              {
                label: "Visão proporcionalista",
                heading: "Mais interesses representados",
                text: "Ideia central: maximizar o número de interesses representados; o governo deve responder ao maior número possível de pessoas, e não só a uma maioria. Meio: autoridade dispersa e regras que minimizam os votos perdidos, isto é, a diferença entre a distribuição dos votos e a das cadeiras. Virtude apontada por Coelho e Salles (2015): a representação parlamentar das minorias. Contraponto registrado pelos mesmos autores: nesse sistema, o governo escolhido nas urnas raramente dispõe de maioria no parlamento.",
                sources: ["ufal-ciencia-politica-3", "pnap-ciencia-politica"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "Para Silva Júnior (2014), as duas visões têm ambições opostas, mas compartilham uma exigência: deixar claro como a vontade do eleitorado, expressa pelo voto, se converte no resultado eleitoral.",
            sources: ["ufal-ciencia-politica-3"],
          },
          { type: "heading", text: "Voto distrital e sistema misto" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) chamam de distrital o sistema majoritário aplicado à eleição de parlamentos, que consideram o mais antigo e o mais usado no mundo. Nele, um estado com 70 cadeiras seria dividido em 70 circunscrições com número equivalente de eleitores, e cada partido apresentaria um só candidato em cada uma. A eleição pode ter turno único, em que vence o mais votado, ou dois turnos, em que, se ninguém obtiver a maioria, os dois mais votados voltam a disputar. Há ainda o sistema misto, adotado pela Alemanha segundo os autores, em que metade das cadeiras segue a regra majoritária e metade, a proporcional.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "example",
            title: "Situação hipotética: oito cadeiras, duas regras",
            text: "No estado fictício de Campo Sereno, oito cadeiras estão em disputa, e o Partido A recebe 50% dos votos válidos; o B, 30%; o C, 20%. Pela conta proporcional, o quociente eleitoral corresponde a 12,5% dos votos: A obtém 4 vagas (4,0), B obtém 2 (2,4) e C obtém 1 (1,6), e a oitava vaga vai para a etapa das sobras. Pelo voto distrital de turno único, o estado seria dividido em oito distritos; se A vencesse em seis e B em dois, C ficaria sem cadeira, embora tenha 20% dos votos. Coelho e Salles (2015) fazem uma comparação semelhante para mostrar a sobrerrepresentação da maioria e a exclusão de minorias no sistema majoritário. O exemplo mostra como a mesma votação pode render bancadas diferentes; não indica qual regra é melhor.",
            sources: ["lei-4737-1965-arts-106-108", "pnap-ciencia-politica"],
          },
          { type: "heading", text: "As leis de Duverger" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) distinguem dois sistemas de partidos nas democracias: o bipartidário, predominante nos países anglo-saxões, e o pluripartidário, em que três ou mais partidos disputam o poder. Segundo os autores, o cientista político francês Maurice Duverger estabeleceu, nos anos 1950, relações de causa e efeito entre sistemas eleitorais e sistemas de partidos, conhecidas como leis sociológicas de Duverger.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "1º) a representação proporcional tende a um sistema de partidos múltiplos, rígidos, independentes e estáveis (salvo o caso de movimentos passionais); 2º) o escrutínio majoritário de dois turnos tende a um sistema de partidos múltiplos, flexíveis, dependentes e relativamente estáveis (em todos os casos); 3) o escrutínio majoritário de turno único tende a um sistema dualista, com alternância de grandes partidos independentes.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 132",
          },
          {
            type: "paragraph",
            text: "Os autores explicam que as fórmulas foram chamadas de leis sociológicas, e não de regras jurídicas, porque não existe uma arquitetura política mais desejável para todas as sociedades: cada uma desenvolve as instituições mais adequadas à sua dinâmica. Como exemplos, citam os países anglo-saxões, organizados em torno de dois grandes partidos sob o turno único; a França contemporânea, cujos vários partidos se agrupam em dois blocos no segundo turno das eleições legislativas; e o Brasil, caso típico da representação proporcional.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "O caso brasileiro" },
          {
            type: "paragraph",
            text: "Para Coelho e Salles (2015), o presidente brasileiro é eleito por maioria absoluta, mas seu partido e suas coalizões não conquistam a maioria das cadeiras nas duas Casas, o que obriga o governo a negociar com os partidos depois da eleição; o cientista político Sérgio Abranches chamou esse arranjo de presidencialismo de coalizão. Com dados de dezembro de 2013, quando havia 21 legendas na Câmara, os autores argumentam que os partidos brasileiros são consolidados e estáveis, que a quantidade de partidos reflete a pluralidade do país e que a dispersão partidária “é mais aparente do que real”. Eles reconhecem que essa leitura pode parecer estranha e otimista diante do que se diz na televisão e nos jornais.",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Duverger, Abranches, Powell e os demais autores citados aparecem pelos resumos de Coelho e Salles (2015) e de Silva Júnior (2014); suas obras não estão no acervo. Os dados sobre partidos na Câmara são de dezembro de 2013, e o acervo não traz contagens atuais. As fontes registram propostas de reforma do sistema eleitoral, mas não medem seus efeitos no Brasil.",
          },
        ],
        relatedConcepts: [
          {
            term: "Presidencialismo de coalizão",
            explanation:
              "Nome dado por Sérgio Abranches, segundo Coelho e Salles (2015), à articulação pós-eleitoral entre Executivo e Legislativo em que a governabilidade se apoia numa ampla coalizão de partidos.",
          },
          {
            term: "Voto distrital",
            explanation: "Segundo Coelho e Salles (2015), sistema majoritário aplicado à eleição de parlamentos, com o território dividido em circunscrições que elegem um representante cada.",
          },
          {
            term: "Sistema misto",
            explanation: "Segundo os mesmos autores, forma adotada pela Alemanha, em que metade das cadeiras é preenchida pela regra majoritária e metade pela proporcional.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Silva Júnior (2014), o que a visão majoritária das regras eleitorais busca maximizar?",
            options: [
              { id: "a", text: "A inclusão do maior número possível de interesses no parlamento." },
              { id: "b", text: "A clareza de responsabilidade, para que o eleitor possa cobrar quem governa." },
              { id: "c", text: "O número de partidos representados." },
            ],
            correctOptionId: "b",
            explanation:
              "O autor associa as regras majoritárias à clareza de responsabilidade: o eleitor precisa saber quem fez o quê para avaliar o desempenho de quem governa. Maximizar a inclusão de interesses é o objetivo da visão proporcionalista. Mais partidos tendem a acompanhar a representação proporcional, segundo a primeira lei de Duverger apresentada por Coelho e Salles (2015), e não a visão majoritária.",
          },
          {
            id: "q2",
            prompt: "Segundo as leis de Duverger apresentadas por Coelho e Salles (2015), a que tende o escrutínio majoritário de turno único?",
            options: [
              { id: "a", text: "A um sistema dualista, com alternância de grandes partidos independentes." },
              { id: "b", text: "A um sistema de partidos múltiplos, rígidos, independentes e estáveis." },
              { id: "c", text: "A um sistema de partidos múltiplos, flexíveis e dependentes." },
            ],
            correctOptionId: "a",
            explanation:
              "A terceira fórmula de Duverger associa o turno único a um sistema dualista, como nos países anglo-saxões, segundo os autores. Partidos múltiplos, rígidos, independentes e estáveis são a tendência que Duverger associa à representação proporcional, caso típico do Brasil. Partidos múltiplos, flexíveis e dependentes são a tendência do escrutínio majoritário de dois turnos, como na França contemporânea.",
          },
          {
            id: "q3",
            prompt: "Como Coelho e Salles (2015) descrevem o presidencialismo de coalizão no Brasil?",
            options: [
              { id: "a", text: "Um sistema em que o presidente é escolhido pelo parlamento." },
              { id: "b", text: "Um sistema em que o partido do presidente sempre tem maioria nas duas Casas." },
              { id: "c", text: "Um arranjo em que o presidente, eleito por maioria absoluta, negocia depois da eleição com vários partidos para formar maioria no Legislativo." },
            ],
            correctOptionId: "c",
            explanation:
              "Segundo os autores, o presidente é eleito por maioria absoluta, mas seu partido e suas coalizões não conquistam a maioria das cadeiras, o que obriga o governo a negociar com os partidos depois da eleição; Abranches chamou esse arranjo de presidencialismo de coalizão. A alternativa a não descreve o caso brasileiro, em que o presidente é eleito pelos votos dos eleitores. A alternativa b inverte o ponto dos autores: o partido do presidente não alcança sozinho essa maioria.",
          },
        ],
      },
      sources: [
        {
          key: "ufal-ciencia-politica-3",
          supports:
            "Sustenta as visões majoritária e proporcionalista das regras eleitorais, com a clareza de responsabilidade, a concentração de poder, a regra do ganhador leva tudo, a inclusão de interesses, a dispersão da autoridade e os votos perdidos (p. 59–60), e a exigência comum de clareza na conversão de votos em resultado (p. 60).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta o voto distrital e os turnos (p. 127–128), a governabilidade como vantagem do sistema majoritário e a falta de maioria dos governos no sistema proporcional (p. 129), a exclusão e a representação das minorias e o presidencialismo de coalizão (p. 129–130), o sistema misto alemão (p. 131), os sistemas bipartidário e pluripartidário e as leis de Duverger (p. 132–134) e a leitura dos autores sobre o sistema partidário brasileiro, com dados de 2013 (p. 134–137).",
        },
        { key: "lei-4737-1965-arts-106-108", supports: "Sustenta a conta do quociente eleitoral e do quociente partidário aplicada no exemplo hipotético (arts. 106 e 107)." },
      ],
    },
  ],
};
