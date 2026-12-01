import React from 'react';
import {P, Page, A, Pop, TT, Lbl, Head, Person, Tag, Briefcase, Calendar, Clock, Gear, Tick, Star, CommentBar, ArrowDown, NotDestiny, Shell, SP, Sc, totalFrames} from './BaziKit';
import {HAND} from './BaziHand';
import {Note} from './BaziR14';
import {Pillar, PIL, PF, Battery} from './BaziR17';
import {LaSo} from './BaziR49';
import cap from './capR62.json';

// ====== Dòng 62 · Vừa khép lại công việc lâu năm: khoảng trống là đoạn chuyển tiếp giữa hai đại vận · 7 cảnh ======
// Không có lá số thật: trụ để trống "?", đại vận/lưu niên chỉ là sơ đồ minh hoạ. Mốc: src/capR62.json (align_sil)
export const R62_TOTAL = totalFrames(54.576);

// hộp rỗng (khoảng trống)
const EmptyBox: React.FC<{open?: number}> = ({open = 1}) => (
  <g>
    <path d="M-130 -40 H130 V110 H-130Z" fill={P.cream} stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M-130 -40 L${-130 - 60 * open} ${-40 - 70 * open}`} stroke={P.navy} strokeWidth={6} strokeLinecap="round" />
    <path d={`M130 -40 L${130 + 60 * open} ${-40 - 70 * open}`} stroke={P.navy} strokeWidth={6} strokeLinecap="round" />
    <path d="M-80 40 Q0 70 80 40" fill="none" stroke={P.navy} strokeWidth={4} strokeDasharray="10 12" opacity={0.5} />
  </g>
);

// 1. HOOK 0–6.6 · khép lại việc lâu năm, khoảng trống có ích
const S1: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={0.05} note="Vừa khép lại việc lâu năm" text="Khoảng trống" size={125} />
    <g filter="url(#wob)">
      <Pop t={t} at={0.6} x={250} y={830} r={-5}><Briefcase /></Pop>
      <Note t={t} at={1.4} x={250} y={1000} size={30}>việc cũ đã xong</Note>
      <Pop t={t} at={1.8} x={650} y={900} s={1.15}><Person c={P.blue} mood={t < 4.6 ? 'flat' : 'smile'} /></Pop>
      <Pop t={t} at={3.4} x={420} y={1220}><EmptyBox open={A(t, 3.6, 0.6)} /></Pop>
      <Lbl at={4.9} t={t} x={480} y={1400} w={460} fill={P.mint} r={-1} size={38}>càng có ích</Lbl>
      <Pop t={t} at={5.3} x={760} y={1300}><Star x={0} y={0} s={2.2} /></Pop>
    </g>
  </g>
);

// 2. ĐẠI VẬN 10 NĂM + ĐOẠN CHUYỂN TIẾP 6.6–15.2
const S2: React.FC<SP> = ({t}) => {
  const k1 = A(t, 10.1, 0.9);
  const k2 = A(t, 11.0, 0.9);
  const gap = A(t, 12.6, 0.6);
  return (
    <g>
      <Page tint={P.sky} />
      <Head t={t} at={6.85} note="Điều ít người để ý" text="Đại vận" size={145} />
      <g filter="url(#wob)">
        {k1 > 0.01 && <rect x={150} y={980} width={300 * k1} height={110} rx={20} fill={P.yellow} stroke={P.navy} strokeWidth={6} />}
        {k2 > 0.01 && <rect x={530} y={980} width={300 * k2} height={110} rx={20} fill={P.mint} stroke={P.navy} strokeWidth={6} />}
        <g opacity={A(t, 10.6)}><TT x={300} y={1050} size={40}>10 năm</TT></g>
        <g opacity={A(t, 11.5)}><TT x={680} y={1050} size={40}>10 năm</TT></g>
        {gap > 0.01 && <rect x={445} y={950} width={90} height={170} rx={16} fill={P.coral} opacity={0.75 * gap} stroke={P.navy} strokeWidth={5} strokeDasharray="12 10" />}
        <Lbl at={13.2} t={t} x={490} y={1250} w={420} fill={P.white} r={-2} size={38}>đoạn chuyển tiếp</Lbl>
        <Pop t={t} at={13.4} x={490} y={1170} s={0.55}><ArrowUp /></Pop>
        <Pop t={t} at={8.2} x={480} y={700} s={0.62}><LaSo /></Pop>
        <Note t={t} at={14.0} x={480} y={1390} size={28}>sơ đồ minh hoạ</Note>
      </g>
    </g>
  );
};
const ArrowUp: React.FC = () => (
  <g><path d="M0 60 V-50" stroke={P.red} strokeWidth={12} strokeLinecap="round" /><path d="M-30 -22 L0 -58 L30 -22" fill="none" stroke={P.red} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>
);

// 3. BỐN TRỤ + NHẬT CHỦ + LƯU NIÊN 15.2–25.0
const S3: React.FC<SP> = ({t}) => {
  const at = [16.4, 17.55, 17.93, 18.7];
  return (
    <g>
      <Page tint={P.mint} />
      <Head t={t} at={15.45} note="Trong bát tự" text="Bốn trụ" size={145} />
      <g filter="url(#wob)">
        {PIL.map((n, i) => (
          <Pop key={n} t={t} at={at[i]} x={210 + i * 180} y={900} s={0.78}>
            <Pillar name={n} fill={PF[i]} hi={i === 2 ? A(t, 20.0, 0.4) : 0} />
          </Pop>
        ))}
        <Note t={t} at={20.2} x={570} y={1100} size={30}>nhật chủ</Note>
        <Pop t={t} at={22.0} x={250} y={1270} s={0.75} r={-4}><Calendar label="lưu niên" /></Pop>
        {A(t, 22.8, 0.6) > 0.01 && <path d={`M360 1250 Q${460} ${1250 - 120 * A(t, 22.8, 0.6)} ${360 + 200 * A(t, 22.8, 0.6)} 1150`} fill="none" stroke={P.navy} strokeWidth={7} strokeLinecap="round" strokeDasharray="14 12" />}
        <Note t={t} at={23.4} x={620} y={1300} size={28}>năng lượng từng năm</Note>
        <Note t={t} at={23.8} x={620} y={1345} size={28}>tác động lên nhật chủ</Note>
      </g>
    </g>
  );
};

// 4. QUEN MỘT NHỊP CỐ ĐỊNH → NHỊP DỪNG → TRỐNG LÀ BÌNH THƯỜNG 25.0–34.5
const S4: React.FC<SP> = ({t}) => {
  const stop = A(t, 30.5, 0.8);
  const rot = t < 30.5 ? (t - 25.6) * 60 : (30.5 - 25.6) * 60 + stop * 20;
  return (
    <g>
      <Page tint={P.yellow} />
      <Head t={t} at={25.45} note="Sau nhiều năm làm một việc" text="Quen một nhịp" size={115} />
      <g filter="url(#wob)">
        <Pop t={t} at={26.2} x={300} y={880}><Gear r={110} c={P.mint} rot={rot} /></Pop>
        <Pop t={t} at={26.6} x={500} y={1010}><Gear r={72} c={P.yellow} rot={-rot * 1.4 + 20} /></Pop>
        <Pop t={t} at={28.3} x={720} y={880} s={0.8}><Clock t={t < 30.5 ? t : 30.5} /></Pop>
        <Note t={t} at={28.6} x={720} y={1030} size={28}>nhịp cố định</Note>
        <Pop t={t} at={30.6} x={520} y={780} s={0.7}><Tag w={200} h={80} fill={P.coral}><TT size={36} y={12}>dừng</TT></Tag></Pop>
        <Pop t={t} at={32.2} x={330} y={1250} s={0.95}><Person c={P.blue} mood="flat" /></Pop>
        <Lbl at={32.8} t={t} x={620} y={1220} w={380} fill={P.white} r={2} size={34}>thấy trống</Lbl>
        <Lbl at={33.5} t={t} x={620} y={1330} w={380} fill={P.mint} r={-1} size={34}>là bình thường</Lbl>
        <Pop t={t} at={33.9} x={830} y={1330} s={0.7}><Tick /></Pop>
      </g>
    </g>
  );
};

// 5. KHOẢNG LẶNG = NẠP LẠI SỨC TRƯỚC 2027 34.5–41.5
const S5: React.FC<SP> = ({t}) => {
  const charge = 0.15 + 0.85 * A(t, 37.0, 3.4);
  const bolt = Math.floor(t * 3) % 2 === 0;
  return (
    <g>
      <Page tint={P.peach} />
      <Head t={t} at={34.85} note="Nói đơn giản hơn" text="Nạp lại sức" size={135} />
      <g filter="url(#wob)">
        <Pop t={t} at={36.4} x={360} y={920} s={1.7}><Battery k={charge} /></Pop>
        {t > 37.0 && bolt && <path d="M690 820 L640 920 H690 L660 1010" fill="none" stroke={P.navy} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
        <Note t={t} at={36.6} x={360} y={1080} size={30}>khoảng lặng</Note>
        <Pop t={t} at={39.0} x={300} y={1260} s={0.75} r={-3}><Calendar label="năm 2027" /></Pop>
        <Pop t={t} at={38.6} x={640} y={1260} s={1.0}><Person c={P.blue} mood={t < 39.5 ? 'flat' : 'smile'} /></Pop>
        <Note t={t} at={39.8} x={480} y={1440} size={28}>trước khi bước sang năm mới</Note>
      </g>
    </g>
  );
};

// 6. KHÔNG PHẢI SỐ PHẬN 41.5–46.1
const S6: React.FC<SP> = ({t}) => <NotDestiny t={t} s={41.5} strikeAt={42.9} gearAt={44.0} okAt={44.6} tint={P.sky} />;

// 7. NHẸ HƠN + CTA 46.1–hết
const S7: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.mint} />
    <Head t={t} at={46.3} note="Bạn đang ở giai đoạn nào?" text="Kể mình nghe" size={125} />
    <g filter="url(#wob)">
      <Pop t={t} at={46.6} x={640} y={880} s={1.2}><Person c={P.blue} mood="smile" /></Pop>
      <Pop t={t} at={47.0} x={300} y={860}><Star x={0} y={0} s={3} /></Pop>
      <Note t={t} at={47.3} x={300} y={980} size={30}>nhẹ hơn nhiều</Note>
      <CommentBar t={t} at={49.0} text="1990 · đang chuyển việc" y={1120} dur={1.6} />
      <Lbl at={50.8} t={t} x={480} y={1270} w={420} fill={P.yellow} r={-1} size={36}>ở phần bình luận</Lbl>
      <ArrowDown t={t} at={51.3} x={480} y={1330} />
    </g>
  </g>
);

const SCENES: Sc[] = [
  {s: 0, e: 6.6, C: S1}, {s: 6.6, e: 15.2, C: S2}, {s: 15.2, e: 25.0, C: S3}, {s: 25.0, e: 34.5, C: S4},
  {s: 34.5, e: 41.5, C: S5}, {s: 41.5, e: 46.1, C: S6}, {s: 46.1, e: 54.98, C: S7},
];

export const BaziR62: React.FC<{guide?: boolean}> = ({guide = false}) => <Shell guide={guide} voice="r62.mp3" phrases={cap.phrases} scenes={SCENES} />;
