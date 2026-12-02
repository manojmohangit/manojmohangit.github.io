(function () {
    'use strict';

    const EVENT_DATE = new Date('2026-12-14T10:30:00+05:30').getTime();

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

    // --- 2. Gentle Indian Pentatonic Lullaby & Chime Synthesizer (Raga Mohanam) ---
    let audioCtx = null;
    let isAudioPlaying = false;
    let melodyTimer = null;
    let droneNodes = [];
    let stepIndex = 0;

    // Raga Mohanam (C major pentatonic: C, D, E, G, A) gentle lullaby sequence
    const MELODY_PATTERN = [
        { freq: 523.25, dur: 0.9, vol: 0.085 }, // C5 (Sa)
        { freq: 587.33, dur: 0.7, vol: 0.08 },  // D5 (Ri)
        { freq: 659.25, dur: 1.1, vol: 0.09 },  // E5 (Ga)
        { freq: 783.99, dur: 1.4, vol: 0.095 }, // G5 (Pa)
        { freq: 659.25, dur: 0.8, vol: 0.08 },  // E5
        { freq: 587.33, dur: 0.8, vol: 0.08 },  // D5
        { freq: 523.25, dur: 1.5, vol: 0.09 },  // C5
        { freq: null,   dur: 0.5, vol: 0 },     // Pause

        { freq: 659.25, dur: 0.8, vol: 0.085 }, // E5
        { freq: 783.99, dur: 0.8, vol: 0.09 },  // G5
        { freq: 880.00, dur: 1.2, vol: 0.09 },  // A5 (Dha)
        { freq: 1046.50, dur: 1.5, vol: 0.08 }, // C6 (Sa high)
        { freq: 880.00, dur: 0.8, vol: 0.085 }, // A5
        { freq: 783.99, dur: 0.9, vol: 0.09 },  // G5
        { freq: 659.25, dur: 1.2, vol: 0.085 }, // E5
        { freq: 587.33, dur: 1.1, vol: 0.08 }   // D5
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

    function playHarpChime(freq, duration, volume) {
        if (!audioCtx || !isAudioPlaying || !freq) return;
        const now = audioCtx.currentTime;

        const oscMain = audioCtx.createOscillator();
        const oscHarmonic = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const gain = audioCtx.createGain();

        oscMain.type = 'sine';
        oscHarmonic.type = 'triangle';
        oscMain.frequency.setValueAtTime(freq, now);
        oscHarmonic.frequency.setValueAtTime(freq * 2, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1600, now);
        filter.frequency.exponentialRampToValueAtTime(480, now + duration);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(volume, now + 0.025);
        gain.gain.exponentialRampToValueAtTime(volume * 0.35, now + 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.4);

        const harmonicGain = audioCtx.createGain();
        harmonicGain.gain.value = 0.22;

        oscMain.connect(filter);
        oscHarmonic.connect(harmonicGain);
        harmonicGain.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);

        oscMain.start(now);
        oscHarmonic.start(now);
        oscMain.stop(now + duration + 0.45);
        oscHarmonic.stop(now + duration + 0.45);
    }

    function startTanpuraDrone() {
        if (!audioCtx || droneNodes.length > 0) return;
        const now = audioCtx.currentTime;
        const droneFreqs = [130.81, 196.00, 261.63]; // C3, G3, C4

        const droneMaster = audioCtx.createGain();
        droneMaster.gain.setValueAtTime(0.0001, now);
        droneMaster.gain.linearRampToValueAtTime(0.035, now + 2.2);
        droneMaster.connect(audioCtx.destination);

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 420;
        filter.connect(droneMaster);

        droneFreqs.forEach((f, idx) => {
            const osc = audioCtx.createOscillator();
            osc.type = idx === 1 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(f, now);

            const oscGain = audioCtx.createGain();
            oscGain.gain.value = idx === 0 ? 0.45 : 0.25;

            osc.connect(oscGain);
            oscGain.connect(filter);
            osc.start(now);
            droneNodes.push({ osc, oscGain });
        });

        droneNodes.push({ master: droneMaster });
    }

    function stopTanpuraDrone() {
        if (!audioCtx || droneNodes.length === 0) return;
        const now = audioCtx.currentTime;
        droneNodes.forEach((node) => {
            try {
                if (node.master) {
                    node.master.gain.cancelScheduledValues(now);
                    node.master.gain.linearRampToValueAtTime(0.0001, now + 0.5);
                }
                if (node.osc) {
                    node.osc.stop(now + 0.6);
                }
            } catch (e) { /* ignore */ }
        });
        droneNodes = [];
    }

    function scheduleNextNote() {
        if (!isAudioPlaying) return;
        const step = MELODY_PATTERN[stepIndex];
        if (step.freq) {
            playHarpChime(step.freq, step.dur * 1.15, step.vol);
        }
        stepIndex = (stepIndex + 1) % MELODY_PATTERN.length;
        melodyTimer = setTimeout(scheduleNextNote, step.dur * 680);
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

        if (musicToggleBtn) {
            musicToggleBtn.classList.add('playing');
        }
        if (audioTooltip) {
            audioTooltip.textContent = getTranslation('tooltipMute');
        }

        startTanpuraDrone();
        stepIndex = 0;
        scheduleNextNote();
    }

    function stopMusic() {
        if (!isAudioPlaying) return;
        isAudioPlaying = false;
        clearTimeout(melodyTimer);
        stopTanpuraDrone();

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

    // --- 3. Envelope Open & Celebration Sequence ---
    let isOpened = false;

    function openEnvelope(e) {
        if (e) e.stopPropagation();
        if (isOpened) return;
        isOpened = true;

        if (envelopeScreen) {
            envelopeScreen.classList.add('opening');
        }

        setTimeout(() => {
            startMusic();
            if (window._triggerBlessingBlast) {
                window._triggerBlessingBlast(window.innerWidth / 2, window.innerHeight / 2, 180);
            }
        }, 520);

        setTimeout(() => {
            if (envelopeScreen) envelopeScreen.classList.add('opened');
            if (invitationContent) invitationContent.classList.add('revealed');
        }, 920);
    }

    if (envelopeClicker) envelopeClicker.addEventListener('click', openEnvelope);
    if (sealTrigger) sealTrigger.addEventListener('click', openEnvelope);

    // --- 4. Live Countdown Timer ---
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const countdownTitleEl = document.querySelector('.countdown-title');

    function updateCountdown() {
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

    // --- 5. Interactive Blessing Showers ---
    if (showerBlessingsBtn) {
        showerBlessingsBtn.addEventListener('click', (e) => {
            if (!window._triggerBlessingBlast) return;
            const rect = e.currentTarget.getBoundingClientRect();
            window._triggerBlessingBlast(rect.left + rect.width / 2, rect.top, 140);
        });
    }

    if (cradleFrame) {
        cradleFrame.addEventListener('click', (e) => {
            if (!window._triggerBlessingBlast) return;
            const rect = e.currentTarget.getBoundingClientRect();
            window._triggerBlessingBlast(rect.left + rect.width / 2, rect.top + rect.height / 2, 110);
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
            envelopeAction: 'Tap Seal to Open Invitation',
            cardSalutation: 'With Immense Joy & Gratitude',
            cardTitle: 'Noolkettu & Naming Ceremony',
            ribbonBadge: 'Celebrating Our Little Prince',
            introMessage: '"With hearts full of love, we invite you to bless our little bundle of joy as he receives his sacred first thread and his cherished name."',
            parentsLabel: 'Beloved Baby Boy of',
            parentsNames: 'Adwaitha Sunilkumar & Manoj Mohan',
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
            envelopeAction: 'ക്ഷണക്കത്ത് തുറക്കാൻ ഇവിടെ അമർത്തുക',
            cardSalutation: 'ഹൃദയം നിറഞ്ഞ സന്തോഷത്തോടെ',
            cardTitle: 'നൂലുകെട്ടും പേരിടൽ ചടങ്ങും',
            ribbonBadge: 'ഞങ്ങളുടെ കുഞ്ഞു രാജകുമാരനെ അനുഗ്രഹിക്കാൻ',
            introMessage: '"ഞങ്ങളുടെ പ്രിയപ്പെട്ട കുഞ്ഞിന്റെ നൂലുകെട്ടിന്റെയും പേരിടൽ ചടങ്ങിന്റെയും മംഗളകരമായ നിമിഷങ്ങളിൽ പങ്കുചേരാനും കുഞ്ഞിനെ അനുഗ്രഹിക്കാനും സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു."',
            parentsLabel: 'മാതാപിതാക്കൾ',
            parentsNames: 'അദ്വൈത സുനിൽകുമാർ & മനോജ് മോഹൻ',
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
