import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  await page.goto('https://kapa.co.in', { waitUntil: 'networkidle2' });
  
  // Extract all text content from the homepage to find banners/sliders
  const data = await page.evaluate(() => {
    const results = [];
    // Looking for slider items or large text
    const elements = document.querySelectorAll('h1, h2, h3, h4, .elementor-heading-title, .elementor-image img');
    elements.forEach(el => {
      if (el.tagName === 'IMG') {
        results.push({ type: 'image', src: el.src });
      } else {
        const text = el.textContent.trim();
        if (text.length > 5) {
          results.push({ type: 'text', text });
        }
      }
    });
    return results;
  });

  console.log(JSON.stringify(data, null, 2));

  await browser.close();
})();
