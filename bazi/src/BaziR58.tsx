import React from 'react';
import {P, Page, A, Pop, TT, Lbl, Head, Person, Tag, Coin, Calendar, Briefcase, Block, TermCard, CommentBar, ArrowDown, NotDestiny, Tick, Cross, Shell, SP, Sc, totalFrames} from './BaziKit';
import {GZ, Note, House, Heart} from './BaziR14';
import {Pillar, PIL, PF, Battery} from './BaziR17';
import {Scale} from './BaziR23';
import {Tree} from './BaziR41';
import cap from './capR58.json';

// ====== Dòng 58 · Sinh năm 2000 Canh Thìn, lần đầu tự lo Tết · ước 2027 Đinh Mùi đứng vững hơn · 9 cảnh ======
// Can chi 2000 Canh Thìn, 2027 Đinh Mùi lấy từ bảng STEM/BR. Không có lá số thật. Mốc: src/capR58.json (align_dp)
export const R58_TOTAL = totalFrames(49.32);

// 1. HOOK 0–4.28 · 2000 Canh Thìn tự lo Tết mà chưa vững
const S1: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={0.05} note="Sinh năm 2000" text="Tự lo được Tết" size={118} />
    <g filter="url(#wob)">
      <Pop t={t} at={1.2} x={250} y={880} s={0.8} r={-3}><GZ can="Canh" chi="Thìn" year="2000" /></Pop>
      <Note t={t} at={1.5} x={250} y={1060} size={26}>năm bát tự tính từ Lập xuân</Note>
      <Pop t={t} at={2.2} x={660} y={800} s={0.85}><House /></Pop>
      <Pop t={t} at={2.5} x={660} y={1220} s={1.2}><Person c={P.blue} mood="flat" /></Pop>
      <Pop t={t} at={3.6} x={300} y={1300}><Battery k={0.35} /></Pop>
      <Note t={t} at={3.8} x={300} y={1400} size={28}>chưa vững</Note>
    </g>
  </g>
);

// 2. DÒNG TIỀN VÀ TRÁCH NHIỆM 4.28–9.64
const S2: React.FC<SP> = ({t}) => {
  const flow = (t - 5.4) * 0.6;
  return (
    <g>
      <Page tint={P.sky} />
      <Head t={t} at={4.33} note="Ít ai để ý" text="Tiền & trách nhiệm" size={88} />
      <g filter="url(#wob)">
        {t > 5.4 && [0, 1, 2, 3].map((i) => {
          const k = (flow + i * 0.25) % 1;
          return <g key={i} opacity={Math.sin(k * Math.PI)} transform={`translate(${200 + 560 * k} ${900 - 80 * Math.sin(k * Math.PI)})`}><Coin r={36} /></g>;
        })}
        <Lbl at={6.0} t={t} x={300} y={1060} w={280} fill={P.yellow} r={-2} size={34}>dòng tiền</Lbl>
        <Pop t={t} at={8.6} x={660} y={1200} s={0.9}><Briefcase /></Pop>
        <Lbl at={9.2} t={t} x={660} y={1390} w={300} fill={P.white} r={2} size={34}>trách nhiệm</Lbl>
      </g>
    </g>
  );
};

// 3. BỐN TRỤ · CAN + CHI 9.64–15.43
const PAT3 = [10.9, 11.4, 12.1, 12.6];
const S3: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.mint} />
    <Head t={t} at={9.7} note="Bát tự gồm" text="Bốn trụ" size={150} />
    <g filter="url(#wob)">
      {PIL.map((n, i) => (
        <Pop key={n} t={t} at={PAT3[i]} x={190 + i * 195} y={950} s={0.8}><Pillar name={n} fill={PF[i]} /></Pop>
      ))}
      <Lbl at={13.6} t={t} x={300} y={1250} w={290} fill={P.white} r={-2} size={32}>trên: thiên can</Lbl>
      <Lbl at={14.6} t={t} x={660} y={1250} w={290} fill={P.white} r={2} size={32}>dưới: địa chi</Lbl>
      <Note t={t} at={11.0} x={480} y={1400} size={26}>ô trống · chưa có lá số thật</Note>
    </g>
  </g>
);

// 4. NHẬT CHỦ · GÁNH VIỆC VÀ GÁNH TIỀN 15.43–20.58
const S4: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={15.5} note="Can trụ ngày gọi là" text="Nhật chủ" size={145} />
    <g filter="url(#wob)">
      <Pop t={t} at={15.8} x={230} y={980} s={0.8}><Pillar name="ngày" fill={P.coral} hi={A(t, 17.3, 0.4)} /></Pop>
      <Pop t={t} at={18.0} x={600} y={1200} s={1.3}><Person c={P.blue} mood="talk" /></Pop>
      <Pop t={t} at={19.3} x={480} y={860} s={0.75}><Briefcase /></Pop>
      <Pop t={t} at={20.2} x={740} y={860} s={0.9}><Coin r={50} /></Pop>
      <Lbl at={19.6} t={t} x={600} y={1420} w={400} fill={P.white} r={-1} size={32}>gánh việc · gánh tiền</Lbl>
    </g>
  </g>
);

