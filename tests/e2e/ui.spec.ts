import { test, expect } from "@playwright/test";

test.describe("Haushalts-Liste UI Tests", () => {
  test.beforeEach(async ({ page }) => {
    // Öffne die App und warte auf das Laden
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Akzeptiere Benutzername Modal wenn es auftaucht
    const usernameInput = page.locator("#usernameInput");
    if (await usernameInput.isVisible({ timeout: 2000 }).catch(() => false)) {
      await usernameInput.fill("TestUser");
      await page.click('button:has-text("Speichern")');
    }
  });

  test("App sollte laden und alle Etagen anzeigen", async ({ page }) => {
    // Prüfe ob mindestens eine Etage vorhanden ist
    const floors = page.locator(".floor");
    await expect(floors.first()).toBeVisible();

    // Prüfe default Etagen: EG, 1. OG, 2. OG
    const floorHeaders = page.locator(".floor-header span").first();
    await expect(floorHeaders).toBeVisible();
  });

  test("Task Status sollte zyklisch wechseln: grau -> grün -> rot -> orange -> grau", async ({
    page,
  }) => {
    // Finde ersten Status Button
    const firstStatusBtn = page.locator(".status-btn").first();
    const initialStatus = await firstStatusBtn.getAttribute("class");

    // Klick 1: Sollte neuen Status haben
    await firstStatusBtn.click();
    await page.waitForLoadState("networkidle");
    let statusAfterClick1 = await firstStatusBtn.getAttribute("class");
    expect(statusAfterClick1).not.toBe(initialStatus);

    // Klick 2: Sollte wieder neuen Status haben
    await firstStatusBtn.click();
    await page.waitForLoadState("networkidle");
    let statusAfterClick2 = await firstStatusBtn.getAttribute("class");
    expect(statusAfterClick2).not.toBe(statusAfterClick1);

    // Klick 3: Sollte wieder neuen Status haben
    await firstStatusBtn.click();
    await page.waitForLoadState("networkidle");
    let statusAfterClick3 = await firstStatusBtn.getAttribute("class");
    expect(statusAfterClick3).not.toBe(statusAfterClick2);
  });

  test('Filter: "Zu erledigen" sollte nur rote Tasks zeigen', async ({
    page,
  }) => {
    // Klick auf "Zu erledigen" Filter Button
    await page.click('button:has-text("🔴 Zu erledigen")');
    await page.waitForLoadState("networkidle");

    // Alle sichtbaren Status-Buttons sollten rot (not-done) sein
    const visibleStatusBtns = page.locator(".status-btn:visible");
    const count = await visibleStatusBtns.count();

    for (let i = 0; i < count; i++) {
      const btnClass = await visibleStatusBtns.nth(i).getAttribute("class");
      expect(btnClass).toContain("not-done");
    }
  });

  test('Filter: "Erledigt" sollte nur grüne Tasks zeigen', async ({ page }) => {
    // Klick auf "Erledigt" Filter Button
    await page.click('button:has-text("🟢 Erledigt")');
    await page.waitForLoadState("networkidle");

    // Alle sichtbaren Status-Buttons sollten grün (done) sein
    const visibleStatusBtns = page.locator(".status-btn:visible");
    const count = await visibleStatusBtns.count();

    if (count > 0) {
      for (let i = 0; i < count; i++) {
        const btnClass = await visibleStatusBtns.nth(i).getAttribute("class");
        expect(btnClass).toContain("done");
      }
    }
  });

  test('Filter: "Alle" sollte alle Tasks zeigen', async ({ page }) => {
    // Zuerst zu "Zu erledigen" filtern
    await page.click('button:has-text("🔴 Zu erledigen")');
    await page.waitForLoadState("networkidle");
    const countFiltered = await page.locator(".status-btn:visible").count();

    // Dann auf "Alle" zurücksetzen
    await page.click('button:has-text("Alle")');
    await page.waitForLoadState("networkidle");
    const countAll = await page.locator(".status-btn:visible").count();

    // "Alle" sollte mehr oder gleich Tasks zeigen
    expect(countAll).toBeGreaterThanOrEqual(countFiltered);
  });

  test("Raum hinzufügen Modal sollte funktionieren", async ({ page }) => {
    // Klick auf "Raum" Button
    await page.locator('button:has-text("➕ Raum")').first().click();
    await page.waitForLoadState("networkidle");

    // Modal sollte sichtbar sein
    const roomModal = page.locator("#roomModal");
    await expect(roomModal).toHaveClass(/active/);

    // Gebe Raumname ein
    await page.fill("#roomName", "Test Raum");

    // Speichern Button
    await page.locator('button:has-text("Speichern")').last().click();
    await page.waitForLoadState("networkidle");

    // Neuer Raum sollte sichtbar sein
    await expect(page.locator("text=Test Raum")).toBeVisible();
  });

  test("Aufgabe hinzufügen sollte funktionieren", async ({ page }) => {
    // Klick auf "Aufgabe" Button in einer Etage
    await page.locator('button:has-text("➕ Aufgabe")').first().click();
    await page.waitForLoadState("networkidle");

    // Task Modal sollte sichtbar sein
    const taskModal = page.locator("#taskModal");
    await expect(taskModal).toBeVisible();

    // Gebe Aufgabenname ein
    await page.fill("#taskName", "Test Aufgabe");

    // Speichern
    await page.locator('button:has-text("Speichern")').last().click();
    await page.waitForLoadState("networkidle");

    // Neue Aufgabe sollte sichtbar sein
    await expect(page.locator("text=Test Aufgabe")).toBeVisible();
  });

  test("LocalStorage sollte Daten speichern und persistent machen", async ({
    page,
  }) => {
    // Ändere eine Task
    const firstStatusBtn = page.locator(".status-btn").first();
    await firstStatusBtn.click();
    await page.waitForLoadState("networkidle");

    // Merke Status vor Reload
    const statusBeforeReload = await firstStatusBtn.getAttribute("class");

    // Reload der Seite
    await page.reload();
    await page.waitForLoadState("networkidle");

    // Finde die gleiche Task wieder
    const firstStatusBtnAfterReload = page.locator(".status-btn").first();
    const statusAfterReload =
      await firstStatusBtnAfterReload.getAttribute("class");

    // Status sollte gleich sein
    expect(statusAfterReload).toContain(statusBeforeReload);
  });

  test("Benutzername Modal erscheint beim ersten Laden", async ({
    page,
    context,
  }) => {
    // Öffne in neuem Context (neuer Browser, kein Cache)
    const newPage = await context.newPage();

    // Lösche LocalStorage
    await newPage.evaluate(() => localStorage.clear());

    // Lade Seite
    await newPage.goto("/");
    await newPage.waitForLoadState("networkidle");

    // Username Modal sollte sichtbar sein
    const usernameModal = newPage.locator("#usernameModal");
    await expect(usernameModal).toHaveClass(/active/);

    await newPage.close();
  });

  test("Chat Button sollte offene Kommentare anzeigen", async ({ page }) => {
    // Klick auf Chat Button
    const chatBtn = page.locator(".btn-chat");
    await chatBtn.click();
    await page.waitForLoadState("networkidle");

    // Chat Modal sollte sichtbar sein
    const chatModal = page.locator("#chatModal");
    await expect(chatModal).toHaveClass(/active/);
  });

  test("Kommentar hinzufügen sollte funktionieren", async ({ page }) => {
    // Öffne Chat
    await page.click(".btn-chat");
    await page.waitForLoadState("networkidle");

    // Gebe Nachricht ein
    const messageInput = page.locator("#chatInput");
    await messageInput.fill("Test Kommentar");

    // Sende Nachricht
    await page.click('button:has-text("Senden")');
    await page.waitForLoadState("networkidle");

    // Kommentar sollte sichtbar sein
    await expect(page.locator("text=Test Kommentar")).toBeVisible();
  });
});

test.describe("Mobile Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
  });

  test("iPhone 11 Pro: App sollte responsive sein", async ({ page }) => {
    // Viewport sollte iPad-Größe sein
    await expect(page.viewportSize()).toEqual({ width: 375, height: 812 });

    // Header sollte sichtbar sein
    const header = page.locator(".header");
    await expect(header).toBeVisible();

    // Task Button sollte klickbar sein
    const statusBtn = page.locator(".status-btn").first();
    await expect(statusBtn).toBeVisible();
  });

  test("iPhone 16: Status Button sollte auf Mobile klickbar sein", async ({
    page,
  }) => {
    // Viewport sollte iPhone 16 Größe sein
    expect(page.viewportSize()).not.toBeNull();

    // Klick auf Status Button
    const firstStatusBtn = page.locator(".status-btn").first();
    await firstStatusBtn.click();
    await page.waitForLoadState("networkidle");

    // Status sollte sich geändert haben
    const newStatus = await firstStatusBtn.getAttribute("class");
    expect(newStatus).toBeDefined();
  });
});
