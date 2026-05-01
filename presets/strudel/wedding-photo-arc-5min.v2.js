// phaseveil / strudel / wedding-photo-arc-5min — FROZEN v2
// 本文件为 v2 冻结副本（双高潮改版之前）。当前排练主线见 wedding-photo-arc-5min.js（v3）。
// 约 5 分钟：120 cycles × setcps(0.4) ≈ 300s
// v1：wedding-photo-arc-5min.v1.js
// v2：① 开场 slowcat 叠层 ② 尾段 4+20 cycles ③ 加强高潮一 ④ sine 垫 ⑤ triangle/misc/sh
// 鼓组：tidal-drum-machines（.bank） | 使用：https://strudel.cc/

setcps(0.4)

stack(
  slow(
    120,
    note("c2")
      .s("sine")
      .gain(0.014)
      .lpf(360)
      .release(12)
      .room(0.35)
  ),
  arrange(
    [
      14,
      slowcat(
        slow(
          3,
          stack(
            note("<c4 ~ eb4 ~ g4 ~>")
              .s("piano")
              .gain(0.34)
              .release(0.5)
              .room(0.1)
          )
        ),
        slow(
          3,
          stack(
            note("<c4 ~ ~ eb4 ~ g4 ~>")
              .s("piano")
              .gain(0.34)
              .release(0.5)
              .room(0.11),
            s("rim ~ ~ rim")
              .bank("RolandTR808")
              .gain(0.1)
              .hpf(1500)
          )
        ),
        slow(
          4,
          stack(
            note("<c4 ~ eb4 ~ g4 ~ bb4 ~>")
              .s("piano")
              .gain(0.34)
              .release(0.48)
              .room(0.12),
            s("rim ~ rim ~")
              .bank("RolandTR808")
              .gain(0.11)
              .hpf(1500),
            s("hh*4")
              .bank("RolandTR808")
              .n("0 1 0 1")
              .gain(0.1)
              .cut(1)
              .hpf(6200)
          )
        ),
        slow(
          4,
          stack(
            note("<c4 ~ eb4 ~ g4 ~>")
              .s("piano")
              .gain(0.34)
              .release(0.46)
              .room(0.13),
            s("rim ~ rim ~")
              .bank("RolandTR808")
              .gain(0.11)
              .hpf(1500),
            s("hh*4")
              .bank("RolandTR808")
              .n("0 1 2 1")
              .gain(0.11)
              .cut(1)
              .hpf(6000),
            s("<~ ~ bd ~>")
              .bank("RolandTR808")
              .gain(0.44)
          )
        )
      ),
    ],
    [
      22,
      stack(
        s("bd ~ bd ~").bank("RolandTR808").gain(0.92),
        s("~ cp ~ cp").bank("RolandTR909").gain(0.56).room(0.16),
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
          .room(0.34)
          .release(0.38),
        note("<[c4,eb4,g4] ~ [bb3,d4,g4] ~>")
          .s("triangle")
          .gain(0.052)
          .lpf(2200)
          .release(0.36)
          .room(0.2)
      ),
    ],
    [
      30,
      stack(
        s("<bd [~ bd] bd ~> <bd ~ ~ ~>")
          .bank("<RolandTR808 RolandTR909>")
          .gain(0.94),
        s("<~ cp ~ ~> <cp ~ cp ~>")
          .bank("RolandTR909")
          .gain(0.6)
          .room(0.22),
        s("hh*16")
          .bank("RolandTR808")
          .mask("<1 1 1 0 1 0 1 1 0 1 1 0 1 0 0 1>")
          .gain(0.14)
          .cut(1)
          .hpf(5600),
        s("cb ~ ~ ~ cb ~ ~ ~")
          .bank("RolandTR909")
          .gain(0.065)
          .room(0.14),
        s("misc*8")
          .bank("RolandTR808")
          .gain(0.045)
          .mask("10100101")
          .hpf(2000),
        note("<c2 ~ eb2 ~ g1 ~ ~>")
          .s("piano")
          .gain(0.28)
          .lpf(sine.range(420, 1200).slow(24))
          .release(0.24),
        note("<[c4,eb4,g4] ~ ~ [bb3,d4,g4] ~ [ab3,c4,eb4] ~>")
          .s("piano")
          .gain(0.12)
          .room(0.42)
          .release(0.42),
        note("<g4 bb4 ~ c5 ~>")
          .s("triangle")
          .gain(0.048)
          .lpf(2600)
          .release(0.28)
      ),
    ],
    [
      30,
      stack(
        s("bd*2 ~ bd ~ [bd bd] ~").bank("RolandTR909").gain(1.0),
        s("bd ~ ~ bd").bank("RolandTR808").gain(0.4).mask("10011001"),
        s("~ sd ~ cp").bank("RolandTR909").gain(0.74).room(0.2),
        s("cp ~ cp cp").bank("RolandTR808").gain(0.24).room(0.14),
        s("[hh oh]*4").bank("RolandTR808").gain(0.22).cut(1).hpf(4600),
        s("sh*16")
          .bank("RolandTR909")
          .gain(0.13)
          .mask("1010101101011010")
          .hpf(3000),
        s("rim*8")
          .bank("RolandTR808")
          .gain(0.36)
          .mask("1 0 1 0 1 1 0 1")
          .hpf(2100),
        note("<c2 eb2 g2 bb2>")
          .s("piano")
          .gain(0.38)
          .lpf(1750)
          .release(0.14),
        note("<c2 eb2 g2 bb2>")
          .s("triangle")
          .gain(0.095)
          .lpf(720)
          .release(0.18),
        note("<[c4,eb4,g4,bb4] [g3,bb3,d4,f4] [ab3,c4,eb4,c5] [c4,g4,bb4,d5]>")
          .s("piano")
          .gain(0.18)
          .room(0.42)
          .release(0.22),
        note("<c5 eb5 g5 ~>")
          .s("triangle")
          .gain(0.065)
          .lpf(2800)
          .release(0.14)
      ),
    ],
    [
      24,
      slowcat(
        slow(
          4,
          stack(
            note("<~ c4 ~ ~ eb4 ~ ~ g4 ~ ~ c5 ~>")
              .s("piano")
              .gain(0.42)
              .release(0.62)
              .room(0.28),
            note("<~ g3 ~ bb3 ~ ~ c4 ~ ~>")
              .s("triangle")
              .gain(0.048)
              .lpf(1900)
              .release(0.55),
            s("~ ~ ~ bd")
              .bank("RolandTR808")
              .gain(0.22)
              .room(0.25)
          )
        ),
        slow(
          20,
          stack(
            note("<c4 eb4 g4 bb4 ~ c5 ~ g4 eb4 c4 ~ [eb4,g4,bb4] ~ c5 ~ g4 eb4 c4 ~ ~>")
              .s("piano")
              .gain(0.44)
              .release(0.64)
              .room(0.28)
              .lpf(6400),
            note("<g3 bb3 c4 eb4 ~ g4 bb4 ~ c5 ~ g4 ~ eb4 ~ c4 ~>")
              .s("triangle")
              .gain(0.068)
              .lpf(2400)
              .release(0.52),
            note("<c3 g3 bb3 ~ eb3 ~>")
              .s("sine")
              .gain(0.035)
              .lpf(520)
              .release(0.5)
          )
        )
      ),
    ]
  )
).clip(0.94)
