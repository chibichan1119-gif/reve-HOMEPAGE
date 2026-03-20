import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>株式会社れーゔ | 人の人生を担える会社へ</title>
  <meta name="description" content="株式会社れーゔは、解体事業・イベント催事事業・アウトソーシング事業・SES事業を展開。働く人と企業の間に真のマッチングを実現します。" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700;900&family=Montserrat:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
  <style>
/* ===================================================
   株式会社れーゔ — Global Styles
   カラー: 白ベース × オレンジ/ゴールドグラデーション
   =================================================== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --white:      #ffffff;
  --off-white:  #faf9f7;
  --cream:      #f5f0e8;
  --text-dark:  #1a1410;
  --text-mid:   #4a3f35;
  --text-light: #8a7e74;
  --border:     #e8e0d4;

  /* Brand gradient: warm orange → gold → coral */
  --grad-start: #e8843a;
  --grad-mid:   #d4a843;
  --grad-end:   #e06060;
  --grad:       linear-gradient(135deg, #e8843a 0%, #d4a843 50%, #e06060 100%);
  --grad-soft:  linear-gradient(135deg, rgba(232,132,58,0.12) 0%, rgba(212,168,67,0.08) 100%);

  --font-jp: 'Noto Sans JP', sans-serif;
  --font-en: 'Montserrat', sans-serif;
  --radius:     20px;
  --radius-sm:  12px;
  --shadow:     0 4px 32px rgba(0,0,0,0.08);
  --shadow-lg:  0 12px 64px rgba(0,0,0,0.12);
  --trans:      0.3s cubic-bezier(0.4,0,0.2,1);
}

html { scroll-behavior: smooth; }
body {
  font-family: var(--font-jp);
  background: var(--white);
  color: var(--text-dark);
  line-height: 1.7;
  overflow-x: hidden;
}
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
ul { list-style: none; }

.container { max-width: 1160px; margin: 0 auto; padding: 0 32px; }
.section { padding: 112px 0; }

/* gradient text */
.g-text {
  background: var(--grad);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* section labels */
.s-label {
  font-family: var(--font-en);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: var(--grad-start);
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}
.s-label::before {
  content: '';
  display: block;
  width: 28px;
  height: 2px;
  background: var(--grad);
  border-radius: 2px;
  flex-shrink: 0;
}

.s-title {
  font-size: clamp(26px, 3.8vw, 44px);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: var(--text-dark);
  margin-bottom: 20px;
}
.s-title.center { text-align: center; }
.s-desc {
  font-size: 15px;
  color: var(--text-light);
  line-height: 1.95;
  text-align: center;
  max-width: 640px;
  margin: 0 auto 64px;
}

/* buttons */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 36px;
  border-radius: 50px;
  font-family: var(--font-jp);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition: var(--trans);
  cursor: pointer;
  border: none;
}
.btn-grad {
  background: var(--grad);
  color: var(--white);
  box-shadow: 0 6px 28px rgba(232,132,58,0.38);
}
.btn-grad:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(232,132,58,0.5); }
.btn-outline {
  background: transparent;
  color: var(--text-dark);
  border: 1.5px solid var(--border);
}
.btn-outline:hover { border-color: var(--grad-start); color: var(--grad-start); background: rgba(232,132,58,0.04); }
.btn-white {
  background: var(--white);
  color: var(--text-dark);
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
}
.btn-white:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(0,0,0,0.15); }
.btn-full { width: 100%; justify-content: center; }

/* reveal animation */
.reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
.reveal.active { opacity: 1; transform: translateY(0); }

/* divider */
.divider {
  width: 48px; height: 3px;
  background: var(--grad);
  border-radius: 3px;
  margin: 20px 0 32px;
}
.divider.center { margin: 20px auto 32px; }

/* ===================== HEADER ===================== */
.header {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  transition: background var(--trans), box-shadow var(--trans);
}
.header.scrolled {
  background: rgba(255,255,255,0.92);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 1px 0 var(--border);
}
.header-inner {
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 48px;
}
.logo {
  display: flex; align-items: center; gap: 12px;
}
.logo-mark {
  width: 38px; height: 38px;
  background: var(--grad);
  border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.logo-mark svg { width: 22px; height: 22px; fill: white; }
.logo-text { display: flex; flex-direction: column; line-height: 1; }
.logo-en {
  font-family: var(--font-en); font-size: 18px; font-weight: 800;
  letter-spacing: 0.12em;
  background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.logo-jp { font-size: 9px; color: var(--text-light); letter-spacing: 0.14em; margin-top: 2px; }

.nav-list { display: flex; align-items: center; gap: 36px; }
.nav-link {
  font-family: var(--font-en); font-size: 12px; font-weight: 600; letter-spacing: 0.1em;
  color: var(--text-mid); transition: color var(--trans); position: relative;
}
.nav-link::after {
  content: ''; position: absolute; bottom: -3px; left: 0; right: 0; height: 2px;
  background: var(--grad); border-radius: 2px; transform: scaleX(0); transition: transform var(--trans);
}
.nav-link:hover { color: var(--grad-start); }
.nav-link:hover::after { transform: scaleX(1); }
.nav-cta {
  font-family: var(--font-en); font-size: 12px; font-weight: 700; letter-spacing: 0.08em;
  padding: 10px 22px; border-radius: 50px; background: var(--grad); color: var(--white);
  box-shadow: 0 4px 16px rgba(232,132,58,0.35); transition: var(--trans);
}
.nav-cta:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(232,132,58,0.5); }

.hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 4px; }
.hamburger span { display: block; width: 24px; height: 2px; background: var(--text-dark); border-radius: 2px; transition: var(--trans); }
.hamburger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger.active span:nth-child(2) { opacity: 0; }
.hamburger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

