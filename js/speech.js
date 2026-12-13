/* ==========================================================================
   Chinese Pronunciation Engine (Web Speech API — Mandarin zh-CN)
   - Supports word, sentence, quiz-option, and sequential dialogue reading
   - Adjustable speed (0.65x / 0.85x / 1.0x)
   - Smart Mandarin voice auto-selection + manual voice picker
   ========================================================================== */

(function (global) {
  "use strict";

  const STORAGE_RATE_KEY = "hsk1_tts_rate";
  const STORAGE_VOICE_KEY = "hsk1_tts_voice";

  const memStore = {};
  const safeStore = {
    get(key, fallback) {
      try {
        const val = global.localStorage && global.localStorage.getItem(key);
        return val !== null && val !== undefined ? val : (key in memStore ? memStore[key] : fallback);
      } catch (_) {
        return key in memStore ? memStore[key] : fallback;
      }
    },
    set(key, val) {
      memStore[key] = String(val);
      try {
        if (global.localStorage) global.localStorage.setItem(key, String(val));
      } catch (_) {}
    }
  };

  const SpeechEngine = {
    supported: typeof window !== "undefined" && "speechSynthesis" in window,
    voices: [],
    selectedVoiceURI: safeStore.get(STORAGE_VOICE_KEY, ""),
    rate: parseFloat(safeStore.get(STORAGE_RATE_KEY, "0.85")) || 0.85,
    activeBtn: null,
    dialogueStopFlag: false,
    onVoicesReadyCallbacks: [],

    init() {
      if (!this.supported) return;
      const load = () => {
        let all = [];
        try {
          all = window.speechSynthesis.getVoices() || [];
        } catch (_) {
          all = [];
        }
        const zh = all.filter(
          (v) =>
            /^zh/i.test(v.lang) ||
            /chinese|mandarin|putonghua|xiaoxiao|yunxi|tingting|meijia/i.test(v.name)
        );
        // Prefer zh-CN Mainland Mandarin first
        zh.sort((a, b) => {
          const score = (v) => {
            let s = 0;
            if (/^zh[-_]CN/i.test(v.lang)) s += 10;
            if (/xiaoxiao|yunxi|google|tingting|natural|online/i.test(v.name)) s += 5;
            if (/zh[-_]TW|zh[-_]HK/i.test(v.lang)) s -= 2;
            return s;
          };
          return score(b) - score(a);
        });
        this.voices = zh;
        if (!this.selectedVoiceURI && zh.length > 0) {
          this.selectedVoiceURI = zh[0].voiceURI;
        }
        this.onVoicesReadyCallbacks.forEach((cb) => cb(zh));
      };

      load();
      try {
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
          window.speechSynthesis.onvoiceschanged = load;
        }
      } catch (_) {}
    },

    onVoicesReady(cb) {
      this.onVoicesReadyCallbacks.push(cb);
      if (this.voices.length > 0) cb(this.voices);
    },

    setRate(r) {
      this.rate = r;
      safeStore.set(STORAGE_RATE_KEY, String(r));
    },

    setVoice(uri) {
      this.selectedVoiceURI = uri;
      safeStore.set(STORAGE_VOICE_KEY, uri);
    },

    cleanChineseText(text) {
      if (!text) return "";
      // Strip speaker icon, blanks, and parenthetical Vietnamese/English notes if needed
      return String(text)
        .replace(/🔊/g, "")
        .replace(/（\s*）/g, "，")
        .replace(/＿+/g, "，")
        .replace(/_{2,}/g, "，")
        .trim();
    },

    stop() {
      this.dialogueStopFlag = true;
      if (this.supported) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
      if (this.activeBtn) {
        this.activeBtn.classList.remove("speaking");
        this.activeBtn = null;
      }
      if (typeof document !== "undefined") {
        document.querySelectorAll(".dialogue-line.active-speaking").forEach((el) => {
          el.classList.remove("active-speaking");
        });
      }
    },

    speak(text, btnEl, customRate) {
      const cleaned = this.cleanChineseText(text);
      if (!cleaned) return;

      // Toggle off if clicking the same active button
      if (btnEl && this.activeBtn === btnEl) {
        this.stop();
        return;
      }

      this.stop();
      this.dialogueStopFlag = false;

      if (!this.supported || typeof SpeechSynthesisUtterance === "undefined") {
        return;
      }

      try {
        const utter = new SpeechSynthesisUtterance(cleaned);
        utter.lang = "zh-CN";
        utter.rate = customRate || this.rate || 0.85;
        utter.pitch = 1.0;

        const voice = this.voices.find((v) => v.voiceURI === this.selectedVoiceURI) || this.voices[0];
        if (voice) {
          utter.voice = voice;
          utter.lang = voice.lang;
        }

        if (btnEl) {
          btnEl.classList.add("speaking");
          this.activeBtn = btnEl;
        }

        const clearState = () => {
          if (btnEl) btnEl.classList.remove("speaking");
          if (this.activeBtn === btnEl) this.activeBtn = null;
        };

        utter.onend = clearState;
        utter.onerror = clearState;

        window.speechSynthesis.speak(utter);
      } catch (_) {
        this.stop();
      }
    },

    playDialogue(lines, containerEl, triggerBtn) {
      if (!this.supported || !lines || lines.length === 0) return;

      if (triggerBtn && this.activeBtn === triggerBtn) {
        this.stop();
        return;
      }

      this.stop();
      this.dialogueStopFlag = false;

      if (triggerBtn) {
        triggerBtn.classList.add("speaking");
        this.activeBtn = triggerBtn;
      }

      const lineEls = containerEl ? containerEl.querySelectorAll(".dialogue-line") : [];
      let idx = 0;

      const speakNext = () => {
        if (this.dialogueStopFlag || idx >= lines.length) {
          this.stop();
          return;
        }
        lineEls.forEach((el, i) => {
          el.classList.toggle("active-speaking", i === idx);
        });
        const text = this.cleanChineseText(lines[idx].zh || lines[idx]);
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = "zh-CN";
        utter.rate = this.rate || 0.85;
        const voice = this.voices.find((v) => v.voiceURI === this.selectedVoiceURI) || this.voices[0];
        if (voice) {
          utter.voice = voice;
          utter.lang = voice.lang;
        }
        utter.onend = () => {
          idx += 1;
          if (!this.dialogueStopFlag) {
            setTimeout(speakNext, 320);
          }
        };
        utter.onerror = () => {
          this.stop();
        };
        window.speechSynthesis.speak(utter);
      };

      speakNext();
    }
  };

  global.SpeechEngine = SpeechEngine;
})(window);
