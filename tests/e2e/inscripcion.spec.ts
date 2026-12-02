import { expect, test } from "@playwright/test";

test("flujo completo de inscripción", async ({ page }) => {
  await page.goto("/inscripcion?fecha=feb");
  await expect(page.getByText("1 fecha elegida")).toBeVisible();
  await page.getByRole("button", { name: "Siguiente: categoría" }).click();

  await page.getByRole("button", { name: /Rama Damas/ }).click();
  await page.getByRole("button", { name: /^Principiantes Para quienes/ }).click();
  await page.getByRole("button", { name: "Siguiente: la pareja" }).click();

  // Sin datos no avanza y muestra errores
  await page.getByRole("button", { name: "Siguiente: jugador/a 2" }).click();
  await expect(page.getByText("Escribí nombre y apellido.")).toBeVisible();

  await page.getByLabel("Nombre y apellido").fill("Ana Pérez");
  await page.getByLabel("DNI").fill("30123456");
  await page.getByLabel("WhatsApp").fill("381 555-1234");
  await page.getByRole("button", { name: "Siguiente: jugador/a 2" }).click();

  await page.getByLabel("Nombre y apellido").fill("Lucía Gómez");
  await page.getByLabel("DNI").fill("31123456");
  await page.getByLabel("WhatsApp").fill("3815556789");
  await page.getByRole("button", { name: "Confirmar datos" }).click();

  await expect(page.getByRole("dialog")).toContainText("Damas Principiantes");
  await page.getByRole("button", { name: "Sí, confirmar inscripción" }).click();

  await expect(page.getByRole("heading", { name: /Gracias por/ })).toBeVisible();
  const href = await page.getByRole("link", { name: /Enviar a Guada/ }).getAttribute("href");
  expect(decodeURIComponent(href ?? "")).toContain("Pareja: Ana Pérez / Lucía Gómez");
});

test("la landing carga y lleva a la inscripción", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Valle");
  await page
    .getByRole("link", { name: /Inscribirme/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/inscripcion/);
});
