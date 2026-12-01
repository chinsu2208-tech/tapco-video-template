import React from 'react';
import {P, Page, A, Pop, TT, Lbl, Head, Person, Tag, Briefcase, Gear, Tick, TermCard, CommentBar, ArrowDown, NotDestiny, Shell, SP, Sc, totalFrames} from './BaziKit';
import {GZ, Note} from './BaziR14';
import {Pillar, PIL, PF, Battery} from './BaziR17';
import cap from './capR61.json';

// ====== Dòng 61 · Sinh 1994 Giáp Tuất, lần đầu quản người, cuối năm chưa quen vai · thập thần & nhịp vận hành · 9 cảnh ======
// Can chi 1994 Giáp Tuất lấy từ bảng STEM/BR. Thập thần là thuật ngữ cố định. Không có lá số thật. Mốc: src/capR61.json (align_sil)
export const R61_TOTAL = totalFrames(45.14);

// 1. HOOK 0–4.7 · 1994 được giao quản người mà lạc vai
const S1: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={0.05} note="Sinh năm 1994" text="Lạc vai mới" size={130} />
    <g filter="url(#wob)">
      <Pop t={t} at={0.6} x={250} y={880} s={0.8} r={-3}><GZ can="Giáp" chi="Tuất" year="1994" /></Pop>
      <Note t={t} at={1.0} x={260} y={1060} size={26}>năm bát tự tính từ Lập xuân</Note>
      <Pop t={t} at={2.2} x={640} y={1000} s={1.15}><Person c={P.blue} mood="flat" /></Pop>
      {[0, 1, 2].map((i) => (
        <Pop key={i} t={t} at={2.6 + i * 0.25} x={520 + i * 120} y={1280} s={0.6}><Person c={[P.mint, P.yellow, P.coral][i]} mood="smile" /></Pop>
      ))}
      <Lbl at={3.9} t={t} x={300} y={1300} w={240} fill={P.yellow} r={-3} size={36}>lạc vai?</Lbl>
    </g>
  </g>
);

// 2. THẬP THẦN, KHÔNG PHẢI NĂNG LỰC 4.7–9.85
const S2: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={4.75} note="Nguyên nhân nằm ở" text="Thập thần" size={145} />
    <g filter="url(#wob)">
      <Pop t={t} at={6.0} x={290} y={950}><Gear r={130} c={P.mint} rot={(t - 6.0) * 30} /></Pop>
      <Lbl at={6.4} t={t} x={290} y={1170} w={260} fill={P.white} r={-2} size={34}>vai trò</Lbl>
      <Pop t={t} at={8.6} x={680} y={950} r={3}><Tag w={260} h={100} fill={P.yellow}><TT size={40} y={14}>năng lực</TT></Tag></Pop>
      <Pop t={t} at={9.0} x={810} y={1050} s={0.6}><Tick /></Pop>
      <Note t={t} at={9.0} x={680} y={1120} size={28}>năng lực vẫn ổn</Note>
    </g>
  </g>
);

// 3. BỐN TRỤ 9.85–14.6
const PAT3 = [10.4, 11.8, 12.0, 12.25];
const S3: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.mint} />
    <Head t={t} at={9.9} note="Bát tự gồm" text="Bốn trụ" size={150} />
    <g filter="url(#wob)">
      {PIL.map((n, i) => (
        <Pop key={n} t={t} at={PAT3[i]} x={190 + i * 195} y={950} s={0.8}><Pillar name={n} fill={PF[i]} /></Pop>
      ))}
      <Lbl at={13.3} t={t} x={480} y={1260} w={500} fill={P.yellow} r={-1} size={36}>mình nhận vai trò nào?</Lbl>
      <Note t={t} at={10.6} x={480} y={1400} size={26}>ô trống · chưa có lá số thật</Note>
    </g>
  </g>
);

// 4. NĂM NHÓM THẬP THẦN 14.6–18.8
const S4: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.yellow} />
    <Head t={t} at={14.65} note="Thập thần chia" text="Năm nhóm" size={145} />
    <g filter="url(#wob)">
      <TermCard t={t} at={14.9} x={200} y={830} vi="Tỉ Kiếp" han="比劫" fill={P.mint} r={-2} w={240} />
      <TermCard t={t} at={15.8} x={480} y={830} vi="Thực Thương" han="食傷" fill={P.coral} w={250} />
      <TermCard t={t} at={16.6} x={760} y={830} vi="Tài" han="財" fill={P.yellow} r={2} w={240} />
      <TermCard t={t} at={17.2} x={335} y={1180} vi="Quan Sát" han="官殺" fill={P.white} r={-1} w={250} />
      <TermCard t={t} at={17.9} x={625} y={1180} vi="Ấn" han="印" fill={P.sky} r={1} w={250} />
    </g>
  </g>
);

