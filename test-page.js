const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));
  page.on('pageerror', error => console.log('BROWSER ERROR:', error.message));
  
  await page.goto('http://localhost:3000');
  await page.waitForTimeout(3000);
  
  const h1 = await page.$('h1');
  if (h1) {
    const text = await h1.innerText();
    const box = await h1.boundingBox();
    const style = await page.evaluate(el => window.getComputedStyle(el).opacity, h1);
    console.log('H1 found. Text:', text, 'Box:', box, 'Opacity:', style);
  } else {
    console.log('H1 not found');
  }
  
  await browser.close();
})();
