(function () {
  "use strict";

  // Encrypted client-side payload (AES-256-GCM). Decryption key lives only inside the private QR code (#k=...).
  const ENCRYPTED_LETTER = {
    iv: "laMuWeaUJMylJ40p",
    ct: "hkP4zuG8_-V474K5bhb669fMqJQ1nSDNTDwu0vmJAMhUnvDUn5Zeaq7sSDmFeSN8NnyilxF19fbORe6tyTpeO2947ZJP170dA-RluScXNNLujco_l8hK7t80cv_QP3thWwULfNlQxcD5WEVgGQeXEcdohVHTCxhWiiCNfym-u2dsOqF_LnrpsopkU22leZsgLfI_7hk9Tam5j9mhS5eZl3NUALkQxOMSwSTduGMxTUtYgzsXbRRtG1T389mOMs9245pbSVxJlXsl__f1cSwphXTKyevlwE7Z4JUKRj-L0m1X9zfENOl-OUa1gcDKm8pyMv42rxIc-6tWlC8EDlrTPTJC97Mn_fzbtNDiYsQRH5aDzaJf-Ko6fgNLvEj_66BejqOscvppClpRetzCS3Rr4F2fF5BjtLsCL0K4BTFpgIBBcqFBdZl9kcYX_EZgJ8X-fyONUEujCiwAMksB7NnZPQ8HWTR3OCEBzEH2hGTtluTjOIe7ybmPrhcxzmFyt65zeRT1euFUKfhAvoPBJcH4RYT2jMh4_qwEEHjSZnpGKXXPnnmanEHyg3a6ZZKnGCK8rypII69Xjnd8MiJS0KKCNmDKNKOaYEhlzjlv7Kd3fwbpOBl0WhOH7SgpLga2QA_WWtS4SVqmbwxS79i2VD1Ks_9Bf8eMEmXQcDBunwLWnXG6yfJc2WbeJJ9VXr0VIlGGHoam2zj72QazilWD6xWv6eIjwMRJCy4kou5jsLio4RVWA3QePMoN6rvpcDRAe5Mu1nDPJ3J66zqKBrh5hy-LnfqHJdhpv-VlyTPDFUWUjjfriETSkKdj9KfG0W08W0LiQ0JGPq7XESf0PeJnH8cvD493YtfcvXiyJ9ON90ipNX93JI879jld8S4U2jJBCKQLT4uYR0IMCzb_T6boKa8c1MBBrHe_xTJKVCCC88K_Oznj1D1nD7wcprCY4ckzed9lmiOgmlL5M6I1Dz6lfEOzsJNGilaw8rcNLR-FTM_GKuU8VR6WdaCsbrKnkWEovzGSB2EuwqEdIcLk5jFeBkX_z7nf19LsIYjGEDneP2ynVadFXkuXPtjnxYUH2Ss-dMHvnz7zFrZTleR80ofKAf5keARSA-Snm2dBvRkFGyu5Ka7eRNpXKRCFz3OEYWuifcDnSTDZ_YuzSgNeaUDE7zlHYCJpcGuaTbZ35Clz_iQSczSq5CTOJ58mF6kl8k7Fa8L-QQaPNcOmGoB8IwnxIJ_7-LTezZYr6LHPaI_tA6uM0-57Z7SkF8KSY_lKJgyLwCwifg3b4yLRqN3p93Q3Xv9diSW5oq3cYU62D-sEk1mu0cW1El3i2g66t6bNChgZG45QS1yKIul-HOQo0SD62dxTu-pQyNfoEQSdHAX1rgXQZShbqF6i3f8KA4CovW8hN44KuNM8G9GlTcxdfirN5epajtDhfb7PRny62Na9sDqsDOP007JwCqBfxrsjdaZIFpAoHzoPrWfTrHWKGX-5ehIvboNbpFKIP7138uPSoy0FJWsdR2XB2UR3pXSVtXRKrZPnsM8ZwElCCISXzvH_nxWl9186fY1T05X9P0RC8OZAL2NKrxyWqIpML_VIQvFKCmoPFm6OIPaa_Qt9Y-m91NfmunE6NBu8o3J9DA0vgvERDaUT4JHHQhY3-_18i2fAB0s7TVtbv7xR5X0cPebmHppvFkQWqMahli0prDwfjPY4mPnuveMaBTvx8n82NP3g9QiWZC1yt28P7NTh_jAMi4MIGo5UpIIoRSF6gVQ2h07RLIHBH2cX1BuwojlHZDUx_71ocnZcTLgcXiISJa0pjFuLdWiQ5ZiSkztN7Ph9CwzX2M4RtnA21OutiKiCRjuOLD0MZMgJfpwjXDE8neDgoZE6s05S0nSuLUXV4wAd8NJz_WLbyzBNOss0RCtQr9HUqABMcBWREcLe3VZaaukQeqIRlApafPunICcwaQgb_QjgVqNWwVvmFH7SMXjYvaGVPI-U857M1aLV3inYuNvBWQE6VKjUighg_4ZjIaEG3JJ7gXJIH3hen9JY4DA5JJwl4_nLFTXcXOKzF-pN2cQE2bEyroZKoGVwOZ_42AeWbaSVNqNyxBPB8ge1Q0kP8g5xkpmRJtpQwk2VkuWCQcWUGt2J85Mg-vXlDbLWJ2Hl_s2HeqRiQLw7ie0v_JWk4SE4kiUumLM8q8Eqp70p5gKrkqFUa190kzIUhNVKZjlk8AuhLJGBBP8pCUouVZ03J3TIxSRRKc2KEUpZC60Rk8CsdZ6Z9W1NbpOmZQRtrb7TA-0Xu6GeU2q_rnEMkmtdiEPKCn8jjS4e1iVndwHd2cR00qTUzaC30UUNdREo24x9ENkdQVgVxqWQOTRwrcgcU-_2Gfw7YM1mEAOuaERSvcGpOSM86BhkX5n4ZRkjIDIxd0H_POCkHBvsx5bIQ4n8vSPTK3eQlpPzoCKuNAZJ-jKE5g1BN424WUoMUFieejIHvLNlttNTmFMVw-HCbfdjFxDIiPM4Ys6xTlfK9u8wTFzM-sC00IGefcr-XE8_57cM4-tiwcUeL2FBSmAPgI3STf8LRRxLO5uZBtqwfl5mtRtfMJAQPQxgjZeahFcuHpFLUS9W-LGgGASrIz8yMJTAkG-oBaP9EoYEL1N_ZjlWnG2lbnGFknsceOJ5GxiWjL3YzxS0Fi4ysdU2nk-RGQt2737wMl0YUFKmxEeCkyNmIoleWn1iWxJg2olDGitFccq19ahMhpCu8kwsVnpn0pmNFvMxJDdMuJVkxag4qEugmgFmMH2VejPRbUkMyMwRecGpyc_q1H0pp32Z0tk7TBtksbALQtEGvdOFlWhAkJpirfEgt0_IbFLH7mur-WBaT4aOfGO-6C-LvBDRKBqf-9-OhJHOqACDSr2beiC7vWiecR6l53yiaLKSNnbaWc1k1XF6xUXXr5PWCzd9J2AkcS-U60-Ka82gtVPYc42gHgKcSNL7gQpN7FNz-JJzvBlP2GqRAp0x3JDVfOBydqNFn8wV49xJCdHkIl544yJVe40UIJ_VtTX4FfojDqUsPGLNqIgjc6XsKkH2KYGsMpAyRtqvrVAAJxPBcfR3W2pdzeo1TsW0qsKhbC-igWdQacDTE1VDMedjdShZ9d6_NrxJfmSf2Pv9am9RmBBO7d75HUhw_rk-hhUdVSKmMEcv8ur2GVfDoghNH0nXGUaKiNDIbvqRkW9lNXjV5Zgx4iFDSml4LTCad1eB_62yfK6T4NMjvRpUGAkUaSzapNDzaBhI5QKKz_w-_qXHUguXyeVXMn1k",
  };

  function base64UrlToBytes(str) {
    let b64 = String(str || "").replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const bin = window.atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  function extractKeyFromUrl() {
    const hash = window.location.hash ? window.location.hash.slice(1) : "";
    if (hash) {
      const hashParams = new URLSearchParams(hash);
      const hk = hashParams.get("k");
      if (hk) return hk.trim();
    }
    const queryParams = new URLSearchParams(window.location.search);
    const qk = queryParams.get("k");
    return qk ? qk.trim() : "";
  }

  async function decryptPayload(keyB64Url) {
    if (!keyB64Url || !window.crypto || !window.crypto.subtle) return null;
    try {
      const keyBytes = base64UrlToBytes(keyB64Url);
      if (keyBytes.length !== 32) return null;
      const cryptoKey = await window.crypto.subtle.importKey(
        "raw",
        keyBytes,
        { name: "AES-GCM" },
        false,
        ["decrypt"]
      );
      const ivBytes = base64UrlToBytes(ENCRYPTED_LETTER.iv);
      const ctBytes = base64UrlToBytes(ENCRYPTED_LETTER.ct);
      const decrypted = await window.crypto.subtle.decrypt(
        { name: "AES-GCM", iv: ivBytes },
        cryptoKey,
        ctBytes
      );
      const jsonStr = new TextDecoder().decode(decrypted);
      return JSON.parse(jsonStr);
    } catch (_err) {
      return null;
    }
  }

  function appendWithDreamHighlight(parent, chunk, dreamWord) {
    if (!chunk || !dreamWord || !chunk.includes(dreamWord)) {
      if (chunk) parent.appendChild(document.createTextNode(chunk));
      return;
    }
    const segs = chunk.split(dreamWord);
    segs.forEach((seg, i) => {
      if (seg) parent.appendChild(document.createTextNode(seg));
      if (i < segs.length - 1) {
        const em = document.createElement("em");
        em.className = "dream-highlight";
        em.textContent = dreamWord;
        parent.appendChild(em);
      }
    });
  }

  function setHighlightedText(el, text, highlight, dreamWord) {
    if (!el) return;
    el.textContent = "";
    if (!highlight) {
      appendWithDreamHighlight(el, text, dreamWord);
      return;
    }
    const parts = text.split(highlight);
    parts.forEach((part, idx) => {
      if (part) {
        appendWithDreamHighlight(el, part, dreamWord);
      }
      if (idx < parts.length - 1) {
        const strong = document.createElement("strong");
        strong.className = "name-highlight";
        strong.textContent = highlight;
        el.appendChild(strong);
      }
    });
  }

  // ============ DREAMY SKY, SAKURA PETALS, BOKEH & SPARKLE CANVAS ============
  class RomanticCanvas {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.stars = [];
      this.bokeh = [];
      this.petals = [];
      this.hearts = [];
      this.sparkles = [];
      this.burst = [];
      this.shootingStar = null;
      this.nextShootAt = performance.now() + 2600 + Math.random() * 2600;
      this.lastTrailAt = 0;
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.rafId = null;

      this.resize();
      window.addEventListener("resize", () => this.resize(), { passive: true });
      window.addEventListener("pointerdown", (e) => this.spawnPointerSparkles(e.clientX, e.clientY, 8), { passive: true });
      window.addEventListener("pointermove", (e) => {
        const now = performance.now();
        if (now - this.lastTrailAt > 48) {
          this.lastTrailAt = now;
          this.spawnPointerSparkles(e.clientX, e.clientY, 2);
        }
      }, { passive: true });

      this.seedScene();
      this.loop(performance.now());
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      if (this.stars.length) {
        this.seedStars();
      }
    }

    seedScene() {
      this.seedStars();
      this.seedBokeh();
      this.seedPetalsAndHearts();
    }

    seedStars() {
      const count = Math.min(48, Math.max(30, Math.floor(this.width / 28)));
      this.stars = [];
      for (let i = 0; i < count; i++) {
        this.stars.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height * 0.72,
          r: 0.7 + Math.random() * 1.9,
          phase: Math.random() * Math.PI * 2,
          speed: 0.014 + Math.random() * 0.028,
          fourPoint: Math.random() < 0.24,
          color: Math.random() < 0.55 ? "#fff6e5" : "#ffdce8",
        });
      }
    }

    seedBokeh() {
      const colors = [
        "rgba(255, 198, 152, ",
        "rgba(255, 148, 186, ",
        "rgba(255, 224, 210, ",
        "rgba(218, 132, 206, ",
      ];
      this.bokeh = [];
      for (let i = 0; i < 12; i++) {
        this.bokeh.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 22 + Math.random() * 44,
          speedY: 0.12 + Math.random() * 0.22,
          driftX: (Math.random() - 0.5) * 0.18,
          alpha: 0.05 + Math.random() * 0.08,
          phase: Math.random() * Math.PI * 2,
          colorPrefix: colors[i % colors.length],
        });
      }
    }

    seedPetalsAndHearts() {
      this.petals = [];
      const petalCount = Math.min(20, Math.max(12, Math.floor(this.width / 64)));
      for (let i = 0; i < petalCount; i++) {
        this.petals.push(this.createPetal(true));
      }

      this.hearts = [];
      const heartCount = Math.min(12, Math.max(8, Math.floor(this.width / 110)));
      for (let i = 0; i < heartCount; i++) {
        this.hearts.push(this.createFloatingHeart(true));
      }
    }

    createPetal(randomY) {
      const palette = ["#ffd1df", "#ffb3c9", "#ffe3ec", "#f9a8c9", "#ffdcd1"];
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : -26,
        size: 7 + Math.random() * 8,
        speedY: 0.45 + Math.random() * 0.68,
        speedX: -0.25 + Math.random() * 0.65,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.35 + Math.random() * 0.65,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        tumblePhase: Math.random() * Math.PI * 2,
        tumbleSpeed: 0.02 + Math.random() * 0.028,
        alpha: 0.38 + Math.random() * 0.42,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    }

    createFloatingHeart(randomY) {
      const palette = ["#ffb3c6", "#ff85a2", "#ffd6a5", "#f9a8d4"];
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : this.height + 28,
        size: 6 + Math.random() * 9,
        speedY: 0.25 + Math.random() * 0.42,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.28 + Math.random() * 0.5,
        rot: (Math.random() - 0.5) * 0.45,
        rotSpeed: (Math.random() - 0.5) * 0.01,
        alpha: 0.2 + Math.random() * 0.34,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    }

    spawnShootingStar() {
      const startX = this.width * (0.18 + Math.random() * 0.62);
      const startY = this.height * (0.04 + Math.random() * 0.22);
      const angle = Math.PI * (0.16 + Math.random() * 0.12);
      const speed = 10 + Math.random() * 4.5;
      this.shootingStar = {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.018 + Math.random() * 0.008,
        length: 95 + Math.random() * 55,
      };
    }

    spawnPointerSparkles(x, y, count) {
      const palette = ["#fff2cf", "#ffd6e2", "#ffb3c6", "#ffd166"];
      for (let i = 0; i < count; i++) {
        if (this.sparkles.length >= 64) {
          this.sparkles.shift();
        }
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.5 + Math.random() * 1.9;
        this.sparkles.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.55,
          size: 3 + Math.random() * 5,
          life: 1,
          decay: 0.02 + Math.random() * 0.018,
          kind: Math.random() < 0.36 ? "heart" : "star",
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
    }

    spawnCelebration(count) {
      const palette = [
        "#ff5d84",
        "#ff9bb3",
        "#ffd166",
        "#ffe5ec",
        "#f472b6",
        "#ffb703",
        "#fff0f3",
      ];
      const cx = this.width / 2;
      const cy = this.height * 0.42;

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3.2 + Math.random() * 8.5;
        this.burst.push({
          x: cx + (Math.random() - 0.5) * 90,
          y: cy + (Math.random() - 0.5) * 40,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (3.5 + Math.random() * 3.5),
          size: 6 + Math.random() * 9,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.16,
          gravity: 0.12 + Math.random() * 0.07,
          drag: 0.985,
          life: 1,
          decay: 0.0055 + Math.random() * 0.0055,
          kind: Math.random() < 0.48 ? "heart" : "confetti",
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
    }

    drawFourPointStar(x, y, r, color, alpha) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -r * 2.2);
      ctx.quadraticCurveTo(r * 0.25, -r * 0.25, r * 2.2, 0);
      ctx.quadraticCurveTo(r * 0.25, r * 0.25, 0, r * 2.2);
      ctx.quadraticCurveTo(-r * 0.25, r * 0.25, -r * 2.2, 0);
      ctx.quadraticCurveTo(-r * 0.25, -r * 0.25, 0, -r * 2.2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    drawPetal(p) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(Math.max(0.28, Math.abs(Math.cos(p.tumblePhase))), 1);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.85);
      ctx.bezierCurveTo(s * 0.85, -s * 0.45, s * 0.72, s * 0.72, 0, s * 0.9);
      ctx.bezierCurveTo(-s * 0.72, s * 0.72, -s * 0.85, -s * 0.45, 0, -s * 0.85);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    drawHeart(x, y, size, rot, color, alpha) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.fillStyle = color;
      const s = size / 2;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.72);
      ctx.bezierCurveTo(s * 1.2, -s * 0.1, s * 1.15, -s * 1.05, 0, -s * 0.35);
      ctx.bezierCurveTo(-s * 1.15, -s * 1.05, -s * 1.2, -s * 0.1, 0, s * 0.72);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    loop(now) {
      if (!document.hidden) {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.width, this.height);

        // 1. Warm golden-rose bokeh orbs
        for (let i = 0; i < this.bokeh.length; i++) {
          const b = this.bokeh[i];
          b.phase += 0.008;
          b.y -= b.speedY;
          b.x += b.driftX + Math.sin(b.phase) * 0.16;
          if (b.y < -b.r * 1.4) {
            b.y = this.height + b.r * 1.2;
            b.x = Math.random() * this.width;
          }
          if (b.x < -b.r) b.x = this.width + b.r;
          if (b.x > this.width + b.r) b.x = -b.r;

          const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
          grad.addColorStop(0, `${b.colorPrefix}${b.alpha})`);
          grad.addColorStop(0.65, `${b.colorPrefix}${(b.alpha * 0.35).toFixed(3)})`);
          grad.addColorStop(1, `${b.colorPrefix}0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2. Twinkling starfield
        for (let i = 0; i < this.stars.length; i++) {
          const st = this.stars[i];
          st.phase += st.speed;
          const twinkle = 0.32 + 0.68 * (0.5 + 0.5 * Math.sin(st.phase));
          if (st.fourPoint) {
            this.drawFourPointStar(st.x, st.y, st.r * 1.5, st.color, twinkle * 0.85);
          } else {
            ctx.save();
            ctx.globalAlpha = twinkle * 0.78;
            ctx.fillStyle = st.color;
            ctx.beginPath();
            ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        // 3. Occasional shooting star (sao băng)
        if (!this.shootingStar && now >= this.nextShootAt) {
          this.spawnShootingStar();
          this.nextShootAt = now + 5200 + Math.random() * 4200;
        }
        if (this.shootingStar) {
          const ss = this.shootingStar;
          ss.x += ss.vx;
          ss.y += ss.vy;
          ss.life -= ss.decay;
          if (ss.life <= 0) {
            this.shootingStar = null;
          } else {
            const norm = Math.hypot(ss.vx, ss.vy) || 1;
            const tailX = ss.x - (ss.vx / norm) * ss.length;
            const tailY = ss.y - (ss.vy / norm) * ss.length;
            const grad = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
            grad.addColorStop(0, `rgba(255, 245, 224, ${ss.life})`);
            grad.addColorStop(0.35, `rgba(255, 186, 208, ${ss.life * 0.6})`);
            grad.addColorStop(1, "rgba(255, 186, 208, 0)");
            ctx.save();
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2.4;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(ss.x, ss.y);
            ctx.lineTo(tailX, tailY);
            ctx.stroke();
            this.drawFourPointStar(ss.x, ss.y, 2.2, "#fff8e8", ss.life);
            ctx.restore();
          }
        }

        // 4. Gently rising hearts
        for (let i = 0; i < this.hearts.length; i++) {
          const h = this.hearts[i];
          h.swayPhase += 0.011;
          h.y -= h.speedY;
          h.x += Math.sin(h.swayPhase) * h.swayAmp;
          h.rot += h.rotSpeed;
          if (h.y < -30) {
            this.hearts[i] = this.createFloatingHeart(false);
            continue;
          }
          this.drawHeart(h.x, h.y, h.size, h.rot, h.color, h.alpha);
        }

        // 5. Swaying sakura petals
        for (let i = 0; i < this.petals.length; i++) {
          const p = this.petals[i];
          p.swayPhase += 0.014;
          p.tumblePhase += p.tumbleSpeed;
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.swayPhase) * p.swayAmp;
          p.rot += p.rotSpeed;
          if (p.y > this.height + 30 || p.x < -36 || p.x > this.width + 36) {
            this.petals[i] = this.createPetal(false);
            continue;
          }
          this.drawPetal(p);
        }

        // 6. Interactive pointer stardust sparkles
        for (let i = this.sparkles.length - 1; i >= 0; i--) {
          const sp = this.sparkles[i];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.life -= sp.decay;
          if (sp.life <= 0) {
            this.sparkles.splice(i, 1);
            continue;
          }
          if (sp.kind === "heart") {
            this.drawHeart(sp.x, sp.y, sp.size * 1.4, 0, sp.color, sp.life);
          } else {
            this.drawFourPointStar(sp.x, sp.y, sp.size * 0.55, sp.color, sp.life);
          }
        }

        // 7. Celebration confetti & hearts burst
        for (let i = this.burst.length - 1; i >= 0; i--) {
          const b = this.burst[i];
          b.vx *= b.drag;
          b.vy = b.vy * b.drag + b.gravity;
          b.x += b.vx;
          b.y += b.vy;
          b.rot += b.rotSpeed;
          b.life -= b.decay;

          if (b.life <= 0 || b.y > this.height + 60) {
            this.burst.splice(i, 1);
            continue;
          }

          if (b.kind === "heart") {
            this.drawHeart(b.x, b.y, b.size * 1.15, b.rot, b.color, b.life);
          } else {
            ctx.save();
            ctx.translate(b.x, b.y);
            ctx.rotate(b.rot);
            ctx.globalAlpha = Math.max(0, b.life);
            ctx.fillStyle = b.color;
            ctx.fillRect(-b.size * 0.5, -b.size * 0.25, b.size, b.size * 0.5);
            ctx.restore();
          }
        }
      }

      this.rafId = window.requestAnimationFrame((t) => this.loop(t));
    }
  }

  // ============ FALLBACK ROMANTIC BALLAD (WEB AUDIO API) ============
  class FallbackBallad {
    constructor(onStateChange) {
      this.onStateChange = onStateChange || (() => {});
      this.ctx = null;
      this.master = null;
      this.reverbSend = null;
      this.timer = null;
      this.playing = false;
      this.barIdx = 0;
      this.stepInBar = 0;
      this.stepMs = 450; // ~66 BPM tender slow ballad (eighth-note grid)

      // 16-bar Romantic Ballad in F Major: [padChord], [arpeggio], [melody per 8th-note step (null = rest)]
      const N = {
        F2: 87.31, G2: 98.0, A2: 110.0, Bb2: 116.54, C3: 130.81, D3: 146.83, E3: 164.81,
        F3: 174.61, G3: 196.0, A3: 220.0, Bb3: 233.08, C4: 261.63, D4: 293.66, E4: 329.63,
        F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16, C5: 523.25, D5: 587.33, E5: 659.25,
        F5: 698.46, G5: 783.99, A5: 880.0, C6: 1046.5, F6: 1396.91,
      };
      this.N = N;

      this.bars = [
        // A section: warm & tender
        { pad: [N.F2, N.C3, N.A3, N.E4], arp: [N.F3, N.C4, N.E4, N.A4, N.C4, N.E4, N.A4, N.C5], mel: [N.A4, null, N.C5, null, N.E5, null, null, N.D5] },
        { pad: [N.E3, N.G3, N.C4, N.G4], arp: [N.E3, N.C4, N.G4, N.C5, N.G4, N.E4, N.C4, N.G3], mel: [N.C5, null, null, N.G4, N.A4, null, N.G4, null] },
        { pad: [N.D3, N.A3, N.C4, N.F4], arp: [N.D3, N.A3, N.C4, N.F4, N.A4, N.F4, N.C4, N.A3], mel: [N.F4, null, N.A4, null, N.C5, null, null, N.Bb4] },
        { pad: [N.A2, N.E3, N.G3, N.C4], arp: [N.A2, N.E3, N.G3, N.C4, N.E4, N.C4, N.G3, N.E3], mel: [N.A4, null, null, null, N.G4, null, N.F4, null] },
        { pad: [N.Bb2, N.F3, N.A3, N.D4], arp: [N.Bb2, N.F3, N.A3, N.D4, N.F4, N.D4, N.A3, N.F3], mel: [N.D5, null, N.C5, null, N.Bb4, null, N.A4, null] },
        { pad: [N.A2, N.F3, N.C4, N.F4], arp: [N.A2, N.F3, N.C4, N.F4, N.A4, N.F4, N.C4, N.F3], mel: [N.C5, null, null, null, N.A4, null, N.G4, null] },
        { pad: [N.G2, N.D3, N.F3, N.Bb3], arp: [N.G2, N.D3, N.F3, N.Bb3, N.D4, N.Bb3, N.F3, N.D3], mel: [N.Bb4, null, N.A4, null, N.G4, null, N.A4, null] },
        { pad: [N.C3, N.G3, N.Bb3, N.F4], arp: [N.C3, N.G3, N.Bb3, N.D4, N.F4, N.E4, N.C4, N.G3], mel: [N.G4, null, null, N.A4, N.G4, null, null, null] },

        // B section: emotional soaring lift
        { pad: [N.Bb2, N.F3, N.A3, N.D4], arp: [N.Bb2, N.F3, N.A3, N.D4, N.F4, N.A4, N.F4, N.D4], mel: [N.D5, null, N.F5, null, N.E5, null, N.D5, null] },
        { pad: [N.C3, N.G3, N.Bb3, N.E4], arp: [N.C3, N.G3, N.Bb3, N.E4, N.G4, N.E4, N.Bb3, N.G3], mel: [N.C5, null, null, N.D5, N.E5, null, null, N.F5] },
        { pad: [N.A2, N.E3, N.G3, N.C4], arp: [N.A2, N.E3, N.G3, N.C4, N.E4, N.G4, N.E4, N.C4], mel: [N.E5, null, N.G5, null, N.F5, null, N.E5, null] },
        { pad: [N.D3, N.A3, N.C4, N.F4], arp: [N.D3, N.A3, N.C4, N.F4, N.A4, N.F4, N.C4, N.A3], mel: [N.D5, null, null, N.C5, N.A4, null, null, null] },
        { pad: [N.G2, N.D3, N.F3, N.Bb3], arp: [N.G2, N.D3, N.F3, N.Bb3, N.D4, N.F4, N.D4, N.Bb3], mel: [N.Bb4, null, N.D5, null, N.F5, null, N.E5, null] },
        { pad: [N.C3, N.G3, N.Bb3, N.D4], arp: [N.C3, N.G3, N.Bb3, N.D4, N.E4, N.G4, N.E4, N.C4], mel: [N.D5, null, N.C5, null, N.G4, null, N.A4, null] },
        { pad: [N.F2, N.C3, N.A3, N.E4], arp: [N.F3, N.C4, N.E4, N.A4, N.C5, N.A4, N.E4, N.C4], mel: [N.A4, null, null, null, N.C5, null, N.A4, null] },
        { pad: [N.F2, N.C3, N.G3, N.A3], arp: [N.F3, N.A3, N.C4, N.E4, N.G4, N.A4, N.C5, N.E5], mel: [N.F4, null, null, null, null, null, null, null] },
      ];

      this.setUi(false);
    }

    setUi(isPlaying) {
      this.onStateChange(isPlaying);
    }

    initContext() {
      if (this.ctx) return true;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();

        // Warm master bus with gentle compressor
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.22;

        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -18;
        comp.knee.value = 24;
        comp.ratio.value = 3.2;
        comp.attack.value = 0.02;
        comp.release.value = 0.25;

        this.master.connect(comp);
        comp.connect(this.ctx.destination);

        // Dreamy warm echo/reverb feedback send
        this.reverbSend = this.ctx.createGain();
        this.reverbSend.gain.value = 0.85;

        const delay = this.ctx.createDelay(1.0);
        delay.delayTime.value = 0.38;

        const tone = this.ctx.createBiquadFilter();
        tone.type = "lowpass";
        tone.frequency.value = 1600;

        const feedback = this.ctx.createGain();
        feedback.gain.value = 0.36;

        const wet = this.ctx.createGain();
        wet.gain.value = 0.34;

        this.reverbSend.connect(delay);
        delay.connect(tone);
        tone.connect(feedback);
        feedback.connect(delay);
        tone.connect(wet);
        wet.connect(this.master);

        return true;
      } catch (_err) {
        return false;
      }
    }

    playPadChord(freqs, duration) {
      if (!this.ctx || !this.master || !this.playing) return;
      try {
        const now = this.ctx.currentTime;
        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(680, now);

        const chordEnv = this.ctx.createGain();
        chordEnv.gain.setValueAtTime(0.0001, now);
        chordEnv.gain.exponentialRampToValueAtTime(0.11, now + 0.9);
        chordEnv.gain.setValueAtTime(0.095, now + duration * 0.72);
        chordEnv.gain.exponentialRampToValueAtTime(0.0001, now + duration + 1.1);

        filter.connect(chordEnv);
        chordEnv.connect(this.master);
        chordEnv.connect(this.reverbSend);

        freqs.forEach((f, idx) => {
          const detunes = [-4, 4];
          detunes.forEach((dt) => {
            const osc = this.ctx.createOscillator();
            osc.type = idx === 0 ? "sine" : "triangle";
            osc.frequency.setValueAtTime(f, now);
            osc.detune.setValueAtTime(dt, now);
            osc.connect(filter);
            osc.start(now);
            osc.stop(now + duration + 1.25);
          });
        });
      } catch (_err) {
        // Ignore audio scheduling errors safely
      }
    }

    playPianoNote(freq, duration, velocity) {
      if (!this.ctx || !this.master || !this.playing) return;
      try {
        const now = this.ctx.currentTime + (Math.random() - 0.5) * 0.012;
        const vel = velocity || 0.36;

        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(2600, now);
        filter.frequency.exponentialRampToValueAtTime(620, now + Math.max(0.5, duration));

        const env = this.ctx.createGain();
        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(vel, now + 0.018);
        env.gain.exponentialRampToValueAtTime(vel * 0.38, now + 0.36);
        env.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.8);

        const osc1 = this.ctx.createOscillator();
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(freq, now);

        const osc2 = this.ctx.createOscillator();
        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(freq * 2, now);
        const g2 = this.ctx.createGain();
        g2.gain.value = 0.24;

        const osc3 = this.ctx.createOscillator();
        osc3.type = "sine";
        osc3.frequency.setValueAtTime(freq * 3, now);
        const g3 = this.ctx.createGain();
        g3.gain.value = 0.07;

        osc1.connect(filter);
        osc2.connect(g2);
        g2.connect(filter);
        osc3.connect(g3);
        g3.connect(filter);

        filter.connect(env);
        env.connect(this.master);
        env.connect(this.reverbSend);

        osc1.start(now);
        osc2.start(now);
        osc3.start(now);
        const stopAt = now + duration + 0.9;
        osc1.stop(stopAt);
        osc2.stop(stopAt);
        osc3.stop(stopAt);
      } catch (_err) {
        // Ignore audio scheduling errors safely
      }
    }

    playHarpNote(freq, velocity, delaySec) {
      if (!this.ctx || !this.master) return;
      try {
        const now = this.ctx.currentTime + (delaySec || 0);
        const vel = velocity || 0.16;

        const env = this.ctx.createGain();
        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(vel, now + 0.012);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);

        const osc = this.ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        const shimmer = this.ctx.createOscillator();
        shimmer.type = "triangle";
        shimmer.frequency.setValueAtTime(freq * 2, now);
        const sGain = this.ctx.createGain();
        sGain.gain.value = 0.18;

        osc.connect(env);
        shimmer.connect(sGain);
        sGain.connect(env);
        env.connect(this.master);
        env.connect(this.reverbSend);

        osc.start(now);
        shimmer.start(now);
        osc.stop(now + 1.65);
        shimmer.stop(now + 1.2);
      } catch (_err) {
        // Ignore audio scheduling errors safely
      }
    }

    tick() {
      if (!this.playing || !this.ctx) return;
      const bar = this.bars[this.barIdx % this.bars.length];
      const s = this.stepInBar;
      const barDurSec = (this.stepMs * 8) / 1000;

      if (s === 0) {
        this.playPadChord(bar.pad, barDurSec);
        this.playPianoNote(bar.pad[0], barDurSec * 0.9, 0.28);
      }

      const arpFreq = bar.arp[s];
      if (arpFreq) {
        this.playHarpNote(arpFreq, 0.13 + (s % 2 === 0 ? 0.03 : 0), 0);
      }

      const melFreq = bar.mel[s];
      if (melFreq) {
        this.playPianoNote(melFreq, 1.55, 0.34 + (s === 0 || s === 4 ? 0.06 : 0));
      }

      this.stepInBar += 1;
      if (this.stepInBar >= 8) {
        this.stepInBar = 0;
        this.barIdx = (this.barIdx + 1) % this.bars.length;
      }
    }

    start() {
      if (this.playing) return;
      if (!this.initContext()) return;
      try {
        if (this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {});
        }
        this.playing = true;
        this.setUi(true);
        this.tick();
        this.timer = window.setInterval(() => this.tick(), this.stepMs);
      } catch (_err) {
        this.playing = false;
        this.setUi(false);
      }
    }

    stop() {
      this.playing = false;
      if (this.timer) {
        window.clearInterval(this.timer);
        this.timer = null;
      }
      this.setUi(false);
    }

    toggle() {
      if (this.playing) {
        this.stop();
      } else {
        this.start();
      }
    }
  }

  // ============ "PHỐ KHÔNG EM" — THÁI ĐINH (YOUTUBE IFRAME API) ============
  class SongPlayer {
    constructor(toggleBtn, dockEl, dockCloseBtn) {
      this.btn = toggleBtn;
      this.labelEl = toggleBtn.querySelector(".music-label");
      this.dockEl = dockEl;
      this.videoId = "i_hdxA_SSyo";
      this.player = null;
      this.ytReady = false;
      this.ytErrored = false;
      this.wantPlay = false;
      this.pendingPlay = false;
      this.isPlaying = false;
      this.usingFallback = false;
      this.dockTimer = null;
      this.apiTimeout = null;

      this.fallback = new FallbackBallad((playing) => {
        if (this.usingFallback) {
          this.setUi(playing, "Phố Không Em");
        }
      });

      this.setUi(false, "Phố Không Em");
      this.btn.addEventListener("click", () => this.toggle());
      if (dockCloseBtn && this.dockEl) {
        dockCloseBtn.addEventListener("click", () => {
          this.dockEl.classList.remove("is-visible");
        });
      }

      this.initYouTube();
    }

    setUi(playing, label) {
      this.isPlaying = playing;
      this.btn.classList.toggle("is-playing", playing);
      this.btn.classList.toggle("is-muted", !playing);
      if (this.labelEl) {
        this.labelEl.textContent = label || "Phố Không Em";
      }
    }

    clearTimers() {
      if (this.dockTimer) {
        window.clearTimeout(this.dockTimer);
        this.dockTimer = null;
      }
      if (this.apiTimeout) {
        window.clearTimeout(this.apiTimeout);
        this.apiTimeout = null;
      }
    }

    initYouTube() {
      const mount = () => {
        if (this.player || !window.YT || !window.YT.Player) return;
        try {
          this.player = new window.YT.Player("yt-player", {
            width: "220",
            height: "124",
            videoId: this.videoId,
            playerVars: {
              autoplay: 0,
              controls: 1,
              disablekb: 1,
              fs: 0,
              iv_load_policy: 3,
              loop: 1,
              modestbranding: 1,
              playlist: this.videoId,
              playsinline: 1,
              rel: 0,
              origin: window.location.origin,
            },
            events: {
              onReady: () => {
                this.ytReady = true;
                if (this.apiTimeout) {
                  window.clearTimeout(this.apiTimeout);
                  this.apiTimeout = null;
                }
                if (this.pendingPlay && this.wantPlay && !this.usingFallback) {
                  this.pendingPlay = false;
                  this.playYouTube();
                }
              },
              onStateChange: (e) => {
                if (!window.YT || !window.YT.PlayerState) return;
                const st = e.data;
                if (st === window.YT.PlayerState.PLAYING) {
                  this.usingFallback = false;
                  this.fallback.stop();
                  this.setUi(true, "Phố Không Em");
                  if (this.dockTimer) {
                    window.clearTimeout(this.dockTimer);
                    this.dockTimer = null;
                  }
                  if (this.dockEl) this.dockEl.classList.remove("is-visible");
                } else if (st === window.YT.PlayerState.PAUSED) {
                  if (!this.usingFallback) {
                    this.setUi(false, "Phố Không Em");
                  }
                } else if (st === window.YT.PlayerState.ENDED) {
                  if (this.wantPlay && this.player && this.player.playVideo) {
                    this.player.playVideo();
                  }
                }
              },
              onError: () => {
                this.ytErrored = true;
                this.pendingPlay = false;
                if (this.dockEl) this.dockEl.classList.remove("is-visible");
                if (this.wantPlay) {
                  this.startFallback();
                }
              },
            },
          });
        } catch (_err) {
          this.ytErrored = true;
        }
      };

      if (window.YT && window.YT.Player) {
        mount();
      } else {
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (typeof prev === "function") prev();
          mount();
        };
      }
    }

    startFallback() {
      this.usingFallback = true;
      this.fallback.start();
    }

    playYouTube() {
      if (!this.player || !this.ytReady || this.ytErrored) return;
      try {
        if (this.player.unMute) this.player.unMute();
        if (this.player.setVolume) this.player.setVolume(80);
        if (this.player.playVideo) this.player.playVideo();
        this.setUi(true, "Phố Không Em");

        if (this.dockTimer) window.clearTimeout(this.dockTimer);
        this.dockTimer = window.setTimeout(() => {
          if (!this.wantPlay || this.usingFallback || !this.player || !this.player.getPlayerState) {
            return;
          }
          const st = this.player.getPlayerState();
          // If still not PLAYING (1) or BUFFERING (3), show compact 1-tap mini player
          if (st !== 1 && st !== 3 && this.dockEl) {
            this.dockEl.classList.add("is-visible");
            this.setUi(false, "Phố Không Em");
          }
        }, 2600);
      } catch (_err) {
        if (this.dockEl) this.dockEl.classList.add("is-visible");
      }
    }

    start() {
      this.wantPlay = true;
      if (this.ytErrored) {
        this.startFallback();
        return;
      }
      if (this.ytReady && this.player) {
        this.playYouTube();
        return;
      }
      this.pendingPlay = true;
      this.setUi(true, "Phố Không Em");
      if (this.apiTimeout) window.clearTimeout(this.apiTimeout);
      this.apiTimeout = window.setTimeout(() => {
        if (this.wantPlay && !this.ytReady) {
          this.pendingPlay = false;
          this.startFallback();
        }
      }, 4000);
    }

    stop() {
      this.wantPlay = false;
      this.pendingPlay = false;
      this.clearTimers();
      if (this.dockEl) this.dockEl.classList.remove("is-visible");
      if (this.ytReady && this.player && this.player.pauseVideo) {
        try {
          this.player.pauseVideo();
        } catch (_err) {
          // Ignore safely
        }
      }
      this.fallback.stop();
      this.usingFallback = false;
      this.setUi(false, "Phố Không Em");
    }

    toggle() {
      if (this.isPlaying || this.wantPlay) {
        this.stop();
      } else {
        this.start();
      }
    }
  }

  // ============ MAIN APP ============
  async function init() {
    const canvas = new RomanticCanvas(document.getElementById("bgCanvas"));
    const music = new SongPlayer(
      document.getElementById("music-toggle"),
      document.getElementById("yt-dock"),
      document.getElementById("yt-dock-close")
    );

    const lockedStage = document.getElementById("stage-locked");
    const envelopeStage = document.getElementById("stage-envelope");
    const letterStage = document.getElementById("stage-letter");

    const key = extractKeyFromUrl();
    const data = await decryptPayload(key);

    if (!data || !Array.isArray(data.paragraphs)) {
      if (envelopeStage) envelopeStage.hidden = true;
      if (letterStage) letterStage.hidden = true;
      if (lockedStage) {
        lockedStage.hidden = false;
        window.requestAnimationFrame(() => {
          lockedStage.classList.add("is-active");
        });
      }
      return;
    }

    const stages = {
      envelope: envelopeStage,
      letter: letterStage,
    };

    const envelopeBtn = document.getElementById("envelope-btn");
    const envelopeGreeting = document.getElementById("envelope-greeting");
    const letterSalutation = document.getElementById("letter-salutation");
    const letterBody = document.getElementById("letter-body");
    const letterClosing = document.getElementById("letter-closing");
    const signatureWrap = document.getElementById("signature-wrap");
    const letterSignature = document.getElementById("letter-signature");

    // Populate decrypted private letter safely via DOM nodes
    const highlightName = data.to || "";
    const dreamWord = data.dream || "";

    document.title = data.title || "Một bức thư nhỏ 💌";
    setHighlightedText(envelopeGreeting, data.envelope || "", highlightName);
    setHighlightedText(letterSalutation, data.salutation || "", highlightName);
    if (letterClosing) {
      letterClosing.textContent = data.closing || "";
      letterClosing.hidden = !data.closing;
    }
    if (letterSignature) {
      letterSignature.textContent = data.signature || "";
    }

    letterBody.innerHTML = "";
    const pEls = data.paragraphs.map((text) => {
      const p = document.createElement("p");
      setHighlightedText(p, text, "", dreamWord);
      letterBody.appendChild(p);
      return p;
    });

    // Reveal envelope stage once decrypted cleanly
    if (lockedStage) lockedStage.hidden = true;
    envelopeStage.hidden = false;
    window.requestAnimationFrame(() => {
      envelopeStage.classList.add("is-active");
    });

    let activeStage = "envelope";
    let revealTimers = [];

    function clearRevealTimers() {
      revealTimers.forEach((id) => window.clearTimeout(id));
      revealTimers = [];
    }

    function showStage(name) {
      if (activeStage === name) return;
      const prev = stages[activeStage];
      const next = stages[name];

      prev.classList.remove("is-active");
      window.setTimeout(() => {
        prev.hidden = true;
        next.hidden = false;
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            next.classList.add("is-active");
          });
        });
      }, 280);

      activeStage = name;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function revealLetter() {
      clearRevealTimers();
      pEls.forEach((el) => el.classList.remove("is-visible"));
      if (letterClosing) letterClosing.classList.remove("is-visible");
      if (signatureWrap) signatureWrap.classList.remove("is-visible");

      let delay = 360;
      pEls.forEach((el) => {
        revealTimers.push(window.setTimeout(() => el.classList.add("is-visible"), delay));
        delay += 380;
      });
      if (letterClosing && !letterClosing.hidden) {
        revealTimers.push(window.setTimeout(() => letterClosing.classList.add("is-visible"), delay));
        delay += 260;
      }
      revealTimers.push(window.setTimeout(() => {
        if (signatureWrap) signatureWrap.classList.add("is-visible");
      }, delay));
    }

    // Stage 1 -> Stage 2
    let opening = false;
    envelopeBtn.addEventListener("click", () => {
      if (opening) return;
      opening = true;
      envelopeBtn.classList.add("is-opening");
      music.start();
      canvas.spawnCelebration(22);
      window.setTimeout(() => {
        showStage("letter");
        revealLetter();
      }, 760);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
