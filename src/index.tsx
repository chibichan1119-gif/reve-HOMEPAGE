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
  <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;400;500;700&family=Noto+Sans+JP:wght@300;400;500;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
  <style>
/* ============================================================
   株式会社れーゔ — ホームページ
   カラー: #FFFFFF, #F2EBDC, #FDE78A, #E78F59, #AF5D36, #4A3626
   ============================================================ */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --white:       #FFFFFF;
  --bg-beige:    #F9F4EC;
  --bg-band:     #F2EBDC;
  --orb-yellow:  #FDE78A;
  --orange:      #E78F59;
  --brown:       #AF5D36;
  --text-dark:   #4A3626;
  --text-mid:    #7A6555;
  --text-light:  #A89282;
  --border:      #E8DDD0;
  --grad:        linear-gradient(135deg, #E78F59 0%, #D4783A 50%, #AF5D36 100%);
  --grad-soft:   linear-gradient(135deg, rgba(231,143,89,0.12) 0%, rgba(175,93,54,0.06) 100%);
  --font-serif:  'Noto Serif JP', serif;
  --font-sans:   'Noto Sans JP', sans-serif;
  --font-en:     'Montserrat', sans-serif;
  --radius:      20px;
  --radius-sm:   12px;
  --shadow:      0 4px 32px rgba(74,54,38,0.08);
  --shadow-lg:   0 12px 64px rgba(74,54,38,0.14);
  --trans:       0.35s cubic-bezier(0.4,0,0.2,1);
}

html { scroll-behavior: smooth; }
body {
  font-family: var(--font-sans);
  background: var(--white);
  color: var(--text-dark);
  line-height: 1.75;
  overflow-x: hidden;
}
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
ul { list-style: none; }
.container { max-width: 1160px; margin: 0 auto; padding: 0 40px; }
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
  font-size: 11px; font-weight: 600; letter-spacing: 0.35em; text-transform: uppercase;
  color: var(--orange); display: flex; align-items: center; gap: 10px; margin-bottom: 16px;
}
.s-label::before { content:''; display:block; width:24px; height:2px; background:var(--grad); border-radius:2px; flex-shrink:0; }

.s-title { font-family: var(--font-serif); font-size: clamp(26px,3.6vw,42px); font-weight: 700; line-height: 1.3; letter-spacing: 0.04em; color: var(--text-dark); margin-bottom: 20px; }
.s-title.center { text-align: center; }
.s-desc { font-size: 15px; color: var(--text-mid); line-height: 2; text-align: center; max-width: 600px; margin: 0 auto 64px; }

.divider { width: 40px; height: 2px; background: var(--grad); border-radius: 2px; margin: 20px 0 32px; }
.divider.center { margin: 20px auto 32px; }

/* buttons */
.btn {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 14px 36px; border-radius: 50px; font-family: var(--font-sans);
  font-size: 14px; font-weight: 600; letter-spacing: 0.06em;
  transition: var(--trans); cursor: pointer; border: none;
}
.btn-grad { background: var(--grad); color: var(--white); box-shadow: 0 6px 28px rgba(231,143,89,0.4); }
.btn-grad:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(231,143,89,0.55); }
.btn-outline { background: transparent; color: var(--text-dark); border: 1.5px solid var(--border); }
.btn-outline:hover { border-color: var(--orange); color: var(--orange); background: rgba(231,143,89,0.04); }
.btn-white { background: var(--white); color: var(--text-dark); box-shadow: 0 4px 20px rgba(0,0,0,0.12); }
.btn-white:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(0,0,0,0.18); }
.btn-full { width: 100%; justify-content: center; }

