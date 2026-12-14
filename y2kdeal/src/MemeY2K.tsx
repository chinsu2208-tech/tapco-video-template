import React from "react";
import { AbsoluteFill, Audio, Img, Loop, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, CCD_FILTER, CcdOverlay, HEAD, MONO, Sparkle, useFonts } from "./Template";
import { BLUE, CHROME, LIME, NAVY, PINK, SAFE, STAMP } from "./theme";

/**
 * Template VD06 — video meme Y2K (kênh tapyclassy, 3 video/đêm).
 * Dùng CÙNG kiểu spec với MemeVideo (voice, caps theo giây, scenes theo giây) nên pipeline hiện có sinh spec được cho cả 2 style.
 * Khác MemeVideo: không sticker nổ/thẻ nghiêng/punch; style Y2K CCD, cross-dissolve mềm, chữ nằm trong vùng an toàn x130–850, y220–1380.
 */
export type MemeSticker = { type: "burst" | "heart" | "star" | "arrow" | "sparkle" | "tag"; x: number; y: number; size?: number; rot?: number; text?: string; t0?: number; color?: string };
export type MemeScene = {
  s: number; e: number;
  bg?: "pink" | "lime" | "blue" | "yellow" | "violet" | "orange";
  photo?: string;                       // media/xxx.jpg hoặc .mp4 (9:16)
  mode?: "full" | "card" | "none";      // card = polaroid thẳng (không nghiêng)
  title?: string[]; titleY?: number; titleSize?: number;
  list?: string[]; listY?: number;
  note?: string;
  stickers?: MemeSticker[];
  review?: { stars?: number; text: string; src?: string; y?: number };   // chỉ dùng review thật, nguyên văn
  qa?: { user?: string; q: string; a: string; y?: number };               // chỉ dùng comment thật đã lọc
};
export type MemeSpec = { voice?: string; caps: [number, number, string][]; scenes: MemeScene[]; day?: number; total?: number };
export type MemeY2KProps = { code: string; stamp: string; spec: MemeSpec; showSafeZone?: boolean };

export const specSeconds = (spec: MemeSpec) => Math.max(...spec.scenes.map((s) => s.e), ...spec.caps.map((c) => c[1]));
export const specFrames = (spec: MemeSpec, fps: number) => Math.ceil(specSeconds(spec) * fps);

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (p: number) => 1 - Math.pow(1 - clamp(p), 3);
const W_SAFE = SAFE.x2 - SAFE.x1;

const BG: Record<string, [string, string]> = {
  pink: ["#FFB3D9", "#FF7CBF"], lime: ["#EAFF9E", "#C6F135"], blue: ["#B7E6FF", "#7FD0FF"],
  yellow: ["#FFF3B0", "#FFD76A"], violet: ["#E0D0FF", "#B59BE3"], orange: ["#FFD9B8", "#FF9A6A"],
};

const Media: React.FC<{ src: string; style?: React.CSSProperties }> = ({ src, style }) => {
  const st: React.CSSProperties = { objectFit: "cover", filter: CCD_FILTER, ...style };
  return /\.(mp4|mov)$/i.test(src)
    ? <Loop durationInFrames={150}><OffthreadVideo src={staticFile(src)} muted style={st} /></Loop>
    : <Img src={staticFile(src)} style={st} />;
};

const Title: React.FC<{ lines: string[]; y: number; size?: number; t: number; t0: number }> = ({ lines, y, size, t, t0 }) => {
  const longest = Math.max(...lines.map((l) => l.length));
  const fit = Math.floor(680 / (Math.max(longest, 6) * 0.7));
  const fs = Math.min(size ?? 76, fit);
  const k = ease((t - t0) / 0.35);
  if (k <= 0) return null;
  return (
    <div style={{ position: "absolute", left: SAFE.x1, width: W_SAFE, top: y - (lines.length * fs * 1.14) / 2, textAlign: "center", opacity: k, transform: `scale(${0.9 + 0.1 * k})` }}>
      {lines.map((l, i) => (
        <div key={i} style={{ fontFamily: HEAD, fontWeight: 900, fontSize: fs, lineHeight: 1.14, color: "#fff", textShadow: `5px 6px 0 ${PINK}, 0 0 14px rgba(27,20,64,.55), 0 0 30px rgba(27,20,64,.35)`, whiteSpace: "nowrap" }}>{l}</div>
      ))}
    </div>
  );
};

const Pill: React.FC<{ text: string; n?: number; k: number }> = ({ text, n, k }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: k, transform: `translateY(${(1 - k) * 16}px)`, background: CHROME, border: "4px solid #fff", borderRadius: 50, padding: "6px 28px 6px 10px", boxShadow: "0 6px 0 rgba(27,20,64,.8)", marginBottom: 12 }}>
    {n !== undefined && <div style={{ flex: "0 0 52px", height: 52, borderRadius: 26, background: PINK, color: "#fff", fontFamily: HEAD, fontWeight: 900, fontSize: 28, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 3 }}>{n}</div>}
    <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 34, color: NAVY, lineHeight: 1.15 }}>{text}</div>
  </div>
);

