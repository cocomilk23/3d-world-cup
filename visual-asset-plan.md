# 世界杯 3D 地球视觉资产计划

## 当前最缺资产

当前界面最缺的是一张可承托 WebGL 地球的横向 hero 背景图，而不是 icon、社媒图或更多装饰动效。

原因：

- 雷达圈和椭圆轨道语义不清，用户会问“这些圈是什么意思”。
- CSS 小足球飞线显得像模板动效，和高级赛事官网气质不匹配。
- 3D 地球已经是主视觉，背景应该提供真实空间、材质和氛围，而不是继续抢戏。

## 推荐资产

文件目标：

`public/textures/world-cup-stadium-bg.png`

尺寸：

`16:9`，建议 `2560x1440` 或更高。

用途：

作为沉浸式首屏背景 plate，放在 WebGL 地球后方。中心区域必须偏暗、偏干净，避免干扰国家边界和 hover/click。

## 生成 Prompt

```text
A premium cinematic 16:9 background plate for an immersive FIFA World Cup 2026 3D globe website. Wide dark stadium interior at night, seen from a high midfield viewpoint, deep navy sky, subtle emerald pitch geometry fading into darkness, soft rows of stadium lights, restrained warm gold highlights in the stands, atmospheric haze, elegant sports broadcast feeling. Leave the center clean and darker for a realtime 3D globe overlay. No text, no logos, no UI panels, no football balls, no radar circles, no neon trails, no purple blue AI gradient, no cheap glow, no people closeups. Sophisticated, realistic, art-directed, high contrast but readable, matte cinematic texture.
```

## 接入计划

1. 生成图片到 `public/textures/world-cup-stadium-bg.png`。
2. 在 `.stadium-backdrop` 中把当前 CSS 背景替换或叠加为该图片。
3. 保留 `.stadium-lightbank`、`.stadium-field`、`.stage-atmosphere` 的低频 `transform/opacity` 动效。
4. 不再恢复雷达圈、足球飞线、小球、外层 canvas 缩放。
5. 验证 `globe-viewport` 和 `globe-shell` 的 `transform` 仍为 `none`，确保国家命中不偏移。

## 当前已落地的替代方案

本轮已先用 CSS 实现同方向背景：

- 夜场深蓝背景
- 看台灯带
- 透视草坪基底
- 慢速空气层漂移
- 极少量星点

已移除：

- 雷达圈
- 椭圆轨道圈
- CSS 足球飞线
- 小球拖尾
