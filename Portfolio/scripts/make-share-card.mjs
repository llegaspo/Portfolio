// Makes public/share-card.jpg, the picture shown when someone shares the site.
// It uses the jeepney from the home page. Run `pnpm build` first.
import { chromium } from "@playwright/test";
import { preview } from "vite";

const server = await preview({ preview: { port: 4181, strictPort: true } });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
  });
  await page.goto("http://localhost:4181/");
  await page.locator("#start [data-jeepney] svg").waitFor();
  await page.evaluate(async () => {
    const jeepney = document.querySelector("#start [data-jeepney]").innerHTML;
    document.body.innerHTML = `
      <div style="position:relative;width:1200px;height:630px;overflow:hidden;background:var(--color-sky-pale)">
        <div style="position:absolute;inset:auto 0 0;height:104px;background:var(--color-road);border-top:10px solid #e4e2ea"></div>
        <h1 style="position:absolute;left:60px;top:48px;margin:0;font:400 122px/.86 var(--font-sign);color:var(--color-jeep-blue)">Jed Lordy<br>Legaspo</h1>
        <p style="position:absolute;left:62px;top:282px;width:400px;margin:0;font:600 38px/1.2 var(--font-read)">Software engineer in Cebu City</p>
        <div style="position:absolute;right:30px;bottom:34px;width:700px">${jeepney}</div>
      </div>`;
    await document.fonts.ready;
  });
  await page.screenshot({ path: "public/share-card.jpg", type: "jpeg", quality: 88 });
  console.log("saved public/share-card.jpg");
} finally {
  await browser.close();
  await server.close();
}
