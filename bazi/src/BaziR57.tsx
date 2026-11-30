import React from 'react';
import {P, L, H, Page, A, Pop, TT, Lbl, Head, Person, Tag, Coin, Briefcase, Block, Burst, TermCard, CommentBar, ArrowDown, NotDestiny, Tick, Cross, Shell, SP, Sc, totalFrames} from './BaziKit';
import {GZ, Note, Heart} from './BaziR14';
import {Pillar, PIL, PF, Drop} from './BaziR17';
import cap from './capR57.json';

// ====== Dòng 57 · Mệnh năm sinh (nạp âm) khác nhật chủ · ví dụ 1992 Nhâm Thân · 10 cảnh ======
// Can chi 1992 Nhâm Thân lấy từ bảng STEM/BR; nạp âm Nhâm Thân = Kiếm Phong Kim (劍鋒金) theo bảng lục thập hoa giáp. Mốc: src/capR57.json (align_dp)
export const R57_TOTAL = totalFrames(53.76);

// 1. HOOK 0–5.05 · tuổi mệnh Kim mà nhật chủ không phải Kim
const S1: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.silver} />
    <Head t={t} at={0.05} note="Hay nghe nói" text="Tuổi mệnh Kim" size={120} />
    <g filter="url(#wob)">
      <Pop t={t} at={0.6} x={300} y={1180} s={1.25}><Person c={P.blue} mood="talk" /></Pop>
      <Pop t={t} at={1.6} x={620} y={830} r={2}><Tag w={380} h={110} fill={P.silver}><TT size={46} y={16}>mệnh Kim</TT></Tag></Pop>
      <Pop t={t} at={3.2} x={620} y={1060} r={-2}><Tag w={380} h={110} fill={P.white}><TT size={42} y={15}>nhật chủ: Kim?</TT></Tag></Pop>
      <Pop t={t} at={4.5} x={840} y={1050}><Cross /></Pop>
    </g>
  </g>
);

// 2. KHÔNG PHẢI MỘT THỨ 5.05–12.06
const S2: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={5.1} note="Ít người để ý" text="Không phải một" size={118} />
    <g filter="url(#wob)">
      <Pop t={t} at={6.3} x={270} y={950} r={-3}><Tag w={330} h={180} fill={P.yellow}><TT size={40} y={-6}>mệnh</TT><TT size={40} y={42}>năm sinh</TT></Tag></Pop>
      <Pop t={t} at={9.9} x={690} y={950} r={3}><Tag w={330} h={180} fill={P.mint}><TT size={44} y={16}>nhật chủ</TT></Tag></Pop>
      <g opacity={A(t, 11.2, 0.3)}><text x={480} y={980} textAnchor="middle" fontFamily={H} fontWeight={800} fontSize={110} fill={P.red}>≠</text></g>
      <Note t={t} at={11.4} x={480} y={1200} size={30}>hai khái niệm khác nhau</Note>
      <Pop t={t} at={5.4} x={480} y={1400} s={0.9}><Burst txt="?" size={70} /></Pop>
    </g>
  </g>
);

// 3. BỐN TRỤ · CAN + CHI 12.06–18.6
const PAT3 = [13.2, 13.7, 14.3, 14.9];
const S3: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.mint} />
    <Head t={t} at={12.1} note="Bát tự gồm" text="Bốn trụ" size={150} />
    <g filter="url(#wob)">
      {PIL.map((n, i) => (
        <Pop key={n} t={t} at={PAT3[i]} x={190 + i * 195} y={950} s={0.8}><Pillar name={n} fill={PF[i]} /></Pop>
      ))}
      <Lbl at={16.4} t={t} x={300} y={1250} w={290} fill={P.white} r={-2} size={32}>trên: thiên can</Lbl>
      <Lbl at={17.6} t={t} x={660} y={1250} w={290} fill={P.white} r={2} size={32}>dưới: địa chi</Lbl>
      <Note t={t} at={13.5} x={480} y={1400} size={26}>ô trống · chưa có lá số thật</Note>
    </g>
  </g>
);

// 4. NẠP ÂM CHỈ LẤY TỪ TRỤ NĂM 18.6–22.39
const S4: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={18.65} note="Mệnh năm sinh, gọi là" text="Nạp âm" size={150} />
    <g filter="url(#wob)">
      <Pop t={t} at={19.0} x={260} y={980} s={0.85}><Pillar name="năm" fill={P.yellow} hi={A(t, 21.2, 0.4)} /></Pop>
      <TermCard t={t} at={20.0} x={650} y={930} vi="Nạp âm" han="納音" fill={P.silver} r={3} w={300} />
      <Lbl at={21.4} t={t} x={480} y={1300} w={460} fill={P.white} r={-1} size={34}>chỉ lấy từ trụ năm</Lbl>
    </g>
  </g>
);

// 5. NHẬT CHỦ = CAN TRỤ NGÀY = CHÍNH BẠN 22.39–26.32
const S5: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={22.45} note="Nhật chủ" text="Chính là bạn" size={125} />
    <g filter="url(#wob)">
      <Pop t={t} at={22.8} x={260} y={980} s={0.85}><Pillar name="ngày" fill={P.coral} hi={A(t, 23.6, 0.4)} /></Pop>
      <Lbl at={23.8} t={t} x={260} y={1240} w={300} fill={P.white} r={-2} size={30}>can trụ ngày</Lbl>
      <Pop t={t} at={24.8} x={460} y={960} s={0.9}><path d="M-60 0 H60 M30 -30 L62 0 L30 30" fill="none" stroke={P.navy} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></Pop>
      <Pop t={t} at={25.0} x={680} y={1060} s={1.35}><Person c={P.blue} mood="smile" /></Pop>
      <Pop t={t} at={25.8} x={780} y={800}><Tick /></Pop>
    </g>
  </g>
);

