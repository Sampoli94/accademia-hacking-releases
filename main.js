/* Avvio del programma desktop: apre una finestra che carica il gioco.
   Indice:
   1. Moduli
   2. Creazione della finestra
   3. Avvio e chiusura dell'applicazione
   Per cambiare dimensioni o titolo della finestra, modifica la Sezione 2. */

// Sezione 1 - Moduli
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
// Controllo aggiornamenti: all'avvio guarda se c'e' una versione nuova pubblicata e la scarica da sola.
const { autoUpdater } = require('electron-updater');

// Sezione 2 - Creazione della finestra
// Carica il file del gioco (copiato qui dallo script "prepara"). autoHideMenuBar nasconde la barra dei menu.
function creaFinestra() {
  const finestra = new BrowserWindow({
    width: 1120,
    height: 820,
    minWidth: 900,
    minHeight: 640,
    backgroundColor: '#0a0f1c',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true },
  });
  finestra.loadFile(path.join(__dirname, 'Accademia Hacking.html'));
}

// Sezione 3 - Avvio e chiusura dell'applicazione
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  creaFinestra();
  // Cerca aggiornamenti e, se c'e' una versione nuova, la scarica e la installa alla chiusura.
  try { autoUpdater.checkForUpdatesAndNotify(); } catch (e) { /* senza rete si gioca lo stesso */ }
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) creaFinestra(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
