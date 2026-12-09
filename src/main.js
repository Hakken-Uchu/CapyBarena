import { THEMES } from './themes.js';
import { LIBRARY, BASE_KEYWORDS } from './library.js';

const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const norm = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const shuffle = a => [...a].sort(() => Math.random() - .5);
function lev(a, b) { const d = Array.from({length: b.length + 1}, (_, i) => i); for (let i = 1; i <= a.length; i++) { let prev = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const tmp = d[j]; d[j] = Math.min(d[j] + 1, d[j-1] + 1, prev + (a[i-1] === b[j-1] ? 0 : 1)); prev = tmp; } } return d[b.length]; }
const STOP = new Set('je veux un une des de du la le les theme themes sur avec pour moi cree creer tournoi classement meilleur meilleure top'.split(' '));
function themeScore(query, theme) {
  const q = norm(query), words = q.split(' ').filter(w => w && !STOP.has(w));
  const hay = norm(theme.title + ' ' + (theme.keywords || BASE_KEYWORDS[theme.id] || ''));
  const hayWords = hay.split(' ');
  let score = 0;
  if (q && hay.includes(q)) score += 30;
  for (const w of words) {
    if (hayWords.includes(w)) score += 10;
    else if (hayWords.some(h => h.startsWith(w) || w.startsWith(h))) score += 6;
    else if (w.length >= 4 && hayWords.some(h => Math.abs(h.length - w.length) <= 2 && lev(w, h) <= (w.length > 6 ? 2 : 1))) score += 5;
  }
  return score;
}
const encodeTheme = theme => btoa(unescape(encodeURIComponent(JSON.stringify({title: theme.title, icon: theme.icon || '⚔️', items: theme.items})))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const decodeTheme = code => { const b64 = code.replace(/-/g,'+').replace(/_/g,'/'); const data = JSON.parse(decodeURIComponent(escape(atob(b64)))); if (!data.title || !Array.isArray(data.items) || data.items.length < 2) throw new Error('bad'); return { id: 'shared-' + Date.now(), title: String(data.title).slice(0,80), icon: data.icon || '⚔️', items: data.items.filter(i => i && i.name).slice(0,128).map(i => ({name: String(i.name).slice(0,80), ...(i.img && /^(data:image\/|https?:\/\/)/.test(String(i.img)) ? {img: String(i.img)} : {})})) }; };
async function shareTheme(theme, btn) {
  let payloadTheme = theme;
  if (encodeTheme(theme).length > 7000) payloadTheme = {...theme, items: theme.items.map(it => it.img && !it.img.startsWith('data:') ? it : {name: it.name})};
  const url = location.origin + location.pathname + '?theme=' + encodeTheme(payloadTheme);
  try { if (navigator.share) await navigator.share({title: 'CapyBarena — ' + theme.title, url}); else await navigator.clipboard.writeText(url); if (btn) { const old = btn.textContent; btn.textContent = '✅ Lien copié !'; setTimeout(() => btn.textContent = old, 2000); } }
  catch { prompt('Copie ce lien de partage :', url); }
}



// Images are always opt-in: only added by the user, never automatic.
async function compressImage(file) {
  const bitmap = await createImageBitmap(file).catch(() => null);
  let source = bitmap, w, h;
  if (bitmap) { w = bitmap.width; h = bitmap.height; }
  else {
    const url = URL.createObjectURL(file);
    source = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = url; });
    w = source.naturalWidth; h = source.naturalHeight;
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const scale = Math.min(1, 512 / Math.max(w, h));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(w * scale));
  canvas.height = Math.max(1, Math.round(h * scale));
  canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height);
  let out = canvas.toDataURL('image/webp', .82);
  if (!out.startsWith('data:image/webp')) out = canvas.toDataURL('image/jpeg', .82);
  return out;
}
function testImageUrl(url) {
  return new Promise(res => {
    const im = new Image();
    const timer = setTimeout(() => res(false), 8000);
    im.onload = () => { clearTimeout(timer); res(true); };
    im.onerror = () => { clearTimeout(timer); res(false); };
    im.src = url;
  });
}
const fighterHtml = item => item.img
  ? `<img src="${esc(item.img)}" alt="" onerror="this.remove()"><span>${esc(item.name)}</span>`
  : `<span class="fighter-emblem" aria-hidden="true">Λ</span><span>${esc(item.name)}</span>`;

