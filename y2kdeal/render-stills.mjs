// Dùng: node render-stills.mjs [safe]  -> ảnh tĩnh từng cảnh vào out/stills[-safe]/<mã>/
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const safe = process.argv[2] === "safe";
const ids = ["DEAL1-SanDeal"];
const browserExecutable = fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined; // Windows: để Remotion tự tải
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
for (const id of ids) {
  const comp = await selectComposition({ serveUrl, id, inputProps: { showSafeZone: safe }, browserExecutable });
  const scenes = comp.props.scenes;
  const dir = path.resolve(`out/stills${safe ? "-safe" : ""}/${id}`);
  fs.mkdirSync(dir, { recursive: true });
  let start = 0;
  for (let i = 0; i < scenes.length; i++) {
    const dur = Math.round((scenes[i].seconds ?? 2) * comp.fps);
    const frame = start + Math.min(dur - 2, 26);
    await renderStill({ composition: comp, serveUrl, frame, output: path.join(dir, `scene-${String(i + 1).padStart(2, "0")}.jpg`), imageFormat: "jpeg", jpegQuality: 88, inputProps: { showSafeZone: safe }, browserExecutable, chromiumOptions: { gl: "swangle" } });
    start += dur;
  }
  console.log(id, scenes.length, "cảnh");
}
