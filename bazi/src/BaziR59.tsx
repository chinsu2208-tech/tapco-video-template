import React from 'react';
import {P, Page, A, Pop, TT, Lbl, Head, Person, Tag, Coin, Briefcase, Gear, Tick, CommentBar, ArrowDown, NotDestiny, Shell, SP, Sc, totalFrames} from './BaziKit';
import {GZ, Note, House} from './BaziR14';
import {Pillar, PIL, PF, Battery} from './BaziR17';
import {Metro} from './BaziR23';
import cap from './capR59.json';

// ====== Dòng 59 · Sinh 1986 Bính Dần, chạm tuổi 40 năm 2026 Bính Ngọ · nhịp vận hành, chậm lại trước 2027 · 9 cảnh ======
// Can chi 1986 Bính Dần, 2026 Bính Ngọ, 2027 Đinh Mùi lấy từ bảng STEM/BR. Không có lá số thật. Mốc: src/capR59.json (align_sil)
export const R59_TOTAL = totalFrames(48.07);

// 1. HOOK 0–4.9 · 1986 làm đúng hết mà vẫn mệt
const S1: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={0.05} note="Sinh năm 1986" text="Đúng mà vẫn mệt" size={108} />
    <g filter="url(#wob)">
      <Pop t={t} at={0.9} x={250} y={880} s={0.8} r={-3}><GZ can="Bính" chi="Dần" year="1986" /></Pop>
      <Note t={t} at={1.3} x={260} y={1060} size={26}>năm bát tự tính từ Lập xuân</Note>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Pop t={t} at={2.9 + i * 0.3} x={560} y={700 + i * 110} s={0.8}><Tag w={200} h={80} fill={P.white}><TT size={30} y={10}>{['việc', 'nhà', 'tiền'][i]}</TT></Tag></Pop>
          <Pop t={t} at={3.1 + i * 0.3} x={730} y={700 + i * 110} s={0.55}><Tick /></Pop>
        </g>
      ))}
      <Pop t={t} at={3.6} x={640} y={1300} s={1.1}><Person c={P.blue} mood="sad" /></Pop>
      <Pop t={t} at={4.0} x={300} y={1300}><Battery k={0.2} /></Pop>
      <Note t={t} at={4.1} x={300} y={1400} size={28}>vẫn thấy mệt</Note>
    </g>
  </g>
);

// 2. NHỊP VẬN HÀNH 4.9–9.2
const S2: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={4.95} note="Nguyên nhân nằm ở" text="Nhịp vận hành" size={110} />
    <g filter="url(#wob)">
      <Pop t={t} at={5.6} x={330} y={1000} s={1.1}><Metro k={Math.sin((t - 5.6) * 3.4) * A(t, 5.6, 0.6)} /></Pop>
      <Lbl at={6.2} t={t} x={330} y={1250} w={300} fill={P.yellow} r={-2} size={34}>nhịp của mình</Lbl>
      <Pop t={t} at={7.4} x={690} y={940} s={1.1}><Tag w={250} h={300} fill={P.white} r={3}><TT size={36} y={-90}>lá số</TT>{[0, 1, 2, 3].map((i) => <rect key={i} x={-100 + i * 52} y={-50} width={42} height={140} rx={8} fill={PF[i]} stroke={P.navy} strokeWidth={4} />)}</Tag></Pop>
      <Note t={t} at={7.6} x={690} y={1170} size={28}>thứ ít người để ý</Note>
    </g>
  </g>
);

// 3. BỐN TRỤ · CAN + CHI 9.2–15.0
const PAT3 = [9.8, 10.8, 11.2, 11.6];
const S3: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.mint} />
    <Head t={t} at={9.25} note="Bát tự gồm" text="Bốn trụ" size={150} />
    <g filter="url(#wob)">
      {PIL.map((n, i) => (
        <Pop key={n} t={t} at={PAT3[i]} x={190 + i * 195} y={950} s={0.8}><Pillar name={n} fill={PF[i]} /></Pop>
      ))}
      <Lbl at={13.3} t={t} x={300} y={1250} w={290} fill={P.white} r={-2} size={32}>trên: thiên can</Lbl>
      <Lbl at={14.0} t={t} x={660} y={1250} w={290} fill={P.white} r={2} size={32}>dưới: địa chi</Lbl>
      <Note t={t} at={10.2} x={480} y={1400} size={26}>ô trống · chưa có lá số thật</Note>
    </g>
  </g>
);

// 4. NHẬT CHỦ + ĐẠI VẬN 10 NĂM 15.0–20.6
const S4: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={15.05} note="Can trụ ngày gọi là" text="Nhật chủ" size={145} />
    <g filter="url(#wob)">
      <Pop t={t} at={15.4} x={230} y={980} s={0.8}><Pillar name="ngày" fill={P.coral} hi={A(t, 16.3, 0.4)} /></Pop>
      <Pop t={t} at={16.6} x={230} y={1300} s={0.9}><Person c={P.blue} mood="talk" /></Pop>
      <Lbl at={17.6} t={t} x={640} y={760} w={260} fill={P.white} r={2} size={36}>đại vận</Lbl>
      <Pop t={t} at={18.4} x={640} y={1030}><Gear r={130} c={P.mint} rot={(t - 18.4) * 36} /></Pop>
      <Pop t={t} at={18.9} x={640} y={1030} s={0.9}><Tag w={190} h={80} fill={P.yellow}><TT size={36} y={12}>10 năm</TT></Tag></Pop>
      <Note t={t} at={19.5} x={640} y={1250} size={30}>một lần đổi nhịp</Note>
    </g>
  </g>
);