// 5. TỪ TỰ THÂN SANG TRÁCH NHIỆM 18.8–25.3
const S5: React.FC<SP> = ({t}) => {
  const arr = A(t, 21.2, 0.8);
  return (
    <g>
      <Page tint={P.peach} />
      <Head t={t} at={18.85} note="Nhịp vận hành" text="Đổi vai" size={150} />
      <g filter="url(#wob)">
        <Pop t={t} at={19.4} x={230} y={1000} s={1.0}><Person c={P.blue} mood="smile" /></Pop>
        <Pop t={t} at={20.1} x={330} y={760} s={0.55}><Tick /></Pop>
        <Note t={t} at={19.8} x={230} y={1080} size={28}>làm tốt việc mình</Note>
        {arr > 0.01 && <path d={`M360 900 L${360 + 180 * arr} 900`} stroke={P.navy} strokeWidth={10} strokeLinecap="round" />}
        <Pop t={t} at={21.7} x={680} y={1000} s={1.0}><Person c={P.blue} mood="flat" /></Pop>
        <Pop t={t} at={22.0} x={800} y={780} s={0.6}><Briefcase /></Pop>
        {[0, 1].map((i) => <Pop key={i} t={t} at={22.2 + i * 0.2} x={590 + i * 180} y={1180} s={0.45}><Person c={[P.mint, P.yellow][i]} mood="smile" /></Pop>)}
        <Lbl at={23.6} t={t} x={300} y={1330} w={260} fill={P.white} r={-2} size={34}>tự thân</Lbl>
        <Lbl at={24.3} t={t} x={660} y={1330} w={300} fill={P.yellow} r={2} size={34}>trách nhiệm</Lbl>
      </g>
    </g>
  );
};

// 6. CÒN QUEN KIỂU CŨ · CUỐI NĂM MỆT 25.3–32.5
const S6: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.sky} />
    <Head t={t} at={25.35} note="Nói đơn giản hơn" text="Chưa quen vai" size={120} />
    <g filter="url(#wob)">
      <Pop t={t} at={27.5} x={280} y={840} r={-3}><Tag w={260} h={100} fill={P.white}><TT size={38} y={13}>kiểu cũ</TT></Tag></Pop>
      <Pop t={t} at={29.0} x={680} y={840} r={3}><Tag w={260} h={100} fill={P.mint}><TT size={38} y={13}>vai mới</TT></Tag></Pop>
      <Pop t={t} at={26.9} x={480} y={1150} s={1.15}><Person c={P.blue} mood="sad" /></Pop>
      <Pop t={t} at={30.6} x={250} y={1260}><Battery k={0.25 - 0.1 * A(t, 31.0, 1.0)} /></Pop>
      <Note t={t} at={30.8} x={250} y={1360} size={28}>cuối năm thấy mệt</Note>
    </g>
  </g>
);

// 7. RẤT BÌNH THƯỜNG · NHIỀU NGƯỜI GIÁP TUẤT CŨNG VẬY 32.5–36.9
const S7: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.mint} />
    <Head t={t} at={32.55} note="Điều này" text="Rất bình thường" size={110} />
    <g filter="url(#wob)">
      <Pop t={t} at={33.3} x={780} y={760} s={0.7}><Tick /></Pop>
      <Pop t={t} at={34.6} x={250} y={900} s={0.75} r={-3}><GZ can="Giáp" chi="Tuất" year="1994" /></Pop>
      {[0, 1, 2].map((i) => (
        <Pop key={i} t={t} at={34.3 + i * 0.3} x={500 + i * 130} y={1150} s={0.75}><Person c={[P.blue, P.coral, P.yellow][i]} mood="flat" /></Pop>
      ))}
      <Lbl at={35.6} t={t} x={480} y={1330} w={480} fill={P.white} r={-1} size={34}>nhiều người cùng tuổi</Lbl>
    </g>
  </g>
);

// 8. KHÔNG PHẢI SỐ PHẬN 36.9–41.4
const S8: React.FC<SP> = ({t}) => <NotDestiny t={t} s={36.9} strikeAt={37.9} gearAt={39.2} okAt={39.8} tint={P.yellow} />;

// 9. CTA 41.4–hết
const S9: React.FC<SP> = ({t}) => (
  <g>
    <Page tint={P.peach} />
    <Head t={t} at={41.45} note="Bạn sinh năm bao nhiêu?" text="Kể mình nghe" size={125} />
    <g filter="url(#wob)">
      <Pop t={t} at={41.8} x={270} y={860} s={0.8} r={-3}><GZ can="Giáp" chi="Tuất" year="1994" /></Pop>
      <Pop t={t} at={42.2} x={650} y={930} s={1.25}><Person c={P.blue} mood="smile" /></Pop>
      <CommentBar t={t} at={42.8} text="1994 · mới làm quản lý..." y={1110} dur={1.2} />
      <Lbl at={44.0} t={t} x={480} y={1270} w={420} fill={P.mint} r={-1} size={36}>ở phần bình luận</Lbl>
      <ArrowDown t={t} at={44.3} x={480} y={1330} />
    </g>
  </g>
);

const SCENES: Sc[] = [
  {s: 0, e: 4.7, C: S1}, {s: 4.7, e: 9.85, C: S2}, {s: 9.85, e: 14.6, C: S3}, {s: 14.6, e: 18.8, C: S4},
  {s: 18.8, e: 25.3, C: S5}, {s: 25.3, e: 32.5, C: S6}, {s: 32.5, e: 36.9, C: S7}, {s: 36.9, e: 41.4, C: S8},
  {s: 41.4, e: 45.54, C: S9},
];

export const BaziR61: React.FC<{guide?: boolean}> = ({guide = false}) => <Shell guide={guide} voice="r61.mp3" phrases={cap.phrases} scenes={SCENES} />;
