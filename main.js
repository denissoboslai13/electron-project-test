const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const csv = require('csv-parser');
var mysql = require('mysql');
const { parse } = require('csv-parse/sync');
const { stringify } = require('csv-stringify/sync');
const { Console } = require('console');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1920,
    height: 1080,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    }
  });

  mainWindow.loadFile('index.html');
}

app.whenReady().then(createWindow);

ipcMain.on('load-page', (event, page) => {
  mainWindow.loadFile(page);
});

ipcMain.handle('radio-selection', (event, value) => {
  console.log("Received radio selection from renderer:", value[0]);
  answer = value[0];
});

ipcMain.handle('reading-eval', (event, value) => {
  const filePath = path.join(__dirname, 'csv-files/points.csv');
  const fileContent = fs.readFileSync(filePath, 'utf8');

  //sprav toto iste len na randomise csv poradia

  let records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true
  });

  if (value == 1){
    records = records.map(record => {
      if (record.id === 'reading') {
        formerRecord = record.points;
        currentRecord = parseInt(formerRecord)+1;
      record.points = currentRecord.toString();
      record.strike = 0;
      }
      console.log(record.points[0]);
      return record;
    });
  } else {
    records = records.map(record => {
      if (record.id === 'reading') {
        formerRecord = record.strike;
        currentRecord = parseInt(formerRecord)+1;
        if (currentRecord >= 3){
        record.points--;
        record.strike = 0;
      } else {
        record.strike = currentRecord.toString();
      }
      }
      console.log(record.strike);
      return record;
    });
  }

    const updatedCsv = stringify(records, {
      header: true
    });

    fs.writeFileSync(filePath, updatedCsv, 'utf8');
    console.log('CSV updated.');
})


ipcMain.handle('get-points-data', async () => {
  const filePath = path.join(__dirname, '/csv-files/points.csv');
  const results = [];

  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
      .on('error', (err) => reject(err));
  });
});

var con = mysql.createConnection({
  connectionLimit: 10,
  host: "localhost",
  user: "root",
  password: "82W8LCk4."
});

con.connect(err => {
  if (err) {
    console.error('DB connect failed:', err);
  } else {
    console.log('DB connected');
  }
});

module.exports = con;

let readingArray1 = [];
let listeningArray1 = [];
let uoeArray1 = [];

// Fisher–Yates shuffle
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]]; // swap
  }
  return array;
}

// load and shuffle array from CSV
function loadArrayFromCSV(type) {
  const filePath = path.join(__dirname, "csv-files", "arrays.csv");
  const fileContent = fs.readFileSync(filePath, "utf8");

  const sequences = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
  });

  // find the row we need
  const sequence = sequences.find((s) => s.id === type);
  if (!sequence) throw new Error(`No sequence found for ${type}`);

  // split on semicolon → shuffle
  const arr = shuffleArray(sequence.array.split(";"));

  if (type === "reading") {
    readingArray1 = arr;
  } else if (type === "listening") {
    listeningArray1 = arr;
  } else if (type === "uoe") {
    uoeArray1 = arr;
  }

  return arr;
}

ipcMain.handle("prepare-array", async (event, type) => {
  return loadArrayFromCSV(type); // loads + shuffles + stores in the right array
});

ipcMain.handle("get-query", async (event, type) => {
  const queryMap = {
    reading: { db: "reading", table: "reading1", getId: () => readingArray1[0] },
    listening: { db: "listening", table: "listening1", getId: () => listeningArray1[0] },
    uoe: { db: "uoe", table: "uoe1", getId: () => uoeArray1[0] },
  };

  const info = queryMap[type];
  if (!info) throw new Error("Invalid type: " + type);

  const id = info.getId();
  if (id === undefined) throw new Error(`No ID yet for type=${type}`);

  const sql = `SELECT * FROM ${info.db}.${info.table} WHERE ID = ?`;

  return new Promise((resolve, reject) => {
    con.query(sql, [Number(id)], (err, result) => {
      if (err) return reject(err);
      if (!result.length) return resolve(null);

      const row = result[0];

      const paragraph = row.paragraph;
      const question = row.question.split("*");
      const answer = row.answer.split("*");
      const correct = row.correct.split("*");
      const highlight = row.highlight ? row.highlight.split("*") : null;

      queryresult = [id, paragraph, question, answer, correct, highlight]

      resolve({ id, paragraph, question, answer, correct, highlight });
    });
  });
});

ipcMain.handle('listening-eval', (event, value) => {
  const filePath = path.join(__dirname, 'csv-files/points.csv');
  const fileContent = fs.readFileSync(filePath, 'utf8');

  //sprav toto iste len na randomise csv poradia

  let records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true
  });

  if (value == 1){
    records = records.map(record => {
      if (record.id === 'listening') {
        formerRecord = record.points;
        currentRecord = parseInt(formerRecord)+1;
      record.points = currentRecord.toString();
      record.strike = 0;
      }
      console.log(record.points[0]);
      return record;
    });
  } else {
    records = records.map(record => {
      if (record.id === 'listening') {
        formerRecord = record.strike;
        currentRecord = parseInt(formerRecord)+1;
        if (currentRecord >= 3){
        record.points--;
        record.strike = 0;
      } else {
        record.strike = currentRecord.toString();
      }
      }
      console.log(record.strike);
      return record;
    });
  }

    const updatedCsv = stringify(records, {
      header: true
    });

    fs.writeFileSync(filePath, updatedCsv, 'utf8');
    console.log('CSV updated.');
})

ipcMain.handle('uoe-eval', (event, value) => {
  const filePath = path.join(__dirname, 'csv-files/points.csv');
  const fileContent = fs.readFileSync(filePath, 'utf8');

  //sprav toto iste len na randomise csv poradia

  let records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true
  });

  if (value == 1){
    records = records.map(record => {
      if (record.id === 'uoe') {
        formerRecord = record.points;
        currentRecord = parseInt(formerRecord)+1;
      record.points = currentRecord.toString();
      record.strike = 0;
      }
      console.log(record.points[0]);
      return record;
    });
  } else {
    records = records.map(record => {
      if (record.id === 'uoe') {
        formerRecord = record.strike;
        currentRecord = parseInt(formerRecord)+1;
        if (currentRecord >= 3){
        record.points--;
        record.strike = 0;
      } else {
        record.strike = currentRecord.toString();
      }
      }
      console.log(record.strike);
      return record;
    });
  }

    const updatedCsv = stringify(records, {
      header: true
    });

    fs.writeFileSync(filePath, updatedCsv, 'utf8');
    console.log('CSV updated.');
})

ipcMain.handle('get-data', () => {
  return queryresult;
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});