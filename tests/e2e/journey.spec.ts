import { expect, test } from "@playwright/test";
import { MODULES } from "../../prisma/seed-data/lessons";
import { ANSWER_OPTIONS as OPTIONS, answerAllSituations, query, signUp, uniqueEmail, verifyEmail } from "./helpers";

test("cadastro, questionário completo, resultado, primeira lição com XP sem duplicação e histórico de resultados", async ({ page }) => {
  const email = uniqueEmail("jornada");
  await signUp(page, "Pessoa Jornada", email);
  await expect(page.getByText("Conta criada")).toBeVisible();
  await verifyEmail(page, email);
  await expect(page.getByRole("heading", { name: "E-mail confirmado" })).toBeVisible();

  // Separate, explicit consent for the questionnaire.
  await page.goto("/questionario");
  await page.getByRole("checkbox", { name: /Autorizo/ }).check();
  await page.getByRole("button", { name: "Autorizar e começar" }).click();
  await page.waitForURL(/\/questionario\/responder/);

  for (let i = 0; i < 50; i++) {
    await expect(page.getByText(`Pergunta ${i + 1} de 50`)).toBeVisible();
    await page.getByRole("radio", { name: OPTIONS[i % OPTIONS.length] }).check();
    await expect(page.getByText("Resposta salva")).toBeVisible();
    const isBlockEnd = (i + 1) % 10 === 0;
    await page.getByRole("button", { name: isBlockEnd ? "Revisar bloco" : "Próxima" }).click();
    if (isBlockEnd && i < 49) {
      await expect(page.getByRole("heading", { name: `Revise o bloco ${(i + 1) / 10}` })).toBeVisible();
      await page.getByRole("button", { name: `Continuar para o bloco ${(i + 1) / 10 + 1}` }).click();
    }
    if (i === 24) {
      // Pause and resume: the answers and the situations drawn for the attempt are kept on the server.
      await expect(page.getByText("Pergunta 26 de 50")).toBeVisible();
      const statement = await page.locator("fieldset legend").innerText();
      await page.getByRole("link", { name: "Pausar" }).click();
      await page.waitForURL(/pausado=1/);
      await page.getByRole("link", { name: "Continuar de onde parou" }).click();
      await expect(page.getByText("Pergunta 26 de 50")).toBeVisible();
      await expect(page.locator("fieldset legend")).toHaveText(statement);
    }
  }
  await page.getByRole("button", { name: "Ver resultado" }).click();
  await page.waitForURL(/\/questionario\/resultado/);
  await expect(page.getByRole("heading", { name: "O que suas respostas indicam" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Síntese" }).getByText(/Suas respostas ficam mais próximas de|Nenhuma corrente de referência ficou próxima/)).toBeVisible();
  // The method in four drawn steps, from answers to proximity.
  await expect(page.getByRole("region", { name: "Como os escores são calculados" }).getByRole("listitem").filter({ hasText: "A média dá a proximidade" })).toBeVisible();
  // Reference currents: a card opens the comparison by dimension and leads to the current's module; the lens compares all currents in one dimension.
  const currents = page.getByRole("region", { name: "Correntes de referência" });
  await currents.getByRole("button", { expanded: false }).first().click();
  await expect(currents.getByRole("link", { name: /^Estudar / })).toBeVisible();
  await currents.getByRole("button", { name: "Por dimensão" }).click();
  await expect(currents.getByRole("group", { name: "Dimensão comparada" })).toBeVisible();
  // The path is drawn as a flow of modules, starting with the common foundations.
  const foundations = page.getByRole("list", { name: "Fundamentos em comum" });
  await expect(foundations.getByRole("link").first()).toContainText(MODULES[0].title);
  // Path choice: choosing an option previews the trail in that order; the save button appears only after a change.
  const pathForm = page.locator("form").filter({ has: page.getByRole("radio", { name: /Trilha geral/ }) });
  await expect(pathForm.getByRole("button", { name: "Salvar escolha" })).toHaveCount(0);
  await expect(page.getByRole("list", { name: "Temas próximos" })).toBeVisible();
  await pathForm.getByRole("radio", { name: /Trilha geral/ }).check();
  await expect(page.getByRole("list", { name: "Perspectivas", exact: true })).toBeVisible();
  await expect(page.getByRole("list", { name: "Temas próximos" })).toHaveCount(0);
  await expect(page.getByText("Pré-visualização da trilha geral: salve a escolha para seguir esta ordem.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Continuar aprendendo" })).toHaveCount(0);
  // Keeping the saved option shows the saved order again.
  await pathForm.getByRole("button", { name: "Manter trilha por afinidade" }).click();
  await expect(page.getByRole("list", { name: "Temas próximos" })).toBeVisible();
  await expect(pathForm.getByRole("radio", { name: /Trilha por afinidade/ })).toBeChecked();
  await pathForm.getByRole("radio", { name: /Trilha geral/ }).check();
  await pathForm.getByRole("button", { name: "Salvar escolha" }).click();
  await expect(pathForm.getByText("Escolha salva: trilha geral.")).toBeVisible();
  await expect(pathForm.getByRole("radio", { name: /Trilha geral/ })).toBeChecked();
  await expect(page.getByRole("list", { name: "Perspectivas", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Continuar aprendendo" })).toBeVisible();

  // The catalog follows the same choice and can switch it: the modules regroup by affinity and the order is saved.
  await page.goto("/aprender");
  const order = page.getByRole("group", { name: "Organizar a trilha" });
  await expect(order.getByRole("button", { name: "Editorial" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("heading", { name: "Perspectivas", exact: true })).toBeVisible();
  await order.getByRole("button", { name: "Por afinidade" }).click();
  await expect(page.getByText("Ordem salva: a página inicial e o resultado seguem a mesma escolha.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Temas próximos" })).toBeVisible();
  await page.reload();
  await expect(order.getByRole("button", { name: "Por afinidade" })).toHaveAttribute("aria-pressed", "true");

  // Events can be filtered by period (the date of each event, in Brasília time); each option shows how many it has.
  await page.goto("/acontecimentos");
  const periods = page.getByRole("navigation", { name: "Filtrar por período" });
  const themes = page.getByRole("navigation", { name: "Filtrar por tema" });
  await expect(periods.getByRole("link", { name: /^Todas as datas/ })).toHaveAttribute("aria-current", "true");
  // Options without events stay hidden: no event happened today and none is about health.
  await expect(periods.getByRole("link", { name: /^Hoje/ })).toHaveCount(0);
  await expect(themes.getByRole("link", { name: /^Saúde/ })).toHaveCount(0);
  await expect(themes.getByRole("link", { name: /^Instituições/ })).toBeVisible();
  await periods.getByRole("link", { name: /^2025/ }).click();
  await expect(page).toHaveURL(/periodo=2025/);
  await expect(periods.getByRole("link", { name: /^2025/ })).toHaveAttribute("aria-current", "true");
  await expect(page.getByRole("heading", { name: /^Lei 15\.100\/2025/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /^Eleições gerais de 2026/ })).toHaveCount(0);
  // The theme options follow the chosen period: in 2025 there is no event about institutions.
  await expect(themes.getByRole("link", { name: /^Instituições/ })).toHaveCount(0);
  await expect(themes.getByRole("link", { name: /^Educação/ })).toBeVisible();

  // Each event shows its rite, the current stage and what the Constitution says comes next, with the legal basis.
  await page.goto("/acontecimentos/eleicoes-gerais-2026");
  await expect(page.getByRole("heading", { name: "Situação atual e próximos passos" })).toBeVisible();
  await expect(page.getByRole("list", { name: "Etapas do rito" }).locator('[aria-current="step"]')).toContainText("Diplomação");
  await expect(page.getByRole("heading", { name: "Diplomação dos eleitos" })).toBeVisible();
  const inauguration = page
    .getByRole("list", { name: "Linha do tempo do acontecimento" })
    .locator("article", { has: page.getByRole("heading", { name: "Posse do presidente e do vice-presidente da República" }) });
  await inauguration.getByText("Base: Constituição, art. 82", { exact: true }).click();
  await expect(inauguration.getByText(/terá início em 5 de janeiro do ano seguinte ao de sua eleição/)).toBeVisible();

  // A new stage of a matter is a new post linked to the earlier one: each page points to the other and the list shows the link.
  const update = "Exemplo de teste: nova etapa da lei dos celulares nas escolas";
  await query(
    `INSERT INTO events (id, slug, title, status, "eventDate", themes, "statusLabel", content, "publishedAt", "updatedAt", "previousEventId")
     SELECT 'e2e-atualizacao', 'e2e-atualizacao-celulares', $1, 'PUBLISHED', '2026-02-02 12:00:00', themes, 'Em vigor', content, now(), now(), id
     FROM events WHERE slug = 'lei-15100-celulares-escolas'`,
    [update],
  );
  await query(
    `INSERT INTO event_sources ("eventId", "sourceId")
     SELECT 'e2e-atualizacao', es."sourceId" FROM event_sources es JOIN events e ON e.id = es."eventId" WHERE e.slug = 'lei-15100-celulares-escolas'`,
  );
  await page.goto("/acontecimentos/lei-15100-celulares-escolas");
  const newer = page.getByRole("link", { name: /Há uma atualização mais recente/ });
  await expect(newer).toContainText(update);
  await newer.click();
  await expect(page).toHaveURL(/\/acontecimentos\/e2e-atualizacao-celulares$/);
  await expect(page.locator("p", { hasText: "Atualização de" }).getByRole("link", { name: /^Lei 15\.100\/2025/ })).toBeVisible();
  const thread = page.getByRole("list", { name: "Acontecimentos desta matéria" });
  await expect(thread.getByRole("listitem")).toHaveCount(2);
  await expect(thread.getByRole("listitem").last()).toContainText("Você está aqui");
  await page.goto("/acontecimentos");
  await expect(page.getByRole("list", { name: "Outras publicações desta matéria" }).first()).toContainText("Lei 15.100/2025");

  // First lesson of the path (common foundations for everyone).
  const first = MODULES.find((m) => m.stage === "FOUNDATIONS")!;
  const lesson = first.lessons[0];
  await page.goto(`/aprender/${first.slug}/${lesson.slug}`);
  await expect(page.getByRole("heading", { level: 1, name: lesson.title })).toBeVisible();
  // A highlighted term opens its definition; Esc closes it.
  const term = page.locator("[data-term]").first();
  await term.click();
  const definition = page.locator(`[id="${await term.getAttribute("data-term")}"]`);
  await expect(definition).toBeVisible();
  await expect(definition).toHaveAttribute("role", "dialog");
  await expect(term).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(definition).toBeHidden();
  await page.getByRole("button", { name: "Concluí a leitura" }).click();
  await expect(page.getByText("+10 XP de aprendizado.")).toBeVisible();

  for (const [index, question] of lesson.quiz.questions.entries()) {
    const correct = question.options.find((o) => o.id === question.correctOptionId)!;
    await page.getByRole("group", { name: `${index + 1}. ${question.prompt}` }).getByRole("radio", { name: correct.text, exact: true }).check();
  }
  await page.getByRole("button", { name: "Conferir respostas" }).click();
  await expect(page.getByText("Lição concluída. Você pode revisar o conteúdo quando quiser.")).toBeVisible();

  // Repeating the check does not award XP again.
  await page.reload();
  for (const [index, question] of lesson.quiz.questions.entries()) {
    const correct = question.options.find((o) => o.id === question.correctOptionId)!;
    await page.getByRole("group", { name: `${index + 1}. ${question.prompt}` }).getByRole("radio", { name: correct.text, exact: true }).check();
  }
  await page.getByRole("button", { name: "Conferir respostas" }).click();
  await expect(page.getByText("Resposta correta.").first()).toBeVisible();
  const [{ total }] = await query<{ total: string }>(
    `SELECT COALESCE(SUM(x.amount), 0)::text AS total FROM xp_events x JOIN users u ON u.id = x."userId" WHERE u.email = $1`,
    [email],
  );
  expect(Number(total)).toBe(25);

  // Retaking keeps the earlier result in a private history, to compare and reopen.
  await page.goto("/conta");
  await page.getByRole("button", { name: "Refazer questionário" }).click();
  await page.waitForURL(/\/questionario\/responder/);
  await answerAllSituations(page, 1);
  await page.getByRole("link", { name: "Comparar seus 2 resultados" }).first().click();
  await page.waitForURL(/\/conta\/resultados/);
  await expect(page.getByRole("heading", { name: "Comparar dois resultados" })).toBeVisible();
  // Each attempt draws its own situations; the comparison says how many both results share.
  await expect(page.getByText(/se repetem nos dois resultados|vêm das mesmas situações/)).toBeVisible();
  await expect(page.getByRole("table", { name: "Proximidade de cada corrente, de 0 a 100, antes e depois" })).toBeVisible();
  await page.getByRole("link", { name: "Ver detalhes" }).nth(1).click();
  await page.waitForURL(/\/questionario\/resultado\/[^/]+$/);
  await expect(page.getByText("Este é um resultado anterior")).toBeVisible();

  // Privacy: answers can be deleted on demand.
  await page.goto("/conta/privacidade");
  await page.getByRole("button", { name: "Apagar respostas e resultados" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Apagar dados do questionário" }).click();
  await expect(page.getByText("Respostas e resultados do questionário apagados.")).toBeVisible();
  const [{ count }] = await query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM questionnaire_attempts a JOIN users u ON u.id = a."userId" WHERE u.email = $1`,
    [email],
  );
  expect(Number(count)).toBe(0);
});