// 5. LẦN ĐẦU TỰ LO · TỰ ĐỨNG MỘT MÌNH 20.58–26.89
const S5: React.FC<SP> = ({t}) => {
  const walk = A(t, 23.0, 1.6);
  return (
    <g>
      <Page tint={P.peach} />
      <Head t={t} at={20.65} note="Nói đơn giản hơn" text="Lần đầu tự lo" size={118} />
      <g filter="url(#wob)">
        <Pop t={t} at={22.4} x={250} y={830} r={-4}><Calendar label="Tết" /></Pop>
        <Pop t={t} at={23.6} x={680} y={820} s={0.85}><House /></Pop>
        <path d="M150 1300 H820" stroke={P.navy} strokeWidth={8} strokeLinecap="round" opacity={A(t, 22.8)} />
        <Pop t={t} at={22.8} x={260 + 260 * walk} y={1180} s={1.1}><Person c={P.blue} mood="flat" /></Pop>
        <Lbl at={25.6} t={t} x={480} y={1400} w={420} fill={P.yellow} r={-1} size={34}>tự đứng một mình</Lbl>
      </g>
    </g>
  );
};

// 6. KHÔNG CHỈ SỐ TIỀN · MÀ VAI TRÒ MỚI 26.89–31.6
const S6: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={26.95} note="Áp lực đến từ" text="Vai trò mới" size={135} />
    <g filter="url(#wob)">
      <Pop t={t} at={27.2} x={480} y={960} s={0.85}><Scale k={-A(t, 30.4, 1.0)} /></Pop>
      <Pop t={t} at={29.6} x={310} y={1140} s={0.8}><Coin r={56} /></Pop>
      <Pop t={t} at={30.0} x={400} y={1220} s={0.7}><Cross /></Pop>
      <Pop t={t} at={30.6} x={670} y={1200} s={0.85}><Tag w={300} h={90} fill={P.mint}><TT size={36} y={12}>vai trò mới</TT></Tag></Pop>
      <Note t={t} at={29.8} x={480} y={1400} size={28}>không chỉ là số tiền</Note>
    </g>
  </g>
);

// 7. KHÔNG PHẢI SỐ PHẬN 31.6–35.97
const S7: React.FC<SP> = ({t}) => <NotDestiny t={t} s={31.6} strikeAt={32.6} gearAt={34.0} okAt={34.9} tint={P.mint} />;

// 8. LƯU NIÊN 2027 ĐINH MÙI · ĐỨNG VỮNG HƠN 35.97–44.33
const S8: React.FC<SP> = ({t}) => {
  const grow = A(t, 42.0, 1.6);
  return (
    <g>
      <Page tint={P.yellow} />
      <Head t={t} at={36.05} note="Lưu niên 2027" text="Năm mới" size={145} />
      <g filter="url(#wob)">
        <Pop t={t} at={38.5} x={260} y={900} s={0.8} r={-3}><GZ can="Đinh" chi="Mùi" year="2027" /></Pop>
        <Lbl at={40.0} t={t} x={260} y={1150} w={300} fill={P.white} r={-2} size={30}>năng lượng năm mới</Lbl>
        <Pop t={t} at={41.2} x={660} y={1000} s={0.85}><Tree sprout={1} leaves={grow} /></Pop>
        <Pop t={t} at={42.4} x={600} y={1300}><Battery k={0.35 + 0.4 * grow} /></Pop>
        <Pop t={t} at={43.3} x={780} y={1300} s={0.8}><Tick /></Pop>
        <Note t={t} at={42.8} x={480} y={1430} size={28}>ước đứng vững hơn một chút</Note>
      </g>
    </g>
  );
};

// 9. CTA 44.33–hết
const S9: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={44.4} note="Sinh năm 2000 ơi" text="Điều ước nhé" size={125} />
    <g filter="url(#wob)">
      <Pop t={t} at={44.6} x={270} y={860} s={0.8} r={-3}><GZ can="Canh" chi="Thìn" year="2000" /></Pop>
      <Pop t={t} at={45.2} x={650} y={930} s={1.25}><Person c={P.blue} mood="smile" /></Pop>
      <Pop t={t} at={45.6} x={780} y={760} s={0.7}><Heart /></Pop>
      <CommentBar t={t} at={46.4} text="2000 · ước đứng vững..." y={1110} dur={1.2} />
      <Lbl at={47.8} t={t} x={480} y={1270} w={420} fill={P.mint} r={-1} size={36}>ở phần bình luận</Lbl>
      <ArrowDown t={t} at={48.1} x={480} y={1330} />
    </g>
  </g>
);

const SCENES: Sc[] = [
  {s: 0, e: 4.28, C: S1}, {s: 4.28, e: 9.64, C: S2}, {s: 9.64, e: 15.43, C: S3}, {s: 15.43, e: 20.58, C: S4},
  {s: 20.58, e: 26.89, C: S5}, {s: 26.89, e: 31.6, C: S6}, {s: 31.6, e: 35.97, C: S7}, {s: 35.97, e: 44.33, C: S8},
  {s: 44.33, e: 49.72, C: S9},
];

export const BaziR58: React.FC<{guide?: boolean}> = ({guide = false}) => <Shell guide={guide} voice="r58.mp3" phrases={cap.phrases} scenes={SCENES} />;
