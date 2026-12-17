/**
 * 小芽兒有聲故事書 — 主程式與閱讀器互動控制
 * 管理書架篩選、localStorage 閱讀進度、大字注音渲染、語音朗讀、音效與觸控/鍵盤翻頁
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'little_sprout_storybooks_progress_v1';

  var CATEGORY_COLORS = {
    '生活好習慣': '#F4E6D8',
    '情緒與禮貌': '#F3E5EC',
    '認知與交通': '#E2ECF2',
    '自然與動物': '#E2EDE2'
  };

  var state = {
    books: [],
    currentCategory: '全部',
    currentBook: null,
    currentPageIndex: 0,
    autoPlay: true,
    speechRate: 0.82, // 0.82 溫柔慢速 / 0.96 正常
    voicePersona: 'auto', // auto | dad | mom | kid
    sfxEnabled: true,
    progress: {} // { [bookId]: { lastPage: number, finished: boolean } }
  };

  // DOM 參考
  var els = {};

  function loadProgress() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      state.progress = raw ? JSON.parse(raw) : {};
    } catch (e) {
      state.progress = {};
    }
  }

  function saveProgress() {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (e) {
      // 忽略私密瀏覽模式下的寫入限制
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function extractCharZhuyin(item) {
    if (Array.isArray(item)) {
      return { ch: item[0] || '', zhuyin: item[1] || '' };
    }
    if (item && typeof item === 'object') {
      return {
        ch: item.c || item.char || item.ch || item.text || '',
        zhuyin: item.z || item.zhuyin || item.ruby || item.bopomofo || ''
      };
    }
    return { ch: String(item || ''), zhuyin: '' };
  }

  /**
   * 將 [["字","注音"], ...] 或 [{c:"字",z:"注音"}, ...] 渲染為標準 HTML <ruby> 字串
   */
  function renderRubyPairs(pairs) {
    if (!Array.isArray(pairs)) {
      return escapeHtml(pairs || '');
    }
    return pairs
      .map(function (item) {
        var pair = extractCharZhuyin(item);
        var ch = escapeHtml(pair.ch);
        var zhuyin = pair.zhuyin ? escapeHtml(pair.zhuyin) : '';
        if (!zhuyin) {
          return '<span class="punct">' + ch + '</span>';
        }
        return '<ruby>' + ch + '<rt>' + zhuyin + '</rt></ruby>';
      })
      .join('');
  }

  /**
   * 從 page.speech 或 page.text 取得純文字朗讀內容
   */
  function getPagePlainText(page) {
    if (!page) return '';
    if (page.speech) return String(page.speech);
    if (Array.isArray(page.text)) {
      return page.text
        .map(function (item) {
          return extractCharZhuyin(item).ch;
        })
        .join('');
    }
    return String(page.text || '');
  }

  /**
   * 渲染書架首頁
   */
  function renderShelf() {
    var books = state.books;
    var finishedCount = books.filter(function (b) {
      return state.progress[b.id] && state.progress[b.id].finished;
    }).length;

    els.readingSummary.textContent =
      '🌟 已完成 ' + finishedCount + ' / ' + books.length + ' 本故事書';

    var filtered =
      state.currentCategory === '全部'
        ? books
        : books.filter(function (b) {
            return b.category === state.currentCategory;
          });

    els.bookGrid.innerHTML = filtered
      .map(function (book) {
        var prog = state.progress[book.id] || { lastPage: 0, finished: false };
        var total = (book.pages && book.pages.length) || 0;
        var coverBg = book.coverColor || CATEGORY_COLORS[book.category] || '#EFE7D9';
        var titlePairs = book.titleZhuyin || book.titleRuby;
        var titleHtml = titlePairs ? renderRubyPairs(titlePairs) : escapeHtml(book.title || '');
        var heroSvg = global.StoryIllustrations
          ? global.StoryIllustrations.renderCoverHero(book.hero, book)
          : '';

        var statusText = prog.finished
          ? '⭐ 已讀完囉！'
          : prog.lastPage > 0
          ? '讀到第 ' + (prog.lastPage + 1) + ' / ' + total + ' 頁'
          : '共 ' + total + ' 頁';

        var authorMeta = [book.author, book.style].filter(Boolean).join(' · ');
        var artStyle =
          global.StoryIllustrations && typeof global.StoryIllustrations.getArtStyle === 'function'
            ? global.StoryIllustrations.getArtStyle(book.number)
            : null;
        var artStyleName =
          artStyle && typeof artStyle === 'object'
            ? artStyle.name || artStyle.label || ''
            : typeof artStyle === 'string'
            ? artStyle
            : '';

        return (
          '<button type="button" class="book-card" data-book-id="' + escapeHtml(book.id) + '">' +
          '  <div class="book-cover" style="background:' + escapeHtml(coverBg) + ';">' +
          heroSvg +
          (prog.finished ? '<span class="book-star-badge">⭐ 已讀完</span>' : '') +
          '  </div>' +
          '  <span class="book-category-tag">' + escapeHtml(book.category || '') + '</span>' +
          (artStyleName ? '  <span class="book-art-tag">🎨 ' + escapeHtml(artStyleName) + '</span>' : '') +
          '  <h2 class="book-title">' + titleHtml + '</h2>' +
          (authorMeta ? '  <div class="book-category-tag">' + escapeHtml(authorMeta) + '</div>' : '') +
          '  <div class="book-progress-text">' + statusText + '</div>' +
          '</button>'
        );
      })
      .join('');
  }

  /**
   * 開啟指定故事書
   */
  function openBook(bookId) {
    var book = state.books.find(function (b) {
      return b.id === bookId;
    });
    if (!book || !book.pages || !book.pages.length) return;

    state.currentBook = book;
    var prog = state.progress[book.id];
    // 若先前讀到一半（非最後一頁），從上次進度繼續；若已讀完則從第一頁開始
    if (prog && !prog.finished && prog.lastPage > 0 && prog.lastPage < book.pages.length) {
      state.currentPageIndex = prog.lastPage;
    } else {
      state.currentPageIndex = 0;
    }

    els.shelfView.hidden = true;
    els.readerView.hidden = false;
    els.finishOverlay.hidden = true;
    els.readerBookTitle.textContent = book.title || '';
    if (typeof global.scrollTo === 'function') {
      global.scrollTo(0, 0);
    }

    renderCurrentPage(true);
  }

  /**
   * 返回書架
   */
  function backToShelf() {
    if (global.StoryAudio) global.StoryAudio.stop();
    els.finishOverlay.hidden = true;
    els.readerView.hidden = true;
    els.shelfView.hidden = false;
    state.currentBook = null;
    renderShelf();
  }

  /**
   * 渲染目前故事頁
   */
  function renderCurrentPage(shouldSpeak) {
    var book = state.currentBook;
    if (!book) return;

    var total = book.pages.length;
    var idx = state.currentPageIndex;
    var page = book.pages[idx];

    // 更新進度條與頁碼
    var pct = Math.round(((idx + 1) / total) * 100);
    els.progressFill.style.width = pct + '%';
    els.pageIndicator.textContent = idx + 1 + ' / ' + total;

    // 紀錄閱讀進度
    var prevProg = state.progress[book.id] || { lastPage: 0, finished: false };
    var isLast = idx === total - 1;
    state.progress[book.id] = {
      lastPage: idx,
      finished: prevProg.finished || isLast
    };
    saveProgress();

    // 渲染水彩互動插畫
    var sceneData = {
      hero: page.hero || book.hero || 'bear',
      scene: page.scene || 'meadow',
      prop: page.prop || 'none',
      mood: page.mood || 'happy',
      bg: page.bg || '',
      pageIndex: idx,
      totalPages: total,
      text: getPagePlainText(page),
      category: book.category || '',
      style: book.style || '',
      bookNumber: book.number || 1
    };
    if (global.StoryIllustrations) {
      els.illustrationStage.innerHTML = global.StoryIllustrations.renderScene(sceneData);
      els.illustrationStage.classList.remove('page-enter');
      void els.illustrationStage.offsetWidth;
      els.illustrationStage.classList.add('page-enter');
    }

    // 渲染大字注音文字
    els.storyText.innerHTML = renderRubyPairs(page.text);

    // 更新上下頁按鈕狀態
    els.btnPrev.disabled = idx === 0;
    els.btnNext.disabled = false;
    els.btnNext.setAttribute('aria-label', isLast ? '完成故事' : '下一頁');

    // 自動朗讀本頁
    if (shouldSpeak && state.autoPlay) {
      speakCurrentPage();
    }
  }

  function speakCurrentPage() {
    if (!state.currentBook || !global.StoryAudio) return;
    var page = state.currentBook.pages[state.currentPageIndex];
    var text = getPagePlainText(page);
    global.StoryAudio.speak(text, state.speechRate, {
      persona: state.voicePersona,
      mood: page.mood || 'happy',
      author: state.currentBook.author || ''
    });
  }

  /**
   * 觸發插畫點擊互動：角色彈跳 + 飄出柔和星光/愛心/水彩點點 + 柔和音效
   */
  function triggerStageInteraction(clientX, clientY) {
    if (!state.currentBook) return;
    var page = state.currentBook.pages[state.currentPageIndex];

    var heroGroup = els.illustrationStage.querySelector('.svg-hero-group');
    if (heroGroup) {
      heroGroup.classList.remove('is-bouncing');
      // 強制重繪以重新觸發動畫
      void heroGroup.offsetWidth;
      heroGroup.classList.add('is-bouncing');
    }

    if (state.sfxEnabled && global.StoryAudio) {
      global.StoryAudio.playEffect(page.effect || 'sparkle');
    }

    // 產生柔和飄浮星星、愛心與水彩點點
    var rect = els.stageCard.getBoundingClientRect();
    var baseX = typeof clientX === 'number' ? clientX - rect.left : rect.width * 0.5;
    var baseY = typeof clientY === 'number' ? clientY - rect.top : rect.height * 0.5;
    var symbols = ['✨', '💛', '⭐', '🌸', '🫧'];

    for (var i = 0; i < 4; i++) {
      var dot = document.createElement('span');
      dot.className = 'floating-particle';
      dot.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      dot.style.left = baseX + (Math.random() * 80 - 40) + 'px';
      dot.style.top = baseY + (Math.random() * 30 - 15) + 'px';
      els.sparkleLayer.appendChild(dot);
      (function (el) {
        setTimeout(function () {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 1250);
      })(dot);
    }
  }

  function goPrevPage() {
    if (!state.currentBook || state.currentPageIndex <= 0) return;
    state.currentPageIndex -= 1;
    if (state.sfxEnabled && global.StoryAudio) {
      global.StoryAudio.playEffect('pageTurn');
    }
    renderCurrentPage(true);
  }

  function goNextPage() {
    if (!state.currentBook) return;
    var total = state.currentBook.pages.length;
    if (state.currentPageIndex < total - 1) {
      state.currentPageIndex += 1;
      if (state.sfxEnabled && global.StoryAudio) {
        global.StoryAudio.playEffect('pageTurn');
      }
      renderCurrentPage(true);
    } else {
      // 最後一頁：顯示溫馨鼓勵彈層
      showFinishOverlay();
    }
  }

  function showFinishOverlay() {
    if (global.StoryAudio) {
      global.StoryAudio.stop();
      if (state.sfxEnabled) {
        global.StoryAudio.playEffect('celebrate');
      }
      if (state.autoPlay) {
        setTimeout(function () {
          global.StoryAudio.speak('寶貝好棒！你把這本故事書讀完囉！', state.speechRate);
        }, 420);
      }
    }
    els.finishDesc.textContent = '你已經把《' + (state.currentBook.title || '') + '》讀完囉！';
    els.finishOverlay.hidden = false;
  }

  function bindEvents() {
    // 分類篩選
    els.categoryBar.addEventListener('click', function (e) {
      var btn = e.target.closest('.cat-btn');
      if (!btn) return;
      state.currentCategory = btn.getAttribute('data-category') || '全部';
      var allBtns = els.categoryBar.querySelectorAll('.cat-btn');
      allBtns.forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      renderShelf();
    });

    // 點擊書架卡片開啟故事
    els.bookGrid.addEventListener('click', function (e) {
      var card = e.target.closest('.book-card');
      if (!card) return;
      var bookId = card.getAttribute('data-book-id');
      if (bookId) openBook(bookId);
    });

    // 返回書架
    els.btnBack.addEventListener('click', backToShelf);

    // 自動朗讀開關
    els.btnAutoplay.addEventListener('click', function () {
      state.autoPlay = !state.autoPlay;
      els.btnAutoplay.classList.toggle('active', state.autoPlay);
      els.btnAutoplay.setAttribute('aria-pressed', String(state.autoPlay));
      if (!state.autoPlay && global.StoryAudio) {
        global.StoryAudio.stop();
      }
    });

    // 語速切換（0.75 溫柔慢速 / 0.9 正常）
    els.btnRate.addEventListener('click', function () {
      if (state.speechRate < 0.85) {
        state.speechRate = 0.9;
        els.rateLabel.textContent = '正常';
      } else {
        state.speechRate = 0.75;
        els.rateLabel.textContent = '慢速';
      }
      if (state.currentBook) {
        speakCurrentPage();
      }
    });

    // 說書人聲線切換（角色自動 / 溫柔爸爸 / 親切媽媽 / 可愛童聲）
    var VOICE_MODES = [
      { id: 'auto', icon: '✨', label: '角色自動' },
      { id: 'dad', icon: '👨', label: '溫柔爸爸' },
      { id: 'mom', icon: '👩', label: '親切媽媽' },
      { id: 'kid', icon: '🧸', label: '可愛童聲' }
    ];
    if (els.btnVoice) {
      els.btnVoice.addEventListener('click', function () {
        var idx = VOICE_MODES.findIndex(function (m) { return m.id === state.voicePersona; });
        var next = VOICE_MODES[(idx + 1) % VOICE_MODES.length];
        state.voicePersona = next.id;
        if (els.voiceIcon) els.voiceIcon.textContent = next.icon;
        if (els.voiceLabel) els.voiceLabel.textContent = next.label;
        if (state.currentBook) {
          speakCurrentPage();
        }
      });
    }

    // 音效開關
    els.btnSfx.addEventListener('click', function () {
      state.sfxEnabled = !state.sfxEnabled;
      els.btnSfx.classList.toggle('active', state.sfxEnabled);
      els.btnSfx.setAttribute('aria-pressed', String(state.sfxEnabled));
    });

    // 插畫點擊互動
    els.stageCard.addEventListener('click', function (e) {
      triggerStageInteraction(e.clientX, e.clientY);
    });
    els.stageCard.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerStageInteraction();
      }
    });

    // 點擊文字區或再聽一次按鈕
    els.storyText.addEventListener('click', speakCurrentPage);
    els.btnReplay.addEventListener('click', speakCurrentPage);

    // 左右翻頁按鈕
    els.btnPrev.addEventListener('click', goPrevPage);
    els.btnNext.addEventListener('click', goNextPage);

    // 讀完彈層按鈕
    els.btnReread.addEventListener('click', function () {
      els.finishOverlay.hidden = true;
      state.currentPageIndex = 0;
      renderCurrentPage(true);
    });
    els.btnFinishShelf.addEventListener('click', backToShelf);

    // 鍵盤左右鍵翻頁
    document.addEventListener('keydown', function (e) {
      if (els.readerView.hidden || !els.finishOverlay.hidden) return;
      if (e.key === 'ArrowLeft') {
        goPrevPage();
      } else if (e.key === 'ArrowRight') {
        goNextPage();
      }
    });

    // 觸控左右滑動翻頁
    var touchStartX = 0;
    var touchStartY = 0;
    els.readerView.addEventListener(
      'touchstart',
      function (e) {
        if (!e.touches || !e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    els.readerView.addEventListener(
      'touchend',
      function (e) {
        if (!e.changedTouches || !e.changedTouches.length) return;
        if (!els.finishOverlay.hidden) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) {
            goNextPage();
          } else {
            goPrevPage();
          }
        }
      },
      { passive: true }
    );
  }

  function init() {
    els.shelfView = document.getElementById('shelf-view');
    els.readerView = document.getElementById('reader-view');
    els.readingSummary = document.getElementById('reading-summary');
    els.categoryBar = document.getElementById('category-bar');
    els.bookGrid = document.getElementById('book-grid');

    els.btnBack = document.getElementById('btn-back');
    els.readerBookTitle = document.getElementById('reader-book-title');
    els.progressFill = document.getElementById('progress-fill');
    els.pageIndicator = document.getElementById('page-indicator');
    els.btnAutoplay = document.getElementById('btn-autoplay');
    els.btnRate = document.getElementById('btn-rate');
    els.rateLabel = document.getElementById('rate-label');
    els.btnVoice = document.getElementById('btn-voice');
    els.voiceIcon = document.getElementById('voice-icon');
    els.voiceLabel = document.getElementById('voice-label');
    els.btnSfx = document.getElementById('btn-sfx');

    els.stageCard = document.getElementById('stage-card');
    els.illustrationStage = document.getElementById('illustration-stage');
    els.sparkleLayer = document.getElementById('sparkle-layer');
    els.storyText = document.getElementById('story-text');
    els.btnReplay = document.getElementById('btn-replay');
    els.btnPrev = document.getElementById('btn-prev');
    els.btnNext = document.getElementById('btn-next');

    els.finishOverlay = document.getElementById('finish-overlay');
    els.finishDesc = document.getElementById('finish-desc');
    els.btnReread = document.getElementById('btn-reread');
    els.btnFinishShelf = document.getElementById('btn-finish-shelf');

    state.books = Array.isArray(global.STORY_BOOKS) ? global.STORY_BOOKS : [];
    loadProgress();
    bindEvents();
    renderShelf();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