const MASCOT = `<svg class="mascot" viewBox="0 0 220 170" role="img" aria-label="Mascotte capybara spartiate avec une orange sur la tête">
<ellipse cx="110" cy="152" rx="82" ry="11" fill="rgba(0,0,0,.45)"/>
<path d="M52 62 q-30 34 -22 88 l34 0 q-8-46 4-78 z" fill="#8f1d22"/>
<path d="M52 62 q-30 34 -22 88 l14 0 q-6-48 6-80 z" fill="#6d141a"/>
<line x1="176" y1="18" x2="196" y2="150" stroke="#8a5a3b" stroke-width="5" stroke-linecap="round"/>
<path d="M176 6 l7 20 l-14 0 z" fill="#d9c9a3"/>
<rect x="44" y="66" width="122" height="70" rx="32" fill="#a9744f"/>
<rect x="122" y="80" width="52" height="44" rx="18" fill="#8a5a3b"/>
<circle cx="132" cy="94" r="6" fill="#241610"/>
<ellipse cx="164" cy="106" rx="6" ry="4" fill="#241610"/>
<path d="M150 118 q10 6 20 0" stroke="#241610" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M58 78 a52 40 0 0 1 92 -14 l6 22 q-52 -18 -98 10 z" fill="#b08d57"/>
<path d="M58 78 a52 40 0 0 1 92 -14 l2 8 q-50 -14 -94 12 z" fill="#8c6d3f"/>
<path d="M64 58 q42 -34 88 -18 q-44 -4 -80 26 z" fill="#a31621"/>
<path d="M70 50 q38 -24 76 -14" stroke="#c1272d" stroke-width="7" fill="none" stroke-linecap="round"/>
<circle cx="104" cy="30" r="17" fill="#ff8c1a"/>
<path d="M104 14 q3-9 14-9 q-2 9-14 9" fill="#5a7d2a"/>
<circle cx="66" cy="118" r="34" fill="#b08d57" stroke="#6e452a" stroke-width="5"/>
<circle cx="66" cy="118" r="25" fill="none" stroke="#8c6d3f" stroke-width="3"/>
<path d="M52 134 L66 104 L80 134" stroke="#8f1d22" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M28 156 q16-8 32 0 t32 0 t32 0 t32 0 t32 0" stroke="#c9a86a" stroke-width="3" fill="none" stroke-linecap="round" opacity=".65"/>
</svg>`;

const header = sub => `<div class="hero">${MASCOT}<h1><span class="capy">Capy</span><span class="barena">Barena</span></h1><p class="sub">${esc(sub)}</p>
<div class="nav"><button class="btn ghost" data-go="home">🏟️ Thèmes</button><button class="btn ghost" data-go="create">➕ Créer un tournoi</button><button class="btn ghost" data-go="mine">🏆 Mes classements</button></div></div>`;

function bindNav() {
  app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => ({ home, create, mine })[b.dataset.go]());
}

function allThemes() { return [...THEMES, ...LIBRARY, ...load('capybarena-custom', [])]; }

