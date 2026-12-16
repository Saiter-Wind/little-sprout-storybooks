/**
 * 小芽兒有聲故事書 — 語音朗讀與柔和音效引擎
 * 使用 window.speechSynthesis (zh-TW 優先) 與 Web Audio API 合成柔和音效
 */
(function (global) {
  'use strict';

  var audioCtx = null;
  var voicePool = { male: null, female: null, all: [] };
  var speakSessionId = 0;
  var phraseTimers = [];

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

  function scoreVoice(v) {
    var name = (v.name || '').toLowerCase();
    var lang = (v.lang || '').toLowerCase().replace('_', '-');
    var score = 0;
    if (lang === 'zh-tw') score += 100;
    else if (lang.indexOf('tw') !== -1 || name.indexOf('taiwan') !== -1 || name.indexOf('台灣') !== -1) score += 80;
    else if (lang.indexOf('zh') === 0) score += 30;
    else return -1;

    // 優先自然神經網路語音（Edge Natural / Chrome Google / Apple 高品質）
    if (/natural|neural|online/.test(name)) score += 60;
    if (/hsiaochen|hsiaoyu|yunjhe|meijia|google/.test(name)) score += 40;
    if (v.localService === false) score += 15;
    return score;
  }

  function isMaleVoice(v) {
    var name = (v.name || '').toLowerCase();
    return /yunjhe|zhiwei|danny|eddy|reed|rocko|grandpa|male|男|yunxi|yunjian|yunyang|kangkang/.test(name);
  }

  function refreshVoices() {
    if (!global.speechSynthesis) return;
    var voices = global.speechSynthesis.getVoices() || [];
    if (!voices.length) return;

    var zhVoices = voices
      .map(function (v) { return { voice: v, score: scoreVoice(v) }; })
      .filter(function (item) { return item.score >= 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .map(function (item) { return item.voice; });

    voicePool.all = zhVoices;
    voicePool.male = zhVoices.find(isMaleVoice) || null;
    voicePool.female = zhVoices.find(function (v) { return !isMaleVoice(v); }) || zhVoices[0] || null;
  }

  if (global.speechSynthesis) {
    refreshVoices();
    if (typeof global.speechSynthesis.onvoiceschanged !== 'undefined') {
      global.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function resolvePersonaProfile(persona, author) {
    var mode = persona || 'auto';
    if (mode === 'auto') {
      var a = String(author || '');
      if (/爸爸|叔叔|哥哥|爺爺|伯伯|博士|公公/.test(a)) {
        mode = 'dad';
      } else if (/妹妹|小草|糖果|泡泡/.test(a)) {
        mode = 'kid';
      } else {
        mode = 'mom';
      }
    }

    if (mode === 'dad') {
      return {
        voice: voicePool.male || voicePool.female,
        basePitch: voicePool.male ? 0.96 : 0.78,
        rateFactor: 0.96
      };
    }
    if (mode === 'kid') {
      return {
        voice: voicePool.female || voicePool.male,
        basePitch: 1.24,
        rateFactor: 1.05
      };
    }
    // mom (default)
    return {
      voice: voicePool.female || voicePool.male,
      basePitch: 1.06,
      rateFactor: 1.0
    };
  }

  function splitIntoPhrases(text) {
    var raw = String(text || '').trim();
    if (!raw) return [];
    // 依中文標點切分成自然短句，保留標點以便判斷語氣
    var matches = raw.match(/[^，、。！？；…～]+[，、。！？；…～]*/g);
    return matches ? matches.map(function (s) { return s.trim(); }).filter(Boolean) : [raw];
  }

  function clearPhraseTimers() {
    while (phraseTimers.length) {
      global.clearTimeout(phraseTimers.pop());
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
     * 生動朗讀文字（支援多聲線、標點自然斷句與情緒起伏）
     * @param {string} text - 要朗讀的純文字
     * @param {number} [rate=0.82] - 基準語速
     * @param {object} [opts] - { persona: 'auto'|'dad'|'mom'|'kid', mood: string, author: string }
     */
    speak: function (text, rate, opts) {
      if (!global.speechSynthesis || !text) return;
      this.stop();

      if (!voicePool.all.length) {
        refreshVoices();
      }

      var phrases = splitIntoPhrases(text);
      if (!phrases.length) return;

      var session = ++speakSessionId;
      var options = opts || {};
      var profile = resolvePersonaProfile(options.persona, options.author);
      var baseRate = typeof rate === 'number' ? rate : 0.82;
      var mood = options.mood || 'happy';

      // 依頁面情緒微調語速與音調
      var moodRate = 1.0;
      var moodPitch = 0;
      if (mood === 'sleepy' || mood === 'calm') {
        moodRate = 0.9;
        moodPitch = -0.05;
      } else if (mood === 'surprised' || mood === 'curious') {
        moodRate = 1.04;
        moodPitch = 0.06;
      } else if (mood === 'proud' || mood === 'happy') {
        moodRate = 1.02;
        moodPitch = 0.03;
      }

      var speakPhraseAt = function (index) {
        if (session !== speakSessionId || index >= phrases.length) return;
        var phrase = phrases[index];
        var utter = new global.SpeechSynthesisUtterance(phrase);
        utter.lang = 'zh-TW';

        var pitch = profile.basePitch + moodPitch;
        var finalRate = baseRate * profile.rateFactor * moodRate;

        // 依標點與擬聲詞動態賦予生動語氣起伏
        if (/[！!]/.test(phrase) || /哇|耶|咚咚|滴答|咕嚕|噗通|叮咚|哈哈|嘻嘻|蹦蹦/.test(phrase)) {
          pitch += 0.08;
          finalRate += 0.04;
        } else if (/[？?]/.test(phrase)) {
          pitch += 0.1;
        }

        utter.pitch = Math.max(0.65, Math.min(1.5, pitch));
        utter.rate = Math.max(0.65, Math.min(1.25, finalRate));
        utter.volume = 1.0;

        if (profile.voice) {
          utter.voice = profile.voice;
        }

        utter.onend = function () {
          if (session !== speakSessionId) return;
          var pauseMs = /[。！？…]/.test(phrase) ? 240 : 140;
          var t = global.setTimeout(function () {
            speakPhraseAt(index + 1);
          }, pauseMs);
          phraseTimers.push(t);
        };

        global.speechSynthesis.speak(utter);
      };

      speakPhraseAt(0);
    },

    /**
     * 停止目前朗讀
     */
    stop: function () {
      speakSessionId++;
      clearPhraseTimers();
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

      var raw = String(type || 'gentle').toLowerCase();
      var normalized = raw;
      if (['chime', 'bubble', 'sparkle', 'gentle', 'nature', 'vehicle', 'animal', 'celebrate', 'pageTurn'].indexOf(raw) === -1) {
        if (/bubble|pop|water|splash|sip|rain|wave|滴|答|嘩|噗|咕|啵|水|刷|洗/.test(raw)) normalized = 'bubble';
        else if (/vehicle|train|bus|car|honk|beep|horn|choo|嘟|叭|車/.test(raw)) normalized = 'vehicle';
        else if (/animal|bird|meow|woof|bark|quack|ribbit|hoot|moo|owl|chirp|buzz|boing|flap|stomp|呱|咪|跳|蹦|哇|啊嗚/.test(raw)) normalized = 'animal';
        else if (/nature|wind|rustle|cricket|cicada|沙|呼|飄|風/.test(raw)) normalized = 'nature';
        else if (/celebrate|tada|cheer|fanfare|clap|drum|happy|giggle|laugh|嘻|咚|拍|啦|棒/.test(raw)) normalized = 'celebrate';
        else if (/sparkle|jingle|ding|bell|tick|亮|叮|星/.test(raw)) normalized = 'sparkle';
        else if (/chime|knock|tap|喀|敲/.test(raw)) normalized = 'chime';
        else normalized = 'gentle';
      }

      switch (normalized) {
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
