import React from 'react';
import {Composition} from 'remotion';
import {BaziScript, BZ_TOTAL} from './BaziScript';
import {Bazi1992, BZ_TOTAL as T1992} from './Bazi1992';
import {BaziThucThuong, TT_TOTAL} from './BaziThucThuong';
import {BaziR8, R8_TOTAL} from './BaziR8';
import {BaziR9, R9_TOTAL} from './BaziR9';
import {BaziR10, R10_TOTAL} from './BaziR10';
import {BaziR11, R11_TOTAL} from './BaziR11';
import {BaziR12, R12_TOTAL} from './BaziR12';
import {BaziR13, R13_TOTAL} from './BaziR13';
import {BaziR14, R14_TOTAL} from './BaziR14';
import {BaziR15, R15_TOTAL} from './BaziR15';
import {BaziR16, R16_TOTAL} from './BaziR16';
import {BaziR17, R17_TOTAL} from './BaziR17';
import {BaziR18, R18_TOTAL} from './BaziR18';
import {BaziR19, R19_TOTAL} from './BaziR19';
import {BaziR20, R20_TOTAL} from './BaziR20';
import {BaziR21, R21_TOTAL} from './BaziR21';
import {BaziR22, R22_TOTAL} from './BaziR22';
import {BaziR23, R23_TOTAL} from './BaziR23';
import {BaziR24, R24_TOTAL} from './BaziR24';
import {BaziR25, R25_TOTAL} from './BaziR25';
import {BaziR26, R26_TOTAL} from './BaziR26';
import {BaziR27, R27_TOTAL} from './BaziR27';
import {BaziR28, R28_TOTAL} from './BaziR28';
import {BaziR29, R29_TOTAL} from './BaziR29';
import {BaziR30, R30_TOTAL} from './BaziR30';
import {BaziR31, R31_TOTAL} from './BaziR31';
import {BaziR32, R32_TOTAL} from './BaziR32';
import {BaziR33, R33_TOTAL} from './BaziR33';
import {BaziR34, R34_TOTAL} from './BaziR34';
import {BaziR35, R35_TOTAL} from './BaziR35';
import {BaziR36, R36_TOTAL} from './BaziR36';
import {BaziR37, R37_TOTAL} from './BaziR37';
import {BaziR38, R38_TOTAL} from './BaziR38';
import {BaziR39, R39_TOTAL} from './BaziR39';
import {BaziR40, R40_TOTAL} from './BaziR40';
import {BaziR41, R41_TOTAL} from './BaziR41';
import {BaziR42, R42_TOTAL} from './BaziR42';
import {BaziR43, R43_TOTAL} from './BaziR43';
import {BaziR44, R44_TOTAL} from './BaziR44';
import {BaziR45, R45_TOTAL} from './BaziR45';
import {BaziR46, R46_TOTAL} from './BaziR46';
import {BaziR47, R47_TOTAL} from './BaziR47';
import {BaziR48, R48_TOTAL} from './BaziR48';
import {BaziR49, R49_TOTAL} from './BaziR49';
import {BaziR50, R50_TOTAL} from './BaziR50';
import {BaziR51, R51_TOTAL} from './BaziR51';
import {BaziR52, R52_TOTAL} from './BaziR52';
import {BaziR53, R53_TOTAL} from './BaziR53';
import {BaziR54, R54_TOTAL} from './BaziR54';
import {BaziR55, R55_TOTAL} from './BaziR55';
import {BaziR56, R56_TOTAL} from './BaziR56';
import {BaziR57, R57_TOTAL} from './BaziR57';
import {BaziR58, R58_TOTAL} from './BaziR58';
import {BaziR59, R59_TOTAL} from './BaziR59';
import {BaziR60, R60_TOTAL} from './BaziR60';
import {BaziR61, R61_TOTAL} from './BaziR61';
import {BaziR62, R62_TOTAL} from './BaziR62';

