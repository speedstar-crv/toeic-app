// Part 5 文法演習専用ロジック（part5.js）
// 分割された文法データ（part5_data_01.js 〜 _10.js）を自動結合
const Part5App = {
  weakP5: JSON.parse(localStorage.getItem('toeic_weak_p5') || '[]'),
  masteredP5: JSON.parse(localStorage.getItem('toeic_mastered_p5') || '[]'),
  correctStreaksP5: JSON.parse(localStorage.getItem('toeic_part5_correct_streaks') || '{}'),
  questions: [],
  currentIndex: 0,
  score: 0,

  getAllQuestions() {
    const combined = [];
    const seen = new Set();
    const sources = [
      typeof part5Data01 !== 'undefined' ? part5Data01 : [],
      typeof part5Data02 !== 'undefined' ? part5Data02 : [],
      typeof part5Data03 !== 'undefined' ? part5Data03 : [],
      typeof part5Data04 !== 'undefined' ? part5Data04 : [],
      typeof part5Data05 !== 'undefined' ? part5Data05 : [],
      typeof part5Data06 !== 'undefined' ? part5Data06 : [],
      typeof part5Data07 !== 'undefined' ? part5Data07 : [],
      typeof part5Data08 !== 'undefined' ? part5Data08 : [],
      typeof part5Data09 !== 'undefined' ? part5Data09 : [],
      typeof part5Data10 !== 'undefined' ? part5Data10 : [],
      typeof part5Data1 !== 'undefined' ? part5Data1 : [],
      typeof part5Data2 !== 'undefined' ? part5Data2 : [],
      typeof part5Data3 !== 'undefined' ? part5Data3 : [],
      typeof part5Database !== 'undefined' ? part5Database : []
    ];
    for (const list of sources) {
      if (!Array.isArray(list)) continue;
      for (const item of list) {
        if (!item || !item.sentence) continue;
        const key = item.id !== undefined ? `id_${item.id}` : item.sentence;
        if (!seen.has(key)) {
          seen.add(key);
          combined.push(item);
        }
      }
    }
    return combined;
  },

  updateStats() {
    const allP5 = this.getAllQuestions();
    document.getElementById('total-p5').textContent = allP5.length;
    document.getElementById('mastered-p5-count').textContent = this.masteredP5.length;
    document.getElementById('weak-p5-count').textContent = this.weakP5.length;

    const unmasteredP5Count = allP5.filter(q => !this.masteredP5.includes(q.id)).length;
    const unmasteredP5Btn = document.getElementById('p5-unmastered-btn');
    if (unmasteredP5Count > 0) {
      unmasteredP5Btn.classList.remove('hidden');
      unmasteredP5Btn.textContent = `未習得の問題から出題（残り${unmasteredP5Count}問）`;
    } else {
      unmasteredP5Btn.classList.add('hidden');
    }

    const btn = document.getElementById('p5-review-btn');
    if (this.weakP5.length > 0) {
      btn.classList.remove('hidden');
      btn.textContent = `間違えた問題だけ復習する（${this.weakP5.length}問）`;
    } else {
      btn.classList.add('hidden');
    }
  },

  start(mode) {
    AppState.activeSection = 'part5';
    const allP5 = this.getAllQuestions();
    if (allP5.length === 0) {
      alert('Part 5の文法データが読み込まれていません。part5_data_01.js などのファイル配置を確認してください。');
      return;
    }

    let pool = [];
    let badgeText = 'Part 5・文法演習';

    if (mode === 'weak') {
      pool = allP5.filter(q => this.weakP5.includes(q.id));
      badgeText = 'Part 5・苦手復習';
    } else if (mode === 'unmastered') {
      pool = allP5.filter(q => !this.masteredP5.includes(q.id));
      badgeText = 'Part 5・未習得優先';
    } else {
      pool = [...allP5];
    }

    if (pool.length === 0) {
      alert('該当する問題がありません。');
      return;
    }

    pool.sort(() => Math.random() - 0.5);
    this.questions = pool.slice(0, 5);
    this.currentIndex = 0;
    this.score = 0;

    document.getElementById('tab-bar').classList.add('hidden');
    document.getElementById('part5-start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    document.getElementById('vocab-question-area').classList.add('hidden');
    document.getElementById('part5-question-area').classList.remove('hidden');
    document.getElementById('mode-badge').textContent = badgeText;
    document.getElementById('next-btn').className = 'btn-main btn-accent';
    updateSpeedUI();

    this.renderQuestion();
  },

  renderQuestion() {
    stopSpeech();
    const q = this.questions[this.currentIndex];
    document.getElementById('progress-text').textContent = `問題 ${this.currentIndex + 1} / ${this.questions.length}`;
    document.getElementById('p5-category').textContent = q.category;
    document.getElementById('p5-sentence').textContent = q.sentence;
    document.getElementById('feedback-box').style.display = 'none';
    document.getElementById('quiz-screen').classList.remove('answered');
    AppState.currentExampleText = q.sentence.replace('-------', q.answer);

    const container = document.getElementById('choices-container');
    container.innerHTML = '';
    const labels = ['(A)', '(B)', '(C)', '(D)'];
    q.choices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = `${labels[idx]} ${choice}`;
      btn.dataset.val = choice;
      btn.onclick = () => this.handleAnswer(btn, choice === q.answer, q);
      container.appendChild(btn);
    });

    // 問題表示直後に出題文を自動読み上げ（空欄部分で0.5秒の間を空ける）
    this.speakPrompt();
  },

  handleAnswer(selectedBtn, isCorrect, q) {
    const buttons = document.querySelectorAll('.choice-btn');
    buttons.forEach(btn => {
      btn.disabled = true;
      if (btn.dataset.val === q.answer) btn.classList.add('correct');
    });

    if (isCorrect) {
      this.score++;
      if (!this.masteredP5.includes(q.id)) this.masteredP5.push(q.id);
      if (this.weakP5.includes(q.id)) {
        const count = Math.min(3, (Number(this.correctStreaksP5[q.id]) || 0) + 1);
        if (count >= 3) {
          this.weakP5 = this.weakP5.filter(id => id !== q.id);
          delete this.correctStreaksP5[q.id];
        } else {
          this.correctStreaksP5[q.id] = count;
        }
      }
    } else {
      selectedBtn.classList.add('wrong');
      if (!this.weakP5.includes(q.id)) this.weakP5.push(q.id);
      this.correctStreaksP5[q.id] = 0;
    }
    localStorage.setItem('toeic_weak_p5', JSON.stringify(this.weakP5));
    localStorage.setItem('toeic_mastered_p5', JSON.stringify(this.masteredP5));
    localStorage.setItem('toeic_part5_correct_streaks', JSON.stringify(this.correctStreaksP5));

    const completedSentence = q.sentence.replace('-------', `[ ${q.answer} ]`);
    const cleanSentence = q.sentence.replace('-------', q.answer);
    AppState.currentExampleText = cleanSentence;
    document.getElementById('example-en').textContent = completedSentence;
    document.getElementById('example-en-row').onclick = () => speakText(cleanSentence);
    document.getElementById('example-ja').textContent = q.translation;
    const expBox = document.getElementById('grammar-exp');
    expBox.textContent = `💡 解説: ${q.explanation}`;
    expBox.classList.remove('hidden');
    document.getElementById('feedback-box').style.display = 'block';
    document.getElementById('quiz-screen').classList.add('answered');
    updateSpeedUI();

    speakText(cleanSentence);
  },

  // 出題文（空欄あり）を空欄箇所で0.5秒の間を空けて読み上げる
  speakPrompt() {
    stopSpeech();
    if (!AppState.soundEnabled || !('speechSynthesis' in window)) return;
    const q = this.questions[this.currentIndex];
    if (!q || !q.sentence) return;

    const parts = q.sentence.split('-------');
    if (parts.length < 2) {
      speakText(q.sentence);
      return;
    }

    const firstPart = parts[0].trim();
    const secondPart = parts.slice(1).join(' ').trim();

    const playSecondPart = () => {
      if (!secondPart || !AppState.soundEnabled) return;
      const uttr2 = new SpeechSynthesisUtterance(secondPart);
      uttr2.lang = 'en-US';
      uttr2.rate = AppState.speechRate;
      window.speechSynthesis.speak(uttr2);
    };

    if (firstPart) {
      const uttr1 = new SpeechSynthesisUtterance(firstPart);
      uttr1.lang = 'en-US';
      uttr1.rate = AppState.speechRate;
      uttr1.onend = () => {
        if (!AppState.soundEnabled) return;
        AppState.speechPauseTimer = setTimeout(() => {
          AppState.speechPauseTimer = null;
          playSecondPart();
        }, 500);
      };
      window.speechSynthesis.speak(uttr1);
    } else {
      AppState.speechPauseTimer = setTimeout(() => {
        AppState.speechPauseTimer = null;
        playSecondPart();
      }, 500);
    }
  },

  next() {
    this.currentIndex++;
    if (this.currentIndex < this.questions.length) {
      this.renderQuestion();
    } else {
      showResultScreen(this.score, this.questions.length);
    }
  },

  exportProgress() {
    const payload = {
      type: 'toeic_part5_progress',
      updatedAt: new Date().toISOString(),
      masteredP5: this.masteredP5,
      weakP5: this.weakP5,
      correctStreaksP5: this.correctStreaksP5
    };
    downloadJsonFile(payload, 'part5_progress.json');
    showToast('✅ 文法の正誤記録（part5_progress.json）を保存しました');
  },

  importProgress(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.type !== 'toeic_part5_progress' || !Array.isArray(data.weakP5)) {
          alert('Part 5用の正誤記録ファイル（part5_progress.json）を選択してください。');
          return;
        }
        this.masteredP5 = Array.isArray(data.masteredP5) ? Array.from(new Set(data.masteredP5)) : [];
        this.weakP5 = Array.from(new Set(data.weakP5));
        // 旧形式のバックアップは連続正解0回として読み込む。
        const imported = data.correctStreaksP5 && typeof data.correctStreaksP5 === 'object' && !Array.isArray(data.correctStreaksP5) ? data.correctStreaksP5 : {};
        this.correctStreaksP5 = {};
        for (const id of this.weakP5) {
          this.correctStreaksP5[id] = Math.max(0, Math.min(2, Math.floor(Number(imported[id]) || 0)));
        }
        localStorage.setItem('toeic_mastered_p5', JSON.stringify(this.masteredP5));
        localStorage.setItem('toeic_weak_p5', JSON.stringify(this.weakP5));
        localStorage.setItem('toeic_part5_correct_streaks', JSON.stringify(this.correctStreaksP5));
        this.updateStats();
        showToast(`✅ 文法記録を読み込みました（習得: ${this.masteredP5.length}問 / 苦手: ${this.weakP5.length}問）`);
      } catch (err) {
        alert('ファイルの読み込みに失敗しました。正しいJSONファイルか確認してください。');
      } finally {
        event.target.value = '';
      }
    };
    reader.readAsText(file);
  }
};
