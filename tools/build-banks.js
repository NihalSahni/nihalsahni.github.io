// Splits question.js into one file per level and subject, which is what the
// site actually downloads (see bank.js). Run after editing question.js:
//   node tools/build-banks.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const bank = {};
vm.createContext(bank);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'question.js'), 'utf8').replace(/^\uFEFF/, ''), bank);

fs.mkdirSync(path.join(ROOT, 'banks'), { recursive: true });
let total = 0, files = 0;
for (const level of ['MS', 'HS']) {
  for (const subject of ['Math', 'Physics', 'Chemistry', 'Biology', 'EarthSpace', 'Energy']) {
    const data = bank[level + subject];
    if (!data) throw new Error(`question.js has no ${level + subject}`);
    fs.writeFileSync(path.join(ROOT, 'banks', `${level}-${subject}.json`), JSON.stringify(data));
    total += Object.keys(data).length;
    files++;
  }
}
console.log(`wrote ${total} questions to ${files} files in banks/`);