// 6. VÍ DỤ 1992 NHÂM THÂN · KIẾM PHONG KIM · CAN NHÂM THUỘC THỦY 26.32–34.13
const S6: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={26.4} note="Lấy ví dụ" text="Sinh năm 1992" size={122} />
    <g filter="url(#wob)">
      <Pop t={t} at={29.9} x={270} y={900} s={0.8} r={-3}><GZ can="Nhâm" chi="Thân" year="1992" /></Pop>
      <Pop t={t} at={31.5} x={660} y={800} r={2}><Tag w={360} h={150} fill={P.silver}><TT size={30} y={-12}>nạp âm</TT><TT size={40} y={34}>Kiếm Phong Kim</TT></Tag></Pop>
      <Pop t={t} at={33.0} x={600} y={1110} s={0.9}><Drop /></Pop>
      <Lbl at={33.3} t={t} x={600} y={1260} w={360} fill={P.blue} r={-1} size={34}>can Nhâm · Thủy</Lbl>
      <Note t={t} at={33.6} x={480} y={1420} size={26}>năm bát tự tính từ Lập xuân</Note>
    </g>
  </g>
);

// 7. NGHE MỆNH KIM CHƯA CHẮC NHẬT CHỦ KIM 34.13–38.05
const S7: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.mint} />
    <Head t={t} at={34.2} note="Điều này có nghĩa là" text="Chưa chắc" size={145} />
    <g filter="url(#wob)">
      <Pop t={t} at={35.6} x={300} y={880} r={-2}><Tag w={360} h={110} fill={P.silver}><TT size={40} y={14}>tuổi mệnh Kim</TT></Tag></Pop>
      <Pop t={t} at={36.8} x={640} y={1060} r={2}><Tag w={380} h={110} fill={P.white}><TT size={40} y={14}>nhật chủ Kim</TT></Tag></Pop>
      <Pop t={t} at={37.2} x={780} y={880} s={0.9}><Burst txt="?" size={70} /></Pop>
      <Note t={t} at={37.0} x={480} y={1260} size={28}>nhật chủ xem từ ngày sinh</Note>
    </g>
  </g>
);

// 8. NHÌN NHẬT CHỦ TRƯỚC · VIỆC, TIỀN, CẢM XÚC, ÁP LỰC 38.05–45.6
const S8: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={38.1} note="Nói đơn giản hơn" text="Nhìn nhật chủ" size={120} />
    <g filter="url(#wob)">
      <Pop t={t} at={40.4} x={260} y={820} s={0.8}><Briefcase /></Pop>
      <Pop t={t} at={41.2} x={690} y={820} s={1.1}><Coin r={60} /></Pop>
      <Pop t={t} at={42.2} x={260} y={1110} s={1.2}><Heart c={P.coral} /></Pop>
      <Pop t={t} at={43.3} x={690} y={1110} s={0.6}><Block w={360} h={150} txt="áp lực" /></Pop>
      {['làm việc', 'tiền bạc', 'cảm xúc', 'áp lực'].map((s, i) => i < 3 && (
        <Note key={s} t={t} at={40.6 + i * 0.9} x={i === 1 ? 690 : 260} y={i < 2 ? 960 : 1230} size={30}>{s}</Note>
      ))}
      <Lbl at={44.1} t={t} x={480} y={1380} w={460} fill={P.mint} r={-1} size={38}>nhìn nhật chủ trước</Lbl>
    </g>
  </g>
);

// 9. KHÔNG PHẢI SỐ PHẬN 45.6–49.78
const S9: React.FC<SP> = ({t}) => <NotDestiny t={t} s={45.6} strikeAt={46.6} gearAt={47.9} okAt={48.7} tint={P.peach} />;

// 10. CTA 49.78–hết
const S10: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={49.85} note="Bạn từng được nói" text="Mình mệnh gì?" size={120} />
    <g filter="url(#wob)">
      <Pop t={t} at={50.2} x={300} y={950} s={1.25}><Person c={P.blue} mood="smile" /></Pop>
      <Pop t={t} at={50.8} x={660} y={860} r={2}><Tag w={300} h={100} fill={P.yellow}><TT size={44} y={15}>mệnh ...?</TT></Tag></Pop>
      <CommentBar t={t} at={51.7} text="năm sinh của mình..." y={1130} dur={1.0} />
      <Lbl at={52.5} t={t} x={480} y={1290} w={420} fill={P.mint} r={-1} size={36}>ở phần bình luận</Lbl>
      <ArrowDown t={t} at={52.8} x={480} y={1350} />
    </g>
  </g>
);

const SCENES: Sc[] = [
  {s: 0, e: 5.05, C: S1}, {s: 5.05, e: 12.06, C: S2}, {s: 12.06, e: 18.6, C: S3}, {s: 18.6, e: 22.39, C: S4},
  {s: 22.39, e: 26.32, C: S5}, {s: 26.32, e: 34.13, C: S6}, {s: 34.13, e: 38.05, C: S7}, {s: 38.05, e: 45.6, C: S8},
  {s: 45.6, e: 49.78, C: S9}, {s: 49.78, e: 54.16, C: S10},
];

export const BaziR57: React.FC<{guide?: boolean}> = ({guide = false}) => <Shell guide={guide} voice="r57.mp3" phrases={cap.phrases} scenes={SCENES} />;