export const Root: React.FC = () => (
  <>
    <Composition id="BaziScript" component={BaziScript} width={1080} height={1920} fps={30} durationInFrames={BZ_TOTAL} />
    <Composition id="BaziScript15" component={BaziScript} width={1080} height={1920} fps={15} durationInFrames={Math.round(BZ_TOTAL / 2)} />
    <Composition id="Bazi1992" component={Bazi1992} width={1080} height={1920} fps={30} durationInFrames={T1992} />
    <Composition id="Bazi1992-15" component={Bazi1992} width={1080} height={1920} fps={15} durationInFrames={Math.round(T1992 / 2)} />
    <Composition id="BaziThucThuong" component={BaziThucThuong} width={1080} height={1920} fps={30} durationInFrames={TT_TOTAL} />
    <Composition id="BaziThucThuong-15" component={BaziThucThuong} width={1080} height={1920} fps={15} durationInFrames={Math.round(TT_TOTAL / 2)} />
    <Composition id="BaziThucThuong-guide" component={BaziThucThuong} width={1080} height={1920} fps={15} durationInFrames={Math.round(TT_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR8" component={BaziR8} width={1080} height={1920} fps={30} durationInFrames={R8_TOTAL} />
    <Composition id="BaziR8-15" component={BaziR8} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R8_TOTAL / 2)} />
    <Composition id="BaziR8-guide" component={BaziR8} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R8_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR9" component={BaziR9} width={1080} height={1920} fps={30} durationInFrames={R9_TOTAL} />
    <Composition id="BaziR9-15" component={BaziR9} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R9_TOTAL / 2)} />
    <Composition id="BaziR9-guide" component={BaziR9} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R9_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR10" component={BaziR10} width={1080} height={1920} fps={30} durationInFrames={R10_TOTAL} />
    <Composition id="BaziR10-15" component={BaziR10} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R10_TOTAL / 2)} />
    <Composition id="BaziR10-guide" component={BaziR10} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R10_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR11" component={BaziR11} width={1080} height={1920} fps={30} durationInFrames={R11_TOTAL} />
    <Composition id="BaziR11-15" component={BaziR11} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R11_TOTAL / 2)} />
    <Composition id="BaziR11-guide" component={BaziR11} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R11_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR12" component={BaziR12} width={1080} height={1920} fps={30} durationInFrames={R12_TOTAL} />
    <Composition id="BaziR12-15" component={BaziR12} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R12_TOTAL / 2)} />
    <Composition id="BaziR12-guide" component={BaziR12} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R12_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR13" component={BaziR13} width={1080} height={1920} fps={30} durationInFrames={R13_TOTAL} />
    <Composition id="BaziR13-15" component={BaziR13} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R13_TOTAL / 2)} />
    <Composition id="BaziR13-guide" component={BaziR13} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R13_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR14" component={BaziR14} width={1080} height={1920} fps={30} durationInFrames={R14_TOTAL} />
    <Composition id="BaziR14-15" component={BaziR14} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R14_TOTAL / 2)} />
    <Composition id="BaziR14-guide" component={BaziR14} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R14_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR15" component={BaziR15} width={1080} height={1920} fps={30} durationInFrames={R15_TOTAL} />
    <Composition id="BaziR15-15" component={BaziR15} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R15_TOTAL / 2)} />
    <Composition id="BaziR15-guide" component={BaziR15} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R15_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR16" component={BaziR16} width={1080} height={1920} fps={30} durationInFrames={R16_TOTAL} />
    <Composition id="BaziR16-15" component={BaziR16} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R16_TOTAL / 2)} />
    <Composition id="BaziR16-guide" component={BaziR16} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R16_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR17" component={BaziR17} width={1080} height={1920} fps={30} durationInFrames={R17_TOTAL} />
    <Composition id="BaziR17-15" component={BaziR17} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R17_TOTAL / 2)} />
    <Composition id="BaziR17-guide" component={BaziR17} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R17_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR18" component={BaziR18} width={1080} height={1920} fps={30} durationInFrames={R18_TOTAL} />
    <Composition id="BaziR18-15" component={BaziR18} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R18_TOTAL / 2)} />
    <Composition id="BaziR18-guide" component={BaziR18} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R18_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR19" component={BaziR19} width={1080} height={1920} fps={30} durationInFrames={R19_TOTAL} />
    <Composition id="BaziR19-15" component={BaziR19} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R19_TOTAL / 2)} />
    <Composition id="BaziR19-guide" component={BaziR19} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R19_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR20" component={BaziR20} width={1080} height={1920} fps={30} durationInFrames={R20_TOTAL} />
    <Composition id="BaziR20-15" component={BaziR20} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R20_TOTAL / 2)} />
    <Composition id="BaziR20-guide" component={BaziR20} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R20_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR21" component={BaziR21} width={1080} height={1920} fps={30} durationInFrames={R21_TOTAL} />
    <Composition id="BaziR21-15" component={BaziR21} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R21_TOTAL / 2)} />
    <Composition id="BaziR21-guide" component={BaziR21} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R21_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR22" component={BaziR22} width={1080} height={1920} fps={30} durationInFrames={R22_TOTAL} />
    <Composition id="BaziR22-15" component={BaziR22} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R22_TOTAL / 2)} />
    <Composition id="BaziR22-guide" component={BaziR22} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R22_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR23" component={BaziR23} width={1080} height={1920} fps={30} durationInFrames={R23_TOTAL} />
    <Composition id="BaziR23-15" component={BaziR23} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R23_TOTAL / 2)} />
    <Composition id="BaziR23-guide" component={BaziR23} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R23_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR24" component={BaziR24} width={1080} height={1920} fps={30} durationInFrames={R24_TOTAL} />
    <Composition id="BaziR24-15" component={BaziR24} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R24_TOTAL / 2)} />
    <Composition id="BaziR24-guide" component={BaziR24} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R24_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR25" component={BaziR25} width={1080} height={1920} fps={30} durationInFrames={R25_TOTAL} />
    <Composition id="BaziR25-15" component={BaziR25} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R25_TOTAL / 2)} />
    <Composition id="BaziR25-guide" component={BaziR25} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R25_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR26" component={BaziR26} width={1080} height={1920} fps={30} durationInFrames={R26_TOTAL} />
    <Composition id="BaziR26-15" component={BaziR26} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R26_TOTAL / 2)} />
    <Composition id="BaziR26-guide" component={BaziR26} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R26_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR27" component={BaziR27} width={1080} height={1920} fps={30} durationInFrames={R27_TOTAL} />
    <Composition id="BaziR27-15" component={BaziR27} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R27_TOTAL / 2)} />
    <Composition id="BaziR27-guide" component={BaziR27} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R27_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR28" component={BaziR28} width={1080} height={1920} fps={30} durationInFrames={R28_TOTAL} />
    <Composition id="BaziR28-15" component={BaziR28} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R28_TOTAL / 2)} />
    <Composition id="BaziR28-guide" component={BaziR28} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R28_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR29" component={BaziR29} width={1080} height={1920} fps={30} durationInFrames={R29_TOTAL} />
    <Composition id="BaziR29-15" component={BaziR29} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R29_TOTAL / 2)} />
    <Composition id="BaziR29-guide" component={BaziR29} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R29_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR30" component={BaziR30} width={1080} height={1920} fps={30} durationInFrames={R30_TOTAL} />
    <Composition id="BaziR30-15" component={BaziR30} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R30_TOTAL / 2)} />
    <Composition id="BaziR30-guide" component={BaziR30} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R30_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR31" component={BaziR31} width={1080} height={1920} fps={30} durationInFrames={R31_TOTAL} />
    <Composition id="BaziR31-15" component={BaziR31} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R31_TOTAL / 2)} />
    <Composition id="BaziR31-guide" component={BaziR31} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R31_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR32" component={BaziR32} width={1080} height={1920} fps={30} durationInFrames={R32_TOTAL} />
    <Composition id="BaziR32-15" component={BaziR32} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R32_TOTAL / 2)} />
    <Composition id="BaziR32-guide" component={BaziR32} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R32_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR33" component={BaziR33} width={1080} height={1920} fps={30} durationInFrames={R33_TOTAL} />
    <Composition id="BaziR33-15" component={BaziR33} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R33_TOTAL / 2)} />
    <Composition id="BaziR33-guide" component={BaziR33} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R33_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR34" component={BaziR34} width={1080} height={1920} fps={30} durationInFrames={R34_TOTAL} />
    <Composition id="BaziR34-15" component={BaziR34} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R34_TOTAL / 2)} />
    <Composition id="BaziR34-guide" component={BaziR34} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R34_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR35" component={BaziR35} width={1080} height={1920} fps={30} durationInFrames={R35_TOTAL} />
    <Composition id="BaziR35-15" component={BaziR35} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R35_TOTAL / 2)} />
    <Composition id="BaziR35-guide" component={BaziR35} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R35_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR36" component={BaziR36} width={1080} height={1920} fps={30} durationInFrames={R36_TOTAL} />
    <Composition id="BaziR36-15" component={BaziR36} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R36_TOTAL / 2)} />
    <Composition id="BaziR36-guide" component={BaziR36} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R36_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR37" component={BaziR37} width={1080} height={1920} fps={30} durationInFrames={R37_TOTAL} />
    <Composition id="BaziR37-15" component={BaziR37} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R37_TOTAL / 2)} />
    <Composition id="BaziR37-guide" component={BaziR37} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R37_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR38" component={BaziR38} width={1080} height={1920} fps={30} durationInFrames={R38_TOTAL} />
    <Composition id="BaziR38-15" component={BaziR38} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R38_TOTAL / 2)} />
    <Composition id="BaziR38-guide" component={BaziR38} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R38_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR39" component={BaziR39} width={1080} height={1920} fps={30} durationInFrames={R39_TOTAL} />
    <Composition id="BaziR39-15" component={BaziR39} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R39_TOTAL / 2)} />
    <Composition id="BaziR39-guide" component={BaziR39} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R39_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR40" component={BaziR40} width={1080} height={1920} fps={30} durationInFrames={R40_TOTAL} />
    <Composition id="BaziR40-15" component={BaziR40} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R40_TOTAL / 2)} />
    <Composition id="BaziR40-guide" component={BaziR40} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R40_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR41" component={BaziR41} width={1080} height={1920} fps={30} durationInFrames={R41_TOTAL} />
    <Composition id="BaziR41-15" component={BaziR41} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R41_TOTAL / 2)} />
    <Composition id="BaziR41-guide" component={BaziR41} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R41_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR42" component={BaziR42} width={1080} height={1920} fps={30} durationInFrames={R42_TOTAL} />
    <Composition id="BaziR42-15" component={BaziR42} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R42_TOTAL / 2)} />
    <Composition id="BaziR42-guide" component={BaziR42} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R42_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR43" component={BaziR43} width={1080} height={1920} fps={30} durationInFrames={R43_TOTAL} />
    <Composition id="BaziR43-15" component={BaziR43} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R43_TOTAL / 2)} />
    <Composition id="BaziR43-guide" component={BaziR43} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R43_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR44" component={BaziR44} width={1080} height={1920} fps={30} durationInFrames={R44_TOTAL} />
    <Composition id="BaziR44-15" component={BaziR44} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R44_TOTAL / 2)} />
    <Composition id="BaziR44-guide" component={BaziR44} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R44_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR45" component={BaziR45} width={1080} height={1920} fps={30} durationInFrames={R45_TOTAL} />
    <Composition id="BaziR45-15" component={BaziR45} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R45_TOTAL / 2)} />
    <Composition id="BaziR45-guide" component={BaziR45} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R45_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR46" component={BaziR46} width={1080} height={1920} fps={30} durationInFrames={R46_TOTAL} />
    <Composition id="BaziR46-15" component={BaziR46} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R46_TOTAL / 2)} />
    <Composition id="BaziR46-guide" component={BaziR46} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R46_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR47" component={BaziR47} width={1080} height={1920} fps={30} durationInFrames={R47_TOTAL} />
    <Composition id="BaziR47-15" component={BaziR47} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R47_TOTAL / 2)} />
    <Composition id="BaziR47-guide" component={BaziR47} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R47_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR48" component={BaziR48} width={1080} height={1920} fps={30} durationInFrames={R48_TOTAL} />
    <Composition id="BaziR48-15" component={BaziR48} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R48_TOTAL / 2)} />
    <Composition id="BaziR48-guide" component={BaziR48} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R48_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR49" component={BaziR49} width={1080} height={1920} fps={30} durationInFrames={R49_TOTAL} />
    <Composition id="BaziR49-15" component={BaziR49} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R49_TOTAL / 2)} />
    <Composition id="BaziR49-guide" component={BaziR49} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R49_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR50" component={BaziR50} width={1080} height={1920} fps={30} durationInFrames={R50_TOTAL} />
    <Composition id="BaziR50-15" component={BaziR50} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R50_TOTAL / 2)} />
    <Composition id="BaziR50-guide" component={BaziR50} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R50_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR51" component={BaziR51} width={1080} height={1920} fps={30} durationInFrames={R51_TOTAL} />
    <Composition id="BaziR51-15" component={BaziR51} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R51_TOTAL / 2)} />
    <Composition id="BaziR51-guide" component={BaziR51} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R51_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR52" component={BaziR52} width={1080} height={1920} fps={30} durationInFrames={R52_TOTAL} />
    <Composition id="BaziR52-15" component={BaziR52} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R52_TOTAL / 2)} />
    <Composition id="BaziR52-guide" component={BaziR52} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R52_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR53" component={BaziR53} width={1080} height={1920} fps={30} durationInFrames={R53_TOTAL} />
    <Composition id="BaziR53-15" component={BaziR53} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R53_TOTAL / 2)} />
    <Composition id="BaziR53-guide" component={BaziR53} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R53_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR54" component={BaziR54} width={1080} height={1920} fps={30} durationInFrames={R54_TOTAL} />
    <Composition id="BaziR54-15" component={BaziR54} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R54_TOTAL / 2)} />
    <Composition id="BaziR54-guide" component={BaziR54} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R54_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR55" component={BaziR55} width={1080} height={1920} fps={30} durationInFrames={R55_TOTAL} />
    <Composition id="BaziR55-15" component={BaziR55} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R55_TOTAL / 2)} />
    <Composition id="BaziR55-guide" component={BaziR55} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R55_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR56" component={BaziR56} width={1080} height={1920} fps={30} durationInFrames={R56_TOTAL} />
    <Composition id="BaziR56-15" component={BaziR56} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R56_TOTAL / 2)} />
    <Composition id="BaziR56-guide" component={BaziR56} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R56_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR57" component={BaziR57} width={1080} height={1920} fps={30} durationInFrames={R57_TOTAL} />
    <Composition id="BaziR57-15" component={BaziR57} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R57_TOTAL / 2)} />
    <Composition id="BaziR57-guide" component={BaziR57} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R57_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR58" component={BaziR58} width={1080} height={1920} fps={30} durationInFrames={R58_TOTAL} />
    <Composition id="BaziR58-15" component={BaziR58} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R58_TOTAL / 2)} />
    <Composition id="BaziR58-guide" component={BaziR58} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R58_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR59" component={BaziR59} width={1080} height={1920} fps={30} durationInFrames={R59_TOTAL} />
    <Composition id="BaziR59-15" component={BaziR59} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R59_TOTAL / 2)} />
    <Composition id="BaziR59-guide" component={BaziR59} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R59_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR60" component={BaziR60} width={1080} height={1920} fps={30} durationInFrames={R60_TOTAL} />
    <Composition id="BaziR60-15" component={BaziR60} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R60_TOTAL / 2)} />
    <Composition id="BaziR60-guide" component={BaziR60} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R60_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR61" component={BaziR61} width={1080} height={1920} fps={30} durationInFrames={R61_TOTAL} />
    <Composition id="BaziR61-15" component={BaziR61} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R61_TOTAL / 2)} />
    <Composition id="BaziR61-guide" component={BaziR61} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R61_TOTAL / 2)} defaultProps={{guide: true}} />
    <Composition id="BaziR62" component={BaziR62} width={1080} height={1920} fps={30} durationInFrames={R62_TOTAL} />
    <Composition id="BaziR62-15" component={BaziR62} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R62_TOTAL / 2)} />
    <Composition id="BaziR62-guide" component={BaziR62} width={1080} height={1920} fps={15} durationInFrames={Math.ceil(R62_TOTAL / 2)} defaultProps={{guide: true}} />
  </>
);