function home() {
  const custom = load('capybarena-custom', []);
  let promptSize = 16;
  app.innerHTML = header('Deux éléments entrent dans l\'arène, un seul en ressort. À la fin, ton classement complet se génère tout seul, du 1er au dernier.') +
    `<div class="panel prompt-panel">
      <h2>✨ Décris ton thème</h2>
      <p class="muted">Écris ce que tu veux, on trouve le thème préparé le plus proche dans la bibliothèque. Ex : « je veux un thème jeux vidéo rétro ».</p>
      <div class="row"><input id="prompt" placeholder="Je veux un thème…" autocomplete="off">
      <div class="sizes prompt-sizes">${[8,16,32].map(n => `<button data-psize="${n}" class="${n===16?'on':''}">${n}</button>`).join('')}</div></div>
      <div class="row"><button class="btn" id="prompt-go">⚔️ Créer mon tournoi</button></div>
      <div id="prompt-result"></div>
      <div class="suggestions">${['Jeux vidéo rétro','Cuisine italienne','Films d’horreur','Animaux sauvages','Rap français','Fromages'].map(x=>`<button class="chip" data-suggest="${esc(x)}">${esc(x)}</button>`).join('')}</div>
    </div>
    <div class="row library-head"><h2>🏟️ Bibliothèque (${allThemes().length} thèmes)</h2><input id="filter" placeholder="🔎 Rechercher un thème…" autocomplete="off"></div>
    <div class="grid" id="theme-grid"></div>`;
  bindNav();
  const grid = app.querySelector('#theme-grid');
  const renderGrid = filter => {
    const f = norm(filter);
    const list = allThemes().filter(th => !f || norm(th.title + ' ' + (th.keywords || BASE_KEYWORDS[th.id] || '')).includes(f));
    grid.innerHTML = list.length ? list.map(th => `
      <div class="card" role="button" tabindex="0" data-theme="${esc(th.id)}">
        ${custom.some(c => c.id === th.id) ? `<button class="del" data-share="${esc(th.id)}" title="Partager" aria-label="Partager">🔗</button><button class="del" data-del="${esc(th.id)}" title="Supprimer" aria-label="Supprimer">🗑️</button>` : ''}
        <div class="icon">${esc(th.icon || '⚔️')}</div><h3>${esc(th.title)}</h3>
        <p>${th.items.length} éléments</p>
      </div>`).join('') : '<p class="muted">Aucun thème ne correspond à cette recherche.</p>';
    grid.querySelectorAll('[data-theme]').forEach(c => {
      const open = () => setup(allThemes().find(t => t.id === c.dataset.theme));
      c.onclick = e => { if (!e.target.closest('[data-del],[data-share]')) open(); };
      c.onkeydown = e => { if (e.key === 'Enter') open(); };
    });
    grid.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      if (confirm('Supprimer ce tournoi ?')) { save('capybarena-custom', load('capybarena-custom', []).filter(t => t.id !== b.dataset.del)); home(); }
    });
    grid.querySelectorAll('[data-share]').forEach(b => b.onclick = () => shareTheme(allThemes().find(t => t.id === b.dataset.share), b));
  };
  renderGrid('');
  app.querySelector('#filter').oninput = e => renderGrid(e.target.value);
  app.querySelectorAll('[data-psize]').forEach(b => b.onclick = () => { promptSize = +b.dataset.psize; app.querySelectorAll('[data-psize]').forEach(x => x.classList.toggle('on', x === b)); });
  const launchPrompt = () => {
    const q = app.querySelector('#prompt').value.trim();
    const box = app.querySelector('#prompt-result');
    if (!q) { box.innerHTML = '<p class="muted">Décris d’abord le thème que tu veux.</p>'; return; }
    const ranked = allThemes().map(th => ({th, score: themeScore(q, th)})).sort((a,b) => b.score - a.score);
    const best = ranked[0], second = ranked[1];
    if (best.score >= 10 && best.score >= second.score + 5) {
      play(best.th, shuffle(best.th.items).slice(0, Math.min(promptSize, best.th.items.length)));
      return;
    }
    box.innerHTML = `<p class="muted">Pas de correspondance évidente. Choisis le thème le plus proche :</p>
      <div class="row">${ranked.slice(0,3).map(({th}) => `<button class="btn ghost" data-choice="${esc(th.id)}">${esc(th.icon || '⚔️')} ${esc(th.title)}</button>`).join('')}</div>`;
    box.querySelectorAll('[data-choice]').forEach(b => b.onclick = () => {
      const th = allThemes().find(t => t.id === b.dataset.choice);
      play(th, shuffle(th.items).slice(0, Math.min(promptSize, th.items.length)));
    });
  };
  app.querySelector('#prompt-go').onclick = launchPrompt;
  app.querySelector('#prompt').onkeydown = e => { if (e.key === 'Enter') launchPrompt(); };
  app.querySelectorAll('[data-suggest]').forEach(b => b.onclick = () => { app.querySelector('#prompt').value = b.dataset.suggest; launchPrompt(); });
}

