/* Фоновая музыка не принадлежит странице. Речь и учебные записи звучат поверх неё. */
(() => {
  "use strict";
  const tracks = 10, period = 5 * 60 * 1000;
  let context, muteTimer, shuffleTimer, saveTimer, pending, current, previous, fadeTimer, mixTimer;
  let lastMix = 1, queue = [], voice, frame, waiting;
  const foreground = new Set();
  let covered = false, musicHidden = document.hidden;
  const pack = (k, n) => clamp(Math.round(n), 0, k === "track" ? tracks : 100);

  function applyVolume() {
    const v = (audio.music / 100) * lastMix;
    for (const clip of [previous, current]) if (clip) clip.player.volume = clamp(v * clip.weight, 0, 1);
  }
  function resumeMusic() {
    if (musicHidden || !audio.music) return;
    for (const clip of [previous, current]) {
      if (clip?.player.paused) clip.player.play().catch(() => {});
    }
    if (pending?.player.paused) begin(pending);
  }
  function checkVisibility() {
    const hidden = document.hidden || covered;
    if (musicHidden === hidden) return;
    musicHidden = hidden;
    if (hidden) {
      for (const clip of [previous, current, pending]) clip?.player.pause();
    } else resumeMusic();
  }
  function duck() {
    const goal = foreground.size ? 0 : voice ? .19 : 1;
    clearInterval(mixTimer);
    if (goal === lastMix) return;
    const from = lastMix, start = performance.now(), length = goal > from ? 720 : 135;
    mixTimer = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / length);
      lastMix = from + (goal - from) * t;
      applyVolume();
      if (t >= 1) clearInterval(mixTimer);
    }, 22);
  }
  function next() {
    if (!queue.length) {
      queue = shuffle(Array.from({ length: tracks }, (_, i) => i + 1));
      if (queue.at(-1) === current?.id) queue.unshift(queue.pop());
    }
    return queue.pop();
  }
  function dispose(clip) {
    if (!clip) return;
    clip.player.pause();
    clip.player.removeAttribute("src");
    clip.player.load();
  }
  function stopMusic() {
    clearInterval(fadeTimer);
    clearTimeout(shuffleTimer);
    dispose(previous); dispose(current); dispose(pending);
    previous = current = pending = null;
  }
  function schedule() {
    clearTimeout(shuffleTimer);
    if (!audio.track) shuffleTimer = setTimeout(() => {
      if (audio.music) change(next(), 4800);
      // Нулевой уровень при перетаскивании ползунка может совпасть с концом пяти минут.
      // При длительном отключении stopMusic отменит и этот таймер.
      else schedule();
    }, period);
  }
  function change(id, duration) {
    clearTimeout(shuffleTimer);
    dispose(pending);
    const player = new Audio(SP.mediaPath("media/music/" + String(id).padStart(2, "0") + ".ogg"));
    player.volume = 0;
    player.loop = true;
    const incoming = pending = { id, player, weight: 0, duration };
    begin(incoming);
  }
  function begin(clip) {
    if (musicHidden) return;
    const { player, duration } = clip;
    player.play().then(() => {
      if (clip !== pending) return;
      clearInterval(fadeTimer);
      // Быстрое переключение не должно обрывать ещё звучащую часть старой композиции.
      if (previous && previous.weight > current.weight) [current, previous] = [previous, current];
      dispose(previous);
      previous = current;
      current = clip;
      pending = null;
      schedule();
      const start = performance.now(), weight = previous?.weight || 0;
      fadeTimer = setInterval(() => {
        const angle = Math.min(1, (performance.now() - start) / duration) * Math.PI / 2;
        current.weight = Math.sin(angle);
        if (previous) previous.weight = Math.cos(angle) * weight;
        applyVolume();
        if (angle >= Math.PI / 2) {
          clearInterval(fadeTimer);
          dispose(previous);
          previous = null;
        }
      }, 24);
    }).catch(err => {
      if (pending !== clip || err.name === "NotAllowedError" || err.name === "AbortError") return;
      pending = null;
      console.warn("Music", clip.id, err);
      schedule();
    });
  }

  // Два параметра рта на каждый кадр фонограммы. Часы проигрывателя учитывают паузы и задержку старта.
  function animate() {
    if (!voice) return;
    const { player, actor, cues } = voice;
    const index = Math.floor(player.currentTime * 40);
    if (voice.index !== index) {
      voice.index = index;
      const shape = index < cues.length ? cues.charCodeAt(index) - 48 : 0;
      const openness = shape & 15;
      actor.classList.toggle("speaking", openness > 0);
      if (openness) {
        actor.style.setProperty("--jaw", (.18 + .82 * openness / 15).toFixed(2));
        actor.style.setProperty("--lips", (.60 + .13 * (shape >> 4)).toFixed(2));
      }
    }
    frame = requestAnimationFrame(animate);
  }
  function startLine(item) {
    item.player.play().then(() => {
      if (item !== voice) return;
      waiting = false;
      item.actor.classList.add("talk");
    }).catch(err => {
      if (item !== voice) return;
      if (err.name === "NotAllowedError") { waiting = true; return; }
      console.warn("Voice", item.player.src, err);
      audio.stopVoice();
    });
  }
  function unlock() {
    resumeMusic();
    if (waiting && voice) startLine(voice);
    if (context?.state === "suspended") context.resume().catch(() => {});
  }
  function save() {
    clearTimeout(saveTimer);
    saveTimer = null;
    SP.store.save();
  }
  const audio = SP.audio = {
    music: 28, effects: 65, voice: 90, track: 0,
    init() {
      const saved = SP.store.data.settings.audio;
      document.addEventListener("visibilitychange", checkVisibility);
      if (SP.host.ok) window.chrome.webview.addEventListener("message", e => {
        if (e.data?.type !== "covered") return;
        covered = e.data.value;
        checkVisibility();
      });
      checkVisibility();
      for (const k of ["music", "effects", "voice", "track"]) if (Number.isFinite(saved?.[k])) this[k] = pack(k, saved[k]);
      for (const ev of ["pointerdown", "keydown", "click"]) document.addEventListener(ev, unlock, true);
      window.addEventListener("pagehide", () => { if (saveTimer) save(); });
      document.addEventListener("change", e => { if (saveTimer && e.target.matches("input[data-audio]")) save(); });
      for (const ev of ["playing","pause","ended","error"]) document.addEventListener(ev, e => {
        if (e.target instanceof HTMLMediaElement) this.foreground(e.target, ev === "playing");
      }, true);
      if (this.music) change(this.track || next(), 1250);
    },
    set(key, n) {
      if (!["music", "effects", "voice", "track"].includes(key) || !Number.isFinite(n)) return;
      this[key] = pack(key, n);
      if (key === "track") {
        queue = [];
        if (this.music) change(this.track || next(), 420);
        else stopMusic();
      } else if (key === "music") {
        clearTimeout(muteTimer);
        applyVolume();
        if (!this.music) {
          muteTimer = setTimeout(stopMusic, 1200);
        } else if ((!current && !pending) || (this.track && this.track !== (pending || current).id)) {
          change(this.track || next(), 280);
        } else resumeMusic();
      } else if (key === "voice") {
        if (!this.voice) this.stopVoice();
        else if (voice) voice.player.volume = this.voice / 100;
      } else if (key === "effects" && context) {
        this.fxBus.gain.setTargetAtTime(this.effects / 100, context.currentTime, .008);
      }
      SP.store.data.settings.audio = { music: this.music, effects: this.effects, voice: this.voice, track: this.track };
      clearTimeout(saveTimer);
      saveTimer = setTimeout(save, 180);
    },
    context() {
      if (!window.AudioContext) return null;
      if (!context) {
        context = new AudioContext();
        this.fxBus = context.createGain();
        this.fxBus.gain.value = this.effects / 100;
        this.fxBus.connect(context.destination);
      }
      return context;
    },
    foreground(media, active) {
      const wasPlaying = foreground.size > 0;
      if (active) foreground.add(media);
      else foreground.delete(media);
      if (wasPlaying !== (foreground.size > 0)) duck();
    },
    leave() {
      this.stopVoice();
      if (foreground.size) { foreground.clear(); duck(); }
    },
    say(id, actor) {
      this.stopVoice();
      if (!this.voice) return;
      const key = SP.i18n.language + "/" + id;
      const player = new Audio(SP.mediaPath("media/voice/" + key + ".ogg"));
      player.volume = this.voice / 100;
      const item = voice = { player, actor, cues: SP.mouthCues?.[key] || "" };
      player.onended = player.onerror = () => { if (item === voice) this.stopVoice(); };
      player.onwaiting = () => {
        if (item !== voice) return;
        cancelAnimationFrame(frame);
        actor.classList.remove("speaking");
      };
      player.onplaying = () => {
        if (item !== voice) return;
        cancelAnimationFrame(frame);
        item.index = -1;
        animate();
      };
      duck();
      startLine(item);
    },
    stopVoice() {
      if (!voice) return;
      const item = voice;
      voice = null;
      waiting = false;
      cancelAnimationFrame(frame);
      item.player.onended = item.player.onerror = item.player.onwaiting = item.player.onplaying = null;
      dispose(item);
      item.actor.classList.remove("talk", "speaking");
      duck();
    }
  };
})();

