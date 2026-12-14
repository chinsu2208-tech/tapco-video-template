// Dùng: node render-stills-meme.mjs [safe] [id]  -> ảnh tĩnh mỗi cảnh (lúc ~1,4 giây sau khi cảnh bắt đầu) vào out/stills-meme[-safe]/<id>/
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const args = process.argv.slice(2);
const safe = args.includes("safe");
const ids = args.filter((a) => a !== "safe");
const list = ids.length ? ids : ["VD06-MemeY2K", "VD06-MemeY2K-Review"];
const browserExecutable = fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
for (const id of list) {
  const comp = await selectComposition({ serveUrl, id, inputProps: { showSafeZone: safe }, browserExecutable });
  const scenes = comp.props.spec.scenes;
  const dir = path.resolve(`out/stills-meme${safe ? "-safe" : ""}/${id}`);
  fs.mkdirSync(dir, { recursive: true });
  for (let i = 0; i < scenes.length; i++) {
    const sec = Math.min(scenes[i].s + 1.4, scenes[i].e - 0.2);
    const frame = Math.min(comp.durationInFrames - 1, Math.round(sec * comp.fps));
    await renderStill({ composition: comp, serveUrl, frame, output: path.join(dir, `scene-${String(i + 1).padStart(2, "0")}.jpg`), imageFormat: "jpeg", jpegQuality: 88, inputProps: { showSafeZone: safe }, browserExecutable, chromiumOptions: { gl: "swangle" } });
  }
  console.log(id, scenes.length, "cảnh");
}
