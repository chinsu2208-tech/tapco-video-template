import React from 'react';
import {P, Page, A, Pop, TT, Lbl, Head, Person, Tag, Coin, Briefcase, Calendar, Burst, Cross, Tick, CommentBar, ArrowDown, NotDestiny, Shell, SP, Sc, totalFrames} from './BaziKit';
import {HAND} from './BaziHand';
import {GZ, Note, Heart} from './BaziR14';
import {Pillar} from './BaziR17';
import {LaSo} from './BaziR49';
import cap from './capR60.json';

// ====== Dòng 60 · Năm bát tự bắt đầu từ Lập Xuân, không phải mùng 1 Tết · sinh tháng 1/đầu tháng 2 có thể thuộc năm trước · 9 cảnh ======
// Ví dụ minh hoạ: sinh tháng 1/2000 (trước Lập Xuân) → trụ năm Kỷ Mão (1999), không phải Canh Thìn (2000). Can chi lấy từ bảng STEM/BR.
// Không có lá số thật. Mốc: src/capR60.json (align_sil)
export const R60_TOTAL = totalFrames(47.06);

// trục thời gian tháng 1 → tháng 3, vạch Lập Xuân ở đầu tháng 2
const LX = 470; // x vạch Lập Xuân
const Timeline: React.FC<{t: number; at: number; y: number; shade?: number}> = ({t, at, y, shade = 0}) => {
  const k = A(t, at, 0.8);
  return (
    <g>
      {shade > 0.01 && <rect x={150} y={y - 70} width={LX - 150} height={140} rx={16} fill={P.silver} opacity={0.8 * shade} />}
      {shade > 0.01 && <rect x={LX} y={y - 70} width={680 - LX + 150} height={140} rx={16} fill={P.mint} opacity={0.6 * shade} />}
      <path d={`M150 ${y} H${150 + 680 * k}`} stroke={P.navy} strokeWidth={8} strokeLinecap="round" />
      {['th 1', 'th 2', 'th 3'].map((m, i) => (
        <g key={m} opacity={A(t, at + 0.2 + i * 0.2)}>
          <path d={`M${190 + i * 280} ${y - 16} V${y + 16}`} stroke={P.navy} strokeWidth={6} strokeLinecap="round" />
          <text x={190 + i * 280} y={y + 58} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={P.navy}>{m}</text>
        </g>
      ))}
    </g>
  );
};
const LxMark: React.FC<{t: number; at: number; y: number}> = ({t, at, y}) => (
  <g opacity={A(t, at, 0.3)}>
    <path d={`M${LX} ${y - 110} V${y + 20}`} stroke={P.red} strokeWidth={8} strokeLinecap="round" strokeDasharray="14 14" />
    <circle cx={LX} cy={y} r={14} fill={P.red} stroke={P.navy} strokeWidth={4} />
  </g>
);

// 1. HOOK 0–4.5 · sinh tháng 1, đầu tháng 2 đọc sai tuổi
const S1: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={0.05} note="Sinh tháng 1, đầu tháng 2" text="Đọc sai tuổi?" size={125} />
    <g filter="url(#wob)">
      <Pop t={t} at={0.5} x={260} y={820} r={-4}><Calendar label="tháng 1" /></Pop>
      <Pop t={t} at={1.5} x={260} y={1170} r={3}><Calendar label="tháng 2" /></Pop>
      <Pop t={t} at={2.6} x={640} y={1200} s={1.25}><Person c={P.blue} mood="talk" /></Pop>
      <Pop t={t} at={3.5} x={760} y={820}><Burst txt="?" /></Pop>
    </g>
  </g>
);

// 2. MỘT MỐC ÍT AI ĐỂ Ý 4.5–8.1
const S2: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={4.55} note="Lý do nằm ở" text="Một cái mốc" size={130} />
    <g filter="url(#wob)">
      <Pop t={t} at={5.6} x={330} y={1000} s={1.1} r={-3}><LaSo /></Pop>
      <Pop t={t} at={6.3} x={680} y={930} r={4}>
        <path d="M-10 -170 V170" stroke={P.navy} strokeWidth={10} strokeLinecap="round" />
        <path d="M0 -165 H150 L120 -115 L150 -65 H0Z" fill={P.red} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
      </Pop>
      <Note t={t} at={6.9} x={600} y={1200} size={30}>ít người để ý</Note>
    </g>
  </g>
);

