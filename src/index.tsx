import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>株式会社れーゔ | 人の人生を担える会社へ</title>
  <meta name="description" content="株式会社れーゔ（RÊVE）は、解体事業・イベント催事事業・アウトソーシング事業・SES事業を展開。仕事を通じて人々の人生に新たな選択肢と可能性を提供します。" />
  <meta name="keywords" content="株式会社れーゔ,REVE,解体,イベント,アウトソーシング,SES,人材,新宿" />
  <meta property="og:title" content="株式会社れーゔ | 人の人生を担える会社へ" />
  <meta property="og:description" content="解体事業・イベント催事事業・アウトソーシング事業・SES事業を展開する総合人材サービス企業。" />
  <meta property="og:type" content="website" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;400;500;600;700;900&family=Noto+Sans+JP:wght@300;400;500;700&family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300&display=swap" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
  <style>
/* ============================================================
   株式会社れーゔ — Corporate Website
   Design: White base + warm gradient (orange→brown)
   Font: Noto Serif JP + Montserrat
   ============================================================ */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --white:       #FFFFFF;
  --bg-beige:    #FAF6F0;
  --bg-band:     #F2EBDC;
  --bg-dark:     #2A1F17;
  --orb-yellow:  #FDE78A;
  --orange:      #E78F59;
  --orange-dark: #D4783A;
  --brown:       #AF5D36;
  --text-dark:   #1A1008;
  --text-mid:    #6B5040;
  --text-light:  #A08070;
  --border:      #E8DDD0;
  --grad:        linear-gradient(135deg, #E78F59 0%, #D4783A 45%, #AF5D36 100%);
  --grad-soft:   linear-gradient(135deg, rgba(231,143,89,0.10) 0%, rgba(175,93,54,0.05) 100%);
  --grad-text:   linear-gradient(135deg, #E78F59 0%, #AF5D36 100%);
  --font-serif:  'Noto Serif JP', serif;
  --font-sans:   'Noto Sans JP', sans-serif;
  --font-en:     'Montserrat', sans-serif;
  --radius:      20px;
  --radius-sm:   12px;
  --radius-lg:   32px;
  --shadow:      0 4px 32px rgba(26,16,8,0.08);
  --shadow-lg:   0 16px 72px rgba(26,16,8,0.14);
  --shadow-card: 0 2px 20px rgba(26,16,8,0.07);
  --trans:       0.38s cubic-bezier(0.4,0,0.2,1);
  --trans-fast:  0.22s cubic-bezier(0.4,0,0.2,1);
}

html { scroll-behavior: smooth; font-size: 16px; }
body { font-family: var(--font-sans); background: var(--white); color: var(--text-dark); line-height: 1.75; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
ul { list-style: none; }
.container { max-width: 1180px; margin: 0 auto; padding: 0 48px; }
.section { padding: 120px 0; }

/* ── Gradient Text ── */
.g-text {
  background: var(--grad-text);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ── Section Labels ── */
.s-label {
  font-family: var(--font-en);
  font-size: 10px; font-weight: 700; letter-spacing: 0.42em; text-transform: uppercase;
  color: var(--orange); display: flex; align-items: center; gap: 12px; margin-bottom: 18px;
}
.s-label::before {
  content: '';
  display: block; width: 28px; height: 2px;
  background: var(--grad); border-radius: 2px; flex-shrink: 0;
}

.s-title {
  font-family: var(--font-serif);
  font-size: clamp(28px, 3.8vw, 44px);
  font-weight: 700; line-height: 1.3;
  letter-spacing: 0.04em; color: var(--text-dark);
  margin-bottom: 20px;
}
.s-title.center { text-align: center; }
.s-desc {
  font-size: 15px; color: var(--text-mid);
  line-height: 2; text-align: center;
  max-width: 620px; margin: 0 auto 72px;
}

.divider {
  width: 44px; height: 2px;
  background: var(--grad); border-radius: 2px;
  margin: 20px 0 36px;
}
.divider.center { margin: 20px auto 36px; }

/* ── Buttons ── */
.btn {
  display: inline-flex; align-items: center; gap: 9px;
  padding: 14px 38px; border-radius: 50px;
  font-family: var(--font-sans);
  font-size: 14px; font-weight: 600; letter-spacing: 0.05em;
  transition: var(--trans); cursor: pointer; border: none;
  white-space: nowrap;
}
.btn-grad {
  background: var(--grad); color: var(--white);
  box-shadow: 0 8px 32px rgba(231,143,89,0.42);
}
.btn-grad:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 44px rgba(231,143,89,0.58);
}
.btn-outline {
  background: transparent; color: var(--text-dark);
  border: 1.5px solid var(--border);
}
.btn-outline:hover {
  border-color: var(--orange); color: var(--orange);
  background: rgba(231,143,89,0.05);
}
.btn-white {
  background: var(--white); color: var(--text-dark);
  box-shadow: 0 4px 24px rgba(0,0,0,0.14);
}
.btn-white:hover { transform: translateY(-2px); box-shadow: 0 10px 36px rgba(0,0,0,0.2); }
.btn-ghost {
  background: rgba(255,255,255,0.12);
  color: var(--white);
  border: 1.5px solid rgba(255,255,255,0.3);
  backdrop-filter: blur(8px);
}
.btn-ghost:hover { background: rgba(255,255,255,0.2); border-color: rgba(255,255,255,0.5); }
.btn-full { width: 100%; justify-content: center; }
.btn-lg { padding: 17px 48px; font-size: 15px; }

/* ── Reveal animation ── */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.75s ease, transform 0.75s ease;
}
.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

/* ===================================================
   HEADER
   =================================================== */
.header {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  transition: background var(--trans), box-shadow var(--trans), backdrop-filter var(--trans);
}
.header.scrolled {
  background: rgba(255,255,255,0.94);
  backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
  box-shadow: 0 1px 0 var(--border), 0 2px 20px rgba(26,16,8,0.05);
}
.header-inner {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 56px;
  transition: padding var(--trans);
}
.header.scrolled .header-inner { padding: 14px 56px; }

/* Logo */
.logo { display: flex; align-items: center; gap: 12px; }
.logo-img {
  width: 44px; height: 44px;
  flex-shrink: 0;
}
.logo-img svg { width: 100%; height: 100%; }
.logo-text { display: flex; flex-direction: column; line-height: 1; }
.logo-en {
  font-family: var(--font-en); font-size: 22px; font-weight: 800;
  letter-spacing: 0.14em;
  background: var(--grad); -webkit-background-clip: text;
  -webkit-text-fill-color: transparent; background-clip: text;
}
.logo-jp {
  font-size: 9px; color: var(--text-light);
  letter-spacing: 0.16em; margin-top: 4px;
}

/* Navigation */
.nav-list { display: flex; align-items: center; gap: 40px; }
.nav-link {
  font-family: var(--font-en); font-size: 12px; font-weight: 600;
  letter-spacing: 0.14em; color: var(--text-mid);
  transition: color var(--trans-fast); position: relative;
}
.nav-link::after {
  content: ''; position: absolute; bottom: -4px; left: 0; right: 0;
  height: 2px; background: var(--grad); border-radius: 2px;
  transform: scaleX(0); transition: transform var(--trans);
  transform-origin: left;
}
.nav-link:hover { color: var(--orange); }
.nav-link:hover::after { transform: scaleX(1); }
.nav-cta {
  font-family: var(--font-en); font-size: 12px; font-weight: 700;
  letter-spacing: 0.1em; padding: 11px 26px; border-radius: 50px;
  background: var(--grad); color: var(--white);
  box-shadow: 0 4px 18px rgba(231,143,89,0.38);
  transition: var(--trans);
}
.nav-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(231,143,89,0.55);
}

