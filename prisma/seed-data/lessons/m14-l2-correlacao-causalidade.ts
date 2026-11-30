import { DEEPENED_ON } from "../publishers";
import type { SeedLesson } from "./types";

export const licaoCorrelacaoCausalidade: SeedLesson = {
  slug: "correlacao-e-causalidade",
  number: 4,
  title: "Correlação e causalidade",
  objective:
    "Explicar por que uma correlação, a melhora de um indicador ou a percepção de quem participa de uma política não bastam para afirmar que ela causou um resultado.",
  minutes: 6,
  currentKeys: [],
  reviewedOn: DEEPENED_ON,
  content: {
    intro:
      "Quando um número melhora depois de uma decisão pública, ou quando quem participa de uma política diz que ela funcionou, pode parecer que a causa está provada. Esta lição usa o guia oficial de avaliação de políticas públicas da Casa Civil, de 2018, para mostrar por que essa conclusão exige mais: a diferença entre correlação e causalidade. O caso real é a pesquisa do Ministério da Educação (MEC) sobre a lei que restringe celulares nas escolas.",
    blocks: [
      { type: "heading", text: "Correlação não é causalidade" },
      {
        type: "definition",
        term: "Correlação",
        text: "Segundo o guia da Casa Civil, a correlação mede o grau de interdependência entre duas variáveis. Nesta lição, variável é uma característica que pode ser medida e mudar de valor, como o número de bibliotecas de uma cidade ou as notas de seus alunos. Para o guia, constatar que uma variável tende a subir quando a outra sobe é bastante diferente de verificar que uma causa a outra.",
        sources: ["casacivil-guia-avaliacao-ex-post"],
      },
      {
        type: "quote",
        text: "A simples existência de uma relação estatística entre duas variáveis verificada através de correlação não implica uma relação causal entre as variáveis analisadas.",
        sourceKey: "casacivil-guia-avaliacao-ex-post",
        locator: "Boxe 2, p. 263",
      },
      {
        type: "paragraph",
        text: "O guia adota um conceito exigente de causa: “Para A causar B, é necessário que todos os outros efeitos causadores de B estejam devidamente controlados”, de modo que só A reste como causador. Nas ciências naturais, isso se obtém em laboratório; nas políticas públicas, segundo o guia, a situação é mais complexa.",
        sources: ["casacivil-guia-avaliacao-ex-post"],
      },
      { type: "heading", text: "Outros fatores" },
      {
        type: "paragraph",
        text: "Para o guia, o principal problema é que outros fatores além da política podem estar provocando as diferenças observadas. Os resultados podem ser afetados por um episódio econômico, social ou da natureza, por uma tendência que já vinha de antes ou por outra intervenção em andamento. O guia dá um exemplo: se, durante um programa de qualificação de trabalhadores, houver uma crise com alto desemprego, um resultado ruim pode ser efeito da crise, e não do programa; se os mesmos trabalhadores passarem por outro programa, um resultado bom pode vir dele. Além disso, nem sempre os indicadores evoluem só pela atuação do setor público: dinâmicas demográficas e de mercado também pesam.",
        sources: ["casacivil-guia-avaliacao-ex-post"],
      },
      {
        type: "paragraph",
        text: "Por isso, estatísticas descritivas (nesta lição, números que resumem uma situação, como médias e percentuais) ajudam a compreender o contexto, mas, segundo o guia, não podem ser usadas para atribuir causalidade.",
        sources: ["casacivil-guia-avaliacao-ex-post"],
      },
      { type: "heading", text: "Percepção não é medida de efeito" },
      {
        type: "paragraph",
        text: "O guia distingue dois tipos de avaliação. A avaliação de resultados observa indicadores e levanta a percepção dos usuários sobre a política; a avaliação de impacto usa métodos estatísticos mais sofisticados para estimar efeitos causais. A percepção e a satisfação dos atendidos podem trazer informações relevantes para aprimorar a política, mas, nas palavras do guia, “é importante ter clareza de que o produto dessa avaliação não é causal”. Em outra passagem, o texto resume: a avaliação de resultados lida com dados observáveis, hipóteses e correlações, e só a avaliação de impacto estabelece relação causal.",
        sources: ["casacivil-guia-avaliacao-ex-post"],
      },
      {
        type: "example",
        title: "Caso real: a pesquisa sobre a lei dos celulares",
        text: "Um ano depois da Lei nº 15.100/2025, o MEC divulgou uma pesquisa nacional com 8.189 escolas. Nessa primeira etapa, foram divulgados os resultados referentes à percepção dos gestores escolares; os dados de professores ficariam para depois. Segundo a notícia, 97% dos entrevistados concordam que a medida contribuiu para ampliar a participação dos estudantes nas atividades pedagógicas, e 95% avaliam que ela favoreceu a socialização presencial e a concentração. A pesquisa também registra mudanças nas regras: antes da lei, 13% das escolas permitiam o celular em qualquer espaço e horário; depois, nenhuma. Com o guia, a leitura fica mais precisa: os números informam o que os gestores percebem e o que mudou nas regras das escolas; não medem aprendizagem nem estimam o que teria acontecido sem a lei. O caso não indica se a lei funcionou ou não; mostra o que esse tipo de pesquisa permite afirmar.",
        sources: ["mec-pesquisa-2026", "casacivil-guia-avaliacao-ex-post"],
      },
      { type: "heading", text: "O que seria preciso para falar em causa" },
      {
        type: "paragraph",
        text: "Para atribuir à lei uma melhora na aprendizagem, seria preciso, na lógica do guia, uma avaliação de impacto: comparar o que aconteceu com o que teria acontecido sem a política, isolando os outros fatores. A próxima lição, Como se estima o efeito de uma política, mostra como os avaliadores fazem essa comparação.",
        sources: ["casacivil-guia-avaliacao-ex-post"],
      },
      {
        type: "limit",
        title: "Limites desta lição",
        text: "O guia da Casa Civil foi escrito para a avaliação de políticas federais; a lição usa seus conceitos, não seus cálculos, e não ensina a calcular correlações. O relatório completo da pesquisa do MEC não está no acervo, que traz a notícia oficial com os principais números. A lição não avalia a lei dos celulares.",
      },
    ],
    relatedConcepts: [
      { term: "Variável", explanation: "Nesta lição, característica que pode ser medida e mudar de valor, como a taxa de aprovação das escolas de uma cidade." },
      {
        term: "Estatísticas descritivas",
        explanation: "Nesta lição, números que resumem uma situação; segundo o guia da Casa Civil, ajudam a compreender o contexto, mas não atribuem causalidade.",
      },
      {
        term: "Avaliação de resultados",
        explanation:
          "Segundo o guia da Casa Civil, avaliação que observa indicadores e a percepção dos usuários; lida com dados observáveis, hipóteses e correlações, sem estabelecer causalidade.",
      },
      {
        term: "Pesquisa de percepção",
        explanation:
          "Pesquisa que registra o que os participantes percebem ou avaliam, como a do MEC com gestores escolares; segundo o guia da Casa Civil, esse tipo de levantamento não estabelece, sozinho, efeitos causais.",
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: "q1",
        prompt:
          "Um levantamento mostra que, nas cidades com mais bibliotecas, as notas dos alunos são mais altas. Segundo o guia da Casa Civil, o que essa relação estatística permite concluir sozinha?",
        options: [
          { id: "a", text: "Que as bibliotecas aumentam as notas." },
          { id: "b", text: "Que há uma correlação, o que não implica, por si só, uma relação causal." },
          { id: "c", text: "Que as bibliotecas não influenciam as notas." },
        ],
        correctOptionId: "b",
        explanation:
          "Segundo o guia, uma relação estatística verificada por correlação não implica relação causal: outros fatores, além das bibliotecas, podem estar provocando a diferença nas notas. A correlação também não prova o contrário. Para saber se há efeito, seria preciso isolá-lo dos outros fatores.",
      },
      {
        id: "q2",
        prompt: "Na pesquisa do MEC, 97% dos gestores concordam que a restrição ampliou a participação dos estudantes. O que esse número mostra?",
        options: [
          { id: "a", text: "A percepção dos gestores, que não estima, sozinha, o efeito causal da lei." },
          { id: "b", text: "Que a lei aumentou a aprendizagem em 97%." },
          { id: "c", text: "Que 97% dos estudantes passaram a participar mais." },
        ],
        correctOptionId: "a",
        explanation:
          "O número resume o que os gestores entrevistados percebem. Segundo o guia, levantamentos de percepção ajudam a aprimorar uma política, mas não estabelecem relação causal. A pesquisa não mediu aprendizagem, e o percentual se refere aos gestores, não aos estudantes.",
      },
      {
        id: "q3",
        prompt: "Segundo o guia, qual é o principal problema de usar estatísticas descritivas para atribuir causalidade?",
        options: [
          { id: "a", text: "Elas são sempre calculadas com erro." },
          { id: "b", text: "Só especialistas podem usá-las." },
          { id: "c", text: "Outros fatores além da política podem estar provocando as diferenças observadas." },
        ],
        correctOptionId: "c",
        explanation:
          "O guia afirma que estatísticas descritivas ajudam a compreender o contexto, mas que outros fatores podem estar ocasionando as diferenças, como crises, tendências anteriores e outras políticas. O problema não é erro de cálculo nem quem usa os números: é a falta de isolamento dos outros fatores.",
      },
      {
        id: "q4",
        prompt:
          "Durante um programa de qualificação, estoura uma crise com alto desemprego, e a empregabilidade dos participantes cai. Segundo o exemplo do guia, o que se pode concluir?",
        options: [
          { id: "a", text: "Que o programa piorou a empregabilidade." },
          { id: "b", text: "Que o resultado pode ser efeito da crise, e não do programa, e é preciso isolar esse fator." },
          { id: "c", text: "Que programas de qualificação nunca funcionam." },
        ],
        correctOptionId: "b",
        explanation:
          "No exemplo do guia, um resultado negativo durante uma crise pode ser devido à crise, e não ao programa; por isso a avaliação precisa levar em conta outros fatores. Concluir que o programa piorou a empregabilidade ignora a crise. E um caso não permite generalizar para todos os programas.",
      },
    ],
  },
  sources: [
    {
      key: "casacivil-guia-avaliacao-ex-post",
      supports:
        "Sustenta a distinção entre avaliação de resultados, com indicadores e percepção dos usuários, e avaliação de impacto, com métodos estatísticos para efeitos causais (p. 242); que o produto da avaliação de resultados não é causal (p. 243); a utilidade da percepção e da satisfação dos atendidos e a ressalva de que os indicadores não evoluem só pela ação pública (p. 250); que só a avaliação de impacto estabelece relação causal (p. 251); a definição de correlação, a citação de que correlação não implica relação causal e o conceito de causalidade (p. 263); os outros fatores, o limite das estatísticas descritivas e o exemplo do programa de qualificação durante uma crise (p. 264–265).",
    },
    {
      key: "mec-pesquisa-2026",
      supports:
        "Sustenta a pesquisa nacional sobre o primeiro ano da Lei nº 15.100/2025, com 8.189 escolas e divulgação inicial da percepção dos gestores, com dados de professores para depois; os 97% que concordam que a medida ampliou a participação e os 95% que avaliam que favoreceu socialização e concentração; a queda de 13% para zero das escolas que permitiam o celular em qualquer espaço; e, pela nota de escopo, que a pesquisa não mede aprendizagem nem demonstra, sozinha, relação de causa e efeito.",
    },
  ],
};
