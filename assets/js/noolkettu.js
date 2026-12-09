(function () {
    'use strict';

    const EVENT_DATE = new Date('2026-12-14T10:30:00+05:30').getTime();
    const NAME_REVEAL_DATE = new Date('2026-12-14T11:30:00+05:30').getTime();

    // Baby Name Config: unlocks automatically on/after NAME_REVEAL_DATE (14 Dec 2026, 11:30 AM IST)
    const BABY_NAME = {
        en: 'Mandhar Ved Manoj',
        ml: 'മന്ദാർ വേദ് മനോജ്',
        meaningEn: 'Rooted in the steadfast strength of Mount Mandara, the grace of a sacred blossom, and the wisdom of Ved.',
        meaningMl: 'മന്ദര പർവ്വതത്തിന്റെ കരുത്തും പുണ്യപുഷ്പത്തിന്റെ നൈർമ്മല്യവും വേദത്തിന്റെ അറിവും ചേർന്ന നാമം.'
    };

    function isNameUnlocked() {
        return Date.now() >= NAME_REVEAL_DATE;
    }

    // DOM Elements
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const envelopeScreen = document.getElementById('envelope-screen');
    const envelopeClicker = document.getElementById('envelope-clicker');
    const sealTrigger = document.getElementById('seal-trigger');
    const invitationContent = document.getElementById('invitation-content');
    const musicToggleBtn = document.getElementById('music-toggle-btn');
    const audioTooltip = document.getElementById('audio-tooltip');
    const calendarToggleBtn = document.getElementById('calendar-toggle-btn');
    const calendarMenu = document.getElementById('calendar-menu');
    const downloadIcsBtn = document.getElementById('download-ics-btn');
    const shareWhatsappBtn = document.getElementById('share-whatsapp-btn');
    const showerBlessingsBtn = document.getElementById('shower-blessings-btn');
    const cradleFrame = document.getElementById('cradle-frame');
    const nameRevealStage = document.getElementById('name-reveal-stage');
    const revealTriggerBtn = document.getElementById('reveal-trigger-btn');
    const revealCloseBtn = document.getElementById('reveal-close-btn');
    const revealDisplay = document.getElementById('reveal-display');
    const revealSubtext = document.getElementById('reveal-subtext');
    const revealEyebrow = document.getElementById('reveal-eyebrow');
    const revealCoverCta = revealTriggerBtn ? revealTriggerBtn.querySelector('[data-i18n="revealCoverCta"]') : null;

    // --- 1. Ambient Petals, Gold Sparkles & Celebration Confetti Canvas ---
    let ambientParticles = [];
    let confettiBurst = [];
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    function resizeCanvas() {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    if (canvas && ctx) {
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const ambientColors = [
            'rgba(212, 175, 55, 0.72)',  // Temple Gold
            'rgba(245, 158, 11, 0.65)',  // Marigold Saffron
            'rgba(232, 121, 160, 0.68)', // Lotus Pink
            'rgba(249, 168, 212, 0.62)', // Soft Rose Petal
            'rgba(253, 224, 71, 0.78)'   // Gold Shimmer
        ];

        class AmbientPetal {
            constructor(initial = false) {
                this.reset(initial);
            }

            reset(initial = false) {
                this.x = Math.random() * canvas.width;
                this.y = initial ? Math.random() * canvas.height : -24;
                this.size = Math.random() * 7 + 5;
                this.speedY = Math.random() * 1.0 + 0.45;
                this.speedX = (Math.random() - 0.5) * 0.55;
                this.color = ambientColors[Math.floor(Math.random() * ambientColors.length)];
                this.rotation = Math.random() * 360;
                this.rotSpeed = (Math.random() - 0.5) * 1.4;
                this.sway = Math.random() * 1.6 + 0.8;
                this.swaySpeed = Math.random() * 0.02 + 0.008;
                this.swayCount = Math.random() * Math.PI * 2;
                this.kind = Math.random() > 0.68 ? 'sparkle' : 'petal';
            }

            update() {
                this.y += this.speedY;
                this.swayCount += this.swaySpeed;
                const parallaxX = ((mouseX - canvas.width / 2) / Math.max(canvas.width, 1)) * (this.size * 0.14);
                this.x += Math.sin(this.swayCount) * (this.sway * 0.35) + this.speedX + parallaxX;
                this.rotation += this.rotSpeed;

                if (this.y > canvas.height + 28 || this.x < -40 || this.x > canvas.width + 40) {
                    this.reset(false);
                }
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate((this.rotation * Math.PI) / 180);
                ctx.fillStyle = this.color;

                if (this.kind === 'sparkle') {
                    // Four-point diamond shimmer
                    const s = this.size * 0.55;
                    ctx.beginPath();
                    ctx.moveTo(0, -s * 1.4);
                    ctx.lineTo(s * 0.8, 0);
                    ctx.lineTo(0, s * 1.4);
                    ctx.lineTo(-s * 0.8, 0);
                    ctx.closePath();
                    ctx.fill();
                } else {
                    // Soft curved lotus/marigold petal
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.quadraticCurveTo(this.size, -this.size * 0.55, this.size * 1.45, 0);
                    ctx.quadraticCurveTo(this.size, this.size * 0.55, 0, 0);
                    ctx.fill();
                }

                ctx.restore();
            }
        }

        class CelebrationSpark {
            constructor(originX, originY) {
                this.x = originX;
                this.y = originY;
                this.size = Math.random() * 8 + 4;
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 11 + 4;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed - 5.5;
                this.gravity = 0.22;
                this.drag = 0.99;
                this.rotation = Math.random() * 360;
                this.rotSpeed = Math.random() * 16 - 8;
                this.opacity = 1;
                this.fade = Math.random() * 0.012 + 0.008;
                this.isPetal = Math.random() > 0.45;

                const palette = ['#D4AF37', '#F6E6B4', '#FFDF5E', '#E879A0', '#F472B6', '#F59E0B'];
                this.color = palette[Math.floor(Math.random() * palette.length)];
            }

            update() {
                this.vx *= this.drag;
                this.x += this.vx;
                this.y += this.vy;
                this.vy += this.gravity;
                this.rotation += this.rotSpeed;
                this.opacity -= this.fade;
            }

            draw() {
                if (this.opacity <= 0) return;
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate((this.rotation * Math.PI) / 180);
                ctx.globalAlpha = Math.max(0, this.opacity);
                ctx.fillStyle = this.color;

                if (this.isPetal) {
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.quadraticCurveTo(this.size, -this.size * 0.5, this.size * 1.3, 0);
                    ctx.quadraticCurveTo(this.size, this.size * 0.5, 0, 0);
                    ctx.fill();
                } else {
                    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 1.4);
                }

                ctx.restore();
            }
        }

        function initAmbientParticles() {
            ambientParticles = [];
            const count = Math.min(42, Math.max(20, Math.floor(canvas.width / 32)));
            for (let i = 0; i < count; i++) {
                ambientParticles.push(new AmbientPetal(true));
            }
        }

        function triggerCelebrationBlast(originX, originY, amount = 160) {
            const cx = typeof originX === 'number' ? originX : canvas.width / 2;
            const cy = typeof originY === 'number' ? originY : canvas.height / 2;
            for (let i = 0; i < amount; i++) {
                confettiBurst.push(new CelebrationSpark(cx, cy));
            }
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < ambientParticles.length; i++) {
                ambientParticles[i].update();
                ambientParticles[i].draw();
            }

            if (confettiBurst.length > 0) {
                confettiBurst = confettiBurst.filter((spark) => spark.opacity > 0);
                for (let i = 0; i < confettiBurst.length; i++) {
                    confettiBurst[i].update();
                    confettiBurst[i].draw();
                }
            }

            requestAnimationFrame(animateCanvas);
        }

        initAmbientParticles();
        animateCanvas();

        // Expose blast trigger
        window._triggerBlessingBlast = triggerCelebrationBlast;
    }

    // --- 2. Gentle Bansuri Flute & 6/8 Cradle Harp Lullaby (with Warm Echo) ---
    let audioCtx = null;
    let isAudioPlaying = false;
    let melodyTimer = null;
    let musicMaster = null;
    let barIndex = 0;

    // 4-bar 6/8 Cradle Sway progression: Fmaj7 -> Dm7 -> Bbmaj7 -> Csus4/C
    const LULLABY_BARS = [
        {
            arp: [174.61, 261.63, 329.63, 440.00, 329.63, 261.63], // F3 C4 E4 A4 E4 C4
            lead: [
                { step: 0, freq: 440.00, dur: 0.95 }, // A4
                { step: 2, freq: 523.25, dur: 0.55 }, // C5
                { step: 3, freq: 587.33, dur: 1.05 }  // D5
            ]
        },
        {
            arp: [146.83, 220.00, 293.66, 349.23, 293.66, 220.00], // D3 A3 D4 F4 D4 A3
            lead: [
                { step: 0, freq: 523.25, dur: 0.95 }, // C5
                { step: 2, freq: 440.00, dur: 0.55 }, // A4
                { step: 3, freq: 392.00, dur: 1.15 }  // G4
            ]
        },
        {
            arp: [116.54, 174.61, 293.66, 349.23, 293.66, 174.61], // Bb2 F3 D4 F4 D4 F3
            lead: [
                { step: 0, freq: 349.23, dur: 0.95 }, // F4
                { step: 2, freq: 440.00, dur: 0.55 }, // A4
                { step: 3, freq: 523.25, dur: 1.05 }  // C5
            ]
        },
        {
            arp: [130.81, 196.00, 261.63, 329.63, 261.63, 196.00], // C3 G3 C4 E4 C4 G3
            lead: [
                { step: 0, freq: 440.00, dur: 0.65 }, // A4
                { step: 1, freq: 392.00, dur: 0.85 }, // G4
                { step: 3, freq: 349.23, dur: 1.35 }  // F4
            ]
        },
        {
            arp: [174.61, 261.63, 349.23, 440.00, 349.23, 261.63], // F3 C4 F4 A4 F4 C4
            lead: [
                { step: 0, freq: 523.25, dur: 0.95 }, // C5
                { step: 2, freq: 587.33, dur: 0.55 }, // D5
                { step: 3, freq: 698.46, dur: 1.15 }  // F5
            ]
        },
        {
            arp: [146.83, 220.00, 261.63, 349.23, 261.63, 220.00], // D3 A3 C4 F4 C4 A3
            lead: [
                { step: 0, freq: 659.25, dur: 0.95 }, // E5
                { step: 2, freq: 587.33, dur: 0.55 }, // D5
                { step: 3, freq: 523.25, dur: 1.15 }  // C5
            ]
        },
        {
            arp: [116.54, 174.61, 293.66, 440.00, 293.66, 174.61], // Bb2 F3 D4 A4 D4 F3
            lead: [
                { step: 0, freq: 587.33, dur: 0.95 }, // D5
                { step: 2, freq: 523.25, dur: 0.55 }, // C5
                { step: 3, freq: 440.00, dur: 1.05 }  // A4
            ]
        },
        {
            arp: [130.81, 196.00, 293.66, 329.63, 261.63, 196.00], // C3 G3 D4 E4 C4 G3
            lead: [
                { step: 0, freq: 392.00, dur: 1.05 }, // G4
                { step: 3, freq: 349.23, dur: 1.45 }  // F4
            ]
        }
    ];

    function initAudioContext() {
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) {
                audioCtx = new AudioContextClass();
            }
        } catch (err) {
            console.warn('Web Audio API unavailable:', err);
        }
    }

    function ensureMusicBus() {
        if (!audioCtx) return null;
        if (musicMaster) return musicMaster;

        const now = audioCtx.currentTime;
        const master = audioCtx.createGain();
        master.gain.setValueAtTime(0.0001, now);
        master.gain.linearRampToValueAtTime(0.85, now + 0.6);
        master.connect(audioCtx.destination);

        // Warm studio echo bus for lush ambience
        const delay = audioCtx.createDelay(1.0);
        delay.delayTime.value = 0.28;

        const echoFilter = audioCtx.createBiquadFilter();
        echoFilter.type = 'lowpass';
        echoFilter.frequency.value = 1100;

        const feedback = audioCtx.createGain();
        feedback.gain.value = 0.26;

        const wetGain = audioCtx.createGain();
        wetGain.gain.value = 0.34;

        delay.connect(echoFilter);
        echoFilter.connect(feedback);
        feedback.connect(delay);
        echoFilter.connect(wetGain);
        wetGain.connect(master);

        musicMaster = { master, delay };
        return musicMaster;
    }

    function playPluckedHarp(freq, startTime) {
        if (!audioCtx || !musicMaster || !isAudioPlaying) return;

        const osc = audioCtx.createOscillator();
        const over = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const gain = audioCtx.createGain();

        osc.type = 'triangle';
        over.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);
        over.frequency.setValueAtTime(freq * 2, startTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(950, startTime);
        filter.frequency.exponentialRampToValueAtTime(320, startTime + 1.1);

        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.linearRampToValueAtTime(0.048, startTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.25);

        const overGain = audioCtx.createGain();
        overGain.gain.value = 0.18;

        osc.connect(filter);
        over.connect(overGain);
        overGain.connect(filter);
        filter.connect(gain);
        gain.connect(musicMaster.master);
        gain.connect(musicMaster.delay);

        osc.start(startTime);
        over.start(startTime);
        osc.stop(startTime + 1.3);
        over.stop(startTime + 1.3);
    }

    function playBansuriNote(freq, startTime, duration) {
        if (!audioCtx || !musicMaster || !isAudioPlaying) return;

        const osc = audioCtx.createOscillator();
        const breath = audioCtx.createOscillator();
        const lfo = audioCtx.createOscillator();
        const lfoGain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        breath.type = 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);
        breath.frequency.setValueAtTime(freq * 2, startTime);

        // Gentle flute vibrato
        lfo.frequency.value = 4.6;
        lfoGain.gain.setValueAtTime(0, startTime);
        lfoGain.gain.linearRampToValueAtTime(2.8, startTime + 0.28);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfoGain.connect(breath.frequency);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1400, startTime);

        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.linearRampToValueAtTime(0.072, startTime + 0.14);
        gain.gain.setValueAtTime(0.062, startTime + Math.max(0.16, duration - 0.25));
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.22);

        const breathGain = audioCtx.createGain();
        breathGain.gain.value = 0.14;

        osc.connect(filter);
        breath.connect(breathGain);
        breathGain.connect(filter);
        filter.connect(gain);
        gain.connect(musicMaster.master);
        gain.connect(musicMaster.delay);

        osc.start(startTime);
        breath.start(startTime);
        lfo.start(startTime);
        osc.stop(startTime + duration + 0.28);
        breath.stop(startTime + duration + 0.28);
        lfo.stop(startTime + duration + 0.28);
    }

    function scheduleNextBar() {
        if (!isAudioPlaying || !audioCtx) return;
        ensureMusicBus();

        const bar = LULLABY_BARS[barIndex];
        const stepDur = 0.44; // Gentle 6/8 cradle tempo
        const now = audioCtx.currentTime + 0.04;

        bar.arp.forEach((freq, idx) => {
            playPluckedHarp(freq, now + idx * stepDur);
        });

        bar.lead.forEach((note) => {
            playBansuriNote(note.freq, now + note.step * stepDur, note.dur);
        });

        barIndex = (barIndex + 1) % LULLABY_BARS.length;
        melodyTimer = setTimeout(scheduleNextBar, bar.arp.length * stepDur * 1000);
    }

    function startMusic() {
        if (!audioCtx) {
            initAudioContext();
        }
        if (!audioCtx) return;

        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        if (isAudioPlaying) return;
        isAudioPlaying = true;
        ensureMusicBus();

        if (musicToggleBtn) {
            musicToggleBtn.classList.add('playing');
        }
        if (audioTooltip) {
            audioTooltip.textContent = getTranslation('tooltipMute');
        }

        barIndex = 0;
        scheduleNextBar();
    }

    function stopMusic() {
        if (!isAudioPlaying) return;
        isAudioPlaying = false;
        clearTimeout(melodyTimer);

        if (musicMaster && audioCtx) {
            const now = audioCtx.currentTime;
            const oldBus = musicMaster;
            musicMaster = null;
            try {
                oldBus.master.gain.cancelScheduledValues(now);
                oldBus.master.gain.linearRampToValueAtTime(0.0001, now + 0.4);
                setTimeout(() => {
                    try { oldBus.master.disconnect(); } catch (e) { /* ignore */ }
                }, 480);
            } catch (e) { /* ignore */ }
        }

        if (musicToggleBtn) {
            musicToggleBtn.classList.remove('playing');
        }
        if (audioTooltip) {
            audioTooltip.textContent = getTranslation('tooltipPlay');
        }
    }

    if (musicToggleBtn) {
        musicToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isAudioPlaying) {
                stopMusic();
            } else {
                startMusic();
            }
        });
    }

    // --- 3. Light the Nilavilakku & Envelope Reveal Sequence ---
    let isOpened = false;
    const envelopeActionLabel = document.getElementById('envelope-action-label');

    function playTempleBell() {
        if (!audioCtx) {
            initAudioContext();
        }
        if (!audioCtx) return;
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const now = audioCtx.currentTime;
        const partials = [
            { freq: 523.25, gain: 0.14, dur: 2.2 },
            { freq: 1046.5, gain: 0.08, dur: 1.6 },
            { freq: 1567.98, gain: 0.04, dur: 1.1 }
        ];

        partials.forEach((p) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(p.freq, now);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(p.gain, now + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + p.dur + 0.05);
        });
    }

    function lightWick(wickNum) {
        if (!sealTrigger) return;
        const wick = sealTrigger.querySelector(`.wick-group[data-wick="${wickNum}"]`);
        if (wick) {
            wick.classList.add('is-lit');
        }
        if (window._triggerBlessingBlast) {
            const rect = sealTrigger.getBoundingClientRect();
            const offsetMap = { 1: -44, 2: -22, 3: 0, 4: 22, 5: 44 };
            const sx = rect.left + rect.width / 2 + (offsetMap[wickNum] || 0);
            const sy = rect.top + rect.height * 0.36;
            window._triggerBlessingBlast(sx, sy, 18);
        }
    }

    function openEnvelope(e) {
        if (e) e.stopPropagation();
        if (isOpened) return;
        isOpened = true;

        playTempleBell();

        if (sealTrigger) {
            sealTrigger.classList.add('lit');
        }
        if (envelopeActionLabel) {
            envelopeActionLabel.textContent = getTranslation('envelopeLighting');
        }

        // Light center wick, then inner pair, then outer pair
        lightWick(3);
        setTimeout(() => {
            lightWick(2);
            lightWick(4);
        }, 230);
        setTimeout(() => {
            lightWick(1);
            lightWick(5);
        }, 460);

        // Reveal invitation after all 5 wicks glow brightly
        setTimeout(() => {
            if (envelopeScreen) {
                envelopeScreen.classList.add('opening');
            }
            startMusic();
            if (window._triggerBlessingBlast) {
                window._triggerBlessingBlast(window.innerWidth / 2, window.innerHeight / 2, 180);
            }
        }, 1050);

        setTimeout(() => {
            if (envelopeScreen) envelopeScreen.classList.add('opened');
            if (invitationContent) invitationContent.classList.add('revealed');
        }, 1480);
    }

    if (envelopeClicker) envelopeClicker.addEventListener('click', openEnvelope);
    if (sealTrigger) {
        sealTrigger.addEventListener('click', openEnvelope);
        sealTrigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openEnvelope(e);
            }
        });
    }

    // --- 4. Live Countdown Timer ---
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const countdownTitleEl = document.querySelector('.countdown-title');

    let lastUnlockState = isNameUnlocked();

    function updateCountdown() {
        const currentUnlockState = isNameUnlocked();
        if (currentUnlockState !== lastUnlockState) {
            lastUnlockState = currentUnlockState;
            renderRevealContent();
        }
        if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;
        const now = Date.now();
        const diff = EVENT_DATE - now;

        if (diff <= 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            if (countdownTitleEl) {
                countdownTitleEl.textContent = getTranslation('countdownStarted');
            }
            return;
        }

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        daysEl.textContent = d < 10 ? '0' + d : String(d);
        hoursEl.textContent = h < 10 ? '0' + h : String(h);
        minutesEl.textContent = m < 10 ? '0' + m : String(m);
        secondsEl.textContent = s < 10 ? '0' + s : String(s);
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // --- 5. Interactive Cradle Swing (Thottil) + Chilanka Bell & Blessings ---
    const cradleRockBtn = document.getElementById('cradle-rock-btn');
    const cradleHintLabel = document.getElementById('cradle-hint-label');
    let cradleSwingTimer = null;
    let cradleHintTimer = null;
    let nextSwingRight = true;

    function playChilankaChime() {
        if (!audioCtx) {
            initAudioContext();
        }
        if (!audioCtx) return;
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const baseNow = audioCtx.currentTime;
        const jingles = [
            { delay: 0.00, freqs: [2637.02, 3951.07], vol: 0.045 },
            { delay: 0.11, freqs: [3135.96, 4698.64], vol: 0.038 },
            { delay: 0.24, freqs: [2793.83, 4186.01], vol: 0.03 }
        ];

        jingles.forEach((j) => {
            const start = baseNow + j.delay;
            j.freqs.forEach((freq, idx) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, start);
                gain.gain.setValueAtTime(0.0001, start);
                gain.gain.linearRampToValueAtTime(idx === 0 ? j.vol : j.vol * 0.55, start + 0.008);
                gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(start);
                osc.stop(start + 0.45);
            });
        });
    }

    function rockCradle(direction) {
        if (!cradleFrame) return;

        const swingClass = direction === 'left'
            ? 'swing-left'
            : direction === 'right'
                ? 'swing-right'
                : (nextSwingRight ? 'swing-right' : 'swing-left');
        nextSwingRight = !nextSwingRight;

        cradleFrame.classList.remove('swing-left', 'swing-right');
        void cradleFrame.offsetWidth;
        cradleFrame.classList.add(swingClass);

        if (cradleRockBtn) {
            cradleRockBtn.classList.remove('ringing');
            void cradleRockBtn.offsetWidth;
            cradleRockBtn.classList.add('ringing');
        }

        if (cradleHintLabel) {
            cradleHintLabel.textContent = getTranslation('cradleRocking');
            clearTimeout(cradleHintTimer);
            cradleHintTimer = setTimeout(() => {
                cradleHintLabel.textContent = getTranslation('cradleHint');
                if (cradleRockBtn) cradleRockBtn.classList.remove('ringing');
            }, 2400);
        }

        clearTimeout(cradleSwingTimer);
        cradleSwingTimer = setTimeout(() => {
            cradleFrame.classList.remove('swing-left', 'swing-right');
        }, 2550);

        playChilankaChime();

        if (window._triggerBlessingBlast) {
            const rect = cradleFrame.getBoundingClientRect();
            window._triggerBlessingBlast(rect.left + rect.width / 2, rect.top + rect.height * 0.45, 75);
        }
    }

    if (showerBlessingsBtn) {
        showerBlessingsBtn.addEventListener('click', (e) => {
            if (!window._triggerBlessingBlast) return;
            const rect = e.currentTarget.getBoundingClientRect();
            window._triggerBlessingBlast(rect.left + rect.width / 2, rect.top, 140);
        });
    }

    if (cradleFrame) {
        let touchStartX = 0;
        let touchStartY = 0;
        let swipeHandled = false;

        cradleFrame.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length > 0) {
                touchStartX = e.touches[0].clientX;
                touchStartY = e.touches[0].clientY;
                swipeHandled = false;
            }
        }, { passive: true });

        cradleFrame.addEventListener('touchend', (e) => {
            if (!e.changedTouches || e.changedTouches.length === 0) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > 22 && Math.abs(dx) > Math.abs(dy)) {
                swipeHandled = true;
                rockCradle(dx > 0 ? 'right' : 'left');
            }
        }, { passive: true });

        cradleFrame.addEventListener('click', () => {
            if (swipeHandled) {
                swipeHandled = false;
                return;
            }
            rockCradle();
        });

        cradleFrame.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                rockCradle();
            }
        });
    }

    if (cradleRockBtn) {
        cradleRockBtn.addEventListener('click', () => {
            rockCradle();
        });
    }

    // --- 5b. Naming Ceremony Revelation Scroll ---
    function playRevealGlissando() {
        if (!audioCtx) {
            initAudioContext();
        }
        if (!audioCtx) return;
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1318.51];
        const baseTime = audioCtx.currentTime;

        scale.forEach((freq, idx) => {
            const start = baseTime + idx * 0.085;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, start);
            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.linearRampToValueAtTime(0.075, start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.15);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(start);
            osc.stop(start + 1.2);
        });
    }

    function renderRevealContent() {
        if (!revealDisplay) return;
        const unlocked = isNameUnlocked();
        const activeName = unlocked ? (currentLang === 'ml' ? BABY_NAME.ml : BABY_NAME.en).trim() : '';
        revealDisplay.innerHTML = '';

        if (revealEyebrow) {
            revealEyebrow.textContent = getTranslation(activeName ? 'revealNamedEyebrow' : 'revealEyebrow');
        }
        if (revealCoverCta) {
            revealCoverCta.textContent = getTranslation(activeName ? 'revealNamedCoverCta' : 'revealCoverCta');
        }

        if (activeName) {
            const container = document.createElement('span');
            container.className = 'reveal-name-word';
            const segmenter = typeof Intl !== 'undefined' && Intl.Segmenter
                ? new Intl.Segmenter(currentLang, { granularity: 'grapheme' })
                : null;

            let charIdx = 0;
            activeName.split(' ').forEach((word) => {
                const wordChunk = document.createElement('span');
                wordChunk.className = 'reveal-word-chunk';
                const chars = segmenter
                    ? Array.from(segmenter.segment(word), (s) => s.segment)
                    : Array.from(word);

                chars.forEach((ch) => {
                    const span = document.createElement('span');
                    span.className = 'reveal-letter';
                    span.style.animationDelay = `${0.32 + charIdx * 0.065}s`;
                    span.textContent = ch;
                    wordChunk.appendChild(span);
                    charIdx++;
                });

                container.appendChild(wordChunk);
            });
            revealDisplay.appendChild(container);

            if (revealSubtext) {
                const meaning = currentLang === 'ml' ? BABY_NAME.meaningMl : BABY_NAME.meaningEn;
                revealSubtext.textContent = meaning || getTranslation('revealNamedSubtext');
            }
        } else {
            const wrap = document.createElement('div');
            wrap.className = 'reveal-mystery-wrap';

            const starLeft = document.createElement('i');
            starLeft.className = 'fa-solid fa-star reveal-mystery-star';

            const badge = document.createElement('span');
            badge.className = 'reveal-mystery-badge';
            badge.textContent = getTranslation('revealMysteryText');

            const starRight = document.createElement('i');
            starRight.className = 'fa-solid fa-star reveal-mystery-star';

            wrap.appendChild(starLeft);
            wrap.appendChild(badge);
            wrap.appendChild(starRight);
            revealDisplay.appendChild(wrap);

            if (revealSubtext) {
                revealSubtext.textContent = getTranslation('revealSubtext');
            }
        }
    }

    if (revealTriggerBtn && nameRevealStage) {
        revealTriggerBtn.addEventListener('click', () => {
            renderRevealContent();
            nameRevealStage.classList.add('is-revealed');
            playRevealGlissando();

            if (window._triggerBlessingBlast) {
                const rect = nameRevealStage.getBoundingClientRect();
                window._triggerBlessingBlast(rect.left + rect.width / 2, rect.top + rect.height / 2, 130);
            }
        });
    }

    if (revealCloseBtn && nameRevealStage) {
        revealCloseBtn.addEventListener('click', () => {
            nameRevealStage.classList.remove('is-revealed');
        });
    }

    // --- 6. Add to Calendar & Share Invite ---
    if (calendarToggleBtn && calendarMenu) {
        calendarToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            calendarMenu.classList.toggle('show');
        });

        document.addEventListener('click', () => {
            calendarMenu.classList.remove('show');
        });
    }

    if (downloadIcsBtn) {
        downloadIcsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const icsLines = [
                'BEGIN:VCALENDAR',
                'VERSION:2.0',
                'PRODID:-/' + '/Manoj Mohan and Adwaitha Sunilkumar/' + '/Noolkettu and Naming Ceremony/' + '/EN',
                'CALSCALE:GREGORIAN',
                'METHOD:PUBLISH',
                'BEGIN:VEVENT',
                'SUMMARY:Noolkettu & Naming Ceremony — Baby Boy of Manoj Mohan & Adwaitha Sunilkumar',
                'DESCRIPTION:Join us to celebrate the Noolkettu & Naming Ceremony of our baby boy and shower him with your blessings. Directions: https://share.google/Osb081TaS8N3NnnrI',
                'LOCATION:Lagoon Gate Resort, Prakkulam, Kollam',
                'DTSTART:20261214T050000Z',
                'DTEND:20261214T060000Z',
                'STATUS:CONFIRMED',
                'END:VEVENT',
                'END:VCALENDAR'
            ].join('\r\n');

            const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'noolkettu-naming-ceremony-manoj-adwaitha.ics');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        });
    }

    if (shareWhatsappBtn) {
        shareWhatsappBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const shareText = currentLang === 'ml'
                ? `*നൂലുകെട്ടും പേരിടൽ ചടങ്ങും*\n` +
                  `അദ്വൈത സുനിൽകുമാർ & മനോജ് മോഹൻ എന്നിവരുടെ പ്രിയ പുത്രൻ\n\n` +
                  `ഞങ്ങളുടെ കുഞ്ഞു രാജകുമാരനെ അനുഗ്രഹിക്കാനും ഈ സന്തോഷനിമിഷത്തിൽ പങ്കുചേരാനും സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു!\n\n` +
                  `🗓 *തീയതി:* 2026 ഡിസംബർ 14 (തിങ്കളാഴ്ച)\n` +
                  `⏰ *മുഹൂർത്തം:* രാവിലെ 10:30 – 11:30\n` +
                  `📍 *വേദി:* ലഗൂൺ ഗേറ്റ് റിസോർട്ട്, പ്രാക്കുളം, കൊല്ലം\n` +
                  `🗺 *വഴി കാണാൻ:* https://share.google/Osb081TaS8N3NnnrI\n\n` +
                  `ക്ഷണക്കത്ത് കാണാൻ: ${window.location.href}`
                : `*Noolkettu & Naming Ceremony*\n` +
                  `Baby Boy of Adwaitha Sunilkumar & Manoj Mohan\n\n` +
                  `You are cordially invited to join us and shower your blessings on our little prince!\n\n` +
                  `🗓 *Date:* Monday, 14th December 2026\n` +
                  `⏰ *Time:* 10:30 AM – 11:30 AM\n` +
                  `📍 *Venue:* Lagoon Gate Resort, Prakkulam, Kollam\n` +
                  `🗺 *Directions:* https://share.google/Osb081TaS8N3NnnrI\n\n` +
                  `View invitation: ${window.location.href}`;

            const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // --- 7. Bilingual Language Switcher (English / Malayalam) ---
    let currentLang = 'en';

    const TRANSLATIONS = {
        en: {
            envelopePrefix: 'You Are Cordially Invited to the',
            envelopeTitle: 'Noolkettu & Naming Ceremony',
            envelopeSubtitle: 'Of our Little Prince',
            envelopeAction: 'Tap to Light the Nilavilakku',
            envelopeLighting: 'Lighting the auspicious lamp...',
            cardSalutation: 'With Immense Joy & Gratitude',
            cardTitle: 'Noolkettu & Naming Ceremony',
            ribbonBadge: 'Celebrating Our Little Prince',
            introMessage: '"With hearts full of love, we invite you to bless our little bundle of joy as he receives his sacred first thread and his cherished name."',
            parentsLabel: 'Beloved Baby Boy of',
            parentsNames: 'Adwaitha Sunilkumar & Manoj Mohan',
            cradleHint: 'Tap or swipe to rock the cradle',
            cradleRocking: 'Sweet dreams, little prince...',
            revealCoverTitle: 'Sacred Name Scroll',
            revealCoverCta: 'Tap to Unveil',
            revealNamedCoverCta: 'Tap to Reveal His Name',
            revealEyebrow: 'The Naming Ceremony',
            revealNamedEyebrow: 'Blessed with the Name',
            revealMysteryText: 'Shh... A Surprise!',
            revealSubtext: 'A cherished name will be whispered into his ear on 14 Dec 2026',
            revealNamedSubtext: 'Blessed with love and lifelong joy',
            revealClose: 'Close Scroll',
            dateLabel: 'Date',
            dateValue: '14th December 2026',
            dateSub: 'Monday',
            timeLabel: 'Muhurtham',
            timeValue: '10:30 AM – 11:30 AM',
            timeSub: 'Auspicious Morning Hours',
            venueLabel: 'The Venue',
            venueValue: 'Lagoon Gate Resort',
            venueSub: 'Prakkulam, Kollam, Kerala',
            closingBlessing: '"Your warm presence, prayers, and blessings will make this milestone truly unforgettable as our little one\'s name is revealed."',
            btnDirections: 'Get Directions',
            btnCalendar: 'Add to Calendar',
            calGoogle: 'Google Calendar',
            calApple: 'Apple / Outlook (.ics)',
            btnShare: 'Share Invite',
            btnBlessings: 'Shower Blessings',
            footerVenueDate: 'Lagoon Gate Resort, Prakkulam, Kollam • 14 Dec 2026',
            countdownTitle: 'Countdown to the Celebration',
            countdownStarted: 'The Celebration Has Commenced!',
            lblDays: 'Days',
            lblHours: 'Hours',
            lblMinutes: 'Minutes',
            lblSeconds: 'Seconds',
            promoBadge: 'From Our Family to Yours',
            promoCopy: 'Built from a dad\'s love for his little one, <strong>Nanha Saheli</strong> is a simple app to track daily baby care of infants.',
            promoBtn: 'Explore Nanha Saheli',
            promoCreditPrefix: 'Developed with',
            promoCreditBy: 'by',
            tooltipPlay: 'Play Celebration Music',
            tooltipMute: 'Mute Music'
        },
        ml: {
            envelopePrefix: 'സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു',
            envelopeTitle: 'നൂലുകെട്ടും പേരിടൽ ചടങ്ങും',
            envelopeSubtitle: 'ഞങ്ങളുടെ കുഞ്ഞു രാജകുമാരന്റെ വിശേഷദിനത്തിലേക്ക്',
            envelopeAction: 'നിലവിളക്ക് തെളിയിക്കാൻ ഇവിടെ അമർത്തുക',
            envelopeLighting: 'നിലവിളക്ക് തെളിയുന്നു...',
            cardSalutation: 'ഹൃദയം നിറഞ്ഞ സന്തോഷത്തോടെ',
            cardTitle: 'നൂലുകെട്ടും പേരിടൽ ചടങ്ങും',
            ribbonBadge: 'ഞങ്ങളുടെ കുഞ്ഞു രാജകുമാരനെ അനുഗ്രഹിക്കാൻ',
            introMessage: '"ഞങ്ങളുടെ പ്രിയപ്പെട്ട കുഞ്ഞിന്റെ നൂലുകെട്ടിന്റെയും പേരിടൽ ചടങ്ങിന്റെയും മംഗളകരമായ നിമിഷങ്ങളിൽ പങ്കുചേരാനും കുഞ്ഞിനെ അനുഗ്രഹിക്കാനും സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു."',
            parentsLabel: 'മാതാപിതാക്കൾ',
            parentsNames: 'അദ്വൈത സുനിൽകുമാർ & മനോജ് മോഹൻ',
            cradleHint: 'തൊട്ടിലാട്ടാൻ തൊടുക അല്ലെങ്കിൽ സ്വൈപ്പ് ചെയ്യുക',
            cradleRocking: 'കുഞ്ഞു രാജകുമാരന് മധുരസ്വപ്നങ്ങൾ...',
            revealCoverTitle: 'നാമകരണ ചുരുൾ',
            revealCoverCta: 'തുറന്നു കാണൂ',
            revealNamedCoverCta: 'കുഞ്ഞിന്റെ പേര് കാണൂ',
            revealEyebrow: 'പേരിടൽ ചടങ്ങ്',
            revealNamedEyebrow: 'ഞങ്ങളുടെ കുഞ്ഞിന്റെ നാമം',
            revealMysteryText: 'രഹസ്യം! കാത്തിരിക്കൂ...',
            revealSubtext: '2026 ഡിസംബർ 14-ന് കുഞ്ഞിന്റെ കാതിൽ സുന്ദരനാമം മന്ത്രിക്കും',
            revealNamedSubtext: 'സ്നേഹത്തോടും അനുഗ്രഹങ്ങളോടും കൂടി',
            revealClose: 'ചുരുൾ മടക്കുക',
            dateLabel: 'തീയതി',
            dateValue: '2026 ഡിസംബർ 14',
            dateSub: 'തിങ്കളാഴ്ച',
            timeLabel: 'മുഹൂർത്തം',
            timeValue: 'രാവിലെ 10:30 – 11:30',
            timeSub: 'ശുഭ മുഹൂർത്തം',
            venueLabel: 'വേദി',
            venueValue: 'ലഗൂൺ ഗേറ്റ് റിസോർട്ട്',
            venueSub: 'പ്രാക്കുളം, കൊല്ലം, കേരളം',
            closingBlessing: '"ഞങ്ങളുടെ കുഞ്ഞിന് പേരിടുന്ന ഈ മനോഹര നിമിഷത്തിൽ നിങ്ങളുടെ സാന്നിധ്യവും പ്രാർത്ഥനയും അനുഗ്രഹവും ഉണ്ടാകണമെന്ന് സ്നേഹപൂർവ്വം അഭ്യർത്ഥിക്കുന്നു."',
            btnDirections: 'വഴി കാണുക',
            btnCalendar: 'കലണ്ടറിൽ ചേർക്കുക',
            calGoogle: 'ഗൂഗിൾ കലണ്ടർ',
            calApple: 'ആപ്പിൾ / ഔട്ട്ലുക്ക് (.ics)',
            btnShare: 'ഷെയർ ചെയ്യുക',
            btnBlessings: 'അനുഗ്രഹങ്ങൾ ചൊരിയുക',
            footerVenueDate: 'ലഗൂൺ ഗേറ്റ് റിസോർട്ട്, പ്രാക്കുളം, കൊല്ലം • 2026 ഡിസംബർ 14',
            countdownTitle: 'ആഘോഷത്തിലേക്കുള്ള കൗണ്ട്ഡൗൺ',
            countdownStarted: 'ആഘോഷം ആരംഭിച്ചിരിക്കുന്നു!',
            lblDays: 'ദിവസം',
            lblHours: 'മണിക്കൂർ',
            lblMinutes: 'മിനിറ്റ്',
            lblSeconds: 'സെക്കൻഡ്',
            promoBadge: 'ഞങ്ങളുടെ കുടുംബത്തിൽ നിന്ന് നിങ്ങളിലേക്ക്',
            promoCopy: 'ഒരു അച്ഛന്റെ സ്നേഹത്തിൽ നിന്ന് പിറന്ന <strong>നൻഹ സഹേലി (Nanha Saheli)</strong>, കുഞ്ഞുങ്ങളുടെ ദൈനംദിന പരിചരണം എളുപ്പത്തിൽ രേഖപ്പെടുത്താനുള്ള ലളിതമായ ഒരു ആപ്പാണ്.',
            promoBtn: 'നൻഹ സഹേലി കാണുക',
            promoCreditPrefix: 'സ്നേഹത്തോടെ',
            promoCreditBy: 'നിർമ്മിച്ചത്',
            tooltipPlay: 'സംഗീതം കേൾക്കുക',
            tooltipMute: 'സംഗീതം നിർത്തുക'
        }
    };

    function getTranslation(key) {
        const pack = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        return pack[key] || TRANSLATIONS.en[key] || '';
    }

    function setLanguage(lang) {
        currentLang = lang === 'ml' ? 'ml' : 'en';
        document.documentElement.setAttribute('lang', currentLang);

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (key) {
                el.textContent = getTranslation(key);
            }
        });

        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.getAttribute('data-i18n-html');
            if (key) {
                el.innerHTML = getTranslation(key);
            }
        });

        document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
        });

        if (audioTooltip) {
            audioTooltip.textContent = getTranslation(isAudioPlaying ? 'tooltipMute' : 'tooltipPlay');
        }

        renderRevealContent();
        updateCountdown();

        try {
            localStorage.setItem('noolkettu_lang', currentLang);
        } catch (e) { /* ignore */ }
    }

    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const chosen = btn.getAttribute('data-lang');
            setLanguage(chosen);
        });
    });

    (function initLanguage() {
        let initial = 'en';
        try {
            const params = new URLSearchParams(window.location.search);
            const urlLang = params.get('lang');
            if (urlLang === 'ml' || urlLang === 'en') {
                initial = urlLang;
            } else {
                const saved = localStorage.getItem('noolkettu_lang');
                if (saved === 'ml' || saved === 'en') {
                    initial = saved;
                }
            }
        } catch (e) { /* ignore */ }
        setLanguage(initial);
    })();
})();
