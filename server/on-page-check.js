import * as cheerio from "cheerio";
import puppeteer from "puppeteer";

/**
 * Extract SEO-relevant data from an HTML string.
 * @param {string} html - Raw HTML
 * @returns {object} SEO data
 */
function extractSeoData(html) {
  const $ = cheerio.load(html);
  const getMeta = (name) => {
    const el = $(`meta[name="${name}"], meta[property="${name}"]`).first();
    return el.attr("content") || null;
  };
  const title = $("title").first().text().trim() || null;
  const metaDescription = getMeta("description") || getMeta("og:description") || null;
  const metaRobots = getMeta("robots") || null;
  const canonical = $('link[rel="canonical"]').attr("href") || null;
  const viewport = getMeta("viewport") || null;
  const lang = $("html").attr("lang") || null;

  const ogTitle = getMeta("og:title") || null;
  const ogImage = getMeta("og:image") || null;

  const h1s = $("h1")
    .map((_, el) => $(el).text().trim())
    .get();
  const h2s = $("h2")
    .map((_, el) => $(el).text().trim())
    .get();
  const h3s = $("h3")
    .map((_, el) => $(el).text().trim())
    .get();

  const images = [];
  $("img").each((_, el) => {
    const src = $(el).attr("src");
    const alt = $(el).attr("alt");
    images.push({ src: src || null, hasAlt: Boolean(alt && alt.trim()) });
  });

  const bodyText = $("body").text().replace(/\s+/g, " ").trim();
  const wordCount = bodyText ? bodyText.split(" ").filter(Boolean).length : 0;

  return {
    title,
    metaDescription,
    metaRobots,
    canonical,
    viewport,
    lang,
    ogTitle,
    ogImage,
    h1: h1s,
    h2: h2s,
    h3: h3s,
    images,
    imageCount: images.length,
    imagesWithoutAlt: images.filter((i) => !i.hasAlt).length,
    wordCount,
  };
}

/**
 * Fetch HTML with a simple HTTP request (no JavaScript execution).
 */
async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (compatible; SEO-Checker/1.0)",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

/**
 * Fetch HTML using Puppeteer (JavaScript is executed).
 */
async function fetchHtmlWithPuppeteer(url) {
  const browser = await puppeteer.launch({
    headless: "new"
  });
  try {
    const page = await browser.newPage();
    await page.goto(url, {
      waitUntil: "networkidle0",
      timeout: 15000,
    });
    const html = await page.content();
    return html;
  } finally {
    await browser.close();
  }
}

/**
 * Run on-page SEO check for the given URL.
 * @param {string} url - Page URL to check
 * @param {boolean} useHeadless - If true, use Puppeteer; otherwise plain fetch
 * @returns {object} { success, data?, error? }
 */
export async function runOnPageCheck(url, useHeadless) {
  try {
    const html = useHeadless
      ? await fetchHtmlWithPuppeteer(url)
      : await fetchHtml(url);
    const data = extractSeoData(html);
    return { success: true, data };
  } catch (err) {
    return {
      success: false,
      error: err.message || "Failed to fetch or parse the page",
    };
  }
}
