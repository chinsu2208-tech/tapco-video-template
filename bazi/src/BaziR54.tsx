import React from 'react';
import {P, H, L, CJK, Page, A, Pop, TT, Lbl, Head, Person, Tag, Coin, Briefcase, Gear, TermCard, CommentBar, ArrowDown, NotDestiny, Shell, SP, Sc, totalFrames} from './BaziKit';
import {STEM, BR, EC} from './BaziHand';
import {Note, Heart} from './BaziR14';
import {LaSo} from './BaziR49';
import cap from './capR54.json';

// ====== Dòng 54 · Tàng can – lớp ẩn trong địa chi · 9 cảnh ======
// Địa chi/thiên can lấy từ bảng STEM/BR. Ví dụ tàng can: Dần (Giáp, Bính, Mậu), Mão (Ất) — bảng tàng can phổ biến.
// Không có lá số thật. Mốc: src/capR54.json (align_dp)
export const R54_TOTAL = totalFrames(43.75);

// ô địa chi mở nắp, lộ các thiên can ẩn
const ChiBox: React.FC<{t: number; at: number; chi: string; hidden: string[]}> = ({t, at, chi, hidden}) => {
  const [z, e] = BR[chi];
  const open = A(t, at, 0.6);
  const w = 120 * hidden.length + 40;
  return (
    <g>
      {hidden.map((c, i) => {
        const [cz, ce] = STEM[c];
        const k = A(t, at + 0.4 + i * 0.35, 0.4);
        return (
          <g key={c} opacity={k} transform={`translate(${(i - (hidden.length - 1) / 2) * 130} ${-190 - 110 * k})`}>
            <rect x={-52} y={-60} width={104} height={110} rx={14} fill={EC[ce]} {...L} strokeWidth={5} />
            <text y={6} textAnchor="middle" fontFamily={CJK} fontWeight={700} fontSize={52} fill={P.navy}>{cz}</text>
            <text y={40} textAnchor="middle" fontFamily={H} fontWeight={700} fontSize={24} fill={P.navy}>{c}</text>
          </g>
        );
      })}
      <rect x={-Math.max(w, 220) / 2} y={-110} width={Math.max(w, 220)} height={220} rx={20} fill={EC[e]} {...L} />
      <text y={20} textAnchor="middle" fontFamily={CJK} fontWeight={700} fontSize={100} fill={P.navy}>{z}</text>
      <text y={84} textAnchor="middle" fontFamily={H} fontWeight={700} fontSize={32} fill={P.navy}>{chi} · {e}</text>
      <g opacity={1 - open} transform={`rotate(${-28 * open} ${-Math.max(w, 220) / 2} -110)`}>
        <rect x={-Math.max(w, 220) / 2 - 10} y={-140} width={Math.max(w, 220) + 20} height={34} rx={12} fill={P.cream} {...L} strokeWidth={5} />
      </g>
    </g>
  );
};
// người + các vòng tầng bên trong
const Layers: React.FC<{k: number}> = ({k}) => (
  <g>
    {[P.blue, P.mint, P.yellow].map((c, i) => (
      <circle key={i} r={(240 - i * 70) * Math.min(1, k * 3 - i)} fill={c} {...L} opacity={k * 3 - i > 0 ? 1 : 0} />
    ))}
  </g>
);

// 1. HOOK 0–4.05 · đọc lá số mà chưa khớp
const S1: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={0.05} note="Đọc lá số mà" text="Chưa khớp" size={135} />
    <g filter="url(#wob)">
      <Pop t={t} at={0.6} x={300} y={900} s={0.95} r={-4}><LaSo /></Pop>
      <Pop t={t} at={1.2} x={660} y={1180} s={1.25}><Person c={P.blue} mood="flat" /></Pop>
      <Pop t={t} at={2.6} x={680} y={760}><Tag w={160} h={130} fill={P.yellow}><TT size={90} y={30}>?</TT></Tag></Pop>
      <Note t={t} at={1.0} x={300} y={1150} size={26}>khung minh hoạ</Note>
    </g>
  </g>
);