// 3. LẬP XUÂN, KHÔNG PHẢI MÙNG 1 TẾT 8.1–14.0
const S3: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.mint} />
    <Head t={t} at={8.15} note="Năm bát tự bắt đầu từ" text="Lập Xuân" size={145} />
    <g filter="url(#wob)">
      <Timeline t={t} at={8.6} y={950} />
      <LxMark t={t} at={9.9} y={950} />
      <Lbl at={10.0} t={t} x={LX} y={790} w={260} fill={P.yellow} r={-2} size={36}>Lập Xuân</Lbl>
      <Note t={t} at={11.0} x={LX} y={1090} size={30}>khoảng đầu tháng 2 dương lịch</Note>
      <Pop t={t} at={12.6} x={420} y={1260} r={2}><Tag w={300} h={90} fill={P.white}><TT size={36} y={12}>mùng 1 Tết</TT></Tag></Pop>
      <Pop t={t} at={13.1} x={640} y={1260} s={0.8}><Cross /></Pop>
    </g>
  </g>
);

// 4. SINH TRƯỚC LẬP XUÂN → CAN CHI NĂM TRƯỚC 14.0–18.9
const S4: React.FC<SP> = ({t}) => {
  const walk = A(t, 15.6, 1.2);
  return (
    <g>
      <Page tint={P.yellow} />
      <Head t={t} at={14.05} note="Sinh trước Lập Xuân" text="Vẫn năm trước" size={115} />
      <g filter="url(#wob)">
        <Timeline t={t} at={14.0} y={1000} shade={A(t, 16.5, 0.6)} />
        <LxMark t={t} at={14.2} y={1000} />
        <Pop t={t} at={15.2} x={400 - 120 * walk} y={890} s={0.85}><Person c={P.blue} mood="flat" /></Pop>
        <Note t={t} at={16.6} x={300} y={1120} size={28}>năm trước</Note>
        <Note t={t} at={16.6} x={650} y={1120} size={28}>năm mới</Note>
        <Lbl at={17.4} t={t} x={480} y={1290} w={560} fill={P.white} r={-1} size={34}>vẫn thuộc can chi năm trước</Lbl>
      </g>
    </g>
  );
};

// 5. TRỤ NĂM LỆCH MỘT NĂM (ví dụ minh hoạ) 18.9–24.3
const S5: React.FC<SP> = ({t}) => {
  const strike = A(t, 22.6, 0.5);
  return (
    <g>
      <Page tint={P.peach} />
      <Head t={t} at={18.95} note="Nói đơn giản hơn" text="Lệch một năm" size={125} />
      <g filter="url(#wob)">
        <Pop t={t} at={20.6} x={270} y={920} s={0.75} r={-3}><GZ can="Canh" chi="Thìn" year="2000" /></Pop>
        {strike > 0.01 && <path d={`M150 760 L${150 + 240 * strike} ${760 + 300 * strike}`} stroke={P.red} strokeWidth={12} strokeLinecap="round" />}
        <Note t={t} at={22.8} x={270} y={1100} size={28}>tuổi vẫn nhớ</Note>
        <Pop t={t} at={21.6} x={680} y={920} s={0.75} r={3}><GZ can="Kỷ" chi="Mão" year="1999" /></Pop>
        <Pop t={t} at={23.2} x={820} y={1080} s={0.6}><Tick /></Pop>
        <Note t={t} at={23.0} x={680} y={1100} size={28}>trụ năm đúng</Note>
        <Pop t={t} at={20.0} x={480} y={1290}><Tag w={640} h={90} fill={P.white}><TT size={30} y={10}>ví dụ minh hoạ: sinh tháng 1/2000</TT></Tag></Pop>
      </g>
    </g>
  );
};

