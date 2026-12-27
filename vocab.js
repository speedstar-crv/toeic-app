// 英単語テスト専用ロジック（vocab.js）
// 分割された単語データ（vocab_data_01.js 〜 _10.js）を自動結合
const VocabApp = {
  weakWords: JSON.parse(localStorage.getItem('toeic_weak_words') || '[]'),
  masteredWords: JSON.parse(localStorage.getItem('toeic_mastered_words') || '[]'),
  correctStreaks: JSON.parse(localStorage.getItem('toeic_vocab_correct_streaks') || '{}'),
  questions: [],
  currentIndex: 0,
  score: 0,
  skippedCount: 0,

  getAllWords() {
    const combined = [];
    const seen = new Set();
    const sources = [
      typeof vocabData01 !== 'undefined' ? vocabData01 : [],
      typeof vocabData02 !== 'undefined' ? vocabData02 : [],
      typeof vocabData03 !== 'undefined' ? vocabData03 : [],
      typeof vocabData04 !== 'undefined' ? vocabData04 : [],
      typeof vocabData05 !== 'undefined' ? vocabData05 : [],
      typeof vocabData06 !== 'undefined' ? vocabData06 : [],
      typeof vocabData07 !== 'undefined' ? vocabData07 : [],
      typeof vocabData08 !== 'undefined' ? vocabData08 : [],
      typeof vocabData09 !== 'undefined' ? vocabData09 : [],
      typeof vocabData10 !== 'undefined' ? vocabData10 : [],
      typeof vocabData1 !== 'undefined' ? vocabData1 : [],
      typeof vocabData2 !== 'undefined' ? vocabData2 : [],
      typeof vocabData3 !== 'undefined' ? vocabData3 : [],
      typeof wordDatabase !== 'undefined' ? wordDatabase : []
    ];
    for (const list of sources) {
      if (!Array.isArray(list)) continue;
      for (const item of list) {
        if (item && item.word && !seen.has(item.word)) {
          seen.add(item.word);
          combined.push(item);
        }
      }
    }
    return combined;
  },

  updateStats() {
    const allWords = this.getAllWords();
    document.getElementById('total-words').textContent = allWords.length;
    document.getElementById('mastered-words').textContent = this.masteredWords.length;
    document.getElementById('weak-count').textContent = this.weakWords.length;

    const unmasteredCount = allWords.filter(w => !this.masteredWords.includes(w.word)).length;
    const unmasteredBtn = document.getElementById('vocab-unmastered-btn');
    if (unmasteredCount > 0) {
      unmasteredBtn.classList.remove('hidden');
      unmasteredBtn.textContent = `未習得の単語から出題（残り${unmasteredCount}語）`;
    } else {
      unmasteredBtn.classList.add('hidden');
    }

    const reviewBtn = document.getElementById('vocab-review-btn');
    if (this.weakWords.length > 0) {
      reviewBtn.classList.remove('hidden');
      reviewBtn.textContent = `苦手単語だけ復習する（${this.weakWords.length}語）`;
    } else {
      reviewBtn.classList.add('hidden');
    }
  },

  start(mode) {
    AppState.activeSection = 'vocab';
    const allWords = this.getAllWords();
    if (allWords.length === 0) {
      alert('単語データが読み込まれていません。vocab_data_01.js などのファイル配置を確認してください。');
      return;
    }

    let pool = [];
    let badgeText = '単語・通常モード';

    if (mode === 'weak') {
      pool = allWords.filter(w => this.weakWords.includes(w.word));
      badgeText = '単語・苦手復習';
    } else if (mode === 'unmastered') {
      pool = allWords.filter(w => !this.masteredWords.includes(w.word));
      badgeText = '単語・未習得優先';
    } else {
      pool = [...allWords];
    }

    if (pool.length === 0) {
      alert('該当する問題がありません。');
      return;
    }

    pool.sort(() => Math.random() - 0.5);
    this.questions = pool.slice(0, 10);
    this.currentIndex = 0;
    this.score = 0;
    this.skippedCount = 0;

    document.getElementById('tab-bar').classList.add('hidden');
    document.getElementById('vocab-start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    document.getElementById('vocab-question-area').classList.remove('hidden');
    document.getElementById('part5-question-area').classList.add('hidden');
    document.getElementById('mode-badge').textContent = badgeText;
    document.getElementById('next-btn').className = 'btn-main';
    updateSpeedUI();

    this.renderQuestion();
  },

  renderQuestion() {
    const allWords = this.getAllWords();
    const q = this.questions[this.currentIndex];
    document.getElementById('progress-text').textContent = `問題 ${this.currentIndex + 1} / ${this.questions.length}`;
    document.getElementById('word-pos').textContent = q.pos;
    document.getElementById('word-text').textContent = q.word;
    document.getElementById('feedback-box').style.display = 'none';
    document.getElementById('quiz-screen').classList.remove('answered');
    document.getElementById('grammar-exp').classList.add('hidden');
    AppState.currentExampleText = q.exEn;
    this.updateStreakUI(q);

    // 共通品詞から誤答を選び、日本語訳の連続3文字以上の一致を防ぐ。
    const posParts = pos => String(pos || '').split(/[\/／、,・\s]+/).filter(Boolean);
    const pos = posParts(q.pos);
    const normalize = value => String(value || '').replace(/[\s\p{P}\p{S}]/gu, '');
    const overlaps = (a, b) => {
      const x = normalize(a), y = normalize(b);
      if (x === y) return true;
      for (let i = 0; i <= x.length - 3; i++) {
        if (y.includes(x.slice(i, i + 3))) return true;
      }
      return false;
    };
    const others = allWords.filter(w => w.word !== q.word &&
      typeof w.meaning === 'string' && posParts(w.pos).some(p => pos.includes(p)));
    for (let i = others.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [others[i], others[j]] = [others[j], others[i]];
    }
    const choices = [q.meaning];
    for (const w of others) {
      if (!normalize(w.meaning) || choices.some(c => overlaps(c, w.meaning))) continue;
      choices.push(w.meaning);
      if (choices.length === 4) break;
    }
    // 誤答が0個の場合は採点せず、演習を中断しない。
    if (choices.length === 1) {
      this.skippedCount++;
      const container = document.getElementById('choices-container');
      container.innerHTML = '';
      const info = document.createElement('div');
      info.className = 'choice-btn';
      info.textContent = `正解：${q.meaning}（誤答候補不足のため採点対象外）`;
      container.appendChild(info);
      document.getElementById('quiz-screen').classList.add('answered');
      document.getElementById('feedback-box').style.display = 'block';
      document.getElementById('example-en').textContent = q.exEn;
      document.getElementById('example-ja').textContent = q.exJa;
      document.getElementById('example-en-row').onclick = () => speakText(q.exEn);
      updateSpeedUI();
      return;
    }
    for (let i = choices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [choices[i], choices[j]] = [choices[j], choices[i]];
    }

    const container = document.getElementById('choices-container');
    container.innerHTML = '';
    choices.forEach(choice => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = choice;
      btn.onclick = () => this.handleAnswer(btn, choice === q.meaning, q);
      container.appendChild(btn);
    });

    speakText(q.word);
  },

  updateStreakUI(q, message = '') {
    const el = document.getElementById('vocab-streak');
    if (!el) return;
    if (this.weakWords.includes(q.word)) {
      const count = Math.max(0, Math.min(2, Number(this.correctStreaks[q.word]) || 0));
      el.textContent = message || `苦手克服まで：連続正解 ${count}/3回`;
      el.classList.remove('hidden');
    } else if (message) {
      el.textContent = message;
      el.classList.remove('hidden');
    } else {
      el.textContent = '';
      el.classList.add('hidden');
    }
  },
  handleAnswer(selectedBtn, isCorrect, q) {
    const buttons = document.querySelectorAll('.choice-btn');
    buttons.forEach(btn => {
      btn.disabled = true;
      if (btn.textContent === q.meaning) btn.classList.add('correct');
    });

    const wasWeak = this.weakWords.includes(q.word);
    if (isCorrect) {
      this.score++;
      if (!this.masteredWords.includes(q.word)) this.masteredWords.push(q.word);
      if (this.weakWords.includes(q.word)) {
        const count = Math.min(3, (Number(this.correctStreaks[q.word]) || 0) + 1);
        if (count >= 3) {
          this.weakWords = this.weakWords.filter(w => w !== q.word);
          delete this.correctStreaks[q.word];
        } else {
          this.correctStreaks[q.word] = count;
        }
      }
    } else {
      selectedBtn.classList.add('wrong');
      if (!this.weakWords.includes(q.word)) this.weakWords.push(q.word);
      this.correctStreaks[q.word] = 0;
    }
    localStorage.setItem('toeic_weak_words', JSON.stringify(this.weakWords));
    localStorage.setItem('toeic_mastered_words', JSON.stringify(this.masteredWords));
    localStorage.setItem('toeic_vocab_correct_streaks', JSON.stringify(this.correctStreaks));
    this.updateStreakUI(q, isCorrect && !this.weakWords.includes(q.word) && this.masteredWords.includes(q.word) && !Object.prototype.hasOwnProperty.call(this.correctStreaks,q.word) ? (wasWeak ? '苦手克服！3回連続正解' : '') : '');
    AppState.currentExampleText = q.exEn;
    document.getElementById('example-en').textContent = q.exEn;
    document.getElementById('example-en-row').onclick = () => speakText(q.exEn);
    document.getElementById('example-ja').textContent = q.exJa;
    document.getElementById('feedback-box').style.display = 'block';
    document.getElementById('quiz-screen').classList.add('answered');
    updateSpeedUI();
  },

  next() {
    this.currentIndex++;
    if (this.currentIndex < this.questions.length) {
      this.renderQuestion();
    } else {
      showResultScreen(this.score, this.questions.length - this.skippedCount);
    }
  },

  speakWord() {
    const q = this.questions[this.currentIndex];
    if (q) speakText(q.word);
  },

  exportProgress() {
    const payload = {
      type: 'toeic_vocab_progress',
      updatedAt: new Date().toISOString(),
      masteredWords: this.masteredWords,
      weakWords: this.weakWords,
      correctStreaks: this.correctStreaks
    };
    downloadJsonFile(payload, 'vocab_progress.json');
    showToast('✅ 単語の正誤記録（vocab_progress.json）を保存しました');
  },

  importProgress(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.type !== 'toeic_vocab_progress' || !Array.isArray(data.masteredWords) || !Array.isArray(data.weakWords)) {
          alert('単語用の正誤記録ファイル（vocab_progress.json）を選択してください。');
          return;
        }
        this.masteredWords = Array.from(new Set(data.masteredWords));
        this.weakWords = Array.from(new Set(data.weakWords));
        // 古いバックアップには連続正解回数がないため0回として復元。
        const imported = data.correctStreaks && typeof data.correctStreaks === 'object' && !Array.isArray(data.correctStreaks) ? data.correctStreaks : {};
        this.correctStreaks = {};
        for (const word of this.weakWords) {
          this.correctStreaks[word] = Math.max(0, Math.min(2, Math.floor(Number(imported[word]) || 0)));
        }
        localStorage.setItem('toeic_mastered_words', JSON.stringify(this.masteredWords));
        localStorage.setItem('toeic_weak_words', JSON.stringify(this.weakWords));
        localStorage.setItem('toeic_vocab_correct_streaks', JSON.stringify(this.correctStreaks));
        this.updateStats();
        showToast(`✅ 単語記録を読み込みました（習得: ${this.masteredWords.length}語 / 苦手: ${this.weakWords.length}語）`);
      } catch (err) {
        alert('ファイルの読み込みに失敗しました。正しいJSONファイルか確認してください。');
      } finally {
        event.target.value = '';
      }
    };
    reader.readAsText(file);
  }
};
