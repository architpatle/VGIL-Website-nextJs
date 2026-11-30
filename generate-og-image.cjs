const sharp = require("sharp");

const background = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#101B35"/>
      <stop offset="100%" stop-color="#243F70"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#35B8E8"/>
      <stop offset="100%" stop-color="#667BFF"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1080" cy="40" r="300" fill="#ffffff" opacity=".035"/>
  <circle cx="1100" cy="600" r="250" fill="#35B8E8" opacity=".06"/>
  <rect x="90" y="105" width="8" height="420" rx="4" fill="url(#accent)"/>
  <rect x="140" y="115" width="440" height="145" rx="18" fill="#ffffff"/>
  <text x="140" y="345" fill="#ffffff" font-size="49" font-family="Arial" font-weight="700">
    Technology Solutions
  </text>
  <text x="140" y="410" fill="#ffffff" font-size="49" font-family="Arial" font-weight="700">
    &amp; Digital Transformation
  </text>
  <rect x="140" y="455" width="115" height="6" rx="3" fill="url(#accent)"/>
  <text x="140" y="510" fill="#C5D3EA" font-size="25" font-family="Arial">
    Virtual Galaxy Infotech (VGIL)
  </text>
</svg>
`);

async function generate() {
  const logo = await sharp("public/assets/images/logo/logo-footer.png")
    .resize({ width: 400, height: 115, fit: "inside" })
    .png()
    .toBuffer();

  await sharp(background)
    .composite([
      { input: logo, left: 160, top: 130 }
    ])
    .png()
    .toFile("public/opengraph-image.png");

  console.log("Open Graph image created successfully.");
}

generate().catch(console.error);
