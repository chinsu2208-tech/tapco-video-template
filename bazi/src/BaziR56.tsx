import React from 'react';
import {P, L, Page, A, Pop, TT, Lbl, Head, Person, Tag, Calendar, Clock, Block, Bolt, Burst, TermCard, CommentBar, ArrowDown, NotDestiny, Tick, Shell, SP, Sc, totalFrames} from './BaziKit';
import {Note, Heart} from './BaziR14';
import {Pillar, PIL, PF} from './BaziR17';
import {Scale, Sign} from './BaziR23';
import cap from './capR56.json';

// ====== Dòng 56 · 3 kiểu áp lực cuối năm của người đi làm · Quan Sát / Ấn – Thực Thương / Tỉ Kiếp · 10 cảnh ======
// Không có lá số thật; ba kiểu là khung minh hoạ theo thập thần. Mốc: src/capR56.json (align_dp)
export const R56_TOTAL = totalFrames(43.68);

// 1. HOOK 0–3.76 · việc xong dần mà lòng không yên
const S1: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={0.05} note="Người đi làm, cuối năm" text="Lòng chưa yên" size={120} />
    <g filter="url(#wob)">
      <Pop t={t} at={0.5} x={250} y={820} r={-4}><Calendar label="tháng 12" /></Pop>
      <Pop t={t} at={1.0} x={620} y={1180} s={1.25}><Person c={P.blue} mood="flat" /></Pop>
      {[0, 1, 2].map((i) => (
        <Pop key={i} t={t} at={1.8 + i * 0.3} x={250} y={1060 + i * 100}><Tag w={250} h={76} fill={P.white}><TT size={30} y={10}>việc {i + 1}</TT></Tag></Pop>
      ))}
      {[0, 1, 2].map((i) => <Pop key={'k' + i} t={t} at={2.1 + i * 0.3} x={410} y={1060 + i * 100} s={0.7}><Tick /></Pop>)}
      <Pop t={t} at={3.0} x={760} y={900} s={0.9}><Heart c={P.coral} /></Pop>
      <Pop t={t} at={3.2} x={820} y={820} s={0.35}><Bolt /></Pop>
    </g>
  </g>
);

// 2. ÍT NGƯỜI ĐỂ Ý · NHẬT CHỦ PHẢN ỨNG VỚI ÁP LỰC 3.76–9.55
const S2: React.FC<SP> = ({t}) => {
  const press = A(t, 8.6, 0.8);
  return (
    <g>
      <Page tint={P.sky} />
      <Head t={t} at={3.8} note="Ít người để ý" text="Cách phản ứng" size={120} />
      <g filter="url(#wob)">
        <Pop t={t} at={4.6} x={480} y={1220} s={1.3}><Person c={P.mint} mood={press > 0.5 ? 'sad' : 'flat'} /></Pop>
        <Lbl at={7.4} t={t} x={480} y={1420} w={300} fill={P.yellow} r={-1} size={34}>nhật chủ</Lbl>
        <Pop t={t} at={8.4} x={480} y={760 + 120 * press} s={0.9}><Block w={380} h={150} txt="áp lực" /></Pop>
        <Pop t={t} at={9.0} x={780} y={980} s={0.8}><Burst txt="!" /></Pop>
      </g>
    </g>
  );
};

// 3. BỐN TRỤ · NHẬT CHỦ = THIÊN CAN TRỤ NGÀY 9.55–18.66
const PAT3 = [11.5, 12.7, 14.8, 16.2];
const S3: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.mint} />
    <Head t={t} at={9.6} note="Bát tự gồm" text="Bốn trụ" size={150} />
    <g filter="url(#wob)">
      {PIL.map((n, i) => (
        <Pop key={n} t={t} at={PAT3[i]} x={190 + i * 195} y={950} s={0.8}><Pillar name={n} fill={PF[i]} hi={i === 2 ? A(t, 17.6, 0.4) : 0} /></Pop>
      ))}
      <Lbl at={17.8} t={t} x={480} y={1240} w={560} fill={P.white} r={-1} size={34}>can trụ ngày = nhật chủ</Lbl>
      <ArrowDown t={t} at={17.7} x={580} y={1110} />
      <Note t={t} at={12.0} x={480} y={1400} size={26}>ô trống · chưa có lá số thật</Note>
    </g>
  </g>
);

// 4. BA KIỂU ÁP LỰC 18.66–22.0
const S4: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={18.7} note="Nói đơn giản hơn" text="Ba kiểu" size={150} />
    <g filter="url(#wob)">
      {['chạy chỉ tiêu', 'vừa làm vừa tổng kết', 'sợ bị tụt lại'].map((s, i) => (
        <Pop key={i} t={t} at={19.2 + i * 0.9} x={480} y={830 + i * 190} r={i % 2 ? 1.5 : -1.5}>
          <Tag w={620} h={120} fill={[P.coral, P.mint, P.blue][i]}><TT size={44} y={15}>{`${i + 1}. ${s}`}</TT></Tag>
        </Pop>
      ))}
      <Note t={t} at={21.2} x={480} y={1440} size={26}>áp lực cuối năm hay gặp</Note>
    </g>
  </g>
);

// 5. KIỂU 1 · CHẠY CHỈ TIÊU · QUAN SÁT ĐÈ NHẬT CHỦ 22.0–25.24
const S5: React.FC<SP> = ({t}) => {
  const press = A(t, 24.2, 0.6);
  return (
    <g>
      <Page tint={P.peach} />
      <Head t={t} at={22.05} note="Kiểu 1" text="Chạy chỉ tiêu" size={122} />
      <g filter="url(#wob)">
        <Pop t={t} at={22.5} x={250} y={830}><Clock t={t} ring /></Pop>
        <TermCard t={t} at={23.9} x={650} y={760 + 60 * press} vi="Quan Sát" han="官殺" fill={P.silver} r={3} w={300} />
        <Pop t={t} at={23.2} x={580} y={1230} s={1.2}><Person c={P.blue} mood={press > 0.5 ? 'sad' : 'talk'} /></Pop>
        <Lbl at={24.6} t={t} x={300} y={1300} w={300} fill={P.white} r={-2} size={30}>đè lên nhật chủ</Lbl>
      </g>
    </g>
  );
};

