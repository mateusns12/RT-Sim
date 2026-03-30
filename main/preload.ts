import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("api", {
  ping: () => ipcRenderer.invoke("ping"),
  // exemplo com parâmetro
  //readFile: (path: string) => ipcRenderer.invoke("read-file", path)
});