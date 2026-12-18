const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({
    width: 1100,
    height: 820,
    minWidth: 420,
    minHeight: 600,
    backgroundColor: '#0a1a52',
    title: 'HoLingo',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true
  });
  win.loadFile(path.join(__dirname, 'www', 'index.html'));
  win.webContents.on('before-input-event', (e, input) => {
    if (input.key === 'F11' && input.type === 'keyDown') win.setFullScreen(!win.isFullScreen());
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
