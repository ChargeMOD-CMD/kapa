import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('https://kapa.co.in', { waitUntil: 'networkidle2' });
  
  const headerData = await page.evaluate(() => {
    const header = document.querySelector('header') || document.querySelector('.elementor-location-header');
    if (!header) return 'No header found';
    
    // get basic structure
    const html = header.innerHTML;
    // get some computed styles for the nav links
    const links = Array.from(header.querySelectorAll('a'));
    const linkStyles = links.length > 0 ? window.getComputedStyle(links[0]) : null;
    const headerStyles = window.getComputedStyle(header);
    
    return {
      html: html.substring(0, 2000), // truncate for space
      headerBg: headerStyles.backgroundColor,
      headerHeight: headerStyles.height,
      headerPadding: headerStyles.padding,
      headerDisplay: headerStyles.display,
      linkFont: linkStyles ? linkStyles.fontFamily : '',
      linkFontSize: linkStyles ? linkStyles.fontSize : '',
      linkColor: linkStyles ? linkStyles.color : '',
      linkTextTransform: linkStyles ? linkStyles.textTransform : '',
      fontWeight: linkStyles ? linkStyles.fontWeight : ''
    };
  });

  console.log(JSON.stringify(headerData, null, 2));
  await browser.close();
})();
