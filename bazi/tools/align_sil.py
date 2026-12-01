#!/usr/bin/env python3
"""Căn mệnh đề theo khoảng lặng (ffmpeg silencedetect) + quy hoạch động.
Mỗi ranh giới mệnh đề phải rơi vào 1 khoảng lặng; khoảng lặng thừa nằm giữa mệnh đề; mệnh đề có thể gộp (phạt).
Dùng: python3 tools/align_sil.py voice.mp3 script.txt out.json [--db -35] [--d 0.2] [--maxw 4]"""
import sys, re, json, math, subprocess, argparse
ap = argparse.ArgumentParser(); ap.add_argument('audio'); ap.add_argument('script'); ap.add_argument('out')
ap.add_argument('--db', type=float, default=-35); ap.add_argument('--d', type=float, default=0.2); ap.add_argument('--maxw', type=int, default=4)
a = ap.parse_args()
err = subprocess.run(['ffmpeg', '-hide_banner', '-i', a.audio, '-af', f'silencedetect=n={a.db}dB:d={a.d}', '-f', 'null', '-'], capture_output=True, text=True).stderr
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', a.audio], capture_output=True, text=True).stdout)
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', err)]
se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', err)]
sil = list(zip(ss, se + [dur] * (len(ss) - len(se))))
t0, t1 = 0.0, dur
if sil and sil[0][0] < 0.05: t0 = sil[0][1]; sil = sil[1:]
if sil and sil[-1][1] >= dur - 0.05: t1 = sil[-1][0]; sil = sil[:-1]
# điểm ranh giới: P[0]=đầu, P[k]=khoảng lặng, P[-1]=cuối; mỗi điểm có (kết thúc tiếng trước, bắt đầu tiếng sau)
P = [(t0, t0)] + sil + [(t1, t1)]
txt = open(a.script, encoding='utf-8').read().replace('\n', ' ').strip()
clauses = [c for c in re.split(r'(?<=[,.:?!])\s+', txt) if c]
syl = [len(c.split()) for c in clauses]
N, K = len(clauses), len(P)
rate = (t1 - t0 - sum(e - s for s, e in sil) * 0.5) / sum(syl)
INF = 1e18
C = [[INF] * K for _ in range(N + 1)]; B = [[None] * K for _ in range(N + 1)]
C[0][0] = 0
for i in range(1, N + 1):
    for j in range(1, K):
        best = (INF, None)
        for g in range(1, 4):  # gộp tối đa 3 mệnh đề
            i0 = i - g
            if i0 < 0: break
            sy = sum(syl[i0:i])
            for k in range(j):
                if C[i0][k] >= INF: continue
                d = P[j][0] - P[k][1]
                if d <= 0.1: continue
                inner = sum(min(e, P[j][0]) - max(s, P[k][1]) for s, e in P[k + 1:j]) if j - k > 1 else 0
                c = C[i0][k] + math.log(max(d - 0.6 * inner, 0.05) / (sy * rate)) ** 2 + 0.35 * (g - 1) + 0.05 * (j - k - 1)
                if c < best[0]: best = (c, (i0, k))
        C[i][j], B[i][j] = best
i, j = N, K - 1
segs = []
while i > 0:
    i0, k = B[i][j]; segs.append((i0, i, P[k][1], P[j][0])); i, j = i0, k
segs.reverse()
out_cl, phrases = [], []
for i0, i1, s, e in segs:
    tot = sum(syl[i0:i1]); acc = 0
    for ci in range(i0, i1):
        cs = s + (e - s) * acc / tot; acc += syl[ci]; ce = s + (e - s) * acc / tot
        ws = clauses[ci].split(); step = (ce - cs) / len(ws)
        words = [{'text': w, 's': round(cs + step * n, 2), 'e': round(cs + step * (n + 1), 2)} for n, w in enumerate(ws)]
        out_cl.append({'text': clauses[ci], 's': round(cs, 2), 'e': round(ce, 2), 'words': words, 'syl': float(len(ws))})
        n = math.ceil(len(ws) / a.maxw); per = len(ws) / n
        for q in range(n):
            a_, b_ = round(q * per), round((q + 1) * per)
            phrases.append({'text': ' '.join(ws[a_:b_]), 's': words[a_]['s'], 'e': words[b_ - 1]['e']})
json.dump({'clauses': out_cl, 'phrases': phrases, 'voiceEnd': round(t1, 2), 'total': round(dur, 2)}, open(a.out, 'w'), ensure_ascii=False, indent=1)
for c in out_cl: print(f"{c['s']:6.2f} {c['e']:6.2f}  {c['text']}")
