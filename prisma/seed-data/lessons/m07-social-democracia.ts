import { DEEPENED_ON } from "../publishers";
import type { SeedModule } from "./types";

export const moduloSocialDemocracia: SeedModule = {
  slug: "social-democracia",
  number: 7,
  title: "Social-democracia",
  summary:
    "A social-democracia segundo as fontes do acervo: a escolha dos partidos operários pela via eleitoral e pelas reformas, o Estado de bem-estar social, o compromisso e a crise dos anos 1970 com os debates posteriores, como a chamada Terceira Via, e a trajetória do Estado de bem-estar e dos direitos sociais no Brasil.",
  area: "IDEIAS",
  stage: "PERSPECTIVES",
  status: "PUBLISHED",
  lessons: [
    {
      slug: "reformas-direitos-sociais-e-mercado",
      number: 1,
      title: "Social-democracia: da revolução às reformas pela via eleitoral",
      objective:
        "Explicar, segundo Coelho (2014), como a democratização do fim do século XIX levou parte do movimento operário a trocar a revolução pela disputa eleitoral e por reformas.",
      minutes: 6,
      currentKeys: ["social-democracia"],
      reviewedOn: DEEPENED_ON,
      previous: { module: "social-democracia-socialismos-e-comunismo", lesson: "social-democracia" },
      content: {
        intro:
          "Esta lição trata da origem da social-democracia descrita no livro didático de Ricardo Corrêa Coelho (2014): a ampliação do voto, a escolha dos partidos operários entre participar ou não das eleições e a cisão que separou sociais-democratas e comunistas. Coelho apoia essa parte no livro Capitalismo e social-democracia, de Adam Przeworski. As lições seguintes tratam do Estado de bem-estar social, da crise dos anos 1970 e do caso brasileiro. A lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Do voto censitário ao sufrágio universal masculino" },
          {
            type: "paragraph",
            text: "Segundo Coelho (2014), em meados do século XIX os Estados liberais europeus eram dirigidos por governos escolhidos pelo voto censitário: tanto nas monarquias constitucionais, como as dos Países Baixos e do Reino Unido, quanto nas repúblicas, como a Suíça e a França depois de 1870, “o direito de voto era sempre restrito às classes proprietárias e educadas” (p. 51). O quadro mudou no fim do século: “No plano político, a mudança mais importante foi a democratização das sociedades liberais, com a adoção do sufrágio universal masculino.” (p. 50). Para o autor, contra a expectativa geral, o século XX mostraria que democracia e capitalismo podiam conviver na mesma sociedade (p. 50).",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "definition",
            term: "Voto censitário",
            text: "Segundo Coelho (2014, p. 51), regra em que o direito de voto ficava restrito às classes proprietárias e educadas, como nos Estados liberais europeus de meados do século XIX. Nesta lição, sufrágio universal masculino designa, por contraste, a extensão do voto aos homens sem essa restrição; o livro usa a expressão sem defini-la.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Participar ou não das eleições" },
          {
            type: "paragraph",
            text: "Com a democracia, explica Coelho, “iria se abrir aos operários industriais a oportunidade de participar do processo político, elegendo seus representantes, influenciando a ação do Estado de dentro do parlamento e, eventualmente, chegando ao poder pela via eleitoral” (p. 52). Citando Przeworski, o autor afirma que a escolha crucial para as organizações de trabalhadores foi entre participar ou não do jogo eleitoral e parlamentar, decisão que provocou “a primeira grande cisão no seio do movimento operário e socialista internacional” (p. 52–53).",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "Uma parte iria aceitar as novas regras do jogo e participar das eleições, trocando a revolução por concessões de benefícios sociais aos trabalhadores, essa mesma parte também aceitaria a luta pela cooperação entre classes e admitiria a propriedade privada e a economia de mercado.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 53",
          },
          {
            type: "comparison",
            title: "Duas respostas à mesma escolha",
            intro: "Os quadros seguem a descrição de Coelho (2014, p. 53).",
            orderNote: "A ordem segue a exposição do livro; não indica preferência.",
            items: [
              {
                label: "Sociais-democratas e socialistas",
                heading: "Aceitar as regras do jogo",
                text: "Diante das eleições: participar, trocando a revolução por benefícios sociais aos trabalhadores. Diante da propriedade e do mercado: admitir a propriedade privada e a economia de mercado e aceitar a cooperação entre classes. Organização: herdaram ou fundaram os partidos sociais-democratas e socialistas do Ocidente e dominaram a II Internacional, fundada em 1889.",
                sources: ["pnap-estado-governo-mercado"],
              },
              {
                label: "Comunistas",
                heading: "Manter a revolução",
                text: "Diante das eleições: rejeitar a adesão à democracia burguesa. Diante da propriedade e do mercado: manter o ideário da revolução socialista e da tomada do Estado sem concessões à burguesia. Organização: formaram partidos comunistas e promoveram a III Internacional, em 1919; como Lênin, chamavam os sociais-democratas de sociais-traidores.",
                sources: ["pnap-estado-governo-mercado"],
              },
            ],
          },
          { type: "heading", text: "Uma maioria que não veio" },
          {
            type: "paragraph",
            text: "A escolha eleitoral trazia um problema de números. A partir do capitalismo de seu tempo, Marx imaginara que o proletariado tenderia a se tornar a maioria da sociedade (p. 52); segundo Coelho, essa expectativa “acabou sendo frustrada” (p. 54). O livro reproduz dados de Przeworski: “de 1890 a 1980, o proletariado continuou a perfazer uma minoria do eleitorado”; na Bélgica, os operários chegaram a 50,1% dos votantes em 1912 e caíram a 19,1% em 1971; na Dinamarca, nunca passaram de 29% (p. 54). Daí a conclusão do autor: mesmo que todos os operários votassem unidos, sem alianças com outras classes, a chegada ao poder pela via eleitoral “iria se mostrar numericamente impossível” (p. 54). Ao mesmo tempo, cresciam grupos que não eram nem burguesia nem operariado, e “as cartas do jogo político concebido estritamente em termos de luta de classes iriam embaralhar-se” (p. 55).",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "O nome no Brasil e no acervo" },
          {
            type: "paragraph",
            text: "O nome da corrente também aparece no Brasil, mas as fontes não o ligam a essa história. Na tabela de Coelho e Salles (2015) com os partidos representados na Câmara dos Deputados em dezembro de 2013, consta o Partido da Social-Democracia Brasileira (PSDB), com 45 deputados (p. 135). O livro informa nome e tamanho da bancada; não descreve o programa do partido nem o relaciona à trajetória europeia, e esta lição também não faz essa ligação. No acervo, o histórico da corrente é ainda tema de uma unidade do curso Doutrina Política: Social-Democracia, do Instituto Legislativo Brasileiro (ILB), do Senado; a ementa pública indica o tema sem detalhar o conteúdo.",
            sources: ["pnap-ciencia-politica", "ilb-doutrina-social-democracia"],
          },
          {
            type: "example",
            title: "Situação hipotética: a associação dos tecelões de Vale do Sabiá",
            text: "Na cidade fictícia de Vale do Sabiá, a associação dos trabalhadores de uma tecelagem discute se deve lançar candidatos à Câmara Municipal. Um grupo quer disputar a eleição para negociar creches e transporte; outro teme que, para vencer, a associação precise de votos de comerciantes e servidores públicos e perca sua identidade. Os conceitos da lição organizam o debate: a escolha entre participar ou não das eleições e o problema numérico de um grupo que é minoria do eleitorado. O exemplo não indica qual decisão é a certa nem quais resultados ela traria.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "A origem da social-democracia chega ao acervo pela leitura de Coelho (2014), apoiada em Przeworski, cujo livro não está no acervo. As fontes não descrevem programas de partidos sociais-democratas nem detalham o funcionamento da II Internacional. A ementa do ILB indica uma unidade sobre o histórico da corrente, mas o trecho público não traz seu conteúdo.",
          },
        ],
        relatedConcepts: [
          {
            term: "Sufrágio universal masculino",
            explanation: "Segundo Coelho (2014), a principal mudança política das sociedades liberais no fim do século XIX, que substituiu o voto restrito às classes proprietárias e educadas.",
          },
          {
            term: "II Internacional",
            explanation: "Segundo Coelho (2014), organização fundada em 1889 pelos marxistas, dominada pelos partidos que aceitaram participar das eleições.",
          },
          {
            term: "III Internacional",
            explanation: "Segundo Coelho (2014), organização promovida em 1919 pelos partidos comunistas, que rejeitaram a adesão à democracia burguesa; o módulo Comunismo trata dessa corrente.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho (2014), o que a parte do movimento operário que aceitou as eleições trocou?",
            options: [
              { id: "a", text: "A participação eleitoral pela greve geral." },
              { id: "b", text: "A propriedade privada pela economia planificada." },
              { id: "c", text: "A revolução por concessões de benefícios sociais aos trabalhadores." },
            ],
            correctOptionId: "c",
            explanation:
              "O livro afirma que essa parte aceitou as novas regras do jogo e trocou a revolução por concessões de benefícios sociais, admitindo a propriedade privada e a economia de mercado. A alternativa a inverte a escolha, e a b contraria a aceitação da propriedade privada descrita pelo autor.",
          },
          {
            id: "q2",
            prompt: "Que dado de Przeworski, citado por Coelho, ajuda a entender o problema eleitoral dos partidos operários?",
            options: [
              { id: "a", text: "O proletariado continuou a ser minoria do eleitorado entre 1890 e 1980." },
              { id: "b", text: "Os operários passaram de 90% do eleitorado em todos os países." },
              { id: "c", text: "Os operários perderam o direito de voto depois de 1900." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo os dados reproduzidos por Coelho, o proletariado continuou a ser minoria do eleitorado; só na Bélgica chegou a 50,1% em 1912, caindo depois. Por isso, sem alianças, a vitória eleitoral seria numericamente impossível. As alternativas b e c contradizem os números e a democratização descrita no livro.",
          },
          {
            id: "q3",
            prompt: "Segundo Coelho, como as duas respostas à escolha eleitoral se organizaram internacionalmente?",
            options: [
              { id: "a", text: "Ambas permaneceram unidas na I Internacional." },
              { id: "b", text: "Os que aceitaram as eleições dominaram a II Internacional, fundada em 1889; os que as rejeitaram promoveram a III Internacional, em 1919." },
              { id: "c", text: "Os que rejeitaram as eleições fundaram a II Internacional." },
            ],
            correctOptionId: "b",
            explanation:
              "O livro registra que os que aceitaram as regras eleitorais dominaram a II Internacional, fundada em 1889 após a cisão da I Internacional, e que os que se mantiveram fiéis à revolução promoveram a III Internacional, em 1919. A alternativa a ignora a cisão, e a c troca os grupos.",
          },
          {
            id: "q4",
            prompt: "O que a tabela de Coelho e Salles (2015) permite afirmar sobre o PSDB?",
            options: [
              { id: "a", text: "Que o partido segue o programa dos sociais-democratas europeus." },
              { id: "b", text: "Que o partido tinha 45 deputados em dezembro de 2013; o livro não descreve seu programa." },
              { id: "c", text: "Que o partido participou da II Internacional." },
            ],
            correctOptionId: "b",
            explanation:
              "A tabela informa o nome do partido e o tamanho da bancada em dezembro de 2013. O livro não descreve o programa nem liga o partido à trajetória europeia; por isso, as alternativas a e c afirmam o que a fonte não diz.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor apoiada em Przeworski: a democratização com o sufrágio universal masculino e a convivência entre democracia e capitalismo (p. 50); o voto restrito às classes proprietárias e educadas (p. 51); a expectativa de uma maioria proletária, a oportunidade de participação dos operários e a escolha entre participar ou não (p. 52); a cisão, as duas respostas, citadas literalmente, as II e III Internacionais e o termo usado por Lênin (p. 52–53); os dados eleitorais e a impossibilidade numérica (p. 54); o embaralhamento das cartas da luta de classes (p. 55); e o título do livro de Przeworski nas referências (p. 111).",
        },
        {
          key: "pnap-ciencia-politica",
          supports: "Sustenta que o Partido da Social-Democracia Brasileira (PSDB) tinha 45 deputados na Câmara em dezembro de 2013, segundo a tabela dos autores (p. 135).",
        },
        {
          key: "ilb-doutrina-social-democracia",
          supports:
            "Sustenta que o curso do ILB, do Senado, sobre a social-democracia tem uma unidade sobre o histórico da corrente e, pela nota de escopo, que a ementa pública apenas indica os temas.",
        },
      ],
    },
    {
      slug: "estado-de-bem-estar-social",
      number: 2,
      title: "O Estado de bem-estar social",
      objective:
        "Descrever, segundo Coelho (2014), o que é o Estado de bem-estar social, que mudança de mentalidade o tornou possível e como ele se expandiu no século XX.",
      minutes: 7,
      currentKeys: ["social-democracia"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição apresenta o Estado de bem-estar social como descrito por Coelho (2014): seus nomes, sua definição, a mudança de cultura que o precedeu e sua expansão na Europa e nos Estados Unidos. O livro mostra que esse modelo não foi obra exclusiva da social-democracia, embora governos sociais-democratas estejam entre os que o construíram. A lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Uma forma de Estado com muitos nomes" },
          {
            type: "paragraph",
            text: "Segundo Coelho (2014), a forma de Estado que começou a se desenhar no Ocidente depois da crise econômica de 1929, e ganhou contornos mais definidos após a Segunda Guerra Mundial, recebeu vários nomes: “o sociólogo alemão Claus Offe a chamou de Welfare state keynesiano; o seu colega francês Pierre Rosanvallon, de Estado providência; outros ainda a designaram como Estado assistencial, ou Estado de bem-estar social” (p. 86). Todas as denominações, diz o autor, referem-se à mesma relação entre Estado e mercado (p. 86). A relação desse modelo com as ideias de Keynes é tratada no módulo Liberalismos.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "definition",
            term: "Estado de bem-estar social",
            text: "Segundo Coelho (2014, p. 86), forma de Estado que sucede o Estado liberal e usa a força estatal, por meio de políticas públicas, para intervir nas leis de mercado e assegurar aos cidadãos um patamar mínimo de igualdade social e um padrão mínimo de bem-estar. Políticas públicas, no mesmo livro, são a forma pela qual o governo transforma necessidades e anseios sociais em ações que produzem resultados na sociedade (p. 19).",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "O Estado de bem-estar social sucede o Estado liberal, intervindo por meio de políticas públicas no mercado a fim de assegurar aos seus cidadãos um patamar mínimo de igualdade social e um padrão mínimo de bem-estar.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 86",
          },
          {
            type: "paragraph",
            text: "A intervenção não elimina o mercado. Na síntese do autor, surgiu uma combinação híbrida “na qual o Estado teria certamente papel preponderante sobre o mercado, mas sem pretender destruí-lo e garantindo com a sua intervenção as condições para a acumulação privada do capital” (p. 71). Em artigo publicado pelo Senado, Ricardo Quartim de Moraes (2014) organiza a trajetória em etapas — Estado Liberal, Estado Social e Estado Democrático de Direito —, expressão com que a Constituição de 1988 define a República (art. 1º); os trechos do acervo não detalham como o Estado Social do artigo se relaciona com o Estado de bem-estar do livro.",
            sources: ["pnap-estado-governo-mercado", "ril-204-estado-liberal-estado-democratico", "cf88-art1"],
          },
          { type: "heading", text: "Uma mudança de cultura" },
          {
            type: "paragraph",
            text: "Para Coelho, o caminho do Estado liberal ao de bem-estar não foi reto: “Mudanças como essas supõem profundas mudanças de cultura, que costumam ser bastante lentas, pois implicam na revisão de todo um sistema de crenças.” (p. 87). O Estado de bem-estar só se firmou, segundo ele, quando a cultura individualista, que via no Estado um mal necessário, cedeu lugar a uma cultura mais solidária (p. 87). O livro descreve também uma revisão no pensamento liberal: até o século XIX, os liberais atribuíam a pobreza à falta de desenvolvimento, que viria do mercado livre; como a pobreza persistiu, passou-se a entender que “seriam as insuficiências do mercado como instituição reguladora que levariam à reprodução da pobreza” (p. 87). A Primeira Guerra Mundial, na Europa, e a crise de 1929, nos Estados Unidos, abriram espaço para aceitar a intervenção estatal (p. 87–88).",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Resistências e expansão" },
          {
            type: "comparison",
            title: "Proteção social e resistências em três cenários",
            intro: "Coelho (2014) mostra que a proteção social foi disputada, inclusive por organizações de trabalhadores.",
            orderNote: "A ordem segue a exposição do livro; não indica preferência.",
            items: [
              {
                label: "Alemanha de Bismarck",
                heading: "Seguros para enfraquecer rivais",
                text: "Quem propôs: o governo, que criou seguros sociais para os trabalhadores. Reação: as organizações operárias os repudiaram. Leitura do autor: além de favorecer a produtividade, as medidas tinham o claro intuito de enfraquecer o partido social-democrata entre os operários e a burguesia liberal (p. 88).",
                sources: ["pnap-estado-governo-mercado"],
              },
              {
                label: "Estados Unidos de Roosevelt",
                heading: "Sindicatos contra o seguro",
                text: "Quem propôs: o presidente Roosevelt, com um programa de assistência aos desempregados, em 1932. Reação: segundo o livro, “as maiores resistências à sua iniciativa vieram justamente dos sindicatos dos trabalhadores – e não do dos empregadores, como poderíamos imaginar à primeira vista” (p. 88). Leitura do autor: pesariam o apego aos valores liberais e a memória da Lei dos Pobres inglesa (p. 88–89).",
                sources: ["pnap-estado-governo-mercado"],
              },
              {
                label: "Europa Ocidental do pós-guerra",
                heading: "Expansão sob governos diversos",
                text: "Quem governava: sociais-democratas nos países escandinavos e na Alemanha, trabalhistas na Inglaterra e partidos de direita na França e na Itália. O que fizeram: intervieram fortemente na economia, com regulação, estatizações e empresas públicas, e criaram sistemas de proteção social abrangentes (p. 89).",
                sources: ["pnap-estado-governo-mercado"],
              },
            ],
          },
          {
            type: "paragraph",
            text: "Apesar das resistências, o avanço do Estado prosseguiu do início dos anos 1930 ao fim dos anos 1970. A conclusão de Coelho é que, “independentemente dos regimes políticos ou da orientação ideológica dos partidos governantes nas democracias, o Estado iria expandir sua ação interventora e regulatória sobre o mercado” (p. 89). Na leitura do livro, portanto, o Estado de bem-estar não foi obra exclusiva da social-democracia, embora os sociais-democratas estivessem entre os governos que o construíram.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "example",
            title: "Situação hipotética: o seguro contra o desemprego em Vale Alto",
            text: "No país fictício de Vale Alto, depois de uma crise que deixa muitas pessoas sem emprego, o governo propõe um seguro-desemprego público. Parte dos sindicatos desconfia, com medo de perder a fidelidade dos associados; parte dos empresários teme os custos; um partido de oposição apoia a medida, mas quer escrever ele mesmo as regras. Os conceitos da lição ajudam a organizar a discussão: a mudança de cultura sobre o papel do Estado, a inversão da explicação da pobreza e a disputa política em torno dos seguros. O exemplo não indica qual posição é a certa nem quais efeitos o seguro teria.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "Coelho descreve o Estado de bem-estar em termos gerais. O acervo não traz dados de gasto social nem detalhes dos sistemas escandinavo, alemão ou inglês, e as obras de Offe e Rosanvallon, citadas no livro, não estão no acervo. Do artigo de Moraes (2014), o acervo traz apenas o sumário. A forma que esse Estado assumiu no Brasil é tema da última lição deste módulo.",
          },
        ],
        relatedConcepts: [
          {
            term: "Estado providência",
            explanation: "Nome dado por Pierre Rosanvallon, segundo Coelho (2014), à mesma forma de Estado chamada de Estado de bem-estar social.",
          },
          {
            term: "Políticas públicas",
            explanation: "Segundo Coelho (2014), meio pelo qual o governo transforma necessidades e anseios sociais em ações com resultados na sociedade; no Estado de bem-estar, são o instrumento da intervenção no mercado.",
          },
          {
            term: "Estado mínimo",
            explanation: "Segundo Coelho (2014), Estado que interviria apenas no estritamente necessário para garantir a liberdade e a igualdade dos cidadãos; o livro o associa ao Estado liberal, que o Estado de bem-estar sucedeu.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho (2014), como atua o Estado de bem-estar social?",
            options: [
              { id: "a", text: "Intervém apenas no estritamente necessário e deixa o resto à regulação do mercado." },
              { id: "b", text: "Intervém no mercado por meio de políticas públicas para assegurar patamares mínimos de igualdade e de bem-estar." },
              { id: "c", text: "Substitui o mercado e controla todo o processo produtivo." },
            ],
            correctOptionId: "b",
            explanation:
              "O livro define o Estado de bem-estar social como sucessor do Estado liberal, que intervém no mercado por meio de políticas públicas, sem pretender destruí-lo. A alternativa a descreve o Estado mínimo, que Coelho associa ao Estado liberal; a c corresponde ao Estado socialista, tema do módulo Socialismos.",
          },
          {
            id: "q2",
            prompt: "Que inversão no pensamento liberal Coelho descreve?",
            options: [
              { id: "a", text: "A pobreza deixou de ser vista como falta de mercado e passou a ser atribuída às insuficiências do mercado como instituição reguladora." },
              { id: "b", text: "O mercado passou a ser visto como causa única da riqueza e da igualdade." },
              { id: "c", text: "Os liberais passaram a defender o controle estatal de toda a produção." },
            ],
            correctOptionId: "a",
            explanation:
              "Segundo o autor, os liberais do século XIX atribuíam a pobreza à falta de desenvolvimento do mercado; como ela persistiu, passou-se a atribuí-la às insuficiências do mercado como regulador, cabendo ao Estado supri-las. As alternativas b e c não correspondem a essa revisão.",
          },
          {
            id: "q3",
            prompt: "Quem ofereceu, segundo Coelho, as maiores resistências ao programa de Roosevelt para os desempregados?",
            options: [
              { id: "a", text: "Os empregadores." },
              { id: "b", text: "Os partidos sociais-democratas europeus." },
              { id: "c", text: "Os sindicatos dos trabalhadores." },
            ],
            correctOptionId: "c",
            explanation:
              "O livro destaca que as maiores resistências vieram dos sindicatos, e não dos empregadores, como se poderia imaginar. A alternativa a é justamente a expectativa que o autor desmente, e a b não tem relação com o caso americano descrito.",
          },
          {
            id: "q4",
            prompt: "Segundo Coelho, quais governos europeus construíram sistemas de proteção social no pós-guerra?",
            options: [
              { id: "a", text: "Apenas os sociais-democratas." },
              { id: "b", text: "Governos de esquerda e de direita: sociais-democratas, trabalhistas e partidos de direita na França e na Itália." },
              { id: "c", text: "Nenhum, porque a proteção social só surgiu nos anos 1980." },
            ],
            correctOptionId: "b",
            explanation:
              "O autor afirma que todos os Estados da Europa Ocidental, governados por sociais-democratas, trabalhistas ou partidos de direita, intervieram na economia e criaram proteção social abrangente. A alternativa a exagera o papel da social-democracia, e a c contradiz a cronologia do livro.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: as políticas públicas como resposta do governo às necessidades sociais (p. 19); a combinação híbrida entre Estado e mercado (p. 71); o Estado mínimo (p. 75); os nomes e a definição do Estado de bem-estar, citada literalmente (p. 86); a mudança de cultura, a cultura mais solidária e a inversão da explicação da pobreza (p. 87); a Primeira Guerra, a crise de 1929, o programa de Roosevelt, a resistência sindical e os seguros de Bismarck (p. 87–88); e a expansão do Estado sob governos de orientações diversas, inclusive sociais-democratas (p. 88–89).",
        },
        {
          key: "ril-204-estado-liberal-estado-democratico",
          supports: "Sustenta, como interpretação do autor, a organização da trajetória Estado Liberal, Estado Social e Estado Democrático de Direito, conforme o sumário do artigo.",
        },
        {
          key: "cf88-art1",
          supports: "Sustenta que a Constituição de 1988 define a República como Estado Democrático de Direito (art. 1º, caput).",
        },
      ],
    },
    {
      slug: "compromisso-crise-e-terceira-via",
      number: 3,
      title: "Social-democracia: compromisso, crise e debates posteriores",
      objective:
        "Relacionar o compromisso social-democrata indicado pelas fontes à crise do Estado de bem-estar nos anos 1970 e aos debates posteriores, separando o que as fontes afirmam das lacunas do acervo.",
      minutes: 7,
      currentKeys: ["social-democracia"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição acompanha o que as fontes dizem sobre o fim do ciclo de expansão do Estado de bem-estar: o compromisso que a ementa do Instituto Legislativo Brasileiro (ILB) associa à social-democracia, a crise dos anos 1970, as críticas que se seguiram e debates posteriores, como a chamada Terceira Via. As fontes são Coelho (2014), Coelho e Salles (2015) e ementas do ILB. A lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "O compromisso, nas fontes" },
          {
            type: "paragraph",
            text: "A ementa do curso Doutrina Política: Social-Democracia, do ILB, dedica uma unidade às “Bases Materiais do Compromisso Social-Democrata”, sem defini-lo no trecho público. Nesta lição, a palavra compromisso é usada no sentido comum de acordo com concessões de parte a parte. Os livros didáticos não usam a expressão, mas descrevem arranjos próximos. Coelho (2014) registra que os partidos operários que aceitaram as eleições trocaram a revolução por benefícios sociais e admitiram a propriedade privada e a economia de mercado (p. 53), tema da primeira lição deste módulo.",
            sources: ["ilb-doutrina-social-democracia", "pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "O livro resume também como alguns marxistas alemães, entre eles Claus Offe, explicaram a convivência entre democracia e economia de mercado no pós-guerra: para Offe, “A lógica da democracia capitalista é de contaminação mútua”, pois o Estado passa a orientar a economia, e a competição entre partidos leva ao Estado uma lógica de mercado (p. 59). O livro não chama essa análise de compromisso, e a lição não a liga à ementa do ILB.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Três décadas de expansão e a estagflação" },
          {
            type: "paragraph",
            text: "Segundo Coelho (2014), a década de 1970 encerrou um período de expansão que durara trinta anos. Os choques do petróleo de 1973 e de 1979 multiplicaram o preço do combustível, causaram inflação e desemprego e acabaram com o ciclo expansivo (p. 96–97). Para o autor, “Enquanto o mundo crescia sem parar e o nível de bem-estar das pessoas, em geral, aumentava, ninguém ousaria seriamente contestar o modelo econômico e o papel do Estado.” (p. 97). Quando a bonança acabou, as vozes contrárias ao avanço do Estado ganharam espaço, e “o liberalismo, tal como uma fênix, renasceu das suas próprias cinzas” (p. 97).",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "definition",
            term: "Estagflação",
            text: "Segundo Coelho (2014, p. 97), estagnação econômica acompanhada de inflação; nome que os economistas deram ao período aberto nos anos 1970, depois de três décadas de expansão na Europa e meio século no Brasil.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) descrevem o mesmo momento: “Essa crise do capitalismo foi diagnosticada como uma crise do Estado de Bem-Estar, que se tornara hegemônico desde o fim da Segunda Guerra Mundial” (p. 171). Com a crise, difundiu-se a ideia de que os gastos excessivos desse modelo haviam gerado uma crise fiscal sem precedentes, e argumentava-se: “Era preciso conter os gastos, afirmava-se, mesmo com o sacrifício de direitos sociais adquiridos pelos cidadãos.” (p. 171).",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "As críticas e o lugar das políticas sociais" },
          {
            type: "paragraph",
            text: "Segundo Coelho, o renascimento das ideias liberais convencionou-se chamar de neoliberalismo (p. 98), tema do módulo Liberalismos. Para o tema deste módulo, dois pontos do livro interessam. O primeiro é o alvo das críticas:",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "quote",
            text: "Já as críticas dos neoliberais ao Estado de bem-estar social e suas propostas para tirar as sociedades capitalistas da crise em que se encontravam são dirigidas não à intervenção do Estado em geral, mas à sua intervenção específica em determinadas esferas das relações econômicas, como o mercado de trabalho, mercado de capitais e mercado de bens e serviços.",
            sourceKey: "pnap-estado-governo-mercado",
            locator: "p. 100–101",
          },
          {
            type: "paragraph",
            text: "O segundo é o lugar das políticas sociais. Na agenda descrita pelo autor, elas “manteriam seu lugar na agenda do Estado como direitos de cidadania e instrumentos de promoção da equidade” (p. 101): algumas focadas nos mais pobres, como a transferência de renda e o seguro-desemprego; outras universais, como educação e saúde pública (p. 101). Coelho registra que a agenda foi aplicada também sob governos socialistas, como o de Felipe González, na Espanha (p. 99), e avalia que, em todos os lugares, aumentaram as disparidades de renda entre ricos e pobres (p. 101), sem apresentar dados no trecho.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Terceira Via e o debate posterior" },
          {
            type: "paragraph",
            text: "O acervo registra a Terceira Via apenas como tema. O curso Doutrina Política: Novas Esquerdas, do ILB, tem unidades intituladas “Esquerda e Direita Hoje”, “Anthony Giddens e a Terceira Via” e “A Possibilidade da Ortodoxia”; a ementa pública não define a Terceira Via nem a liga à social-democracia, e os livros didáticos do acervo não tratam dela. A ementa sobre a social-democracia inclui ainda uma unidade sobre as “Razões da Crise da Social-Democracia”, sem dizer quais são.",
            sources: ["ilb-doutrina-novas-esquerdas", "ilb-doutrina-social-democracia"],
          },
          {
            type: "paragraph",
            text: "Os livros didáticos oferecem dois pontos de apoio para esse debate. Coelho e Salles (2015) observam que, embora as noções de esquerda e direita possam ter perdido a clareza de décadas atrás, a polarização política permanece (p. 138). Coelho (2014) vê na crise financeira de 2008 um possível sinal de volta do pêndulo em direção ao Estado, mas ressalva que “essa não passa de uma hipótese – ainda que bastante forte – sujeita à comprovação” e que a história não autoriza imaginar um retorno ao Estado de bem-estar social (p. 104).",
            sources: ["pnap-ciencia-politica", "pnap-estado-governo-mercado"],
          },
          {
            type: "example",
            title: "Situação hipotética: o orçamento de Campo Sereno em tempos de crise",
            text: "No país fictício de Campo Sereno, a economia está parada e os preços sobem. No Parlamento, um grupo propõe reduzir regras trabalhistas para estimular contratações; outro propõe preservar o seguro-desemprego e ampliar a saúde pública. Os conceitos da lição organizam o debate: a primeira proposta segue a crítica que Coelho (2014) atribui aos neoliberais, dirigida à intervenção no mercado de trabalho; a segunda se apoia na proteção social do Estado de bem-estar. O exemplo não indica qual proposta é melhor nem quais efeitos cada uma teria.",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "O acervo não define a social-democracia nem o compromisso social-democrata além do título de uma unidade da ementa do ILB, cujo trecho público também não diz quais seriam as razões da crise da corrente. A avaliação de que as reformas neoliberais aumentaram as disparidades de renda é do autor do livro didático, sem dados no trecho. O acervo não reúne críticas de outras correntes à social-democracia.",
          },
        ],
        relatedConcepts: [
          {
            term: "Estagflação",
            explanation: "Segundo Coelho (2014), estagnação econômica acompanhada de inflação, nome dado pelos economistas ao período aberto nos anos 1970.",
          },
          {
            term: "Crise fiscal",
            explanation: "Segundo Coelho e Salles (2015), diagnóstico difundido com a crise dos anos 1970 de que os gastos excessivos do Estado de bem-estar teriam gerado uma crise fiscal sem precedentes.",
          },
          {
            term: "Terceira Via",
            explanation: "Tema de uma unidade do curso do ILB sobre as novas esquerdas, associado ao nome de Anthony Giddens; o acervo não a define.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho (2014), o que encerrou o ciclo de expansão econômica nos anos 1970?",
            options: [
              { id: "a", text: "Os choques do petróleo de 1973 e 1979, que trouxeram inflação e desemprego." },
              { id: "b", text: "A criação do Estado de bem-estar social." },
              { id: "c", text: "O fim do sufrágio universal na Europa." },
            ],
            correctOptionId: "a",
            explanation:
              "O autor relaciona o fim do ciclo expansivo aos dois choques do petróleo da década, que multiplicaram o preço do combustível e causaram inflação e desemprego. A alternativa b inverte a cronologia, pois o Estado de bem-estar foi justamente o modelo da fase de expansão, e a c não aparece no livro.",
          },
          {
            id: "q2",
            prompt: "Segundo Coelho e Salles (2015), como a crise dos anos 1970 foi diagnosticada?",
            options: [
              { id: "a", text: "Como prova de que o Estado de bem-estar nunca existiu." },
              { id: "b", text: "Como uma crise do Estado de bem-estar, cujos gastos excessivos teriam gerado uma crise fiscal." },
              { id: "c", text: "Como resultado da falta de intervenção do Estado na economia." },
            ],
            correctOptionId: "b",
            explanation:
              "Os autores registram que a crise do capitalismo foi diagnosticada como crise do Estado de bem-estar, hegemônico desde o pós-guerra, e que se difundiu a ideia de que seus gastos haviam gerado uma crise fiscal. A alternativa a contradiz a própria descrição do modelo como hegemônico, e a c inverte o diagnóstico relatado.",
          },
          {
            id: "q3",
            prompt: "No livro de Coelho (2014), a que se dirigiam as críticas neoliberais ao Estado de bem-estar social?",
            options: [
              { id: "a", text: "À existência de qualquer intervenção do Estado." },
              { id: "b", text: "Às políticas de educação e saúde, que deveriam acabar." },
              { id: "c", text: "À intervenção do Estado em esferas específicas, como os mercados de trabalho, de capitais e de bens e serviços." },
            ],
            correctOptionId: "c",
            explanation:
              "O autor escreve que as críticas não se dirigiam à intervenção do Estado em geral, mas à intervenção em determinadas esferas. Ele acrescenta que, nessa agenda, as políticas sociais manteriam seu lugar como direitos de cidadania; por isso, as alternativas a e b contrariam o texto.",
          },
          {
            id: "q4",
            prompt: "O que o acervo diz sobre a Terceira Via?",
            options: [
              { id: "a", text: "Que é o nome de uma unidade de um curso do ILB, associada a Anthony Giddens, sem definição no trecho público." },
              { id: "b", text: "Que é a doutrina oficial de todos os partidos sociais-democratas." },
              { id: "c", text: "Que os livros didáticos a descrevem em capítulo próprio." },
            ],
            correctOptionId: "a",
            explanation:
              "A Terceira Via aparece apenas no título de uma unidade do curso do ILB sobre as novas esquerdas, ao lado do nome de Anthony Giddens. Nenhuma fonte do acervo a apresenta como doutrina dos partidos sociais-democratas, como afirma a alternativa b, e os livros didáticos não tratam dela, o que contraria a c.",
          },
        ],
      },
      sources: [
        {
          key: "ilb-doutrina-social-democracia",
          supports:
            "Sustenta as unidades da ementa pública sobre as bases materiais do compromisso social-democrata e sobre as razões da crise da corrente, sem que o trecho público as defina ou detalhe.",
        },
        {
          key: "ilb-doutrina-novas-esquerdas",
          supports:
            "Sustenta as unidades do curso do ILB sobre as novas esquerdas, entre elas a que leva o nome de Anthony Giddens e da Terceira Via, sem definição no trecho público.",
        },
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: a troca da revolução por benefícios sociais (p. 53); a explicação de Offe sobre a contaminação mútua entre democracia e capitalismo (p. 59); o fim da expansão, os choques do petróleo, a estagflação e o renascimento do liberalismo (p. 96–97); o nome neoliberalismo (p. 98); a agenda neoliberal, inclusive sob Felipe González (p. 99); o alvo das críticas, citado literalmente, o lugar das políticas sociais e o aumento das disparidades de renda (p. 100–101); e a hipótese sobre a crise de 2008 e a impossibilidade de retorno ao Estado de bem-estar (p. 104).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a perda de clareza das noções de esquerda e direita (p. 138) e o diagnóstico da crise como crise do Estado de bem-estar, com a ideia de conter gastos, citados literalmente (p. 171).",
        },
      ],
    },
    {
      slug: "estado-de-bem-estar-no-brasil",
      number: 4,
      title: "Estado de bem-estar e direitos sociais no Brasil",
      objective:
        "Comparar, segundo Coelho (2014) e Coelho e Salles (2015), o Estado desenvolvimentista e a cidadania regulada com a universalização de direitos sociais na Constituição de 1988.",
      minutes: 7,
      currentKeys: ["social-democracia"],
      reviewedOn: DEEPENED_ON,
      content: {
        intro:
          "Esta lição trata da forma que o Estado de bem-estar assumiu no Brasil segundo os livros didáticos do acervo: o Estado desenvolvimentista criado a partir de 1930, a chamada cidadania regulada e a universalização de direitos depois da redemocratização, com os artigos da Constituição de 1988 sobre direitos sociais. As fontes não classificam essa trajetória como social-democrata, e a lição também não o faz. A lição descreve, sem avaliar.",
        blocks: [
          { type: "heading", text: "Um Estado de bem-estar desenvolvimentista" },
          {
            type: "paragraph",
            text: "Segundo Coelho (2014), a partir dos anos 1930 “Getúlio Vargas – por meio de uma ditadura – começou a aparelhar o Estado brasileiro para intervir na regulação da vida econômica e social dos brasileiros e promover o desenvolvimento nacional” (p. 89). A grande diferença em relação à Europa, para o autor, é que no Brasil o Estado, além de regular o mercado e promover o bem-estar por meio de políticas públicas, também promoveu a industrialização (p. 89). Nos países centrais, a industrialização ocorrera sob o Estado liberal, antes das políticas sociais; aqui, as duas vieram juntas (p. 89–90).",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "definition",
            term: "Estado desenvolvimentista",
            text: "Segundo Coelho (2014, p. 90), nome dado preferencialmente no Brasil à forma de Estado em que as fases de industrialização e de criação de políticas sociais foram concomitantes e coincidentes com o Estado de bem-estar social. O autor acrescenta que essa construção veio com uma ruptura política: a Revolução de 1930 pôs fim ao Estado oligárquico (p. 90).",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Das primeiras leis sociais à CLT" },
          {
            type: "paragraph",
            text: "O livro traça uma cronologia. As primeiras leis sociais, do fim do século XIX, eram casuais e isoladas; só a partir de 1923, com a Lei Eloy Chaves, que instituiu as Caixas de Aposentadoria e Pensão (CAPs), se notou uma preocupação do Estado com a questão social, antes tratada como caso de polícia (p. 90). Vieram depois a regulação da jornada e do trabalho de mulheres e menores (1932), o primeiro Instituto de Aposentadoria e Pensão (1933), o salário-mínimo (1940) e a Consolidação das Leis do Trabalho (CLT), em 1943 (p. 91–96). Sob os governos militares, surgiram o Banco Nacional da Habitação (1965), o INPS e o FGTS (1966), e a previdência chegou aos trabalhadores rurais em 1971 (p. 96).",
            sources: ["pnap-estado-governo-mercado"],
          },
          {
            type: "paragraph",
            text: "Quem impulsionou essas políticas? Coelho argumenta que elas não se explicam apenas pelos interesses da burguesia industrial, já que o empresariado paulista estava na oposição ao novo governo, nem pela pressão do movimento operário, em recesso desde os anos 1920 (p. 91–92). Na ausência de um grupo hegemônico, “surgiria um Estado dotado de especial autonomia em relação às classes sociais”, com papel importantíssimo da burocracia na elaboração das políticas (p. 93). É a interpretação do autor.",
            sources: ["pnap-estado-governo-mercado"],
          },
          { type: "heading", text: "Cidadania regulada" },
          {
            type: "paragraph",
            text: "Coelho e Salles (2015) chamam a atenção para quem tinha acesso a esses direitos. Um traço herdado do período varguista foi a chamada cidadania regulada: “eram cidadãos, de fato, os indivíduos incluídos no mercado formal de trabalho, portadores da carteira de trabalho e sindicalizados” (p. 151), o que lhes dava acesso a direitos como os serviços da previdência. Os autores completam: “Ficavam fora desse ‘guarda-chuva’ da cidadania os trabalhadores rurais – a ampla maioria – e os do mercado informal.” (p. 151).",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "definition",
            term: "Cidadania regulada",
            text: "Segundo Coelho e Salles (2015, p. 151), padrão de cidadania do período varguista em que os direitos dependiam da inserção no mercado formal de trabalho, da carteira de trabalho e da filiação sindical, com exclusão dos trabalhadores rurais e informais.",
            sources: ["pnap-ciencia-politica"],
          },
          { type: "heading", text: "Universalização e a Constituição de 1988" },
          {
            type: "paragraph",
            text: "Com a redemocratização, dizem os autores, a sociedade passou a reivindicar que esses direitos fossem acessados por todos, sem distinção (p. 163). A universalização começou pela saúde pública, antes restrita aos trabalhadores do mercado formal, e a luta pelo Sistema Único de Saúde (SUS) é apontada como “um claro exemplo desse esforço” (p. 163–164).",
            sources: ["pnap-ciencia-politica"],
          },
          {
            type: "quote",
            text: "A luta pela universalização dos direitos de cidadania significa a ruptura com a ‘cidadania regulada’ anteriormente mencionada, pois implica o acesso de todos os cidadãos, sem qualquer restrição, aos direitos de cidadania, como decorrência do mero nascimento em território nacional, no espírito do Estado de Bem-Estar Social.",
            sourceKey: "pnap-ciencia-politica",
            locator: "p. 163",
          },
          {
            type: "paragraph",
            text: "O texto vigente da Constituição de 1988 registra os direitos e objetivos a que essas políticas se referem. O art. 6º lista os direitos sociais, como educação, saúde, trabalho, moradia, previdência social e assistência aos desamparados, e seu parágrafo único prevê uma renda básica familiar a quem está em situação de vulnerabilidade social. O art. 193 diz que a ordem social tem como objetivo “o bem-estar e a justiça sociais”. O art. 194 organiza a seguridade social — saúde, previdência e assistência — com objetivos como a “universalidade da cobertura e do atendimento”, e o art. 196 afirma que “A saúde é direito de todos e dever do Estado”. Esses artigos não detalham, por si sós, como cada direito será financiado ou prestado; segundo Coelho e Salles (2015), coube aos governos implementar as políticas e à sociedade cobrar essa implementação (p. 160).",
            sources: ["cf88-art6", "cf88-art193", "cf88-art194", "cf88-art196", "pnap-ciencia-politica"],
          },
          {
            type: "example",
            title: "Situação hipotética: o posto de saúde de Porto Lindo",
            text: "Na cidade fictícia de Porto Lindo, duas pessoas procuram o mesmo posto de saúde: uma trabalha com carteira assinada numa fábrica; a outra colhe frutas como diarista, sem registro. Com o conceito de cidadania regulada, a pergunta seria se o atendimento depende do vínculo de trabalho; com a universalização descrita por Coelho e Salles e com o art. 196 da Constituição, passa a ser como garantir o acesso das duas. Os conceitos organizam a comparação; não dizem como o posto deve ser financiado ou gerido.",
            sources: ["pnap-ciencia-politica", "cf88-art196"],
          },
          {
            type: "limit",
            title: "Limites deste recorte",
            text: "As fontes não classificam o governo Vargas, os governos militares ou a Constituição de 1988 como sociais-democratas, e a lição também não o faz. Os livros didáticos são de 2014 e 2015; o acervo não traz dados sobre gasto social, cobertura do SUS ou da previdência, nem a lei que regulamenta a renda básica do art. 6º. A explicação sobre a autonomia do Estado é uma interpretação de Coelho (2014).",
          },
        ],
        relatedConcepts: [
          {
            term: "Estado desenvolvimentista",
            explanation: "Segundo Coelho (2014), forma brasileira do Estado de bem-estar, em que industrialização e políticas sociais avançaram juntas a partir de 1930.",
          },
          {
            term: "Cidadania regulada",
            explanation: "Segundo Coelho e Salles (2015), padrão do período varguista em que os direitos dependiam do emprego formal, da carteira de trabalho e da filiação sindical.",
          },
          {
            term: "Seguridade social",
            explanation: "Conjunto integrado de ações dos poderes públicos e da sociedade destinadas a assegurar os direitos relativos à saúde, à previdência e à assistência social, segundo o art. 194 da Constituição.",
          },
        ],
      },
      quiz: {
        questions: [
          {
            id: "q1",
            prompt: "Segundo Coelho (2014), o que distinguiu o Estado de bem-estar brasileiro dos europeus?",
            options: [
              { id: "a", text: "No Brasil, o Estado também promoveu a industrialização, que avançou junto com as políticas sociais." },
              { id: "b", text: "No Brasil, não houve políticas sociais antes de 1988." },
              { id: "c", text: "No Brasil, a industrialização terminou antes da criação de qualquer política social." },
            ],
            correctOptionId: "a",
            explanation:
              "O autor afirma que, no Brasil, o Estado regulou o mercado, promoveu o bem-estar e também a industrialização, de modo que as duas fases coincidiram; por isso fala em Estado desenvolvimentista. A alternativa b contradiz a cronologia do livro, que começa em 1923, e a c descreve o caminho dos países centrais, não o brasileiro.",
          },
          {
            id: "q2",
            prompt: "Na cidadania regulada descrita por Coelho e Salles (2015), quem ficava fora do acesso aos direitos?",
            options: [
              { id: "a", text: "Os trabalhadores com carteira assinada." },
              { id: "b", text: "Os trabalhadores rurais, que eram a ampla maioria, e os do mercado informal." },
              { id: "c", text: "Os trabalhadores sindicalizados." },
            ],
            correctOptionId: "b",
            explanation:
              "Os autores explicam que eram cidadãos, de fato, os incluídos no mercado formal, com carteira de trabalho e sindicalizados; ficavam de fora os trabalhadores rurais e os informais. As alternativas a e c descrevem justamente quem tinha acesso.",
          },
          {
            id: "q3",
            prompt: "Que objetivo da seguridade social aparece no art. 194 da Constituição?",
            options: [
              { id: "a", text: "A restrição dos benefícios aos trabalhadores urbanos." },
              { id: "b", text: "A gestão exclusiva da seguridade pelos sindicatos." },
              { id: "c", text: "A universalidade da cobertura e do atendimento." },
            ],
            correctOptionId: "c",
            explanation:
              "O parágrafo único do art. 194 lista, entre os objetivos, a universalidade da cobertura e do atendimento e a uniformidade dos benefícios às populações urbanas e rurais. A alternativa a contraria esse texto, e a b não aparece no trecho citado do artigo.",
          },
          {
            id: "q4",
            prompt: "No exemplo de Porto Lindo, o que muda quando se passa da cidadania regulada à universalização?",
            options: [
              { id: "a", text: "A pergunta deixa de ser se o atendimento depende do vínculo de trabalho e passa a ser como garantir o acesso das duas pessoas." },
              { id: "b", text: "O posto passa a atender apenas quem tem carteira assinada." },
              { id: "c", text: "A Constituição passa a definir o orçamento do posto." },
            ],
            correctOptionId: "a",
            explanation:
              "Com a cidadania regulada, o acesso dependeria do emprego formal; com a universalização e o art. 196, a saúde é direito de todos, e a questão passa a ser como garantir o acesso. A alternativa b descreve a lógica anterior, e a c atribui à Constituição um detalhe de financiamento que os artigos citados não definem.",
          },
        ],
      },
      sources: [
        {
          key: "pnap-estado-governo-mercado",
          supports:
            "Sustenta, como interpretação do autor: o aparelhamento do Estado por Vargas, citado literalmente, a diferença em relação à Europa e o papel de promotor da industrialização (p. 89); o Estado desenvolvimentista, a ruptura de 1930, as primeiras leis sociais e a Lei Eloy Chaves (p. 90); a regulação do trabalho, o salário-mínimo e o papel do empresariado e do movimento operário (p. 91–92); a autonomia do Estado e o papel da burocracia (p. 93); o primeiro IAP (p. 94); a CLT e as políticas dos governos militares (p. 96).",
        },
        {
          key: "pnap-ciencia-politica",
          supports:
            "Sustenta a cidadania regulada e os excluídos dela, citados literalmente (p. 151); a implementação de políticas públicas para concretizar os direitos sociais da Constituição e a cobrança da sociedade (p. 160); a universalização dos direitos de cidadania, citada literalmente, e o SUS como exemplo (p. 163–164).",
        },
        {
          key: "cf88-art6",
          supports:
            "Sustenta a lista de direitos sociais (art. 6º, caput) e a renda básica familiar para quem está em situação de vulnerabilidade social (art. 6º, parágrafo único); pela nota de escopo, o artigo não define como cada direito é financiado ou prestado.",
        },
        {
          key: "cf88-art193",
          supports: "Sustenta o objetivo da ordem social, citado literalmente (art. 193, caput).",
        },
        {
          key: "cf88-art194",
          supports:
            "Sustenta a definição da seguridade social e os objetivos de universalidade da cobertura e do atendimento e de uniformidade dos benefícios às populações urbanas e rurais (art. 194, caput e parágrafo único, I e II).",
        },
        {
          key: "cf88-art196",
          supports: "Sustenta que a saúde é direito de todos e dever do Estado (art. 196), citado literalmente.",
        },
      ],
    },
  ],
};