/* Hamburger */
.hamburger {
  display: none; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: pointer; padding: 4px;
}
.hamburger span {
  display: block; width: 24px; height: 2px;
  background: var(--text-dark); border-radius: 2px;
  transition: var(--trans);
}
.hamburger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger.active span:nth-child(2) { opacity: 0; }
.hamburger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

.sp-nav {
  display: none; overflow: hidden; max-height: 0;
  transition: max-height 0.42s ease;
  background: rgba(255,255,255,0.97);
  backdrop-filter: blur(24px);
  border-top: 1px solid var(--border);
}
.sp-nav.open { max-height: 380px; }
.sp-nav-list { padding: 16px 28px 32px; display: flex; flex-direction: column; }
.sp-nav-link {
  font-family: var(--font-en); font-size: 14px; font-weight: 600;
  letter-spacing: 0.1em; color: var(--text-mid);
  padding: 16px 0; border-bottom: 1px solid var(--border); display: block;
}

/* ===================================================
   HERO — Full Video Section
   =================================================== */
.hero {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 600px;
  overflow: hidden;
  background: var(--bg-dark);
  display: flex; align-items: center; justify-content: center;
}

/* Background video */
.hero-video {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: center center;
  z-index: 0;
}

/* Dark overlay for text readability */
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(26,16,8,0.5) 0%,
    rgba(26,16,8,0.2) 50%,
    rgba(26,16,8,0.4) 100%
  );
  z-index: 1;
}

/* Bottom gradient to next section */
.hero-fade-bottom {
  position: absolute; bottom: 0; left: 0; right: 0; height: 160px;
  background: linear-gradient(to bottom, transparent, var(--bg-beige));
  z-index: 2; pointer-events: none;
}

/* Hero content */
.hero-content {
  position: relative; z-index: 3;
  width: 100%; max-width: 1180px;
  margin: 0 auto; padding: 0 48px;
  padding-top: 100px;
}

.hero-badge {
  display: inline-flex; align-items: center; gap: 10px;
  font-family: var(--font-en); font-size: 10px; font-weight: 600;
  letter-spacing: 0.4em; text-transform: uppercase;
  color: rgba(255,255,255,0.65);
  margin-bottom: 40px;
  opacity: 0; filter: blur(8px);
  animation: blurFadeIn 1.2s ease 0.4s forwards;
}
.hero-badge-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--orange);
  box-shadow: 0 0 12px var(--orange);
}

.hero-title {
  font-family: var(--font-serif);
  line-height: 1.22;
  letter-spacing: 0.03em;
  margin-bottom: 0;
}
.ht-line {
  display: block;
  opacity: 0; filter: blur(12px);
  animation: blurFadeIn 1.5s ease forwards;
}
.ht-line-1 { animation-delay: 0.7s; }
.ht-line-2 { animation-delay: 1.1s; }
.ht-line-3 { animation-delay: 1.5s; }