.sp-nav { display: none; overflow: hidden; max-height: 0; transition: max-height 0.4s ease; background: rgba(255,255,255,0.97); backdrop-filter: blur(20px); border-top: 1px solid var(--border); }
.sp-nav.open { max-height: 360px; }
.sp-nav-list { padding: 16px 24px 28px; display: flex; flex-direction: column; }
.sp-nav-link { font-family: var(--font-en); font-size: 14px; font-weight: 600; letter-spacing: 0.08em; color: var(--text-mid); padding: 16px 0; border-bottom: 1px solid var(--border); display: block; }

/* ===================== HERO ===================== */
.hero {
  min-height: 100vh; display: flex; align-items: center; position: relative; overflow: hidden;
  background: var(--white);
}
/* 右上・左下の光のオーブ */
.hero::before {
  content: ''; position: absolute; top: -10%; right: -5%; width: 600px; height: 600px;
  background: radial-gradient(circle, rgba(232,132,58,0.18) 0%, rgba(212,168,67,0.1) 40%, transparent 70%);
  border-radius: 50%; pointer-events: none;
}
.hero::after {
  content: ''; position: absolute; bottom: -10%; left: -5%; width: 500px; height: 500px;
  background: radial-gradient(circle, rgba(212,168,67,0.12) 0%, rgba(224,96,96,0.06) 50%, transparent 70%);
  border-radius: 50%; pointer-events: none;
}
/* ベージュの斜め帯 */
.hero-band {
  position: absolute; bottom: 0; left: 0; right: 0; height: 120px;
  background: linear-gradient(to bottom, transparent, var(--off-white));
  pointer-events: none;
}

.hero-content {
  position: relative; z-index: 1;
  max-width: 1160px; margin: 0 auto; padding: 0 32px; padding-top: 120px;
  display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center;
}
.hero-left {}
.hero-eyebrow {
  font-family: var(--font-en); font-size: 11px; font-weight: 700; letter-spacing: 0.3em;
  text-transform: uppercase; color: var(--grad-start);
  display: flex; align-items: center; gap: 10px; margin-bottom: 28px;
}
.hero-eyebrow::before { content: ''; width: 28px; height: 2px; background: var(--grad); border-radius: 2px; }
.hero-eyebrow::after { content: 'empowering people. empowering business.'; font-size: 9px; color: var(--text-light); letter-spacing: 0.15em; font-weight: 400; }

.hero-title {
  font-size: clamp(42px, 6vw, 80px); font-weight: 900;
  letter-spacing: -0.025em; line-height: 1.12; margin-bottom: 12px; color: var(--text-dark);
}
.hero-title-accent {
  background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.hero-sub {
  font-family: var(--font-en); font-size: 11px; font-weight: 300; letter-spacing: 0.25em;
  color: var(--text-light); margin-bottom: 32px;
}
.hero-desc {
  font-size: 15px; color: var(--text-mid); line-height: 2; margin-bottom: 48px; max-width: 460px;
}
.hero-btns { display: flex; gap: 14px; flex-wrap: wrap; }

/* Hero right: floating card */
.hero-right { position: relative; }
.hero-card-main {
  background: var(--white); border-radius: var(--radius);
  box-shadow: var(--shadow-lg);
  padding: 40px 36px; position: relative; overflow: hidden;
}
.hero-card-main::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: var(--grad);
}
.hero-card-title {
  font-size: 13px; font-weight: 700; letter-spacing: 0.12em;
  background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  margin-bottom: 24px; font-family: var(--font-en);
}
.hero-biz-list { display: flex; flex-direction: column; gap: 0; }
.hero-biz-item {
  display: flex; align-items: center; gap: 16px;
  padding: 16px 0; border-bottom: 1px solid var(--border);
  transition: var(--trans);
}
.hero-biz-item:last-child { border-bottom: none; }
.hero-biz-num {
  font-family: var(--font-en); font-size: 11px; font-weight: 700;
  color: var(--grad-start); letter-spacing: 0.1em; width: 24px; flex-shrink: 0;
}
.hero-biz-icon {
  width: 40px; height: 40px; border-radius: 10px;
  background: var(--grad-soft); display: flex; align-items: center; justify-content: center;
  font-size: 16px; color: var(--grad-start); flex-shrink: 0;
}
.hero-biz-name { font-size: 14px; font-weight: 600; color: var(--text-dark); }
.hero-biz-name-en { font-family: var(--font-en); font-size: 10px; color: var(--text-light); font-weight: 400; letter-spacing: 0.08em; }

.hero-card-sub {
  position: absolute; bottom: -24px; right: -20px;
  background: var(--grad); border-radius: var(--radius-sm);
  padding: 16px 20px; box-shadow: 0 8px 32px rgba(232,132,58,0.4);
  color: var(--white); text-align: center;
}
.hero-card-sub .num { font-family: var(--font-en); font-size: 28px; font-weight: 800; line-height: 1; }
.hero-card-sub .label { font-size: 10px; font-weight: 500; letter-spacing: 0.08em; opacity: 0.9; margin-top: 4px; }

