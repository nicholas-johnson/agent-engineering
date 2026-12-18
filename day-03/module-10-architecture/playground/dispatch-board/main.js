// A one-window dispatch board for the loading door.
// From this folder: npm install && npm start
// To play: change the button colour in styles.css, then what the button does in renderer.js.

const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 520,
    height: 460,
    title: 'Dispatch board',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', function () {
  app.quit();
});