// 6. CHƯA KHỚP VÌ TRỤ NĂM KÉO THEO THẬP THẦN, ĐẠI VẬN 24.3–31.6
const S6: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={24.35} note="Đọc lá số chưa khớp?" text="Gốc ở đây" size={130} />
    <g filter="url(#wob)">
      <Pop t={t} at={25.0} x={230} y={980} s={0.8}><Pillar name="năm" fill={P.yellow} hi={A(t, 27.6, 0.4)} /></Pop>
      <Pop t={t} at={26.4} x={330} y={760} s={0.6}><Burst txt="?" /></Pop>
      {[0, 1].map((i) => {
        const k = A(t, 28.6 + i * 0.4, 0.6);
        return k > 0.01 ? <path key={i} d={`M340 ${950 + i * 140} L${340 + 210 * k} ${880 + i * 300}`} stroke={P.navy} strokeWidth={8} strokeLinecap="round" /> : null;
      })}
      <Lbl at={30.0} t={t} x={680} y={880} w={260} fill={P.mint} r={2} size={36}>thập thần</Lbl>
      <Lbl at={30.9} t={t} x={680} y={1180} w={240} fill={P.coral} r={-2} size={36}>đại vận</Lbl>
      <Note t={t} at={29.0} x={480} y={1400} size={28}>trụ năm kéo theo cả cách tính</Note>
    </g>
  </g>
);

// 7. TRỤ NĂM ĐÚNG → NHÌN RÕ ÁP LỰC 31.6–38.4
const S7: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={31.65} note="Khi trụ năm đúng" text="Nhìn rõ hơn" size={130} />
    <g filter="url(#wob)">
      <Pop t={t} at={32.3} x={250} y={830} s={0.75}><Pillar name="năm" fill={P.yellow} /></Pop>
      <Pop t={t} at={32.7} x={360} y={950} s={0.7}><Tick /></Pop>
      <Pop t={t} at={33.6} x={640} y={880} s={1.1}><Person c={P.blue} mood="flat" /></Pop>
      <Pop t={t} at={35.0} x={230} y={1240} s={0.7}><Briefcase /></Pop>
      <Note t={t} at={35.2} x={230} y={1380} size={28}>công việc</Note>
      <Pop t={t} at={36.0} x={480} y={1240}><Coin r={56} /></Pop>
      <Note t={t} at={36.2} x={480} y={1380} size={28}>tiền bạc</Note>
      <Pop t={t} at={36.8} x={730} y={1250} s={1.1}><Heart /></Pop>
      <Note t={t} at={37.0} x={730} y={1380} size={28}>tình cảm</Note>
    </g>
  </g>
);

// 8. KHÔNG PHẢI SỐ PHẬN 38.4–42.6
const S8: React.FC<SP> = ({t}) => <NotDestiny t={t} s={38.4} strikeAt={39.4} gearAt={40.6} okAt={41.2} tint={P.mint} />;

// 9. CTA 42.6–hết
const S9: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={42.65} note="Bạn sinh tháng mấy?" text="Kể mình nghe" size={125} />
    <g filter="url(#wob)">
      <Pop t={t} at={43.0} x={270} y={870} r={-4}><Calendar label="tháng ?" /></Pop>
      <Pop t={t} at={43.4} x={650} y={930} s={1.25}><Person c={P.blue} mood="smile" /></Pop>
      <CommentBar t={t} at={44.0} text="2000 · tháng 1 ..." y={1110} dur={1.2} />
      <Lbl at={45.6} t={t} x={480} y={1270} w={420} fill={P.mint} r={-1} size={36}>ở phần bình luận</Lbl>
      <ArrowDown t={t} at={46.0} x={480} y={1330} />
    </g>
  </g>
);

const SCENES: Sc[] = [
  {s: 0, e: 4.5, C: S1}, {s: 4.5, e: 8.1, C: S2}, {s: 8.1, e: 14.0, C: S3}, {s: 14.0, e: 18.9, C: S4},
  {s: 18.9, e: 24.3, C: S5}, {s: 24.3, e: 31.6, C: S6}, {s: 31.6, e: 38.4, C: S7}, {s: 38.4, e: 42.6, C: S8},
  {s: 42.6, e: 47.46, C: S9},
];

export const BaziR60: React.FC<{guide?: boolean}> = ({guide = false}) => <Shell guide={guide} voice="r60.mp3" phrases={cap.phrases} scenes={SCENES} />;
