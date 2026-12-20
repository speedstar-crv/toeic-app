// Part 5 文法演習専用ロジック（part5.js）
const Part5App = {
  weakP5: JSON.parse(localStorage.getItem('toeic_weak_p5') || '[]'),
  masteredP5: JSON.parse(localStorage.getItem('toeic_mastered_p5') || '[]'),
  questions: [],
  currentIndex: 0,
  score: 0,

  updateStats() {
    document.getElementById('total-p5').textContent = part5Database.length;
    document.getElementById('mastered-p5-count').textContent = this.masteredP5.length;
    document.getElementById('weak-p5-count').textContent = this.weakP5.length;

    const unmasteredP5Count = part5Database.filter(q => !this.masteredP5.includes(q.id)).length;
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
    let pool = [];
    let badgeText = 'Part 5・文法演習';

    if (mode === 'weak') {
      pool = part5Database.filter(q => this.weakP5.includes(q.id));
      badgeText = 'Part 5・苦手復習';
    } else if (mode === 'unmastered') {
      pool = part5Database.filter(q => !this.masteredP5.includes(q.id));
      badgeText = 'Part 5・未習得優先';
    } else {
      pool = [...part5Database];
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
  },

  handleAnswer(selectedBtn, isCorrect, q) {
    const buttons = document.querySelectorAll('.choice-btn');
    buttons.forEach(btn => {
      btn.disabled = true;
      if (btn.dataset.val === q.answer) btn.classList.add('correct');
    });

    if (isCorrect) {
      this.score++;
      this.weakP5 = this.weakP5.filter(id => id !== q.id);
      if (!this.masteredP5.includes(q.id)) this.masteredP5.push(q.id);
    } else {
      selectedBtn.classList.add('wrong');
      if (!this.weakP5.includes(q.id)) this.weakP5.push(q.id);
    }
    localStorage.setItem('toeic_weak_p5', JSON.stringify(this.weakP5));
    localStorage.setItem('toeic_mastered_p5', JSON.stringify(this.masteredP5));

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
    updateSpeedUI();

    speakText(cleanSentence);
  },

  // 出題文（空欄あり）を空欄箇所で0.5秒の間を空けて読み上げる
  speakPrompt() {
    stopSpeech();
    if (!('speechSynthesis' in window)) return;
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
      if (!secondPart) return;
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
      weakP5: this.weakP5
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
        localStorage.setItem('toeic_mastered_p5', JSON.stringify(this.masteredP5));
        localStorage.setItem('toeic_weak_p5', JSON.stringify(this.weakP5));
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
