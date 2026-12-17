const { app, BrowserWindow, session, shell } = require('electron');
const fs = require('fs');
const path = require('path');

function getStateFile() {
  return path.join(app.getPath('userData'), 'window-state.json');
}

function loadWindowState() {
  try {
    const raw = fs.readFileSync(getStateFile(), 'utf8');
    const s = JSON.parse(raw);
    const width = Number(s.width);
    const height = Number(s.height);
    return {
      width: Number.isFinite(width) ? Math.max(800, Math.round(width)) : 1600,
      height: Number.isFinite(height) ? Math.max(600, Math.round(height)) : 1000,
      x: Number.isFinite(Number(s.x)) ? Math.round(Number(s.x)) : undefined,
      y: Number.isFinite(Number(s.y)) ? Math.round(Number(s.y)) : undefined,
      isMaximized: Boolean(s.isMaximized)
    };
  } catch {
    return { width: 1600, height: 1000, isMaximized: false };
  }
}

function saveWindowState(win) {
  try {
    const bounds = win.isMaximized() ? win._lastNormalBounds || win.getBounds() : win.getBounds();
    const data = {
      width: bounds.width,
      height: bounds.height,
      x: bounds.x,
      y: bounds.y,
      isMaximized: win.isMaximized()
    };
    const stateFile = getStateFile();
    fs.mkdirSync(path.dirname(stateFile), { recursive: true });
    fs.writeFileSync(stateFile, JSON.stringify(data, null, 2), 'utf8');
  } catch {
    // ignore
  }
}

function setupBrowserBehavior() {
  // Make webview links/popups and downloads behave more like a normal browser.
  app.on('web-contents-created', (_event, contents) => {
    const type = contents.getType();

    // Ctrl+Shift+B must also work while focus is inside a webview page.
    // The guest consumes normal DOM key events, so forward from the host process.
    contents.on('before-input-event', (event, input) => {
      if (input.type !== 'keyDown') return;
      if (!input.control || !input.shift) return;
      if (String(input.key || '').toLowerCase() !== 'b') return;
      event.preventDefault();
      const owner = BrowserWindow.fromWebContents(contents) || BrowserWindow.getAllWindows()[0];
      if (owner && !owner.isDestroyed()) owner.webContents.send('toggle-topbar');
    });

    // Handle target=_blank / window.open from webviews
    contents.setWindowOpenHandler(({ url }) => {
      try {
        if (contents.getType() === 'webview') {
          if (/^(https?:|file:|about:|data:|blob:)/i.test(url)) {
            contents.loadURL(url).catch(() => {});
          }
          return { action: 'deny' };
        }
      } catch (_) {}
      // For the main app window, open external links in system browser as fallback
      if (/^https?:\/\//i.test(url)) {
        shell.openExternal(url).catch(() => {});
      }
      return { action: 'deny' };
    });

    // Basic download support (saves to default Downloads folder)
    contents.on('will-download', (_e, item) => {
      try {
        const downloadsDir = app.getPath('downloads');
        const suggestedRaw = item.getFilename() || 'download';
        const suggested = path.basename(suggestedRaw).replace(/[<>:"/\\|?*\x00-\x1f]/g, '_') || 'download';
        let target = path.join(downloadsDir, suggested);
        // Avoid overwrite by adding (n)
        if (fs.existsSync(target)) {
          const ext = path.extname(suggested);
          const base = path.basename(suggested, ext) || 'download';
          for (let i = 1; i < 1000; i++) {
            const candidate = path.join(downloadsDir, `${base} (${i})${ext}`);
            if (!fs.existsSync(candidate)) { target = candidate; break; }
          }
        }
        item.setSavePath(target);
      } catch (_) {
        // Let Electron decide default behavior if something fails
      }
    });
  });
}

function createWindow() {
  const state = loadWindowState();
  const win = new BrowserWindow({
    width: state.width,
    height: state.height,
    x: state.x,
    y: state.y,
    minWidth: 900,
    minHeight: 700,
    title: 'Мобильный мультибраузер',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      // preload uses Node's `os` for real RAM/CPU info; sandboxed preloads can't require it.
      sandbox: false,
      webviewTag: true
    }
  });

  win._lastNormalBounds = win.getBounds();

  const rememberNormalBounds = () => {
    if (!win.isMaximized() && !win.isMinimized()) {
      win._lastNormalBounds = win.getBounds();
    }
  };

  win.on('resize', rememberNormalBounds);
  win.on('move', rememberNormalBounds);
  win.on('close', () => saveWindowState(win));

  win.loadFile('index.html');

  if (state.isMaximized) {
    win.maximize();
  }
}

app.whenReady().then(() => {
  setupBrowserBehavior();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
