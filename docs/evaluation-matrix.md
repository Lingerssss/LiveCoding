# Evaluation Matrix

本文件用于横向比较三条路线的第一轮试跑表现。

## 评分维度

- `Music Impact`：音乐变化是否明显、是否有推进感
- `Visual Impact`：界面或视觉层是否具有舞台感
- `Coding Presence`：coding 是否明显构成表演的一部分
- `Recovery Ease`：现场出错后是否容易恢复
- `Setup Friction`：启动和搭建摩擦，分数越高表示越顺利

评分范围统一使用 `1-5`。

## Route Comparison

| Route | Music Impact | Visual Impact | Coding Presence | Recovery Ease | Setup Friction | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Strudel | 3 | 3 | 4 | 4 | 5 | Enter Round 2 | Launch script succeeded and `https://strudel.cc/` returned HTTP 200. Manual audio cue trial is still pending. |
| Sonic Pi | 1 | 2 | 3 | 1 | 1 | Blocked | `launch-sonic-pi.ps1` reported that Sonic Pi is not installed on this machine. |
| Strudel + Hydra | 3 | 4 | 4 | 3 | 4 | Enter Round 2 | Launch scripts succeeded, Hydra content fetched successfully, and both web routes returned HTTP 200. Manual synced cue trial is still pending. |

## Decision Rules

- `保留`：至少三项核心维度达到 `4`
- `淘汰`：存在明显阻塞，或综合体验不成立
- `进入第二轮`：具备明显潜力，但需要继续深化

## Round 1 Conclusion

- 第一轮中，`Strudel` 与 `Strudel + Hydra` 已完成启动链路验证，并具备继续深化的价值。
- `Sonic Pi` 当前因本机未安装而阻塞，不适合继续作为本轮默认主线。
- 在尚未做完整手动 cue 试跑前，当前结论仍属于“技术路线保留”而非“正式表演通过”。
