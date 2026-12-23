import { test, expect } from '@playwright/test';

test.describe('Homepage Functional, Modal, Form & Accessibility QA', () => {
  test('navigation, products dropdown, skip-to-content, service preselection, FAQ & modals work with focus trap', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    // Skip to content link receives keyboard focus first
    await page.keyboard.press('Tab');
    const skipLink = page.locator('.skip-to-content');
    await expect(skipLink).toBeFocused();

    // Products dropdown opens & shows 3 product routes
    const productsBtn = page.getByRole('button', { name: /Products/i }).first();
    await productsBtn.click();
    await expect(page.getByRole('menu')).toBeVisible();
    await expect(page.getByRole('menuitem', { name: /CampusOne/i })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: /FitCore/i })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: /AdmissionZen/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('menu')).toBeHidden();

    // Service preselection updates contact form select
    await page.locator('#services').getByRole('tab', { name: /Mobile App Development/i }).click();
    await page.getByRole('button', { name: /Discuss Mobile App Development/i }).click();
    await expect(page.locator('#contact-service')).toHaveValue('Mobile App Development');

    // FAQ accordion expands & collapses
    const firstFaqBtn = page.locator('#faq button[aria-expanded]').first();
    await expect(firstFaqBtn).toHaveAttribute('aria-expanded', 'true');
    await firstFaqBtn.click();
    await expect(firstFaqBtn).toHaveAttribute('aria-expanded', 'false');

    // Case Study modal opens, traps Tab focus inside dialog, and closes on Escape restoring focus
    const caseStudyBtn = page.getByRole('button', { name: /View Case Study/i }).first();
    await caseStudyBtn.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await page.waitForTimeout(40);
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab');
      const focusInside = await dialog.evaluate((el) => el.contains(document.activeElement));
      expect(focusInside, 'Tab focus must remain trapped inside active CaseStudyModal').toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // Video modal opens & closes on Escape
    await page.getByRole('button', { name: /Watch Demo Reel/i }).click();
    await expect(page.getByRole('dialog', { name: /FitCore environment demo reel/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    // Email Chooser modal opens & closes on Escape
    await page.locator('#btn-send-email').click();
    await expect(page.getByRole('dialog', { name: /Choose an email client/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });

  test('mobile drawer opens, traps focus, and closes cleanly on Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const menuTrigger = page.getByRole('button', { name: /Toggle navigation menu/i });
    await expect(menuTrigger).toBeVisible();
    await menuTrigger.click();

    const drawer = page.getByRole('dialog', { name: /Mobile navigation menu/i });
    await expect(drawer).toBeVisible();
    await page.waitForTimeout(40);

    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab');
      const inside = await drawer.evaluate((el) => el.contains(document.activeElement));
      expect(inside, 'Tab focus must remain trapped inside mobile drawer').toBe(true);
    }

    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
  });

  test('homepage contact form validates, preserves input on 503 failure, and succeeds on mocked 200', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });

    // Submit empty form -> validation error shown
    await page.getByRole('button', { name: /Submit Project Inquiry/i }).click();
    await expect(page.locator('#contact-form')).toContainText(/Please select an estimated budget/i);

    // Fill valid inputs via accessible labels
    const form = page.locator('#contact-form');
    await form.getByLabel(/Full Name/i).fill('QA Reviewer');
    await form.getByLabel(/Company \/ Institution/i).fill('QA Corp');
    await form.getByLabel(/Phone Number/i).fill('+91 9876543210');
    await form.getByLabel(/Email Address/i).fill('qa@example.com');
    await form.getByLabel(/Required Service/i).selectOption('Web Development');
    await form.getByLabel(/Estimated Budget/i).selectOption('₹1,50,000 - ₹5,00,000');
    await form.getByLabel(/Project Description/i).fill('Automated QA verification test payload for homepage inquiry form.');
    await page.locator('#contact-consent').check();

    // First mock: 503 unconfigured email provider -> must show error & preserve user input
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          error: 'Email delivery is not configured yet.',
        }),
      });
    });

    await page.getByRole('button', { name: /Submit Project Inquiry/i }).click();
    await expect(form).toContainText(/Email delivery is not configured yet/i);
    await expect(form.getByLabel(/Full Name/i)).toHaveValue('QA Reviewer');

    // Second mock: 200 accepted -> must display confirmation state
    await page.unroute('**/api/contact');
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          ok: true,
          referenceId: 'NCG-QA-2026',
          message: 'Inquiry received.',
        }),
      });
    });

    await page.getByRole('button', { name: /Submit Project Inquiry/i }).click();
    await expect(page.locator('#contact-form')).toContainText(/NCG-QA-2026/);
  });
});

