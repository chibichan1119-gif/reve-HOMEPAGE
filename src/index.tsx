import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>株式会社れーゔ | SNSマーケティング・Web広告</title>
  <meta name="description" content="株式会社れーゔは、SNS運用・Web広告・SEO対策を通じてクライアントの持続可能な成長を支援するマーケティング会社です。" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700;900&family=Montserrat:wght@300;400;600;700;800&display=swap" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
  <style>
/* ========================================
   RÊVE 株式会社れーゔ - Main Stylesheet
   ======================================== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --color-black:    #0a0a0a;
  --color-dark:     #0e0e18;
  --color-dark2:    #13131f;
  --color-white:    #ffffff;
  --color-gray:     #8888a0;
  --color-gray2:    #c0c0d4;
  --color-accent:   #7c5cfc;
  --color-accent2:  #c06cfe;
  --color-grad:     linear-gradient(135deg, #7c5cfc 0%, #c06cfe 100%);
  --font-jp:        'Noto Sans JP', sans-serif;
  --font-en:        'Montserrat', sans-serif;
  --radius:         16px;
  --radius-sm:      10px;
  --trans:          0.35s cubic-bezier(0.4,0,0.2,1);
}

html { scroll-behavior: smooth; }
body {
  font-family: var(--font-jp);
  background: var(--color-dark);
  color: var(--color-white);
  line-height: 1.7;
  overflow-x: hidden;
}
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
ul { list-style: none; }

.container { max-width: 1200px; margin: 0 auto; padding: 0 32px; }
.section { padding: 120px 0; }
.gradient-text {
  background: var(--color-grad);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.section-label {
  font-family: var(--font-en);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: 16px;
}
.section-title {
  font-size: clamp(28px, 4vw, 46px);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
  margin-bottom: 24px;
}
.section-title.centered { text-align: center; }
.section-desc {
  font-size: 16px;
  color: var(--color-gray2);
  line-height: 1.9;
  text-align: center;
  margin-bottom: 64px;
}
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 15px 36px;
  border-radius: 50px;
  font-family: var(--font-jp);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.05em;
  transition: var(--trans);
  cursor: pointer;
  border: none;
}
.btn-primary {
  background: var(--color-grad);
  color: var(--color-white);
  box-shadow: 0 8px 32px rgba(124,92,252,0.4);
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 16px 48px rgba(124,92,252,0.6); }
.btn-outline {
  background: transparent;
  color: var(--color-white);
  border: 1.5px solid rgba(255,255,255,0.3);
}
.btn-outline:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.6); }
.btn-full { width: 100%; justify-content: center; }
.reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.7s ease, transform 0.7s ease; }
.reveal.active { opacity: 1; transform: translateY(0); }
.pc-only { display: inline; }

/* HEADER */
.header {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  transition: background var(--trans), box-shadow var(--trans);
}
.header.scrolled {
  background: rgba(14,14,24,0.9);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 1px 0 rgba(255,255,255,0.06);
}
.header-inner {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 48px;
}
.logo { display: flex; flex-direction: column; line-height: 1; }
.logo-reve {
  font-family: var(--font-en); font-size: 30px; font-weight: 800; letter-spacing: 0.08em;
  background: var(--color-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.logo-sub { font-family: var(--font-jp); font-size: 10px; color: var(--color-gray); letter-spacing: 0.12em; margin-top: 2px; }
.nav-list { display: flex; align-items: center; gap: 40px; }
.nav-link {
  font-family: var(--font-en); font-size: 12px; font-weight: 600; letter-spacing: 0.12em;
  color: var(--color-gray2); transition: color var(--trans); position: relative;
}
.nav-link::after {
  content: ''; position: absolute; bottom: -4px; left: 0; right: 0; height: 1px;
  background: var(--color-grad); transform: scaleX(0); transition: transform var(--trans);
}
.nav-link:hover { color: var(--color-white); }
.nav-link:hover::after { transform: scaleX(1); }
.nav-cta {
  font-family: var(--font-en); font-size: 11px; font-weight: 700; letter-spacing: 0.1em;
  padding: 10px 24px; border-radius: 50px; background: var(--color-grad); color: var(--color-white);
  transition: var(--trans); box-shadow: 0 4px 20px rgba(124,92,252,0.4);
}
.nav-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(124,92,252,0.6); }
.hamburger { display: none; flex-direction: column; gap: 5px; background: transparent; border: none; cursor: pointer; padding: 4px; }
.hamburger span { display: block; width: 24px; height: 2px; background: var(--color-white); border-radius: 2px; transition: var(--trans); }
.hamburger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger.active span:nth-child(2) { opacity: 0; }
.hamburger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
.sp-nav { display: none; overflow: hidden; max-height: 0; transition: max-height 0.4s ease; background: rgba(14,14,24,0.97); backdrop-filter: blur(24px); }
.sp-nav.open { max-height: 400px; }
.sp-nav-list { padding: 20px 24px 32px; display: flex; flex-direction: column; gap: 0; }
.sp-nav-link { font-family: var(--font-en); font-size: 15px; font-weight: 600; letter-spacing: 0.1em; color: var(--color-gray2); border-bottom: 1px solid rgba(255,255,255,0.06); padding: 18px 0; display: block; }

/* HERO */
.hero {
  min-height: 100vh; display: flex; align-items: center; position: relative; overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse 90% 80% at 50% -10%, rgba(124,92,252,0.3) 0%, transparent 60%),
              radial-gradient(ellipse 60% 60% at 85% 80%, rgba(192,108,254,0.15) 0%, transparent 50%),
              var(--color-dark);
}
.hero-particles { position: absolute; inset: 0; overflow: hidden; }
.particle {
  position: absolute; border-radius: 50%;
  background: rgba(124,92,252,0.6);
  animation: floatUp linear infinite;
}
@keyframes floatUp {
  0% { transform: translateY(100vh); opacity: 0; }
  5% { opacity: 1; }
  95% { opacity: 0.5; }
  100% { transform: translateY(-100px); opacity: 0; }
}
.hero-content {
  position: relative; z-index: 1;
  max-width: 1200px; margin: 0 auto; padding: 0 32px; padding-top: 120px;
}
.hero-eyebrow {
  font-family: var(--font-en); font-size: 11px; font-weight: 700; letter-spacing: 0.35em;
  text-transform: uppercase; color: var(--color-accent);
  margin-bottom: 24px; display: flex; align-items: center; gap: 12px;
}
.hero-eyebrow::before { content: ''; width: 32px; height: 1px; background: var(--color-accent); }
.hero-title {
  font-size: clamp(52px, 7.5vw, 100px);
  font-weight: 900; letter-spacing: -0.03em; line-height: 1.08;
  margin-bottom: 36px;
}
.hero-title-line { display: block; }
.hero-title-line.accent {
  background: var(--color-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.hero-desc {
  font-size: clamp(15px, 1.4vw, 18px); color: var(--color-gray2);
  line-height: 2; max-width: 500px; margin-bottom: 52px;
}
.hero-btns { display: flex; gap: 16px; flex-wrap: wrap; }
.hero-scroll {
  position: absolute; bottom: 40px; left: 50%; transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; gap: 12px; z-index: 1;
}
.hero-scroll span { font-family: var(--font-en); font-size: 10px; font-weight: 600; letter-spacing: 0.3em; color: var(--color-gray); }
.scroll-line { width: 1px; height: 60px; background: linear-gradient(to bottom, var(--color-accent), transparent); animation: scrollAnim 2s ease infinite; }
@keyframes scrollAnim {
  0%,100% { transform: scaleY(1); opacity: 1; }
  50% { transform: scaleY(0.5); opacity: 0.5; }
}

/* TICKER */
.ticker-wrap {
  background: rgba(124,92,252,0.06); overflow: hidden;
  border-top: 1px solid rgba(124,92,252,0.18); border-bottom: 1px solid rgba(124,92,252,0.18);
  padding: 14px 0;
}
.ticker { display: flex; gap: 48px; white-space: nowrap; animation: ticker 32s linear infinite; width: max-content; }
.ticker span { font-family: var(--font-jp); font-size: 13px; font-weight: 500; color: var(--color-gray2); letter-spacing: 0.05em; }
.ticker-sep { color: var(--color-accent) !important; }
@keyframes ticker { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

/* ABOUT */
.about { background: var(--color-dark); }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
.about-lead { font-size: 16px; color: var(--color-gray2); line-height: 1.9; margin-bottom: 20px; }
.about-text-sub { font-size: 14px; color: var(--color-gray); line-height: 1.9; margin-bottom: 40px; }
.about-strengths { display: flex; flex-direction: column; gap: 20px; }
.strength-card {
  background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
  border-radius: var(--radius); padding: 28px 28px; display: flex; align-items: flex-start;
  gap: 20px; transition: var(--trans);
}
.strength-card:hover { background: rgba(124,92,252,0.06); border-color: rgba(124,92,252,0.3); transform: translateX(6px); }
.strength-icon {
  width: 48px; height: 48px; border-radius: 12px; background: var(--color-grad);
  display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 18px;
}
.strength-card h3 { font-size: 16px; font-weight: 700; margin-bottom: 8px; }
.strength-card p { font-size: 13px; color: var(--color-gray); line-height: 1.7; }

/* NUMBERS */
.numbers-section {
  background: linear-gradient(135deg, rgba(124,92,252,0.1) 0%, rgba(192,108,254,0.05) 100%);
  border-top: 1px solid rgba(124,92,252,0.15); border-bottom: 1px solid rgba(124,92,252,0.15);
  padding: 80px 0;
}
.numbers-grid { display: grid; grid-template-columns: repeat(4, 1fr); }
.number-item { text-align: center; padding: 40px 24px; position: relative; }
.number-item:not(:last-child)::after {
  content: ''; position: absolute; right: 0; top: 20%; height: 60%; width: 1px; background: rgba(255,255,255,0.1);
}
.number-value {
  font-family: var(--font-en); font-size: clamp(40px, 5vw, 64px); font-weight: 800;
  background: var(--color-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  line-height: 1;
}
.number-suffix { font-size: 18px; font-weight: 700; color: var(--color-white); margin-top: 6px; }
.number-label { font-size: 12px; color: var(--color-gray); margin-top: 8px; letter-spacing: 0.05em; }

/* SERVICE */
.service { background: var(--color-dark2); }
.service-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.service-card {
  position: relative; overflow: hidden; border-radius: var(--radius);
  background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
  transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
  cursor: pointer;
}
.service-card:hover { transform: translateY(-10px); border-color: transparent; box-shadow: 0 24px 64px rgba(0,0,0,0.5); }
.service-card:hover .service-card-bg { opacity: 0.14; }
.service-card-bg { position: absolute; inset: 0; opacity: 0; transition: opacity 0.4s ease; }
.service-card-inner { position: relative; z-index: 1; padding: 36px 28px; }
.service-num { font-family: var(--font-en); font-size: 11px; font-weight: 700; letter-spacing: 0.2em; color: var(--color-gray); margin-bottom: 20px; }
.service-icon-wrap { margin-bottom: 20px; }
.service-icon { font-size: 34px; background: var(--color-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
.service-name { font-size: 18px; font-weight: 700; margin-bottom: 14px; line-height: 1.4; }
.service-desc { font-size: 13px; color: var(--color-gray); line-height: 1.85; margin-bottom: 20px; }
.service-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.service-tags span {
  font-size: 11px; font-weight: 600; padding: 4px 12px; border-radius: 50px;
  background: rgba(124,92,252,0.1); border: 1px solid rgba(124,92,252,0.22); color: var(--color-accent); letter-spacing: 0.03em;
}

/* WORKS */
.works { background: var(--color-dark); }
.works-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.work-card {
  background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
  border-radius: var(--radius); padding: 36px 24px; text-align: center; transition: var(--trans);
}
.work-card:hover { background: rgba(124,92,252,0.06); border-color: rgba(124,92,252,0.25); transform: translateY(-6px); }
.work-icon {
  width: 56px; height: 56px; margin: 0 auto 16px; background: var(--color-grad);
  border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 22px;
}
.work-industry { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; color: var(--color-accent); margin-bottom: 12px; text-transform: uppercase; }
.work-result { font-size: 14px; color: var(--color-gray2); line-height: 1.5; margin-bottom: 16px; }
.work-result strong {
  display: block; font-family: var(--font-en); font-size: 30px; font-weight: 800;
  background: var(--color-grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.work-detail { font-size: 12px; color: var(--color-gray); line-height: 1.7; }

/* RECRUIT */
.recruit { background: var(--color-dark2); }
.recruit-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
.recruit-lead { font-size: 16px; color: var(--color-gray2); line-height: 1.9; margin-bottom: 32px; }
.recruit-points { margin-bottom: 40px; display: flex; flex-direction: column; gap: 14px; }
.recruit-points li { display: flex; align-items: center; gap: 12px; font-size: 14px; color: var(--color-gray2); font-weight: 500; }
.recruit-points li i { color: var(--color-accent); font-size: 16px; flex-shrink: 0; }
.recruit-card {
  background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.09);
  border-radius: var(--radius); padding: 40px; overflow: hidden; position: relative;
}
.recruit-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: var(--color-grad); }
.recruit-card-label { font-family: var(--font-en); font-size: 11px; font-weight: 700; letter-spacing: 0.3em; color: var(--color-accent); margin-bottom: 28px; }
.recruit-positions { display: flex; flex-direction: column; }
.position-item {
  display: flex; align-items: center; gap: 14px;
  padding: 18px 0; border-bottom: 1px solid rgba(255,255,255,0.06); transition: var(--trans); cursor: pointer;
}
.position-item:last-child { border-bottom: none; }
.position-item:hover .position-arrow { transform: translateX(4px); color: var(--color-accent); }
.position-tag {
  font-size: 10px; font-weight: 700; padding: 4px 10px; border-radius: 50px;
  background: rgba(124,92,252,0.1); border: 1px solid rgba(124,92,252,0.22); color: var(--color-accent); white-space: nowrap;
}
.position-name { flex: 1; font-size: 14px; font-weight: 500; }
.position-arrow { color: var(--color-gray); font-size: 14px; transition: var(--trans); }

/* CONTACT */
.contact { background: var(--color-dark); }
.contact-inner { max-width: 760px; margin: 0 auto; }
.contact-form { display: flex; flex-direction: column; gap: 24px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.form-group { display: flex; flex-direction: column; gap: 8px; }
.form-group label { font-size: 13px; font-weight: 600; color: var(--color-gray2); letter-spacing: 0.03em; }
.required { color: #f5576c; margin-left: 4px; }
.form-group input, .form-group select, .form-group textarea {
  background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1);
  border-radius: var(--radius-sm); padding: 14px 16px; font-family: var(--font-jp); font-size: 14px;
  color: var(--color-white); transition: border-color var(--trans), background var(--trans); outline: none; width: 100%;
}
.form-group input::placeholder, .form-group textarea::placeholder { color: rgba(255,255,255,0.2); }
.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
  border-color: var(--color-accent); background: rgba(124,92,252,0.06);
}
.form-group select option { background: #13131f; color: var(--color-white); }
.form-group textarea { resize: vertical; min-height: 130px; }

/* FOOTER */
.footer { background: #080810; }
.footer-top { padding: 80px 0 60px; border-bottom: 1px solid rgba(255,255,255,0.06); }
.footer-grid { display: grid; grid-template-columns: 1.8fr 1fr 1fr 1fr; gap: 48px; }
.footer-logo { margin-bottom: 16px; display: inline-flex; }
.footer-tagline { font-size: 13px; color: var(--color-gray); margin-bottom: 24px; }
.footer-sns { display: flex; gap: 12px; }
.footer-sns a {
  width: 40px; height: 40px; border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.1);
  display: flex; align-items: center; justify-content: center; font-size: 15px;
  color: var(--color-gray); transition: var(--trans);
}
.footer-sns a:hover { border-color: var(--color-accent); color: var(--color-accent); background: rgba(124,92,252,0.1); }
.footer-nav-block h4 { font-family: var(--font-en); font-size: 10px; font-weight: 700; letter-spacing: 0.22em; color: var(--color-white); margin-bottom: 20px; }
.footer-nav-block ul { display: flex; flex-direction: column; gap: 12px; }
.footer-nav-block li a { font-size: 13px; color: var(--color-gray); transition: color var(--trans); }
.footer-nav-block li a:hover { color: var(--color-white); }
.footer-bottom { padding: 24px 0; }
.footer-bottom .container { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.copyright { font-size: 12px; color: rgba(255,255,255,0.2); font-family: var(--font-en); }
.footer-links { display: flex; gap: 24px; }
.footer-links a { font-size: 11px; color: rgba(255,255,255,0.18); transition: color var(--trans); }
.footer-links a:hover { color: rgba(255,255,255,0.5); }

/* RESPONSIVE */
@media (max-width: 1024px) {
  .about-grid, .recruit-inner { grid-template-columns: 1fr; gap: 48px; }
  .service-grid { grid-template-columns: repeat(2, 1fr); }
  .works-grid { grid-template-columns: repeat(2, 1fr); }
  .numbers-grid { grid-template-columns: repeat(2, 1fr); }
  .number-item:nth-child(2)::after, .number-item:nth-child(4)::after { display: none; }
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
}
@media (max-width: 768px) {
  .section { padding: 80px 0; }
  .header-inner { padding: 16px 20px; }
  .nav { display: none; }
  .hamburger { display: flex; }
  .sp-nav { display: block; }
  .hero-title { font-size: clamp(40px, 11vw, 64px); }
  .hero-btns { flex-direction: column; }
  .hero-btns .btn { width: 100%; justify-content: center; }
  .service-grid { grid-template-columns: 1fr; }
  .works-grid { grid-template-columns: 1fr 1fr; }
  .form-row { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr; gap: 32px; }
  .footer-bottom .container { flex-direction: column; text-align: center; }
  .pc-only { display: none; }
}
@media (max-width: 480px) {
  .works-grid { grid-template-columns: 1fr; }
  .hero-scroll { display: none; }
  .numbers-grid { grid-template-columns: 1fr 1fr; }
}
  </style>
</head>
<body>

<!-- HEADER -->
<header id="header" class="header">
  <div class="header-inner">
    <a href="/" class="logo">
      <span class="logo-reve">RÊVE</span>
      <span class="logo-sub">株式会社れーゔ</span>
    </a>
    <nav class="nav">
      <ul class="nav-list">
        <li><a href="#about" class="nav-link">About</a></li>
        <li><a href="#service" class="nav-link">Service</a></li>
        <li><a href="#works" class="nav-link">Works</a></li>
        <li><a href="#recruit" class="nav-link">Recruit</a></li>
        <li><a href="#contact" class="nav-cta">Contact</a></li>
      </ul>
    </nav>
    <button class="hamburger" id="hamburger" aria-label="メニュー">
      <span></span><span></span><span></span>
    </button>
  </div>
  <nav class="sp-nav" id="spNav">
    <ul class="sp-nav-list">
      <li><a href="#about" class="sp-nav-link">About</a></li>
      <li><a href="#service" class="sp-nav-link">Service</a></li>
      <li><a href="#works" class="sp-nav-link">Works</a></li>
      <li><a href="#recruit" class="sp-nav-link">Recruit</a></li>
      <li><a href="#contact" class="sp-nav-link">Contact</a></li>
    </ul>
  </nav>
</header>

<!-- HERO -->
<section class="hero" id="top">
  <div class="hero-bg"></div>
  <div class="hero-particles" id="particles"></div>
  <div class="hero-content">
    <div class="hero-eyebrow reveal">Marketing Agency</div>
    <h1 class="hero-title reveal">
      <span class="hero-title-line">人生を担える</span>
      <span class="hero-title-line accent">会社へ。</span>
    </h1>
    <p class="hero-desc reveal">
      SNSの力で、あなたのビジネスを次のステージへ。<br />
      れーゔは、デジタルマーケティングを通じて<br class="pc-only" />
      クライアントと社員、双方の成長を実現します。
    </p>
    <div class="hero-btns reveal">
      <a href="#service" class="btn btn-primary">サービスを見る <i class="fas fa-arrow-right"></i></a>
      <a href="#contact" class="btn btn-outline">お問い合わせ</a>
    </div>
  </div>
  <div class="hero-scroll">
    <span>Scroll</span>
    <div class="scroll-line"></div>
  </div>
</section>

<!-- TICKER -->
<div class="ticker-wrap">
  <div class="ticker">
    <span>Instagram運用支援</span><span class="ticker-sep">✦</span>
    <span>X（旧Twitter）運用</span><span class="ticker-sep">✦</span>
    <span>TikTok マーケティング</span><span class="ticker-sep">✦</span>
    <span>YouTube 広告運用</span><span class="ticker-sep">✦</span>
    <span>SEO対策</span><span class="ticker-sep">✦</span>
    <span>Web広告運用</span><span class="ticker-sep">✦</span>
    <span>コンテンツマーケティング</span><span class="ticker-sep">✦</span>
    <span>インフルエンサーマーケティング</span><span class="ticker-sep">✦</span>
    <span>Instagram運用支援</span><span class="ticker-sep">✦</span>
    <span>X（旧Twitter）運用</span><span class="ticker-sep">✦</span>
    <span>TikTok マーケティング</span><span class="ticker-sep">✦</span>
    <span>YouTube 広告運用</span><span class="ticker-sep">✦</span>
    <span>SEO対策</span><span class="ticker-sep">✦</span>
    <span>Web広告運用</span><span class="ticker-sep">✦</span>
  </div>
</div>

<!-- ABOUT -->
<section class="section about" id="about">
  <div class="container">
    <div class="section-label reveal">About us</div>
    <div class="about-grid">
      <div class="about-text">
        <h2 class="section-title reveal">
          確かなマーケティングで<br />
          <span class="gradient-text">企業の未来に貢献</span>
        </h2>
        <p class="about-lead reveal">
          私たちれーゔは、SNS運用やSEO対策、Web広告の運用をはじめ、コンテンツマーケティングやインフルエンサーマーケティングなど、多岐にわたる手法を駆使し、クライアントの課題やニーズに合わせた最適なマーケティング戦略を提案・実行します。
        </p>
        <p class="about-text-sub reveal">
          持続可能な売上向上を実現するとともに、関わるすべての人の「人生を担える会社」を目指しています。
        </p>
        <a href="#service" class="btn btn-primary reveal">事業内容を見る <i class="fas fa-arrow-right"></i></a>
      </div>
      <div class="about-strengths">
        <div class="strength-card reveal">
          <div class="strength-icon"><i class="fas fa-chart-line"></i></div>
          <div>
            <h3>戦略力</h3>
            <p>データに基づく独自の分析と戦略立案で、最短距離でクライアントの目標達成を実現します。</p>
          </div>
        </div>
        <div class="strength-card reveal">
          <div class="strength-icon"><i class="fas fa-handshake"></i></div>
          <div>
            <h3>貢献力</h3>
            <p>高いスキルと人間性で、取引先企業様の事業課題の解決に直接貢献いたします。</p>
          </div>
        </div>
        <div class="strength-card reveal">
          <div class="strength-icon"><i class="fas fa-shield-alt"></i></div>
          <div>
            <h3>信頼力</h3>
            <p>継続率・満足度の高さが、私たちへの信頼の証です。長期的なパートナーシップを大切にします。</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- NUMBERS -->
<section class="numbers-section">
  <div class="container">
    <div class="numbers-grid">
      <div class="number-item reveal">
        <div class="number-value" data-count="300">0</div>
        <div class="number-suffix">社以上</div>
        <div class="number-label">支援実績</div>
      </div>
      <div class="number-item reveal">
        <div class="number-value" data-count="150">0</div>
        <div class="number-suffix">%</div>
        <div class="number-label">年間成長率</div>
      </div>
      <div class="number-item reveal">
        <div class="number-value" data-count="5000">0</div>
        <div class="number-suffix">件以上</div>
        <div class="number-label">年間運用投稿数</div>
      </div>
      <div class="number-item reveal">
        <div class="number-value" data-count="95">0</div>
        <div class="number-suffix">%</div>
        <div class="number-label">クライアント継続率</div>
      </div>
    </div>
  </div>
</section>

<!-- SERVICE -->
<section class="section service" id="service">
  <div class="container">
    <div class="section-label reveal">Service</div>
    <h2 class="section-title centered reveal">事業内容</h2>
    <p class="section-desc reveal">SNSマーケティングを軸に、Webの力でクライアントのビジネスを多角的にサポートします。</p>
    <div class="service-grid">
      <div class="service-card reveal">
        <div class="service-card-inner">
          <div class="service-num">01</div>
          <div class="service-icon-wrap"><i class="fab fa-instagram service-icon"></i></div>
          <h3 class="service-name">SNS運用支援</h3>
          <p class="service-desc">Instagram、X、TikTok、YouTubeなど主要SNSの戦略立案から運用・分析まで一貫してサポート。フォロワー増加と売上向上を同時に実現します。</p>
          <div class="service-tags"><span>Instagram</span><span>TikTok</span><span>X</span><span>YouTube</span></div>
        </div>
        <div class="service-card-bg" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);"></div>
      </div>
      <div class="service-card reveal">
        <div class="service-card-inner">
          <div class="service-num">02</div>
          <div class="service-icon-wrap"><i class="fas fa-rectangle-ad service-icon"></i></div>
          <h3 class="service-name">Web広告運用</h3>
          <p class="service-desc">Google広告・Meta広告・TikTok広告など各種デジタル広告の運用最適化。ROIを最大化し、費用対効果の高い集客を実現します。</p>
          <div class="service-tags"><span>Google広告</span><span>Meta広告</span><span>LINEヤフー広告</span></div>
        </div>
        <div class="service-card-bg" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);"></div>
      </div>
      <div class="service-card reveal">
        <div class="service-card-inner">
          <div class="service-num">03</div>
          <div class="service-icon-wrap"><i class="fas fa-magnifying-glass service-icon"></i></div>
          <h3 class="service-name">SEO対策</h3>
          <p class="service-desc">検索エンジン最適化により、オーガニック流入を増加。コンテンツSEOからテクニカルSEOまで、中長期的な集客基盤を構築します。</p>
          <div class="service-tags"><span>コンテンツSEO</span><span>テクニカルSEO</span><span>ローカルSEO</span></div>
        </div>
        <div class="service-card-bg" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);"></div>
      </div>
      <div class="service-card reveal">
        <div class="service-card-inner">
          <div class="service-num">04</div>
          <div class="service-icon-wrap"><i class="fas fa-users service-icon"></i></div>
          <h3 class="service-name">インフルエンサーマーケティング</h3>
          <p class="service-desc">各SNSのインフルエンサーとのコラボレーションを通じて、ブランド認知度を高め、ターゲット層へダイレクトにアプローチします。</p>
          <div class="service-tags"><span>PR投稿</span><span>アンバサダー</span><span>タイアップ</span></div>
        </div>
        <div class="service-card-bg" style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);"></div>
      </div>
      <div class="service-card reveal">
        <div class="service-card-inner">
          <div class="service-num">05</div>
          <div class="service-icon-wrap"><i class="fas fa-pen-to-square service-icon"></i></div>
          <h3 class="service-name">コンテンツ制作</h3>
          <p class="service-desc">SNS投稿・動画・ブログ記事などのコンテンツを企画・制作。ブランドの世界観を統一し、エンゲージメントを高めます。</p>
          <div class="service-tags"><span>動画制作</span><span>記事制作</span><span>バナー制作</span></div>
        </div>
        <div class="service-card-bg" style="background: linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%);"></div>
      </div>
      <div class="service-card reveal">
        <div class="service-card-inner">
          <div class="service-num">06</div>
          <div class="service-icon-wrap"><i class="fas fa-laptop-code service-icon"></i></div>
          <h3 class="service-name">Web制作・LP制作</h3>
          <p class="service-desc">高いコンバージョンを実現するランディングページや、ブランドサイトの制作。マーケティング視点で設計したWebサイトで成果を最大化します。</p>
          <div class="service-tags"><span>LP制作</span><span>コーポレートサイト</span><span>EC構築</span></div>
        </div>
        <div class="service-card-bg" style="background: linear-gradient(135deg, #30cfd0 0%, #330867 100%);"></div>
      </div>
    </div>
  </div>
</section>

<!-- WORKS -->
<section class="section works" id="works">
  <div class="container">
    <div class="section-label reveal">Works</div>
    <h2 class="section-title reveal">支援実績</h2>
    <p class="section-desc reveal">業界・規模を問わず、多くの企業様のマーケティング課題を解決してきました。</p>
    <div class="works-grid">
      <div class="work-card reveal">
        <div class="work-icon"><i class="fas fa-store"></i></div>
        <div class="work-industry">飲食・カフェ</div>
        <div class="work-result">Instagramフォロワー<strong>3倍増</strong></div>
        <p class="work-detail">開始3ヶ月でフォロワー数を約3倍に成長させ、来店客数の大幅増加を実現。</p>
      </div>
      <div class="work-card reveal">
        <div class="work-icon"><i class="fas fa-shirt"></i></div>
        <div class="work-industry">アパレル</div>
        <div class="work-result">広告ROI<strong>450%達成</strong></div>
        <p class="work-detail">TikTok広告とインフルエンサー施策の組み合わせで売上4.5倍を達成。</p>
      </div>
      <div class="work-card reveal">
        <div class="work-icon"><i class="fas fa-spa"></i></div>
        <div class="work-industry">美容・コスメ</div>
        <div class="work-result">月間問い合わせ<strong>10倍増</strong></div>
        <p class="work-detail">SEO対策とコンテンツマーケティングで検索上位表示を実現し、リード獲得を大幅改善。</p>
      </div>
      <div class="work-card reveal">
        <div class="work-icon"><i class="fas fa-building"></i></div>
        <div class="work-industry">不動産</div>
        <div class="work-result">Web経由売上<strong>2倍成長</strong></div>
        <p class="work-detail">Google広告の最適化とLPリニューアルで、コンバージョン率を2倍に改善。</p>
      </div>
    </div>
  </div>
</section>

<!-- RECRUIT -->
<section class="section recruit" id="recruit">
  <div class="container">
    <div class="recruit-inner">
      <div class="recruit-text">
        <div class="section-label reveal">Recruit</div>
        <h2 class="section-title reveal">
          未来を創る<br />
          <span class="gradient-text">仲間を募集中</span>
        </h2>
        <p class="recruit-lead reveal">
          れーゔは、高い志と専門性を持つ仲間が最高のパフォーマンスを発揮できる環境を整えています。一人ひとりのキャリアを尊重し、共に成長できる職場です。
        </p>
        <ul class="recruit-points reveal">
          <li><i class="fas fa-circle-check"></i> 実力主義の評価制度</li>
          <li><i class="fas fa-circle-check"></i> 最新のマーケティングスキルが身につく</li>
          <li><i class="fas fa-circle-check"></i> 多様なクライアントとの成長機会</li>
          <li><i class="fas fa-circle-check"></i> 裁量を持った働き方</li>
        </ul>
        <a href="#contact" class="btn btn-primary reveal">採用に応募する <i class="fas fa-arrow-right"></i></a>
      </div>
      <div class="recruit-visual reveal">
        <div class="recruit-card">
          <div class="recruit-card-label">OPEN POSITION</div>
          <div class="recruit-positions">
            <div class="position-item">
              <span class="position-tag">正社員</span>
              <span class="position-name">SNSマーケター</span>
              <span class="position-arrow">→</span>
            </div>
            <div class="position-item">
              <span class="position-tag">正社員</span>
              <span class="position-name">Webディレクター</span>
              <span class="position-arrow">→</span>
            </div>
            <div class="position-item">
              <span class="position-tag">正社員</span>
              <span class="position-name">Web広告運用担当</span>
              <span class="position-arrow">→</span>
            </div>
            <div class="position-item">
              <span class="position-tag">アルバイト</span>
              <span class="position-name">コンテンツクリエイター</span>
              <span class="position-arrow">→</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- CONTACT -->
<section class="section contact" id="contact">
  <div class="container">
    <div class="contact-inner">
      <div class="section-label reveal" style="text-align:center">Contact</div>
      <h2 class="section-title centered reveal">お問い合わせ</h2>
      <p class="section-desc reveal">
        サービスに関するご質問・ご相談は、お気軽にお問い合わせください。<br />
        担当者より2営業日以内にご連絡いたします。
      </p>
      <form class="contact-form reveal" id="contactForm">
        <div class="form-row">
          <div class="form-group">
            <label>会社名 <span class="required">*</span></label>
            <input type="text" name="company" placeholder="株式会社〇〇" required />
          </div>
          <div class="form-group">
            <label>お名前 <span class="required">*</span></label>
            <input type="text" name="name" placeholder="山田 太郎" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>メールアドレス <span class="required">*</span></label>
            <input type="email" name="email" placeholder="info@example.com" required />
          </div>
          <div class="form-group">
            <label>電話番号</label>
            <input type="tel" name="tel" placeholder="090-0000-0000" />
          </div>
        </div>
        <div class="form-group">
          <label>ご相談内容 <span class="required">*</span></label>
          <select name="service" required>
            <option value="">選択してください</option>
            <option value="sns">SNS運用支援</option>
            <option value="ads">Web広告運用</option>
            <option value="seo">SEO対策</option>
            <option value="influencer">インフルエンサーマーケティング</option>
            <option value="content">コンテンツ制作</option>
            <option value="web">Web制作・LP制作</option>
            <option value="other">その他</option>
          </select>
        </div>
        <div class="form-group">
          <label>メッセージ <span class="required">*</span></label>
          <textarea name="message" rows="5" placeholder="ご相談内容をご記入ください" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-full">送信する <i class="fas fa-paper-plane"></i></button>
      </form>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer class="footer">
  <div class="footer-top">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="/" class="logo footer-logo">
            <span class="logo-reve">RÊVE</span>
            <span class="logo-sub">株式会社れーゔ</span>
          </a>
          <p class="footer-tagline">人生を担える会社へ。</p>
          <div class="footer-sns">
            <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="#" aria-label="X(Twitter)"><i class="fab fa-x-twitter"></i></a>
            <a href="#" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>
            <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
          </div>
        </div>
        <div class="footer-nav-block">
          <h4>Company</h4>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#works">支援実績</a></li>
            <li><a href="#recruit">採用情報</a></li>
          </ul>
        </div>
        <div class="footer-nav-block">
          <h4>Service</h4>
          <ul>
            <li><a href="#service">SNS運用支援</a></li>
            <li><a href="#service">Web広告運用</a></li>
            <li><a href="#service">SEO対策</a></li>
            <li><a href="#service">コンテンツ制作</a></li>
          </ul>
        </div>
        <div class="footer-nav-block">
          <h4>Contact</h4>
          <ul>
            <li><a href="#contact">お問い合わせ</a></li>
            <li><a href="#recruit">採用エントリー</a></li>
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
// Header scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// Hamburger
const hamburger = document.getElementById('hamburger');
const spNav = document.getElementById('spNav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  spNav.classList.toggle('open');
});
document.querySelectorAll('.sp-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    spNav.classList.remove('open');
  });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// Particles
(function() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 50; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 4 + 1;
    p.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + (Math.random()*100) + '%;animation-duration:' + (Math.random()*15+10) + 's;animation-delay:' + (Math.random()*12) + 's;';
    container.appendChild(p);
  }
})();

// Reveal on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 5) * 0.1 + 's';
  observer.observe(el);
});

// Number counter
function animateNum(el, target) {
  let start = null;
  const step = ts => {
    if (!start) start = ts;
    const prog = Math.min((ts - start) / 1800, 1);
    const eased = 1 - Math.pow(1 - prog, 4);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (prog < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString();
  };
  requestAnimationFrame(step);
}
const numObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { animateNum(e.target, parseInt(e.target.dataset.count, 10)); numObs.unobserve(e.target); }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.number-value[data-count]').forEach(el => numObs.observe(el));

// Contact form
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> 送信しました！';
    btn.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';
    btn.disabled = true;
    setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; btn.disabled = false; form.reset(); }, 3000);
  });
}
</script>
</body>
</html>`)
})

export default app
