import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({
    defaultViewport: { width: 1920, height: 1080 }
  });
  const page = await browser.newPage();
  await page.goto('https://kapa.co.in', { waitUntil: 'networkidle2' });
  
  await page.screenshot({ path: 'kapa_header.png', clip: { x: 0, y: 0, width: 1920, height: 200 } });
  
  console.log("Screenshot saved to kapa_header.png");
  await browser.close();
})();