const Stars: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ display: "flex", gap: 6 }}>
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width={46} height={46} viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" fill={i < n ? "#FFC83D" : "#E6E0F2"} stroke="#fff" strokeWidth={1.4} /></svg>
    ))}
  </div>
);

const Sticker: React.FC<{ st: MemeSticker; t: number; t0: number }> = ({ st, t, t0 }) => {
  const k = ease((t - (st.t0 ?? t0) - 0.2) / 0.35);
  if (k <= 0) return null;
  const size = st.size ?? 90;
  const x = clamp(st.x - size / 2, SAFE.x1, SAFE.x2 - size);
  const y = clamp(st.y - size / 2, SAFE.y1 + 70, SAFE.y2 - size);
  const c = st.color ?? (st.type === "star" ? LIME : st.type === "heart" ? PINK : "#fff");
  const base: React.CSSProperties = { position: "absolute", left: x, top: y, transform: `scale(${k})` };
  if (st.type === "tag") return <div style={{ ...base, left: SAFE.x1 + 40, background: CHROME, border: "4px solid #fff", borderRadius: 40, padding: "6px 26px", fontFamily: BODY, fontWeight: 700, fontSize: 34, color: NAVY, boxShadow: "0 5px 0 rgba(27,20,64,.8)" }}>{st.text}</div>;
  if (st.type === "burst") return <div style={{ ...base, width: size, height: size, borderRadius: "50%", background: PINK, border: "5px solid #fff", boxShadow: "0 7px 0 rgba(27,20,64,.85)", color: "#fff", fontFamily: HEAD, fontWeight: 900, fontSize: size * 0.24, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>{st.text}</div>;
  if (st.type === "heart") return <svg style={base} width={size} height={size} viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.3 3 5 6.2 5c2 0 3.5 1.1 5.8 3.4C14.3 6.1 15.8 5 17.8 5 21 5 23.1 8.3 21.6 11.8 19.5 16.4 12 21 12 21z" fill={c} stroke="#fff" strokeWidth={1.4} /></svg>;
  if (st.type === "arrow") return null; // Y2K không dùng mũi tên
  return <div style={base}><Sparkle x={0} y={0} s={size} c={c} /></div>;
};

const Caption: React.FC<{ text: string; p: number }> = ({ text, p }) => {
  const words = text.split(" ");
  const active = Math.min(words.length - 1, Math.floor(p * words.length));
  return (
    <div style={{ position: "absolute", left: SAFE.x1 + 10, width: W_SAFE - 20, top: SAFE.y2 - 176, height: 160, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div style={{ background: "rgba(255,255,255,0.88)", border: "3px solid #fff", borderRadius: 34, padding: "12px 24px", fontFamily: BODY, fontWeight: 700, fontSize: text.length > 44 ? 36 : 42, lineHeight: 1.3, color: NAVY, textAlign: "center", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as any, overflow: "hidden", backdropFilter: "blur(6px)" }}>
        {words.map((w, i) => (
          <span key={i} style={{ background: i === active ? LIME : "transparent", borderRadius: 10, padding: "0 6px", opacity: i > active ? 0.55 : 1 }}>{w} </span>
        ))}
      </div>
    </div>
  );
};

const SceneView: React.FC<{ sc: MemeScene; t: number }> = ({ sc, t }) => {
  const [c1, c2] = BG[sc.bg ?? "pink"];
  const fade = Math.min(clamp((t - (sc.s - 0.15)) / 0.3), clamp((sc.e + 0.15 - t) / 0.3));
  if (fade <= 0) return null;
  const lt = t - sc.s;
  const mode = sc.mode ?? (sc.photo ? "full" : "none");
  const photo = sc.photo;
  const titleY = sc.titleY ?? 430;
  const lines = sc.list ?? [];
  const listY = sc.listY ?? (mode === "card" ? 930 : 860);
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <AbsoluteFill style={{ background: `linear-gradient(160deg, ${c1} 0%, ${c2} 100%)` }} />
      {mode === "none" && (
        <>
          <Sparkle x={SAFE.x1 + 30} y={380} s={120} c="#fff" />
          <Sparkle x={SAFE.x2 - 170} y={900} s={90} c="#fff" />
          <Sparkle x={SAFE.x1 + 100} y={1000} s={56} c={PINK} />
        </>
      )}
      {mode === "full" && photo && (
        <>
          <Media src={photo} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", transform: `scale(${1 + 0.05 * clamp(lt / (sc.e - sc.s))})` }} />
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(27,20,64,0.45) 0%, rgba(27,20,64,0) 38%, rgba(27,20,64,0) 62%, rgba(27,20,64,0.35) 100%)" }} />
        </>
      )}
      {mode === "card" && photo && (
        <div style={{ position: "absolute", left: SAFE.x1 + 50, top: 400, width: W_SAFE - 100, height: 480, background: "#fff", padding: "18px 18px 64px", boxShadow: "0 12px 0 rgba(27,20,64,.85)" }}>
          <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative" }}><Media src={photo} style={{ width: "100%", height: "100%" }} /></div>
        </div>
      )}
      {sc.title && <Title lines={sc.title} y={titleY} size={sc.titleSize} t={lt} t0={0.05} />}
      {lines.length > 0 && (
        <div style={{ position: "absolute", left: SAFE.x1 + 20, width: W_SAFE - 40, top: listY }}>
          {lines.map((l, i) => <Pill key={i} text={l} n={i + 1} k={ease((lt - 0.5 - i * 0.35) / 0.3)} />)}
        </div>
      )}
      {sc.review && (
        <div style={{ position: "absolute", left: SAFE.x1 + 10, width: W_SAFE - 20, top: sc.review.y ?? 700, background: "rgba(255,255,255,0.94)", border: "5px solid #fff", borderRadius: 40, padding: "22px 28px", boxShadow: "0 10px 0 rgba(27,20,64,.85)", opacity: ease((lt - 0.4) / 0.3) }}>
          <Stars n={sc.review.stars ?? 5} />
          <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 34, lineHeight: 1.3, color: NAVY, marginTop: 8 }}>{sc.review.text}</div>
          {sc.review.src && <div style={{ fontFamily: MONO, fontSize: 36, color: "rgba(27,20,64,.6)", marginTop: 6 }}>{sc.review.src}</div>}
        </div>
      )}
      {sc.qa && (
        <div style={{ position: "absolute", left: SAFE.x1 + 10, width: W_SAFE - 20, top: sc.qa.y ?? 650 }}>
          <div style={{ opacity: ease((lt - 0.4) / 0.3), width: "84%", background: BLUE, border: "4px solid #fff", borderRadius: 34, borderBottomLeftRadius: 8, padding: "14px 22px", boxShadow: "0 6px 0 rgba(27,20,64,.8)", marginBottom: 18 }}>
            {sc.qa.user && <div style={{ fontFamily: MONO, fontSize: 34, color: NAVY, opacity: 0.7 }}>{sc.qa.user}</div>}
            <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 34, lineHeight: 1.25, color: NAVY }}>{sc.qa.q}</div>
          </div>
          <div style={{ opacity: ease((lt - 1.2) / 0.3), width: "84%", marginLeft: "16%", background: PINK, border: "4px solid #fff", borderRadius: 34, borderBottomRightRadius: 8, padding: "14px 22px", boxShadow: "0 6px 0 rgba(27,20,64,.8)" }}>
            <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 34, lineHeight: 1.25, color: "#fff" }}>{sc.qa.a}</div>
          </div>
        </div>
      )}
      {sc.note && (
        <div style={{ position: "absolute", left: SAFE.x1, width: W_SAFE, top: 1100, display: "flex", justifyContent: "center", opacity: ease((lt - 0.8) / 0.3) }}>
          <div style={{ background: CHROME, border: "4px solid #fff", borderRadius: 50, padding: "8px 30px", fontFamily: BODY, fontWeight: 700, fontSize: 34, color: NAVY, boxShadow: "0 6px 0 rgba(27,20,64,.8)" }}>{sc.note}</div>
        </div>
      )}
      {(sc.stickers ?? []).map((st, i) => <Sticker key={i} st={st} t={t} t0={sc.s} />)}
    </AbsoluteFill>
  );
};