/* reveal */
.reveal { opacity:0; transform:translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
.reveal.active { opacity:1; transform:translateY(0); }

/* ======================== HEADER ======================== */
.header {
  position: fixed; top:0; left:0; right:0; z-index: 1000;
  transition: background var(--trans), box-shadow var(--trans);
}
.header.scrolled {
  background: rgba(255,255,255,0.93);
  backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 1px 0 var(--border);
}
.header-inner { display:flex; align-items:center; justify-content:space-between; padding: 18px 48px; }

/* logo */
.logo { display:flex; align-items:center; gap:12px; }
.logo-mark {
  width:40px; height:40px; flex-shrink:0;
}
.logo-mark svg { width:100%; height:100%; }
.logo-text { display:flex; flex-direction:column; line-height:1; }
.logo-en {
  font-family: var(--font-en); font-size:20px; font-weight:800; letter-spacing:0.12em;
  background: var(--grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
}
.logo-jp { font-size:9px; color:var(--text-light); letter-spacing:0.14em; margin-top:3px; }

.nav-list { display:flex; align-items:center; gap:36px; }
.nav-link {
  font-family: var(--font-en); font-size:12px; font-weight:600; letter-spacing:0.12em;
  color:var(--text-mid); transition:color var(--trans); position:relative;
}
.nav-link::after {
  content:''; position:absolute; bottom:-3px; left:0; right:0; height:2px;
  background:var(--grad); border-radius:2px; transform:scaleX(0); transition:transform var(--trans);
}
.nav-link:hover { color:var(--orange); }
.nav-link:hover::after { transform:scaleX(1); }
.nav-cta {
  font-family:var(--font-en); font-size:12px; font-weight:700; letter-spacing:0.1em;
  padding:10px 24px; border-radius:50px; background:var(--grad); color:var(--white);
  box-shadow:0 4px 16px rgba(231,143,89,0.38); transition:var(--trans);
}
.nav-cta:hover { transform:translateY(-2px); box-shadow:0 8px 28px rgba(231,143,89,0.55); }

.hamburger { display:none; flex-direction:column; gap:5px; background:none; border:none; cursor:pointer; padding:4px; }
.hamburger span { display:block; width:24px; height:2px; background:var(--text-dark); border-radius:2px; transition:var(--trans); }
.hamburger.active span:nth-child(1) { transform:translateY(7px) rotate(45deg); }
.hamburger.active span:nth-child(2) { opacity:0; }
.hamburger.active span:nth-child(3) { transform:translateY(-7px) rotate(-45deg); }

.sp-nav { display:none; overflow:hidden; max-height:0; transition:max-height 0.4s ease; background:rgba(255,255,255,0.97); backdrop-filter:blur(20px); border-top:1px solid var(--border); }
.sp-nav.open { max-height:360px; }
.sp-nav-list { padding:16px 24px 28px; display:flex; flex-direction:column; }
.sp-nav-link { font-family:var(--font-en); font-size:14px; font-weight:600; letter-spacing:0.08em; color:var(--text-mid); padding:16px 0; border-bottom:1px solid var(--border); display:block; }

/* ======================== HERO (動画を忠実に再現) ======================== */
.hero {
  min-height: 100vh;
  background: var(--white);
  display: flex; align-items: center;
  position: relative; overflow: hidden;
}

/* ベージュの斜め帯 */
.hero-band {
  position: absolute; top:0; left:-10%; right:-10%; bottom:0;
  background: linear-gradient(
    155deg,
    transparent 0%,
    transparent 38%,
    var(--bg-band) 38%,
    var(--bg-band) 62%,
    transparent 62%,
    transparent 100%
  );
  opacity: 0.55;
  pointer-events: none;
}

/* 右上の大きな光のオーブ */
.hero-orb-tr {
  position: absolute; top: -15%; right: -8%;
  width: 620px; height: 620px; border-radius: 50%;
  background: radial-gradient(circle at 40% 40%,
    rgba(253,231,138,0.55) 0%,
    rgba(231,143,89,0.25) 35%,
    rgba(231,143,89,0.05) 60%,
    transparent 72%
  );
  pointer-events: none;
  animation: orbPulse 6s ease-in-out infinite;
}

/* 左下の小さな光のオーブ */
.hero-orb-bl {
  position: absolute; bottom: -12%; left: -5%;
  width: 400px; height: 400px; border-radius: 50%;
  background: radial-gradient(circle at 60% 60%,
    rgba(253,231,138,0.35) 0%,
    rgba(231,143,89,0.15) 40%,
    transparent 65%
  );
  pointer-events: none;
  animation: orbPulse 8s ease-in-out infinite reverse;
}

@keyframes orbPulse {
  0%,100% { transform: scale(1); opacity:1; }
  50% { transform: scale(1.06); opacity:0.85; }
}

/* 下部のグラデーション帯（ページへの繋ぎ） */
.hero-fade-bottom {
  position: absolute; bottom:0; left:0; right:0; height:100px;
  background: linear-gradient(to bottom, transparent, var(--bg-beige));
  pointer-events: none;
}

.hero-content {
  position: relative; z-index:1;
  width: 100%; max-width: 1160px; margin: 0 auto;
  padding: 0 40px; padding-top: 110px;
  display: grid; grid-template-columns: 1fr 420px; gap: 80px; align-items: center;
}

/* ---- Hero Left: Text ---- */
.hero-left {}

.hero-eyebrow {
  font-family: var(--font-en); font-size: 10px; font-weight: 500;
  letter-spacing: 0.35em; text-transform: lowercase; color: var(--text-light);
  margin-bottom: 36px;
  /* ブラー解除アニメ */
  opacity: 0;
  filter: blur(8px);
  animation: blurFadeIn 1.2s ease 0.3s forwards;
}
.hero-eyebrow .dash { color: var(--orange); margin-right: 4px; }

/* メインコピー: 明朝体・段階的出現 */
.hero-title {
  font-family: var(--font-serif);
  line-height: 1.25;
  letter-spacing: 0.05em;
  margin-bottom: 8px;
}

/* 「人の」「を」「会社へ。」— 細め */
.ht-normal {
  display: block;
  font-size: clamp(36px, 5.5vw, 64px);
  font-weight: 400;
  color: var(--text-dark);
  opacity: 0; filter: blur(10px);
  animation: blurFadeIn 1.4s ease forwards;
}
.ht-normal.line1 { animation-delay: 0.6s; }
.ht-normal.line3 { animation-delay: 1.8s; font-size: clamp(30px, 4vw, 48px); }

/* 「人生」「担える」— 太め・大きめ・オレンジ */
.ht-bold {
  display: inline;
  font-size: clamp(44px, 7vw, 82px);
  font-weight: 700;
  background: var(--grad);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  opacity: 0; filter: blur(10px);
  animation: blurFadeIn 1.4s ease forwards;
}
.ht-bold.word1 { animation-delay: 1.0s; }
.ht-bold.word2 { animation-delay: 1.4s; }

/* 中間行のラップ */
.ht-line2 {
  display: block;
  font-size: clamp(36px, 5.5vw, 64px);
  font-weight: 400;
  color: var(--text-dark);
  opacity: 0; filter: blur(10px);
  animation: blurFadeIn 1.4s ease 1.2s forwards;
}

/* サブコピー */
.hero-sub-top {
  font-family: var(--font-en); font-size: 10px; font-weight: 300;
  letter-spacing: 0.3em; color: var(--text-light); margin-top: 28px;
  opacity: 0; filter: blur(6px);
  animation: blurFadeIn 1.2s ease 2.4s forwards;
}
.hero-sub-top .dash { color: var(--orange); }
.hero-sub-bottom {
  font-family: var(--font-en); font-size: 10px; font-weight: 300;
  letter-spacing: 0.3em; color: var(--text-light); margin-top: 8px;
  opacity: 0; filter: blur(6px);
  animation: blurFadeIn 1.2s ease 2.7s forwards;
}
.hero-sub-bottom .dash { color: var(--orange); }

/* ボタン */
.hero-btns {
  margin-top: 48px; display: flex; gap: 14px; flex-wrap: wrap;
  opacity: 0; transform: translateY(16px);
  animation: slideUp 0.8s ease 3.1s forwards;
}

@keyframes blurFadeIn {
  0% { opacity:0; filter:blur(10px); transform:translateY(8px); }
  100% { opacity:1; filter:blur(0); transform:translateY(0); }
}
@keyframes slideUp {
  0% { opacity:0; transform:translateY(16px); }
  100% { opacity:1; transform:translateY(0); }
}

/* ---- Hero Right: Logo ---- */
.hero-right {
  display: flex; flex-direction:column; align-items:center; justify-content:center;
  gap: 24px;
  opacity: 0; transform: scale(0.9);
  animation: logoReveal 1.6s ease 0.8s forwards;
}
@keyframes logoReveal {
  0% { opacity:0; transform:scale(0.88); filter:blur(4px); }
  100% { opacity:1; transform:scale(1); filter:blur(0); }
}

.hero-logo-mark {
  width: 160px; height: 160px;
}
.hero-logo-mark svg { width:100%; height:100%; }

.hero-logo-name {
  font-family: var(--font-en); font-size: 32px; font-weight: 800;
  letter-spacing: 0.18em;
  background: var(--grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
}
.hero-logo-jp {
  font-family: var(--font-sans); font-size: 12px; font-weight: 400;
  letter-spacing: 0.22em; color: var(--text-light); margin-top: -12px;
}

/* スクロール */
.hero-scroll {
  position: absolute; bottom:40px; left:50%; transform:translateX(-50%);
  display:flex; flex-direction:column; align-items:center; gap:10px; z-index:2;
  opacity:0; animation: slideUp 0.8s ease 3.4s forwards;
}
.hero-scroll span { font-family:var(--font-en); font-size:9px; font-weight:600; letter-spacing:0.3em; color:var(--text-light); }
.scroll-line { width:1px; height:52px; background:linear-gradient(to bottom, var(--orange), transparent); animation:scrollAnim 2s ease infinite; }
@keyframes scrollAnim { 0%,100%{opacity:1;transform:scaleY(1)} 50%{opacity:0.4;transform:scaleY(0.6)} }

/* ======================== TICKER ======================== */
.ticker-wrap {
  background: var(--bg-band); overflow:hidden;
  border-top:1px solid var(--border); border-bottom:1px solid var(--border); padding:13px 0;
}
.ticker { display:flex; gap:44px; white-space:nowrap; animation:ticker 30s linear infinite; width:max-content; }
.ticker span { font-family:var(--font-sans); font-size:13px; font-weight:400; color:var(--text-mid); letter-spacing:0.05em; }
.ticker-sep { color:var(--orange) !important; }
@keyframes ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }

/* ======================== ABOUT ======================== */
.about { background: var(--bg-beige); position:relative; overflow:hidden; }
.about::before {
  content:''; position:absolute; top:-200px; right:-200px; width:600px; height:600px;
  background:radial-gradient(circle, rgba(253,231,138,0.3) 0%, transparent 65%);
  border-radius:50%; pointer-events:none;
}
.about-grid { display:grid; grid-template-columns:1fr 1fr; gap:80px; align-items:center; }
.about-lead { font-family:var(--font-serif); font-size:15px; color:var(--text-mid); line-height:2.1; margin-bottom:20px; }
.about-reve { font-size:14px; color:var(--text-light); line-height:2; margin-bottom:36px; }
.about-reve strong { color:var(--orange); font-weight:700; }
.vision-list { display:flex; flex-direction:column; gap:16px; }
.vision-card {
  background:var(--white); border-radius:var(--radius-sm); padding:22px 24px;
  display:flex; align-items:flex-start; gap:16px; border:1px solid var(--border);
  box-shadow:0 2px 12px rgba(74,54,38,0.05); transition:var(--trans);
}
.vision-card:hover { box-shadow:var(--shadow); transform:translateY(-3px); border-color:rgba(231,143,89,0.25); }
.vision-icon {
  width:42px; height:42px; border-radius:10px; background:var(--grad);
  display:flex; align-items:center; justify-content:center; font-size:17px; color:var(--white); flex-shrink:0;
  box-shadow:0 4px 16px rgba(231,143,89,0.35);
}
.vision-card h3 { font-family:var(--font-serif); font-size:15px; font-weight:700; margin-bottom:5px; }
.vision-card p { font-size:13px; color:var(--text-light); line-height:1.75; }

/* ======================== SERVICE OVERVIEW ======================== */
.service { background:var(--white); }
.service-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:24px; }
.scard {
  border-radius:var(--radius); border:1px solid var(--border); background:var(--white);
  overflow:hidden; transition:var(--trans); box-shadow:0 2px 16px rgba(74,54,38,0.05);
}
.scard:hover { transform:translateY(-6px); box-shadow:var(--shadow-lg); border-color:rgba(231,143,89,0.25); }
.scard-top {
  padding:32px 28px 24px; background:linear-gradient(135deg, var(--bg-beige) 0%, var(--bg-band) 100%);
  border-bottom:1px solid var(--border); position:relative;
}
.scard-top::after { content:''; position:absolute; bottom:0; left:0; right:0; height:3px; background:var(--grad); }
.scard-num { font-family:var(--font-en); font-size:11px; font-weight:600; letter-spacing:0.22em; color:var(--text-light); margin-bottom:14px; }
.scard-icon {
  width:52px; height:52px; border-radius:13px; background:var(--grad);
  display:flex; align-items:center; justify-content:center; font-size:21px; color:var(--white);
  margin-bottom:16px; box-shadow:0 6px 20px rgba(231,143,89,0.4);
}
.scard-en { font-family:var(--font-en); font-size:10px; font-weight:500; letter-spacing:0.14em; color:var(--text-light); margin-bottom:6px; }
.scard-name { font-family:var(--font-serif); font-size:22px; font-weight:700; color:var(--text-dark); }
.scard-body { padding:24px 28px 28px; }
.scard-lead { font-size:13.5px; color:var(--text-mid); line-height:1.9; margin-bottom:20px; }
.scard-tags { display:flex; flex-wrap:wrap; gap:8px; }
.scard-tags span {
  font-size:11px; font-weight:600; padding:4px 12px; border-radius:50px;
  background:var(--grad-soft); color:var(--orange); border:1px solid rgba(231,143,89,0.2);
}

/* ======================== SERVICE DETAIL ======================== */
.sdetail-section { padding:80px 0; }
.sdetail-section:nth-child(even) { background:var(--bg-beige); }
.sdetail-section:nth-child(odd) { background:var(--white); }
.sdetail-inner { display:grid; grid-template-columns:1fr 1.3fr; gap:72px; align-items:start; }
.sdetail-inner.rev { direction:rtl; }
.sdetail-inner.rev > * { direction:ltr; }
.sdetail-bignum {
  font-family:var(--font-en); font-size:88px; font-weight:900; line-height:1;
  background:var(--grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
  opacity:0.12; margin-bottom:-16px;
}
.sdetail-title { font-family:var(--font-serif); font-size:26px; font-weight:700; margin-bottom:12px; }
.sdetail-desc { font-size:14px; color:var(--text-mid); line-height:2; }
.sdetail-block-title {
  font-family:var(--font-en); font-size:11px; font-weight:700; letter-spacing:0.22em;
  color:var(--orange); margin-bottom:14px; text-transform:uppercase;
}
.sdetail-list { display:flex; flex-direction:column; gap:9px; margin-bottom:24px; }
.sdetail-list li { display:flex; align-items:flex-start; gap:10px; font-size:13.5px; color:var(--text-mid); line-height:1.65; }
.sdetail-list li i { color:var(--orange); font-size:12px; flex-shrink:0; margin-top:4px; }
.achievements {
  background:var(--white); border-radius:var(--radius-sm); padding:20px 24px;
  border:1px solid var(--border); margin-top:4px; box-shadow:0 2px 12px rgba(74,54,38,0.04);
}
.sdetail-section:nth-child(even) .achievements { background:var(--white); }
.ach-title { font-family:var(--font-en); font-size:11px; font-weight:700; letter-spacing:0.22em; color:var(--text-light); margin-bottom:12px; }
.ach-item { display:flex; align-items:flex-start; gap:10px; font-size:13px; color:var(--text-dark); padding:8px 0; border-bottom:1px solid var(--border); line-height:1.6; }
.ach-item:last-child { border-bottom:none; }
.ach-item::before { content:'✦'; color:var(--orange); font-size:9px; flex-shrink:0; margin-top:3px; }

/* ======================== CTA BAND ======================== */
.cta-band {
  background:var(--grad); padding:80px 0; text-align:center; position:relative; overflow:hidden;
}
.cta-band::after {
  content:'— trust incorporated.'; font-family:var(--font-en); font-size:10px;
  letter-spacing:0.28em; color:rgba(255,255,255,0.28); position:absolute;
  bottom:22px; left:50%; transform:translateX(-50%); white-space:nowrap;
}
.cta-band h2 { font-family:var(--font-serif); font-size:clamp(24px,3.8vw,38px); font-weight:700; color:var(--white); margin-bottom:14px; line-height:1.4; }
.cta-band p { font-size:15px; color:rgba(255,255,255,0.85); margin-bottom:40px; }

/* ======================== COMPANY ======================== */
.company { background:var(--white); }
.company-grid { display:grid; grid-template-columns:1fr 1.1fr; gap:80px; align-items:start; }
.co-table { width:100%; border-collapse:collapse; margin-top:8px; }
.co-table tr { border-bottom:1px solid var(--border); }
.co-table tr:first-child { border-top:1px solid var(--border); }
.co-table th { padding:16px 0; width:120px; font-size:12px; font-weight:600; color:var(--text-light); vertical-align:top; letter-spacing:0.05em; }
.co-table td { padding:16px 0 16px 16px; font-size:14px; color:var(--text-dark); line-height:1.85; }
.map-box {
  border-radius:var(--radius); overflow:hidden; height:320px;
  background:linear-gradient(135deg, var(--bg-beige), var(--bg-band));
  border:1px solid var(--border);
  display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px;
  box-shadow:var(--shadow);
}
.map-box i { font-size:44px; color:var(--orange); opacity:0.5; }
.map-box p { font-size:13px; color:var(--text-mid); text-align:center; line-height:1.8; }
.map-box a {
  font-size:12px; font-weight:600; color:var(--orange); padding:8px 20px;
  border-radius:50px; border:1.5px solid rgba(231,143,89,0.4);
  transition:var(--trans); display:inline-flex; align-items:center; gap:6px;
}
.map-box a:hover { background:rgba(231,143,89,0.08); }

/* ======================== CONTACT ======================== */
.contact { background:var(--bg-beige); }
.contact-inner { max-width:720px; margin:0 auto; }
.contact-form { display:flex; flex-direction:column; gap:20px; }
.form-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
.form-group { display:flex; flex-direction:column; gap:7px; }
.form-group label { font-size:12px; font-weight:600; color:var(--text-mid); letter-spacing:0.04em; }
.req { color:var(--orange); margin-left:3px; }
.form-group input, .form-group select, .form-group textarea {
  background:var(--white); border:1px solid var(--border); border-radius:var(--radius-sm);
  padding:13px 16px; font-family:var(--font-sans); font-size:14px; color:var(--text-dark);
  transition:border-color var(--trans), box-shadow var(--trans); outline:none; width:100%;
}
.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
  border-color:var(--orange); box-shadow:0 0 0 3px rgba(231,143,89,0.15);
}
.form-group input::placeholder, .form-group textarea::placeholder { color:rgba(74,54,38,0.25); }
.form-group select option { background:var(--white); color:var(--text-dark); }
.form-group textarea { resize:vertical; min-height:120px; }
.form-note { font-size:11px; color:var(--text-light); text-align:center; margin-top:4px; }

/* ======================== FOOTER ======================== */
.footer { background:var(--text-dark); color:rgba(255,255,255,0.6); }
.footer-top { padding:72px 0 56px; border-bottom:1px solid rgba(255,255,255,0.08); }
.footer-grid { display:grid; grid-template-columns:1.8fr 1fr 1fr 1fr; gap:48px; }
.footer-logo-en {
  font-family:var(--font-en); font-size:22px; font-weight:800; letter-spacing:0.14em;
  background:var(--grad); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
}
.footer-logo-jp { font-size:9px; color:rgba(255,255,255,0.3); letter-spacing:0.16em; margin-top:3px; margin-bottom:14px; }
.footer-tagline { font-family:var(--font-serif); font-size:13px; color:rgba(255,255,255,0.4); line-height:1.85; margin-bottom:16px; }
.footer-addr { font-size:12px; color:rgba(255,255,255,0.3); line-height:1.9; }
.footer-nav h4 { font-family:var(--font-en); font-size:10px; font-weight:700; letter-spacing:0.22em; color:rgba(255,255,255,0.9); margin-bottom:18px; }
.footer-nav ul { display:flex; flex-direction:column; gap:12px; }
.footer-nav li a { font-size:13px; color:rgba(255,255,255,0.4); transition:color var(--trans); }
.footer-nav li a:hover { color:var(--white); }
.footer-bottom { padding:20px 0; }
.footer-bottom .container { display:flex; align-items:center; justify-content:space-between; gap:16px; }
.copyright { font-family:var(--font-en); font-size:12px; color:rgba(255,255,255,0.2); }
.footer-links { display:flex; gap:20px; }
.footer-links a { font-size:11px; color:rgba(255,255,255,0.2); transition:color var(--trans); }
.footer-links a:hover { color:rgba(255,255,255,0.5); }

/* ======================== RESPONSIVE ======================== */
@media (max-width:1024px) {
  .hero-content { grid-template-columns:1fr; gap:0; }
  .hero-right { display:none; }
  .about-grid, .company-grid { grid-template-columns:1fr; gap:48px; }
  .service-grid { grid-template-columns:1fr 1fr; }
  .sdetail-inner, .sdetail-inner.rev { grid-template-columns:1fr; direction:ltr; }
  .footer-grid { grid-template-columns:1fr 1fr; gap:36px; }
}
@media (max-width:768px) {
  .section { padding:72px 0; }
  .container { padding:0 24px; }
  .header-inner { padding:14px 20px; }
  .nav { display:none; }
  .hamburger { display:flex; }
  .sp-nav { display:block; }
  .hero-content { padding-left:24px; padding-right:24px; }
  .ht-normal { font-size: clamp(32px,10vw,52px) !important; }
  .ht-bold { font-size: clamp(40px,12vw,66px) !important; }
  .ht-line2 { font-size: clamp(32px,10vw,52px) !important; }
  .hero-btns { flex-direction:column; }
  .hero-btns .btn { justify-content:center; }
  .service-grid { grid-template-columns:1fr; }
  .form-row { grid-template-columns:1fr; }
  .footer-grid { grid-template-columns:1fr; gap:28px; }
  .footer-bottom .container { flex-direction:column; text-align:center; }
  .hero-scroll { display:none; }
}
@media (max-width:480px) {
  .sdetail-bignum { font-size:56px; }
  .hero-content { padding-top:100px; }
}
  </style>
</head>
<body>

<!-- ===== HEADER ===== -->
<header id="header" class="header">
  <div class="header-inner">
    <a href="/" class="logo">
      <div class="logo-mark">
        <!-- ロゴマーク: 4つの人型が集まる象徴 -->
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lgHeader" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#E78F59"/>
              <stop offset="100%" stop-color="#AF5D36"/>
            </linearGradient>
          </defs>
          <circle cx="20" cy="9" r="4.5" fill="url(#lgHeader)"/>
          <path d="M12 24c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="url(#lgHeader)" stroke-width="2.5" stroke-linecap="round" fill="none"/>
          <circle cx="8" cy="18" r="3.5" fill="url(#lgHeader)" opacity="0.7"/>
          <path d="M2 30c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="url(#lgHeader)" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7"/>
          <circle cx="32" cy="18" r="3.5" fill="url(#lgHeader)" opacity="0.7"/>
          <path d="M26 30c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="url(#lgHeader)" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7"/>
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

<!-- ===== HERO (動画を忠実に再現) ===== -->
<section class="hero" id="top">
  <div class="hero-band"></div>
  <div class="hero-orb-tr"></div>
  <div class="hero-orb-bl"></div>
  <div class="hero-fade-bottom"></div>

  <div class="hero-content">
    <!-- LEFT: テキスト -->
    <div class="hero-left">
      <p class="hero-eyebrow">
        <span class="dash">—</span>empowering people, empowering business.
      </p>

      <!-- 「人の」 -->
      <h1 class="hero-title">
        <span class="ht-normal line1">人の</span>
        <!-- 「人生」太め・大きめ・グラデ＋「を」 -->
        <span class="ht-line2"><span class="ht-bold word1">人生</span>を</span>
        <!-- 「担える」太め・大きめ・グラデ＋「会社へ。」 -->
        <span class="ht-normal line3"><span class="ht-bold word2">担える</span>会社へ。</span>
      </h1>

      <p class="hero-sub-bottom">
        <span class="dash">—</span>trust incorporated.
      </p>

      <div class="hero-btns">
        <a href="#service" class="btn btn-grad">事業内容を見る <i class="fas fa-arrow-right"></i></a>
        <a href="#contact" class="btn btn-outline">お問い合わせ</a>
      </div>
    </div>

    <!-- RIGHT: ロゴマーク -->
    <div class="hero-right">
      <div class="hero-logo-mark">
        <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lgHero" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#E78F59"/>
              <stop offset="45%" stop-color="#D4783A"/>
              <stop offset="100%" stop-color="#AF5D36"/>
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <!-- 中央の人 -->
          <circle cx="80" cy="42" r="18" fill="url(#lgHero)" filter="url(#glow)"/>
          <path d="M52 100c0-15.5 12.5-28 28-28s28 12.5 28 28" stroke="url(#lgHero)" stroke-width="8" stroke-linecap="round" fill="none" filter="url(#glow)"/>
          <!-- 左の人 -->
          <circle cx="32" cy="72" r="13" fill="url(#lgHero)" opacity="0.75"/>
          <path d="M10 118c0-12.1 9.9-22 22-22s22 9.9 22 22" stroke="url(#lgHero)" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.75"/>
          <!-- 右の人 -->
          <circle cx="128" cy="72" r="13" fill="url(#lgHero)" opacity="0.75"/>
          <path d="M106 118c0-12.1 9.9-22 22-22s22 9.9 22 22" stroke="url(#lgHero)" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.75"/>
        </svg>
      </div>
      <div class="hero-logo-name">RÊVE</div>
      <div class="hero-logo-jp">株式会社れーゔ</div>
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
        <a href="#service" class="btn btn-grad reveal">事業内容を見る <i class="fas fa-arrow-right"></i></a>
      </div>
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

<!-- ===== SERVICE OVERVIEW ===== -->
<section class="section service" id="service">
  <div class="container">
    <div class="s-label reveal" style="justify-content:center">Service</div>
    <h2 class="s-title center reveal">事業内容</h2>
    <div class="divider center reveal"></div>
    <p class="s-desc reveal">
      解体・イベント・アウトソーシング・SESの4事業を展開。<br />
      人と企業をつなぎ、現場から未来を創ります。
    </p>
    <div class="service-grid">
      <div class="scard reveal">
        <div class="scard-top">
          <div class="scard-num">01</div>
          <div class="scard-icon"><i class="fas fa-hard-hat"></i></div>
          <div class="scard-en">Demolition Business</div>
          <div class="scard-name">解体事業</div>
        </div>
        <div class="scard-body">
          <p class="scard-lead">内装解体を中心に、商業施設・オフィス・住宅など幅広い現場に対応。請負工事から常用作業員の手配まで柔軟に対応いたします。</p>
          <div class="scard-tags"><span>内装解体</span><span>スケルトン解体</span><span>原状回復</span><span>廃材搬出</span></div>
        </div>
      </div>
      <div class="scard reveal">
        <div class="scard-top">
          <div class="scard-num">02</div>
          <div class="scard-icon"><i class="fas fa-calendar-check"></i></div>
          <div class="scard-en">Event & Exhibition</div>
          <div class="scard-name">イベント・催事事業</div>
        </div>
        <div class="scard-body">
          <p class="scard-lead">イベント運営における人材キャスティングから当日の現場統括まで、トータルでサポート。短期催事から長期運営案件まで対応可能です。</p>
          <div class="scard-tags"><span>人材キャスティング</span><span>現場統括</span><span>設営・撤去</span><span>受付・案内</span></div>
        </div>
      </div>
      <div class="scard reveal">
        <div class="scard-top">
          <div class="scard-num">03</div>
          <div class="scard-icon"><i class="fas fa-briefcase"></i></div>
          <div class="scard-en">Business Process Outsourcing</div>
          <div class="scard-name">アウトソーシング事業</div>
        </div>
        <div class="scard-body">
          <p class="scard-lead">企業様の業務負担軽減および効率化を目的とした人材支援。必要人数・稼働期間に応じた柔軟な対応が可能です。</p>
          <div class="scard-tags"><span>コールセンター</span><span>カスタマーサポート</span><span>データ入力</span><span>事務処理</span></div>
        </div>
      </div>
      <div class="scard reveal">
        <div class="scard-top">
          <div class="scard-num">04</div>
          <div class="scard-icon"><i class="fas fa-laptop-code"></i></div>
          <div class="scard-en">SES / IT Solutions</div>
          <div class="scard-name">SES事業</div>
        </div>
        <div class="scard-body">
          <p class="scard-lead">未経験人材の育成からエンジニアの技術提供まで一貫対応。企業様のIT課題解決を人材面から支援いたします。</p>
          <div class="scard-tags"><span>IT基礎研修</span><span>エンジニア育成</span><span>常駐型提供</span><span>システム開発支援</span></div>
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
            <div class="ach-title">MAIN ACHIEVEMENTS</div>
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
          <div class="s-label reveal">Event & Exhibition</div>
          <h3 class="sdetail-title reveal">イベント・催事事業</h3>
          <div class="divider reveal"></div>
          <p class="sdetail-desc reveal">
            イベント運営における人材キャスティングから当日の現場統括まで、トータルでサポートいたします。
            短期催事から長期運営案件まで対応可能です。
            大規模イベントから商業施設内催事まで、現場を円滑に回す運営体制を構築いたします。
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
            <li><i class="fas fa-check-circle"></i>運営マニュアル作成・スタッフ教育</li>
            <li><i class="fas fa-check-circle"></i>長期展示会・催事の常駐運営</li>
          </ul>
          <div class="achievements reveal">
            <div class="ach-title">MAIN ACHIEVEMENTS</div>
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
            育成と実務を両立した人材供給体制により、持続的なIT支援を実現いたします。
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
            <div class="ach-title">ACHIEVEMENTS</div>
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
    <p class="reveal">れーゔは、挑戦し続けるすべての人と企業のパートナーです。</p>
    <a href="#contact" class="btn btn-white reveal">お問い合わせ <i class="fas fa-arrow-right"></i></a>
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
          <tr><th>会社名</th><td>株式会社れーゔ</td></tr>
          <tr><th>代表者</th><td>飯間玲太</td></tr>
          <tr><th>設立</th><td>2024年11月</td></tr>
          <tr><th>資本金</th><td>700万円</td></tr>
          <tr><th>所在地</th><td>〒160-0022<br />東京都新宿区新宿5丁目14-12<br />天翔オフィス603</td></tr>
          <tr><th>事業内容</th><td>解体事業 / イベント・催事事業<br />アウトソーシング事業 / SES事業</td></tr>
        </table>
      </div>
      <div class="reveal">
        <div class="map-box">
          <i class="fas fa-map-marker-alt"></i>
          <p>東京都新宿区新宿5丁目14-12<br />天翔オフィス603</p>
          <a href="https://maps.google.com/?q=東京都新宿区新宿5丁目14-12天翔オフィス" target="_blank" rel="noopener">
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
            <label>会社名 <span class="req">*</span></label>
            <input type="text" name="company" placeholder="株式会社〇〇" required />
          </div>
          <div class="form-group">
            <label>お名前 <span class="req">*</span></label>
            <input type="text" name="name" placeholder="山田 太郎" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>メールアドレス <span class="req">*</span></label>
            <input type="email" name="email" placeholder="info@example.com" required />
          </div>
          <div class="form-group">
            <label>電話番号</label>
            <input type="tel" name="tel" placeholder="090-0000-0000" />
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
</section>

<!-- ===== FOOTER ===== -->
<footer class="footer">
  <div class="footer-top">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-logo-en">RÊVE</div>
          <div class="footer-logo-jp">株式会社れーゔ</div>
          <p class="footer-tagline">
            人の人生を担える会社へ。<br />
            夢を描ける場所、そして<br />その夢を叶える場所として。
          </p>
          <address class="footer-addr" style="font-style:normal">
            〒160-0022<br />東京都新宿区新宿5丁目14-12<br />天翔オフィス603
          </address>
        </div>
        <div class="footer-nav">
          <h4>Company</h4>
          <ul>
            <li><a href="#about">About us</a></li>
            <li><a href="#company">会社情報</a></li>
            <li><a href="#contact">採用情報</a></li>
          </ul>
        </div>
        <div class="footer-nav">
          <h4>Service</h4>
          <ul>
            <li><a href="#service-detail">解体事業</a></li>
            <li><a href="#service-detail">イベント・催事事業</a></li>
            <li><a href="#service-detail">アウトソーシング事業</a></li>
            <li><a href="#service-detail">SES事業</a></li>
          </ul>
        </div>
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
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const t = document.querySelector(href);
    if (t) { e.preventDefault(); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' }); }
  });
});

// Reveal
const revObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  const siblings = Array.from(el.parentElement.querySelectorAll('.reveal'));
  el.style.transitionDelay = Math.min(siblings.indexOf(el) * 0.1, 0.35) + 's';
  revObs.observe(el);
});

// Contact form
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
    setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; btn.style.boxShadow = ''; btn.disabled = false; form.reset(); }, 4000);
  });
}
</script>
</body>
</html>`)
})

export default app