.ht-normal {
  font-size: clamp(38px, 5.8vw, 68px);
  font-weight: 400;
  color: rgba(255,255,255,0.92);
}
.ht-accent {
  font-size: clamp(48px, 7.5vw, 88px);
  font-weight: 700;
  background: linear-gradient(135deg, #FDE78A 0%, #E78F59 55%, #D4783A 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  -webkit-text-stroke: 0px transparent;
}

.hero-subline {
  margin-top: 36px;
  opacity: 0; filter: blur(8px);
  animation: blurFadeIn 1.2s ease 2.0s forwards;
}
.hero-sub-text {
  font-family: var(--font-en); font-size: 11px; font-weight: 400;
  letter-spacing: 0.32em; color: rgba(255,255,255,0.5);
  display: block; margin-bottom: 6px;
}

.hero-divider {
  width: 52px; height: 2px;
  background: linear-gradient(90deg, #E78F59, transparent);
  margin: 28px 0;
  opacity: 0;
  animation: blurFadeIn 1.0s ease 2.3s forwards;
}

.hero-btns {
  display: flex; gap: 16px; flex-wrap: wrap;
  opacity: 0; transform: translateY(20px);
  animation: slideUpFade 0.9s ease 2.5s forwards;
}

@keyframes blurFadeIn {
  from { opacity: 0; filter: blur(12px); transform: translateY(10px); }
  to   { opacity: 1; filter: blur(0);    transform: translateY(0); }
}
@keyframes slideUpFade {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Scroll indicator */
.hero-scroll {
  position: absolute; bottom: 44px; left: 50%;
  transform: translateX(-50%);
  z-index: 4; display: flex; flex-direction: column;
  align-items: center; gap: 10px;
  opacity: 0;
  animation: slideUpFade 0.8s ease 3.0s forwards;
}
.hero-scroll-label {
  font-family: var(--font-en); font-size: 9px; font-weight: 600;
  letter-spacing: 0.38em; color: rgba(255,255,255,0.4);
}
.hero-scroll-line {
  width: 1px; height: 52px;
  background: linear-gradient(to bottom, rgba(231,143,89,0.8), transparent);
  animation: scrollPulse 2.4s ease infinite;
}
@keyframes scrollPulse {
  0%, 100% { opacity: 1; transform: scaleY(1); transform-origin: top; }
  50% { opacity: 0.35; transform: scaleY(0.55); transform-origin: top; }
}

/* Video replay button */
.hero-replay {
  position: absolute; bottom: 44px; right: 56px; z-index: 4;
  display: flex; align-items: center; gap: 8px;
  font-family: var(--font-en); font-size: 10px; font-weight: 600;
  letter-spacing: 0.22em; color: rgba(255,255,255,0.4);
  background: none; border: none; cursor: pointer;
  transition: color var(--trans-fast);
  opacity: 0;
  animation: slideUpFade 0.8s ease 3.2s forwards;
}
.hero-replay:hover { color: rgba(255,255,255,0.75); }
.hero-replay i { font-size: 14px; }

/* ===================================================
   TICKER
   =================================================== */
.ticker-wrap {
  background: var(--bg-band); overflow: hidden;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 14px 0;
}
.ticker {
  display: flex; gap: 48px;
  white-space: nowrap;
  animation: ticker 32s linear infinite;
  width: max-content;
}
.ticker span {
  font-family: var(--font-sans); font-size: 13px;
  font-weight: 400; color: var(--text-mid);
  letter-spacing: 0.06em;
}
.ticker-sep { color: var(--orange) !important; font-size: 10px !important; }
@keyframes ticker {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* ===================================================
   ABOUT
   =================================================== */
.about { background: var(--bg-beige); position: relative; overflow: hidden; }
.about::before {
  content: ''; position: absolute;
  top: -240px; right: -240px;
  width: 680px; height: 680px; border-radius: 50%;
  background: radial-gradient(circle, rgba(253,231,138,0.28) 0%, transparent 65%);
  pointer-events: none;
}
.about::after {
  content: ''; position: absolute;
  bottom: -200px; left: -200px;
  width: 500px; height: 500px; border-radius: 50%;
  background: radial-gradient(circle, rgba(231,143,89,0.10) 0%, transparent 65%);
  pointer-events: none;
}

.about-grid {
  display: grid; grid-template-columns: 1.1fr 0.9fr;
  gap: 88px; align-items: center;
}

.about-tag {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(231,143,89,0.1); color: var(--orange);
  padding: 6px 14px; border-radius: 50px;
  font-family: var(--font-en); font-size: 11px;
  font-weight: 700; letter-spacing: 0.2em;
  border: 1px solid rgba(231,143,89,0.2);
  margin-bottom: 28px;
}

.about-lead {
  font-family: var(--font-serif); font-size: 15.5px;
  color: var(--text-mid); line-height: 2.2;
  margin-bottom: 22px;
}
.about-reve {
  font-size: 14px; color: var(--text-light);
  line-height: 2.05; margin-bottom: 40px;
}
.about-reve strong { color: var(--orange); font-weight: 700; }

/* Right: Vision cards */
.vision-list { display: flex; flex-direction: column; gap: 18px; }
.vision-card {
  background: var(--white);
  border-radius: var(--radius-sm);
  padding: 24px 26px;
  display: flex; align-items: flex-start; gap: 18px;
  border: 1px solid var(--border);
  box-shadow: var(--shadow-card);
  transition: var(--trans);
}
.vision-card:hover {
  box-shadow: var(--shadow);
  transform: translateY(-4px);
  border-color: rgba(231,143,89,0.28);
}
.vision-icon {
  width: 46px; height: 46px; border-radius: 11px;
  background: var(--grad);
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; color: var(--white); flex-shrink: 0;
  box-shadow: 0 6px 20px rgba(231,143,89,0.38);
}
.vision-card h3 {
  font-family: var(--font-serif); font-size: 15px;
  font-weight: 700; margin-bottom: 6px;
}
.vision-card p {
  font-size: 13px; color: var(--text-light); line-height: 1.8;
}

/* ===================================================
   STATS BAR
   =================================================== */
.stats-bar {
  background: var(--bg-dark);
  padding: 72px 0;
  position: relative; overflow: hidden;
}
.stats-bar::before {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(231,143,89,0.06) 0%, transparent 60%);
  pointer-events: none;
}
.stats-grid {
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 0; border-left: 1px solid rgba(255,255,255,0.08);
}
.stat-item {
  padding: 24px 40px;
  border-right: 1px solid rgba(255,255,255,0.08);
  text-align: center;
}
.stat-num {
  font-family: var(--font-en); font-size: 44px; font-weight: 800;
  line-height: 1;
  background: linear-gradient(135deg, #FDE78A 0%, #E78F59 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 12px;
}
.stat-num sup {
  font-size: 22px; font-weight: 700;
  vertical-align: super; line-height: 0;
}
.stat-unit {
  display: inline;
  font-size: 20px; font-weight: 700;
}
.stat-label {
  font-family: var(--font-sans); font-size: 13px;
  color: rgba(255,255,255,0.45); letter-spacing: 0.08em;
  line-height: 1.6;
}

/* ===================================================
   SERVICE OVERVIEW
   =================================================== */
.service { background: var(--white); }

.service-grid {
  display: grid; grid-template-columns: repeat(2, 1fr);
  gap: 28px;
}

.scard {
  border-radius: var(--radius); border: 1px solid var(--border);
  background: var(--white); overflow: hidden;
  transition: var(--trans);
  box-shadow: var(--shadow-card);
}
.scard:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
  border-color: rgba(231,143,89,0.28);
}

.scard-top {
  padding: 36px 32px 28px;
  background: linear-gradient(145deg, var(--bg-beige) 0%, var(--bg-band) 100%);
  border-bottom: 1px solid var(--border);
  position: relative;
}
.scard-top::after {
  content: ''; position: absolute; bottom: 0; left: 0; right: 0;
  height: 3px; background: var(--grad);
}
.scard-num {
  font-family: var(--font-en); font-size: 11px; font-weight: 600;
  letter-spacing: 0.25em; color: var(--text-light); margin-bottom: 16px;
}
.scard-icon {
  width: 56px; height: 56px; border-radius: 14px;
  background: var(--grad);
  display: flex; align-items: center; justify-content: center;
  font-size: 22px; color: var(--white);
  margin-bottom: 18px;
  box-shadow: 0 8px 24px rgba(231,143,89,0.42);
}
.scard-en {
  font-family: var(--font-en); font-size: 10px; font-weight: 500;
  letter-spacing: 0.14em; color: var(--text-light); margin-bottom: 6px;
}
.scard-name {
  font-family: var(--font-serif); font-size: 23px;
  font-weight: 700; color: var(--text-dark);
}

.scard-body { padding: 28px 32px 32px; }
.scard-lead {
  font-size: 14px; color: var(--text-mid);
  line-height: 2; margin-bottom: 22px;
}
.scard-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.scard-tags span {
  font-size: 11px; font-weight: 600;
  padding: 5px 13px; border-radius: 50px;
  background: var(--grad-soft); color: var(--orange);
  border: 1px solid rgba(231,143,89,0.2);
}

/* ===================================================
   SERVICE DETAIL
   =================================================== */
.sdetail-section { padding: 88px 0; }
.sdetail-section:nth-child(odd)  { background: var(--white); }
.sdetail-section:nth-child(even) { background: var(--bg-beige); }

.sdetail-inner {
  display: grid; grid-template-columns: 1fr 1.35fr;
  gap: 80px; align-items: start;
}
.sdetail-inner.rev { direction: rtl; }
.sdetail-inner.rev > * { direction: ltr; }

.sdetail-bignum {
  font-family: var(--font-en); font-size: 100px; font-weight: 900;
  line-height: 1;
  background: var(--grad);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
  opacity: 0.1; margin-bottom: -20px;
  letter-spacing: -0.02em;
}
.sdetail-title {
  font-family: var(--font-serif); font-size: 28px;
  font-weight: 700; margin-bottom: 14px;
}
.sdetail-desc {
  font-size: 14.5px; color: var(--text-mid); line-height: 2.1;
}

.sdetail-block-title {
  font-family: var(--font-en); font-size: 11px; font-weight: 700;
  letter-spacing: 0.25em; color: var(--orange);
  margin-bottom: 16px; text-transform: uppercase;
}
.sdetail-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 28px; }
.sdetail-list li {
  display: flex; align-items: flex-start; gap: 12px;
  font-size: 14px; color: var(--text-mid); line-height: 1.7;
}
.sdetail-list li i { color: var(--orange); font-size: 12px; flex-shrink: 0; margin-top: 4px; }

.achievements {
  background: var(--white);
  border-radius: var(--radius-sm);
  padding: 22px 26px;
  border: 1px solid var(--border);
  box-shadow: var(--shadow-card);
}
.sdetail-section:nth-child(even) .achievements { background: var(--white); }
.ach-title {
  font-family: var(--font-en); font-size: 10px; font-weight: 700;
  letter-spacing: 0.28em; color: var(--text-light);
  margin-bottom: 14px; text-transform: uppercase;
}
.ach-item {
  display: flex; align-items: flex-start; gap: 12px;
  font-size: 13.5px; color: var(--text-dark);
  padding: 9px 0; border-bottom: 1px solid var(--border);
  line-height: 1.65;
}
.ach-item:last-child { border-bottom: none; }
.ach-item::before {
  content: '✦'; color: var(--orange);
  font-size: 9px; flex-shrink: 0; margin-top: 4px;
}

/* ===================================================
   CTA BAND
   =================================================== */
.cta-band {
  background: var(--grad);
  padding: 96px 0; text-align: center;
  position: relative; overflow: hidden;
}
.cta-band::before {
  content: '';
  position: absolute; inset: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  pointer-events: none;
}
.cta-band::after {
  content: '— trust incorporated.';
  font-family: var(--font-en); font-size: 10px;
  letter-spacing: 0.32em; color: rgba(255,255,255,0.22);
  position: absolute; bottom: 24px; left: 50%;
  transform: translateX(-50%); white-space: nowrap;
}
.cta-band h2 {
  font-family: var(--font-serif);
  font-size: clamp(26px, 4vw, 42px);
  font-weight: 700; color: var(--white);
  margin-bottom: 16px; line-height: 1.45;
}
.cta-band p {
  font-size: 15px; color: rgba(255,255,255,0.80);
  margin-bottom: 44px; line-height: 1.9;
}

/* ===================================================
   COMPANY INFO
   =================================================== */
.company { background: var(--white); }
.company-grid {
  display: grid; grid-template-columns: 1fr 1.1fr;
  gap: 88px; align-items: start;
}

.co-table { width: 100%; border-collapse: collapse; margin-top: 10px; }
.co-table tr { border-bottom: 1px solid var(--border); }
.co-table tr:first-child { border-top: 1px solid var(--border); }
.co-table th {
  padding: 18px 0; width: 110px;
  font-size: 12px; font-weight: 600;
  color: var(--text-light); vertical-align: top;
  letter-spacing: 0.06em;
}
.co-table td {
  padding: 18px 0 18px 18px;
  font-size: 14px; color: var(--text-dark); line-height: 1.9;
}

.map-box {
  border-radius: var(--radius); overflow: hidden;
  height: 340px;
  background: linear-gradient(145deg, var(--bg-beige), var(--bg-band));
  border: 1px solid var(--border);
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 16px; box-shadow: var(--shadow);
}
.map-box i { font-size: 48px; color: var(--orange); opacity: 0.45; }
.map-box p { font-size: 13.5px; color: var(--text-mid); text-align: center; line-height: 1.9; }
.map-box a {
  font-size: 12px; font-weight: 600; color: var(--orange);
  padding: 9px 22px; border-radius: 50px;
  border: 1.5px solid rgba(231,143,89,0.38);
  transition: var(--trans-fast);
  display: inline-flex; align-items: center; gap: 7px;
}
.map-box a:hover { background: rgba(231,143,89,0.09); }

/* ===================================================
   CONTACT
   =================================================== */
.contact { background: var(--bg-beige); }
.contact-inner { max-width: 740px; margin: 0 auto; }

.contact-card {
  background: var(--white);
  border-radius: var(--radius);
  padding: 52px 56px;
  box-shadow: var(--shadow);
  border: 1px solid var(--border);
}

.contact-form { display: flex; flex-direction: column; gap: 22px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.form-group { display: flex; flex-direction: column; gap: 8px; }
.form-group label {
  font-size: 12px; font-weight: 600;
  color: var(--text-mid); letter-spacing: 0.05em;
}
.req { color: var(--orange); margin-left: 3px; }
.form-group input,
.form-group select,
.form-group textarea {
  background: var(--bg-beige);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 13px 18px;
  font-family: var(--font-sans); font-size: 14px;
  color: var(--text-dark);
  transition: border-color var(--trans-fast), box-shadow var(--trans-fast), background var(--trans-fast);
  outline: none; width: 100%;
}
.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--orange);
  box-shadow: 0 0 0 3px rgba(231,143,89,0.14);
  background: var(--white);
}
.form-group input::placeholder,
.form-group textarea::placeholder { color: rgba(107,80,64,0.35); }
.form-group textarea { resize: vertical; min-height: 130px; }
.form-note {
  font-size: 11px; color: var(--text-light);
  text-align: center; margin-top: 6px;
}

/* ===================================================
   FOOTER
   =================================================== */
.footer { background: var(--bg-dark); color: rgba(255,255,255,0.55); }

.footer-top {
  padding: 80px 0 60px;
  border-bottom: 1px solid rgba(255,255,255,0.07);
}
.footer-grid {
  display: grid; grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 52px;
}

/* Footer logo */
.footer-logo { margin-bottom: 20px; }
.footer-logo-mark {
  width: 38px; height: 38px;
  margin-bottom: 10px;
}
.footer-logo-mark svg { width: 100%; height: 100%; }
.footer-logo-en {
  font-family: var(--font-en); font-size: 24px; font-weight: 800;
  letter-spacing: 0.15em;
  background: var(--grad); -webkit-background-clip: text;
  -webkit-text-fill-color: transparent; background-clip: text;
}
.footer-logo-jp {
  font-size: 9px; color: rgba(255,255,255,0.28);
  letter-spacing: 0.18em; margin-top: 3px; display: block;
}
.footer-tagline {
  font-family: var(--font-serif); font-size: 13px;
  color: rgba(255,255,255,0.38); line-height: 1.95;
  margin-bottom: 18px; margin-top: 16px;
}
.footer-addr {
  font-size: 12px; color: rgba(255,255,255,0.28); line-height: 2;
}

.footer-nav h4 {
  font-family: var(--font-en); font-size: 10px; font-weight: 700;
  letter-spacing: 0.26em; color: rgba(255,255,255,0.88);
  margin-bottom: 20px; text-transform: uppercase;
}
.footer-nav ul { display: flex; flex-direction: column; gap: 12px; }
.footer-nav li a {
  font-size: 13px; color: rgba(255,255,255,0.38);
  transition: color var(--trans-fast);
}
.footer-nav li a:hover { color: var(--white); }

.footer-bottom { padding: 22px 0; }
.footer-bottom .container {
  display: flex; align-items: center;
  justify-content: space-between; gap: 16px;
}
.copyright {
  font-family: var(--font-en); font-size: 11px;
  color: rgba(255,255,255,0.2);
}
.footer-links { display: flex; gap: 22px; }
.footer-links a {
  font-size: 11px; color: rgba(255,255,255,0.2);
  transition: color var(--trans-fast);
}
.footer-links a:hover { color: rgba(255,255,255,0.5); }

/* ===================================================
   RESPONSIVE
   =================================================== */
@media (max-width: 1100px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .about-grid { grid-template-columns: 1fr; gap: 56px; }
  .company-grid { grid-template-columns: 1fr; gap: 52px; }
  .sdetail-inner, .sdetail-inner.rev {
    grid-template-columns: 1fr; direction: ltr; gap: 44px;
  }
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
}
@media (max-width: 900px) {
  .service-grid { grid-template-columns: 1fr; }
}
@media (max-width: 768px) {
  .section { padding: 80px 0; }
  .container { padding: 0 24px; }
  .header-inner { padding: 14px 22px; }
  .header.scrolled .header-inner { padding: 12px 22px; }
  .nav { display: none; }
  .hamburger { display: flex; }
  .sp-nav { display: block; }

  .hero-content { padding: 0 24px; padding-top: 120px; }
  .hero-btns { flex-direction: column; }
  .hero-btns .btn { justify-content: center; }
  .hero-replay { display: none; }

  .contact-card { padding: 36px 28px; }
  .form-row { grid-template-columns: 1fr; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .footer-grid { grid-template-columns: 1fr; gap: 32px; }
  .footer-bottom .container { flex-direction: column; text-align: center; }
  .hero-scroll { display: none; }
}
@media (max-width: 480px) {
  .sdetail-bignum { font-size: 64px; }
  .stats-grid { grid-template-columns: 1fr 1fr; }
  .stat-item { padding: 20px 20px; }
  .stat-num { font-size: 34px; }
}
  </style>
</head>
<body>

<!-- ===== HEADER ===== -->
<header id="header" class="header">
  <div class="header-inner">
    <a href="/" class="logo">
      <div class="logo-img">
        <!-- ロゴマーク: 動画から分析した4つの人型シルエット -->
        <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lgH1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#E78F59"/>
              <stop offset="100%" stop-color="#AF5D36"/>
            </linearGradient>
          </defs>
          <!-- 中央左の人 -->
          <circle cx="16" cy="11" r="5" fill="url(#lgH1)"/>
          <path d="M7 28c0-5 4-9 9-9s9 4 9 9" stroke="url(#lgH1)" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <!-- 中央右の人 -->
          <circle cx="30" cy="11" r="5" fill="url(#lgH1)" opacity="0.8"/>
          <path d="M21 28c0-5 4-9 9-9s9 4 9 9" stroke="url(#lgH1)" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.8"/>
          <!-- 下の繋がりライン -->
          <path d="M16 27.5 Q23 32 30 27.5" stroke="url(#lgH1)" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.5"/>
        </svg>
      </div>
      <div class="logo-text">
        <span class="logo-en">RÊVE</span>
        <span class="logo-jp">株式会社れーゔ</span>
      </div>
    </a>
    <nav class="nav">
      <ul class="nav-list">
        <li><a href="#about" class="nav-link">About</a></li>
        <li><a href="#service" class="nav-link">Service</a></li>
        <li><a href="#company" class="nav-link">Company</a></li>
        <li><a href="#contact" class="nav-cta">Contact</a></li>
      </ul>
    </nav>
    <button class="hamburger" id="hamburger" aria-label="メニューを開く">
      <span></span><span></span><span></span>
    </button>
  </div>
  <nav class="sp-nav" id="spNav" aria-hidden="true">
    <ul class="sp-nav-list">
      <li><a href="#about" class="sp-nav-link">About</a></li>
      <li><a href="#service" class="sp-nav-link">Service</a></li>
      <li><a href="#company" class="sp-nav-link">Company</a></li>
      <li><a href="#contact" class="sp-nav-link">Contact</a></li>
    </ul>
  </nav>
</header>

<!-- ===== HERO — 動画フルスクリーン ===== -->
<section class="hero" id="top">
  <!-- 背景動画 (れーゔ2.mp4 そのまま使用) -->
  <video
    id="heroVideo"
    class="hero-video"
    autoplay
    muted
    playsinline
    preload="auto"
  >
    <source src="/static/reve2.mp4" type="video/mp4" />
  </video>

  <!-- 文字視認性のためのオーバーレイ -->
  <div class="hero-overlay"></div>
  <!-- 下部フェード -->
  <div class="hero-fade-bottom"></div>

  <!-- テキストコンテンツ -->
  <div class="hero-content">
    <p class="hero-badge">
      <span class="hero-badge-dot"></span>
      株式会社れーゔ &nbsp;·&nbsp; RÊVE INCORPORATED
    </p>

    <h1 class="hero-title">
      <span class="ht-line ht-line-1">
        <span class="ht-normal">人の</span>
      </span>
      <span class="ht-line ht-line-2">
        <span class="ht-accent">人生</span><span class="ht-normal">を</span>
      </span>
      <span class="ht-line ht-line-3">
        <span class="ht-accent">担える</span><span class="ht-normal">会社へ。</span>
      </span>
    </h1>

    <div class="hero-subline">
      <span class="hero-sub-text">— empowering people, empowering business.</span>
      <span class="hero-sub-text">— trust incorporated.</span>
    </div>

    <div class="hero-divider"></div>

    <div class="hero-btns">
      <a href="#service" class="btn btn-grad btn-lg">
        事業内容を見る <i class="fas fa-arrow-right"></i>
      </a>
      <a href="#contact" class="btn btn-ghost btn-lg">
        お問い合わせ
      </a>
    </div>
  </div>

  <!-- スクロールインジケーター -->
  <div class="hero-scroll" aria-hidden="true">
    <span class="hero-scroll-label">Scroll</span>
    <div class="hero-scroll-line"></div>
  </div>

  <!-- 動画再生ボタン -->
  <button class="hero-replay" id="heroReplay" aria-label="動画を再生">
    <i class="fas fa-redo-alt"></i>
    <span>Replay</span>
  </button>
</section>

<!-- ===== TICKER ===== -->
<div class="ticker-wrap" aria-hidden="true">
  <div class="ticker">
    <span>解体事業</span><span class="ticker-sep">✦</span>
    <span>イベント・催事事業</span><span class="ticker-sep">✦</span>
    <span>アウトソーシング事業</span><span class="ticker-sep">✦</span>
    <span>SES事業</span><span class="ticker-sep">✦</span>
    <span>内装解体工事</span><span class="ticker-sep">✦</span>
    <span>人材キャスティング</span><span class="ticker-sep">✦</span>
    <span>IT人材育成</span><span class="ticker-sep">✦</span>
    <span>BPO / コールセンター</span><span class="ticker-sep">✦</span>
    <span>エンジニア育成・派遣</span><span class="ticker-sep">✦</span>
    <span>解体事業</span><span class="ticker-sep">✦</span>
    <span>イベント・催事事業</span><span class="ticker-sep">✦</span>
    <span>アウトソーシング事業</span><span class="ticker-sep">✦</span>
    <span>SES事業</span><span class="ticker-sep">✦</span>
    <span>内装解体工事</span><span class="ticker-sep">✦</span>
    <span>人材キャスティング</span><span class="ticker-sep">✦</span>
    <span>IT人材育成</span><span class="ticker-sep">✦</span>
    <span>BPO / コールセンター</span><span class="ticker-sep">✦</span>
    <span>エンジニア育成・派遣</span><span class="ticker-sep">✦</span>
  </div>
</div>

<!-- ===== ABOUT ===== -->
<section class="section about" id="about">
  <div class="container">
    <div class="about-grid">
      <!-- Left: テキスト -->
      <div>
        <div class="s-label reveal">About us</div>
        <h2 class="s-title reveal">私たちについて</h2>
        <div class="divider reveal"></div>
        <p class="about-lead reveal">
          株式会社れーゔは、仕事を通じて人々の人生に新たな選択肢と可能性を提供します。
          仕事は人生の大半を占める大切な要素であり、私たちは単なる雇用の仲介ではなく、
          一人ひとりが自分らしく生きるための「人生選択」を支援する存在でありたいと考えています。
        </p>
        <p class="about-reve reveal">
          <strong>「reve（れーゔ）」はフランス語で「夢」を意味します。</strong><br />
          この名前には、夢を持ち、それを実現するための挑戦を支えるという想いが込められています。
          私たちは、働く人と企業の間に真のマッチングを実現し、個々の成長、企業の発展、
          そして社会全体の活力につなげます。<br />
          れーゔは夢を描ける場所、そしてその夢を叶える場所として挑戦を続けます。
        </p>
        <a href="#service" class="btn btn-grad reveal">
          事業内容を見る <i class="fas fa-arrow-right"></i>
        </a>
      </div>
      <!-- Right: ビジョンカード -->
      <div class="vision-list">
        <div class="vision-card reveal">
          <div class="vision-icon"><i class="fas fa-star"></i></div>
          <div>
            <h3>夢を描ける場所</h3>
            <p>自分らしいキャリアを歩むための最初の一歩を、れーゔと共に踏み出せます。</p>
          </div>
        </div>
        <div class="vision-card reveal">
          <div class="vision-icon"><i class="fas fa-handshake"></i></div>
          <div>
            <h3>真のマッチング</h3>
            <p>働く人と企業の間に真のマッチングを実現。双方の成長と社会全体の活力につなげます。</p>
          </div>
        </div>
        <div class="vision-card reveal">
          <div class="vision-icon"><i class="fas fa-seedling"></i></div>
          <div>
            <h3>挑戦を支える</h3>
            <p>夢の実現に向けた挑戦を、れーゔは全力でサポート。「人生を担える会社」として共に歩みます。</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== STATS BAR ===== -->
<div class="stats-bar">
  <div class="container">
    <div class="stats-grid">
      <div class="stat-item reveal">
        <div class="stat-num">9<span class="stat-unit">+</span></div>
        <div class="stat-label">イベント主要実績<br />（東京都庁・羽田空港 等）</div>
      </div>
      <div class="stat-item reveal">
        <div class="stat-num">20<span class="stat-unit">名</span></div>
        <div class="stat-label">エンジニア育成実績<br />（6ヶ月で輩出）</div>
      </div>
      <div class="stat-item reveal">
        <div class="stat-num">4</div>
        <div class="stat-label">事業領域<br />（解体 / イベント / BPO / SES）</div>
      </div>
      <div class="stat-item reveal">
        <div class="stat-num">2024</div>
        <div class="stat-label">設立年<br />（2024年11月）</div>
      </div>
    </div>
  </div>
</div>

<!-- ===== SERVICE OVERVIEW ===== -->
<section class="section service" id="service">
  <div class="container">
    <div class="s-label reveal" style="justify-content:center">Our Service</div>
    <h2 class="s-title center reveal">事業内容</h2>
    <div class="divider center reveal"></div>
    <p class="s-desc reveal">
      解体・イベント・アウトソーシング・SESの4事業を展開。<br />
      人と企業をつなぎ、現場から未来を創ります。
    </p>
    <div class="service-grid">
      <!-- 01 解体 -->
      <div class="scard reveal">
        <div class="scard-top">
          <div class="scard-num">01</div>
          <div class="scard-icon"><i class="fas fa-hard-hat"></i></div>
          <div class="scard-en">Demolition Business</div>
          <div class="scard-name">解体事業</div>
        </div>
        <div class="scard-body">
          <p class="scard-lead">
            内装解体を中心に、商業施設・オフィス・住宅など幅広い現場に対応。
            請負工事から常用作業員の手配まで柔軟に対応いたします。
          </p>
          <div class="scard-tags">
            <span>内装解体</span><span>スケルトン解体</span><span>原状回復</span><span>廃材搬出</span>
          </div>
        </div>
      </div>
      <!-- 02 イベント -->
      <div class="scard reveal">
        <div class="scard-top">
          <div class="scard-num">02</div>
          <div class="scard-icon"><i class="fas fa-calendar-check"></i></div>
          <div class="scard-en">Event &amp; Exhibition</div>
          <div class="scard-name">イベント・催事事業</div>
        </div>
        <div class="scard-body">
          <p class="scard-lead">
            イベント運営における人材キャスティングから当日の現場統括まで、トータルでサポート。
            東京都庁・羽田空港など大規模案件の実績多数。
          </p>
          <div class="scard-tags">
            <span>人材キャスティング</span><span>現場統括</span><span>設営・撤去</span><span>受付・案内</span>
          </div>
        </div>
      </div>
      <!-- 03 BPO -->
      <div class="scard reveal">
        <div class="scard-top">
          <div class="scard-num">03</div>
          <div class="scard-icon"><i class="fas fa-briefcase"></i></div>
          <div class="scard-en">Business Process Outsourcing</div>
          <div class="scard-name">アウトソーシング事業</div>
        </div>
        <div class="scard-body">
          <p class="scard-lead">
            企業様の業務負担軽減および効率化を目的とした人材支援。
            コールセンターからデータ入力まで、必要期間に合わせた柔軟な体制で対応します。
          </p>
          <div class="scard-tags">
            <span>コールセンター</span><span>カスタマーサポート</span><span>データ入力</span><span>事務処理</span>
          </div>
        </div>
      </div>
      <!-- 04 SES -->
      <div class="scard reveal">
        <div class="scard-top">
          <div class="scard-num">04</div>
          <div class="scard-icon"><i class="fas fa-laptop-code"></i></div>
          <div class="scard-en">SES / IT Solutions</div>
          <div class="scard-name">SES事業</div>
        </div>
        <div class="scard-body">
          <p class="scard-lead">
            未経験人材の育成からエンジニアの技術提供まで一貫対応。
            6ヶ月で20名のエンジニアを育成・輩出した実績を持ちます。
          </p>
          <div class="scard-tags">
            <span>IT基礎研修</span><span>エンジニア育成</span><span>常駐型提供</span><span>システム開発支援</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== SERVICE DETAIL ===== -->
<div id="service-detail">
  <!-- 01 解体 -->
  <div class="sdetail-section">
    <div class="container">
      <div class="sdetail-inner">
        <div>
          <div class="sdetail-bignum reveal">01</div>
          <div class="s-label reveal">Demolition Business</div>
          <h3 class="sdetail-title reveal">解体事業</h3>
          <div class="divider reveal"></div>
          <p class="sdetail-desc reveal">
            内装解体を中心に、商業施設・オフィス・住宅など幅広い現場に対応しております。
            請負工事から常用作業員の手配まで、お客様のご要望に合わせた柔軟な体制構築が可能です。
            現場調査から施工計画、安全対策の徹底、工程管理まで一貫して対応。
            スピードと丁寧さを両立した施工を強みとしております。
          </p>
        </div>
        <div>
          <div class="sdetail-block-title reveal">業務内容</div>
          <ul class="sdetail-list reveal">
            <li><i class="fas fa-check-circle"></i>テナント・店舗の内装解体工事</li>
            <li><i class="fas fa-check-circle"></i>オフィス改修・原状回復工事</li>
            <li><i class="fas fa-check-circle"></i>マンション・住宅一室の解体工事</li>
            <li><i class="fas fa-check-circle"></i>商業施設リニューアルに伴う部分解体</li>
            <li><i class="fas fa-check-circle"></i>スケルトン解体</li>
            <li><i class="fas fa-check-circle"></i>解体後の廃材分別・搬出作業</li>
            <li><i class="fas fa-check-circle"></i>安全管理・近隣配慮対応</li>
            <li><i class="fas fa-check-circle"></i>常用作業員の手配（1名〜複数名対応）</li>
          </ul>
          <div class="achievements reveal">
            <div class="ach-title">Main Achievements</div>
            <div class="ach-item">某地方銀行 内装解体工事</div>
            <div class="ach-item">テナント解体工事（請負）</div>
            <div class="ach-item">マンション一室 解体工事（請負）</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 02 イベント -->
  <div class="sdetail-section">
    <div class="container">
      <div class="sdetail-inner rev">
        <div>
          <div class="sdetail-bignum reveal">02</div>
          <div class="s-label reveal">Event &amp; Exhibition</div>
          <h3 class="sdetail-title reveal">イベント・催事事業</h3>
          <div class="divider reveal"></div>
          <p class="sdetail-desc reveal">
            イベント運営における人材キャスティングから当日の現場統括まで、トータルでサポートいたします。
            短期催事から長期運営案件まで対応可能。東京都庁 オリンピック展示場（6ヶ月）や
            羽田空港 保安検査場など、大規模・長期案件の実績を多数有しております。
          </p>
        </div>
        <div>
          <div class="sdetail-block-title reveal">業務内容</div>
          <ul class="sdetail-list reveal">
            <li><i class="fas fa-check-circle"></i>イベントスタッフのキャスティング</li>
            <li><i class="fas fa-check-circle"></i>現場ディレクター・責任者配置</li>
            <li><i class="fas fa-check-circle"></i>設営・撤去作業</li>
            <li><i class="fas fa-check-circle"></i>受付・案内業務</li>
            <li><i class="fas fa-check-circle"></i>レジ対応・物販管理</li>
            <li><i class="fas fa-check-circle"></i>来場者誘導・導線管理</li>
            <li><i class="fas fa-check-circle"></i>ブース運営管理</li>
            <li><i class="fas fa-check-circle"></i>長期展示会・催事の常駐運営</li>
          </ul>
          <div class="achievements reveal">
            <div class="ach-title">Main Achievements</div>
            <div class="ach-item">デフリンピック 文字保証 5ブース運営業務</div>
            <div class="ach-item">東京都庁 オリンピック展示場 運営業務（6ヶ月）</div>
            <div class="ach-item">羽田空港 保安検査場 運営業務</div>
            <div class="ach-item">世田谷ハーフマラソン 設置コーンエリア請負</div>
            <div class="ach-item">ハイブランド POP UP 運営業務（3ヶ月）</div>
            <div class="ach-item">某企業 株主総会 運営業務</div>
            <div class="ach-item">地域密着型花火大会 運営業務</div>
            <div class="ach-item">ポケモン世界大会2023 レジ業務</div>
            <div class="ach-item">テラスモール湘南 シーサイドマルシェ 運営業務</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 03 BPO -->
  <div class="sdetail-section">
    <div class="container">
      <div class="sdetail-inner">
        <div>
          <div class="sdetail-bignum reveal">03</div>
          <div class="s-label reveal">Business Process Outsourcing</div>
          <h3 class="sdetail-title reveal">アウトソーシング事業</h3>
          <div class="divider reveal"></div>
          <p class="sdetail-desc reveal">
            企業様の業務負担軽減および効率化を目的とした人材支援を行っております。
            必要人数・稼働期間に応じた柔軟な対応が可能です。
            業務内容に応じた適切な人材選定を行い、即戦力として稼働可能な体制を整えます。
          </p>
        </div>
        <div>
          <div class="sdetail-block-title reveal">業務内容</div>
          <ul class="sdetail-list reveal">
            <li><i class="fas fa-check-circle"></i>コールセンターオペレーターの人材提供</li>
            <li><i class="fas fa-check-circle"></i>受電業務（インバウンド対応）</li>
            <li><i class="fas fa-check-circle"></i>発信業務（アウトバウンド対応）</li>
            <li><i class="fas fa-check-circle"></i>カスタマーサポート業務</li>
            <li><i class="fas fa-check-circle"></i>問い合わせ対応窓口の運営補助</li>
            <li><i class="fas fa-check-circle"></i>データ入力・事務処理サポート</li>
            <li><i class="fas fa-check-circle"></i>業務繁忙期の増員対応</li>
            <li><i class="fas fa-check-circle"></i>長期常駐スタッフの配置</li>
          </ul>
        </div>
      </div>
    </div>
  </div>

  <!-- 04 SES -->
  <div class="sdetail-section">
    <div class="container">
      <div class="sdetail-inner rev">
        <div>
          <div class="sdetail-bignum reveal">04</div>
          <div class="s-label reveal">SES / IT Solutions</div>
          <h3 class="sdetail-title reveal">SES事業</h3>
          <div class="divider reveal"></div>
          <p class="sdetail-desc reveal">
            未経験人材の育成からエンジニアの技術提供まで一貫対応。
            企業様のIT課題解決を人材面から支援いたします。
            育成と実務を両立した人材供給体制により、持続的なIT支援を実現。
            わずか6ヶ月で20名のエンジニアを育成・輩出した実績を持ちます。
          </p>
        </div>
        <div>
          <div class="sdetail-block-title reveal">業務内容</div>
          <ul class="sdetail-list reveal">
            <li><i class="fas fa-check-circle"></i>未経験者向けIT基礎研修</li>
            <li><i class="fas fa-check-circle"></i>プログラミング教育（基礎〜実務レベル）</li>
            <li><i class="fas fa-check-circle"></i>インフラ・ネットワーク基礎研修</li>
            <li><i class="fas fa-check-circle"></i>常駐型エンジニアの提供</li>
            <li><i class="fas fa-check-circle"></i>システム開発支援</li>
            <li><i class="fas fa-check-circle"></i>インフラ構築・運用支援</li>
            <li><i class="fas fa-check-circle"></i>社内ヘルプデスク業務</li>
            <li><i class="fas fa-check-circle"></i>技術者のマッチング・紹介</li>
          </ul>
          <div class="achievements reveal">
            <div class="ach-title">Achievements</div>
            <div class="ach-item">半年で20名のエンジニア育成・輩出</div>
            <div class="ach-item">某大手企業への出向および紹介実績</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ===== CTA BAND ===== -->
<div class="cta-band">
  <div class="container">
    <h2 class="reveal">夢を描ける場所、<br />そしてその夢を叶える場所へ。</h2>
    <p class="reveal">
      れーゔは、挑戦し続けるすべての人と企業のパートナーです。<br />
      ご相談はお気軽にお問い合わせください。
    </p>
    <a href="#contact" class="btn btn-white reveal">
      お問い合わせ <i class="fas fa-arrow-right"></i>
    </a>
  </div>
</div>

<!-- ===== COMPANY ===== -->
<section class="section company" id="company">
  <div class="container">
    <div class="company-grid">
      <div>
        <div class="s-label reveal">Company</div>
        <h2 class="s-title reveal">会社情報</h2>
        <div class="divider reveal"></div>
        <table class="co-table reveal">
          <tr>
            <th>会社名</th>
            <td>株式会社れーゔ</td>
          </tr>
          <tr>
            <th>代表者</th>
            <td>飯間玲太</td>
          </tr>
          <tr>
            <th>設立</th>
            <td>2024年11月</td>
          </tr>
          <tr>
            <th>資本金</th>
            <td>700万円</td>
          </tr>
          <tr>
            <th>所在地</th>
            <td>〒160-0022<br />東京都新宿区新宿5丁目14-12<br />天翔オフィス603</td>
          </tr>
          <tr>
            <th>事業内容</th>
            <td>解体事業 / イベント・催事事業<br />アウトソーシング事業 / SES事業</td>
          </tr>
        </table>
      </div>
      <div class="reveal">
        <div class="map-box">
          <i class="fas fa-map-marker-alt"></i>
          <p>東京都新宿区新宿5丁目14-12<br />天翔オフィス603</p>
          <a href="https://maps.google.com/?q=東京都新宿区新宿5丁目14-12天翔オフィス" target="_blank" rel="noopener noreferrer">
            <i class="fas fa-external-link-alt"></i> Google マップで見る
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== CONTACT ===== -->
<section class="section contact" id="contact">
  <div class="container">
    <div class="contact-inner">
      <div class="s-label reveal" style="justify-content:center">Contact</div>
      <h2 class="s-title center reveal">お問い合わせ</h2>
      <div class="divider center reveal"></div>
      <p class="s-desc reveal">
        サービスに関するご質問・ご相談は、お気軽にお問い合わせください。<br />
        担当者より2営業日以内にご連絡いたします。
      </p>
      <div class="contact-card reveal">
        <form class="contact-form" id="contactForm" novalidate>
          <div class="form-row">
            <div class="form-group">
              <label>会社名 <span class="req">*</span></label>
              <input type="text" name="company" placeholder="株式会社〇〇" required autocomplete="organization" />
            </div>
            <div class="form-group">
              <label>お名前 <span class="req">*</span></label>
              <input type="text" name="name" placeholder="山田 太郎" required autocomplete="name" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>メールアドレス <span class="req">*</span></label>
              <input type="email" name="email" placeholder="info@example.com" required autocomplete="email" />
            </div>
            <div class="form-group">
              <label>電話番号</label>
              <input type="tel" name="tel" placeholder="090-0000-0000" autocomplete="tel" />
            </div>
          </div>
          <div class="form-group">
            <label>ご相談内容 <span class="req">*</span></label>
            <select name="service" required>
              <option value="">選択してください</option>
              <option value="demolition">解体事業について</option>
              <option value="event">イベント・催事事業について</option>
              <option value="bpo">アウトソーシング事業について</option>
              <option value="ses">SES事業について</option>
              <option value="recruit">採用について</option>
              <option value="other">その他</option>
            </select>
          </div>
          <div class="form-group">
            <label>メッセージ <span class="req">*</span></label>
            <textarea name="message" rows="5" placeholder="ご相談内容をご記入ください" required></textarea>
          </div>
          <button type="submit" class="btn btn-grad btn-full">
            送信する <i class="fas fa-paper-plane"></i>
          </button>
          <p class="form-note">※ 個人情報は適切に管理し、第三者への提供は行いません。</p>
        </form>
      </div>
    </div>
  </div>
</section>

<!-- ===== FOOTER ===== -->
<footer class="footer">
  <div class="footer-top">
    <div class="container">
      <div class="footer-grid">
        <!-- Brand -->
        <div>
          <div class="footer-logo">
            <div class="footer-logo-mark">
              <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="lgF1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#E78F59"/>
                    <stop offset="100%" stop-color="#AF5D36"/>
                  </linearGradient>
                </defs>
                <circle cx="16" cy="11" r="5" fill="url(#lgF1)"/>
                <path d="M7 28c0-5 4-9 9-9s9 4 9 9" stroke="url(#lgF1)" stroke-width="2.5" stroke-linecap="round" fill="none"/>
                <circle cx="30" cy="11" r="5" fill="url(#lgF1)" opacity="0.8"/>
                <path d="M21 28c0-5 4-9 9-9s9 4 9 9" stroke="url(#lgF1)" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.8"/>
                <path d="M16 27.5 Q23 32 30 27.5" stroke="url(#lgF1)" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.5"/>
              </svg>
            </div>
            <div class="footer-logo-en">RÊVE</div>
            <span class="footer-logo-jp">株式会社れーゔ</span>
          </div>
          <p class="footer-tagline">
            人の人生を担える会社へ。<br />
            夢を描ける場所、そして<br />その夢を叶える場所として。
          </p>
          <address class="footer-addr" style="font-style:normal">
            〒160-0022<br />
            東京都新宿区新宿5丁目14-12<br />
            天翔オフィス603
          </address>
        </div>
        <!-- Company links -->
        <div class="footer-nav">
          <h4>Company</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#company">会社情報</a></li>
            <li><a href="#contact">採用情報</a></li>
          </ul>
        </div>
        <!-- Service links -->
        <div class="footer-nav">
          <h4>Service</h4>
          <ul>
            <li><a href="#service-detail">解体事業</a></li>
            <li><a href="#service-detail">イベント・催事事業</a></li>
            <li><a href="#service-detail">アウトソーシング事業</a></li>
            <li><a href="#service-detail">SES事業</a></li>
          </ul>
        </div>
        <!-- Contact links -->
        <div class="footer-nav">
          <h4>Contact</h4>
          <ul>
            <li><a href="#contact">お問い合わせ</a></li>
            <li><a href="#contact">採用エントリー</a></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="container">
      <p class="copyright">&copy; 2024 株式会社れーゔ All Rights Reserved.</p>
      <ul class="footer-links">
        <li><a href="#">プライバシーポリシー</a></li>
        <li><a href="#">特定商取引法に基づく表記</a></li>
      </ul>
    </div>
  </div>
</footer>

<script>
/* ── Header scroll ── */
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ── Hamburger ── */
const hamburger = document.getElementById('hamburger');
const spNav = document.getElementById('spNav');
hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('active');
  spNav.classList.toggle('open', open);
  spNav.setAttribute('aria-hidden', String(!open));
});
document.querySelectorAll('.sp-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    spNav.classList.remove('open');
    spNav.setAttribute('aria-hidden', 'true');
  });
});

/* ── Smooth scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = header.offsetHeight + 16;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth'
      });
    }
  });
});

/* ── Intersection Observer (reveal) ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.07, rootMargin: '0px 0px -44px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  const siblings = Array.from(el.parentElement.children).filter(c => c.classList.contains('reveal'));
  const idx = siblings.indexOf(el);
  el.style.transitionDelay = Math.min(idx * 0.1, 0.4) + 's';
  revealObs.observe(el);
});

/* ── Video: loop + replay button ── */
const heroVideo = document.getElementById('heroVideo');
const replayBtn = document.getElementById('heroReplay');

if (heroVideo) {
  // 動画ループ
  heroVideo.loop = true;

  // Replay button
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      heroVideo.currentTime = 0;
      heroVideo.play().catch(() => {});
    });
  }
}

/* ── Contact form ── */
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> 送信しました。ありがとうございます。';
    btn.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';
    btn.style.boxShadow = 'none';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.background = '';
      btn.style.boxShadow = '';
      btn.disabled = false;
      form.reset();
    }, 5000);
  });
}
</script>
</body>
</html>`)
})

export default app
