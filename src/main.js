import { THEMES } from './themes.js';

const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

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

function allThemes() { return [...THEMES, ...load('capybarena-custom', [])]; }

function home() {
  const custom = load('capybarena-custom', []);
  app.innerHTML = header('Deux éléments entrent dans l\'arène, un seul en ressort. À la fin, ton classement complet se génère tout seul, du 1er au dernier.') +
    `<div class="grid">${allThemes().map(th => `
      <div class="card" role="button" tabindex="0" data-theme="${esc(th.id)}">
        ${custom.some(c => c.id === th.id) ? `<button class="del" data-del="${esc(th.id)}" title="Supprimer" aria-label="Supprimer">🗑️</button>` : ''}
        <div class="icon">${esc(th.icon || '⚔️')}</div><h3>${esc(th.title)}</h3>
        <p>${th.items.length} éléments</p>
      </div>`).join('')}</div>`;
  bindNav();
  app.querySelectorAll('[data-theme]').forEach(c => {
    const open = () => setup(allThemes().find(t => t.id === c.dataset.theme));
    c.onclick = e => { if (!e.target.closest('[data-del]')) open(); };
    c.onkeydown = e => { if (e.key === 'Enter') open(); };
  });
  app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
    if (confirm('Supprimer ce tournoi ?')) { save('capybarena-custom', load('capybarena-custom', []).filter(t => t.id !== b.dataset.del)); home(); }
  });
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
    <button class="btn ghost" data-go="home">Retour</button></div></div>`;
  bindNav();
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
        <button class="fighter" id="fa">${a.img ? `<img src="${esc(a.img)}" alt="">` : ''}${esc(a.name)}</button>
        <div class="vs">VS</div>
        <button class="fighter" id="fb">${b.img ? `<img src="${esc(b.img)}" alt="">` : ''}${esc(b.name)}</button>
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
    ${top[i].img ? `<img src="${esc(top[i].img)}" alt="">` : ''}
    <div class="pod-name">${esc(top[i].name)}</div><div class="pod-rank">${rankLabel(i)}</div></div>`).join('')}</div>`;
};
const rankingHtml = ranking => podiumHtml(ranking) + `<ol class="ranking">${ranking.map((item, i) => `
  <li class="${i < 3 ? 'top' : ''}"><span class="rank">${rankLabel(i)}</span>
  ${item.img ? `<img src="${esc(item.img)}" alt="">` : ''}<span>${esc(item.name)}</span></li>`).join('')}</ol>`;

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
  let items = [];
  app.innerHTML = header('Crée ton propre tournoi') + `<div class="panel">
    <h2>➕ Nouveau tournoi</h2>
    <label for="title">Titre</label><input id="title" placeholder="Ex : Meilleures pizzas">
    <label for="bulk">Éléments en masse (un par ligne)</label>
    <textarea id="bulk" rows="6" placeholder="Margherita&#10;Regina&#10;Quatre fromages"></textarea>
    <label>Ou un par un, avec image optionnelle</label>
    <div class="row"><input id="one" placeholder="Nom de l'élément"><input id="img" type="file" accept="image/*" style="flex:0 1 220px">
    <button class="btn ghost" id="add">Ajouter</button></div>
    <p class="muted" id="count">0 élément ajouté un par un</p>
    <div class="row"><button class="btn" id="create">Créer le tournoi</button>
    <button class="btn ghost" data-go="home">Annuler</button></div>
    <p class="muted" id="err"></p></div>`;
  bindNav();
  app.querySelector('#add').onclick = () => {
    const name = app.querySelector('#one').value.trim();
    if (!name) return;
    const file = app.querySelector('#img').files[0];
    const done = img => { items.push(img ? { name, img } : { name }); app.querySelector('#one').value = ''; app.querySelector('#img').value = '';
      app.querySelector('#count').textContent = `${items.length} élément(s) ajouté(s) un par un : ${items.map(i => i.name).join(', ')}`; };
    if (file) { const r = new FileReader(); r.onload = () => done(r.result); r.readAsDataURL(file); } else done(null);
  };
  app.querySelector('#create').onclick = () => {
    const title = app.querySelector('#title').value.trim();
    const bulk = app.querySelector('#bulk').value.split('\n').map(s => s.trim()).filter(Boolean).map(name => ({ name }));
    const all = [...bulk, ...items];
    if (!title || all.length < 2) { app.querySelector('#err').textContent = 'Il faut un titre et au moins 2 éléments.'; return; }
    const theme = { id: 'custom-' + Date.now(), title, icon: '⚔️', items: all };
    const custom = load('capybarena-custom', []); custom.push(theme); save('capybarena-custom', custom);
    setup(theme);
  };
}

home();
