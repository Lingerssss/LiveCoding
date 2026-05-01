// phaseveil / strudel / wedding-photo-arc-5min (v5)
// 约 5 分钟：120 cycles × setcps(0.4) ≈ 300s
// v1…v4 冻结：wedding-photo-arc-5min.v1.js … .v4.js
// v5：整体提亮；第三幕三格加响度、第三格补底鼓与稳定 hh；钢琴旋律线为主；第二高潮 5+13；旋律避开 ab 等刺耳音
// v6：第三段 8+10+12 提速；鼓更密、增益略抬；每格独有打击/音色钩子（clave、909 tom、rim+oh）
// 鼓组：tidal-drum-machines（.bank） | 使用：https://strudel.cc/

setcps(0.4)

stack(
  slow(
    120,
    note("c2")
      .s("sine")
      .gain(0.011)
      .lpf(480)
      .release(10)
      .room(0.28)
  ),
  arrange(
    // ── 1) 14 cycles · 童年（略提亮）
    [
      14,
      slowcat(
        slow(
          3,
          stack(
            note("<c4 eb4 g4 ~ eb4 c4 ~ g4 ~>")
              .s("piano")
              .gain(0.34)
              .hpf(220)
              .release(0.5)
              .room(0.12)
              .lpf(8800)
          )
        ),
        slow(
          3,
          stack(
            note("<g4 eb4 c4 ~ eb4 g4 bb4 ~ c5 ~>")
              .s("piano")
              .gain(0.34)
              .hpf(220)
              .release(0.5)
              .room(0.12)
              .lpf(8800),
            s("rim ~ ~ rim")
              .bank("RolandTR808")
              .gain(0.1)
              .hpf(1800)
          )
        ),
        slow(
          4,
          stack(
            note("<c4 eb4 g4 bb4 c5 ~ g4 eb4 c4 bb3 ~>")
              .s("piano")
              .gain(0.34)
              .hpf(220)
              .release(0.48)
              .room(0.13)
              .lpf(8800),
            s("rim ~ rim ~")
              .bank("RolandTR808")
              .gain(0.11)
              .hpf(1800),
            s("hh*4")
              .bank("RolandTR808")
              .n("0 1 0 1")
              .gain(0.11)
              .cut(1)
              .hpf(6500)
          )
        ),
        slow(
          4,
          stack(
            note("<bb3 c4 eb4 g4 bb4 c5 ~ bb4 g4 eb4 c4 ~>")
              .s("piano")
              .gain(0.34)
              .hpf(220)
              .release(0.46)
              .room(0.14)
              .lpf(8800),
            s("rim ~ rim ~")
              .bank("RolandTR808")
              .gain(0.11)
              .hpf(1800),
            s("hh*4")
              .bank("RolandTR808")
              .n("0 1 2 1")
              .gain(0.11)
              .cut(1)
              .hpf(6500),
            s("<~ ~ bd ~>")
              .bank("RolandTR808")
              .gain(0.44)
          )
        )
      ),
    ],
    // ── 2) 22 cycles · 成长（和弦更开、低音去糊）
    [
      22,
      stack(
        s("bd ~ bd ~").bank("RolandTR808").gain(0.92),
        s("~ cp ~ cp").bank("RolandTR909").gain(0.56).room(0.18),
        s("hh*8").bank("RolandTR808").n("0 1 0 2").gain(0.15).cut(1).hpf(5600),
        note("<c3 eb3 g3 bb3 c4 ~ g3 eb3 c3 ~ bb2 ~>")
          .s("piano")
          .gain(0.24)
          .hpf(200)
          .lpf(3400)
          .release(0.2)
          .clip(0.82),
        note("<g4 bb4 c5 eb5 ~ c5 bb4 g4 eb4 ~ c4 ~>")
          .s("piano")
          .gain(0.11)
          .hpf(200)
          .lpf(7200)
          .room(0.32)
          .release(0.34),
        note("<g4 bb4 c5 eb5 ~ d5 c5 bb4 g4 ~>")
          .s("triangle")
          .gain(0.056)
          .hpf(600)
          .lpf(4200)
          .release(0.32)
          .room(0.22)
      ),
    ],
    // ── 3) 30 cycles · 多阶段：8+10+12（v6 更紧、更响；格间音色钩子区分）
    [
      30,
      slowcat(
        slow(
          8,
          stack(
            s("<bd [bd bd] bd ~> <bd ~ bd ~>")
              .bank("<RolandTR808 RolandTR909>")
              .gain(1.02),
            s("<~ cp cp ~> <cp ~ cp ~>")
              .bank("RolandTR909")
              .gain(0.7)
              .room(0.24),
            s("hh*16")
              .bank("RolandTR808")
              .mask("<1 1 1 0 1 0 1 1 0 1 1 0 1 0 0 1>")
              .gain(0.2)
              .cut(1)
              .hpf(5800),
            s("cb ~ cb ~ cb ~ ~ ~")
              .bank("RolandTR909")
              .gain(0.11)
              .room(0.16),
            s("misc*8")
              .bank("RolandTR808")
              .gain(0.078)
              .mask("10100101")
              .hpf(2200),
            s("<~ rim rim ~ rim ~ rim ~>")
              .bank("RolandTR808")
              .gain(0.14)
              .hpf(1900),
            note("<c2 ~ eb2 ~ g1 ~ ~>")
              .s("piano")
              .gain(0.36)
              .hpf(180)
              .lpf(sine.range(800, 2400).slow(8))
              .release(0.18),
            note("<c4 eb4 g4 bb4 c5 ~ g4 eb4 c4 ~ bb3 c4 eb4 g4 ~>")
              .s("piano")
              .gain(0.2)
              .hpf(200)
              .lpf(7600)
              .room(0.38)
              .release(0.26),
            note("<g4 bb4 c5 eb5 ~ c5 bb4 g4 ~>")
              .s("triangle")
              .gain(0.082)
              .hpf(500)
              .lpf(4200)
              .release(0.22),
            note("<~ ~ g5 ~ eb5 ~ c5 ~>")
              .s("square")
              .gain(0.042)
              .hpf(1200)
              .lpf(5200)
              .release(0.08)
              .room(0.2)
          )
        ),
        slow(
          10,
          stack(
            s("<~ bd [bd bd] ~> <bd ~ bd ~>")
              .bank("<RolandTR909 RolandTR808>")
              .gain(1.0),
            s("perc(5,8)")
              .bank("RolandTR909")
              .gain(0.13)
              .hpf(400),
            s("<mt ~ lt mt ~ lt ~ ~>")
              .bank("RolandTR808")
              .gain(0.13)
              .hpf(350)
              .room(0.12),
            s("tb ~ ~ tb ~ ~ ~ ~")
              .bank("RolandTR808")
              .gain(0.1)
              .hpf(2500),
            s("hh*16")
              .bank("RolandTR909")
              .n("0 1 2 3 0 1 2 3")
              .gain(0.18)
              .cut(1)
              .hpf(6000)
              .fast(2),
            s("~ cp ~ cp")
              .bank("RolandTR808")
              .gain(0.52)
              .room(0.22),
            note("<c2 ~ ~ eb2 ~ g1 ~>")
              .s("piano")
              .gain(0.32)
              .hpf(200)
              .lpf(3000)
              .release(0.16),
            note("<c5 bb4 g4 eb4 ~ g4 bb4 c5 eb5 ~ c5 bb4 g5 ~>")
              .s("piano")
              .gain(0.18)
              .hpf(240)
              .lpf(8200)
              .room(0.36)
              .release(0.22),
            note("<g4 bb4 c5 eb5 c5 bb4 g4 eb4 ~>")
              .s("triangle")
              .gain(0.078)
              .hpf(700)
              .lpf(5000)
              .release(0.22)
          )
        ),
        slow(
          12,
          stack(
            s("<bd [~ bd] bd ~> <bd bd ~ bd>")
              .bank("RolandTR808")
              .gain(1.0),
            s("bd ~ ~ bd")
              .bank("RolandTR909")
              .gain(0.44)
              .mask("10001000"),
            s("rim*8")
              .bank("RolandTR808")
              .gain(0.38)
              .mask("1 0 0 1 0 1 0 1")
              .hpf(2000),
            s("[hh oh]*4")
              .bank("RolandTR909")
              .gain(0.17)
              .cut(1)
              .hpf(6000),
            s("~ sd ~ cp")
              .bank("RolandTR909")
              .gain(0.64)
              .room(0.22),
            s("rd*4")
              .bank("RolandTR808")
              .gain(0.1)
              .mask("1001")
              .hpf(4800),
            note("<c2 eb2 g2 ~ eb2 c2 ~ g1 ~>")
              .s("piano")
              .gain(0.38)
              .hpf(200)
              .lpf(2800)
              .release(0.2),
            note("<c4 eb4 g4 bb4 c5 eb5 d5 c5 bb4 g4 eb4 c4 bb3 c4 ~>")
              .s("piano")
              .gain(0.2)
              .hpf(200)
              .lpf(7600)
              .room(0.42)
              .release(0.28),
            note("<g4 bb4 c5 eb5 ~ g5 eb5 c5 bb4 ~>")
              .s("triangle")
              .gain(0.088)
              .hpf(600)
              .lpf(5200)
              .release(0.2)
          )
        )
      ),
    ],
    // ── 4) 30 cycles · 第一高潮（更「顶」、更少糊）
    [
      30,
      stack(
        s("bd*2 ~ bd ~ [bd bd] ~").bank("RolandTR909").gain(1.0),
        s("bd ~ ~ bd").bank("RolandTR808").gain(0.4).mask("10011001"),
        s("~ sd ~ cp").bank("RolandTR909").gain(0.74).room(0.22),
        s("cp ~ cp cp").bank("RolandTR808").gain(0.24).room(0.16),
        s("[hh oh]*4").bank("RolandTR808").gain(0.22).cut(1).hpf(5200),
        s("sh*16")
          .bank("RolandTR909")
          .gain(0.13)
          .mask("1010101101011010")
          .hpf(3200),
        s("rim*8")
          .bank("RolandTR808")
          .gain(0.36)
          .mask("1 0 1 0 1 1 0 1")
          .hpf(2200),
        note("<c2 eb2 g2 bb2>")
          .s("piano")
          .gain(0.36)
          .hpf(200)
          .lpf(2400)
          .release(0.12),
        note("<c2 eb2 g2 bb2>")
          .s("triangle")
          .gain(0.09)
          .hpf(350)
          .lpf(1400)
          .release(0.16),
        note("<c4 eb4 g4 bb4 c5 eb5 g5 eb5 c5 bb4 g4 eb4 c4 g4 bb4 d5 ~>")
          .s("piano")
          .gain(0.17)
          .hpf(220)
          .lpf(8000)
          .room(0.4)
          .release(0.18),
        note("<c5 d5 eb5 g5 bb5 c6 ~ bb5 g5 eb5 c5 ~>")
          .s("triangle")
          .gain(0.068)
          .hpf(700)
          .lpf(4800)
          .release(0.12)
      ),
    ],
    // ── 5) 24 cycles · 气口 + 蓄力 +（钢琴独奏 5 + 猛鼓 13）+ 收
    [
      24,
      slowcat(
        slow(
          1,
          stack(
            note("<~ c4 eb4 g4 c5 g4 eb4 c4 ~>")
              .s("piano")
              .gain(0.38)
              .hpf(240)
              .release(0.48)
              .room(0.26)
              .lpf(9000),
            note("<~ g3 ~>")
              .s("triangle")
              .gain(0.04)
              .hpf(700)
              .lpf(4200)
              .release(0.42)
          )
        ),
        slow(
          2,
          stack(
            note("<c4 eb4 g4 bb4 c5 eb5 ~ c5 g4 eb4 c4 ~>")
              .s("piano")
              .gain(0.4)
              .hpf(240)
              .release(0.28)
              .room(0.18)
              .lpf(9000),
            s("bd*4")
              .bank("RolandTR909")
              .gain(0.58)
              .fast(2),
            s("hh*16")
              .bank("RolandTR808")
              .gain(0.14)
              .cut(1)
              .hpf(5800),
            s("cr ~ ~ ~")
              .bank("RolandTR909")
              .gain(0.15)
              .room(0.34),
            s("rim*4")
              .bank("RolandTR808")
              .gain(0.26)
          )
        ),
        slow(
          18,
          slowcat(
            slow(
              5,
              stack(
                note("<c4 eb4 g4 bb4 c5 g5 eb5 c5 bb4 g4 eb4 c4 ~ g4 bb4 c5 ~>")
                  .s("piano")
                  .gain(0.52)
                  .hpf(220)
                  .release(0.26)
                  .room(0.16)
                  .lpf(9200),
                note("<g3 bb3 c4 eb4 g4 bb4 c5 eb5 c5 bb4 ab4 g4 f4 eb4 ~>")
                  .s("piano")
                  .gain(0.24)
                  .hpf(240)
                  .release(0.22)
                  .room(0.14)
                  .lpf(8600),
                s("~ rim ~ ~ rim")
                  .bank("RolandTR808")
                  .gain(0.065)
                  .hpf(2200)
              )
            ),
            slow(
              13,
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
                    .hpf(4200),
                  s("sh*16")
                    .bank("RolandTR909")
                    .gain(0.15)
                    .hpf(2800),
                  s("rim*16")
                    .bank("RolandTR808")
                    .gain(0.4)
                    .mask("1011010110101011"),
                  s("cb*8")
                    .bank("RolandTR909")
                    .gain(0.09)
                    .hpf(1400),
                  s("cr ~ cr ~")
                    .bank("RolandTR909")
                    .gain(0.13)
                    .room(0.24),
                  s("rd*8")
                    .bank("RolandTR808")
                    .gain(0.09)
                    .hpf(5000),
                  s("perc*8")
                    .bank("RolandTR808")
                    .gain(0.09)
                    .mask("10101101"),
                  s("tb*8")
                    .bank("RolandTR909")
                    .gain(0.075)
                    .hpf(3000),
                  s("misc*8")
                    .bank("<RolandTR808 RolandTR909>")
                    .gain(0.07)
                    .n("0 1 2 3"),
                  s("<ht mt lt ~>")
                    .bank("RolandTR808")
                    .gain(0.24)
                    .room(0.1)
                ).fast(2),
                note("<c5 eb5 g5 bb5 c6 bb5 g5 eb5 c5 g5 eb5 c5 ~>")
                  .s("piano")
                  .gain(0.14)
                  .hpf(280)
                  .lpf(8200)
                  .release(0.12)
                  .room(0.32),
                note("<c5 d5 eb5 g5 bb5 c6 ~ bb5 ab5 g5 f5 eb5 ~>")
                  .s("triangle")
                  .gain(0.08)
                  .hpf(800)
                  .lpf(5200)
                  .release(0.1),
                note("<c5 eb5 g5 bb5 c6 ~ g5 eb5 c5 ~>")
                  .s("square")
                  .gain(0.038)
                  .hpf(900)
                  .lpf(1400)
                  .release(0.06)
              )
            )
          )
        ),
        slow(
          3,
          stack(
            note("<c4 eb4 g4 bb4 c5 g4 eb4 c4 bb3 c4 eb4 g3 bb3 c4 ~>")
              .s("piano")
              .gain(0.34)
              .hpf(220)
              .release(0.48)
              .room(0.38)
              .lpf(9000),
            note("<eb4 ~ c4>")
              .s("triangle")
              .gain(0.032)
              .hpf(700)
              .lpf(4800)
              .release(0.42)
          )
        )
      ),
    ]
  )
).clip(0.96)
