export default {
  chrome: { useSystem: false, useDownloadFallback: false },
  scanner: {
    crawler: false,
    sitemap: false,
    robotsTxt: true,
    samples: 1,
  },
  puppeteerOptions: {
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
  },
  puppeteerClusterOptions: { maxConcurrency: 1, retryLimit: 0 },
  ci: { budget: { performance: 60, accessibility: 85, seo: 90 } },
};