.hero-scroll {
  position: absolute; bottom: 48px; left: 50%; transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; gap: 10px; z-index: 2;
}
.hero-scroll span { font-family: var(--font-en); font-size: 9px; font-weight: 600; letter-spacing: 0.3em; color: var(--text-light); }
.scroll-line { width: 1px; height: 56px; background: linear-gradient(to bottom, var(--grad-start), transparent); animation: scrollAnim 2s ease infinite; }
@keyframes scrollAnim { 0%,100% { opacity: 1; transform: scaleY(1); } 50% { opacity: 0.4; transform: scaleY(0.6); } }

/* ===================== ABOUT ===================== */
.about { background: var(--off-white); position: relative; overflow: hidden; }
.about::before {
  content: ''; position: absolute; top: -200px; right: -200px; width: 600px; height: 600px;
  background: radial-gradient(circle, rgba(232,132,58,0.07) 0%, transparent 70%);
  border-radius: 50%;
}
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
.about-lead { font-size: 15px; color: var(--text-mid); line-height: 2.1; margin-bottom: 20px; }
.about-reve { font-size: 14px; color: var(--text-light); line-height: 2; margin-bottom: 40px; }
.about-reve strong { color: var(--grad-start); font-weight: 700; }
.about-vision {
  display: flex; flex-direction: column; gap: 16px;
}
.vision-card {
  background: var(--white); border-radius: var(--radius-sm); padding: 24px 24px;
  display: flex; align-items: flex-start; gap: 16px;
  border: 1px solid var(--border); transition: var(--trans);
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
}
.vision-card:hover { box-shadow: var(--shadow); transform: translateY(-3px); border-color: rgba(232,132,58,0.2); }
.vision-icon {
  width: 44px; height: 44px; border-radius: 10px; background: var(--grad);
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; color: var(--white); flex-shrink: 0;
}
.vision-card h3 { font-size: 15px; font-weight: 700; margin-bottom: 6px; }
.vision-card p { font-size: 13px; color: var(--text-light); line-height: 1.7; }

/* ===================== TICKER ===================== */
.ticker-wrap {
  background: var(--cream); overflow: hidden;
  border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
  padding: 14px 0;
}
.ticker { display: flex; gap: 40px; white-space: nowrap; animation: ticker 28s linear infinite; width: max-content; }
.ticker span { font-family: var(--font-jp); font-size: 13px; font-weight: 500; color: var(--text-mid); letter-spacing: 0.04em; }
.ticker-sep { color: var(--grad-start) !important; }
@keyframes ticker { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

/* ===================== SERVICE ===================== */
.service { background: var(--white); }
.service-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; }
.service-card {
  border-radius: var(--radius); border: 1px solid var(--border);
  background: var(--white); overflow: hidden; transition: var(--trans);
  box-shadow: 0 2px 16px rgba(0,0,0,0.05);
}
.service-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); border-color: rgba(232,132,58,0.2); }
.service-card-top {
  padding: 36px 32px 28px;
  background: linear-gradient(135deg, var(--off-white) 0%, var(--cream) 100%);
  border-bottom: 1px solid var(--border); position: relative; overflow: hidden;
}
.service-card-top::after {
  content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 3px; background: var(--grad);
}
.service-num {
  font-family: var(--font-en); font-size: 11px; font-weight: 700; letter-spacing: 0.22em;
  color: var(--text-light); margin-bottom: 12px;
}
.service-icon-wrap {
  width: 56px; height: 56px; border-radius: 14px; background: var(--grad);
  display: flex; align-items: center; justify-content: center; font-size: 22px;
  color: var(--white); margin-bottom: 16px;
  box-shadow: 0 6px 24px rgba(232,132,58,0.35);
}
.service-en {
  font-family: var(--font-en); font-size: 11px; font-weight: 500; color: var(--text-light);
  letter-spacing: 0.12em; margin-bottom: 8px;
}
.service-name { font-size: 22px; font-weight: 700; color: var(--text-dark); letter-spacing: 0.02em; }
.service-card-body { padding: 28px 32px 32px; }
.service-lead { font-size: 14px; color: var(--text-mid); line-height: 1.9; margin-bottom: 24px; }
.service-list { display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px; }
.service-list li {
  display: flex; align-items: flex-start; gap: 10px;
  font-size: 13px; color: var(--text-mid); line-height: 1.6;
}
.service-list li::before {
  content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--grad);
  flex-shrink: 0; margin-top: 6px;
}
.service-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.service-tags span {
  font-size: 11px; font-weight: 600; padding: 4px 12px; border-radius: 50px;
  background: var(--grad-soft); color: var(--grad-start); border: 1px solid rgba(232,132,58,0.2);
  letter-spacing: 0.02em;
}

