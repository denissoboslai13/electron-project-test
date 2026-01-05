const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  loadPage: (page) => ipcRenderer.send('load-page', page),
  sendRadioSelection: (value) => ipcRenderer.invoke('radio-selection', value),
  getPointsData: () => ipcRenderer.invoke('get-points-data'),

  getReadingData: () => ipcRenderer.invoke('get-data'),
  getReadingArray: () => ipcRenderer.invoke('get-reading-array'),
  readingEvaluation: (value) => ipcRenderer.invoke('reading-eval', value),

  getListeningData: () => ipcRenderer.invoke('get-data'),
  getListeningArray: () => ipcRenderer.invoke('get-listening-array'),
  listeningEvaluation: (value) => ipcRenderer.invoke('listening-eval', value),

  getUoeData: () => ipcRenderer.invoke('get-data'),
  getUoeArray: () => ipcRenderer.invoke('get-uoe-array'),
  uoeEvaluation: (value) => ipcRenderer.invoke('uoe-eval', value),

  getQuery: (type) => ipcRenderer.invoke('get-query', type),
  prepareArray: (type) => ipcRenderer.invoke("prepare-array", type),
});

window.addEventListener('DOMContentLoaded', () => {
  const fade = document.createElement('div');
  fade.id = 'white-fade';
  fade.style.cssText = 
    `position: fixed;
    top: 0; left: 0;
    width: 100vw; height: 100vh;
    background: white;
    opacity: 1;
    pointer-events: none;
    transition: opacity 0.5s ease;
    z-index: 9999;`;

  document.body.appendChild(fade);

  requestAnimationFrame(() => {
    fade.style.opacity = 0;
    setTimeout(() => fade.remove(), 500);
  });
});