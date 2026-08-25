const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto('http://localhost:3000/techpulse.html');

  // Enter inputs and click explicitly to ensure reliable testing
  await page.fill('#countryInput', 'Jamaica');
  await page.click('#countryBtn');

  await page.fill('#cityInput', 'Kingston');
  await page.click('#weatherBtn');

  await page.waitForTimeout(3000);

  // Check country result
  const countryHTML = await page.locator('#countryResult').innerHTML();
  console.log('--- Country Result ---');
  console.log(countryHTML);

  // Check weather result
  const weatherHTML = await page.locator('#weatherResult').innerHTML();
  console.log('--- Weather Result ---');
  console.log(weatherHTML);

  await browser.close();
})();
