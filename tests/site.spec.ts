import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { site } from "../src/data/site";
test.beforeEach(async ({ page }) => {
  await page.route("https://www.googletagmanager.com/**", (route) =>
    route.abort(),
  );
  await page.route("https://mc.yandex.ru/**", (route) => route.abort());
});

test("all information stays on one page during section navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const documents: string[] = [];
  page.on("request", (request) => {
    if (request.isNavigationRequest() && request.frame() === page.mainFrame())
      documents.push(request.url());
  });
  await page.goto("/");
  const pageAddress = new URL(page.url());
  for (const section of [
    ".hero",
    "#process",
    "#pricing",
    "#purchase",
    "#mortgage",
    "#insurance",
    "#contacts",
  ]) {
    await expect(page.locator(section)).toBeVisible();
  }
  await expect(page.locator("#mortgage")).toContainText(
    "материнского капитала",
  );
  for (const [name, target] of [
    ["Покупка и продажа недвижимости", "purchase"],
    ["Одобрение ипотеки", "mortgage"],
    ["Страхование", "insurance"],
    ["Контакты", "contacts"],
  ]) {
    const link = page
      .getByRole("navigation")
      .getByRole("link", { name, exact: true });
    await expect(link).toHaveAttribute("href", `#${target}`);
    await link.click();
    await expect(page.locator(`#${target}`)).toBeInViewport();
    expect(new URL(page.url()).pathname).toBe(pageAddress.pathname);
    expect(new URL(page.url()).hash).toBe(`#${target}`);
  }
  await page.locator('header a[href="#top"]').click();
  await expect(page.locator(".hero")).toBeInViewport();
  expect(documents).toHaveLength(1);
});
test("content, anchors and contacts", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(
    page.locator(
      "#properties, .property-card, .property-grid, .preview-banner",
    ),
  ).toHaveCount(0);
  await expect(page.getByRole("navigation").getByRole("link")).toHaveCount(4);
  await expect(
    page.locator("#about, #services, #terms, #service-support"),
  ).toHaveCount(0);
  await expect(page.locator("#insurance h3")).toHaveText([
    "Автострахование",
    "Имущество",
    "Путешествия",
    "Жизнь и здоровье",
  ]);
  await expect(page.locator("#clients")).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText(
    /демонстрац|демо.?данн|тестов|здесь будет|ожидаем фотографию/i,
  );
  await expect(
    page.locator(".process-heading h2, .service-overview h2"),
  ).toHaveText([
    "Как я работаю",
    "Стоимость услуг",
    "Покупка и продажа недвижимости",
    "Одобрение ипотеки",
    "Страхование",
  ]);
  await expect(page.locator("#purchase")).toContainText(
    "Коммерческая недвижимость",
  );
  await expect(page.locator("#mortgage")).toContainText(
    "Окончательное решение об одобрении ипотеки принимает банк",
  );
  await expect(page.locator("#purchase")).toContainText(
    "Можно обратиться за подбором, продажей или отдельным сопровождением сделки.",
  );
  await expect(page.locator("#contacts")).not.toContainText(
    /Условия работы|частичная предоплата/,
  );
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Одобрение ипотеки" })
    .click();
  await expect(page).toHaveURL(/#mortgage$/);
  for (const link of await page.locator('a[href^="tel:"]').all())
    await expect(link).toHaveAttribute("href", `tel:${site.phone}`);
  await expect(page.locator('a[href^="tel:"]').first()).toBeVisible();
  await expect(page.locator(".header-phone")).toBeVisible();
  await expect(page.locator(".header-phone")).toHaveText(site.phoneDisplay);
  if (site.email) {
    await expect(
      page
        .locator(".hero-contact-card")
        .locator(`a[href="mailto:${site.email}"]`),
    ).toBeVisible();
    await expect(
      page.locator("#contacts").locator(`a[href="mailto:${site.email}"]`),
    ).toBeVisible();
  } else await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
  for (const m of site.messengers)
    await expect(
      page.locator("#contacts").getByRole("link", { name: new RegExp(m.name) }),
    ).toHaveAttribute("href", m.url);
  for (const link of await page.locator(".messenger-link").all()) {
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(link.locator("svg")).toHaveCount(1);
  }
  expect(errors).toEqual([]);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
});
test("mobile header offers a direct call instead of the menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const header = page.getByRole("banner");
  const phone = header.getByRole("link", { name: site.phoneDisplay });
  await expect(phone).toBeVisible();
  await expect(phone).toHaveAttribute("href", `tel:${site.phone}`);
  await expect(header.getByRole("button")).toHaveCount(0);
  await expect(header.getByRole("navigation")).toHaveCount(0);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
});
test("responsive layouts", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 360, 390, 568, 700, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `overflow at ${width}`,
    ).toBeTruthy();
  }
  await page.setViewportSize({ width: 320, height: 600 });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
