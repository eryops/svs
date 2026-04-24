import { test, expect } from "@playwright/test";

test("Game page loads correctly", async ({ page }) => {
  await page.goto("/game");
  await expect(page.getByTestId("game-page")).toBeVisible();
});

test("Add row button should add row", async ({ page }) => {
  await page.goto("/game");

  await expect(page.getByTestId("row-list--row-0")).toBeVisible();
  await expect(page.getByTestId("row-list--row-1")).not.toBeVisible();

  await page.getByTestId("game-page--add-row-button").click();

  await expect(page.getByTestId("row-list--row-1")).toBeVisible();
});

test("Add four rows should disable add row button", async ({ page }) => {
  await page.goto("/game");
  await page.getByTestId("game-page--add-row-button").click();
  await page.getByTestId("game-page--add-row-button").click();
  await page.getByTestId("game-page--add-row-button").click();
  await page.getByTestId("game-page--add-row-button").click();
  await expect(page.getByTestId("game-page--add-row-button")).toBeDisabled();
});

test("Remove row button should remove row", async ({ page }) => {
  await page.goto("/game");
  await page.getByTestId("game-page--add-row-button").click();
  await page
    .getByTestId("row-list--row-1")
    .getByTestId("row-remove-button")
    .click();
  await expect(page.getByTestId("row-list--row-1")).not.toBeVisible();
  await expect(page.getByTestId("row-list--row-0")).toBeVisible();
});

test("Remove row button should NOT remove row when only one row exists", async ({
  page,
}) => {
  await page.goto("/game");
  await page
    .getByTestId("row-list--row-0")
    .getByTestId("row-remove-button")
    .click();
  await expect(page.getByTestId("row-list--row-0")).toBeVisible();
});

test("Correct button click should hide numbers board and show correct row card", async ({
  page,
}) => {
  await page.goto("/game");
  await expect(page.getByTestId("game-page--numbers-board")).toBeVisible();
  await page.getByTestId("game-page--randomize-button").click();
  await page.getByTestId("game-page--check-results-button").click();
  await expect(page.getByTestId("game-page--numbers-board")).not.toBeVisible();
  await expect(page.getByTestId("game-page--correct-row")).toBeVisible();
});
