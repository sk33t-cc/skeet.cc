* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  font-size: 18px;
}

body {
  font-family: 'Segoe UI', Inter, sans-serif;
  background: #0E0E12;
  color: #E5E7EB;
  overflow-x: hidden;
  position: relative;
  font-size: 18px;
  line-height: 1.6;
}

.bg-glow {
  position: fixed;
  border-radius: 50%;
  filter: blur(120px);
  pointer-events: none;
  z-index: -2;
  opacity: 0.55;
  animation: floatGlow 12s ease-in-out infinite alternate;
}

.bg-glow-1 {
  top: -250px;
  left: 50%;
  transform: translateX(-50%);
  width: 900px;
  height: 900px;
  background: radial-gradient(circle, rgba(192,132,252,0.45), rgba(244,114,182,0.2) 50%, transparent 70%);
}

.bg-glow-2 {
  bottom: -300px;
  right: -200px;
  width: 700px;
  height: 700px;
  background: radial-gradient(circle, rgba(244,114,182,0.35), rgba(167,139,250,0.15) 50%, transparent 70%);
  animation-delay: -6s;
}

@keyframes floatGlow {
  0% { transform: translate(0, 0) scale(1); }
  100% { transform: translate(0, 30px) scale(1.08); }
}

#particles {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}

.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Hero */
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  padding: 60px 20px 110px;
  gap: 28px;
  text-align: center;
}

.hero-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  margin-bottom: 14px;
}

.hero-emblem {
  width: 120px;
  height: 120px;
  filter: drop-shadow(0 0 24px rgba(192,132,252,0.6));
  animation: floatLogo 4s ease-in-out infinite, emblemFloat3D 8s ease-in-out infinite;
}

.hero-wordmark {
  width: clamp(300px, 42vw, 480px);
  height: auto;
  filter: drop-shadow(0 0 18px rgba(244,114,182,0.4));
  animation: wordmarkFloat3D 9s ease-in-out infinite;
}

@keyframes floatLogo {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes emblemFloat3D {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  25% { transform: translateY(-6px) rotate(-1.5deg); }
  50% { transform: translateY(-10px) rotate(0deg); }
  75% { transform: translateY(-6px) rotate(1.5deg); }
}

@keyframes wordmarkFloat3D {
  0%, 100% { transform: translateY(0) rotateY(0deg); }
  50% { transform: translateY(-8px) rotateY(6deg); }
}

.hero-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 28px;
  text-align: center;
  width: 100%;
}

.hero-title {
  font-size: clamp(52px, 9vw, 120px);
  font-weight: 800;
  letter-spacing: -2px;
  line-height: 1.05;
  background: linear-gradient(90deg, #C084FC, #A78BFA, #F472B6);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 6s ease infinite;
  text-align: center;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.hero-sub {
  font-size: clamp(18px, 2.4vw, 24px);
  color: #9CA3AF;
  max-width: 760px;
  margin: 0 auto;
}

/* Кнопка */
.glass-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  padding: 22px 54px;
  font-size: 22px;
  font-weight: 700;
  color: #F5F3FF;
  border: 1px solid rgba(192,132,252,0.35);
  border-radius: 999px;
  background: rgba(20, 20, 28, 0.55);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  box-shadow:
    0 8px 32px rgba(0,0,0,0.45),
    inset 0 1px 0 rgba(255,255,255,0.18);
  cursor: pointer;
  overflow: hidden;
  will-change: transform;
  transform-style: preserve-3d;
  transition: box-shadow 0.25s ease, border-color 0.25s ease, background 0.25s ease;
}

.glass-btn .btn-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, rgba(192,132,252,0.25), transparent 70%);
  opacity: 0.15;
  transition: opacity 0.35s ease;
  pointer-events: none;
  z-index: 0;
  animation: btnBreath 3s ease-in-out infinite;
}

.glass-btn:hover .btn-glow {
  opacity: 1;
}

@keyframes btnBreath {
  0%, 100% { opacity: 0.15; }
  50% { opacity: 0.35; }
}

