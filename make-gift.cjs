// Optional export. Run "node make-gift.cjs" in this folder with Node.js.
// It bundles the listed photos, audio and fonts without uploading anything.
const fs = require("node:fs");
const path = require("node:path");
const scrapbook = require("./memories.js");

const types = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
  ".webp": "image/webp", ".gif": "image/gif", ".avif": "image/avif",
  ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".ogg": "audio/ogg",
  ".wav": "audio/wav", ".ttf": "font/ttf", ".svg": "image/svg+xml",
};
function read(name) {
  return fs.readFileSync(path.join(__dirname, name), "utf8");
}
function embed(file) {
  const type = types[path.extname(file).toLowerCase()];
  if (!type) throw new Error("Unsupported file type: " + file);
  const fullPath = fs.realpathSync(path.resolve(__dirname, file));
  if (!fullPath.startsWith(__dirname + path.sep)) {
    throw new Error("Keep all your photos and music inside this project.");
  }
  return "data:" + type + ";base64," + fs.readFileSync(fullPath).toString("base64");
}
const media = Object.create(null);
for (const photo of scrapbook.photos) media[photo.file] = embed(photo.file);
if (scrapbook.music) media[scrapbook.music] = embed(scrapbook.music);

const css = read("style.css").replace(/url\((assets\/[^)]+)\)/g,
  (_, file) => "url(" + embed(file) + ")");
const licenses = ["caveat", "fraunces", "dm-sans"].map(
  font => read("assets/fonts/" + font + "-OFL.txt")
).join("\n");
const json = value => JSON.stringify(value, null, 2).replace(/</g, "\\u003c");
const source = read("index.html")
  .replace(/  <!-- Your photos,[^\n]*\n/, "")
  .replace('  <script src="memories.js" defer></script>', "")
  .replace('  <script src="album.js" defer></script>', "")
  .replace('  <link rel="stylesheet" href="style.css">', () =>
    '  <script>\nconst scrapbook = ' + json(scrapbook) + ';\n</script>\n<style>\n' + css + '\n</style>')
  .replace("</body>", () =>
    '<script>\nwindow.albumFiles = ' + json(media) + ';\n</script>\n<script>\n' +
    read("album.js") + '\n</script>\n<!-- Font licenses\n' + licenses.replace(/--/g, "—") + '\n-->\n</body>');

let name = "Our-2026-Side-Quests.html";
for (let n = 2; fs.existsSync(path.join(__dirname, name)); n++) name = "Our-2026-Side-Quests-" + n + ".html";
fs.writeFileSync(path.join(__dirname, name), source, { flag: "wx" });
console.log("Created " + name + ". Open it in a browser to check the gift before sending.");
