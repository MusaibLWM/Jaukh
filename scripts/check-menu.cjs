/* eslint-disable @typescript-eslint/no-require-imports -- This CommonJS script supports loading Playwright from a caller-provided path. */
const assert = require("node:assert/strict");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");

async function checkMenu(browser, mobile) {
  const context = await browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 },
    hasTouch: mobile,
    isMobile: mobile,
  });
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("http://localhost:3000/menu");
    await page.getByRole("heading", { name: "A taste of Joukh", exact: true }).waitFor();
    const cards = page.locator("[data-dish-id]");
    const categories = page.getByRole("group", { name: "Dish category" });
    const preferences = page.getByRole("group", { name: "Dish preference" });
    const dialog = page.getByRole("dialog");
    assert.equal(await cards.count(), 11);
    assert.equal(await page.getByRole("heading", { name: "Small plates" }).count(), 1);
    assert.match(await cards.first().innerText(), /SAR\s*38[\s\S]*510 kcal/);
    assert.equal(await page.getByRole("button", { name: /reserve a table/i }).count(), 0);
    const menu = page.locator("#menu-top");
    assert.equal(await menu.evaluate((element) => getComputedStyle(element).colorScheme), "dark");
    const heroDish = page.getByRole("img", { name: "Glazed shrimp biryani with fragrant rice" });
    const firstPhoto = cards.first().locator("img").locator("..");
    const initialTranslations = [
      await heroDish.evaluate((image) => getComputedStyle(image).translate),
      await firstPhoto.evaluate((frame) => getComputedStyle(frame).translate),
    ];
    await page.evaluate(() => window.scrollTo(0, 125));
    await page.waitForFunction(() => Number(document.getElementById("menu-top").style.getPropertyValue("--orbit-x")) > 0.99);
    assert.notEqual(await heroDish.evaluate((image) => getComputedStyle(image).translate), initialTranslations[0]);
    assert.notEqual(await firstPhoto.evaluate((frame) => getComputedStyle(frame).translate), initialTranslations[1]);
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(await heroDish.evaluate((image) => getComputedStyle(image).translate), "none");
    assert.equal(await firstPhoto.evaluate((frame) => getComputedStyle(frame).translate), "none");
    await page.emulateMedia({ reducedMotion: "no-preference" });

    for (const card of await cards.all()) {
      await card.scrollIntoViewIfNeeded();
      await card.locator("img").evaluate((image) => image.decode());
    }

    if (mobile) {
      const toggle = page.getByRole("button", { name: "Open navigation" });
      await toggle.click();
      assert(await page.getByRole("link", { name: "Our story" }).isVisible());
      await page.getByRole("button", { name: "Close navigation" }).click();
    } else {
      const spicyDish = page.locator('[data-spice-level="3"]');
      const animatedChillies = spicyDish.locator('span[aria-hidden="true"] svg').filter({ visible: true });
      assert.equal(await spicyDish.getByText("Very spicy").count(), 1);
      const extraChilli = animatedChillies.last();
      assert.equal(await extraChilli.evaluate((icon) => getComputedStyle(icon).opacity), "0");
      await spicyDish.hover();
      await extraChilli.evaluate((icon) => Promise.all(icon.getAnimations().map((animation) => animation.finished)));
      assert.equal(await extraChilli.evaluate((icon) => getComputedStyle(icon).opacity), "1");
      await page.mouse.move(0, 0);
      await spicyDish.getByRole("button").focus();
      assert(await spicyDish.getByRole("button").evaluate((button) => button === document.activeElement));
      await page.keyboard.press("Enter");
      await dialog.waitFor();
      assert(await dialog.getByText("Very spicy").isVisible());
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
    }

    await categories.getByRole("button", { name: "Curries", exact: true }).click();
    assert.equal(await cards.count(), 2);
    await preferences.getByRole("button", { name: "Vegetarian", exact: true }).click();
    assert.equal(await cards.count(), 1);
    await cards.getByRole("button", { name: "Golden cauliflower curry" }).click();
    await dialog.waitFor();
    assert(await dialog.getByRole("heading", { name: "Golden cauliflower curry" }).isVisible());
    assert.match(await dialog.innerText(), /SAR\s*42[\s\S]*370 kcal/);
    await dialog.getByRole("button", { name: "Close dish details" }).click();
    await dialog.waitFor({ state: "hidden" });

    await categories.getByRole("button", { name: "Rice", exact: true }).click();
    assert.equal(await cards.count(), 0);
    await page.getByRole("heading", { name: "No dishes match these filters." }).waitFor();
    await page.getByRole("button", { name: "Show all dishes" }).click();
    assert.equal(await cards.count(), 11);
    await preferences.getByRole("button", { name: "Seafood", exact: true }).click();
    assert.deepEqual(
      await cards.evaluateAll((items) => items.map((item) => item.dataset.dishId)),
      ["glazed-shrimp-biryani", "shrimp-citrus-salad"],
    );
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(errors, []);
    console.log(`${mobile ? "Mobile" : "Desktop"}: menu photos, layout, filters and dish details passed.`);
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_EXECUTABLE });
  try {
    await checkMenu(browser, false);
    await checkMenu(browser, true);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
