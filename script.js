// game-idea-roulette - MVP Implementation

const state = {
  genres: [
    "アクション",
    "アドベンチャー",
    "RPG",
    "シミュレーション",
    "ストラテジー",
    "パズル",
    "レーシング",
    "スポーツ",
    "格闘",
    "シューティング"
  ],
  mechanics: [
    "ターン制",
    "リアルタイム",
    "協力プレイ",
    "対戦",
    "ローグライク",
    "サンドボックス",
    "ストーリードリブン",
    "プロシージャル生成",
    "リズムゲーム",
    "物理ベース"
  ],
  themes: [
    "ファンタジー",
    "SF",
    "ホラー",
    "歴史",
    "現代",
    "サイバーパンク",
    "蒸気パンク",
    "料理",
    "宇宙",
    "水中"
  ],
  favorites: [],
  descriptions: {
    // Optional: provide example descriptions for combos
    // We'll generate a simple one on the fly
  }
};

const refs = {};

function saveState() {
  localStorage.setItem('gameIdeaRoulette_genres', JSON.stringify(state.genres));
  localStorage.setItem('gameIdeaRoulette_mechanics', JSON.stringify(state.mechanics));
  localStorage.setItem('gameIdeaRoulette_themes', JSON.stringify(state.themes));
  localStorage.setItem('gameIdeaRoulette_favorites', JSON.stringify(state.favorites));
}

function loadState() {
  try {
    const g = localStorage.getItem('gameIdeaRoulette_genres');
    if (g) state.genres = JSON.parse(g);
  } catch (e) { /* keep defaults */ }
  try {
    const m = localStorage.getItem('gameIdeaRoulette_mechanics');
    if (m) state.mechanics = JSON.parse(m);
  } catch (e) { /* keep defaults */ }
  try {
    const t = localStorage.getItem('gameIdeaRoulette_themes');
    if (t) state.themes = JSON.parse(t);
  } catch (e) { /* keep defaults */ }
  try {
    const f = localStorage.getItem('gameIdeaRoulette_favorites');
    if (f) state.favorites = JSON.parse(f);
  } catch (e) { state.favorites = []; }
}

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateIdea() {
  const genre = getRandomItem(state.genres);
  const mechanic = getRandomItem(state.mechanics);
  const theme = getRandomItem(state.themes);
  
  // Generate a simple description
  const desc = `${theme}の世界で、${mechanic}の${genre}ゲーム。`;
  
  return { genre, mechanic, theme, desc };
}

function updateUI() {
  renderLists();
  renderFavorites();
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderLists() {
  // Genres
  const genreList = document.getElementById('genreList');
  if (genreList) {
    genreList.innerHTML = '';
    state.genres.forEach((g, idx) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = g;
      li.appendChild(span);
      const btn = document.createElement('button');
      btn.className = 'delete-btn';
      btn.textContent = '✕';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.genres.splice(idx, 1);
        saveState();
        updateUI();
      });
      li.appendChild(btn);
      genreList.appendChild(li);
    });
  }
  
  // Mechanics
  const mechanicList = document.getElementById('mechanicList');
  if (mechanicList) {
    mechanicList.innerHTML = '';
    state.mechanics.forEach((m, idx) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = m;
      li.appendChild(span);
      const btn = document.createElement('button');
      btn.className = 'delete-btn';
      btn.textContent = '✕';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.mechanics.splice(idx, 1);
        saveState();
        updateUI();
      });
      li.appendChild(btn);
      mechanicList.appendChild(li);
    });
  }
  
  // Themes
  const themeList = document.getElementById('themeList');
  if (themeList) {
    themeList.innerHTML = '';
    state.themes.forEach((t, idx) => {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = t;
      li.appendChild(span);
      const btn = document.createElement('button');
      btn.className = 'delete-btn';
      btn.textContent = '✕';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.themes.splice(idx, 1);
        saveState();
        updateUI();
      });
      li.appendChild(btn);
      themeList.appendChild(li);
    });
  }
}

function renderFavorites() {
  const container = document.getElementById('favoritesList');
  if (!container) return;
  if (state.favorites.length === 0) {
    container.textContent = '';
    const p = document.createElement('p');
    p.style.cssText = 'color:#94a3b8;text-align:center;padding:20px;';
    p.textContent = 'お気に入りはまだありません。';
    container.appendChild(p);
    return;
  }
  container.innerHTML = '';
  state.favorites.forEach((fav, idx) => {
    const div = document.createElement('div');
    div.className = 'favorite-item';
    
    const contentDiv = document.createElement('div');
    const strong = document.createElement('strong');
    strong.textContent = `${fav.genre} × ${fav.mechanic} × ${fav.theme}`;
    contentDiv.appendChild(strong);
    contentDiv.appendChild(document.createElement('br'));
    const small = document.createElement('small');
    small.textContent = fav.desc;
    contentDiv.appendChild(small);
    div.appendChild(contentDiv);
    
    const btn = document.createElement('button');
    btn.className = 'delete-fav-btn';
    btn.textContent = '🗑️';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.favorites.splice(idx, 1);
      saveState();
      updateUI();
    });
    div.appendChild(btn);
    
    container.appendChild(div);
  });
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

