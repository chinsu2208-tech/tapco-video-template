import React, { useEffect, useState } from "react";
import {
  AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, continueRender, delayRender,
  interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { BLUE, CHROME, H, LIME, NAVY, PINK, SAFE, STAMP, W } from "./theme";

/* ---------- Kiểu dữ liệu: mỗi cảnh là 1 dòng trong script ---------- */
export type Focus = { x: number; y: number; zoom?: number };
export type Item = { name: string; price?: string; old?: string };
export type Scene = {
  kind: "hook" | "deal" | "list" | "flash" | "cta";
  media: string;            // file trong public/media (.png/.jpg/.mp4)
  focus?: Focus;
  title?: string;           // hook / list / cta (dùng \n để xuống dòng)
  sub?: string;             // hook: viên chrome nhỏ
  off?: string;             // "-30%" sticker ngôi sao
  rank?: number;            // deal: số thứ tự deal
  name?: string;            // deal: tên sản phẩm
  oldPrice?: string;
  newPrice?: string;
  hidePrice?: boolean;      // hàng chưa được nói giá (SUMMERLAB) -> chỉ hiện hideLabel
  hideLabel?: string;
  items?: Item[];           // list: tối đa 4 dòng
  label?: string;           // flash
  time?: string;            // flash: giờ kết thúc deal
  caption?: string;         // phụ đề, tối đa 2 dòng (~48 ký tự)
  seconds?: number;         // mặc định 2
};
export type TemplateProps = { code: string; stamp: string; scenes: Scene[]; voiceSrc?: string; showSafeZone?: boolean };

const OVERLAP = 9;
export const sceneFrames = (s: Scene, fps: number) => Math.round((s.seconds ?? 2) * fps);
export const totalFrames = (scenes: Scene[], fps: number) => scenes.reduce((a, s) => a + sceneFrames(s, fps), 0);

/* ---------- Font: Unbounded (tiêu đề), Be Vietnam Pro (chữ), VT323 (date stamp CCD) ---------- */
const LATIN = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const VIET = "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB";
export const HEAD = "'Unbounded', sans-serif";
export const BODY = "'Be Vietnam Pro', sans-serif";
export const MONO = "'VT323', monospace";
const FONT_FILES: [string, string, string][] = [
  ["Unbounded", "700", "unbounded"], ["Unbounded", "800", "unbounded"], ["Unbounded", "900", "unbounded"],
  ["Be Vietnam Pro", "500", "be-vietnam-pro"], ["Be Vietnam Pro", "700", "be-vietnam-pro"],
  ["VT323", "400", "vt323"],
];
export const useFonts = () => {
  const [handle] = useState(() => delayRender("fonts"));
  useEffect(() => {
    const jobs: Promise<unknown>[] = [];
    for (const [fam, w, file] of FONT_FILES) {
      for (const [sub, range] of [["latin", LATIN], ["vietnamese", VIET]] as const) {
        const ff = new FontFace(fam, `url(${staticFile(`fonts/${file}-${sub}-${w}-normal.woff2`)})`, { weight: w, unicodeRange: range });
        jobs.push(ff.load().then(() => document.fonts.add(ff)));
      }
    }
    Promise.all(jobs).then(() => continueRender(handle)).catch(() => continueRender(handle));
  }, [handle]);
};

const pop = (frame: number, fps: number, delay = 0) =>
  interpolate(spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 120 } }), [0, 1], [0.86, 1]);