// 2. THỨ ÍT NGƯỜI ĐỂ Ý · TÀNG CAN 4.05–8.17
const S2: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={4.1} note="Thứ ít người để ý" text="Tàng can" size={145} />
    <g filter="url(#wob)">
      <TermCard t={t} at={6.85} x={480} y={960} vi="Tàng can" han="藏干" fill={P.silver} r={-2} w={360} />
      <Lbl at={7.3} t={t} x={480} y={1220} w={400} fill={P.yellow} r={1} size={34}>can ẩn trong địa chi</Lbl>
    </g>
  </g>
);

// 3. MỖI ĐỊA CHI GIẤU 1–3 THIÊN CAN 8.17–14.88
const S3: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.mint} />
    <Head t={t} at={8.22} note="Mỗi địa chi" text="Giấu thiên can" size={122} />
    <g filter="url(#wob)">
      <Pop t={t} at={9.7} x={330} y={1060} s={0.9}><ChiBox t={t} at={12.2} chi="Dần" hidden={['Giáp', 'Bính', 'Mậu']} /></Pop>
      <Pop t={t} at={10.4} x={740} y={1060} s={0.9}><ChiBox t={t} at={13.0} chi="Mão" hidden={['Ất']} /></Pop>
      <Lbl at={13.6} t={t} x={480} y={1330} w={420} fill={P.yellow} r={-1} size={36}>1 đến 3 can ẩn</Lbl>
      <Note t={t} at={13.8} x={480} y={1430} size={26}>ví dụ theo bảng tàng can phổ biến</Note>
    </g>
  </g>
);

// 4. NGOÀI MỘT KIỂU · TRONG NHIỀU TẦNG 14.88–18.51
const S4: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={14.93} note="Giống một người" text="Nhiều tầng" size={140} />
    <g filter="url(#wob)">
      <g transform="translate(480 1000)"><Layers k={A(t, 16.8, 1.4)} /></g>
      <Pop t={t} at={15.2} x={480} y={1060} s={1.2}><Person c={P.coral} mood="smile" /></Pop>
      <Pop t={t} at={15.6} x={230} y={720} r={-3}><Tag w={220} h={84} fill={P.white}><TT size={34} y={12}>bên ngoài</TT></Tag></Pop>
      <Pop t={t} at={17.2} x={730} y={1330} r={3}><Tag w={220} h={84} fill={P.mint}><TT size={34} y={12}>bên trong</TT></Tag></Pop>
    </g>
  </g>
);

// 5. PHẦN NHÌN THẤY CHỈ LÀ LỚP NGOÀI 18.51–23.33
const S5: React.FC<SP> = ({t}) => {
  const lift = A(t, 21.5, 0.8);
  return (
    <g>
      <Page tint={P.sky} />
      <Head t={t} at={18.56} note="Cùng một lá số" text="Lớp ngoài" size={140} />
      <g filter="url(#wob)">
        <Pop t={t} at={19.6} x={480} y={1060} s={0.9}>
          <g>
            <rect x={-250} y={-150} width={500} height={300} rx={22} fill={P.silver} {...L} strokeDasharray="18 14" />
            <TT size={38} y={14}>lớp ẩn · tàng can</TT>
          </g>
        </Pop>
        <Pop t={t} at={19.2} x={480 - 40 * lift} y={1060 - 320 * lift} s={0.9} r={-5 * lift}>
          <g>
            <rect x={-260} y={-160} width={520} height={320} rx={22} fill={P.white} {...L} />
            <TT size={42} y={-40}>phần nhìn thấy</TT>
            {[0, 1, 2, 3].map((i) => <rect key={i} x={-190 + i * 100} y={10} width={80} height={110} rx={10} fill={[P.yellow, P.mint, P.coral, P.blue][i]} {...L} strokeWidth={4} />)}
          </g>
        </Pop>
        <Note t={t} at={22.0} x={480} y={1290} size={26}>khung minh hoạ · không phải lá số thật</Note>
      </g>
    </g>
  );
};