.glass-btn .btn-text {
  position: relative;
  z-index: 1;
}

.glass-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -70%;
  width: 40%;
  height: 100%;
  background: linear-gradient(120deg, transparent, rgba(255,255,255,0.18), transparent);
  transform: skewX(-20deg);
  transition: left 0.55s ease, opacity 0.3s ease;
  z-index: 2;
  opacity: 0;
}

.glass-btn:hover::before {
  left: 140%;
  opacity: 1;
}

.glass-btn:hover {
  background: rgba(28, 28, 38, 0.7);
  border-color: rgba(192,132,252,0.7);
  box-shadow:
    0 14px 44px rgba(0,0,0,0.5),
    0 0 28px rgba(192,132,252,0.35),
    inset 0 1px 0 rgba(255,255,255,0.25);
}

.glass-btn:active {
  box-shadow:
    0 8px 24px rgba(0,0,0,0.45),
    0 0 18px rgba(192,132,252,0.25),
    inset 0 1px 0 rgba(255,255,255,0.2);
}

.glass-btn:focus-visible {
  outline: none;
  border-color: rgba(244,114,182,0.8);
  box-shadow:
    0 0 0 3px rgba(244,114,182,0.25),
    0 12px 36px rgba(0,0,0,0.5);
}

/* Статы */
.hero-stats {
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  margin: 8px auto 0;
  width: 100%;
}

.hero-stats .stat {
  font-size: 16px;
  color: #9CA3AF;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-width: 90px;
}

.hero-stats .stat span {
  font-size: 28px;
  font-weight: 800;
  background: linear-gradient(90deg, #C084FC, #F472B6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.scroll-hint {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 28px;
  height: 28px;
  color: #6B7280;
  animation: bounce 2s infinite;
}

.scroll-hint svg {
  width: 100%;
  height: 100%;
  display: block;
}

@keyframes bounce {
  0%, 100% { transform: translate(-50%, 0); }
  50% { transform: translate(-50%, 8px); }
}

.section-title {
  font-size: clamp(40px, 6vw, 72px);
  font-weight: 800;
  background: linear-gradient(90deg, #C084FC, #F472B6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: center;
}

.section-sub {
  font-size: 20px;
  color: #9CA3AF;
  max-width: 720px;
  text-align: center;
  margin: -20px auto 0;
}

/* Steps */
.steps {
  padding: 120px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
}

.step-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 28px;
  max-width: 1100px;
  width: 100%;
}

.step-card {
  padding: 36px;
  border-radius: 24px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  backdrop-filter: blur(14px);
  text-align: center;
  will-change: transform;
  transform-style: preserve-3d;
  transition: box-shadow 0.3s ease, border-color 0.3s ease;
}

.step-card:hover {
  border-color: rgba(192,132,252,0.5);
  box-shadow: 0 12px 36px rgba(192,132,252,0.2);
}

.step-num {
  font-size: 44px;
  font-weight: 900;
  background: linear-gradient(90deg, #C084FC, #F472B6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 12px;
}

.step-card h3 {
  font-size: 24px;
  margin-bottom: 10px;
}

.step-card p {
  font-size: 18px;
  color: #9CA3AF;
}

/* Features */
.features {
  padding: 120px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 28px;
  max-width: 1200px;
  width: 100%;
}

.feature-card {
  padding: 36px;
  border-radius: 24px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  backdrop-filter: blur(14px);
  box-shadow: 0 8px 32px rgba(0,0,0,0.35);
  text-align: center;
  will-change: transform;
  transform-style: preserve-3d;
  transition: box-shadow 0.3s ease, border-color 0.3s ease;
}

.feature-card:hover {
  border-color: rgba(192,132,252,0.5);
  box-shadow: 0 16px 48px rgba(192,132,252,0.25);
}

.feature-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 18px;
  background: linear-gradient(135deg, rgba(192,132,252,0.35), rgba(244,114,182,0.35));
  border: 1px solid rgba(255,255,255,0.18);
  box-shadow: 0 0 24px rgba(192,132,252,0.35);
  animation: iconPulse 3s ease-in-out infinite;
  transition: transform 0.3s ease;
}

@keyframes iconPulse {
  0%, 100% { box-shadow: 0 0 24px rgba(192,132,252,0.35); }
  50% { box-shadow: 0 0 38px rgba(192,132,252,0.6); }
}

.feature-icon svg {
  width: 32px;
  height: 32px;
  color: #F5F3FF;
}

.feature-card h3 {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 12px;
  color: #F3F4F6;
}

.feature-card p {
  font-size: 18px;
  color: #9CA3AF;
  line-height: 1.55;
}

/* Banner */
.banner {
  padding: 100px 20px;
  display: flex;
  justify-content: center;
}

.banner-inner {
  max-width: 1000px;
  width: 100%;
  padding: 60px 40px;
  border-radius: 32px;
  text-align: center;
  background: linear-gradient(135deg, rgba(192,132,252,0.14), rgba(244,114,182,0.1));
  border: 1px solid rgba(255,255,255,0.14);
  backdrop-filter: blur(18px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.45);
  animation: bannerPulse 5s ease-in-out infinite, bannerSway 9s ease-in-out infinite;
}

@keyframes bannerPulse {
  0%, 100% { box-shadow: 0 20px 60px rgba(0,0,0,0.45); }
  50% { box-shadow: 0 20px 80px rgba(192,132,252,0.25); }
}

@keyframes bannerSway {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(0.4deg); }
}