test.describe('Dedicated Product Pages & Simulators QA', () => {
  test('CampusOne: 7 role selectors, module filters, BigInt Paise Ledger & mocked demo form', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/products/campusone', { waitUntil: 'networkidle' });

    // Module filters
    await page.getByRole('tab', { name: 'Available' }).click();
    await page.getByRole('tab', { name: 'In Development' }).click();
    await page.getByRole('tab', { name: 'Planned' }).click();
    await page.getByRole('tab', { name: 'All' }).click();

    // All 7 role tabs
    for (const role of ['Institution Owner', 'Principal', 'Administrator', 'Teacher', 'Accountant', 'Student', 'Parent']) {
      const tab = page.getByRole('tab', { name: role });
      await tab.click();
      await expect(tab).toHaveAttribute('aria-selected', 'true');
    }

    // Verify Paise Ledger displays formatted INR
    await expect(page.locator('#fee-demo')).toContainText('₹37,18,75,000');

    // Mocked demo form submission
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, referenceId: 'C1-QA-101' }),
      });
    });

    const c1Form = page.locator('#demo-request form');
    await c1Form.getByLabel(/Institution Name/i).fill('QA Engineering College');
    await c1Form.getByLabel(/Your Name/i).fill('Dr. QA Lead');
    await c1Form.getByLabel(/Official Email/i).fill('dean@qacollege.edu.in');
    await c1Form.getByLabel(/Phone Number/i).fill('+91 9876543210');
    await c1Form.locator('input[type="checkbox"]').check();
    await c1Form.getByRole('button', { name: /Confirm & Request CampusOne Demo/i }).click();
    await expect(page.locator('#demo-request')).toContainText('C1-QA-101');
  });

  test('FitCore: 3 role tabs, NFC simulation, ROI calculator & mocked demo form', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/products/fitcore', { waitUntil: 'networkidle' });

    for (const role of ['Gym Owner', 'Trainer', 'Member']) {
      const tab = page.getByRole('tab', { name: role });
      await tab.click();
      await expect(tab).toHaveAttribute('aria-selected', 'true');
    }

    // NFC tap simulation
    await page.getByRole('button', { name: /Simulate NFC \/ QR Tap/i }).click();
    await expect(page.getByRole('button', { name: /Access Granted \(Simulated\)/i })).toBeVisible({ timeout: 3000 });

    // ROI calculator default check
    await expect(page.locator('#roi-calculator')).toContainText('₹45,000');

    // Mocked demo submit
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, referenceId: 'FC-QA-202' }),
      });
    });

    const fcForm = page.locator('#book-demo form');
    await fcForm.getByLabel(/Gym \/ Fitness Club Name/i).fill('QA Fitness Club');
    await fcForm.getByLabel(/Your Full Name/i).fill('QA Owner');
    await fcForm.getByLabel(/Email Address/i).fill('owner@qafitness.in');
    await fcForm.getByLabel(/Phone Number/i).fill('+91 9876543210');
    await fcForm.locator('input[type="checkbox"]').check();
    await fcForm.getByRole('button', { name: /Schedule FitCore Demonstration/i }).click();
    await expect(page.locator('#book-demo')).toContainText('FC-QA-202');
  });

  test('AdmissionZen: pipeline, Broadcast Simulator run + Reset & mocked inquiry form', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/products/admissionzen', { waitUntil: 'networkidle' });

    // Run Broadcast Simulator and verify completion + Reset
    await page.getByRole('button', { name: /Run Broadcast Demonstration/i }).click();
    await expect(page.locator('#simulator')).toContainText('100% Complete', { timeout: 5000 });
    await expect(page.locator('#simulator')).toContainText('[DEMO COMPLETE]');

    const resetBtn = page.getByRole('button', { name: 'Reset' });
    await expect(resetBtn).toBeVisible();
    await resetBtn.click();
    await expect(page.locator('#simulator')).toContainText('0% Complete');

    // Mocked inquiry submit
    await page.route('**/api/contact', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, referenceId: 'AZ-QA-303' }),
      });
    });

    const azForm = page.locator('#contact-lead form');
    await azForm.getByLabel(/Full Name/i).fill('QA Admissions Head');
    await azForm.getByLabel(/Institute \/ Organization/i).fill('QA Coaching Institute');
    await azForm.getByLabel(/Email Address/i).fill('head@qacoaching.in');
    await azForm.getByLabel(/Phone Number/i).fill('+91 9876543210');
    await azForm.getByLabel(/Project Requirements/i).fill('Testing AdmissionZen inquiry submission in Playwright QA.');
    await azForm.locator('input[type="checkbox"]').check();
    await azForm.getByRole('button', { name: /Submit Project Inquiry/i }).click();
    await expect(page.locator('#contact-lead')).toContainText('AZ-QA-303');
  });
});