test("services and contacts are present in the HTML without JavaScript", async ({
  browser,
  request,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    `${site.profession} ${site.shortName}`,
  );
  await expect(page.locator(".hero .intro-label")).toHaveText(
    "Частный риелтор",
  );
  await expect(page.locator("#process li")).toHaveCount(6);
  const remote = page.locator("#faq-remote");
  await remote.locator("summary").click();
  await expect(remote.locator("p")).toBeVisible();
  await expect(remote).toContainText("по всей России");
  if (site.approved) {
    const data = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    const graph = JSON.parse(data!)["@graph"] as Array<Record<string, unknown>>;
    expect(graph).toContainEqual(
      expect.objectContaining({
        "@type": "RealEstateAgent",
        telephone: site.phone,
        areaServed: { "@type": "Country", name: "Россия" },
      }),
    );
  }
  await expect(page.locator("#purchase")).toContainText("Продажа недвижимости");
  await expect(page.locator("#mortgage")).toContainText("решение об одобрении");
  await expect(
    page.locator("#contacts").getByRole("link", { name: site.phoneDisplay }),
  ).toHaveAttribute("href", `tel:${site.phone}`);
  await expect(page).toHaveTitle(site.title);
  await expect(page.locator(".header-phone")).toBeVisible();
  const portrait = page.locator(".hero .portrait");
  await expect(portrait).toBeVisible();
  await expect
    .poll(() =>
      portrait.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  await context.close();

  const response = await request.get("/");
  const html = await response.text();
  expect(html).toContain(site.approved ? "index, follow" : "noindex, nofollow");
  expect(await (await request.get("/robots.txt")).text()).toContain("Allow: /");
  if (site.approved) {
    const canonical = `${site.origin.replace(/\/+$/, "")}/`;
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain(`<loc>${canonical}</loc>`);
    expect(html).toContain(`rel="canonical" href="${canonical}"`);
  } else {
    expect(html).not.toContain(".invalid");
  }
});

test("large text, long content, keyboard skip link and reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Перейти к содержимому" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
    const title = document.querySelector(".contact-panel h3");
    if (title)
      title.textContent =
        "Елена Сергеевна Левошина — ваш личный специалист по недвижимости";
  });
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `large text at ${width}`,
    ).toBeTruthy();
  }
});

test("thematic images load with responsive sources and a decorative background", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.locator(".hero img");
  await expect(hero).toHaveAttribute("loading", "eager");
  await expect
    .poll(() =>
      hero.evaluate(
        (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
      ),
    )
    .toBe(true);
  const skyline = page.locator(".hero-background img");
  await expect(page.locator(".hero-background")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  await expect(skyline).toHaveAttribute("alt", "");
  await expect(skyline).toHaveAttribute("loading", "eager");
  await expect(skyline).toHaveAttribute("srcset", /480w.*800w.*1200w/);
  await expect
    .poll(() =>
      skyline.evaluate(
        (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
      ),
    )
    .toBe(true);
  await expect(page.locator(".service-scene img")).toHaveCount(4);
  // Each placement has its own photo; responsive variants may share a scene only within a picture.
  const editorialSources = await page
    .locator(
      ".hero-background img, .hero img, .service-scene img, .coverage-scene img, .section-background img",
    )
    .evaluateAll((images) =>
      images.map((image) => (image as HTMLImageElement).src),
    );
  expect(editorialSources).toHaveLength(8);
  expect(new Set(editorialSources).size).toBe(editorialSources.length);
  await expect(
    page.locator("#contacts > .section-background img"),
  ).toBeVisible();
  await expect(
    page.locator(".service-section > .section-background"),
  ).toHaveCount(0);
  for (const background of await page.locator(".section-background").all()) {
    await expect(background).toHaveAttribute("aria-hidden", "true");
    await expect(background.locator("img")).toHaveAttribute("alt", "");
  }
  for (const image of await page
    .locator(".service-scene img, .coverage-scene img, .section-background img")
    .all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveAttribute("loading", "lazy");
    await expect(image).toHaveAttribute("srcset", /480w.*800w.*1200w/);
    await expect
      .poll(() =>
        image.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
  await expect(page.locator("#coverage")).toHaveCount(0);
});

test("all five real estate services are visible without numbering", async ({
  page,
}) => {
  await page.goto("/");
  const block = page.locator(".purchase-options");
  await expect(block.getByRole("heading")).toHaveText([
    "Подбор новостройки",
    "Покупка недвижимости",
    "Продажа недвижимости",
    "Альтернативная сделка",
    "Юридическое сопровождение",
  ]);
  await expect(block.locator(".number")).toHaveCount(0);
});

test("portrait stands flush with the bottom edge of the hero", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 390, 768, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1100 });
    const edges = await page.evaluate(() => ({
      section: document.querySelector(".hero-section")!.getBoundingClientRect()
        .bottom,
      portrait: document.querySelector(".portrait")!.getBoundingClientRect()
        .bottom,
      portraitLeft: document.querySelector(".portrait")!.getBoundingClientRect()
        .left,
      copyLeft: document.querySelector(".hero-copy")!.getBoundingClientRect()
        .left,
    }));
    if (width >= 701) {
      expect(edges.portraitLeft).toBeLessThan(edges.copyLeft);
      expect(
        Math.abs(edges.section - edges.portrait),
        `portrait lower edge at ${width}`,
      ).toBeLessThan(1);
    }
  }
});

