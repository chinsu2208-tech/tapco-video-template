import React from 'react';
import {P, H, L, CJK, Page, A, Pop, TT, Lbl, Head, Person, Tag, Coin, Briefcase, Clock, Cross, Tick, CommentBar, ArrowDown, NotDestiny, Shell, SP, Sc, totalFrames} from './BaziKit';
import {BR, EC} from './BaziHand';
import {Note, Heart} from './BaziR14';
import {Metro} from './BaziR23';
import {Pillar, PIL, PF} from './BaziR17';
import cap from './capR53.json';

// ====== Dòng 53 · Tuổi xung khắc thường hợp nhau hơn mình tưởng · 8 cảnh ======
// Địa chi lấy từ bảng BR. Cặp Tý–Ngọ chỉ là ví dụ cặp đối diện; trụ lá số là khung minh hoạ. Mốc: src/capR53.json (align_dp)
export const R53_TOTAL = totalFrames(45.98);

const ORDER = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
// vòng 12 địa chi, hi = độ sáng cặp đối diện Tý–Ngọ
const Wheel: React.FC<{t: number; at: number; hi: number}> = ({t, at, hi}) => (
  <g>
    <circle r={300} fill={P.white} {...L} />
    {hi > 0.01 && <path d={`M0 -230 V${-230 + 460 * hi}`} stroke={P.red} strokeWidth={12} strokeLinecap="round" strokeDasharray="22 18" />}
    {ORDER.map((c, i) => {
      const a = (i / 12) * Math.PI * 2;
      const x = Math.sin(a) * 230, y = -Math.cos(a) * 230;
      const [z, e] = BR[c];
      const on = i === 0 || i === 6;
      return (
        <g key={c} transform={`translate(${x} ${y}) scale(${A(t, at + i * 0.06, 0.3)})`}>
          <circle r={on ? 62 : 50} fill={EC[e]} {...L} strokeWidth={on ? 7 : 5} />
          <text y={on ? 4 : 2} textAnchor="middle" fontFamily={CJK} fontWeight={700} fontSize={on ? 50 : 40} fill={P.navy}>{z}</text>
          <text y={on ? 40 : 32} textAnchor="middle" fontFamily={H} fontWeight={700} fontSize={on ? 24 : 20} fill={P.navy}>{c}</text>
        </g>
      );
    })}
  </g>
);

// 1. HOOK 0–4.23 · hay lo xung khắc, lại hợp hơn tưởng
const S1: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={0.05} note="Tuổi xung khắc" text="Hợp hơn tưởng" size={118} />
    <g filter="url(#wob)">
      <Pop t={t} at={0.7} x={300} y={1150} s={1.25}><Person c={P.blue} mood="flat" /></Pop>
      <Pop t={t} at={0.9} x={660} y={1150} s={1.25}><Person c={P.coral} mood="flat" /></Pop>
      <Pop t={t} at={1.3} x={480} y={760} r={-2}><Tag w={280} h={96} fill={P.silver}><TT size={40} y={14}>xung tuổi?</TT></Tag></Pop>
      <Pop t={t} at={3.0} x={480} y={940} s={1.6}><Heart /></Pop>
      <Lbl at={3.3} t={t} x={480} y={1400} w={360} fill={P.yellow} r={-1} size={36}>hợp hơn mình tưởng</Lbl>
    </g>
  </g>
);

// 2. XUNG = HAI ĐỊA CHI ĐỐI DIỆN · KHÔNG PHẢI CẤM KỴ 4.23–12.09
const S2: React.FC<SP> = ({t}) => {
  const strike = A(t, 11.0, 0.4);
  return (
    <g>
      <Page tint={P.sky} />
      <Head t={t} at={4.28} note="Xung chỉ là" text="Đứng đối diện" size={122} />
      <g filter="url(#wob)">
        <g transform="translate(480 900) scale(0.95)"><Wheel t={t} at={5.0} hi={A(t, 7.6, 0.8)} /></g>
        <Note t={t} at={8.2} x={480} y={1250} size={28}>ví dụ: Tý – Ngọ đối nhau trên vòng 12 chi</Note>
        <Pop t={t} at={9.6} x={300} y={1380} r={-2}><Tag w={300} h={90} fill={P.mint}><TT size={36} y={13}>nhịp khác</TT></Tag></Pop>
        <Pop t={t} at={10.6} x={660} y={1380} r={2}><Tag w={260} h={90} fill={P.white}><TT size={36} y={13}>cấm kỵ</TT></Tag></Pop>
        {strike > 0.01 && <path d={`M540 1395 L${540 + 240 * strike} 1360`} stroke={P.red} strokeWidth={10} strokeLinecap="round" />}
      </g>
    </g>
  );
};

