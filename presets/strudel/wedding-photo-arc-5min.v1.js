// phaseveil / strudel / wedding-photo-arc-5min — FIRST DRAFT (v1, frozen)
// 第一版归档：约 5 分钟（120 cycles × setcps(0.4) ≈ 300s）
// 主线的迭代请编辑 wedding-photo-arc-5min.js；本文件仅作对照保留。

setcps(0.4)

arrange(
  // ── 1) 约 50s · 童年 / 开场：极简，便于观众「读懂」live coding（稀疏钢琴 + 极轻 rim）
  [
    20,
    stack(
      note("<c4 ~ ~ ~ eb4 ~ ~ ~ g4 ~ ~ ~ ~>")
        .s("piano")
        .gain(0.34)
        .release(0.58)
        .room(0.14),
      s("~ rim ~ ~")
        .bank("RolandTR808")
        .gain(0.12)
        .hpf(1400)
    ),
  ],
  // ── 2) 约 60s · 成长：四拍律动进入，情绪垫高（808/909 + 钢琴和声）
  [
    24,
    stack(
      s("bd ~ bd ~").bank("RolandTR808").gain(0.92),
      s("~ cp ~ cp").bank("RolandTR909").gain(0.56).room(0.14),
      s("hh*8").bank("RolandTR808").n("0 1 0 2").gain(0.15).cut(1).hpf(5200),
      note("<c3 ~ eb3 ~ g3 ~>")
        .s("piano")
        .gain(0.24)
        .lpf(1000)
        .release(0.22)
        .clip(0.82),
      note("<[c4,eb4,g4] ~ [bb3,d4,g4] ~>")
        .s("piano")
        .gain(0.1)
        .room(0.32)
        .release(0.38)
    ),
  ],
  // ── 3) 约 75s · 各阶段：鼓型与 bank 轮换、hh 数字留白、和声疏密变化
  [
    30,
    stack(
      s("<bd [~ bd] bd ~> <bd ~ ~ ~>")
        .bank("<RolandTR808 RolandTR909>")
        .gain(0.94),
      s("<~ cp ~ ~> <cp ~ cp ~>")
        .bank("RolandTR909")
        .gain(0.6)
        .room(0.2),
      s("hh*16")
        .bank("RolandTR808")
        .mask("<1 1 1 0 1 0 1 1 0 1 1 0 1 0 0 1>")
        .gain(0.14)
        .cut(1)
        .hpf(5600),
      note("<c2 ~ eb2 ~ g1 ~ ~>")
        .s("piano")
        .gain(0.28)
        .lpf(sine.range(420, 1200).slow(24))
        .release(0.24),
      note("<[c4,eb4,g4] ~ ~ [bb3,d4,g4] ~ [ab3,c4,eb4] ~>")
        .s("piano")
        .gain(0.12)
        .room(0.4)
        .release(0.42)
    ),
  ],
  // ── 4) 约 65s · 推向合照前的高潮：更密的 kick、rim 点缀、宽和弦
  [
    26,
    stack(
      s("bd*2 ~ bd ~ [bd bd] ~").bank("RolandTR909").gain(0.98),
      s("~ sd ~ cp").bank("RolandTR909").gain(0.68).room(0.16),
      s("[hh oh]*4").bank("RolandTR808").gain(0.19).cut(1).hpf(4800),
      s("rim*8").bank("RolandTR808").gain(0.32).mask("1 0 1 0 1 1 0 1").hpf(2200),
      note("<c2 eb2 g2 bb2>").s("piano").gain(0.32).lpf(1500).release(0.16),
      note("<[c4,eb4,g4,bb4] [g3,bb3,d4,f4]>")
        .s("piano")
        .gain(0.15)
        .room(0.36)
        .release(0.26)
    ),
  ],
  // ── 5) 约 50s · 高潮后静下来：仅钢琴，大段 ~ 留白，结尾落在 C（纯净收束）
  [
    20,
    stack(
      note("<~ ~ ~ ~ ~ ~ c4 ~ ~ ~ eb4 ~ g4 ~ bb4 ~ ~ c5 ~ ~ g4 ~ eb4 ~ c4 ~ ~ ~ ~>")
        .s("piano")
        .gain(0.46)
        .release(0.72)
        .room(0.22)
        .lpf(6200),
      note("<~ ~ g3 bb3 ~ ~ ~ ~ ~ c4 ~ ~ ~ ~ ~ eb4 ~ ~ ~ ~ ~ ~>")
        .s("piano")
        .gain(0.16)
        .release(0.68)
        .room(0.28)
    ),
  ]
).clip(0.93)