function setup(theme) {
  let size = Math.min(16, theme.items.length);
  const sizes = [8, 16, 32].filter(n => n < theme.items.length);
  app.innerHTML = header(theme.title) + `<div class="panel">
    <h2>${esc(theme.icon || '⚔️')} ${esc(theme.title)}</h2>
    <p class="muted">${theme.items.length} éléments. Choisis la taille du tournoi : les éléments sont tirés au sort.</p>
    <div class="sizes">${sizes.map(n => `<button data-size="${n}" class="${n === size ? 'on' : ''}">${n}</button>`).join('')}
    <button data-size="all" class="${size === theme.items.length ? 'on' : ''}">Tous (${theme.items.length})</button></div>
    <div class="row"><button class="btn" id="start">⚔️ Entrer dans l'arène</button>
    <button class="btn ghost" id="share-theme">🔗 Partager</button><button class="btn ghost" data-go="home">Retour</button></div></div>`;
  bindNav();
  app.querySelector('#share-theme').onclick = e => shareTheme(theme, e.currentTarget);
  app.querySelectorAll('[data-size]').forEach(b => b.onclick = () => {
    size = b.dataset.size === 'all' ? theme.items.length : +b.dataset.size;
    app.querySelectorAll('[data-size]').forEach(x => x.classList.toggle('on', x === b));
  });
  app.querySelector('#start').onclick = () => {
    const pool = [...theme.items].sort(() => Math.random() - .5).slice(0, size);
    play(theme, pool);
  };
}

// Bracket: rounds of duels; final ranking derives from elimination round, then wins.
function play(theme, pool) {
  let state = { round: pool, next: [], idx: 0, eliminated: [], total: pool.length - 1, done: 0, wins: {} };
  const history = [];
  const roundsLeft = n => Math.ceil(Math.log2(Math.max(2, n)));
  // Phase names by bracket size: 32 entrants = 16es, 16 = 8es, 8 = quarts, 4 = demis, 2 = finale.
  const phaseName = bracket => bracket <= 2 ? 'Finale' : bracket <= 4 ? 'Demi-finales' : bracket <= 8 ? 'Quarts de finale'
    : bracket <= 16 ? '8es de finale' : bracket <= 32 ? '16es de finale' : `${bracket / 2}es de finale`;
  const bracketOf = n => 2 ** roundsLeft(n);
  const phases = [];
  for (let b = bracketOf(pool.length); b >= 2; b /= 2) phases.push({ bracket: b, name: phaseName(b) });

  function snapshot() { history.push(JSON.stringify(state)); }
  function render() {
    if (state.round.length === 1 && state.idx >= 1) return finish(state.round[0]);
    if (state.idx * 2 >= state.round.length) {
      // odd one out advances automatically
      if (state.round.length % 2 === 1) state.next.push(state.round[state.round.length - 1]);
      state = { ...state, round: state.next, next: [], idx: 0 };
      if (state.round.length === 1) return finish(state.round[0]);
    }
    const a = state.round[state.idx * 2], b = state.round[state.idx * 2 + 1];
    if (!b) { state.next.push(a); state.idx++; return render(); }
    const left = roundsLeft(state.round.length);
    const currentBracket = bracketOf(state.round.length);
    const label = phaseName(currentBracket);
    const duelsInPhase = Math.floor(state.round.length / 2);
    const phasesHtml = `<ol class="phases" aria-label="Phases du tournoi">${phases.map(p => {
      const cls = p.bracket > currentBracket ? 'done' : p.bracket === currentBracket ? 'current' : 'todo';
      return `<li class="${cls}"${cls === 'current' ? ' aria-current="step"' : ''}>${cls === 'done' ? '✓ ' : ''}${p.name}</li>`;
    }).join('<li class="sep" aria-hidden="true">›</li>')}</ol>`;
    app.innerHTML = header(theme.title) + `<div class="panel">
      ${phasesHtml}
      <p class="progress">${label} · Duel ${state.idx + 1} / ${duelsInPhase} de la phase · ${state.done + 1} / ${state.total} au total</p>
      <div class="bar"><i style="width:${state.done / state.total * 100}%"></i></div>
      <div class="duel">
        <button class="fighter" id="fa">${fighterHtml(a)}</button>
        <div class="vs">VS</div>
        <button class="fighter" id="fb">${fighterHtml(b)}</button>
      </div>
      <div class="row" style="justify-content:center">
        <button class="btn ghost" id="undo" ${history.length ? '' : 'disabled'}>↩️ Annuler</button>
        <button class="btn ghost" data-go="home">Abandonner</button>
      </div></div>`;
    bindNav();
    const pick = (win, lose) => {
      snapshot();
      state.wins[win.name] = (state.wins[win.name] || 0) + 1;
      state.next.push(win);
      state.eliminated.push({ ...lose, left, wins: state.wins[lose.name] || 0 });
      state.idx++; state.done++;
      render();
    };
    app.querySelector('#fa').onclick = () => pick(a, b);
    app.querySelector('#fb').onclick = () => pick(b, a);
    app.querySelector('#undo').onclick = () => { state = JSON.parse(history.pop()); render(); };
  }

  function finish(champion) {
    const rest = [...state.eliminated].sort((x, y) => x.left - y.left || y.wins - x.wins);
    result(theme, [champion, ...rest], true);
  }
  render();
}