/* SERVICE DETAIL */
.service-detail { background: var(--off-white); padding: 0; }
.detail-section { padding: 80px 0; border-bottom: 1px solid var(--border); }
.detail-section:last-child { border-bottom: none; }
.detail-section:nth-child(even) { background: var(--white); }
.detail-inner { display: grid; grid-template-columns: 1fr 1.3fr; gap: 72px; align-items: start; }
.detail-inner.reverse { direction: rtl; }
.detail-inner.reverse > * { direction: ltr; }
.detail-num {
  font-family: var(--font-en); font-size: 80px; font-weight: 900; line-height: 1;
  background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text; opacity: 0.15; margin-bottom: -20px;
}
.detail-head {}
.detail-title { font-size: 26px; font-weight: 700; margin-bottom: 12px; }
.detail-desc { font-size: 14px; color: var(--text-mid); line-height: 2; margin-bottom: 28px; }
.detail-body {}
.detail-block-title {
  font-size: 13px; font-weight: 700; letter-spacing: 0.12em;
  color: var(--grad-start); margin-bottom: 12px; font-family: var(--font-en);
  text-transform: uppercase;
}
.detail-list { display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px; }
.detail-list li {
  display: flex; align-items: flex-start; gap: 10px;
  font-size: 13.5px; color: var(--text-mid); line-height: 1.65;
}
.detail-list li i { color: var(--grad-start); font-size: 13px; flex-shrink: 0; margin-top: 3px; }
.achievements {
  background: var(--white); border-radius: var(--radius-sm); padding: 20px 24px;
  border: 1px solid var(--border); margin-top: 8px;
}
.achievements-title {
  font-size: 12px; font-weight: 700; color: var(--text-light);
  letter-spacing: 0.15em; text-transform: uppercase; font-family: var(--font-en); margin-bottom: 14px;
}
.achievement-item {
  display: flex; align-items: flex-start; gap: 10px;
  font-size: 13px; color: var(--text-dark); padding: 8px 0;
  border-bottom: 1px solid var(--border);
}
.achievement-item:last-child { border-bottom: none; }
.achievement-item::before {
  content: '✦'; color: var(--grad-start); font-size: 10px; flex-shrink: 0; margin-top: 2px;
}

/* ===================== COMPANY ===================== */
.company { background: var(--white); }
.company-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; align-items: start; }
.company-table { width: 100%; border-collapse: collapse; margin-top: 16px; }
.company-table tr { border-bottom: 1px solid var(--border); }
.company-table tr:first-child { border-top: 1px solid var(--border); }
.company-table th {
  padding: 18px 0; width: 130px; font-size: 13px; font-weight: 600;
  color: var(--text-light); vertical-align: top; letter-spacing: 0.04em;
}
.company-table td {
  padding: 18px 0 18px 16px; font-size: 14px; color: var(--text-dark); line-height: 1.8;
}
.company-map-placeholder {
  border-radius: var(--radius); overflow: hidden; height: 340px;
  background: var(--cream); border: 1px solid var(--border);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px;
}
.company-map-placeholder i { font-size: 40px; color: var(--grad-start); opacity: 0.4; }
.company-map-placeholder p { font-size: 13px; color: var(--text-light); }
.company-map-placeholder a {
  font-size: 13px; font-weight: 600; color: var(--grad-start);
  padding: 8px 20px; border-radius: 50px; border: 1px solid rgba(232,132,58,0.3);
  transition: var(--trans);
}
.company-map-placeholder a:hover { background: rgba(232,132,58,0.06); }

/* ===================== CONTACT ===================== */
.contact { background: var(--off-white); }
.contact-inner { max-width: 720px; margin: 0 auto; }
.contact-form { display: flex; flex-direction: column; gap: 20px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-group { display: flex; flex-direction: column; gap: 8px; }
.form-group label { font-size: 13px; font-weight: 600; color: var(--text-mid); }
.required { color: var(--grad-start); margin-left: 3px; }
.form-group input, .form-group select, .form-group textarea {
  background: var(--white); border: 1px solid var(--border);
  border-radius: var(--radius-sm); padding: 13px 16px;
  font-family: var(--font-jp); font-size: 14px; color: var(--text-dark);
  transition: border-color var(--trans), box-shadow var(--trans); outline: none; width: 100%;
}
.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
  border-color: var(--grad-start); box-shadow: 0 0 0 3px rgba(232,132,58,0.12);
}
.form-group textarea { resize: vertical; min-height: 120px; }
.form-group select option { background: var(--white); color: var(--text-dark); }
.form-notice { font-size: 12px; color: var(--text-light); text-align: center; margin-top: 4px; }

/* ===================== CTA BAND ===================== */
.cta-band {
  background: var(--grad); padding: 80px 0; text-align: center; position: relative; overflow: hidden;
}
.cta-band::before {
  content: '— trust incorporated.'; font-family: var(--font-en); font-size: 10px;
  letter-spacing: 0.3em; color: rgba(255,255,255,0.3); position: absolute;
  bottom: 24px; left: 50%; transform: translateX(-50%); white-space: nowrap;
}
.cta-band h2 { font-size: clamp(26px, 4vw, 40px); font-weight: 700; color: var(--white); margin-bottom: 12px; }
.cta-band p { font-size: 15px; color: rgba(255,255,255,0.85); margin-bottom: 40px; line-height: 1.8; }
.cta-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

