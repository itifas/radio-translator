'use strict';
const { contextBridge, ipcRenderer } = require('electron');
const call = (name) => (...args) => ipcRenderer.invoke(name, ...args);
contextBridge.exposeInMainWorld('radio', {
  ...Object.fromEntries(['missing', 'languages', 'version', 'start', 'hear', 'install', 'save', 'awake', 'openPage'].map((name) => [name, call(name)])),
  onProgress: (listener) => { ipcRenderer.on('progress', (event, progress) => listener(progress)); },
});
