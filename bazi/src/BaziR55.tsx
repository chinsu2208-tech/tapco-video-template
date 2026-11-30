import React from 'react';
import {P, H, L, Page, A, Pop, TT, Lbl, Head, Person, Tag, Coin, Calendar, Seal, Umbrella, Shield, Block, Bolt, TermCard, CommentBar, ArrowDown, NotDestiny, Shell, SP, Sc, totalFrames} from './BaziKit';
import {GZ, Note, House, Heart} from './BaziR14';
import {Battery} from './BaziR17';
import {Scale} from './BaziR23';
import cap from './capR55.json';

// ====== Dòng 55 · 1997 Đinh Sửu, muốn lo cho bố mẹ mà thấy chưa đủ sức · Ấn & Tài · 9 cảnh ======
// Can chi 1997 Đinh Sửu lấy từ bảng STEM/BR. Không có lá số thật; cân Ấn/Tài là minh hoạ. Mốc: src/capR55.json (align_dp)
export const R55_TOTAL = totalFrames(50.81);

// 1. HOOK 0–6.15 · muốn lo cho bố mẹ, thấy chưa đủ sức
const S1: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={0.05} note="Sinh năm 1997" text="Chưa đủ sức" size={125} />
    <g filter="url(#wob)">
      <Pop t={t} at={0.6} x={250} y={860} s={0.6} r={-3}><GZ can="Đinh" chi="Sửu" year="1997" /></Pop>
      <Note t={t} at={1.0} x={250} y={1050} size={26}>năm bát tự tính từ Lập xuân</Note>
      <Pop t={t} at={2.6} x={660} y={800} s={0.9}><House /></Pop>
      <Pop t={t} at={3.0} x={660} y={1220} s={1.25}><Person c={P.blue} mood="flat" /></Pop>
      <Pop t={t} at={4.6} x={330} y={1300}><Battery k={0.25} /></Pop>
    </g>
  </g>
);

// 2. ĐIỀU ÍT NGƯỜI ĐỂ Ý · ĐÓ LÀ ẤN 6.15–11.34
const S2: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={6.2} note="Ít người để ý" text="Đó là Ấn" size={145} />
    <g filter="url(#wob)">
      <TermCard t={t} at={10.25} x={330} y={960} vi="Ấn" han="印" fill={P.silver} r={-3} w={300} />
      <Pop t={t} at={10.6} x={700} y={960} s={1.2}><Seal ch="印" /></Pop>
      <Note t={t} at={10.8} x={480} y={1220} size={28}>một nhóm trong mười thần</Note>
    </g>
  </g>
);

// 3. ẤN = CHA MẸ · CHE CHỞ · CHỖ DỰA 11.34–17.20
const S3: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.mint} />
    <Head t={t} at={11.4} note="Trong bát tự, Ấn là" text="Chỗ dựa" size={140} />
    <g filter="url(#wob)">
      <Pop t={t} at={12.7} x={330} y={1180} s={1.25}><Person c={P.peach} mood="smile" /></Pop>
      <Pop t={t} at={12.9} x={500} y={1180} s={1.25}><Person c={P.silver} mood="smile" /></Pop>
      <Lbl at={13.4} t={t} x={415} y={1390} w={260} fill={P.yellow} r={-1} size={34}>cha mẹ</Lbl>
      <Pop t={t} at={14.6} x={420} y={760} s={1.1}><Umbrella c={P.coral} /></Pop>
      <Pop t={t} at={15.9} x={760} y={1060}><Shield /></Pop>
      <Lbl at={16.2} t={t} x={760} y={1260} w={240} fill={P.white} r={2} size={30}>tinh thần</Lbl>
    </g>
  </g>
);

// 4. GẦN BA MƯƠI · BỐ MẸ GIÀ ĐI · ẤN BỊ ĐÁNH ĐỘNG 17.20–24.06
const S4: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={17.25} note="Khi gần ba mươi" text="Bố mẹ già đi" size={118} />
    <g filter="url(#wob)">
      <Pop t={t} at={17.5} x={240} y={820} r={-4}><Calendar label="~30 tuổi" /></Pop>
      <Pop t={t} at={20.0} x={560} y={1160} s={1.15}><Person c={P.silver} mood="flat" /></Pop>
      <Pop t={t} at={20.2} x={730} y={1160} s={1.15}><Person c={P.silver} mood="flat" /></Pop>
      <Pop t={t} at={22.4} x={250} y={1200} s={1.2}><Heart /></Pop>
      <Pop t={t} at={22.7} x={330} y={1060} s={0.45}><Bolt /></Pop>
      <Lbl at={23.0} t={t} x={300} y={1390} w={320} fill={P.white} r={-1} size={32}>Ấn bị đánh động</Lbl>
    </g>
  </g>
);

// 5. TRÁCH NHIỆM LÊN TIẾNG TRƯỚC KHI TÀI KỊP VỮNG 24.06–31.22
const S5: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={24.1} note="Trách nhiệm đến trước" text="Tài chưa vững" size={118} />
    <g filter="url(#wob)">
      <Pop t={t} at={24.4} x={480} y={930} s={0.9}><Scale k={-A(t, 25.4, 1.2)} /></Pop>
      <Pop t={t} at={25.0} x={300} y={1110} s={0.85}><Tag w={260} h={84} fill={P.peach}><TT size={34} y={12}>trách nhiệm</TT></Tag></Pop>
      <TermCard t={t} at={26.9} x={680} y={1210} vi="Tài" han="財" fill={P.yellow} r={3} w={220} />
      <Pop t={t} at={28.2} x={660} y={900} s={0.7}><Coin r={50} /></Pop>
      <Note t={t} at={28.4} x={480} y={1450} size={26}>Tài · nguồn thu · minh hoạ, không phải lá số thật</Note>
    </g>
  </g>
);

