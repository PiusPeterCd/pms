process.env.PMS_SERVE_WEB = '1';
process.env.PMS_WEB_DIR = require('path').join(process.resourcesPath, 'web');
process.env.PMS_SEED_DATA_DIR = require('path').join(process.resourcesPath, 'data-seed');
process.env.PORT = '3000';

const { app, dialog, Menu, shell, Tray } = require('electron');
const path = require('path');
const { startServer } = require('./server');

const appUrl = 'http://127.0.0.1:3000';
let server;
let tray;

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (server) {
      shell.openExternal(appUrl);
    }
  });

  app.whenReady().then(async () => {
    try {
      server = await startServer();
      tray = new Tray(path.join(process.resourcesPath, 'logo.png'));
      tray.setToolTip('Carmel Connect');

      const openApp = () => shell.openExternal(appUrl);
      tray.setContextMenu(Menu.buildFromTemplate([
        { label: 'Open Carmel Connect', click: openApp },
        { type: 'separator' },
        { label: 'Exit', click: () => app.quit() }
      ]));
      tray.on('double-click', openApp);

      await openApp();
    } catch (error) {
      dialog.showErrorBox(
        'Carmel Connect could not start',
        `Close any other app using port 3000, then try again.\n\n${error.message}`
      );
      app.quit();
    }
  });

  app.on('before-quit', () => server?.close());
}
