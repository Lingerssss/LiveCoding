# Trial Runbook

本 runbook 规定三条路线的统一试跑顺序，避免对比失真。

## Shared Cues

所有路线都要覆盖以下四个 cue：

1. `Open`
   目标：在最短时间内建立存在感，让观众知道系统开始运转。
2. `Layer`
   目标：通过叠层、反注释或解除静音，让音乐明显变厚。
3. `Twist`
   目标：制造一次可感知的结构变化，例如切分、滤波、停顿或切场。
4. `Close`
   目标：把能量收束到一个完整结束，而不是突然停止。

## Route Steps

### Strudel

1. 运行 `scripts/launch-strudel.ps1`
2. 打开 `presets/strudel/intro-groove.js`
3. 执行 `Open` cue
4. 切换到 `presets/strudel/layer-build.js`
5. 依次执行 `Layer`、`Twist`、`Close`
6. 运行 `scripts/score-trial.ps1` 记录结果

### Sonic Pi

1. 运行 `scripts/launch-sonic-pi.ps1`
2. 打开 `presets/sonic-pi/intro-groove.rb`
3. 执行 `Open` cue
4. 切换到 `presets/sonic-pi/layer-build.rb`
5. 依次执行 `Layer`、`Twist`、`Close`
6. 运行 `scripts/score-trial.ps1` 记录结果

### Strudel + Hydra

1. 运行 `scripts/launch-strudel.ps1`
2. 运行 `scripts/launch-hydra.ps1`
3. 打开 `presets/strudel/layer-build.js`
4. 打开 `presets/hydra/pulse-reactive.js`
5. 同步执行 `Open`、`Layer`、`Twist`、`Close`
6. 运行 `scripts/score-trial.ps1` 记录结果

## Fixed Evaluation Questions

每次试跑后，立即回答以下问题：

- 这条路线的音乐变化是否足够直接？
- 这条路线的屏幕是否足够像表演，而不是开发？
- 这条路线在出错时是否容易救场？
- 这条路线是否值得进入第二轮？

## Fallback Rules

- 如果浏览器静音或自动播放被阻止，先手动点击播放，再继续试跑。
- 如果 Sonic Pi 缺失，则记录阻塞，不中断其他路线。
- 如果 Hydra 联动不稳定，可降级为独立视觉窗口运行，并在结果中注明。