test("work process stays below the initial viewport", async ({ page }) => {
  for (const [width, height] of [
    [390, 844],
    [768, 1024],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const position = await page
      .locator("#process")
      .evaluate((element) => element.getBoundingClientRect().top);
    expect(
      position,
      `next section at ${width}x${height}`,
    ).toBeGreaterThanOrEqual(height - 1);
  }
});

test("mobile opening view shows the realtor, introduction and all contacts", async ({
  page,
}) => {
  for (const [width, height] of [
    [320, 568],
    [360, 640],
    [360, 740],
    [390, 844],
    [430, 932],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".hero .portrait")).toHaveCount(1);
    await expect(page.locator(".hero .messenger-link")).toHaveCount(4);
    for (const selector of [
      ".hero .portrait",
      ".hero-headline",
      ".hero-message",
      ".hero .contact-links",
      ".hero .contact-email",
    ]) {
      const bounds = await page.locator(selector).boundingBox();
      expect(bounds).not.toBeNull();
      expect(bounds!.y, `${selector} top at ${width}`).toBeGreaterThanOrEqual(
        0,
      );
      expect(
        bounds!.y + bounds!.height,
        `${selector} bottom at ${width}`,
      ).toBeLessThanOrEqual(height);
    }
    if (height >= 740) {
      const hero = await page.locator(".hero-section").boundingBox();
      const email = await page.locator(".hero .contact-email").boundingBox();
      const bottomGap = hero!.y + hero!.height - (email!.y + email!.height);
      expect(
        bottomGap,
        `space below contacts at ${width}x${height}`,
      ).toBeLessThanOrEqual(20);
    }
  }
});

test("Metrika starts without a banner, respects opt-out and records six contact goals", async ({
  page,
}) => {
  const googleTag = page.locator(
    'script[src="https://www.googletagmanager.com/gtag/js?id=G-FFQZB4SNLQ"]',
  );
  let loads = 0;
  await page.route(
    "https://mc.yandex.ru/metrika/tag.js?id=115962794",
    (route) => {
      loads++;
      return route.fulfill({
        contentType: "application/javascript",
        body: "/* keep the Metrika queue for assertions */",
      });
    },
  );
  await page.goto("/");
  await expect(page.locator("#analytics-choice")).toHaveCount(0);
  await expect.poll(() => loads).toBe(1);
  await expect(googleTag).toHaveCount(1);
  const calls = await page.evaluate(() => {
    document.addEventListener("click", (e) => {
      if (e.target instanceof Element && e.target.closest("a"))
        e.preventDefault();
    });
    for (const selector of [
      'a[href^="tel:"]',
      'a[href^="mailto:"]',
      'a[href^="https://wa.me"] svg',
      'a[href^="https://t.me"] svg',
      'a[href^="https://max.ru"] svg',
      'a[href^="https://vk.ru"] svg',
    ]) {
      document
        .querySelector(selector)!
        .dispatchEvent(
          new MouseEvent("click", { bubbles: true, cancelable: true }),
        );
    }
    return window.ym?.a;
  });
  expect(calls).toEqual([
    [115962794, "init", expect.objectContaining({ webvisor: true })],
    ...["phone", "email", "whatsapp", "telegram", "max", "vk"].map(
      (channel) => [115962794, "reachGoal", "contact_" + channel],
    ),
  ]);
  await expect(page.locator("#cookie-settings")).toHaveCount(0);
  const loadWithSavedChoice = async (value: string) => {
    await page.evaluate(
      (choice) => localStorage.setItem("metrika-consent", choice),
      value,
    );
    await page.reload();
  };
  await loadWithSavedChoice("no");
  await expect(googleTag).toHaveCount(0);
  expect(await page.evaluate(() => typeof window.ym)).toBe("undefined");
  expect(loads).toBe(1);
  await loadWithSavedChoice("basic");
  await expect.poll(() => loads).toBe(2);
  expect(await page.evaluate(() => window.ym?.a?.[0][2])).toMatchObject({
    webvisor: false,
  });
});
