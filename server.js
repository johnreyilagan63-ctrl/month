// Tiny dependency-free static server for Railway (and local testing).
// Railway sets PORT; locally it defaults to 3000.

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".mp4": "video/mp4",
  ".gif": "image/gif",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function send(res, status, body, headers) {
  res.writeHead(status, Object.assign({ "Cache-Control": "no-cache" }, headers));
  res.end(body);
}

function resolveFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0].split("#")[0]);
  const relative = path.normalize(clean).replace(/^(\.\.[/\\])+/, "").replace(/^[/\\]+/, "");
  const filePath = path.join(ROOT, relative || "index.html");

  // Never serve anything outside the project folder or dotfiles.
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) return null;
  if (path.relative(ROOT, filePath).split(path.sep).some((part) => part.startsWith("."))) return null;

  return filePath;
}

// Version the stylesheet and script with their modified time, so a redeploy is
// picked up straight away instead of a browser's hour-old cached copy.
const assetVersion = (() => {
  try {
    return String(
      Math.max(
        fs.statSync(path.join(ROOT, "styles.css")).mtimeMs,
        fs.statSync(path.join(ROOT, "script.js")).mtimeMs
      )
    ).replace(/\D/g, "");
  } catch (error) {
    return "1";
  }
})();

function serveHtml(req, res, filePath) {
  fs.readFile(filePath, "utf8", (readError, html) => {
    if (readError) {
      send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
      return;
    }

    const body = html
      .replace('href="styles.css"', `href="styles.css?v=${assetVersion}"`)
      .replace('src="script.js"', `src="script.js?v=${assetVersion}"`);

    send(res, 200, req.method === "HEAD" ? "" : body, {
      "Content-Type": TYPES[".html"],
      "Cache-Control": "no-cache",
    });
  });
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    send(res, 405, "Method Not Allowed", { "Content-Type": "text/plain; charset=utf-8" });
    return;
  }

  let filePath = resolveFile(req.url || "/");
  if (!filePath) {
    send(res, 403, "Forbidden", { "Content-Type": "text/plain; charset=utf-8" });
    return;
  }

  if (path.extname(filePath) === "" && fs.existsSync(filePath + ".html")) {
    filePath += ".html";
  }

  fs.stat(filePath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      // Single page: send people back to the site instead of a dead end.
      serveHtml(req, res, path.join(ROOT, "index.html"));
      return;
    }

    const type = TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    if (type === TYPES[".html"]) {
      serveHtml(req, res, filePath);
      return;
    }

    const size = stats.size;
    const media = [
      ".mp3", ".wav", ".mp4", ".gif", ".png", ".jpg", ".jpeg", ".webp", ".svg", ".ico",
    ].includes(path.extname(filePath).toLowerCase());
    const versioned = [".js", ".css"].includes(path.extname(filePath).toLowerCase());
    const headers = {
      "Content-Type": type,
      "Cache-Control": media
        ? "public, max-age=604800"
        : versioned
          ? "public, max-age=31536000, immutable"
          : "no-cache",
      "Accept-Ranges": "bytes",
    };

    // Browsers ask for byte ranges when playing audio and when seeking in it,
    // so honour them instead of sending the whole file every time.
    let start = 0;
    let end = size - 1;
    let status = 200;

    if (req.headers.range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range.trim());
      const from = match ? match[1] : null;
      const to = match ? match[2] : null;
      let valid = Boolean(match) && !(from === "" && to === "");

      if (valid) {
        if (from === "") {
          // Suffix range: the last N bytes.
          const wanted = Number(to);
          valid = wanted > 0;
          start = Math.max(0, size - wanted);
          end = size - 1;
        } else {
          start = Number(from);
          end = to === "" ? size - 1 : Math.min(Number(to), size - 1);
        }
      }

      if (!valid || Number.isNaN(start) || Number.isNaN(end) || start > end || start >= size) {
        send(res, 416, "Range Not Satisfiable", {
          "Content-Type": "text/plain; charset=utf-8",
          "Accept-Ranges": "bytes",
          "Content-Range": `bytes */${size}`,
        });
        return;
      }

      status = 206;
      headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
    }

    headers["Content-Length"] = size === 0 ? 0 : end - start + 1;
    res.writeHead(status, headers);

    if (req.method === "HEAD" || size === 0) {
      res.end();
      return;
    }

    fs.createReadStream(filePath, { start, end })
      .on("error", () => res.destroy())
      .pipe(res);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Our Little Universe is running on port ${PORT}`);
});