/* ===================== FOOTER ===================== */
.footer { background: var(--text-dark); color: rgba(255,255,255,0.7); }
.footer-top { padding: 72px 0 56px; border-bottom: 1px solid rgba(255,255,255,0.08); }
.footer-grid { display: grid; grid-template-columns: 1.8fr 1fr 1fr 1fr; gap: 48px; }
.footer-logo-wrap { margin-bottom: 16px; }
.footer-logo-en {
  font-family: var(--font-en); font-size: 20px; font-weight: 800; letter-spacing: 0.12em;
  background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.footer-logo-jp { font-size: 10px; color: rgba(255,255,255,0.35); letter-spacing: 0.14em; margin-top: 2px; }
.footer-tagline { font-size: 13px; color: rgba(255,255,255,0.45); margin-bottom: 24px; line-height: 1.7; }
.footer-address { font-size: 12px; color: rgba(255,255,255,0.35); line-height: 1.9; }
.footer-nav-block h4 { font-family: var(--font-en); font-size: 10px; font-weight: 700; letter-spacing: 0.22em; color: rgba(255,255,255,0.9); margin-bottom: 18px; }
.footer-nav-block ul { display: flex; flex-direction: column; gap: 12px; }
.footer-nav-block li a { font-size: 13px; color: rgba(255,255,255,0.45); transition: color var(--trans); }
.footer-nav-block li a:hover { color: var(--white); }
.footer-bottom { padding: 20px 0; }
.footer-bottom .container { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.copyright { font-size: 12px; color: rgba(255,255,255,0.2); font-family: var(--font-en); }
.footer-links { display: flex; gap: 20px; }
.footer-links a { font-size: 11px; color: rgba(255,255,255,0.2); transition: color var(--trans); }
.footer-links a:hover { color: rgba(255,255,255,0.5); }

/* ===================== RESPONSIVE ===================== */
@media (max-width: 1024px) {
  .hero-content { grid-template-columns: 1fr; gap: 48px; }
  .hero-right { display: none; }
  .about-grid, .company-grid { grid-template-columns: 1fr; gap: 48px; }
  .service-grid { grid-template-columns: 1fr 1fr; }
  .detail-inner, .detail-inner.reverse { grid-template-columns: 1fr; direction: ltr; }
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 36px; }
}
@media (max-width: 768px) {
  .section { padding: 72px 0; }
  .header-inner { padding: 14px 20px; }
  .nav { display: none; }
  .hamburger { display: flex; }
  .sp-nav { display: block; }
  .hero-title { font-size: clamp(38px, 11vw, 60px); }
  .hero-btns { flex-direction: column; }
  .hero-btns .btn { justify-content: center; }
  .service-grid { grid-template-columns: 1fr; }
  .form-row { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr; gap: 28px; }
  .footer-bottom .container { flex-direction: column; text-align: center; }
  .hero-scroll { display: none; }
  .cta-btns { flex-direction: column; align-items: center; }
  .detail-num { font-size: 52px; }
}
  </style>
</head>
<body>

<!-- ===== HEADER ===== -->
<header id="header" class="header">
  <div class="header-inner">
    <a href="/" class="logo">
      <div class="logo-mark">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C9.24 2 7 4.24 7 7s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 12c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/>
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
    <button class="hamburger" id="hamburger" aria-label="メニュー">
      <span></span><span></span><span></span>
    </button>
  </div>
  <nav class="sp-nav" id="spNav">
    <ul class="sp-nav-list">
      <li><a href="#about" class="sp-nav-link">About</a></li>
      <li><a href="#service" class="sp-nav-link">Service</a></li>
      <li><a href="#company" class="sp-nav-link">Company</a></li>
      <li><a href="#contact" class="sp-nav-link">Contact</a></li>
    </ul>
  </nav>
</header>

<!-- ===== HERO ===== -->
<section class="hero" id="top">
  <div class="hero-band"></div>
  <div class="hero-content">
    <div class="hero-left">
      <div class="hero-eyebrow reveal"></div>
      <h1 class="hero-title reveal">
        人の人生を<br />
        <span class="hero-title-accent">担える会社へ。</span>
      </h1>
      <p class="hero-sub reveal">— trust incorporated.</p>
      <p class="hero-desc reveal">
        仕事は人生の大半を占める大切な要素。<br />
        れーゔは、一人ひとりが自分らしく生きるための<br />
        「人生選択」を支援する存在でありたいと考えています。<br />
        <em style="font-style:normal; color:var(--grad-start); font-weight:600;">「reve（れーゔ）」はフランス語で「夢」</em>を意味します。
      </p>
      <div class="hero-btns reveal">
        <a href="#service" class="btn btn-grad">事業内容を見る <i class="fas fa-arrow-right"></i></a>
        <a href="#contact" class="btn btn-outline">お問い合わせ</a>
      </div>
    </div>
    <div class="hero-right reveal">
      <div class="hero-card-main">
        <div class="hero-card-title">OUR BUSINESSES</div>
        <div class="hero-biz-list">
          <div class="hero-biz-item">
            <span class="hero-biz-num">01</span>
            <div class="hero-biz-icon"><i class="fas fa-hard-hat"></i></div>
            <div>
              <div class="hero-biz-name">解体事業</div>
              <div class="hero-biz-name-en">Demolition Business</div>
            </div>
          </div>
          <div class="hero-biz-item">
            <span class="hero-biz-num">02</span>
            <div class="hero-biz-icon"><i class="fas fa-calendar-star"></i></div>
            <div>
              <div class="hero-biz-name">イベント・催事事業</div>
              <div class="hero-biz-name-en">Event & Exhibition</div>
            </div>
          </div>
          <div class="hero-biz-item">
            <span class="hero-biz-num">03</span>
            <div class="hero-biz-icon"><i class="fas fa-briefcase"></i></div>
            <div>
              <div class="hero-biz-name">アウトソーシング事業</div>
              <div class="hero-biz-name-en">BPO</div>
            </div>
          </div>
          <div class="hero-biz-item">
            <span class="hero-biz-num">04</span>
            <div class="hero-biz-icon"><i class="fas fa-laptop-code"></i></div>
            <div>
              <div class="hero-biz-name">SES事業</div>
              <div class="hero-biz-name-en">IT Solutions</div>
            </div>
          </div>
        </div>
      </div>
      <div class="hero-card-sub">
        <div class="num">2024</div>
        <div class="label">ESTABLISHED</div>
      </div>
    </div>
  </div>
  <div class="hero-scroll">
    <span>Scroll</span>
    <div class="scroll-line"></div>
  </div>
</section>

<!-- ===== TICKER ===== -->
<div class="ticker-wrap">
  <div class="ticker">
    <span>解体事業</span><span class="ticker-sep">✦</span>
    <span>イベント・催事事業</span><span class="ticker-sep">✦</span>
    <span>アウトソーシング事業</span><span class="ticker-sep">✦</span>
    <span>SES事業</span><span class="ticker-sep">✦</span>
    <span>人材キャスティング</span><span class="ticker-sep">✦</span>
    <span>内装解体工事</span><span class="ticker-sep">✦</span>
    <span>IT人材育成</span><span class="ticker-sep">✦</span>
    <span>BPO</span><span class="ticker-sep">✦</span>
    <span>解体事業</span><span class="ticker-sep">✦</span>
    <span>イベント・催事事業</span><span class="ticker-sep">✦</span>
    <span>アウトソーシング事業</span><span class="ticker-sep">✦</span>
    <span>SES事業</span><span class="ticker-sep">✦</span>
    <span>人材キャスティング</span><span class="ticker-sep">✦</span>
    <span>内装解体工事</span><span class="ticker-sep">✦</span>
  </div>
</div>

<!-- ===== ABOUT ===== -->
<section class="section about" id="about">
  <div class="container">
    <div class="about-grid">
      <div class="reveal">
        <div class="s-label">About us</div>
        <h2 class="s-title">私たちについて</h2>
        <div class="divider"></div>
        <p class="about-lead">
          株式会社れーゔは、仕事を通じて人々の人生に新たな選択肢と可能性を提供します。
          仕事は人生の大半を占める大切な要素であり、私たちは単なる雇用の仲介ではなく、
          一人ひとりが自分らしく生きるための「人生選択」を支援する存在でありたいと考えています。
        </p>
        <p class="about-reve">
          <strong>「reve（れーゔ）」はフランス語で「夢」を意味します。</strong><br />
          この名前には、夢を持ち、それを実現するための挑戦を支えるという想いが込められています。
          私たちは、働く人と企業の間に真のマッチングを実現し、個々の成長、企業の発展、そして社会全体の活力につなげます。
        </p>
        <a href="#service" class="btn btn-grad">事業内容を見る <i class="fas fa-arrow-right"></i></a>
      </div>
      <div class="about-vision">
        <div class="vision-card reveal">
          <div class="vision-icon"><i class="fas fa-star"></i></div>
          <div>
            <h3>夢を描ける場所</h3>
            <p>れーゔは夢を描ける場所。自分らしいキャリアを歩むための最初の一歩を、私たちと共に踏み出せます。</p>
          </div>
        </div>
        <div class="vision-card reveal">
          <div class="vision-icon"><i class="fas fa-handshake"></i></div>
          <div>
            <h3>真のマッチング</h3>
            <p>働く人と企業の間に真のマッチングを実現。双方の成長と、社会全体の活力につなげます。</p>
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

<!-- ===== SERVICE OVERVIEW ===== -->
<section class="section service" id="service">
  <div class="container">
    <div class="s-label reveal" style="justify-content:center">Service</div>
    <h2 class="s-title center reveal">事業内容</h2>
    <div class="divider center"></div>
    <p class="s-desc reveal">
      解体・イベント・アウトソーシング・SESの4事業を展開。<br />
      人と企業をつなぎ、現場から未来を創ります。
    </p>
    <div class="service-grid">
      <!-- 01 解体 -->
      <div class="service-card reveal">
        <div class="service-card-top">
          <div class="service-num">01</div>
          <div class="service-icon-wrap"><i class="fas fa-hard-hat"></i></div>
          <div class="service-en">Demolition Business</div>
          <div class="service-name">解体事業</div>
        </div>
        <div class="service-card-body">
          <p class="service-lead">
            内装解体を中心に、商業施設・オフィス・住宅など幅広い現場に対応。
            請負工事から常用作業員の手配まで柔軟に対応いたします。
          </p>
          <div class="service-tags">
            <span>内装解体</span><span>スケルトン解体</span><span>原状回復</span><span>廃材搬出</span>
          </div>
        </div>
      </div>
      <!-- 02 イベント -->
      <div class="service-card reveal">
        <div class="service-card-top">
          <div class="service-num">02</div>
          <div class="service-icon-wrap"><i class="fas fa-calendar-check"></i></div>
          <div class="service-en">Event & Exhibition</div>
          <div class="service-name">イベント・催事事業</div>
        </div>
        <div class="service-card-body">
          <p class="service-lead">
            イベント運営における人材キャスティングから当日の現場統括まで、トータルでサポート。
            短期催事から長期運営案件まで対応可能です。
          </p>
          <div class="service-tags">
            <span>人材キャスティング</span><span>現場統括</span><span>設営・撤去</span><span>受付・案内</span>
          </div>
        </div>
      </div>
      <!-- 03 BPO -->
      <div class="service-card reveal">
        <div class="service-card-top">
          <div class="service-num">03</div>
          <div class="service-icon-wrap"><i class="fas fa-briefcase"></i></div>
          <div class="service-en">Business Process Outsourcing</div>
          <div class="service-name">アウトソーシング事業</div>
        </div>
        <div class="service-card-body">
          <p class="service-lead">
            企業様の業務負担軽減および効率化を目的とした人材支援。
            必要人数・稼働期間に応じた柔軟な対応が可能です。
          </p>
          <div class="service-tags">
            <span>コールセンター</span><span>カスタマーサポート</span><span>データ入力</span><span>事務処理</span>
          </div>
        </div>
      </div>
      <!-- 04 SES -->
      <div class="service-card reveal">
        <div class="service-card-top">
          <div class="service-num">04</div>
          <div class="service-icon-wrap"><i class="fas fa-laptop-code"></i></div>
          <div class="service-en">SES / IT Solutions</div>
          <div class="service-name">SES事業</div>
        </div>
        <div class="service-card-body">
          <p class="service-lead">
            未経験人材の育成からエンジニアの技術提供まで一貫対応。
            企業様のIT課題解決を人材面から支援いたします。
          </p>
          <div class="service-tags">
            <span>IT基礎研修</span><span>エンジニア育成</span><span>常駐型提供</span><span>システム開発支援</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== SERVICE DETAIL ===== -->
<div class="service-detail" id="service-detail">
  <!-- 01 解体 -->
  <div class="detail-section">
    <div class="container">
      <div class="detail-inner">
        <div class="detail-head">
          <div class="detail-num reveal">01</div>
          <div class="s-label reveal">Demolition Business</div>
          <h3 class="detail-title reveal">解体事業</h3>
          <div class="divider reveal"></div>
          <p class="detail-desc reveal">
            内装解体を中心に、商業施設・オフィス・住宅など幅広い現場に対応しております。
            請負工事から常用作業員の手配まで、お客様のご要望に合わせた柔軟な体制構築が可能です。
            現場調査から施工計画、安全対策の徹底、工程管理まで一貫して対応。
            スピードと丁寧さを両立した施工を強みとしております。
          </p>
        </div>
        <div class="detail-body">
          <div class="detail-block-title reveal">業務内容</div>
          <ul class="detail-list reveal">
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
            <div class="achievements-title">Main Achievements</div>
            <div class="achievement-item">某地方銀行 内装解体工事</div>
            <div class="achievement-item">テナント解体工事（請負）</div>
            <div class="achievement-item">マンション一室 解体工事（請負）</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 02 イベント -->
  <div class="detail-section">
    <div class="container">
      <div class="detail-inner reverse">
        <div class="detail-head">
          <div class="detail-num reveal">02</div>
          <div class="s-label reveal">Event & Exhibition</div>
          <h3 class="detail-title reveal">イベント・催事事業</h3>
          <div class="divider reveal"></div>
          <p class="detail-desc reveal">
            イベント運営における人材キャスティングから当日の現場統括まで、トータルでサポートいたします。
            短期催事から長期運営案件まで対応可能です。
            大規模イベントから商業施設内催事まで、現場を円滑に回す運営体制を構築いたします。
          </p>
        </div>
        <div class="detail-body">
          <div class="detail-block-title reveal">業務内容</div>
          <ul class="detail-list reveal">
            <li><i class="fas fa-check-circle"></i>イベントスタッフのキャスティング</li>
            <li><i class="fas fa-check-circle"></i>現場ディレクター・責任者配置</li>
            <li><i class="fas fa-check-circle"></i>設営・撤去作業</li>
            <li><i class="fas fa-check-circle"></i>受付・案内業務</li>
            <li><i class="fas fa-check-circle"></i>レジ対応・物販管理</li>
            <li><i class="fas fa-check-circle"></i>来場者誘導・導線管理</li>
            <li><i class="fas fa-check-circle"></i>ブース運営管理</li>
            <li><i class="fas fa-check-circle"></i>運営マニュアル作成・スタッフ教育</li>
            <li><i class="fas fa-check-circle"></i>長期展示会・催事の常駐運営</li>
          </ul>
          <div class="achievements reveal">
            <div class="achievements-title">Main Achievements</div>
            <div class="achievement-item">デフリンピック 文字保証 5ブース運営業務</div>
            <div class="achievement-item">東京都庁 オリンピック展示場 運営業務（6ヶ月）</div>
            <div class="achievement-item">羽田空港 保安検査場 運営業務</div>
            <div class="achievement-item">世田谷ハーフマラソン 設置コーンエリア請負</div>
            <div class="achievement-item">ハイブランド POP UP 運営業務（3ヶ月）</div>
            <div class="achievement-item">某企業 株主総会 運営業務</div>
            <div class="achievement-item">ポケモン世界大会2023 レジ業務</div>
            <div class="achievement-item">テラスモール湘南 シーサイドマルシェ 運営業務</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 03 BPO -->
  <div class="detail-section">
    <div class="container">
      <div class="detail-inner">
        <div class="detail-head">
          <div class="detail-num reveal">03</div>
          <div class="s-label reveal">Business Process Outsourcing</div>
          <h3 class="detail-title reveal">アウトソーシング事業</h3>
          <div class="divider reveal"></div>
          <p class="detail-desc reveal">
            企業様の業務負担軽減および効率化を目的とした人材支援を行っております。
            必要人数・稼働期間に応じた柔軟な対応が可能です。
            業務内容に応じた適切な人材選定を行い、即戦力として稼働可能な体制を整えます。
          </p>
        </div>
        <div class="detail-body">
          <div class="detail-block-title reveal">業務内容</div>
          <ul class="detail-list reveal">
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
  <div class="detail-section">
    <div class="container">
      <div class="detail-inner reverse">
        <div class="detail-head">
          <div class="detail-num reveal">04</div>
          <div class="s-label reveal">SES / IT Solutions</div>
          <h3 class="detail-title reveal">SES事業</h3>
          <div class="divider reveal"></div>
          <p class="detail-desc reveal">
            未経験人材の育成からエンジニアの技術提供まで一貫対応。
            企業様のIT課題解決を人材面から支援いたします。
            育成と実務を両立した人材供給体制により、持続的なIT支援を実現いたします。
          </p>
        </div>
        <div class="detail-body">
          <div class="detail-block-title reveal">業務内容</div>
          <ul class="detail-list reveal">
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
            <div class="achievements-title">Achievements</div>
            <div class="achievement-item">半年で20名のエンジニア育成・輩出</div>
            <div class="achievement-item">某大手企業への出向および紹介実績</div>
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
    <p class="reveal">れーゔは、挑戦し続けるすべての人と企業のパートナーです。</p>
    <div class="cta-btns">
      <a href="#contact" class="btn btn-white reveal">お問い合わせ <i class="fas fa-arrow-right"></i></a>
    </div>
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
        <table class="company-table reveal">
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
            <td>
              〒160-0022<br />
              東京都新宿区新宿5丁目14-12<br />
              天翔オフィス603
            </td>
          </tr>
          <tr>
            <th>事業内容</th>
            <td>
              解体事業 / イベント・催事事業<br />
              アウトソーシング事業 / SES事業
            </td>
          </tr>
        </table>
      </div>
      <div class="reveal">
        <div class="company-map-placeholder">
          <i class="fas fa-map-marker-alt"></i>
          <p>東京都新宿区新宿5丁目14-12<br />天翔オフィス603</p>
          <a href="https://maps.google.com/?q=東京都新宿区新宿5丁目14-12" target="_blank" rel="noopener">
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
            <option value="demolition">解体事業について</option>
            <option value="event">イベント・催事事業について</option>
            <option value="bpo">アウトソーシング事業について</option>
            <option value="ses">SES事業について</option>
            <option value="recruit">採用について</option>
            <option value="other">その他</option>
          </select>
        </div>
        <div class="form-group">
          <label>メッセージ <span class="required">*</span></label>
          <textarea name="message" rows="5" placeholder="ご相談内容をご記入ください" required></textarea>
        </div>
        <button type="submit" class="btn btn-grad btn-full">
          送信する <i class="fas fa-paper-plane"></i>
        </button>
        <p class="form-notice">※ 個人情報は適切に管理し、第三者への提供は行いません。</p>
      </form>
    </div>
  </div>
</section>

<!-- ===== FOOTER ===== -->
<footer class="footer">
  <div class="footer-top">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-logo-wrap">
            <div class="footer-logo-en">RÊVE</div>
            <div class="footer-logo-jp">株式会社れーゔ</div>
          </div>
          <p class="footer-tagline">
            人の人生を担える会社へ。<br />
            夢を描ける場所、そして<br />
            その夢を叶える場所として。
          </p>
          <address class="footer-address" style="font-style:normal">
            〒160-0022<br />
            東京都新宿区新宿5丁目14-12<br />
            天翔オフィス603
          </address>
        </div>
        <div class="footer-nav-block">
          <h4>Company</h4>
          <ul>
            <li><a href="#about">About us</a></li>
            <li><a href="#company">会社情報</a></li>
            <li><a href="#contact">採用情報</a></li>
          </ul>
        </div>
        <div class="footer-nav-block">
          <h4>Service</h4>
          <ul>
            <li><a href="#service-detail">解体事業</a></li>
            <li><a href="#service-detail">イベント・催事事業</a></li>
            <li><a href="#service-detail">アウトソーシング事業</a></li>
            <li><a href="#service-detail">SES事業</a></li>
          </ul>
        </div>
        <div class="footer-nav-block">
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
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }
  });
});

// Reveal on scroll
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

// Stagger siblings
const revealGroups = {};
document.querySelectorAll('.reveal').forEach(el => {
  const key = el.parentElement;
  if (!revealGroups[key]) revealGroups[key] = [];
  revealGroups[key].push(el);
});
document.querySelectorAll('.reveal').forEach((el, i) => {
  const siblings = Array.from(el.parentElement.querySelectorAll('.reveal'));
  const idx = siblings.indexOf(el);
  el.style.transitionDelay = Math.min(idx * 0.12, 0.4) + 's';
  revealObs.observe(el);
});

// Contact form
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> 送信しました！ありがとうございます。';
    btn.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';
    btn.style.boxShadow = 'none';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.background = '';
      btn.style.boxShadow = '';
      btn.disabled = false;
      form.reset();
    }, 4000);
  });
}
</script>
</body>
</html>`)
})

export default app
