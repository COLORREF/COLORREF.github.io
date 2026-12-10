# Mizuki-Qt 多线程 WASM 测试站点

**实验测试版本，非正式发布。** 替换历史 Qt analogclock 测试示例，不创建正式 Release。

- Qt 6.12.1 wasm_multithread / Emscripten 5.0.5 / Release 编译。
- 前端来源：Mizuki-Qt 工作区，基于提交 d774782；产物哈希见 build-info.json。
- 入口 index.html；包含 JS、WASM、匹配的 qtloader、静态 JSON、图片和字体。
- 仅上传公开站点，不包含 Django、虚拟环境或私有原稿。
- 本机 Edge 已验证两种套件的渲染、分类筛选、分页；此仓库测试 Pages 多线程部署。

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