export const MemeY2K: React.FC<MemeY2KProps> = ({ spec, stamp, showSafeZone }) => {
  useFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cap = spec.caps.find(([a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{ backgroundColor: NAVY }}>
      {spec.scenes.map((sc, i) => <SceneView key={i} sc={sc} t={t} />)}
      {spec.day !== undefined && (
        <div style={{ position: "absolute", left: SAFE.x1, width: W_SAFE, top: SAFE.y1 + 66, display: "flex", justifyContent: "center" }}>
          <div style={{ background: CHROME, border: "4px solid #fff", borderRadius: 40, padding: "2px 28px 0", fontFamily: MONO, fontSize: 54, color: NAVY, boxShadow: "0 5px 0 rgba(27,20,64,.8)" }}>NGÀY {spec.day}/{spec.total ?? 100}</div>
        </div>
      )}
      {cap && <Caption text={cap[2]} p={(t - cap[0]) / Math.max(cap[1] - cap[0], 0.01)} />}
      <CcdOverlay stamp={stamp} />
      {spec.voice && <Audio src={staticFile(spec.voice)} />}
      {showSafeZone && <div style={{ position: "absolute", left: SAFE.x1, top: SAFE.y1, width: W_SAFE, height: SAFE.y2 - SAFE.y1, border: "4px dashed red", boxSizing: "border-box", pointerEvents: "none" }} />}
    </AbsoluteFill>
  );
};
