# phaseveil

`phaseveil` 是一个用于快速比较 live coding 表演技术路线的最小试验项目。

## Remote

- GitHub: [Lingerssss/LiveCoding](https://github.com/Lingerssss/LiveCoding)

## Progress

See `docs/PROGRESS.md` for what is done, what changed after feedback, and what is next.

第一轮只关注三条路线：

- `Strudel`
- `Sonic Pi`
- `Strudel + Hydra`

目标不是直接做成正式演出系统，而是尽快判断哪条路线最适合以下场景：

- 现场能明显看到 coding
- 音乐会随着 coding 变化
- 屏幕本身具备一定舞台感
- 可在婚礼等单独表演时段使用

## 目录结构

```text
phaseveil/
├── docs/
├── presets/
│   ├── hydra/
│   ├── shared/
│   ├── sonic-pi/
│   └── strudel/
├── scripts/
└── trial-results/
```

## 快速开始

1. 阅读 `docs/trial-runbook.md`。
2. 运行对应路线脚本：
   - `scripts/launch-strudel.ps1`
   - `scripts/launch-sonic-pi.ps1`
   - `scripts/launch-hydra.ps1`
3. 按共享 cue 完成试跑。
4. 使用 `scripts/score-trial.ps1` 记录结果。
5. 在 `docs/evaluation-matrix.md` 中汇总结论。

## 当前范围

- 使用现成产品做快速试验
- 不引入新的本地依赖树
- 优先观察舞台感、声音变化感与编码存在感

## Story Demos

项目现已进入第二轮：基于 `Strudel` 生成叙事型试听 demo，用于比较哪一种音乐气质和第二幕处理方式更适合扩写成正式作品。

- 故事结构：`docs/story-arc.md`
- 比较矩阵：`docs/demo-matrix.md`
- 试听流程：`docs/demo-audition-runbook.md`
- demo 索引：`presets/shared/story-demo-index.json`
- demo 目录：`presets/strudel/demos/`
- **婚礼照片叙事**：`presets/strudel/wedding-photo-arc-5min.js`（**v5**；**v4 冻结**：`wedding-photo-arc-5min.v4.js`；更早见同目录 `.v1`–`.v3`）

## 后续可能方向

- 保留胜出路线并做第二轮深化
- 增加自定义舞台 UI
- 增加更强的视觉联动
- 增加更稳定的本地音频集成
