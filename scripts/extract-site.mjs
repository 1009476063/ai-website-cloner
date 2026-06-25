import { chromium } from 'playwright-core';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const TARGET_URL = process.argv[2] || 'https://www.sign.lc';
const OUTPUT_DIR = process.argv[3] || 'docs';
const CHROMIUM_PATH = '/usr/bin/chromium';

async function extractSite() {
  console.log(`Cloning: ${TARGET_URL}`);

  const browser = await chromium.launch({
    executablePath: CHROMIUM_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
  });

  const page = await context.newPage();

  // Navigate and wait for network idle
  console.log('Navigating to target...');
  await page.goto(TARGET_URL, { waitUntil: 'networkidle', timeout: 60000 });
  console.log('Page loaded. Title:', await page.title());

  // Create directories
  mkdirSync(join(OUTPUT_DIR, 'design-references'), { recursive: true });
  mkdirSync(join(OUTPUT_DIR, 'research'), { recursive: true });
  mkdirSync(join(OUTPUT_DIR, 'research', 'components'), { recursive: true });
  mkdirSync('public/images', { recursive: true });

  // Screenshot desktop full page
  console.log('Taking desktop screenshot...');
  await page.screenshot({
    path: join(OUTPUT_DIR, 'design-references', 'desktop-full.png'),
    fullPage: true
  });

  // Extract design tokens
  console.log('Extracting design tokens...');
  const designTokens = await page.evaluate(() => {
    const tokens = {
      fonts: [],
      colors: new Set(),
      backgroundColors: new Set(),
      fontSizes: new Set(),
      fontWeights: new Set(),
      spacings: new Set(),
      borderRadii: new Set(),
      boxShadows: new Set(),
      breakpoints: [],
      links: [],
      favicons: [],
      images: [],
      svgs: [],
      videos: []
    };

    // Extract fonts from computed styles
    const elements = document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, a, button, span, div, li, td, th, input, label');
    const fontFamilies = new Set();
    elements.forEach(el => {
      const cs = getComputedStyle(el);
      fontFamilies.add(cs.fontFamily);
      if (cs.color && cs.color !== 'rgba(0, 0, 0, 0)') tokens.colors.add(cs.color);
      if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') tokens.backgroundColors.add(cs.backgroundColor);
      tokens.fontSizes.add(cs.fontSize);
      tokens.fontWeights.add(cs.fontWeight);
    });
    tokens.fonts = [...fontFamilies];

    // Extract all unique colors from all elements
    document.querySelectorAll('*').forEach(el => {
      const cs = getComputedStyle(el);
      ['color', 'backgroundColor', 'borderColor', 'borderTopColor', 'borderBottomColor'].forEach(prop => {
        const val = cs[prop];
        if (val && val !== 'rgba(0, 0, 0, 0)' && val !== 'transparent') {
          tokens.colors.add(val);
        }
      });
    });

    // Extract spacing patterns
    document.querySelectorAll('*').forEach(el => {
      const cs = getComputedStyle(el);
      ['padding', 'margin', 'gap'].forEach(prop => {
        const val = cs[prop];
        if (val && val !== '0px' && val !== 'normal') tokens.spacings.add(val);
      });
      if (cs.borderRadius && cs.borderRadius !== '0px') tokens.borderRadii.add(cs.borderRadius);
      if (cs.boxShadow && cs.boxShadow !== 'none') tokens.boxShadows.add(cs.boxShadow);
    });

    // Extract images
    document.querySelectorAll('img').forEach(img => {
      tokens.images.push({
        src: img.src || img.currentSrc,
        alt: img.alt,
        width: img.naturalWidth,
        height: img.naturalHeight,
        classes: img.className
      });
    });

    // Extract SVGs
    document.querySelectorAll('svg').forEach((svg, i) => {
      tokens.svgs.push({
        html: svg.outerHTML.slice(0, 500),
        classes: svg.className?.baseVal || '',
        viewBox: svg.getAttribute('viewBox'),
        width: svg.getAttribute('width'),
        height: svg.getAttribute('height')
      });
    });

    // Extract videos
    document.querySelectorAll('video').forEach(v => {
      tokens.videos.push({
        src: v.src || v.querySelector('source')?.src,
        poster: v.poster,
        autoplay: v.autoplay,
        loop: v.loop
      });
    });

    // Extract favicons
    document.querySelectorAll('link[rel*="icon"]').forEach(l => {
      tokens.favicons.push({ href: l.href, sizes: l.sizes?.toString() });
    });

    // Extract meta tags
    tokens.title = document.title;
    tokens.description = document.querySelector('meta[name="description"]')?.content;
    tokens.ogImage = document.querySelector('meta[property="og:image"]')?.content;

    // Convert Sets to Arrays
    tokens.colors = [...tokens.colors];
    tokens.backgroundColors = [...tokens.backgroundColors];
    tokens.fontSizes = [...tokens.fontSizes];
    tokens.fontWeights = [...tokens.fontWeights];
    tokens.spacings = [...tokens.spacings];
    tokens.borderRadii = [...tokens.borderRadii];
    tokens.boxShadows = [...tokens.boxShadows];

    return tokens;
  });

  writeFileSync(
    join(OUTPUT_DIR, 'research', 'DESIGN_TOKENS.json'),
    JSON.stringify(designTokens, null, 2)
  );
  console.log('Design tokens extracted:', designTokens.fonts.length, 'fonts,', designTokens.colors.length, 'colors,', designTokens.images.length, 'images');

  // Extract page structure and content
  console.log('Extracting page structure...');
  const pageStructure = await page.evaluate(() => {
    function extractSection(el, depth = 0) {
      if (depth > 5) return null;
      const cs = getComputedStyle(el);
      const children = [...el.children];

      return {
        tag: el.tagName.toLowerCase(),
        id: el.id || null,
        classes: el.className?.toString().split(' ').slice(0, 10).join(' ') || null,
        text: children.length === 0 ? el.textContent?.trim().slice(0, 300) : null,
        styles: {
          display: cs.display,
          flexDirection: cs.flexDirection,
          gridTemplateColumns: cs.gridTemplateColumns !== 'none' ? cs.gridTemplateColumns : null,
          padding: cs.padding !== '0px' ? cs.padding : null,
          margin: cs.margin !== '0px' ? cs.margin : null,
          maxWidth: cs.maxWidth !== 'none' ? cs.maxWidth : null,
          backgroundColor: cs.backgroundColor !== 'rgba(0, 0, 0, 0)' ? cs.backgroundColor : null,
          color: cs.color,
          fontSize: cs.fontSize,
          fontWeight: cs.fontWeight,
          position: cs.position !== 'static' ? cs.position : null,
          zIndex: cs.zIndex !== 'auto' ? cs.zIndex : null,
          gap: cs.gap !== 'normal' ? cs.gap : null,
          borderRadius: cs.borderRadius !== '0px' ? cs.borderRadius : null
        },
        childCount: children.length,
        children: children.slice(0, 30).map(c => extractSection(c, depth + 1)).filter(Boolean)
      };
    }

    const body = document.body;
    return {
      bodyStyles: {
        fontFamily: getComputedStyle(body).fontFamily,
        fontSize: getComputedStyle(body).fontSize,
        color: getComputedStyle(body).color,
        backgroundColor: getComputedStyle(body).backgroundColor,
        lineHeight: getComputedStyle(body).lineHeight
      },
      sections: [...body.children].slice(0, 20).map(c => extractSection(c)).filter(Boolean)
    };
  });

  writeFileSync(
    join(OUTPUT_DIR, 'research', 'PAGE_STRUCTURE.json'),
    JSON.stringify(pageStructure, null, 2)
  );
  console.log('Page structure extracted');

  // Extract all text content
  console.log('Extracting text content...');
  const textContent = await page.evaluate(() => {
    const texts = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while (node = walker.nextNode()) {
      const text = node.textContent.trim();
      if (text && text.length > 2 && !/^\s*$/.test(text)) {
        const parent = node.parentElement;
        if (parent && !['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(parent.tagName)) {
          texts.push({
            text: text.slice(0, 500),
            tag: parent.tagName.toLowerCase(),
            classes: parent.className?.toString().split(' ').slice(0, 5).join(' ') || null,
            href: parent.closest('a')?.href || null
          });
        }
      }
    }
    return texts;
  });

  writeFileSync(
    join(OUTPUT_DIR, 'research', 'TEXT_CONTENT.json'),
    JSON.stringify(textContent, null, 2)
  );
  console.log('Text content extracted:', textContent.length, 'text nodes');

  // Extract CSS stylesheets
  console.log('Extracting stylesheets...');
  const stylesheets = await page.evaluate(() => {
    const sheets = [];
    for (const sheet of document.styleSheets) {
      try {
        const rules = [...sheet.cssRules].map(r => r.cssText).join('\n');
        sheets.push({
          href: sheet.href,
          rules: rules.slice(0, 50000)
        });
      } catch (e) {
        // CORS blocked
        sheets.push({ href: sheet.href, rules: '(CORS blocked)' });
      }
    }
    return sheets;
  });

  writeFileSync(
    join(OUTPUT_DIR, 'research', 'STYLESHEETS.json'),
    JSON.stringify(stylesheets, null, 2)
  );
  console.log('Stylesheets extracted:', stylesheets.length);

  // Download images
  console.log('Downloading images...');
  const downloadImages = designTokens.images.filter(img => img.src && !img.src.startsWith('data:'));
  for (let i = 0; i < downloadImages.length; i++) {
    const img = downloadImages[i];
    try {
      const url = new URL(img.src, TARGET_URL);
      const response = await page.context().request.get(url.href);
      if (response.ok()) {
        const ext = url.pathname.split('.').pop()?.split('?')[0] || 'png';
        const filename = `image-${i}.${ext}`;
        const buffer = await response.body();
        writeFileSync(join('public/images', filename), buffer);
        img.localPath = `public/images/${filename}`;
        console.log(`  Downloaded: ${filename} (${buffer.length} bytes)`);
      }
    } catch (e) {
      console.log(`  Failed to download: ${img.src.slice(0, 80)}...`);
    }
  }

  // Take mobile screenshot
  console.log('Taking mobile screenshot...');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(1000);
  await page.screenshot({
    path: join(OUTPUT_DIR, 'design-references', 'mobile-full.png'),
    fullPage: true
  });

  // Take tablet screenshot
  console.log('Taking tablet screenshot...');
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.waitForTimeout(1000);
  await page.screenshot({
    path: join(OUTPUT_DIR, 'design-references', 'tablet-full.png'),
    fullPage: true
  });

  // Screenshot individual sections at desktop
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(500);

  // Get section bounding boxes and screenshot each
  const sections = await page.evaluate(() => {
    const sections = [];
    const elements = document.querySelectorAll('section, header, footer, nav, main, [class*="section"], [class*="hero"], [class*="banner"]');
    elements.forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      if (rect.height > 50) {
        sections.push({
          index: i,
          tag: el.tagName.toLowerCase(),
          id: el.id || null,
          classes: el.className?.toString().split(' ').slice(0, 5).join(' ') || null,
          y: rect.top + window.scrollY,
          height: rect.height
        });
      }
    });
    return sections;
  });

  for (const section of sections.slice(0, 10)) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.max(0, section.y - 50));
    await page.waitForTimeout(300);
    const name = section.id || section.classes?.split(' ')[0] || `section-${section.index}`;
    await page.screenshot({
      path: join(OUTPUT_DIR, 'design-references', `section-${name}.png`)
    });
  }

  // Save updated image data with local paths
  writeFileSync(
    join(OUTPUT_DIR, 'research', 'DESIGN_TOKENS.json'),
    JSON.stringify(designTokens, null, 2)
  );

  await browser.close();
  console.log('\n✅ Extraction complete!');
  console.log(`   Screenshots: ${OUTPUT_DIR}/design-references/`);
  console.log(`   Design tokens: ${OUTPUT_DIR}/research/DESIGN_TOKENS.json`);
  console.log(`   Page structure: ${OUTPUT_DIR}/research/PAGE_STRUCTURE.json`);
  console.log(`   Text content: ${OUTPUT_DIR}/research/TEXT_CONTENT.json`);
  console.log(`   Stylesheets: ${OUTPUT_DIR}/research/STYLESHEETS.json`);
  console.log(`   Images: public/images/`);
}

extractSite().catch(console.error);
