# Shirone-Qt 多线程 WASM 测试站点

**实验测试版本，非正式发布。** 本次测试包含文章阅读、数学公式、Mermaid 图表及响应式布局。

- Qt 6.12.1 wasm_multithread / Emscripten 5.0.5 / Release / C++20 编译，轮播背景使用 QQuickWidget。
- 前端来自 [Shirone-Qt 4b17fec](https://github.com/COLORREF/Shirone-Qt/commit/4b17fec43d2f33bec3fbd7fd66e8b23c451f5730)，产物哈希见 build-info.json。
- 入口 index.html；wasm-build.json 指向带 multithread 后缀的 JS/WASM，使用内容哈希更新缓存。
- 配置位于 config/，图片位于 Images/，仅携带配置所需字体；保留原有文章目录和许可说明。
- 仅上传公开站点，不包含 Flask、虚拟环境或私有原稿。
- 此仓库仅部署多线程测试版，不提供单线程回退。

## GitHub Pages 启动

GitHub Pages 默认不提供所需 COOP/COEP 自定义头。isolation-sw.js 在本站点作用域内
包装响应，添加隔离头；isolation.js 首次注册后刷新一次，确认 crossOriginIsolated
后才启动 Qt。需要 HTTPS、Service Worker、SharedArrayBuffer 支持。

隔离失败会显示错误，不会自动退回单线程。首次访问可能刷新一次；刷新或更新后
若出现旧文件问题，可在浏览器开发工具 Application 中注销本站 Service Worker 后重试。
Service Worker 仅在本源本作用域生效，后续替换站点时应考虑注销旧 worker。

这不是业务并行性能基准，也不表示当前代码已经利用多个 CPU 核心。
尚未覆盖所有浏览器、系统主题和移动设备。页面右上角持续显示测试标识。

## 许可与来源

项目代码许可见 LICENSE；素材来源见 SHIRONE-ASSETS.md、MIZUKI-ASSETS.md，
Shirone 上游许可见 SHIRONE-LICENSE。Qt、字体、图片遵循各自的许可。
