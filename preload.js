const { contextBridge, ipcRenderer } = require('electron');
const os = require('os');

function getSystemInfo() {
  try {
    const totalMemGb = os.totalmem() / (1024 ** 3);
    const freeMemGb = os.freemem() / (1024 ** 3);
    const cpus = os.cpus() || [];
    return {
      totalMemGb: Number(totalMemGb.toFixed(2)),
      freeMemGb: Number(freeMemGb.toFixed(2)),
      cpuCores: cpus.length || 4,
      platform: process.platform
    };
  } catch (_) {
    return {
      totalMemGb: 8,
      freeMemGb: null,
      cpuCores: 4,
      platform: 'unknown'
    };
  }
}

contextBridge.exposeInMainWorld('appSystem', {
  getSystemInfo,
  onToggleTopbar(callback) {
    if (typeof callback !== 'function') return () => {};
    const listener = () => callback();
    ipcRenderer.on('toggle-topbar', listener);
    return () => ipcRenderer.removeListener('toggle-topbar', listener);
  }
});