// 3. HỢP = CÙNG CHIỀU · XUNG = LỆCH, NHANH/CHẬM 12.09–19.21
const S3: React.FC<SP> = ({t}) => {
  const ka = Math.sin((t - 12) * 4);
  const fast = Math.sin((t - 12) * 7), slow = Math.sin((t - 12) * 3 + 1.5);
  return (
    <g>
      <Page tint={P.mint} />
      <Head t={t} at={12.14} note="Nói đơn giản hơn" text="Hai cái nhịp" size={128} />
      <g filter="url(#wob)">
        <Pop t={t} at={13.6} x={240} y={850} s={0.62}><Metro k={ka} c={P.yellow} /></Pop>
        <Pop t={t} at={13.8} x={400} y={850} s={0.62}><Metro k={ka} c={P.yellow} /></Pop>
        <Lbl at={14.4} t={t} x={320} y={1010} w={250} fill={P.white} r={-2} size={32}>hợp · cùng chiều</Lbl>
        <Pop t={t} at={15.5} x={580} y={850} s={0.62}><Metro k={t > 17.25 ? fast : 0} c={P.coral} /></Pop>
        <Pop t={t} at={15.7} x={740} y={850} s={0.62}><Metro k={t > 18.36 ? slow : 0} c={P.blue} /></Pop>
        <Lbl at={16.2} t={t} x={660} y={1010} w={250} fill={P.white} r={2} size={32}>xung · nhịp lệch</Lbl>
        <Pop t={t} at={17.3} x={520} y={1240} r={-3}><Tag w={220} h={88} fill={P.coral}><TT size={36} y={13}>nhanh</TT></Tag></Pop>
        <Pop t={t} at={18.4} x={740} y={1240} r={3}><Tag w={200} h={88} fill={P.blue}><TT size={36} y={13}>chậm</TT></Tag></Pop>
      </g>
    </g>
  );
};

// 4. VẪN ĐI CHUNG ĐƯỢC · HIỂU NHỊP NHAU 19.21–23.70
const S4: React.FC<SP> = ({t}) => {
  const walk = A(t, 20.0, 3.0);
  return (
    <g>
      <Page tint={P.yellow} />
      <Head t={t} at={19.26} note="Hai người vẫn" text="Đi chung được" size={122} />
      <g filter="url(#wob)">
        <path d="M150 1260 Q480 1200 820 1260" fill="none" stroke={P.navy} strokeWidth={6} strokeDasharray="20 16" opacity={A(t, 19.6)} />
        <Pop t={t} at={19.6} x={250 + 220 * walk} y={1120} s={1.15}><Person c={P.blue} mood="smile" /></Pop>
        <Pop t={t} at={19.8} x={420 + 220 * walk} y={1120} s={1.15}><Person c={P.coral} mood="smile" /></Pop>
        <Pop t={t} at={21.0} x={480} y={760} s={1.2}><Heart c={P.peach} /></Pop>
        <Lbl at={22.0} t={t} x={480} y={1400} w={380} fill={P.mint} r={-1} size={36}>hiểu nhịp của nhau</Lbl>
      </g>
    </g>
  );
};

