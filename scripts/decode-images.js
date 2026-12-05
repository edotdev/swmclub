const fs = require("fs");
const path = require("path");

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(p);
    } else if (entry.name.endsWith(".b64")) {
      const dest = p.slice(0, -4);
      fs.writeFileSync(dest, Buffer.from(fs.readFileSync(p, "utf8"), "base64"));
      console.log("decoded", dest);
    }
  }
}

walk("images");
