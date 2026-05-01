// phaseveil / strudel / wedding-photo-arc-5min — FROZEN v4
// 当前主线见 wedding-photo-arc-5min.js（v5+）。
// 约 5 分钟：120 cycles × setcps(0.4) ≈ 300s
// v1 / v2 / v3 冻结：wedding-photo-arc-5min.v1.js … .v3.js
// v4：两次高潮之间极短（1+2 cycles）→ 第二高潮整段鼓组 .fast(2) + crash/ride/tamb/cb/perc/misc/tom + 钢琴 / triangle / square 多层音色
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
    // ── 1) 14 cycles · 童年 / 展示：slowcat 叠层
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
    // ── 2) 22 cycles · 成长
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
    // ── 3) 30 cycles · 各阶段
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
    // ── 4) 30 cycles · 第一高潮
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
    // ── 5) 24 cycles · 1 cycle 气口 + 2 cycles 快蓄力 + 18 cycles 第二高潮（倍速鼓层 + 多打击色）+ 3 cycles 收
    [
      24,
      slowcat(
        slow(
          1,
          stack(
            note("<~ c4 ~ g4 ~>")
              .s("piano")
              .gain(0.38)
              .release(0.52)
              .room(0.3),
            note("<~ g3 ~>")
              .s("triangle")
              .gain(0.038)
              .lpf(2000)
              .release(0.48)
          )
        ),
        slow(
          2,
          stack(
            note("<c4 eb4 g4 c5>")
              .s("piano")
              .gain(0.4)
              .release(0.3)
              .room(0.16),
            s("bd*4")
              .bank("RolandTR909")
              .gain(0.58)
              .fast(2),
            s("hh*16")
              .bank("RolandTR808")
              .gain(0.14)
              .cut(1)
              .hpf(5200),
            s("cr ~ ~ ~")
              .bank("RolandTR909")
              .gain(0.15)
              .room(0.32),
            s("rim*4")
              .bank("RolandTR808")
              .gain(0.26)
          )
        ),
        slow(
          18,
          stack(
            stack(
              s("bd*8")
                .bank("RolandTR909")
                .gain(0.93)
                .mask("10101010"),
              s("bd*8")
                .bank("RolandTR808")
                .gain(0.46)
                .mask("11001100"),
              s("[sd cp]*8")
                .bank("RolandTR909")
                .gain(0.7)
                .room(0.14),
              s("cp*8")
                .bank("RolandTR909")
                .gain(0.4)
                .room(0.1),
              s("hh*32")
                .bank("RolandTR808")
                .gain(0.17)
                .cut(1)
                .hpf(3600),
              s("sh*16")
                .bank("RolandTR909")
                .gain(0.15)
                .hpf(2400),
              s("rim*16")
                .bank("RolandTR808")
                .gain(0.4)
                .mask("1011010110101011"),
              s("cb*8")
                .bank("RolandTR909")
                .gain(0.09)
                .hpf(1200),
              s("cr ~ cr ~")
                .bank("RolandTR909")
                .gain(0.13)
                .room(0.22),
              s("rd*8")
                .bank("RolandTR808")
                .gain(0.09)
                .hpf(4500),
              s("perc*8")
                .bank("RolandTR808")
                .gain(0.09)
                .mask("10101101"),
              s("tb*8")
                .bank("RolandTR909")
                .gain(0.075)
                .hpf(2800),
              s("misc*8")
                .bank("<RolandTR808 RolandTR909>")
                .gain(0.07)
                .n("0 1 2 3"),
              s("<ht mt lt ~>")
                .bank("RolandTR808")
                .gain(0.24)
                .room(0.1)
            ).fast(2),
            note("<c2 g2 bb2 eb3 c3 g3 bb3>")
              .s("piano")
              .gain(0.42)
              .lpf(2200)
              .release(0.1),
            note("<c4 eb4 g4 bb4 d5 c5 eb5 g5>")
              .s("piano")
              .gain(0.2)
              .room(0.35)
              .release(0.11),
            note("<c5 eb5 g5 bb5>")
              .s("triangle")
              .gain(0.09)
              .lpf(3200)
              .release(0.1),
            note("<c5 eb5 g5 bb5>")
              .s("square")
              .gain(0.042)
              .lpf(1100)
              .release(0.07)
          )
        ),
        slow(
          3,
          stack(
            note("<c4 ~ ~ g3 bb3 c4 ~>")
              .s("piano")
              .gain(0.34)
              .release(0.52)
              .room(0.4)
              .lpf(5800),
            note("<eb4 ~ c4>")
              .s("triangle")
              .gain(0.034)
              .lpf(2300)
              .release(0.45)
          )
        )
      ),
    ]
  )
).clip(0.96)