function shareIdea() {
  const ideaDisplay = document.querySelector('.idea-display');
  if (!ideaDisplay) return;
  const genre = document.getElementById('ideaCategory').textContent;
  const mechanic = document.getElementById('ideaValue').textContent;
  const theme = document.getElementById('ideaDescription').textContent.split('：')[0] || 'テーマ';
  const text = `ゲームアイデア: ${genre} × ${mechanic} × ${theme} #ゲーム開発 #インディーゲーム`;
  
  // Try to use Web Share API if available
  if (navigator.share) {
    navigator.share({
      title: 'ゲームアイデアルーレット',
      text: text,
      url: window.location.href
    }).catch(() => {
      // Fallback
      navigator.clipboard.writeText(text).then(() => showToast('リンクをコピーしました！')).catch(() => showToast('共有に失敗しました'));
    });
  } else {
    navigator.clipboard.writeText(text).then(() => showToast('アイデアをコピーしました！')).catch(() => showToast('コピーに失敗しました'));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  updateUI();
  
  // Generate button
  document.getElementById('generateBtn').addEventListener('click', () => {
    const idea = generateIdea();
    document.getElementById('ideaCategory').textContent = idea.genre;
    document.getElementById('ideaValue').textContent = idea.mechanic;
    document.getElementById('ideaDescription').textContent = idea.desc;
    
    // Also store the generated idea temporarily for favoriting
    window.lastGeneratedIdea = idea;
  });
  
  // Favorite button
  document.getElementById('favoriteBtn').addEventListener('click', () => {
    const idea = window.lastGeneratedIdea;
    if (!idea) {
      showToast("まずアイデアを生成してください");
      return;
    }
    // Check if already favorited
    const exists = state.favorites.some(f => 
      f.genre === idea.genre && 
      f.mechanic === idea.mechanic && 
      f.theme === idea.theme
    );
    if (exists) {
      showToast('すでに追加済みです');
      return;
    }
    state.favorites.push(idea);
    saveState();
    updateUI();
    showToast('お気に入りに保存しました！');
  });
  
  // Share button
  document.getElementById('shareBtn').addEventListener('click', shareIdea);
  
  // Add item buttons
  document.getElementById('genreAddBtn').addEventListener('click', () => {
    const input = document.getElementById('genreInput');
    const val = input.value.trim();
    if (val && !state.genres.includes(val)) {
      state.genres.push(val);
      input.value = '';
      saveState();
      updateUI();
      showToast('ジャンルを追加しました');
    } else if (!val) {
      showToast('入力してください');
    } else {
      showToast('既に存在します');
    }
  });
  
  document.getElementById('mechanicAddBtn').addEventListener('click', () => {
    const input = document.getElementById('mechanicInput');
    const val = input.value.trim();
    if (val && !state.mechanics.includes(val)) {
      state.mechanics.push(val);
      input.value = '';
      saveState();
      updateUI();
      showToast('メカニクスを追加しました');
    } else if (!val) {
      showToast('入力してください');
    } else {
      showToast('既に存在します');
    }
  });
  
  document.getElementById('themeAddBtn').addEventListener('click', () => {
    const input = document.getElementById('themeInput');
    const val = input.value.trim();
    if (val && !state.themes.includes(val)) {
      state.themes.push(val);
      input.value = '';
      saveState();
      updateUI();
      showToast('テーマを追加しました');
    } else if (!val) {
      showToast('入力してください');
    } else {
      showToast('既に存在します');
    }
  });
  
  // Enter key to add
  document.getElementById('genreInput').addEventListener('keypress', e => {
    if (e.key === 'Enter') document.getElementById('genreAddBtn').click();
  });
  document.getElementById('mechanicInput').addEventListener('keypress', e => {
    if (e.key === 'Enter') document.getElementById('mechanicAddBtn').click();
  });
  document.getElementById('themeInput').addEventListener('keypress', e => {
    if (e.key === 'Enter') document.getElementById('themeAddBtn').click();
  });
  
  // Initial idea generation
  document.getElementById('generateBtn').click();
});