// 6. CHO ĐI NHIỀU HƠN KHI CÒN ĐANG XÂY NỀN 31.22–34.84
const S6: React.FC<SP> = ({t}) => {
  const out = A(t, 33.0, 0.9);
  return (
    <g>
      <Page tint={P.peach} />
      <Head t={t} at={31.27} note="Nói đơn giản hơn" text="Đang xây nền" size={122} />
      <g filter="url(#wob)">
        <Pop t={t} at={32.0} x={300} y={1080} s={1.2}><Person c={P.blue} mood="talk" /></Pop>
        {out > 0.01 && [0, 1, 2].map((i) => (
          <g key={i} opacity={1 - out * 0.3} transform={`translate(${380 + 320 * out} ${900 + i * 90 - 60 * out})`}><Coin r={34} /></g>
        ))}
        <Pop t={t} at={33.2} x={720} y={760} s={1.1}><Heart /></Pop>
        <Pop t={t} at={34.0} x={480} y={1340} s={0.9}><Block w={460} h={130} txt="nền còn đang xây" /></Pop>
      </g>
    </g>
  );
};

// 7. ĐẠI VẬN 10 NĂM · LƯU NIÊN · MỘT GIAI ĐOẠN 34.84–42.54
const S7: React.FC<SP> = ({t}) => {
  const run = A(t, 35.4, 1.6);
  return (
    <g>
      <Page tint={P.mint} />
      <Head t={t} at={34.9} note="Áp lực này là" text="Một giai đoạn" size={122} />
      <g filter="url(#wob)">
        {run > 0.01 && <path d={`M140 900 H${140 + 680 * run}`} stroke={P.navy} strokeWidth={8} strokeLinecap="round" />}
        {[0, 1, 2].map((i) => (
          <Pop key={i} t={t} at={35.6 + i * 0.4} x={250 + i * 230} y={820}><Tag w={200} h={84} fill={[P.yellow, P.coral, P.blue][i]}><TT size={32} y={11}>10 năm</TT></Tag></Pop>
        ))}
        <Lbl at={36.2} t={t} x={480} y={720} w={260} fill={P.white} r={-1} size={32}>đại vận</Lbl>
        {Array.from({length: 10}).map((_, i) => (
          <g key={i} opacity={A(t, 37.3 + i * 0.12, 0.3)}><circle cx={160 + i * 72} cy={1020} r={20} fill={i === 4 ? P.red : P.white} {...L} strokeWidth={4} /></g>
        ))}
        <Lbl at={37.6} t={t} x={480} y={1110} w={480} fill={P.peach} r={1} size={30}>lưu niên mỗi năm một khác</Lbl>
        <Pop t={t} at={39.6} x={480} y={1290}><Tag w={520} h={96} fill={P.yellow}><TT size={38} y={13}>giai đoạn, không cố định</TT></Tag></Pop>
        <Note t={t} at={40.0} x={480} y={1410} size={26}>trục minh hoạ · không phải đại vận thật</Note>
      </g>
    </g>
  );
};

// 8. KHÔNG PHẢI SỐ PHẬN 42.54–46.62
const S8: React.FC<SP> = ({t}) => <NotDestiny t={t} s={42.54} strikeAt={43.5} gearAt={44.7} okAt={45.1} tint={P.peach} />;

// 9. CTA 46.62–hết
const S9: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={46.7} note="Sinh năm 1997 nào" text="Điểm danh nhé" size={125} />
    <g filter="url(#wob)">
      <Pop t={t} at={46.9} x={270} y={860} s={0.62} r={-3}><GZ can="Đinh" chi="Sửu" year="1997" /></Pop>
      <Pop t={t} at={47.4} x={640} y={960} s={1.3}><Person c={P.blue} mood="smile" /></Pop>
      <CommentBar t={t} at={48.2} text="1997 · điểm danh" y={1110} dur={1.2} />
      <Lbl at={49.4} t={t} x={480} y={1270} w={400} fill={P.mint} r={-1} size={38}>ở phần bình luận</Lbl>
      <ArrowDown t={t} at={49.6} x={480} y={1330} />
    </g>
  </g>
);

const SCENES: Sc[] = [
  {s: 0, e: 6.15, C: S1}, {s: 6.15, e: 11.34, C: S2}, {s: 11.34, e: 17.2, C: S3}, {s: 17.2, e: 24.06, C: S4},
  {s: 24.06, e: 31.22, C: S5}, {s: 31.22, e: 34.84, C: S6}, {s: 34.84, e: 42.54, C: S7}, {s: 42.54, e: 46.62, C: S8},
  {s: 46.62, e: 51.21, C: S9},
];

export const BaziR55: React.FC<{guide?: boolean}> = ({guide = false}) => <Shell guide={guide} voice="r55.mp3" phrases={cap.phrases} scenes={SCENES} />;
