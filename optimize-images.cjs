
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const assetsDir = path.join(__dirname, "assets");

const images = [
  "biruk-portrait.webp",
  "moodflix-preview.webp",
  "smart-bus-preview.webp",
  "one-card-preview.webp",
  "abe-garage-preview.webp",
  "education-dashboard-preview.webp",
  "urban_land.webp",
];

const sizes = [400, 800, 1200];

async function optimizeImages() {
  for (const filename of images) {
    const inputPath = path.join(assetsDir, filename);

    if (!fs.existsSync(inputPath)) {
      console.log(`Skipped: ${filename} (not found)`);
      continue;
    }

    for (const width of sizes) {
      const outputName = `${path.parse(filename).name}-${width}.webp`;
      const outputPath = path.join(assetsDir, outputName);

      await sharp(inputPath)
        .rotate()
        .resize({
          width,
          withoutEnlargement: true,
        })
        .webp({
          quality: 80,
          effort: 6,
        })
        .toFile(outputPath);

      const sizeKB = (
        fs.statSync(outputPath).size / 1024
      ).toFixed(1);

      console.log(`${outputName}: ${sizeKB} KB`);
    }
  }

  console.log("\nResponsive image generation complete!");
}

optimizeImages().catch((error) => {
  console.error("Image optimization failed:", error);
  process.exitCode = 1;
});