.banner-inner h2 {
  font-size: clamp(32px, 5vw, 56px);
  font-weight: 800;
  margin-bottom: 16px;
  background: linear-gradient(90deg, #C084FC, #F472B6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.banner-inner p {
  font-size: 20px;
  color: #D1D5DB;
}

/* Modules */
.modules {
  padding: 120px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
}

.module-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
  max-width: 1000px;
  width: 100%;
}

.module-card {
  padding: 18px 22px;
  text-align: center;
  font-weight: 600;
  font-size: 18px;
  color: #E5E7EB;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  will-change: transform;
  transform-style: preserve-3d;
  transition: box-shadow 0.25s ease, border-color 0.25s ease;
}

.module-card:hover {
  border-color: rgba(192,132,252,0.6);
  box-shadow: 0 8px 24px rgba(192,132,252,0.25);
}

/* Compare */
.compare {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 20px;
  gap: 24px;
  text-align: center;
}

.compare-title {
  font-size: clamp(36px, 5vw, 64px);
  font-weight: 800;
  background: linear-gradient(90deg, #C084FC, #F472B6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: center;
}

.compare-sub {
  font-size: 20px;
  color: #9CA3AF;
  margin-bottom: 20px;
}

.compare-slider {
  position: relative;
  width: min(1200px, 94vw);
  aspect-ratio: 16 / 9;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.15);
  box-shadow: 0 20px 60px rgba(0,0,0,0.6);
  user-select: none;
  cursor: default;
  background: #0E0E12;
}

.compare-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}

.compare-overlay {
  position: absolute;
  inset: 0;
  width: 50%;
  overflow: hidden;
  border-right: 2px solid rgba(255,255,255,0.6);
  pointer-events: none;
}

.compare-overlay .compare-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
}

.compare-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 6px;
  transform: translateX(-50%);
  z-index: 10;
  cursor: ew-resize;
  touch-action: none;
}

.handle-line {
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, #C084FC, #F472B6);
  box-shadow: 0 0 20px rgba(192,132,252,0.8);
}

