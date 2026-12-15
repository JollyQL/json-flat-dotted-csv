import fs from 'node:fs';

const NEED = /[",\r\n]/;

function esc(s) {
  return NEED.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s;
}

// Flatten one row object into a flat [column, csvField, column, csvField, ...]
// array, recording every column name in the null-prototype `cols` map (so
// keys like __proto__ and constructor are ordinary columns). Nested plain
// objects recurse with dotted keys; an empty object contributes no column.
// Arrays stay compact JSON, null becomes an empty field, numbers and
// booleans use JavaScript's own string form (1e+21, 1e-7, true, ...).
function walk(obj, prefix, flat, cols) {
  for (const k in obj) {
    const v = obj[k];
    const key = prefix === '' ? k : prefix + '.' + k;
    if (v !== null && typeof v === 'object') {
      if (Array.isArray(v)) {
        flat.push(key, esc(JSON.stringify(v)));
        cols[key] = 1;
      } else {
        walk(v, key, flat, cols);
      }
    } else if (typeof v === 'string') {
      flat.push(key, esc(v));
      cols[key] = 1;
    } else if (v === null) {
      flat.push(key, '');
      cols[key] = 1;
    } else {
      flat.push(key, String(v));
      cols[key] = 1;
    }
  }
}

function convert(text) {
  const rows = JSON.parse(text);
  const cols = Object.create(null);
  const flats = new Array(rows.length);
  for (let i = 0; i < rows.length; i++) {
    const flat = [];
    walk(rows[i], '', flat, cols);
    flats[i] = flat;
  }
  // Default sort compares UTF-16 code units, which is the required order
  // (capitals before lowercase, "10" before "2", an astral key before U+E000).
  const names = Object.keys(cols).sort();
  const index = Object.create(null);
  for (let i = 0; i < names.length; i++) index[names[i]] = i;

  const out = new Array(rows.length + 1);
  out[0] = names.map(esc).join(',');
  const n = names.length;
  for (let i = 0; i < rows.length; i++) {
    const cells = new Array(n).fill('');
    const flat = flats[i];
    for (let j = 0; j < flat.length; j += 2) cells[index[flat[j]]] = flat[j + 1];
    out[i + 1] = cells.join(',');
  }
  // Header line plus one line per row, each LF-terminated; with no rows or
  // no columns this still yields exactly the empty lines required.
  return out.join('\n') + '\n';
}

// Grading reads the only file in /input and writes /output/<id>.out; when
// there is no /input (the listing's sample check) fall back to stdin/stdout.
let inputName = null;
try {
  const names = fs.readdirSync('/input');
  if (names.length > 0) inputName = names[0];
} catch {}
if (inputName !== null) {
  const text = fs.readFileSync('/input/' + inputName, 'utf8');
  fs.writeFileSync('/output/' + inputName.replace(/\.in$/, '.out'), convert(text));
} else {
  process.stdout.write(convert(fs.readFileSync(0, 'utf8')));
}
