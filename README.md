# 世界杯 3D 地球 Demo

Vite + React + TypeScript 实现的世界杯 3D 地球第一版。当前界面已经收敛为沉浸式单屏，主体就是可交互 3D 地球。核心交互：

- 中央 3D 地球支持旋转和缩放。
- 世界国家边界来自 `world-atlas` TopoJSON。
- 非参赛国家只保留浅灰边界与极低透明填充。
- 参赛国家使用金色半透明填充，选中后更亮并显示脉冲环。
- hover 显示国家名，click 后右侧显示国家名、国旗、所属洲、官方语言、FIFA 世界排名和所在小组。
- England / Scotland 按要求先映射到 `GBR`，代码内保留后续地区边界 TODO。

## 安装和运行

```bash
npm install
npm run dev
```

如果本机 npm 配置了 `omit=dev`，请改用：

```bash
npm install --include=dev
npm run dev
```

打开终端输出的本地地址，默认是：

```text
http://127.0.0.1:5173/
```

注意：`index.html` 是 Vite 源码入口，不能当普通静态 HTML 直接打开；必须通过 `npm run dev` 或 `npm run preview` 让 Vite 编译后访问。`world-cup-3d-globe-demo.html` 只是 Open Design 文件预览里的本地服务窗口。

生产构建：

```bash
npm run build
npm run preview
```

## 代码结构

```text
src/
  App.tsx                    # 页面编排与全局交互状态
  components/
    GlobeStage.tsx           # react-globe.gl 地球、边界、hover/click、高亮
    InfoPanel.tsx            # 右侧国家信息 HUD
    ErrorBoundary.tsx        # WebGL/渲染错误兜底
  data/
    participants.ts          # 本地静态参赛国、ISO/FIFA 映射、小组、洲、语言、排名
    world.ts                 # world-atlas TopoJSON 转 GeoJSON，并补充国家元数据
  lib/
    useElementSize.ts        # 自适应地球画布尺寸
  types/
    geography.ts             # 地理和赛事类型
```

## 数据说明

- 国家边界：`world-atlas/countries-110m.json`。
- 国家元数据：`world-countries`，用于 ISO_A3 / ISO_A2 / 中文区域名辅助匹配。
- 参赛国、分组、所属洲、官方语言和 FIFA 世界排名：作为本地静态 TypeScript 数据写在 `src/data/participants.ts`，便于后续替换成赛程、积分榜或飞线数据。
- FIFA 世界排名：当前采用 2026-06-11 更新的男足排名快照。
- 分组静态快照参考了 FIFA 赛事页与 FOX Sports 2026 世界杯 standings 页面，查询日期为 2026-06-16。

参考链接：

- https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/teams
- https://www.foxsports.com/soccer/fifa-world-cup/standings
- https://inside.fifa.com/fifa-world-ranking/men
- https://www.sofascore.com/football/rankings/fifa
- https://github.com/topojson/world-atlas
- https://www.npmjs.com/package/world-countries