.handle-grip {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(14,14,18,0.9);
  border: 2px solid rgba(192,132,252,0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: 0 0 24px rgba(192,132,252,0.7);
  pointer-events: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.handle-grip svg {
  width: 24px;
  height: 24px;
  display: block;
}

.compare-handle:hover .handle-grip,
.compare-handle.dragging .handle-grip {
  transform: translate(-50%, -50%) scale(1.12);
  box-shadow: 0 0 36px rgba(192,132,252,0.95);
}

/* FAQ */
.faq {
  padding: 120px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
}

.faq-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  max-width: 1100px;
  width: 100%;
}

.faq-item {
  padding: 28px;
  border-radius: 20px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  backdrop-filter: blur(10px);
  will-change: transform;
  transform-style: preserve-3d;
  transition: border-color 0.25s ease;
}

.faq-item:hover {
  border-color: rgba(192,132,252,0.4);
}

.faq-item h3 {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 10px;
  color: #F3F4F6;
}

.faq-item p {
  font-size: 18px;
  color: #9CA3AF;
  line-height: 1.55;
}

/* Footer */
.footer {
  padding: 100px 20px 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  border-top: 1px solid rgba(255,255,255,0.08);
  margin-top: 40px;
}

.footer-inner {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 48px;
  max-width: 1100px;
  width: 100%;
}

.footer-block {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.footer-title {
  font-size: 24px;
  font-weight: 800;
  background: linear-gradient(90deg, #C084FC, #F472B6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 14px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  color: #E5E7EB;
  text-decoration: none;
  font-size: 16px;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  will-change: transform;
}

.contact-item:hover {
  transform: translateX(6px);
  border-color: rgba(192,132,252,0.6);
  box-shadow: 0 8px 24px rgba(192,132,252,0.2);
}

.contact-icon {
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: linear-gradient(135deg, rgba(192,132,252,0.35), rgba(244,114,182,0.35));
  border: 1px solid rgba(255,255,255,0.18);
  color: #F5F3FF;
  flex-shrink: 0;
}

.contact-icon svg {
  width: 18px;
  height: 18px;
}

.contact-text {
  font-weight: 600;
  word-break: break-all;
}

.contact-copy {
  cursor: pointer;
  font-family: inherit;
  width: 100%;
  text-align: left;
}

.contact-copy.copied {
  border-color: rgba(244,114,182,0.9);
  box-shadow: 0 0 24px rgba(244,114,182,0.45);
}

.contact-copy.copied .contact-text::after {
  content: ' — Copied!';
  color: #F472B6;
  font-weight: 700;
}

.credits-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.credit-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 16px;
  border-radius: 14px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  will-change: transform;
}

.credit-item:hover {
  transform: translateY(-4px);
  border-color: rgba(192,132,252,0.6);
  box-shadow: 0 8px 24px rgba(192,132,252,0.2);
}

.credit-name {
  font-size: 18px;
  font-weight: 700;
  background: linear-gradient(90deg, #C084FC, #F472B6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.credit-roles {
  font-size: 14px;
  color: #9CA3AF;
}

.footer-bottom {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: #6B7280;
  padding-top: 24px;
  border-top: 1px solid rgba(255,255,255,0.06);
  width: 100%;
  max-width: 1100px;
  justify-content: center;
  flex-wrap: wrap;
}

.footer-sep {
  color: #4B5563;
}

/* Космос и эффекты */
.cursor-glow {
  position: fixed;
  top: 0;
  left: 0;
  width: 90px;
  height: 90px;
  margin: -45px 0 0 -45px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(192,132,252,0.12), transparent 70%);
  pointer-events: none;
  z-index: 0;
  mix-blend-mode: screen;
  transition: transform 0.05s linear;
}

.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  width: 0;
  background: linear-gradient(90deg, #C084FC, #F472B6);
  box-shadow: 0 0 12px rgba(192,132,252,0.8);
  z-index: 999;
}

.click-spark {
  position: fixed;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #F472B6;
  pointer-events: none;
  z-index: 999;
  animation: sparkOut 0.55s ease-out forwards;
}

@keyframes sparkOut {
  0% { opacity: 1; transform: translate(0, 0) scale(1); }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(0.3); }
}

body::after {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  background:
    radial-gradient(circle at 50% 35%, transparent 50%, rgba(0,0,0,0.55) 100%),
    radial-gradient(circle at 20% 80%, rgba(120, 60, 200, 0.08), transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(244, 114, 182, 0.06), transparent 50%);
}
