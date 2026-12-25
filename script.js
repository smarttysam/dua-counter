const $ = (id) => document.getElementById(id);
const KEY = 'tasbeeh-data';
let data = { count: 0, target: 0, sound: true, duas: [] };
let activeId = null, editId = null, audio, toastTimer;

function toast(message) {
  $('toast').textContent = message;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').hidden = true, 3500);
}
let canSave = true;
try {
  Object.assign(data, JSON.parse(localStorage.getItem(KEY)) || {});
} catch (e) { canSave = false; toast('Saved data could not be read. Changes will not be saved.'); }

function save() {
  if (!canSave) return;
  try { localStorage.setItem(KEY, JSON.stringify(data)); }
  catch (e) { toast('Could not save on this device.'); }
}

// The item being counted: a dua, or the general counter
const current = () => data.duas.find((d) => d.id === activeId) || data;
const toTarget = (v) => Math.max(0, Math.floor(Number(v)) || 0);

function beep(freq, length) {
  if (!data.sound) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  audio = audio || new Ctx();
  audio.resume();
  const osc = audio.createOscillator(), gain = audio.createGain(), t = audio.currentTime;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.15, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(t);
  osc.stop(t + length);
}

function show(id) {
  ['counter', 'list', 'form'].forEach((s) => $(s).hidden = s !== id);
}

function render() {
  const item = current(), isDua = item !== data;
  const done = item.target > 0 && item.count >= item.target;
  $('count').textContent = item.count;
  $('count').classList.toggle('compact', item.count >= 10000);
  $('status').textContent = !item.target ? '' : done ? `Done: ${item.target} reached` : `Target ${item.target}`;
  $('plus').classList.toggle('done', done);
  $('dua').hidden = !isDua;
  $('duaName').textContent = isDua ? item.name : '';
  $('duaText').textContent = isDua ? item.text : '';
  $('duaMeaning').textContent = isDua ? item.meaning : '';
  $('left').textContent = isDua ? 'Change dua' : 'Duas';
  $('sound').textContent = data.sound ? 'Sound on' : 'Sound off';
}

function change(step) {
  const item = current();
  const next = item.count + step;
  if (next < 0 || (step > 0 && item.target && item.count >= item.target)) return;
  item.count = next;
  save();
  render();
  $('count').classList.remove('pop');
  void $('count').offsetWidth;
  $('count').classList.add('pop');
  if (step > 0 && next === item.target) {
    beep(880, 0.8);
    if (navigator.vibrate) navigator.vibrate([150, 80, 150]);
  } else beep(440, 0.05);
}

function renderList() {
  $('items').textContent = data.duas.length ? '' : 'No duas yet. Tap Add dua and paste your first one.';
  data.duas.forEach((d) => {
    const li = document.createElement('li');
    const button = (label, action) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill';
      b.dir = 'auto';
      b.textContent = label;
      b.onclick = () => action(b);
      li.append(b);
    };
    button(`${d.name} (${d.count}${d.target ? '/' + d.target : ''})`, () => { activeId = d.id; render(); show('counter'); });
    button('Edit', () => openForm(d));
    button('Delete', (b) => {
      if (b.textContent === 'Delete') { b.textContent = 'Sure?'; return; }
      data.duas = data.duas.filter((x) => x !== d);
      if (activeId === d.id) activeId = null;
      save(); renderList(); render();
    });
    $('items').append(li);
  });
}

function openForm(dua) {
  editId = dua ? dua.id : null;
  $('fName').value = dua ? dua.name : '';
  $('fText').value = dua ? dua.text : '';
  $('fMeaning').value = dua ? dua.meaning : '';
  $('fTarget').value = dua && dua.target ? dua.target : '';
  show('form');
}

$('plus').onclick = () => change(1);
$('minus').onclick = () => change(-1);
$('reset').onclick = () => { current().count = 0; save(); render(); };
$('sound').onclick = () => { data.sound = !data.sound; save(); render(); };
$('left').onclick = () => { renderList(); show('list'); };
$('home').onclick = () => { activeId = null; render(); show('counter'); };
$('add').onclick = () => openForm();
$('cancel').onclick = () => { renderList(); show('list'); };
$('save').onclick = () => {
  const text = $('fText').value.trim();
  if (!text) return toast('Paste or type the dua first.');
  let dua = data.duas.find((d) => d.id === editId);
  if (!dua) data.duas.push(dua = { id: Date.now(), count: 0 });
  Object.assign(dua, {
    name: $('fName').value.trim() || text.slice(0, 30),
    text,
    meaning: $('fMeaning').value.trim(),
    target: toTarget($('fTarget').value),
  });
  save(); renderList(); render(); show('list');
};

function setTarget(value) {
  current().target = toTarget(value);
  $('sheet').hidden = true;
  save(); render();
}
$('targetBtn').onclick = () => { $('tInput').value = current().target || ''; $('sheet').hidden = false; };
$('tSet').onclick = () => setTarget($('tInput').value);
$('tClear').onclick = () => setTarget(0);
document.querySelectorAll('.preset').forEach((b) => b.onclick = () => setTarget(b.textContent));
$('sheet').onclick = (e) => { if (e.target === $('sheet')) $('sheet').hidden = true; };

$('export').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
  a.download = 'tasbeeh-backup.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('import').onclick = () => $('file').click();
$('file').onchange = async () => {
  try {
    const saved = JSON.parse(await $('file').files[0].text());
    if (!Array.isArray(saved.duas)) throw new Error();
    // Add duas that are missing; keep the ones already here
    const have = new Set(data.duas.map((d) => d.id));
    data.duas.push(...saved.duas.filter((d) => !have.has(d.id)));
    save(); renderList(); toast('Duas restored.');
  } catch (e) { toast('That file is not a counter backup.'); }
  $('file').value = '';
};

document.addEventListener('touchstart', () => {}, { passive: true });
document.addEventListener('gesturestart', (e) => e.preventDefault());
render();