// 6. CÔNG VIỆC · ĐIỀM TĨNH NGOÀI, TOAN TÍNH TRONG 23.33–28.16
const S6: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={23.38} note="Trong công việc" text="Điềm tĩnh" size={140} />
    <g filter="url(#wob)">
      <Pop t={t} at={23.6} x={250} y={1220} s={0.65}><Briefcase /></Pop>
      <Pop t={t} at={24.8} x={560} y={1200} s={1.3}><Person c={P.blue} mood="flat" /></Pop>
      <Pop t={t} at={25.6} x={560} y={740}>
        <g><ellipse rx={230} ry={130} fill={P.white} {...L} /><circle cx={-70} cy={170} r={22} fill={P.white} {...L} strokeWidth={4} /><circle cx={-40} cy={215} r={12} fill={P.white} {...L} strokeWidth={4} /></g>
      </Pop>
      <Pop t={t} at={26.4} x={490} y={740} s={0.5}><Gear r={90} c={P.mint} rot={(t - 26.4) * 50} /></Pop>
      <Pop t={t} at={26.7} x={630} y={740} s={0.5}><Gear r={70} c={P.yellow} rot={-(t - 26.7) * 70} /></Pop>
      <Lbl at={27.0} t={t} x={560} y={1430} w={420} fill={P.yellow} r={-1} size={32}>trong nhiều toan tính</Lbl>
    </g>
  </g>
);

// 7. TIỀN BẠC · TÌNH CẢM · PHẢN ỨNG TỪ LỚP ẨN 28.16–32.69
const S7: React.FC<SP> = ({t}) => {
  const ar = A(t, 30.8, 0.7);
  return (
    <g>
      <Page tint={P.mint} />
      <Head t={t} at={28.21} note="Tiền bạc, tình cảm" text="Từ lớp ẩn" size={135} />
      <g filter="url(#wob)">
        <Pop t={t} at={28.4} x={300} y={800}><Coin r={70} /></Pop>
        <Pop t={t} at={29.2} x={660} y={800} s={1.6}><Heart /></Pop>
        <Pop t={t} at={30.2} x={480} y={1220} s={0.9}>
          <g><rect x={-260} y={-90} width={520} height={180} rx={22} fill={P.silver} {...L} strokeDasharray="18 14" /><TT size={40} y={14}>lớp ẩn</TT></g>
        </Pop>
        {ar > 0.01 && [300, 660].map((x) => (
          <path key={x} d={`M${480 + (x - 480) * 0.3} 1120 L${480 + (x - 480) * (0.3 + 0.6 * ar)} ${1120 - 220 * ar}`} stroke={P.coral} strokeWidth={12} strokeLinecap="round" />
        ))}
        <Lbl at={31.4} t={t} x={480} y={1420} w={480} fill={P.yellow} r={1} size={32}>nhiều phản ứng bắt nguồn</Lbl>
      </g>
    </g>
  );
};

// 8. KHÔNG PHẢI SỐ PHẬN 32.69–36.69
const S8: React.FC<SP> = ({t}) => <NotDestiny t={t} s={32.69} strikeAt={33.7} gearAt={34.9} okAt={35.3} tint={P.peach} />;

// 9. CTA 36.69–hết
const S9: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={36.75} note="Ngoài một kiểu" text="Trong một kiểu" size={120} />
    <g filter="url(#wob)">
      <Pop t={t} at={37.0} x={480} y={900} s={0.8}><Layers k={1} /></Pop>
      <Pop t={t} at={37.2} x={480} y={950} s={0.9}><Person c={P.coral} mood="talk" /></Pop>
      <CommentBar t={t} at={40.2} text="năm sinh / nhật chủ của mình…" y={1260} dur={1.5} />
      <Lbl at={42.0} t={t} x={480} y={1400} w={400} fill={P.mint} r={-1} size={38}>ở phần bình luận</Lbl>
      <ArrowDown t={t} at={42.2} x={480} y={1455} />
    </g>
  </g>
);

const SCENES: Sc[] = [
  {s: 0, e: 4.05, C: S1}, {s: 4.05, e: 8.17, C: S2}, {s: 8.17, e: 14.88, C: S3}, {s: 14.88, e: 18.51, C: S4},
  {s: 18.51, e: 23.33, C: S5}, {s: 23.33, e: 28.16, C: S6}, {s: 28.16, e: 32.69, C: S7}, {s: 32.69, e: 36.69, C: S8},
  {s: 36.69, e: 44.15, C: S9},
];

export const BaziR54: React.FC<{guide?: boolean}> = ({guide = false}) => <Shell guide={guide} voice="r54.mp3" phrases={cap.phrases} scenes={SCENES} />;