test.describe('Routing, Legacy Hash Redirects & History QA', () => {
  test('legacy hash redirect, refresh, back/forward, and 404 route work cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    // Legacy hash redirect
    await page.goto('/#campusone', { waitUntil: 'networkidle' });
    await expect(page).toHaveURL(/\/products\/campusone$/);

    // Direct refresh
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('h1').first()).toContainText(/One Platform/i);

    // Navigate back to Home via header button, then browser back/forward
    await page.getByRole('button', { name: 'NexCoreGen', exact: true }).click();
    await expect(page).toHaveURL(/\/$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/products\/campusone$/);
    await page.goForward();
    await expect(page).toHaveURL(/\/$/);

    // 404 handling
    await page.goto('/definitely-not-a-real-page', { waitUntil: 'networkidle' });
    await expect(page.locator('h1').first()).toContainText(/We couldn't find that page/i);
  });
});

test.describe('Concept D 3D Hero, Interactive Showcases & Performance Telemetry QA', () => {
  test('desktop renders Concept D 3D Hero, Pause 3D control, CampusOne tabs, FitCore NFC check-in, 7-stage process & survives navigation', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);

    // Concept D 3D canvas & Pause/Resume control
    await expect(page.locator('.cd-hero-3d-canvas')).toBeVisible();
    const pauseBtn = page.getByRole('button', { name: /Pause 3D animation/i });
    await pauseBtn.click();
    await expect(page.getByRole('button', { name: /Resume 3D animation/i })).toBeVisible();

    // CampusOne interactive module tabs on homepage
    const feeTab = page.locator('#campusone').getByRole('tab', { name: /Fee Ledger/i });
    await feeTab.click();
    await expect(feeTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#campusone')).toContainText(/100% Balanced/i);

    // FitCore interactive NFC check-in simulator on homepage
    await page.locator('#fitcore').getByRole('button', { name: /Simulate Check-In/i }).click();
    await expect(page.locator('#fitcore')).toContainText(/Check-In Verified/i);

    // 7-stage interactive development process timeline
    const supportTab = page.locator('#process').getByRole('tab', { name: /Support/i });
    await supportTab.click();
    await expect(supportTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#process')).toContainText(/Ongoing Engineering Partnership/i);

    // Verify all routes load cleanly without console errors
    for (const route of ['/products/campusone', '/products/fitcore', '/products/admissionzen', '/privacy-policy', '/terms-and-conditions', '/']) {
      await page.goto(route, { waitUntil: 'networkidle' });
      await expect(page.locator('h1').first()).toBeVisible();
    }

    expect(consoleErrors).toEqual([]);
  });

  test('mobile (390px) NEVER downloads unused Three.js HeroCore3D chunk and renders responsive Concept D hero cleanly', async ({ page }) => {
    const hero3dRequests: string[] = [];
    page.on('request', (req) => {
      if (req.url().includes('HeroCore3D') || req.url().includes('three')) hero3dRequests.push(req.url());
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);

    expect(hero3dRequests, 'Mobile must NOT download Three.js chunk').toEqual([]);
    await expect(page.locator('.cd-hero-3d-canvas')).toBeVisible();
  });

  test('prefers-reduced-motion NEVER downloads Three.js chunk and defaults 3D hero to paused state', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    const hero3dRequests: string[] = [];
    page.on('request', (req) => {
      if (req.url().includes('HeroCore3D') || req.url().includes('three')) hero3dRequests.push(req.url());
    });

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);

    expect(hero3dRequests, 'Reduced-motion desktop must NOT download Three.js chunk').toEqual([]);
    await expect(page.getByRole('button', { name: /Resume 3D animation/i })).toBeVisible();
    await context.close();
  });

  test('captures real browser navigation timing & resource load metrics on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);

    const metrics = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      const jsResources = resources
        .filter((r) => r.name.endsWith('.js'))
        .map((r) => ({ name: r.name.split('/').pop(), transferSize: r.transferSize, durationMs: Math.round(r.duration) }));
      const imgResources = resources
        .filter((r) => /\.(webp|png|jpg|jpeg|svg)(\?|$)/i.test(r.name))
        .map((r) => ({ name: r.name.split('/').pop(), transferSize: r.transferSize }));
      return {
        domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : 0,
        loadEventMs: nav ? Math.round(nav.loadEventEnd) : 0,
        jsResources,
        imgResources,
      };
    });

    console.log('PERF_METRICS:', JSON.stringify(metrics));
    expect(metrics.domContentLoadedMs).toBeGreaterThan(0);
    expect(metrics.loadEventMs).toBeGreaterThan(0);
  });
});