const rankLabel = i => i === 0 ? '1er' : `${i + 1}e`;
const rankingOf = r => r.ranking || (r.tiers ? ['S','A','B','C','D'].flatMap(k => r.tiers[k] || []) : []);
const podiumHtml = ranking => {
  const top = ranking.slice(0, 3);
  if (!top.length) return '';
  const order = top.length === 3 ? [1, 0, 2] : top.map((_, i) => i);
  const medals = ['🥇', '🥈', '🥉'];
  return `<div class="podium">${order.map(i => `
    <div class="pod pod-${i + 1}"><div class="medal">${medals[i]}</div>
    ${top[i].img ? `<img src="${esc(top[i].img)}" alt="" onerror="this.remove()">` : ''}
    <div class="pod-name">${esc(top[i].name)}</div><div class="pod-rank">${rankLabel(i)}</div></div>`).join('')}</div>`;
};
const rankingHtml = ranking => podiumHtml(ranking) + `<ol class="ranking">${ranking.map((item, i) => `
  <li class="${i < 3 ? 'top' : ''}"><span class="rank">${rankLabel(i)}</span>
  ${item.img ? `<img src="${esc(item.img)}" alt="" onerror="this.remove()">` : ''}<span>${esc(item.name)}</span></li>`).join('')}</ol>`;

function result(theme, ranking, canSave) {
  app.innerHTML = header('Ton classement est prêt !') + `<div class="panel">
    <h2>🏆 ${esc(theme.title)}</h2><p class="muted">Champion : <strong>${esc(ranking[0]?.name || '')}</strong></p>
    ${rankingHtml(ranking)}
    <div class="row" style="margin-top:18px">
      ${canSave ? '<button class="btn" id="save">💾 Enregistrer dans Mes classements</button>' : ''}
      <button class="btn ghost" id="again">🔁 Rejouer</button>
      <button class="btn ghost" data-go="home">Autres thèmes</button>
    </div></div>`;
  bindNav();
  app.querySelector('#again').onclick = () => setup(theme);
  const s = app.querySelector('#save');
  if (s) s.onclick = () => {
    const mine = load('capybarena-results', []);
    mine.unshift({ id: Date.now(), title: theme.title, date: new Date().toISOString(), ranking });
    save('capybarena-results', mine);
    s.textContent = '✅ Enregistré !'; s.disabled = true;
  };
}

