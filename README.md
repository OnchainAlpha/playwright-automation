# Playwright automation demo for a local form and visible assertion

**[Try the live demo →](https://onchainalpha.github.io/playwright-automation/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Fill a fictional workshop form and inspect the confirmation. Run a passing example, then try too many seats to see exactly where the success check fails.

![A local workshop form and a three-step trace for checking the visible receipt.](preview.png)

## Try it in your browser

1. Choose **Run sample**. The page fills in Paper lanterns and three seats, clicks the local submit button and reads the confirmation back from the page.
2. Select **Try 9 seats**. The click still reaches the handler, but the form displays its six-seat limit. The expected success text is absent.
3. Edit either field. The prior receipt clears. Choose **Reserve seats** to check the revised values.

The in-page check compares exact strings. The optional test below checks the receipt using a text assertion and separately verifies that the receipt is visible.

This offline simulation uses a real HTML form with a local submit handler. It never makes a reservation or contacts a service. The browser demo runs plain JavaScript. The README includes a separate Playwright Test example.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { reserve, verify } = require("./model.js");
const receipt = reserve("Paper lanterns", 3);
console.log(verify("Paper lanterns · 3 seats reserved", receipt)); // true
```

[Download the demo](https://github.com/OnchainAlpha/playwright-automation/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The demo and model tests run offline with no package installation.

## Playwright Test example

This optional example uses the local demo as its fixture. In an existing Playwright Test project, save it as `demo.spec.mjs` beside `index.html`. See the [Playwright documentation](https://playwright.dev/docs/test-assertions) for the API behind this exercise.

```js
import { test, expect } from "@playwright/test";

test("playwright-automation", async ({ page }) => {
  await page.goto(new URL("./index.html", import.meta.url).href);
  await page.getByLabel("Workshop title").fill("Paper lanterns");
  await page.getByLabel("Seats · 1 to 6").fill("3");
  await page.getByRole("button", { name: "Reserve seats" }).click();
  const receipt = page.getByTestId("receipt");
  await expect(receipt).toBeVisible();
  await expect(receipt).toHaveText("Paper lanterns · 3 seats reserved");
});
```

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20playwright-automation) to request access. Mention `playwright-automation` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
