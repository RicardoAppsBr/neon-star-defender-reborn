import {test,expect} from '@playwright/test';
test.beforeEach(async({page})=>{await page.goto('http://127.0.0.1:8080')});
test('T46 initial energy',async({page})=>{await expect(page.locator('#energy')).toHaveAttribute('value','0')});
test('T47 activation initially blocked',async({page})=>{await expect(page.locator('#overdrive')).toBeDisabled()});
test('T48 launch',async({page})=>{await page.locator('#start').click();await expect(page.locator('#overlay')).toBeHidden()});
test('T49 pause',async({page})=>{await page.locator('#start').click();await page.locator('#pause').click();await expect(page.locator('#message')).toContainText('paused')});
test('T50 resume',async({page})=>{await page.locator('#start').click();await page.locator('#pause').click();await page.locator('#start').click();await expect(page.locator('#overlay')).toBeHidden()});
test('T51 master percentage',async({page})=>{await page.locator('#audio').click();await expect(page.locator('#masterValue')).toHaveText('65%')});
test('T52 music percentage',async({page})=>{await page.locator('#audio').click();await expect(page.locator('#musicValue')).toHaveText('35%')});
test('T53 effects percentage',async({page})=>{await page.locator('#audio').click();await expect(page.locator('#sfxValue')).toHaveText('70%')});
test('T54 master input',async({page})=>{await page.locator('#audio').click();await page.locator('#master').fill('80');await expect(page.locator('#masterValue')).toHaveText('80%')});
test('T55 persistence',async({page})=>{await page.locator('#audio').click();await page.locator('#music').fill('25');await page.reload();await page.locator('#audio').click();await expect(page.locator('#musicValue')).toHaveText('25%')});
test('T56 defaults',async({page})=>{await page.locator('#audio').click();await page.locator('#master').fill('20');await page.locator('#defaults').click();await expect(page.locator('#masterValue')).toHaveText('65%')});
test('T57 mute persistence',async({page})=>{await page.locator('#audio').click();await page.locator('#mute').check();await page.reload();await page.locator('#audio').click();await expect(page.locator('#mute')).toBeChecked()});
test('T58 portrait canvas',async({page})=>{await page.setViewportSize({width:390,height:844});await expect(page.locator('#game')).toBeVisible()});
test('T59 landscape canvas',async({page})=>{await page.setViewportSize({width:844,height:390});await expect(page.locator('#game')).toBeVisible()});
test('T60 runtime errors',async({page})=>{let errors=[];page.on('pageerror',e=>errors.push(e.message));await page.locator('#start').click();await expect(page.locator('#diag')).toContainText('A3');expect(errors).toEqual([])});

async function charge(page){await page.locator('#start').click();await page.evaluate(async()=>{const {g}=await import('/main-a3.js');g.od.gain(100)});await expect(page.locator('#overdrive')).toBeEnabled()}
test('X61 keyboard activation at full charge',async({page})=>{await charge(page);await page.keyboard.press('Space');await expect(page.locator('#odStatus')).toContainText('active')});
test('X62 touch activation at full charge',async({browser})=>{const context=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:390,height:844}});try{const page=await context.newPage();await page.goto('http://127.0.0.1:8080');await charge(page);await page.locator('#overdrive').tap();await expect(page.locator('#odStatus')).toContainText('active')}finally{await context.close()}});
test('X63 active timer freezes during pause',async({page})=>{await charge(page);await page.keyboard.press('Space');await page.locator('#pause').click();const before=await page.locator('#odStatus').textContent();await page.waitForTimeout(1100);await expect(page.locator('#odStatus')).toHaveText(before);await page.locator('#start').click();await expect(page.locator('#odStatus')).not.toHaveText(before)});
test('X64 cooldown freezes during pause',async({page})=>{await charge(page);await page.keyboard.press('Space');await page.evaluate(async()=>{const {g}=await import('/main-a3.js');g.od.tick(8)});await page.locator('#pause').click();const before=await page.locator('#odStatus').textContent();expect(before).toContain('cooldown');await page.waitForTimeout(1100);await expect(page.locator('#odStatus')).toHaveText(before)});

test('X76 mouse activation at full charge',async({page})=>{await charge(page);await page.locator('#overdrive').click();await expect(page.locator('#odStatus')).toContainText('active')});
