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
      fs.readFile(path.join(ROOT, "index.html"), (readError, html) => {
        if (readError) {
          send(res, 404, "Not found", { "Content-Type": "text/plain; charset=utf-8" });
          return;
        }
        send(res, 200, req.method === "HEAD" ? "" : html, {
          "Content-Type": TYPES[".html"],
        });
      });
      return;
    }

    const type = TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, {
      "Content-Type": type,
      "Content-Length": stats.size,
      "Cache-Control": "public, max-age=3600",
      "Accept-Ranges": "bytes",
    });

    if (req.method === "HEAD") {
      res.end();
      return;
    }

    fs.createReadStream(filePath)
      .on("error", () => res.destroy())
      .pipe(res);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Our Little Universe is running on port ${PORT}`);
});