const fade = (frame: number, delay = 0) => interpolate(frame, [delay, delay + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/* ---------- Hiệu ứng máy ảnh CCD (luôn bật, rất nhẹ, không nháy) ---------- */
export const CcdOverlay = ({ stamp }: { stamp: string }) => {
  const frame = useCurrentFrame();
  const leak = 0.16 + 0.05 * Math.sin(frame / 40);
  const bracket: React.CSSProperties = { position: "absolute", width: 44, height: 44, borderColor: "rgba(255,255,255,0.9)", borderStyle: "solid", borderWidth: 0 };
  return (
    <>
      {/* ánh sáng rò mềm góc phải trên */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 100% 0%, rgba(255,122,92,${leak}) 0%, rgba(255,61,154,${leak / 2}) 30%, transparent 60%)`, mixBlendMode: "screen" }} />
      {/* viền tối nhẹ */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(27,20,64,0.2) 100%)" }} />
      {/* hạt film */}
      <AbsoluteFill style={{ backgroundImage: `url(${staticFile("media/grain.png")})`, backgroundSize: "540px 960px", backgroundPosition: `${(frame * 37) % 540}px ${(frame * 53) % 960}px`, opacity: 0.14, mixBlendMode: "overlay" }} />
      {/* khung ngắm */}
      <div style={{ ...bracket, left: SAFE.x1, top: SAFE.y1, borderLeftWidth: 5, borderTopWidth: 5 }} />
      <div style={{ ...bracket, left: SAFE.x2 - 44, top: SAFE.y1, borderRightWidth: 5, borderTopWidth: 5 }} />
      <div style={{ ...bracket, left: SAFE.x1, top: SAFE.y2 - 44, borderLeftWidth: 5, borderBottomWidth: 5 }} />
      <div style={{ ...bracket, left: SAFE.x2 - 44, top: SAFE.y2 - 44, borderRightWidth: 5, borderBottomWidth: 5 }} />
      {/* REC + date stamp (trong vùng an toàn) */}
      <div style={{ position: "absolute", left: SAFE.x1 + 60, top: SAFE.y1 + 6, display: "flex", alignItems: "center", gap: 12, fontFamily: MONO, fontSize: 48, color: "#fff", textShadow: "0 0 4px #1B1440, 0 2px 8px #1B1440, 0 0 14px rgba(27,20,64,.8)" }}>
        <span style={{ width: 20, height: 20, borderRadius: 10, background: "#FF3B30", opacity: 0.55 + 0.45 * Math.abs(Math.sin(frame / 22)) }} /> REC
      </div>
      <div style={{ position: "absolute", right: W - SAFE.x2 + 60, top: SAFE.y1 + 6, fontFamily: MONO, fontSize: 52, color: STAMP, textShadow: "0 0 4px #1B1440, 0 2px 8px #1B1440, 0 0 14px rgba(27,20,64,.8)", letterSpacing: 2 }}>
        {stamp}
      </div>
    </>
  );
};

/* ---------- Ảnh/clip nền: filter kiểu CCD + zoom nhẹ ---------- */
export const CCD_FILTER = "saturate(1.18) contrast(1.06) brightness(1.04) sepia(0.1) hue-rotate(-4deg)";
const Media = ({ scene, dur, blur }: { scene: Scene; dur: number; blur?: number }) => {
  const frame = useCurrentFrame();
  const z0 = scene.focus?.zoom ?? 1;
  const s = z0 * (1 + 0.05 * (frame / Math.max(dur, 1)));
  const fx = scene.focus?.x ?? 50, fy = scene.focus?.y ?? 50;
  const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
  const dx = clamp(-s * ((fx - 50) / 100) * W, (s - 1) * (W / 2));
  const dy = clamp(-s * ((fy - 50) / 100) * H, (s - 1) * (H / 2));
  const style: React.CSSProperties = { width: W, height: H, objectFit: "cover", transform: `translate(${dx}px, ${dy}px) scale(${s})`, filter: `${CCD_FILTER}${blur ? ` blur(${blur}px)` : ""}` };
  const src = staticFile(`media/${scene.media}`);
  return scene.media.endsWith(".mp4") ? <OffthreadVideo src={src} muted style={style} /> : <Img src={src} style={style} />;
};

/* ---------- Thành phần nhỏ ---------- */
export const Sparkle = ({ x, y, s = 40, c = "#fff" }: { x: number; y: number; s?: number; c?: string }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" style={{ position: "absolute", left: x, top: y }}>
    <path d="M12 0 C12.6 7 17 11.4 24 12 C17 12.6 12.6 17 12 24 C11.4 17 7 12.6 0 12 C7 11.4 11.4 7 12 0Z" fill={c} />
  </svg>
);

export const Starburst = ({ text, cx, cy, size = 250 }: { text: string; cx: number; cy: number; size?: number }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const pts: string[] = [];
  const n = 18;
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? size / 2 : size / 2 - 22;
    const a = (Math.PI * i) / n;
    pts.push(`${size / 2 + r * Math.cos(a)},${size / 2 + r * Math.sin(a)}`);
  }
  return (
    <div style={{ position: "absolute", left: cx - size / 2, top: cy - size / 2, width: size, height: size, transform: `rotate(-8deg) scale(${pop(frame, fps, 6)})` }}>
      <svg width={size} height={size} style={{ position: "absolute", left: 0, top: 0, filter: "drop-shadow(0 8px 0 rgba(27,20,64,.85))" }}>
        <polygon points={pts.join(" ")} fill={PINK} stroke="#fff" strokeWidth={6} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 900, fontSize: size * 0.2, color: "#fff", paddingTop: 6, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

export const ChromePill = ({ text, top, size = 40 }: { text: string; top: number; size?: number }) => (
  <div style={{ position: "absolute", left: SAFE.x1, width: SAFE.x2 - SAFE.x1, top, display: "flex", justifyContent: "center" }}>
    <div style={{ background: CHROME, border: "4px solid #fff", borderRadius: 60, padding: "10px 34px", fontFamily: BODY, fontWeight: 700, fontSize: size, color: NAVY, boxShadow: "0 6px 0 rgba(27,20,64,.8)", textAlign: "center" }}>{text}</div>
  </div>
);

const BigTitle = ({ text, top, size = 76 }: { text: string; top: number; size?: number }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", left: SAFE.x1, width: SAFE.x2 - SAFE.x1, top, textAlign: "center", transform: `scale(${pop(frame, fps)})`, opacity: fade(frame) }}>
      <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: size, lineHeight: 1.12, color: "#fff", whiteSpace: "pre-line", textShadow: `5px 6px 0 ${PINK}, 0 0 28px rgba(27,20,64,.45)` }}>{text}</div>
    </div>
  );
};

const Caption = ({ text }: { text: string }) => (
  <div style={{ position: "absolute", left: SAFE.x1 + 20, width: SAFE.x2 - SAFE.x1 - 40, top: SAFE.y2 - 176, height: 160, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
    <div style={{ background: "rgba(255,255,255,0.86)", border: `3px solid #fff`, borderRadius: 36, padding: "12px 28px", fontFamily: BODY, fontWeight: 700, fontSize: 42, lineHeight: 1.25, color: NAVY, textAlign: "center", textWrap: "balance" as any, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as any, overflow: "hidden", backdropFilter: "blur(6px)" }}>
      {text}
    </div>
  </div>
);

/* ---------- 1 cảnh ---------- */
const SceneView = ({ scene, dur, index, stamp }: { scene: Scene; dur: number; index: number; stamp: string }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const opacity = index === 0 ? 1 : interpolate(frame, [0, OVERLAP], [0, 1], { extrapolateRight: "clamp" });
  const k = scene.kind;
  const priceBlock = k === "deal" && (
    <div style={{ position: "absolute", left: SAFE.x1, width: SAFE.x2 - SAFE.x1, top: 930, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, transform: `scale(${pop(frame, fps, 4)})` }}>
      {scene.hidePrice ? (
        <div style={{ background: CHROME, border: "5px solid #fff", borderRadius: 70, padding: "20px 56px", fontFamily: HEAD, fontWeight: 800, fontSize: 50, color: NAVY, boxShadow: "0 8px 0 rgba(27,20,64,.85)", marginTop: 40 }}>{scene.hideLabel ?? "Xem giỏ hàng"}</div>
      ) : (
        <>
          <div style={{ background: "rgba(27,20,64,0.78)", borderRadius: 28, padding: "6px 30px 0", fontFamily: MONO, fontSize: 72, color: "#fff", textDecoration: "line-through", textDecorationThickness: 5, lineHeight: 1.1 }}>{scene.oldPrice}</div>
          <div style={{ background: LIME, border: "6px solid #fff", borderRadius: 80, padding: "10px 64px 4px", fontFamily: HEAD, fontWeight: 900, fontSize: 120, color: NAVY, boxShadow: "0 10px 0 rgba(27,20,64,.85)", lineHeight: 1.1 }}>{scene.newPrice}</div>
        </>
      )}
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity, backgroundColor: NAVY }}>
      {k === "cta" ? (
        <>
          <AbsoluteFill style={{ background: `linear-gradient(160deg, ${BLUE} 0%, #F9C6E4 55%, ${LIME} 140%)` }} />
          <div style={{ position: "absolute", left: SAFE.x1 + 30, top: 290, width: SAFE.x2 - SAFE.x1 - 60, height: 800, background: "#fff", padding: "22px 22px 90px", boxShadow: "0 14px 0 rgba(27,20,64,.85)", transform: `scale(${pop(frame, fps)})` }}>
            <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative" }}>
              <Img src={staticFile(`media/${scene.media}`)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: CCD_FILTER }} />
            </div>
            <div style={{ position: "absolute", right: 36, bottom: 24, fontFamily: MONO, fontSize: 56, color: STAMP }}>{stamp}</div>
          </div>
          <Sparkle x={SAFE.x1 + 10} y={260} s={60} c="#fff" />
          <Sparkle x={SAFE.x2 - 100} y={330} s={48} c={PINK} />
          <div style={{ position: "absolute", left: SAFE.x1, width: SAFE.x2 - SAFE.x1, top: 1150, display: "flex", justifyContent: "center", transform: `scale(${pop(frame, fps, 6)})` }}>
            <div style={{ background: PINK, color: "#fff", border: "6px solid #fff", borderRadius: 56, padding: "18px 40px 12px", fontFamily: HEAD, fontWeight: 900, fontSize: 52, lineHeight: 1.2, textAlign: "center", whiteSpace: "pre-line", boxShadow: "0 10px 0 rgba(27,20,64,.85)" }}>{scene.title}</div>
          </div>
        </>
      ) : (
        <>
          <Media scene={scene} dur={dur} blur={k === "list" ? 14 : k === "flash" ? 6 : 0} />
          {k === "hook" && <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(27,20,64,0.5) 0%, rgba(27,20,64,0) 40%)" }} />}
          {(k === "deal") && <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(27,20,64,0.35) 0%, rgba(27,20,64,0) 28%, rgba(27,20,64,0) 50%, rgba(27,20,64,0.4) 100%)" }} />}
          {(k === "list" || k === "flash") && <AbsoluteFill style={{ background: "rgba(255,230,245,0.28)" }} />}
        </>
      )}

      {/* HOOK */}
      {k === "hook" && scene.title && <BigTitle text={scene.title} top={320} size={74} />}
      {k === "hook" && scene.sub && <ChromePill text={scene.sub} top={650} />}
      {k === "hook" && scene.off && <Starburst text={scene.off} cx={690} cy={930} />}

      {/* DEAL */}
      {k === "deal" && (
        <>
          <div style={{ position: "absolute", left: SAFE.x1 + 60, top: 300, background: CHROME, border: "4px solid #fff", borderRadius: 40, padding: "4px 30px 0", fontFamily: MONO, fontSize: 60, color: NAVY, boxShadow: "0 5px 0 rgba(27,20,64,.8)", opacity: fade(frame) }}>DEAL {String(scene.rank ?? 1).padStart(2, "0")}</div>
          <div style={{ position: "absolute", left: SAFE.x1, width: SAFE.x2 - SAFE.x1, top: 390, display: "flex", justifyContent: "center", opacity: fade(frame, 2) }}><div style={{ background: "rgba(27,20,64,0.62)", borderRadius: 36, padding: "12px 32px 8px", textAlign: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 42, lineHeight: 1.15, color: "#fff", maxWidth: 680 }}>{scene.name}</div></div>
          {scene.off && !scene.hidePrice && <Starburst text={scene.off} cx={720} cy={720} size={220} />}
          {priceBlock}
          <Sparkle x={SAFE.x1 + 50} y={800} s={54} />
          <Sparkle x={SAFE.x2 - 130} y={1100} s={38} c={LIME} />
        </>
      )}

      {/* LIST */}
      {k === "list" && (
        <div style={{ position: "absolute", left: SAFE.x1, top: 300, width: SAFE.x2 - SAFE.x1, background: "rgba(255,255,255,0.84)", border: "5px solid #fff", borderRadius: 48, padding: "34px 30px 24px", boxShadow: "0 12px 0 rgba(27,20,64,.85)", backdropFilter: "blur(8px)" }}>
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 52, color: NAVY, textAlign: "center", lineHeight: 1.15, marginBottom: 18 }}>{scene.title}</div>
          {(scene.items ?? []).slice(0, 4).map((it, i) => {
            const t = fade(frame, 8 + i * 5);
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, padding: "16px 0", borderTop: i ? "3px dashed rgba(27,20,64,.25)" : "none", opacity: t, transform: `translateY(${(1 - t) * 18}px)` }}>
                <div style={{ flex: "0 0 84px", height: 84, borderRadius: 42, background: i === 0 ? PINK : i === 1 ? BLUE : LIME, border: "5px solid #fff", boxShadow: "0 5px 0 rgba(27,20,64,.8)", color: i === 2 ? NAVY : "#fff", fontFamily: HEAD, fontWeight: 900, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 4 }}>{i + 1}</div>
                <div style={{ flex: 1, fontFamily: BODY, fontWeight: 700, fontSize: 38, lineHeight: 1.2, color: NAVY }}>{it.name}</div>
                {it.price && (
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 44, color: PINK, lineHeight: 1.1 }}>{it.price}</div>
                    {it.old && <div style={{ fontFamily: MONO, fontSize: 40, color: "rgba(27,20,64,.55)", textDecoration: "line-through", lineHeight: 1 }}>{it.old}</div>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* FLASH */}
      {k === "flash" && (
        <>
          <ChromePill text={scene.label ?? "Deal kết thúc lúc"} top={430} size={44} />
          <div style={{ position: "absolute", left: SAFE.x1, width: SAFE.x2 - SAFE.x1, top: 560, textAlign: "center", fontFamily: MONO, fontSize: 300, lineHeight: 1, color: "#fff", textShadow: `0 0 30px ${PINK}, 6px 6px 0 ${PINK}`, transform: `scale(${pop(frame, fps, 3)})` }}>{scene.time}</div>
          <Sparkle x={SAFE.x1 + 20} y={560} s={64} />
          <Sparkle x={SAFE.x2 - 100} y={880} s={50} c={LIME} />
        </>
      )}

      {scene.caption && (k === "hook" || k === "deal" || k === "flash") && <Caption text={scene.caption} />}
      <CcdOverlay stamp={stamp} />
    </AbsoluteFill>
  );
};

/* ---------- Template chính ---------- */
export const Y2KDealTemplate: React.FC<TemplateProps> = ({ scenes, stamp, voiceSrc, showSafeZone }) => {
  useFonts();
  const { fps } = useVideoConfig();
  let start = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      {scenes.map((s, i) => {
        const dur = sceneFrames(s, fps);
        const from = start; start += dur;
        const extra = i < scenes.length - 1 ? OVERLAP : 0;
        return (
          <Sequence key={i} from={from} durationInFrames={dur + extra} layout="none">
            <SceneView scene={s} dur={dur + extra} index={i} stamp={stamp} />
          </Sequence>
        );
      })}
      {voiceSrc && <Audio src={staticFile(voiceSrc)} />}
      {showSafeZone && <div style={{ position: "absolute", left: SAFE.x1, top: SAFE.y1, width: SAFE.x2 - SAFE.x1, height: SAFE.y2 - SAFE.y1, border: "4px dashed red", boxSizing: "border-box", pointerEvents: "none" }} />}
    </AbsoluteFill>
  );
};
