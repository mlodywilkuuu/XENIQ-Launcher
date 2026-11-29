const { app, BrowserWindow } = require("electron");

let mainWindow;
let splashWindow;

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1050,
    minHeight: 700,
    backgroundColor: "#090b12",
    title: "XENIQ",
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  mainWindow.loadFile("index.html");

  mainWindow.once("ready-to-show", () => {
    if (splashWindow && !splashWindow.isDestroyed()) {
      splashWindow.close();
    }

    mainWindow.show();
  });
}

function createSplashWindow() {
  splashWindow = new BrowserWindow({
    width: 620,
    height: 420,
    resizable: false,
    frame: false,
    center: true,
    alwaysOnTop: true,
    backgroundColor: "#090b12",
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  splashWindow.loadFile("splash.html");

  setTimeout(() => {
    createMainWindow();
  }, 7000);
}

app.whenReady().then(() => {
  createSplashWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createSplashWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});