// 6. KIỂU 2 · VỪA LÀM VỪA TỔNG KẾT · ẤN & THỰC THƯƠNG KÉO QUA LẠI 25.24–28.26
const S6: React.FC<SP> = ({t}) => {
  const k = t > 26 ? Math.sin((t - 26) * 3.2) : 0;
  return (
    <g>
      <Page tint={P.sky} />
      <Head t={t} at={25.3} note="Kiểu 2" text="Làm & tổng kết" size={112} />
      <g filter="url(#wob)">
        <Pop t={t} at={25.6} x={480} y={980} s={0.95}><Scale k={k} /></Pop>
        <TermCard t={t} at={26.0} x={260} y={1240} vi="Ấn" han="印" fill={P.mint} r={-3} w={240} />
        <TermCard t={t} at={26.6} x={700} y={1240} vi="Thực Thương" han="食傷" fill={P.yellow} r={3} w={300} />
        <Lbl at={27.6} t={t} x={480} y={720} w={300} fill={P.white} r={1} size={32}>kéo qua lại</Lbl>
      </g>
    </g>
  );
};

// 7. KIỂU 3 · SỢ TỤT LẠI · TỈ KIẾP LÊN TIẾNG 28.26–32.51
const S7: React.FC<SP> = ({t}) => {
  const lead = A(t, 29.2, 1.0);
  return (
    <g>
      <Page tint={P.mint} />
      <Head t={t} at={28.3} note="Kiểu 3" text="Sợ tụt lại" size={135} />
      <g filter="url(#wob)">
        <path d="M150 1300 H820" stroke={P.navy} strokeWidth={8} strokeLinecap="round" />
        <Pop t={t} at={28.6} x={300} y={1180} s={1.05}><Person c={P.blue} mood="flat" /></Pop>
        <Pop t={t} at={28.9} x={480 + 140 * lead} y={1180} s={1.05}><Person c={P.peach} mood="smile" /></Pop>
        <Pop t={t} at={29.1} x={560 + 160 * lead} y={1180} s={1.05}><Person c={P.silver} mood="smile" /></Pop>
        <Lbl at={29.5} t={t} x={300} y={1380} w={200} fill={P.white} r={-2} size={30}>mình</Lbl>
        <TermCard t={t} at={30.2} x={480} y={790} vi="Tỉ Kiếp" han="比劫" fill={P.coral} r={-2} w={300} />
      </g>
    </g>
  );
};

// 8. CHẠY VÌ MÌNH HAY VÌ SỢ 32.51–35.98
const S8: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={32.55} note="Điều này có nghĩa là" text="Vì mình hay vì sợ" size={100} />
    <g filter="url(#wob)">
      <Pop t={t} at={33.0} x={480} y={1030} s={1.25}><Sign a="vì mình" b="vì sợ" /></Pop>
      <Pop t={t} at={33.6} x={720} y={1300} s={1.1}><Person c={P.blue} mood="talk" /></Pop>
      <Pop t={t} at={33.8} x={680} y={840} s={0.8}><Tick /></Pop>
      <Pop t={t} at={35.3} x={260} y={1300} s={0.9}><Burst txt="?" size={70} /></Pop>
    </g>
  </g>
);

// 9. KHÔNG PHẢI SỐ PHẬN 35.98–40.07
const S9: React.FC<SP> = ({t}) => <NotDestiny t={t} s={35.98} strikeAt={37.0} gearAt={38.4} okAt={39.3} tint={P.peach} />;

// 10. CTA 40.07–hết
const S10: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={40.1} note="Bạn đang bị" text="Kiểu nào?" size={140} />
    <g filter="url(#wob)">
      {[1, 2, 3].map((i) => (
        <Pop key={i} t={t} at={40.4 + i * 0.25} x={180 + i * 150} y={820}><Tag w={120} h={110} fill={[P.coral, P.mint, P.blue][i - 1]}><TT size={60} y={20}>{i}</TT></Tag></Pop>
      ))}
      <Pop t={t} at={41.2} x={790} y={840} s={0.95}><Person c={P.yellow} mood="smile" /></Pop>
      <CommentBar t={t} at={42.2} text="kiểu 2 · năm sinh..." y={1080} dur={1.0} />
      <Lbl at={42.8} t={t} x={480} y={1250} w={500} fill={P.mint} r={-1} size={36}>năm sinh / nhật chủ</Lbl>
      <ArrowDown t={t} at={43.0} x={480} y={1320} />
    </g>
  </g>
);

const SCENES: Sc[] = [
  {s: 0, e: 3.76, C: S1}, {s: 3.76, e: 9.55, C: S2}, {s: 9.55, e: 18.66, C: S3}, {s: 18.66, e: 22.0, C: S4},
  {s: 22.0, e: 25.24, C: S5}, {s: 25.24, e: 28.26, C: S6}, {s: 28.26, e: 32.51, C: S7}, {s: 32.51, e: 35.98, C: S8},
  {s: 35.98, e: 40.07, C: S9}, {s: 40.07, e: 44.08, C: S10},
];

export const BaziR56: React.FC<{guide?: boolean}> = ({guide = false}) => <Shell guide={guide} voice="r56.mp3" phrases={cap.phrases} scenes={SCENES} />;