// 5. 2026 BÍNH NGỌ · CHẠM TUỔI 40 20.6–25.9
const S5: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={20.65} note="Điều này có nghĩa là" text="Năm 2026" size={140} />
    <g filter="url(#wob)">
      <Pop t={t} at={22.2} x={270} y={900} s={0.8} r={-3}><GZ can="Bính" chi="Ngọ" year="2026" /></Pop>
      <Pop t={t} at={24.1} x={650} y={830} s={1.1}><Tag w={300} h={170} fill={P.yellow} r={4}><TT size={34} y={-22}>chạm tuổi</TT><TT size={70} y={52}>40</TT></Tag></Pop>
      <Pop t={t} at={24.6} x={650} y={1250} s={1.2}><Person c={P.blue} mood="flat" /></Pop>
      <Note t={t} at={25.0} x={300} y={1180} size={28}>sinh 1986 · tuổi 40</Note>
    </g>
  </g>
);

// 6. ĐANG GỒNG Ở ĐÂU 25.9–30.9
const S6: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={25.95} note="Nhìn lại mình" text="Gồng ở đâu?" size={130} />
    <g filter="url(#wob)">
      <Pop t={t} at={27.0} x={480} y={830} s={1.1}><Person c={P.blue} mood="sad" /></Pop>
      <Pop t={t} at={28.6} x={230} y={1110} s={0.8}><Briefcase /></Pop>
      <Lbl at={28.8} t={t} x={230} y={1290} w={240} fill={P.white} r={-2} size={30}>công việc</Lbl>
      <Pop t={t} at={29.4} x={480} y={1120}><Coin r={60} /></Pop>
      <Lbl at={29.6} t={t} x={480} y={1290} w={220} fill={P.yellow} r={1} size={30}>tiền bạc</Lbl>
      <Pop t={t} at={30.1} x={730} y={1110} s={0.75}><House /></Pop>
      <Lbl at={30.3} t={t} x={730} y={1290} w={240} fill={P.white} r={2} size={30}>quanh nhà</Lbl>
    </g>
  </g>
);

// 7. KHÔNG PHẢI SỐ PHẬN 30.9–36.2
const S7: React.FC<SP> = ({t}) => <NotDestiny t={t} s={30.9} strikeAt={32.9} gearAt={34.4} okAt={34.9} tint={P.mint} />;

// 8. CHẬM LẠI TRƯỚC 2027 36.2–42.1
const S8: React.FC<SP> = ({t}) => {
  const slow = 1 - 0.6 * A(t, 39.0, 1.5);
  return (
    <g>
      <Page tint={P.yellow} />
      <Head t={t} at={36.25} note="Hiểu được nhịp ấy" text="Chậm lại" size={145} />
      <g filter="url(#wob)">
        <Pop t={t} at={36.8} x={260} y={950} s={1.0}><Metro k={Math.sin((t - 36.8) * 3.4 * slow) * slow} c={P.mint} /></Pop>
        <Pop t={t} at={38.0} x={260} y={1250}><Battery k={0.2 + 0.55 * A(t, 38.0, 1.5)} /></Pop>
        <Note t={t} at={38.2} x={260} y={1350} size={28}>thấy nhẹ nhõm</Note>
        <Pop t={t} at={40.2} x={660} y={950} s={0.8} r={3}><GZ can="Đinh" chi="Mùi" year="2027" /></Pop>
        <Lbl at={40.8} t={t} x={660} y={1210} w={320} fill={P.white} r={2} size={32}>chậm lại trước</Lbl>
      </g>
    </g>
  );
};

// 9. CTA 42.1–hết
const S9: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={42.15} note="Sinh năm 1986 ơi" text="Kể mình nghe" size={125} />
    <g filter="url(#wob)">
      <Pop t={t} at={42.5} x={270} y={860} s={0.8} r={-3}><GZ can="Bính" chi="Dần" year="1986" /></Pop>
      <Pop t={t} at={43.2} x={650} y={930} s={1.25}><Person c={P.blue} mood="smile" /></Pop>
      <CommentBar t={t} at={44.7} text="1986 · nhật chủ ..." y={1110} dur={1.2} />
      <Lbl at={46.4} t={t} x={480} y={1270} w={420} fill={P.mint} r={-1} size={36}>ở phần bình luận</Lbl>
      <ArrowDown t={t} at={46.8} x={480} y={1330} />
    </g>
  </g>
);

const SCENES: Sc[] = [
  {s: 0, e: 4.9, C: S1}, {s: 4.9, e: 9.2, C: S2}, {s: 9.2, e: 15.0, C: S3}, {s: 15.0, e: 20.6, C: S4},
  {s: 20.6, e: 25.9, C: S5}, {s: 25.9, e: 30.9, C: S6}, {s: 30.9, e: 36.2, C: S7}, {s: 36.2, e: 42.1, C: S8},
  {s: 42.1, e: 48.47, C: S9},
];

export const BaziR59: React.FC<{guide?: boolean}> = ({guide = false}) => <Shell guide={guide} voice="r59.mp3" phrases={cap.phrases} scenes={SCENES} />;
