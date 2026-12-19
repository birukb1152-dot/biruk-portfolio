const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const assetsDir = path.join(__dirname, "assets");

const images = [
  "biruk-portrait.png",
  "moodflix-preview.jpg",
  "smart-bus-preview.jpg",
  "one-card-preview.jpg",
  "abe-garage-preview.jpg",
  "education-dashboard-preview.jpg",
  "urban_land.jpg",
];

async function optimizeImages() {
  for (const filename of images) {
    const inputPath = path.join(assetsDir, filename);
    const outputPath = path.join(
      assetsDir,
      `${path.parse(filename).name}.webp`,
    );

    if (!fs.existsSync(inputPath)) {
      console.log(`Skipped: ${filename} (not found)`);
      continue;
    }

    await sharp(inputPath)
      .rotate()
      .webp({ quality: 82, effort: 6 })
      .toFile(outputPath);

    const originalSize = fs.statSync(inputPath).size / 1024;
    const optimizedSize = fs.statSync(outputPath).size / 1024;
    const savings = ((1 - optimizedSize / originalSize) * 100).toFixed(1);

    console.log(
      `${filename}: ${originalSize.toFixed(1)} KB → ${optimizedSize.toFixed(1)} KB (${savings}% smaller)`,
    );
  }
}

optimizeImages().catch((error) => {
  console.error("Image optimization failed:", error);
  process.exitCode = 1;
});
