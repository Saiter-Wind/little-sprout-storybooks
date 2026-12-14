/**
 * 小芽兒有聲故事書 — 語音朗讀與柔和音效引擎
 * 使用 window.speechSynthesis (zh-TW 優先) 與 Web Audio API 合成柔和音效
 */
(function (global) {
  'use strict';

  var audioCtx = null;
  var preferredVoice = null;

  function getAudioContext() {
    if (!audioCtx) {
      var Ctx = global.AudioContext || global.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function pickTaiwanVoice() {
    if (!global.speechSynthesis) return null;
    var voices = global.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    // 優先尋找 zh-TW 台灣國語語音
    var exactTw = voices.find(function (v) {
      return v.lang && v.lang.toLowerCase().replace('_', '-') === 'zh-tw';
    });
    if (exactTw) return exactTw;

    // 次選包含 zh-TW 或 Taiwan 的語音
    var twLike = voices.find(function (v) {
      var lang = (v.lang || '').toLowerCase();
      var name = (v.name || '').toLowerCase();
      return lang.indexOf('tw') !== -1 || name.indexOf('taiwan') !== -1 || name.indexOf('台灣') !== -1;
    });
    if (twLike) return twLike;

    // 退回任何中文語音
    var anyZh = voices.find(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf('zh') === 0;
    });
    return anyZh || null;
  }

  if (global.speechSynthesis) {
    preferredVoice = pickTaiwanVoice();
    if (typeof global.speechSynthesis.onvoiceschanged !== 'undefined') {
      global.speechSynthesis.onvoiceschanged = function () {
        preferredVoice = pickTaiwanVoice();
      };
    }
  }

  /**
   * 播放單顆柔和音符（正弦波或三角波 + 柔和包絡線，絕不刺耳）
   */
  function playTone(ctx, opts) {
    var now = ctx.currentTime + (opts.delay || 0);
    var duration = opts.duration || 0.28;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();

    osc.type = opts.type || 'sine';
    osc.frequency.setValueAtTime(opts.freq || 440, now);
    if (opts.endFreq) {
      osc.frequency.exponentialRampToValueAtTime(opts.endFreq, now + duration);
    }

    var peak = opts.volume || 0.12;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  var StoryAudio = {
    /**
     * 朗讀文字
     * @param {string} text - 要朗讀的純文字
     * @param {number} [rate=0.78] - 語速（預設 0.78 溫柔慢速）
     */
    speak: function (text, rate) {
      if (!global.speechSynthesis || !text) return;
      this.stop();

      var cleanText = String(text).trim();
      if (!cleanText) return;

      var utter = new global.SpeechSynthesisUtterance(cleanText);
      utter.lang = 'zh-TW';
      utter.rate = typeof rate === 'number' ? rate : 0.78;
      utter.pitch = 1.08;
      utter.volume = 1.0;

      if (!preferredVoice) {
        preferredVoice = pickTaiwanVoice();
      }
      if (preferredVoice) {
        utter.voice = preferredVoice;
      }

      global.speechSynthesis.speak(utter);
    },

    /**
     * 停止目前朗讀
     */
    stop: function () {
      if (global.speechSynthesis) {
        global.speechSynthesis.cancel();
      }
    },

    /**
     * 播放柔和 Web Audio 音效
     * 支援：chime, bubble, sparkle, gentle, nature, vehicle, animal, celebrate, pageTurn
     */
    playEffect: function (type) {
      var ctx = getAudioContext();
      if (!ctx) return;

      switch (type) {
        case 'chime':
          playTone(ctx, { freq: 523.25, duration: 0.35, volume: 0.11, type: 'sine', delay: 0 });
          playTone(ctx, { freq: 659.25, duration: 0.4, volume: 0.1, type: 'sine', delay: 0.12 });
          break;

        case 'bubble':
          playTone(ctx, { freq: 340, endFreq: 620, duration: 0.16, volume: 0.1, type: 'sine', delay: 0 });
          playTone(ctx, { freq: 440, endFreq: 760, duration: 0.18, volume: 0.09, type: 'sine', delay: 0.14 });
          break;

        case 'sparkle':
          playTone(ctx, { freq: 587.33, duration: 0.22, volume: 0.09, type: 'triangle', delay: 0 });
          playTone(ctx, { freq: 783.99, duration: 0.24, volume: 0.09, type: 'sine', delay: 0.09 });
          playTone(ctx, { freq: 1046.5, duration: 0.34, volume: 0.08, type: 'sine', delay: 0.18 });
          break;

        case 'nature':
          playTone(ctx, { freq: 660, endFreq: 780, duration: 0.16, volume: 0.08, type: 'sine', delay: 0 });
          playTone(ctx, { freq: 780, endFreq: 680, duration: 0.2, volume: 0.08, type: 'sine', delay: 0.17 });
          break;

        case 'vehicle':
          playTone(ctx, { freq: 293.66, duration: 0.22, volume: 0.1, type: 'triangle', delay: 0 });
          playTone(ctx, { freq: 349.23, duration: 0.26, volume: 0.1, type: 'triangle', delay: 0.18 });
          break;

        case 'animal':
          playTone(ctx, { freq: 420, endFreq: 540, duration: 0.15, volume: 0.1, type: 'triangle', delay: 0 });
          playTone(ctx, { freq: 520, endFreq: 450, duration: 0.2, volume: 0.09, type: 'sine', delay: 0.14 });
          break;

        case 'celebrate':
          playTone(ctx, { freq: 523.25, duration: 0.22, volume: 0.11, type: 'sine', delay: 0 });
          playTone(ctx, { freq: 659.25, duration: 0.22, volume: 0.11, type: 'sine', delay: 0.13 });
          playTone(ctx, { freq: 783.99, duration: 0.25, volume: 0.11, type: 'sine', delay: 0.26 });
          playTone(ctx, { freq: 1046.5, duration: 0.45, volume: 0.12, type: 'triangle', delay: 0.39 });
          break;

        case 'pageTurn':
          playTone(ctx, { freq: 380, endFreq: 460, duration: 0.12, volume: 0.07, type: 'sine', delay: 0 });
          break;

        case 'gentle':
        default:
          playTone(ctx, { freq: 440, duration: 0.3, volume: 0.09, type: 'sine', delay: 0 });
          playTone(ctx, { freq: 554.37, duration: 0.34, volume: 0.08, type: 'sine', delay: 0.12 });
          break;
      }
    }
  };

  global.StoryAudio = StoryAudio;
})(window);
