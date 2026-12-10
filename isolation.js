// First visit installs the worker, then reloads once before starting Qt.
async function ensureWasmIsolation(setStatus) {
    if (window.crossOriginIsolated) {
        sessionStorage.removeItem('mizuki-isolation-reload');
        console.info('[WASM test] crossOriginIsolated=true; SharedArrayBuffer=' + typeof SharedArrayBuffer);
        return true;
    }
    if (!window.isSecureContext || !('serviceWorker' in navigator))
        throw new Error('多线程测试需要 HTTPS 和 Service Worker 支持。');
    if (sessionStorage.getItem('mizuki-isolation-reload'))
        throw new Error('跨源隔离未生效，无法启动多线程 WASM。请检查浏览器支持及 Service Worker 设置。');
    setStatus('正在准备多线程隔离环境，首次访问会自动刷新一次…');
    await navigator.serviceWorker.register('./isolation-sw.js');
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
        await new Promise((resolve, reject) => {
            const timer = setTimeout(() => reject(new Error('Service Worker 接管超时，请刷新重试。')), 15000);
            navigator.serviceWorker.addEventListener('controllerchange', () => {
                clearTimeout(timer); resolve();
            }, {once:true});
            if (navigator.serviceWorker.controller) { clearTimeout(timer); resolve(); }
        });
    }
    sessionStorage.setItem('mizuki-isolation-reload', '1');
    location.reload();
    return false;
}
