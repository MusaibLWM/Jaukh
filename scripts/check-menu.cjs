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
    const categoryDropdown = page.getByRole("combobox", { name: "Category", exact: true });
    const preferenceDropdown = page.getByRole("combobox", { name: "Preference", exact: true });
    const categoryJump = page.getByRole("button", { name: "Jump to a category", exact: true });
    const shortcuts = page.getByRole("navigation", { name: "Menu shortcuts", exact: true });
    const chooseCategory = (name) => mobile
      ? categoryDropdown.selectOption({ label: name })
      : categories.getByRole("button", { name, exact: true }).click();
    const choosePreference = (name) => mobile
      ? preferenceDropdown.selectOption({ label: name })
      : preferences.getByRole("button", { name, exact: true }).click();
    assert.equal(await categoryDropdown.isVisible(), mobile);
    assert.equal(await categoryJump.isVisible(), mobile);
    assert.equal(await categories.isVisible(), !mobile);
    const dialog = page.getByRole("dialog");
    assert.equal(await cards.count(), 11);
    assert.equal(await page.getByRole("heading", { name: "Small plates" }).count(), 1);
    assert.match(await cards.first().innerText(), /SAR\s*38[\s\S]*510 kcal/);
    assert.equal(await page.getByRole("button", { name: /reserve a table/i }).count(), 0);
    const menu = page.locator("#menu-top");
    assert.equal(await menu.evaluate((element) => getComputedStyle(element).colorScheme), "dark");
    const heroDish = page.getByRole("img", { name: "Glazed shrimp biryani with fragrant rice" });
    const firstPhoto = cards.first().locator("img").locator("..");
    await page.evaluate(() => window.scrollTo(0, 125));
    await page.waitForFunction(() => window.scrollY >= 125);
    assert.equal(await heroDish.evaluate((image) => getComputedStyle(image).translate), "none");
    assert.equal(await firstPhoto.evaluate((frame) => getComputedStyle(frame).translate), "none");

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
      const restingHeroTransform = await heroDish.evaluate((image) => getComputedStyle(image).transform);
      await heroDish.hover();
      await heroDish.evaluate((image) => Promise.all(image.getAnimations().map((animation) => animation.finished)));
      assert.notEqual(await heroDish.evaluate((image) => getComputedStyle(image).transform), restingHeroTransform);
      const spicyDish = page.locator('[data-spice-level="3"]');
      const animatedChillies = spicyDish.locator('span[aria-hidden="true"] svg').filter({ visible: true });
      assert.equal(await spicyDish.getByText("Very spicy").count(), 1);
      const extraChilli = animatedChillies.last();
      assert.equal(await extraChilli.evaluate((icon) => getComputedStyle(icon).opacity), "0");
      await spicyDish.hover();
      await extraChilli.evaluate((icon) => Promise.all(icon.getAnimations().map((animation) => animation.finished)));
      assert.equal(await extraChilli.evaluate((icon) => getComputedStyle(icon).opacity), "1");
      const dishImage = spicyDish.locator("img");
      assert.notEqual(await dishImage.evaluate((image) => getComputedStyle(image).transform), "none");
      await page.emulateMedia({ reducedMotion: "reduce" });
      assert.equal(await dishImage.evaluate((image) => getComputedStyle(image).transform), "none");
      await page.mouse.move(0, 0);
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await spicyDish.getByRole("button").focus();
      assert(await spicyDish.getByRole("button").evaluate((button) => button === document.activeElement));
      await page.keyboard.press("Enter");
      await dialog.waitFor();
      assert(await dialog.getByText("Very spicy").isVisible());
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
    }

    await chooseCategory("Curries");
    assert.equal(await cards.count(), 2);
    await choosePreference("Vegetarian");
    assert.equal(await cards.count(), 1);
    await cards.getByRole("button", { name: "Golden cauliflower curry" }).click();
    await dialog.waitFor();
    assert(await dialog.getByRole("heading", { name: "Golden cauliflower curry" }).isVisible());
    assert.match(await dialog.innerText(), /SAR\s*42[\s\S]*370 kcal/);
    await dialog.getByRole("button", { name: "Close dish details" }).click();
    await dialog.waitFor({ state: "hidden" });

    await chooseCategory("Rice");
    assert.equal(await cards.count(), 0);
    await page.getByRole("heading", { name: "No dishes match these filters." }).waitFor();
    await page.getByRole("button", { name: "Show all dishes" }).click();
    assert.equal(await cards.count(), 11);
    if (mobile) {
      assert.equal(await categoryDropdown.inputValue(), "all");
      assert.equal(await preferenceDropdown.inputValue(), "all");
    }
    await choosePreference("Seafood");
    assert.deepEqual(
      await cards.evaluateAll((items) => items.map((item) => item.dataset.dishId)),
      ["glazed-shrimp-biryani", "shrimp-citrus-salad"],
    );
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (mobile) {
      await categoryJump.click();
      assert.equal(await shortcuts.getByRole("listitem").count(), 11);
      await shortcuts.getByRole("button", { name: "Salads", exact: true }).click();
      await page.waitForFunction(() => document.activeElement?.id === "section-salads");
      assert.equal(await preferenceDropdown.inputValue(), "seafood");
      await categoryJump.click();
      await shortcuts.getByRole("button", { name: "Curries", exact: true }).click();
      await page.waitForFunction(() => {
        const heading = document.activeElement;
        return heading?.id === "section-curries" && Math.abs(heading.getBoundingClientRect().top - 90) < 2;
      });
      assert.equal(await preferenceDropdown.inputValue(), "all");
      assert.equal(await cards.count(), 11);
      await categoryJump.click();
      await shortcuts.getByRole("button", { name: "Spiced kebabs over colorful slaw", exact: true }).click();
      await page.waitForFunction(() => document.activeElement?.id === "dish-spiced-kebabs");
      assert.equal(await shortcuts.isVisible(), false);
      await categoryJump.click();
      await shortcuts.getByRole("button", { name: "All dishes", exact: true }).click();
      await page.waitForFunction(() => document.activeElement?.id === "menu-dishes");
      await page.getByRole("button", { name: "Light mode", exact: true }).tap();
      assert.equal(await menu.evaluate((element) => getComputedStyle(element).colorScheme), "light");
      await page.getByRole("button", { name: "Open navigation" }).tap();
      await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Contact" }).tap();
      await page.waitForURL("**/contact");
      await page.reload({ waitUntil: "domcontentloaded" });
      const darkMode = page.getByRole("button", { name: "Dark mode", exact: true });
      await darkMode.tap();
      assert.equal(await page.locator("html").evaluate((element) => getComputedStyle(element).colorScheme), "dark");
    } else {
      assert.equal(await page.getByRole("button", { name: "Light mode", exact: true }).isVisible(), false);
    }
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