function mine() {
  const list = load('capybarena-results', []);
  app.innerHTML = header('Tes classements enregistrés') + (list.length ? list.map(r => `
    <div class="panel" style="margin-bottom:16px">
      <h2>${esc(r.title)}</h2>
      <p class="muted">${new Date(r.date).toLocaleDateString('fr-FR')} · Champion : <strong>${esc(rankingOf(r)[0]?.name || '')}</strong>
      <button class="btn ghost" data-delres="${r.id}" style="float:right;padding:6px 14px">🗑️ Supprimer</button></p>
      ${rankingHtml(rankingOf(r))}
    </div>`).join('') : '<div class="panel"><p class="muted">Aucun classement pour le moment. Lance un tournoi !</p></div>');
  bindNav();
  app.querySelectorAll('[data-delres]').forEach(b => b.onclick = () => {
    save('capybarena-results', load('capybarena-results', []).filter(r => r.id !== +b.dataset.delres)); mine();
  });
}

function create() {
  const draft = load('capybarena-draft', {title:'', items:[]});
  let title = draft.title || '';
  let items = Array.isArray(draft.items) ? draft.items : [];
  let pendingImg = null;
  let editing = null; // -1 = next item, >=0 = items[editing]
  let sizeChoice = 'all';
  app.innerHTML = header('Crée ton propre tournoi') + `<div class="panel create-panel">
    <h2>➕ Nouveau tournoi</h2>
    <label for="title">Titre du thème</label>
    <input id="title" placeholder="Ex : Meilleures pizzas" value="${esc(title)}" autocomplete="off">
    <label for="one">Ajoute tes éléments</label>
    <div class="add-row">
      <input id="one" placeholder="Tape un élément, Entrée ou +" autocomplete="off" enterkeyhint="done">
      <button type="button" class="img-btn" id="pending-img" title="Ajouter une image (optionnel) au prochain élément" aria-label="Ajouter une image au prochain élément">📷</button>
      <button class="btn add-btn" id="add" aria-label="Ajouter">+</button>
    </div>
    <p class="muted small">Astuce : colle une liste entière, un élément par ligne ou séparés par des virgules, elle est détectée automatiquement. Les images sont optionnelles : ajoute-en une avec 📷, depuis ton appareil ou via un lien, jamais automatique.</p>
    <input id="img-file" type="file" accept="image/*" hidden>
    <div id="img-editor" class="img-editor" hidden></div>
    <p class="muted" id="msg" aria-live="polite"></p>
    <div class="counter" id="counter"></div>
    <div class="sizes" id="size-choice"></div>
    <div class="chips" id="chips"></div>
    <div class="sticky-actions">
      <button class="btn launch" id="launch" disabled>⚔️ Lancer le tournoi</button>
      <button class="btn ghost" id="share" disabled>🔗 Partager</button>
      <button class="btn ghost" data-go="home">Annuler</button>
    </div>
    <p class="muted small">Brouillon sauvegardé automatiquement sur cet appareil.</p>
  </div>`;
  bindNav();
  const $ = id => app.querySelector(id);
  const persist = () => save('capybarena-draft', {title, items});
  const currentImg = () => editing === -1 ? pendingImg : items[editing]?.img || null;
  const bracketLabel = n => n < 4 ? `encore ${4-n} élément(s) pour lancer` : n < 8 ? 'bracket de 4 possible' : n < 16 ? 'bracket de 8 possible' : n < 32 ? 'bracket de 16 possible' : 'bracket de 32 possible';
  function render() {
    $('#counter').innerHTML = `<strong>${items.length}</strong> élément(s) · ${bracketLabel(items.length)}`;
    $('#chips').innerHTML = items.map((it,i) => `<span class="chip item-chip"><button type="button" class="chip-img" data-img-edit="${i}" title="${it.img ? 'Remplacer ou retirer l’image' : 'Ajouter une image (optionnel)'}" aria-label="Image de ${esc(it.name)}">${it.img ? `<img src="${esc(it.img)}" alt="" onerror="this.outerHTML='📷'">` : '📷'}</button>${esc(it.name)}<button data-remove="${i}" aria-label="Supprimer ${esc(it.name)}">✕</button></span>`).join('') || '<span class="muted">Tes éléments apparaîtront ici. 📷 ajoute une image, ✕ retire un élément.</span>';
    app.querySelectorAll('[data-remove]').forEach(b => b.onclick = () => { items.splice(+b.dataset.remove,1); if (editing === +b.dataset.remove) closeEditor(); persist(); render(); });
    app.querySelectorAll('[data-img-edit]').forEach(b => b.onclick = () => openEditor(+b.dataset.imgEdit));
    const pb = $('#pending-img');
    pb.innerHTML = pendingImg ? `<img src="${esc(pendingImg)}" alt="">` : '📷';
    pb.classList.toggle('has-img', !!pendingImg);
    const sizes = [8,16,32].filter(n => n <= items.length);
    $('#size-choice').innerHTML = sizes.map(n => `<button data-csize="${n}" class="${sizeChoice===n?'on':''}">${n}</button>`).join('') +
      `<button data-csize="all" class="${sizeChoice==='all'?'on':''}">Tous (${items.length})</button>`;
    app.querySelectorAll('[data-csize]').forEach(b => b.onclick = () => { sizeChoice = b.dataset.csize==='all' ? 'all' : +b.dataset.csize; render(); });
    $('#launch').disabled = items.length < 4;
    $('#launch').textContent = items.length < 4 ? `⚔️ Lancer le tournoi (${items.length}/4)` : `⚔️ Lancer le tournoi (${sizeChoice==='all'?items.length:sizeChoice})`;
    $('#share').disabled = items.length < 2;
  }
  function addMany(names, img=null) {
    const existing = new Set(items.map(i => norm(i.name)));
    let added = 0, dup = 0;
    for (const raw of names) {
      const name = String(raw).trim().slice(0,80);
      if (!name) continue;
      if (existing.has(norm(name))) { dup++; continue; }
      existing.add(norm(name));
      items.push(img && added === 0 ? {name, img} : {name});
      added++;
    }
    $('#msg').textContent = [added ? `${added} élément(s) ajouté(s).` : '', dup ? `${dup} doublon(s) ignoré(s).` : ''].filter(Boolean).join(' ');
    persist(); render();
    return added;
  }
  const addFromInput = () => {
    const value = $('#one').value;
    if (!value.trim()) return;
    addMany(value.split(/[\n,;]+/), pendingImg);
    $('#one').value = ''; pendingImg = null; if (editing === -1) closeEditor(); render();
    $('#one').focus();
  };
  $('#title').oninput = e => { title = e.target.value; persist(); };
  $('#add').onclick = addFromInput;
  $('#one').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); addFromInput(); } };
  $('#one').onpaste = e => {
    const text = (e.clipboardData || window.clipboardData)?.getData('text') || '';
    if (/[\n,;]/.test(text)) { e.preventDefault(); addMany(text.split(/[\n,;]+/)); }
  };
  function closeEditor() { editing = null; const ed = $('#img-editor'); if (ed) { ed.hidden = true; ed.innerHTML = ''; } }
  function setImage(img) {
    if (editing === -1) { pendingImg = img; }
    else if (editing != null && items[editing]) {
      const prev = items[editing].img;
      if (img) items[editing].img = img; else delete items[editing].img;
      if (!persist()) {
        if (prev) items[editing].img = prev; else delete items[editing].img;
        $('#msg').textContent = '⚠️ Stockage plein : image trop lourde ou trop d’images. Retire-en une ou utilise un lien.';
        return false;
      }
    }
    render(); renderEditor();
    return true;
  }
  function renderEditor() {
    const ed = $('#img-editor');
    if (editing == null) { ed.hidden = true; ed.innerHTML = ''; return; }
    const name = editing === -1 ? 'le prochain élément' : items[editing]?.name;
    if (name == null) return closeEditor();
    const img = currentImg();
    ed.hidden = false;
    ed.innerHTML = `<div class="img-editor-head"><strong>🖼️ Image pour ${esc(name)}</strong><span class="muted small">optionnel</span>
      <button type="button" class="chip-x" id="img-close" aria-label="Fermer">✕</button></div>
      ${img ? `<img class="img-preview" src="${esc(img)}" alt="Aperçu">` : '<p class="muted small">Aucune image : la carte texte spartiate sera affichée.</p>'}
      <div class="row">
        <button type="button" class="btn ghost" id="img-device">📷 Depuis l’appareil</button>
        ${img ? '<button type="button" class="btn ghost" id="img-remove">🗑️ Retirer</button>' : ''}
      </div>
      <div class="row img-link-row"><input id="img-url" placeholder="…ou colle un lien d’image https://…" inputmode="url" autocomplete="off">
      <button type="button" class="btn ghost" id="img-url-ok">OK</button></div>`;
    $('#img-close').onclick = closeEditor;
    $('#img-device').onclick = () => $('#img-file').click();
    const rm = $('#img-remove'); if (rm) rm.onclick = () => { setImage(null); $('#msg').textContent = 'Image retirée.'; };
    const applyUrl = async () => {
      let url = $('#img-url').value.trim();
      if (!url) return;
      if (!/^https?:\/\//i.test(url)) { $('#msg').textContent = '⚠️ Colle un lien d’image complet, commençant par https://'; return; }
      $('#msg').textContent = 'Vérification du lien…';
      if (await testImageUrl(url)) { if (setImage(url)) $('#msg').textContent = '✅ Image ajoutée.'; }
      else $('#msg').textContent = '⚠️ Ce lien ne charge pas d’image. Essaie un autre lien ou une image de l’appareil.';
    };
    $('#img-url-ok').onclick = applyUrl;
    $('#img-url').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); applyUrl(); } };
    ed.scrollIntoView({behavior:'smooth', block:'nearest'});
  }
  function openEditor(i) { editing = i; renderEditor(); }
  $('#pending-img').onclick = () => openEditor(-1);
  $('#img-file').onchange = async () => {
    const file = $('#img-file').files[0];
    $('#img-file').value = '';
    if (!file || editing == null) return;
    $('#msg').textContent = 'Compression de l’image…';
    try {
      const data = await compressImage(file);
      if (setImage(data)) $('#msg').textContent = editing === -1 ? '📷 Image prête pour le prochain élément ajouté.' : '✅ Image ajoutée.';
    } catch { $('#msg').textContent = '⚠️ Impossible de lire cette image.'; }
  };
  const buildTheme = () => ({id:'custom-'+Date.now(), title: title.trim() || 'Mon tournoi', icon:'⚔️', items:[...items]});
  $('#share').onclick = e => shareTheme(buildTheme(), e.currentTarget);
  $('#launch').onclick = () => {
    if (items.length < 4) return;
    const theme = buildTheme();
    const custom = load('capybarena-custom', []); custom.push(theme); save('capybarena-custom', custom);
    localStorage.removeItem('capybarena-draft');
    const n = sizeChoice === 'all' ? items.length : Math.min(sizeChoice, items.length);
    play(theme, shuffle(items).slice(0,n));
  };
  render();
  setTimeout(() => $('#title').focus({preventScroll:true}), 50);
}

const sharedCode = new URLSearchParams(location.search).get('theme');
if (sharedCode) {
  try {
    const theme = decodeTheme(sharedCode);
    const custom = load('capybarena-custom', []);
    if (!custom.some(c => c.title === theme.title && c.items.length === theme.items.length)) { custom.push(theme); save('capybarena-custom', custom); }
    history.replaceState(null, '', location.pathname);
    setup(theme);
  } catch { home(); }
} else home();
