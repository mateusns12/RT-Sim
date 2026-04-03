import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    resizable: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,  
      nodeIntegration: false,
      sandbox: true
    }
  });
  const isDev = !app.isPackaged;

  if (isDev) {
    win.loadURL("http://localhost:5173");
  } else {
    const indexPath = path.join(__dirname, "../renderer/index.html");
    console.log("Loading:", indexPath); // debug

    win.loadFile(indexPath);
  }

  win.webContents.session.webRequest.onHeadersReceived((details, callback) => {
    // Adicionamos 'unsafe-inline' e a URL do Vite no script-src e style-src para o modo DEV
    const csp = isDev
      ? "default-src 'self' http://localhost:5173 ws://localhost:5173; script-src 'self' 'unsafe-inline' 'unsafe-eval' http://localhost:5173; style-src 'self' 'unsafe-inline' http://localhost:5173;"
      : "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';";

    callback({
      responseHeaders: {
        ...details.responseHeaders,
        "Content-Security-Policy": [csp],
      },
    });
  });
}

app.whenReady()
  .then(createWindow)
  .catch(err => console.error(err));

ipcMain.handle("ping", async () => {
    return "pong - panang 🏓";
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