// 5. CÔNG VIỆC · TIỀN BẠC · TÌNH CẢM 23.70–31.19
const S5: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={23.75} note="Áp vào đời thường" text="Ba chuyện" size={135} />
    <g filter="url(#wob)">
      <Pop t={t} at={23.9} x={230} y={790} s={0.65}><Briefcase /></Pop>
      <Lbl at={24.9} t={t} x={560} y={790} w={300} fill={P.yellow} r={-1} size={34}>chia việc</Lbl>
      <Pop t={t} at={26.2} x={230} y={1030}><Coin r={62} /></Pop>
      <Lbl at={27.3} t={t} x={560} y={1030} w={380} fill={P.mint} r={1} size={34}>bàn chuyện chi tiêu</Lbl>
      <Pop t={t} at={28.9} x={200} y={1270} s={1.2}><Heart /></Pop>
      <Pop t={t} at={30.0} x={310} y={1280} s={0.55}><Clock t={t} /></Pop>
      <Lbl at={30.0} t={t} x={590} y={1270} w={300} fill={P.peach} r={-1} size={34}>chờ nhau</Lbl>
    </g>
  </g>
);

// 6. BỐN TRỤ · MỘT CẶP XUNG KHÔNG QUYẾT ĐỊNH CẢ LÁ SỐ 31.19–36.68
const S6: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={31.24} note="Bát tự có" text="Bốn trụ" size={140} />
    <g filter="url(#wob)">
      {PIL.map((n, i) => (
        <Pop key={n} t={t} at={31.6 + i * 0.25} x={190 + i * 195} y={900} s={0.8}><Pillar name={n} fill={PF[i]} /></Pop>
      ))}
      <Pop t={t} at={32.9} x={480} y={1110}><Tag w={420} h={80} fill={P.white}><TT size={32} y={11}>mỗi trụ một địa chi</TT></Tag></Pop>
      {A(t, 34.4) > 0.01 && <rect x={120} y={940} width={140} height={110} rx={14} fill="none" stroke={P.red} strokeWidth={8} opacity={A(t, 34.4)} />}
      {A(t, 34.6) > 0.01 && <rect x={310} y={940} width={140} height={110} rx={14} fill="none" stroke={P.red} strokeWidth={8} opacity={A(t, 34.6)} />}
      <Lbl at={35.2} t={t} x={480} y={1290} w={560} fill={P.yellow} r={-1} size={34}>1 cặp xung ≠ cả lá số</Lbl>
      <Note t={t} at={35.4} x={480} y={1400} size={26}>khung minh hoạ · không phải lá số thật</Note>
    </g>
  </g>
);

// 7. KHÔNG PHẢI SỐ PHẬN 36.68–40.63
const S7: React.FC<SP> = ({t}) => <NotDestiny t={t} s={36.68} strikeAt={37.6} gearAt={38.8} okAt={39.2} tint={P.mint} />;

// 8. CTA 40.63–hết · năm sinh hai người
const S8: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={40.7} note="Từng bị nói xung tuổi?" text="Kể nghe nhé" size={135} />
    <g filter="url(#wob)">
      <Pop t={t} at={41.0} x={330} y={980} s={1.2}><Person c={P.blue} mood="talk" /></Pop>
      <Pop t={t} at={41.3} x={630} y={980} s={1.2}><Person c={P.coral} mood="smile" /></Pop>
      <Pop t={t} at={41.6} x={480} y={720} s={0.8}><Tick /></Pop>
      <CommentBar t={t} at={43.1} text="năm sinh của hai người…" y={1200} dur={1.4} />
      <Lbl at={44.6} t={t} x={480} y={1350} w={400} fill={P.mint} r={-1} size={38}>ở phần bình luận</Lbl>
      <ArrowDown t={t} at={44.8} x={480} y={1410} />
    </g>
  </g>
);

const SCENES: Sc[] = [
  {s: 0, e: 4.23, C: S1}, {s: 4.23, e: 12.09, C: S2}, {s: 12.09, e: 19.21, C: S3}, {s: 19.21, e: 23.7, C: S4},
  {s: 23.7, e: 31.19, C: S5}, {s: 31.19, e: 36.68, C: S6}, {s: 36.68, e: 40.63, C: S7}, {s: 40.63, e: 46.38, C: S8},
];

export const BaziR53: React.FC<{guide?: boolean}> = ({guide = false}) => <Shell guide={guide} voice="r53.mp3" phrases={cap.phrases} scenes={SCENES} />;
