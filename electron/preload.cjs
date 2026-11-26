const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('algoCraft', {
  isDesktop: true,
  getDotnetInfo: () => ipcRenderer.invoke('dotnet:info'),
  runCSharpTests: (payload) => ipcRenderer.invoke('dotnet:runTests', payload),
  runCSharpSnippet: (payload) => ipcRenderer.invoke('dotnet:runSnippet', payload),
  openExternal: (url) => ipcRenderer.invoke('shell:openExternal', url),
});

