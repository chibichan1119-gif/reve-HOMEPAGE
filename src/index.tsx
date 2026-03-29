import { Hono } from 'hono'

const app = new Hono()

const HERO_BG = "https://storage.googleapis.com/studio-design-asset-files/projects/65qmx0ZnOV/s-1536x1024_v-fms_webp_6b072b08-2c16-475b-9e0c-cd42e7a81d80.webp"

/* ================================================================
   共通CSS
   ================================================================ */
const COMMON_CSS = `
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --orange:    #e57e3f;
  --orange-dk: #b86437;
  --orange-lt: #f8c260;
  --black:     #000000;
  --gray-dk:   #222222;
  --gray-md:   #333333;
  --gray-lt:   #888888;
  --cream:     #f8f7f3;
  --white:     #ffffff;
  --border:    #e6e6e6;
  --font-serif: 'Noto Serif JP', serif;
  --font-sans:  'Noto Sans JP', sans-serif;
  --font-en:    'Poppins', sans-serif;
  --radius-btn: 64px;
  --trans: 0.3s ease;
  --max-w: 1044px;
}
html { scroll-behavior: smooth; font-size: 16px; }
body { font-family: var(--font-sans); background: var(--white); color: var(--gray-md); line-height: 1.75; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
ul { list-style: none; }
.container { max-width: var(--max-w); margin: 0 auto; padding: 0 40px; }

/* Buttons */
.btn-orange {
  display: inline-flex; align-items: center; justify-content: center;
  background: var(--orange); color: var(--white);
  font-family: var(--font-sans); font-size: 14px; font-weight: 400; line-height: 1;
  padding: 15px 32px; border-radius: var(--radius-btn); border: none; cursor: pointer;
  transition: background var(--trans); white-space: nowrap;
}
.btn-orange:hover { background: var(--gray-dk); }
.btn-outline {
  display: inline-flex; align-items: center; justify-content: center;
  background: transparent; color: var(--orange);
  font-family: var(--font-sans); font-size: 14px; font-weight: 500; line-height: 1;
  padding: 13px 28px; border-radius: var(--radius-btn); border: 1.5px solid var(--orange);
  cursor: pointer; transition: all var(--trans); white-space: nowrap;
}
.btn-outline:hover { background: var(--orange); color: var(--white); }

/* Reveal */
.reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s ease; }
.reveal.active { opacity: 1; transform: translateY(0); }

/* Section labels */
.section-label {
  font-family: var(--font-en); font-size: 11px; font-weight: 600;
  color: var(--orange); letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 12px;
}
.section-title {
  font-family: var(--font-serif); font-size: 36px; font-weight: 400;
  color: var(--gray-dk); line-height: 1.3; letter-spacing: 0.04em; margin-bottom: 24px;
}

/* トップページ: 動画が白背景なのでヘッダーは常に白胎 */
.header {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  background: rgba(255,255,255,0.92); padding: 12px 40px;
  display: flex; align-items: center; justify-content: space-between;
  transition: background var(--trans), box-shadow var(--trans);
  backdrop-filter: blur(12px);
}
.header.scrolled {
  background: var(--white);
  box-shadow: 0 2px 20px rgba(0,0,0,0.08);
}
/* 非トップページ（動画なし）: 常に白背景 */
.header.solid {
  background: var(--white);
  box-shadow: 0 1px 0 var(--border);
}
/* ロゴ: 679x408px 横長のため幅を広めに確保 */
.header-logo { display: flex; align-items: center; width: 150px; height: 50px; flex-shrink: 0; }
.header-logo img { width: 100%; height: 100%; object-fit: contain; object-position: left center; }
.header-nav-wrap {
  background: var(--cream); border-radius: 40px; padding: 0 20px; height: 52px;
  display: flex; align-items: center;
}
.nav-list { display: flex; align-items: center; gap: 4px; }
.nav-link {
  display: block; font-family: var(--font-sans); font-size: 13px; color: var(--gray-dk);
  padding: 6px 12px; border-radius: 6px;
  transition: background var(--trans), color var(--trans);
  line-height: 1.6; white-space: nowrap; letter-spacing: 0.02em;
}
.nav-link:hover { background: var(--border); }
.nav-link.active { color: var(--orange); font-weight: 600; }
.nav-contact {
  display: inline-flex; align-items: center; gap: 6px;
  background: var(--orange); border-radius: 40px;
  padding: 10px 20px; color: var(--white);
  font-family: var(--font-sans); font-size: 13px; font-weight: 500;
  margin-left: 12px; transition: background var(--trans); white-space: nowrap;
}
.nav-contact:hover { background: var(--orange-dk); }
.nav-contact .arrow { font-size: 14px; }
.hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 4px; }
.hamburger span { display: block; width: 24px; height: 2px; background: var(--gray-dk); border-radius: 2px; transition: var(--trans); }
.hamburger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger.active span:nth-child(2) { opacity: 0; }
.hamburger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
.sp-nav { display: none; overflow: hidden; max-height: 0; transition: max-height 0.4s ease; background: var(--white); border-top: 1px solid var(--border); position: fixed; top: 76px; left: 0; right: 0; z-index: 99; }
.sp-nav.open { max-height: 500px; }
.sp-nav-list { padding: 16px 24px 32px; }
.sp-nav-link { display: block; padding: 14px 0; font-size: 15px; color: var(--gray-dk); border-bottom: 1px solid var(--border); }

/* ── FOOTER ── */
.footer { background: var(--black); }
.footer-top { padding: 80px 40px 60px; max-width: var(--max-w); margin: 0 auto; }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; }
.footer-logo-wrap { display: inline-block; margin-bottom: 4px; }
.footer-logo-img { width: 140px; height: auto; display: block; object-fit: contain; }
.footer-brand-tagline { font-family: var(--font-serif); font-size: 15px; font-weight: 500; color: var(--white); line-height: 1.6; margin-bottom: 12px; margin-top: 16px; }
.footer-brand-name { font-family: var(--font-en); font-size: 11px; color: rgba(255,255,255,0.4); letter-spacing: 0.1em; margin-bottom: 16px; }
.footer-addr { font-size: 12px; color: rgba(255,255,255,0.3); line-height: 1.9; font-style: normal; }
.footer-nav h4 { font-family: var(--font-en); font-size: 11px; font-weight: 600; color: rgba(255,255,255,0.35); letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 20px; }
.footer-nav li { margin-bottom: 12px; }
.footer-nav a { font-size: 13px; color: rgba(255,255,255,0.55); transition: color var(--trans); }
.footer-nav a:hover { color: var(--orange); }
.footer-bottom { border-top: 1px solid rgba(255,255,255,0.08); padding: 24px 40px; max-width: var(--max-w); margin: 0 auto; display: flex; align-items: center; justify-content: space-between; }
.footer-links { display: flex; gap: 24px; }
.footer-links a { font-size: 11px; color: rgba(255,255,255,0.3); transition: color var(--trans); }
.footer-links a:hover { color: var(--white); }
.copyright { font-size: 11px; color: rgba(255,255,255,0.2); }

/* ── CONTACT FORM ── */
.contact-page { background: var(--cream); padding: 140px 0 112px; min-height: 100vh; }
.contact-inner { max-width: 720px; margin: 0 auto; padding: 0 40px; }
.contact-form { background: var(--white); border-radius: 12px; padding: 52px; border: 1px solid var(--border); display: flex; flex-direction: column; gap: 20px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-group { display: flex; flex-direction: column; gap: 7px; }
.form-group label { font-size: 12px; font-weight: 600; color: var(--gray-lt); letter-spacing: 0.06em; }
.req { color: var(--orange); margin-left: 2px; }
.form-group input, .form-group select, .form-group textarea {
  background: var(--cream); border: 1px solid var(--border); border-radius: 6px;
  padding: 12px 14px; font-size: 14px; font-family: var(--font-sans); color: var(--gray-dk);
  outline: none; transition: border-color var(--trans), box-shadow var(--trans); resize: none;
}
.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
  border-color: var(--orange); box-shadow: 0 0 0 3px rgba(229,126,63,0.12);
}
.form-note { font-size: 11px; color: var(--gray-lt); text-align: center; line-height: 1.8; }
.form-success { display: none; text-align: center; padding: 48px; }
.form-success.show { display: block; }
.page-hero {
  background: linear-gradient(135deg, #1a0a00 0%, #3d1800 45%, #6b2e00 75%, #c85010 100%);
  padding: 140px 40px 80px;
  text-align: center; position: relative; overflow: hidden;
}
.page-hero-orb1 { position:absolute; width:400px; height:400px; border-radius:50%; background:radial-gradient(circle, rgba(229,126,63,0.2) 0%, transparent 70%); top:-80px; right:10%; animation: orbFloat1 14s ease-in-out infinite; pointer-events:none; }
.page-hero-orb2 { position:absolute; width:280px; height:280px; border-radius:50%; background:radial-gradient(circle, rgba(229,126,63,0.12) 0%, transparent 70%); bottom:-40px; left:5%; animation: orbFloat2 18s ease-in-out infinite; pointer-events:none; }
.page-hero-shimmer { position:absolute; width:200%; height:100%; top:0; left:-100%; background:linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%); animation: shimmer 8s ease-in-out infinite 2s; pointer-events:none; }
.page-hero::before {
  content: ''; position: absolute; inset: 0;
  background: radial-gradient(ellipse at 65% 40%, rgba(229,126,63,0.2) 0%, transparent 55%);
}
.page-hero-en { font-family: var(--font-en); font-size: 11px; font-weight: 600; color: var(--orange); letter-spacing: 0.3em; text-transform: uppercase; margin-bottom: 16px; position: relative; }
.page-hero-title { font-family: var(--font-serif); font-size: 42px; font-weight: 400; color: var(--white); line-height: 1.3; position: relative; }
.breadcrumb { display: flex; align-items: center; gap: 8px; font-size: 12px; color: rgba(255,255,255,0.4); margin-top: 24px; justify-content: center; position: relative; }
.breadcrumb a { color: rgba(255,255,255,0.4); transition: color var(--trans); }
.breadcrumb a:hover { color: var(--orange); }
.breadcrumb span { color: rgba(255,255,255,0.25); }

/* ── SERVICE DETAIL PAGE ── */
.svc-page { padding: 80px 0 120px; background: var(--white); }
.svc-page-inner { max-width: var(--max-w); margin: 0 auto; padding: 0 40px; }
.svc-overview { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; margin-bottom: 100px; }
.svc-overview-img { width: 100%; aspect-ratio: 4/3; border-radius: 12px; overflow: hidden; background: transparent; display: flex; align-items: center; justify-content: center; }
.svc-overview-img img { width: 100%; height: 100%; object-fit: cover; }
/* 斜め重なり2枚画像 */
@keyframes duoSlideLeft { from { opacity:0; transform: rotate(-4deg) translateX(-40px); } to { opacity:1; transform: rotate(-4deg) translateX(0); } }
@keyframes duoSlideRight { from { opacity:0; transform: rotate(4deg) translateX(40px); } to { opacity:1; transform: rotate(4deg) translateX(0); } }
.svc-overview-img-duo {
  position: relative; width: 100%; height: 420px;
}
.svc-overview-img-duo .duo-img {
  position: absolute; border-radius: 14px; overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.18);
}
.svc-overview-img-duo .duo-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
.svc-overview-img-duo .duo-img-1 {
  width: 75%; aspect-ratio: 4/3;
  top: 0; left: 0;
  opacity: 0;
  transform: rotate(-4deg) translateX(-40px);
  z-index: 1;
}
.svc-overview-img-duo .duo-img-2 {
  width: 72%; aspect-ratio: 4/3;
  bottom: 0; right: 0;
  opacity: 0;
  transform: rotate(4deg) translateX(40px);
  z-index: 2;
}
.svc-overview-img-duo.duo-visible .duo-img-1 {
  animation: duoSlideLeft 0.8s cubic-bezier(0.22,1,0.36,1) 0.1s forwards;
}
.svc-overview-img-duo.duo-visible .duo-img-2 {
  animation: duoSlideRight 0.8s cubic-bezier(0.22,1,0.36,1) 0.35s forwards;
}
.svc-overview-img-duo .duo-img-1::after,
.svc-overview-img-duo .duo-img-2::after {
  content:''; position:absolute; inset:0;
  background: linear-gradient(135deg, rgba(229,126,63,0.08) 0%, transparent 60%);
  pointer-events:none;
}
@media (max-width: 900px) {
  .svc-overview-img-duo { height: 300px; }
  .svc-overview-img-duo .duo-img-1 { width: 72%; }
  .svc-overview-img-duo .duo-img-2 { width: 68%; }
}
@media (max-width: 600px) {
  .svc-overview-img-duo { height: 240px; }
}
.svc-overview-img-placeholder { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #f0ebe4 0%, #e8ddd5 100%); }
.svc-num { font-family: var(--font-en); font-size: 64px; font-weight: 700; color: var(--border); line-height: 1; margin-bottom: 16px; letter-spacing: -0.02em; }
.svc-en { font-family: var(--font-en); font-size: 11px; font-weight: 600; color: var(--orange); letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 12px; }
.svc-title-lg { font-family: var(--font-serif); font-size: 36px; font-weight: 400; color: var(--gray-dk); line-height: 1.3; margin-bottom: 24px; }
.svc-line { width: 36px; height: 2px; background: var(--orange); border-radius: 2px; margin-bottom: 28px; }
.svc-lead { font-size: 15px; color: var(--gray-md); line-height: 2; margin-bottom: 36px; }
.svc-features { background: var(--cream); border-radius: 12px; padding: 40px; margin-bottom: 60px; }
.svc-features h4 { font-family: var(--font-serif); font-size: 20px; font-weight: 500; color: var(--gray-dk); margin-bottom: 24px; }
.svc-features ul { display: flex; flex-direction: column; gap: 14px; }
.svc-features li { display: flex; align-items: flex-start; gap: 12px; font-size: 14px; color: var(--gray-md); line-height: 1.75; }
.svc-features li::before { content: ''; display: block; width: 20px; height: 20px; border-radius: 50%; background: var(--orange); flex-shrink: 0; margin-top: 2px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='white'%3E%3Cpath fill-rule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clip-rule='evenodd'/%3E%3C/svg%3E"); }
.svc-achievements { margin-bottom: 60px; }
.svc-achievements h4 { font-family: var(--font-serif); font-size: 20px; font-weight: 500; color: var(--gray-dk); margin-bottom: 28px; }
.achievements-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.achievement-card {
  background: var(--white); border-radius: 12px; padding: 32px 24px; text-align: center;
  border: 1px solid var(--border);
  position: relative; overflow: hidden;
}
.achievement-card::before {
  content: ''; position: absolute; bottom: 0; left: 0; right: 0;
  height: 3px; background: linear-gradient(90deg, var(--orange), #c85010);
}
.achievement-num {
  font-family: var(--font-en); font-size: 48px; font-weight: 700;
  color: var(--orange); line-height: 1; margin-bottom: 8px;
  display: flex; align-items: baseline; justify-content: center; gap: 2px;
}
.achievement-num span { font-size: 22px; }
.achievement-label { font-size: 12px; color: var(--gray-lt); line-height: 1.6; }
.svc-flow { margin-bottom: 60px; }
.svc-flow h4 { font-family: var(--font-serif); font-size: 20px; font-weight: 500; color: var(--gray-dk); margin-bottom: 28px; }
.flow-steps { display: flex; flex-direction: column; gap: 0; }
.flow-step { display: flex; align-items: flex-start; gap: 24px; position: relative; padding-bottom: 32px; }
.flow-step:last-child { padding-bottom: 0; }
.flow-step:not(:last-child)::after { content: ''; position: absolute; left: 19px; top: 40px; bottom: 0; width: 2px; background: var(--border); }
.flow-step-circle { width: 40px; height: 40px; border-radius: 50%; background: var(--orange); color: var(--white); font-family: var(--font-en); font-size: 14px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; z-index: 1; }
.flow-step-body h5 { font-size: 15px; font-weight: 600; color: var(--gray-dk); margin-bottom: 6px; margin-top: 8px; }
.flow-step-body p { font-size: 13px; color: var(--gray-lt); line-height: 1.75; }
.svc-cta { background: linear-gradient(135deg, #1a0a00 0%, #3d1800 40%, #6b2e00 70%, #e57e3f 100%); border-radius: 16px; padding: 64px 48px; text-align: center; margin-top: 80px; position: relative; overflow: hidden; }
.svc-cta::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 70% 50%, rgba(229,126,63,0.25) 0%, transparent 60%); pointer-events: none; }
.svc-cta::after { content:''; position:absolute; width:200%; height:100%; top:0; left:-100%; background:linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%); animation: shimmer 6s ease-in-out infinite 1s; pointer-events:none; }
.svc-cta h3 { font-family: var(--font-serif); font-size: 28px; font-weight: 400; color: var(--white); margin-bottom: 16px; line-height: 1.5; position: relative; }
.svc-cta p { font-size: 14px; color: rgba(255,255,255,0.6); margin-bottom: 36px; line-height: 1.9; position: relative; }
.other-services { background: var(--cream); padding: 80px 0; }
.other-services h3 { font-family: var(--font-serif); font-size: 24px; font-weight: 400; color: var(--gray-dk); text-align: center; margin-bottom: 48px; }
.other-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.other-card { background: var(--white); border-radius: 12px; padding: 28px 24px; border: 1px solid var(--border); transition: all var(--trans); }
.other-card:hover { border-color: var(--orange); transform: translateY(-4px); box-shadow: 0 8px 32px rgba(0,0,0,0.08); }
.other-card-en { font-family: var(--font-en); font-size: 10px; font-weight: 600; color: var(--orange); letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 8px; }
.other-card-title { font-size: 15px; font-weight: 600; color: var(--gray-dk); margin-bottom: 12px; }
.other-card-desc { font-size: 12px; color: var(--gray-lt); line-height: 1.75; margin-bottom: 20px; }
.other-card-link { font-size: 12px; color: var(--orange); font-family: var(--font-en); display: flex; align-items: center; gap: 4px; }

/* ── RESPONSIVE ── */
@media (max-width: 990px) {
  .header { padding: 12px 24px; }
  .header-nav-wrap { display: none; }
  .hamburger { display: flex; }
  .sp-nav { display: block; }
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
  .svc-overview { grid-template-columns: 1fr; gap: 40px; }
  .achievements-grid { grid-template-columns: repeat(2, 1fr); }
  .other-grid { grid-template-columns: repeat(2, 1fr); }
  .form-row { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .page-hero-title { font-size: 28px; }
  .svc-title-lg { font-size: 26px; }
  .section-title { font-size: 26px; }
  .footer-grid { grid-template-columns: 1fr; gap: 32px; }
  .footer-bottom { flex-direction: column; gap: 12px; text-align: center; }
  .footer-top { padding: 60px 24px 40px; }
  .footer-bottom { padding: 20px 24px; }
  .contact-form { padding: 32px 24px; }
  .svc-page-inner { padding: 0 24px; }
  .achievements-grid { grid-template-columns: 1fr; }
  .other-grid { grid-template-columns: 1fr; }
  .svc-features { padding: 24px; }
  .svc-cta { padding: 40px 24px; }
  .container { padding: 0 24px; }
}
`

/* ================================================================
   共通HEAD
   ================================================================ */
function commonHead(title: string, desc: string) {
  return `
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://storage.googleapis.com/production-os-assets/assets/49ef6ffd-89db-473a-9acd-7016f7a5349c" />
  <link rel="icon" href="https://storage.googleapis.com/production-os-assets/assets/933f21ec-c762-45f4-a086-348b097e0a42" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;600;700&family=Noto+Serif+JP:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <style>${COMMON_CSS}</style>`
}

/* ================================================================
   共通ヘッダー
   ================================================================ */
function commonHeader(activePage: string = '') {
  const isContact = activePage === 'contact'
  const isService = activePage === 'service'
  const isHome = activePage === 'home'
  const isAbout = activePage === 'about'
  const isReve = activePage === 'reve'
  const isNews = activePage === 'news'
  const isRecruit = activePage === 'recruit'
  return `
<header class="header" id="header">
  <a href="/" class="header-logo" aria-label="株式会社れーゔ トップへ">
    <img src="/static/logo-header.jpg" alt="株式会社れーゔ" />
  </a>
  <div class="header-nav-wrap">
    <nav>
      <ul class="nav-list">
        <li><a href="/" class="nav-link${isHome ? ' active' : ''}">ホーム</a></li>
        <li><a href="/#about" class="nav-link${isAbout ? ' active' : ''}">会社概要</a></li>
        <li><a href="/#service" class="nav-link${isService ? ' active' : ''}">事業内容</a></li>
        <li><a href="/reve" class="nav-link${isReve ? ' active' : ''}">れーゔについて</a></li>
        <li><a href="/#recruit" class="nav-link${isRecruit ? ' active' : ''}">採用情報</a></li>
      </ul>
    </nav>
    <a href="/contact" class="nav-contact${isContact ? ' active' : ''}">
      お問い合わせ<span class="arrow">➣</span>
    </a>
  </div>
  <button class="hamburger" id="hamburger" aria-label="メニュー">
    <span></span><span></span><span></span>
  </button>
</header>
<nav class="sp-nav" id="spNav">
  <ul class="sp-nav-list">
    <li><a href="/" class="sp-nav-link">ホーム</a></li>
    <li><a href="/#about" class="sp-nav-link">会社概要</a></li>
    <li><a href="/#service" class="sp-nav-link">事業内容</a></li>
    <li><a href="/reve" class="sp-nav-link">れーゔについて</a></li>
    <li><a href="/#recruit" class="sp-nav-link">採用情報</a></li>
    <li><a href="/contact" class="sp-nav-link" style="color:var(--orange);font-weight:600;">お問い合わせ ➣</a></li>
  </ul>
</nav>`
}

/* ================================================================
   共通フッター
   ================================================================ */
function commonFooter() {
  return `
<footer class="footer">
  <div class="footer-top">
    <div class="footer-grid">
      <div>
        <div class="footer-logo-wrap">
          <img src="/static/logo-footer.jpg" alt="株式会社れーゔ" class="footer-logo-img" />
        </div>
        <p class="footer-brand-tagline">人の人生を担える会社へ</p>
        <p class="footer-brand-name">RÊVE Co., Ltd.</p>
        <address class="footer-addr">
          〒160-0022<br />
          東京都新宿区新宿5丁目14-12<br />天翔オフィス603
        </address>
      </div>
      <div class="footer-nav">
        <h4>Company</h4>
        <ul>
          <li><a href="/#about">会社概要</a></li>
          <li><a href="/#about">代表メッセージ</a></li>
          <li><a href="/#about">企業理念</a></li>
        </ul>
      </div>
      <div class="footer-nav">
        <h4>Service</h4>
        <ul>
          <li><a href="/service/ses">SES事業</a></li>
          <li><a href="/service/demolition">解体事業</a></li>
          <li><a href="/service/event">イベント・催事事業</a></li>
          <li><a href="/service/outsourcing">アウトソーシング事業</a></li>
        </ul>
      </div>
      <div class="footer-nav">
        <h4>Recruit</h4>
        <ul>
          <li><a href="/#recruit">採用情報</a></li>
          <li><a href="/contact">お問い合わせ</a></li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <ul class="footer-links">
      <li><a href="#">プライバシーポリシー</a></li>
      <li><a href="#">利用規約</a></li>
    </ul>
    <p class="copyright">©2026 株式会社れーゔ All Rights Reserved.</p>
  </div>
</footer>`
}

/* ================================================================
   共通JS
   ================================================================ */
const COMMON_JS = `
const header = document.getElementById('header');
if (header) {
  const heroEl = document.querySelector('.hero-video-wrap');
  if (heroEl) {
    // トップページ: スクロール量に応じてshadow追加
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  } else {
    header.classList.add('solid');
  }
}
const hamburger = document.getElementById('hamburger');
const spNav = document.getElementById('spNav');
if (hamburger && spNav) {
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('active');
    spNav.classList.toggle('open', open);
  });
  document.querySelectorAll('.sp-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      spNav.classList.remove('open');
    });
  });
}
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = (header ? header.offsetHeight : 0) + 8;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    }
  });
});
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('active'); revealObs.unobserve(entry.target); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// duo画像 表示アニメーション
const duoObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('duo-visible'); duoObs.unobserve(entry.target); }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.svc-overview-img-duo').forEach(el => duoObs.observe(el));

// カウントアップ演出
const countObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const card = entry.target;
    const numEl = card.querySelector('.count-num');
    if (!numEl) return;
    const target = parseInt(numEl.dataset.target || '0', 10);
    const suffix = numEl.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();
    // カード入場アニメーション
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    requestAnimationFrame(() => {
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 50);
    });
    // 数字カウントアップ
    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutQuart
      const ease = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(ease * target);
      numEl.textContent = current;
      if (progress < 1) requestAnimationFrame(tick);
      else numEl.textContent = target;
    };
    setTimeout(() => requestAnimationFrame(tick), 200);
    countObs.unobserve(card);
  });
}, { threshold: 0.3 });
document.querySelectorAll('.count-card').forEach(el => countObs.observe(el));
`

/* ================================================================
   事業データ
   ================================================================ */
const SERVICES = {
  demolition: {
    num: '02',
    en: 'Demolition Business',
    title: '解体事業',
    color: '#c8b8a8',
    images: ['/static/demolition-1.jpg', '/static/demolition-2.jpg'],
    lead: `内装解体を中心に、商業施設・オフィス・住宅など幅広い現場に対応しております。テナント入替に伴う原状回復やオフィス移転時の解体、住宅の部分解体など、多様なニーズに応じた施工を行っております。請負工事から常用作業員の手配まで柔軟に対応し、現場規模や工程に応じた最適な体制を構築いたします。

現場調査から施工計画、安全対策の徹底、工程管理まで一貫して対応し、安定した品質とスムーズな進行を実現しております。夜間作業や短期案件にも対応可能であり、スピードと丁寧さを両立した施工を強みとしております。`,
    features: [
      '商業施設・オフィス・住宅の内装解体工事',
      '請負工事・常用作業員の手配（人工出し）',
      '現場調査から施工計画・工程管理まで一貫対応',
      '安全対策の徹底と廃棄物の適正処理',
      '小規模から大型案件まで柔軟に対応',
    ],
    achievements: [
      { num: '50+', label: '施工実績\n（件）' },
      { num: '4', label: '対応エリア\n一都三県' },
      { num: '100%', label: '安全施工\n達成率' },
    ],
    flow: [
      { title: 'お問い合わせ・ヒアリング', desc: '現場の規模・スケジュール・ご予算などをヒアリングいたします。' },
      { title: '現場調査・お見積もり', desc: '担当者が現地に伺い、詳細なお見積もりをご提示します。' },
      { title: '施工計画・安全打ち合わせ', desc: '工程表を作成し、安全対策・近隣への配慮を確認します。' },
      { title: '施工', desc: '経験豊富なスタッフが安全・迅速に解体作業を行います。' },
      { title: '検査・引渡し', desc: '最終確認後、クリーンな状態でお引渡しいたします。' },
    ],
  },
  event: {
    num: '03',
    en: 'Event & Exhibition',
    title: 'イベント・催事事業',
    color: '#a8c0d0',
    images: ['/static/event-1.jpg'],
    lead: `イベント運営における人材キャスティングから当日の現場統括まで、トータルでサポートいたします。受付・誘導・販売・設営撤去など各ポジションに応じたスタッフ手配に加え、現場責任者の配置により、運営全体を統括する体制を構築いたします。

事前の運営設計やスタッフ管理を行い、当日の進行管理やトラブル対応まで一貫して対応いたします。短期催事から長期案件まで対応可能であり、大規模イベントから商業施設内催事まで、現場に応じた柔軟な運営を実現いたします。`,
    features: [
      '百貨店・商業施設の催事スタッフ手配',
      '企業イベント・展示会の運営サポート',
      'プロモーション・PR活動の人材派遣',
      '短期〜長期プロジェクトへの対応',
      '現場統括・リーダー人材のキャスティング',
    ],
    achievements: [
      { num: '300+', label: '実績案件数\n（件）' },
      { num: '6000人', label: '登録スタッフ数\n（名）' },
      { num: '95%', label: 'リピート率\n（%）' },
    ],
    flow: [
      { title: 'ご依頼・要件確認', desc: '必要人数・期間・業務内容などの詳細をご確認いたします。' },
      { title: '人材キャスティング', desc: '要件に合ったスタッフをセレクトし、事前研修を実施します。' },
      { title: '事前打ち合わせ', desc: '当日の流れ・注意点・ブランドガイドラインを共有します。' },
      { title: '当日運営サポート', desc: '現場リーダーが統括し、スムーズな運営をご提供します。' },
      { title: '報告・フィードバック', desc: 'イベント終了後、報告書と改善提案をご提出します。' },
    ],
  },
  outsourcing: {
    num: '04',
    en: 'Business Process Outsourcing',
    title: 'アウトソーシング事業',
    color: '#c0b0d0',
    images: ['/static/outsourcing-1.jpg'],
    lead: `企業様の業務負担軽減および効率化を目的とした人材支援を行っております。販売・接客、事務、コールセンター、軽作業など幅広い業務に対応し、業務内容に応じた適切な人材を配置いたします。

単なる人材提供にとどまらず、業務全体を踏まえた人員体制の設計や現場管理を行うことで、安定した稼働と生産性向上を実現いたします。必要人数や期間に応じた柔軟な対応が可能です。`,
    features: [
      'データ入力・書類処理などのバックオフィス業務',
      'カスタマーサポート・コールセンター業務',
      '販促・営業サポート業務',
      '必要人数・期間に応じた柔軟な体制構築',
      'スポット対応から長期継続契約まで対応',
    ],
    achievements: [
      { num: '100+', label: '取引企業数\n（社）' },
      { num: '15+', label: '対応業務種別\n（種）' },
      { num: '90%', label: '継続契約率\n（%）' },
    ],
    flow: [
      { title: '業務内容のヒアリング', desc: 'アウトソースしたい業務の内容・量・スケジュールをお聞きします。' },
      { title: '体制プランのご提案', desc: '最適な人員体制・コスト・スケジュールをご提案します。' },
      { title: 'スタッフ選定・研修', desc: '業務に適したスタッフを選定し、業務研修を実施します。' },
      { title: '業務開始・定期報告', desc: '稼働開始後、定期的に進捗・品質の報告を行います。' },
      { title: '継続改善', desc: 'フィードバックをもとに業務フローを継続的に改善します。' },
    ],
  },
  ses: {
    num: '01',
    en: 'SES / IT Solutions',
    title: 'SES事業',
    color: '#a8d0b8',
    lead: `未経験人材の育成からエンジニアの技術提供まで一貫して対応し、企業様のIT課題を人材面から支援いたします。ITサポートやシステム運用、テスト業務、開発支援など幅広い領域に対応可能です。

基礎研修と実務を組み合わせた育成体制により、早期に現場で活躍できる人材を供給しております。継続的なスキルアップ支援を通じて、長期的に戦力となるIT人材の提供を実現いたします。`,
    features: [
      '未経験エンジニアの育成・技術研修プログラム',
      'システム開発・アプリ開発への技術者派遣',
      'インフラ構築・クラウド環境の設計・運用',
      'ITヘルプデスク・保守運用サポート',
      '企業のDX推進・デジタル化支援',
    ],
    achievements: [
      { num: '20+', label: '育成人数\n（名）' },
      { num: '15+', label: '対応技術領域\n（種）' },
      { num: '100%', label: '就業率\n研修修了者' },
    ],
    flow: [
      { title: 'IT課題のヒアリング', desc: '必要なスキル・期間・プロジェクト内容を詳しくお聞きします。' },
      { title: 'エンジニアのご提案', desc: '要件に合ったエンジニアをご紹介・スキルシートをご提出します。' },
      { title: '面談・マッチング', desc: 'クライアント様とエンジニアの面談を設定します。' },
      { title: '参画・稼働開始', desc: 'プロジェクトに参画し、技術支援をスタートします。' },
      { title: 'フォロー・スキルアップ支援', desc: '定期的なフォローアップと継続的なスキル向上を支援します。' },
    ],
  },
}

const SERVICE_LIST = [
  { slug: 'ses', label: 'SES事業', en: 'SES' },
  { slug: 'demolition', label: '解体事業', en: 'Demolition' },
  { slug: 'event', label: 'イベント・催事事業', en: 'Event' },
  { slug: 'outsourcing', label: 'アウトソーシング事業', en: 'Outsourcing' },
]

/* ================================================================
   トップページ
   ================================================================ */
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ja">
<head>${commonHead('株式会社れーゔ', '株式会社れーゔは、人々の夢の実現を支援し、仕事を通じて人生に新たな選択肢と可能性を提供します。SES事業・解体事業・イベント催事事業・アウトソーシング事業を展開。')}
<style>
/* ── HERO ── */
.hero {
  height: 100vh; min-height: 600px;
  position: relative;
  overflow: hidden;
  background: #fff;
}
.hero-video-wrap { position: absolute; inset: 0; }
.hero-video {
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: center center;
  display: block;
}
/* テキストオーバーレイ: 動画左下エリアに配置 */
.hero-text-overlay {
  position: absolute;
  left: 17%; bottom: 28%;
  text-align: left;
  z-index: 2;
  pointer-events: none;
  width: auto;
}
@keyframes heroItemIn {
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
}
.hero-sub {
  font-family: var(--font-en);
  font-size: 13px;
  font-weight: 400;
  color: var(--orange);
  letter-spacing: 0.06em;
  margin-bottom: 20px;
  display: block;
  opacity: 0;
  animation: heroItemIn 0.8s cubic-bezier(0.22,1,0.36,1) 0.3s forwards;
}
.hero-main {
  font-family: 'Noto Serif JP', serif;
  font-size: clamp(42px, 6vw, 76px);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.04em;
  margin-bottom: 22px;
  display: block;
}
/* 「人の人生を」行: 濃いオレンジグラデーション */
.hero-main-line1 {
  display: block;
  background: linear-gradient(135deg, #e07020 0%, #c85010 50%, #a03800 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  opacity: 0;
  animation: heroItemIn 0.9s cubic-bezier(0.22,1,0.36,1) 0.7s forwards;
}
/* 「担える会社へ。」行: 濃い黒 */
.hero-main-line2 {
  display: block;
  color: #1a1a1a;
  -webkit-text-fill-color: #1a1a1a;
  opacity: 0;
  animation: heroItemIn 0.9s cubic-bezier(0.22,1,0.36,1) 1.0s forwards;
}
.hero-tag {
  font-family: var(--font-en);
  font-size: 12px;
  font-weight: 400;
  color: #888;
  letter-spacing: 0.1em;
  display: block;
  opacity: 0;
  animation: heroItemIn 0.8s cubic-bezier(0.22,1,0.36,1) 1.3s forwards;
}
.hero-scroll-hint {
  position: absolute;
  bottom: 28px; left: 50%; transform: translateX(-50%);
  z-index: 2;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
}
.hero-scroll-hint span {
  font-family: var(--font-en); font-size: 9px; font-weight: 600;
  letter-spacing: 0.25em; color: rgba(0,0,0,0.3); text-transform: uppercase;
}
.hero-scroll-arrow {
  width: 1px; height: 36px;
  background: linear-gradient(to bottom, rgba(0,0,0,0.25), transparent);
  animation: scrollArrow 1.8s ease infinite;
}
@keyframes scrollArrow {
  0% { transform: scaleY(0); transform-origin: top; opacity: 1; }
  50% { transform: scaleY(1); transform-origin: top; opacity: 1; }
  100% { transform: scaleY(1); transform-origin: bottom; opacity: 0; }
}

/* ── BACKGROUND ANIMATION KEYFRAMES ── */
@keyframes orbFloat1 { 0%,100% { transform: translate(0,0) scale(1); } 33% { transform: translate(40px,-30px) scale(1.1); } 66% { transform: translate(-20px,20px) scale(0.95); } }
@keyframes orbFloat2 { 0%,100% { transform: translate(0,0) scale(1); } 40% { transform: translate(-50px,25px) scale(1.08); } 70% { transform: translate(30px,-40px) scale(0.92); } }
@keyframes orbFloat3 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(20px,35px) scale(1.05); } }
@keyframes gradientShift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
@keyframes shimmer { 0% { transform: translateX(-100%) skewX(-15deg); } 100% { transform: translateX(200%) skewX(-15deg); } }

/* ── STRENGTHS ── */
.strengths { background: var(--black); padding: 64px 40px 24px; position: relative; overflow: hidden; }
.strengths::before { content:''; position:absolute; width:500px; height:500px; border-radius:50%; background:radial-gradient(circle, rgba(229,126,63,0.12) 0%, transparent 70%); top:-100px; right:-80px; animation: orbFloat1 12s ease-in-out infinite; pointer-events:none; }
.strengths::after { content:''; position:absolute; width:300px; height:300px; border-radius:50%; background:radial-gradient(circle, rgba(229,126,63,0.07) 0%, transparent 70%); bottom:-60px; left:10%; animation: orbFloat2 16s ease-in-out infinite; pointer-events:none; }
.strengths-inner { max-width: var(--max-w); margin: 0 auto; }
.strengths-cards { display: flex; gap: 24px; margin-bottom: 48px; }
.str-card { flex: 1; color: var(--white); }
.str-num { font-family: var(--font-en); font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.5); letter-spacing: 0.1em; margin-bottom: 16px; }
.str-title { font-family: var(--font-sans); font-size: 20px; font-weight: 600; color: var(--white); margin-bottom: 16px; line-height: 1.4; }
.str-desc { font-family: var(--font-sans); font-size: 14px; color: rgba(255,255,255,0.65); line-height: 1.85; }
.marquee-wrap { overflow: hidden; border-top: 1px solid rgba(255,255,255,0.1); padding: 20px 0; }
.marquee { display: flex; gap: 48px; white-space: nowrap; animation: marquee 28s linear infinite; width: max-content; }
.marquee span { font-family: var(--font-sans); font-size: 13px; color: rgba(255,255,255,0.35); letter-spacing: 0.08em; }
.marquee .sep { color: var(--orange) !important; font-size: 10px !important; }
@keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

/* ── ABOUT ── */
.about { background: var(--white); padding: 112px 0; position: relative; overflow: hidden; }
.about::before { content:''; position:absolute; width:600px; height:600px; border-radius:50%; background:radial-gradient(circle, rgba(229,126,63,0.05) 0%, transparent 65%); top:-150px; right:-100px; animation: orbFloat1 18s ease-in-out infinite; pointer-events:none; }
.about::after { content:''; position:absolute; width:400px; height:400px; border-radius:50%; background:radial-gradient(circle, rgba(229,126,63,0.04) 0%, transparent 65%); bottom:-100px; left:-80px; animation: orbFloat3 22s ease-in-out infinite; pointer-events:none; }
.about-inner { max-width: var(--max-w); margin: 0 auto; padding: 0 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
.about-label { font-family: var(--font-en); font-size: 11px; color: var(--orange); letter-spacing: 0.2em; text-transform: uppercase; font-weight: 600; margin-bottom: 12px; }
.about-title { font-family: var(--font-serif); font-size: 36px; font-weight: 400; color: var(--gray-dk); line-height: 1.3; margin-bottom: 16px; letter-spacing: 0.04em; }
.about-line { width: 36px; height: 2px; background: var(--orange); border-radius: 2px; margin-bottom: 28px; }
.about-lead { font-size: 15px; color: var(--gray-md); line-height: 2; margin-bottom: 20px; }
.about-en-name { font-family: var(--font-en); font-size: 13px; color: var(--gray-lt); letter-spacing: 0.1em; margin-top: 4px; }
.about-image { width: 100%; aspect-ratio: 4/3; border-radius: 12px; overflow: hidden; background: #000; position: relative; }
.about-image video { width: 100%; height: 100%; object-fit: cover; display: block; }
.about-image img { width: 100%; height: 100%; object-fit: cover; }
.about-logo-display { padding: 40px; display: flex; align-items: center; justify-content: center; }
.about-logo-display img { max-width: 260px; height: auto; }

/* ── SERVICE ── */
.service { background: var(--cream); padding: 112px 0; position: relative; overflow: hidden; }
.service::before { content:''; position:absolute; width:500px; height:500px; border-radius:50%; background:radial-gradient(circle, rgba(229,126,63,0.08) 0%, transparent 65%); top:-80px; left:-60px; animation: orbFloat2 20s ease-in-out infinite; pointer-events:none; }
.service::after { content:''; position:absolute; width:350px; height:350px; border-radius:50%; background:radial-gradient(circle, rgba(200,80,16,0.06) 0%, transparent 65%); bottom:-60px; right:-40px; animation: orbFloat1 15s ease-in-out infinite; pointer-events:none; }
.service-inner { max-width: var(--max-w); margin: 0 auto; padding: 0 40px; }
.service-header { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 56px; }
.service-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
.svc-card { background: var(--white); border-radius: 12px; overflow: hidden; border: 1px solid var(--border); transition: all var(--trans); }
.svc-card:hover { transform: translateY(-6px); box-shadow: 0 16px 48px rgba(0,0,0,0.1); border-color: var(--orange); }
.svc-card-img { aspect-ratio: 16/9; overflow: hidden; }
.svc-card-img-inner { width: 100%; height: 100%; background-size: cover; background-position: center; display: flex; align-items: center; justify-content: center; }
.svc-logo-img { width: 80%; max-width: 280px; height: auto; object-fit: contain; }
.svc-card-body { padding: 28px; }
.svc-card-en { font-family: var(--font-en); font-size: 10px; font-weight: 600; color: var(--orange); letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 6px; }
.svc-card-title { font-size: 18px; font-weight: 700; color: var(--gray-dk); margin-bottom: 12px; line-height: 1.3; }
.svc-card-desc { font-size: 13px; color: var(--gray-lt); line-height: 1.85; margin-bottom: 20px; }
.svc-card-link { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-family: var(--font-en); color: var(--orange); font-weight: 600; }
.svc-card-link:hover { gap: 10px; }

/* ── RECRUIT ── */
.recruit { background: var(--white); padding: 112px 0; position: relative; overflow: hidden; }
.recruit::before { content:''; position:absolute; width:550px; height:550px; border-radius:50%; background:radial-gradient(circle, rgba(229,126,63,0.05) 0%, transparent 65%); bottom:-120px; right:-100px; animation: orbFloat3 19s ease-in-out infinite; pointer-events:none; }
.recruit::after { content:''; position:absolute; width:300px; height:300px; border-radius:50%; background:radial-gradient(circle, rgba(229,126,63,0.04) 0%, transparent 65%); top:-60px; left:20%; animation: orbFloat2 25s ease-in-out infinite; pointer-events:none; }
.recruit-inner { max-width: var(--max-w); margin: 0 auto; padding: 0 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
.recruit-label { font-family: var(--font-en); font-size: 11px; color: var(--orange); letter-spacing: 0.2em; text-transform: uppercase; font-weight: 600; margin-bottom: 12px; }
.recruit-title { font-family: var(--font-serif); font-size: 36px; font-weight: 400; color: var(--gray-dk); line-height: 1.3; margin-bottom: 16px; letter-spacing: 0.04em; }
.recruit-line { width: 36px; height: 2px; background: var(--orange); border-radius: 2px; margin-bottom: 28px; }
.recruit-desc { font-size: 15px; color: var(--gray-md); line-height: 2; margin-bottom: 36px; }
.recruit-image { width: 100%; aspect-ratio: 16/10; border-radius: 8px; overflow: hidden; background: transparent; }
.recruit-image img { width: 100%; height: 100%; object-fit: cover; }

/* ── CTA ── */
.cta-section { background: linear-gradient(135deg, #1a0a00 0%, #3d1800 40%, #6b2e00 70%, #e57e3f 100%); padding: 100px 40px; text-align: center; position: relative; overflow: hidden; }
.cta-section::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 70% 50%, rgba(229,126,63,0.25) 0%, transparent 60%); pointer-events: none; }
.cta-section::after { content:''; position:absolute; width:200%; height:100%; top:0; left:-100%; background:linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%); animation: shimmer 6s ease-in-out infinite; pointer-events:none; }
.btn-cta {
  display: inline-flex; align-items: center; justify-content: center;
  background: rgba(255,255,255,0.12); color: var(--white);
  font-family: var(--font-sans); font-size: 14px; font-weight: 500; line-height: 1;
  padding: 16px 40px; border-radius: var(--radius-btn);
  border: 1.5px solid rgba(255,255,255,0.6);
  backdrop-filter: blur(4px);
  transition: background var(--trans), border-color var(--trans); white-space: nowrap;
}
.btn-cta:hover { background: rgba(255,255,255,0.25); border-color: var(--white); }
.cta-title { font-family: var(--font-serif); font-size: 36px; font-weight: 500; color: var(--white); line-height: 1.5; margin-bottom: 20px; letter-spacing: 0.04em; }
.cta-desc { font-size: 15px; color: rgba(255,255,255,0.65); margin-bottom: 44px; line-height: 1.85; }

/* ── COMPANY ── */
.company { background: var(--white); padding: 112px 0; position: relative; overflow: hidden; }
.company::before { content:''; position:absolute; width:480px; height:480px; border-radius:50%; background:radial-gradient(circle, rgba(229,126,63,0.05) 0%, transparent 65%); top:-80px; left:-60px; animation: orbFloat1 21s ease-in-out infinite; pointer-events:none; }
.company-inner { max-width: var(--max-w); margin: 0 auto; padding: 0 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
.company-table { width: 100%; border-collapse: collapse; margin-top: 16px; }
.company-table tr { border-bottom: 1px solid var(--border); }
.company-table tr:first-child { border-top: 1px solid var(--border); }
.company-table th { padding: 16px 0; font-size: 12px; font-weight: 600; color: var(--gray-lt); vertical-align: top; width: 100px; letter-spacing: 0.05em; }
.company-table td { padding: 16px 0 16px 16px; font-size: 14px; color: var(--gray-md); line-height: 1.85; }
.map-placeholder { width: 100%; aspect-ratio: 4/3; background: linear-gradient(145deg, var(--cream), var(--border)); border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; border: 1px solid var(--border); }
.map-placeholder p { font-size: 13px; color: var(--gray-lt); text-align: center; line-height: 1.7; }
.map-link { font-size: 12px; color: var(--orange); border: 1px solid rgba(229,126,63,0.4); padding: 8px 20px; border-radius: 40px; transition: background var(--trans); }
.map-link:hover { background: rgba(229,126,63,0.08); }

@media (max-width: 990px) {
  .about-inner, .recruit-inner, .company-inner { grid-template-columns: 1fr; gap: 48px; }
  .hero-content { padding: 0 24px 60px; }
  .hero { height: 100vh; min-height: 500px; }
  .hero-text { font-size: 17px; }
  .strengths-cards { flex-direction: column; }
  .service-header { flex-direction: column; align-items: flex-start; gap: 16px; }
  .service-grid { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
@media (max-width: 990px) {
  .hero-text-overlay { left: 17%; bottom: 26%; transform: none; text-align: left; }
  .hero-main { font-size: clamp(34px, 6vw, 56px); }
  .hero-sub { font-size: 11px; margin-bottom: 16px; }
}
@media (max-width: 600px) {
  .hero-text-overlay { left: 10%; bottom: 22%; transform: none; text-align: left; }
  .hero-main { font-size: 30px; }
  .hero-sub { font-size: 10px; }
  .hero-tag { font-size: 10px; }
}
  .about-inner, .recruit-inner, .company-inner { padding: 0 24px; }
  .service-inner { padding: 0 24px; }
  .strengths { padding: 48px 24px 16px; }
}
</style>
</head>
<body>
${commonHeader('home')}

<!-- ===== HERO ===== -->
<section class="hero">
  <div class="hero-video-wrap">
    <video class="hero-video" autoplay muted loop playsinline preload="auto">
      <source src="/static/reve-top.mp4" type="video/mp4" />
    </video>
  </div>
  <!-- テキストオーバーレイ -->
  <div class="hero-text-overlay">
    <span class="hero-sub">―empowering people .empowering business.</span>
    <span class="hero-main">
      <span class="hero-main-line1">人の人生を</span>
      <span class="hero-main-line2">担える会社へ。</span>
    </span>
    <span class="hero-tag">―reve inc .corporate site</span>
  </div>
  <div class="hero-scroll-hint">
    <span>Scroll</span>
    <div class="hero-scroll-arrow"></div>
  </div>
</section>

<!-- ===== STRENGTHS ===== -->
<section class="strengths">
  <div class="strengths-inner">
    <div class="strengths-cards">
      <div class="str-card reveal">
        <div class="str-num">01 — STRENGTH</div>
        <div class="str-title">現場対応力</div>
        <p class="str-desc">SES・解体・イベント・BPOの4事業を通じて培った現場力。どんな環境でも臨機応変に対応します。</p>
      </div>
      <div class="str-card reveal">
        <div class="str-num">02 — STRENGTH</div>
        <div class="str-title">実績と信頼</div>
        <p class="str-desc">2024年の設立以来、数多くのプロジェクトを成功に導いてきた確かな実績と、クライアントからの信頼。</p>
      </div>
      <div class="str-card reveal">
        <div class="str-num">03 — STRENGTH</div>
        <div class="str-title">育成力</div>
        <p class="str-desc">未経験者を即戦力へと育て上げる独自の研修体制。人材育成を企業価値の根幹に据えています。</p>
      </div>
    </div>
    <div class="marquee-wrap">
      <div class="marquee">
        <span>解体事業</span><span class="sep">✦</span>
        <span>イベント・催事事業</span><span class="sep">✦</span>
        <span>アウトソーシング事業</span><span class="sep">✦</span>
        <span>SES事業</span><span class="sep">✦</span>
        <span>解体事業</span><span class="sep">✦</span>
        <span>イベント・催事事業</span><span class="sep">✦</span>
        <span>アウトソーシング事業</span><span class="sep">✦</span>
        <span>SES事業</span><span class="sep">✦</span>
        <span>解体事業</span><span class="sep">✦</span>
        <span>イベント・催事事業</span><span class="sep">✦</span>
        <span>アウトソーシング事業</span><span class="sep">✦</span>
        <span>SES事業</span><span class="sep">✦</span>
        <span>解体事業</span><span class="sep">✦</span>
        <span>イベント・催事事業</span><span class="sep">✦</span>
        <span>アウトソーシング事業</span><span class="sep">✦</span>
        <span>SES事業</span><span class="sep">✦</span>
      </div>
    </div>
  </div>
</section>

<!-- ===== ABOUT ===== -->
<section class="about" id="about">
  <div class="about-inner">
    <div>
      <div class="about-label reveal">About Us</div>
      <h2 class="about-title reveal">夢を、仕事に。<br />仕事を、夢に。</h2>
      <div class="about-line reveal"></div>
      <p class="about-lead reveal">
        「rêve（レーヴ）」はフランス語で「夢」を意味します。<br />
        私たちは、働くすべての人が夢を持ち、<br />
        その夢を叶えるための選択肢を増やすことを使命としています。
      </p>
      <p class="about-lead reveal">
        SES・解体・イベント・アウトソーシングの4事業を通じて、<br />
        人と企業の可能性を最大限に引き出します。
      </p>
      <a href="/reve" class="btn-orange reveal" style="margin-top:16px;">れーゔについて　→</a>
    </div>
    <div class="about-image reveal">
      <video autoplay muted loop playsinline preload="auto" style="width:100%;height:100%;object-fit:cover;display:block;">
        <source src="/static/about-bg.mp4" type="video/mp4" />
      </video>
    </div>
  </div>
</section>

<!-- ===== SERVICE ===== -->
<section class="service" id="service">
  <div class="service-inner">
    <div class="service-header">
      <div>
        <div class="section-label reveal">Service</div>
        <h2 class="section-title reveal">事業内容</h2>
      </div>
    </div>
    <div class="service-grid">
      <!-- 01 SES -->
      <div class="svc-card reveal">
        <div class="svc-card-img">
          <div class="svc-card-img-inner">
            <img src="/static/logo-business.png" alt="SES事業" class="svc-logo-img" />
          </div>
        </div>
        <div class="svc-card-body">
          <div class="svc-card-en">01 — SES / IT Solutions</div>
          <div class="svc-card-title">SES事業</div>
          <p class="svc-card-desc">未経験人材の育成からエンジニアの技術提供まで一貫対応。企業様のIT課題解決を人材面から支援いたします。</p>
          <a href="/service/ses" class="svc-card-link">詳しく見る →</a>
        </div>
      </div>
      <!-- 02 解体 -->
      <div class="svc-card reveal">
        <div class="svc-card-img">
          <div class="svc-card-img-inner">
            <img src="/static/demolition-top.jpg" alt="解体事業" style="width:100%;height:100%;object-fit:cover;" />
          </div>
        </div>
        <div class="svc-card-body">
          <div class="svc-card-en">02 — Demolition Business</div>
          <div class="svc-card-title">解体事業</div>
          <p class="svc-card-desc">内装解体を中心に、商業施設・オフィス・住宅など幅広い現場に対応。請負工事から常用作業員の手配まで柔軟に対応いたします。</p>
          <a href="/service/demolition" class="svc-card-link">詳しく見る →</a>
        </div>
      </div>
      <!-- 03 イベント -->
      <div class="svc-card reveal">
        <div class="svc-card-img">
          <div class="svc-card-img-inner">
            <img src="/static/event-1.jpg" alt="イベント事業" style="width:100%;height:100%;object-fit:cover;" />
          </div>
        </div>
        <div class="svc-card-body">
          <div class="svc-card-en">03 — Event &amp; Exhibition</div>
          <div class="svc-card-title">イベント・催事事業</div>
          <p class="svc-card-desc">イベント運営における人材キャスティングから当日の現場統括まで、トータルでサポートいたします。</p>
          <a href="/service/event" class="svc-card-link">詳しく見る →</a>
        </div>
      </div>
      <!-- 04 BPO -->
      <div class="svc-card reveal">
        <div class="svc-card-img">
          <div class="svc-card-img-inner">
            <img src="/static/outsourcing-1.jpg" alt="アウトソーシング事業" style="width:100%;height:100%;object-fit:cover;" />
          </div>
        </div>
        <div class="svc-card-body">
          <div class="svc-card-en">04 — Business Process Outsourcing</div>
          <div class="svc-card-title">アウトソーシング事業</div>
          <p class="svc-card-desc">企業様の業務負担軽減および効率化を目的とした人材支援。必要人数・稼働期間に応じた柔軟な対応が可能です。</p>
          <a href="/service/outsourcing" class="svc-card-link">詳しく見る →</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== RECRUIT ===== -->
<section class="recruit" id="recruit">
  <div class="recruit-inner">
    <div>
      <div class="recruit-label reveal">Recruit</div>
      <h2 class="recruit-title reveal">採用情報</h2>
      <div class="recruit-line reveal"></div>
      <p class="recruit-desc reveal">
        株式会社れーゔは、共に「人の人生を担える会社」を<br />
        つくっていく仲間を募集しています。<br /><br />
        SES・解体・イベント・アウトソーシングの4事業で、<br />
        多様なキャリアパスが用意されています。<br />
        未経験からでもチャレンジできる環境です。
      </p>
      <a href="/contact" class="btn-orange reveal">採用に応募する　→</a>
    </div>
    <div class="reveal">
      <div class="recruit-image">
        <img src="/static/recruit-photo.png" alt="採用情報" loading="lazy" />
      </div>
    </div>
  </div>
</section>

<!-- ===== CTA ===== -->
<div class="cta-section">
  <div class="container">
    <h2 class="cta-title reveal">夢を描ける場所、<br />そしてその夢を叶える場所へ。</h2>
    <p class="cta-desc reveal">れーゔは、挑戦し続けるすべての人と企業のパートナーです。</p>
    <a href="/contact" class="btn-cta reveal">お問い合わせ　→</a>
  </div>
</div>

<!-- ===== COMPANY ===== -->
<section class="company" id="company">
  <div class="company-inner">
    <div>
      <div class="section-label reveal">Company</div>
      <h2 class="section-title reveal" style="margin-bottom:8px">会社概要</h2>
      <div style="width:36px;height:2px;background:var(--orange);border-radius:2px;margin:16px 0 28px" class="reveal"></div>
      <table class="company-table reveal">
        <tr><th>会社名</th><td>株式会社れーゔ</td></tr>
        <tr><th>代表者</th><td>飯間玲太</td></tr>
        <tr><th>設立</th><td>2024年11月</td></tr>
        <tr><th>資本金</th><td>700万円</td></tr>
        <tr><th>所在地</th><td>〒160-0022<br />東京都新宿区新宿5丁目14-12<br />天翔オフィス603</td></tr>
        <tr><th>事業内容</th><td>SES事業 / 解体事業 / イベント・催事事業<br />アウトソーシング事業</td></tr>
      </table>
    </div>
    <div class="reveal">
      <div class="map-placeholder">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#e57e3f" opacity="0.5"/>
        </svg>
        <p>東京都新宿区新宿5丁目14-12<br />天翔オフィス603</p>
        <a href="https://maps.google.com/?q=東京都新宿区新宿5丁目14-12天翔オフィス603" target="_blank" rel="noopener noreferrer" class="map-link">Google マップで見る →</a>
      </div>
    </div>
  </div>
</section>

${commonFooter()}

<script>${COMMON_JS}</script>
</body>
</html>`)
})

/* ================================================================
   問い合わせページ /contact
   ================================================================ */
app.get('/contact', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ja">
<head>${commonHead('お問い合わせ | 株式会社れーゔ', '株式会社れーゔへのお問い合わせはこちら。些細なことでも構いません。お気軽にご連絡ください。')}
<style>
.contact-intro { max-width: 560px; margin: 0 auto 48px; text-align: center; }
.contact-intro p { font-size: 14px; color: var(--gray-lt); line-height: 1.9; }
.contact-cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; max-width: 560px; margin: 0 auto 56px; }
.contact-card { background: var(--white); border: 1px solid var(--border); border-radius: 12px; padding: 28px 24px; text-align: center; }
.contact-card-icon { font-size: 28px; margin-bottom: 12px; }
.contact-card-title { font-size: 13px; font-weight: 700; color: var(--gray-dk); margin-bottom: 6px; }
.contact-card-desc { font-size: 12px; color: var(--gray-lt); line-height: 1.7; }
@media (max-width: 600px) { .contact-cards { grid-template-columns: 1fr; } }
</style>
</head>
<body>
${commonHeader('contact')}

<div class="page-hero">
  <div class="page-hero-orb1"></div><div class="page-hero-orb2"></div><div class="page-hero-shimmer"></div>
  <div class="page-hero-en reveal">Contact</div>
  <h1 class="page-hero-title reveal">お問い合わせ</h1>
  <div class="breadcrumb reveal">
    <a href="/">HOME</a>
    <span>›</span>
    <span>お問い合わせ</span>
  </div>
</div>

<section class="contact-page">
  <div class="contact-inner">
    <div class="contact-intro reveal">
      <p>
        些細なことでも構いません。<br />
        必要事項をご記入の上、お気軽にお問合せください。<br />
        通常2〜3営業日以内にご返答いたします。
      </p>
    </div>

    <div class="contact-cards reveal">
      <div class="contact-card">
        <div class="contact-card-icon">📋</div>
        <div class="contact-card-title">事業に関するご相談</div>
        <div class="contact-card-desc">SES・解体・イベント・アウトソーシングについてのご相談</div>
      </div>
      <div class="contact-card">
        <div class="contact-card-icon">💼</div>
        <div class="contact-card-title">採用・エントリー</div>
        <div class="contact-card-desc">求人情報・採用についてのお問い合わせ</div>
      </div>
    </div>

    <form class="contact-form reveal" id="contactForm" novalidate>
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
        <textarea name="message" rows="6" placeholder="ご相談内容をご記入ください" required></textarea>
      </div>
      <button type="submit" class="btn-orange" style="width:100%;font-size:15px;padding:18px;">送信する</button>
      <p class="form-note">※ 個人情報は適切に管理し、第三者への提供は行いません。<br />※ 通常2〜3営業日以内にご返答いたします。</p>
    </form>

    <div class="form-success" id="formSuccess">
      <div style="font-size:48px;margin-bottom:16px;">✅</div>
      <h3 style="font-family:var(--font-serif);font-size:24px;color:var(--gray-dk);margin-bottom:12px;">送信が完了しました</h3>
      <p style="font-size:14px;color:var(--gray-lt);line-height:1.9;margin-bottom:32px;">
        お問い合わせありがとうございます。<br />
        内容を確認の上、2〜3営業日以内にご連絡いたします。
      </p>
      <a href="/" class="btn-orange">トップページへ戻る</a>
    </div>
  </div>
</section>

${commonFooter()}

<script>
${COMMON_JS}
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
if (form && success) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(el => {
      if (!el.value.trim()) { el.style.borderColor = '#e57e3f'; valid = false; }
      else { el.style.borderColor = ''; }
    });
    if (!valid) return;
    form.style.display = 'none';
    success.classList.add('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
</script>
</body>
</html>`)
})

/* ================================================================
   れーゔについて /reve
   ================================================================ */
app.get('/reve', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ja">
<head>${commonHead('れーゔについて | 株式会社れーゔ', '株式会社れーゔの企業理念・代表メッセージ。reve（れーゔ）はフランス語で「夢」を意味します。')}
<style>
/* ── REVE PAGE ── */
.reve-page { background: var(--white); }

/* ヴィジョンセクション */
.reve-vision {
  max-width: var(--max-w); margin: 0 auto; padding: 100px 40px 80px;
}
.reve-vision-label {
  font-family: var(--font-en); font-size: 11px; font-weight: 600;
  color: var(--orange); letter-spacing: 0.3em; text-transform: uppercase;
  margin-bottom: 20px;
}
.reve-vision-title {
  font-family: var(--font-serif); font-size: clamp(28px, 4vw, 48px);
  font-weight: 400; color: var(--gray-dk); line-height: 1.4;
  letter-spacing: 0.04em; margin-bottom: 48px;
}
.reve-vision-title em {
  font-style: normal;
  background: linear-gradient(135deg, #e07020, #c85010, #a03800);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.reve-vision-body {
  display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start;
}
.reve-vision-text p {
  font-size: 15px; color: var(--gray-md); line-height: 2.1;
  margin-bottom: 28px;
}
.reve-vision-text p:last-child { margin-bottom: 0; }
.reve-name-block {
  background: var(--cream); border-radius: 16px; padding: 48px 40px;
  border: 1px solid var(--border);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center; min-height: 260px;
}
.reve-name-fr {
  font-family: var(--font-en); font-size: 64px; font-weight: 700;
  background: linear-gradient(135deg, #e07020, #c85010);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text; letter-spacing: 0.08em; line-height: 1;
  margin-bottom: 20px;
}
.reve-name-meaning {
  font-family: var(--font-serif); font-size: 18px; color: var(--gray-dk);
  letter-spacing: 0.1em; margin-bottom: 12px;
}
.reve-name-sub {
  font-size: 12px; color: var(--gray-lt); letter-spacing: 0.06em; line-height: 1.8;
}

/* 区切りライン */
.reve-divider {
  border: none; border-top: 1px solid var(--border);
  max-width: var(--max-w); margin: 0 auto; padding: 0 40px;
}

/* 代表メッセージ */
.reve-message {
  background: var(--cream); padding: 100px 0;
}
.reve-message-inner {
  max-width: var(--max-w); margin: 0 auto; padding: 0 40px;
}
.reve-message-label {
  font-family: var(--font-en); font-size: 11px; font-weight: 600;
  color: var(--orange); letter-spacing: 0.3em; text-transform: uppercase;
  margin-bottom: 20px;
}
.reve-message-title {
  font-family: var(--font-serif); font-size: clamp(24px, 3vw, 36px);
  font-weight: 400; color: var(--gray-dk); line-height: 1.4;
  letter-spacing: 0.04em; margin-bottom: 64px;
}
.reve-message-grid {
  display: grid; grid-template-columns: 1fr 1.6fr; gap: 80px; align-items: start;
}
.reve-message-profile {
  position: sticky; top: 120px;
}
.reve-message-photo {
  width: 100%; aspect-ratio: 3/4; border-radius: 12px; overflow: hidden;
  background: linear-gradient(135deg, #e8ddd5 0%, #d4c8bd 100%);
  display: flex; align-items: center; justify-content: center; margin-bottom: 24px;
}
.reve-message-photo-placeholder {
  text-align: center;
}
.reve-message-photo-icon { font-size: 64px; opacity: 0.4; margin-bottom: 12px; }
.reve-message-photo-text { font-size: 13px; color: var(--gray-lt); }
.reve-message-name-en {
  font-family: var(--font-en); font-size: 11px; color: var(--gray-lt);
  letter-spacing: 0.12em; margin-bottom: 6px;
}
.reve-message-name-ja {
  font-family: var(--font-serif); font-size: 22px; color: var(--gray-dk);
  letter-spacing: 0.08em; margin-bottom: 4px;
}
.reve-message-position {
  font-size: 12px; color: var(--orange); letter-spacing: 0.06em;
}
.reve-message-body p {
  font-size: 15px; color: var(--gray-md); line-height: 2.2;
  margin-bottom: 32px;
}
.reve-message-body p:last-child { margin-bottom: 0; }
.reve-message-sig {
  margin-top: 48px; padding-top: 32px;
  border-top: 1px solid var(--border);
  display: flex; align-items: center; gap: 20px;
}
.reve-message-sig-name {
  font-family: var(--font-serif); font-size: 20px; color: var(--gray-dk);
  letter-spacing: 0.06em;
}
.reve-message-sig-title {
  font-size: 12px; color: var(--gray-lt); margin-top: 4px;
}

/* MVV */
.reve-mvv {
  background: var(--white); padding: 100px 0; position: relative; overflow: hidden;
}
.reve-mvv::before { content:''; position:absolute; width:600px; height:600px; border-radius:50%; background:radial-gradient(circle, rgba(229,126,63,0.05) 0%, transparent 65%); top:-150px; right:-100px; animation: orbFloat1 18s ease-in-out infinite; pointer-events:none; }
.reve-mvv-inner {
  max-width: var(--max-w); margin: 0 auto; padding: 0 40px;
}
.reve-mvv-label {
  font-family: var(--font-en); font-size: 11px; font-weight: 600;
  color: var(--orange); letter-spacing: 0.3em; text-transform: uppercase;
  margin-bottom: 20px;
}
.reve-mvv-heading {
  font-family: var(--font-serif); font-size: clamp(26px, 3.5vw, 40px);
  font-weight: 400; color: var(--gray-dk); line-height: 1.4;
  letter-spacing: 0.04em; margin-bottom: 64px;
}
.reve-mvv-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px;
}
.reve-mvv-card {
  background: var(--cream); border-radius: 16px; padding: 40px 36px;
  border: 1px solid var(--border); position: relative; overflow: hidden;
  transition: transform var(--trans), box-shadow var(--trans);
}
.reve-mvv-card:hover { transform: translateY(-6px); box-shadow: 0 16px 48px rgba(0,0,0,0.08); }
.reve-mvv-card::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--orange), #c85010);
  border-radius: 16px 16px 0 0;
}
.reve-mvv-card-en {
  font-family: var(--font-en); font-size: 10px; font-weight: 700;
  color: var(--orange); letter-spacing: 0.25em; text-transform: uppercase;
  margin-bottom: 8px;
}
.reve-mvv-card-title {
  font-family: var(--font-serif); font-size: 22px; font-weight: 400;
  color: var(--gray-dk); letter-spacing: 0.06em;
  margin-bottom: 4px; line-height: 1.3;
}
.reve-mvv-card-sub {
  font-size: 11px; color: var(--gray-lt); margin-bottom: 28px; letter-spacing: 0.04em;
}
.reve-mvv-card-line {
  width: 28px; height: 2px; background: var(--orange); border-radius: 2px;
  margin-bottom: 24px;
}
.reve-mvv-card-items {
  list-style: none; padding: 0; margin: 0;
}
.reve-mvv-card-items li {
  font-size: 14px; color: var(--gray-md); line-height: 1.75;
  padding: 10px 0; border-bottom: 1px solid var(--border);
  padding-left: 16px; position: relative;
}
.reve-mvv-card-items li::before {
  content: ''; position: absolute; left: 0; top: 50%;
  transform: translateY(-50%);
  width: 5px; height: 5px; border-radius: 50%;
  background: var(--orange);
}
.reve-mvv-card-items li:last-child { border-bottom: none; }

@media (max-width: 900px) {
  .reve-mvv-grid { grid-template-columns: 1fr; gap: 24px; }
}
@media (max-width: 600px) {
  .reve-mvv { padding: 80px 0; }
  .reve-mvv-inner { padding: 0 24px; }
  .reve-mvv-card { padding: 32px 24px; }
}

/* CTA */
.reve-cta {
  background: var(--black); padding: 100px 40px; text-align: center;
}
.reve-cta-title {
  font-family: var(--font-serif); font-size: clamp(22px, 3vw, 34px);
  font-weight: 400; color: var(--white); line-height: 1.5;
  letter-spacing: 0.04em; margin-bottom: 20px;
}
.reve-cta-desc {
  font-size: 14px; color: rgba(255,255,255,0.55); line-height: 1.9;
  margin-bottom: 40px;
}

/* レスポンシブ */
@media (max-width: 900px) {
  .reve-vision-body { grid-template-columns: 1fr; gap: 48px; }
  .reve-message-grid { grid-template-columns: 1fr; gap: 48px; }
  .reve-message-profile { position: static; }
  .reve-message-photo { aspect-ratio: 4/3; }
}
@media (max-width: 600px) {
  .reve-vision { padding: 80px 24px 60px; }
  .reve-message-inner { padding: 0 24px; }
  .reve-cta { padding: 80px 24px; }
}
</style>
</head>
<body>
${commonHeader('reve')}

<div class="page-hero">
  <div class="page-hero-orb1"></div><div class="page-hero-orb2"></div><div class="page-hero-shimmer"></div>
  <div class="page-hero-en reveal">About RÊVE</div>
  <h1 class="page-hero-title reveal">れーゔについて</h1>
  <div class="breadcrumb reveal">
    <a href="/">HOME</a>
    <span>›</span>
    <span>れーゔについて</span>
  </div>
</div>

<div class="reve-page">

  <!-- ===== 企業理念 ===== -->
  <section class="reve-vision">
    <div class="reve-vision-label reveal">Our Philosophy</div>
    <h2 class="reve-vision-title reveal">
      仕事を通じて、<br /><em>人生の選択肢</em>を広げる。
    </h2>
    <div class="reve-vision-body">
      <div class="reve-vision-text reveal">
        <p>
          株式会社れーゔは、仕事を通じて人々の人生に新たな選択肢と可能性を提供します。
          仕事は人生の大半を占める大切な要素であり、私たちは単なる雇用の仲介ではなく、
          一人ひとりが自分らしく生きるための「人生選択」を支援する存在でありたいと考えています。
        </p>
        <p>
          「reve（れーゔ）」はフランス語で「夢」を意味します。
          この名前には、夢を持ち、それを実現するための挑戦を支えるという想いが込められています。
        </p>
        <p>
          私たちは、働く人と企業の間に真のマッチングを実現し、
          個々の成長、企業の発展、そして社会全体の活力につなげます。
          れーゔは夢を描ける場所、そしてその夢を叶える場所として挑戦を続けます。
        </p>
      </div>
      <div class="reve-name-block reveal">
        <div class="reve-name-fr">rêve</div>
        <div class="reve-name-meaning">夢 / Dream</div>
        <div class="reve-name-sub">
          フランス語で「夢」を意味する言葉。<br />
          夢を持ち、実現するための挑戦を支える。
        </div>
      </div>
    </div>
  </section>

  <hr class="reve-divider" />

  <!-- ===== 代表メッセージ ===== -->
  <section class="reve-message">
    <div class="reve-message-inner">
      <div class="reve-message-label reveal">Message</div>
      <h2 class="reve-message-title reveal">代表メッセージ</h2>
      <div class="reve-message-grid">
        <div class="reve-message-profile reveal">
          <div class="reve-message-photo">
            <div class="reve-message-photo-placeholder">
              <div class="reve-message-photo-icon">👤</div>
              <div class="reve-message-photo-text">代表写真</div>
            </div>
          </div>
          <div class="reve-message-name-en">Representative Director</div>
          <div class="reve-message-name-ja">飯間 玲太</div>
          <div class="reve-message-position">代表取締役</div>
        </div>
        <div class="reve-message-body reveal">
          <p>
            弊社の理念はシンプルです。<br />
            <strong style="color:var(--gray-dk);">「現状維持は衰退。常に上を見て、夢を持ち成長し続ける。」</strong><br />
            この言葉が、株式会社れーゔのすべての根幹にあります。
          </p>
          <p>
            私は、将来的に低収入と高収入の格差がさらに広がっていくと考えています。
            その現実の中で、人材を扱う企業として私たちにできることは何か——
            それは、今の自分より「一段上」の役割・収入に挑戦できる環境を用意することだと確信しています。
          </p>
          <p>
            れーゔが目指すのは、いわゆる「高いレイヤー」だけを対象にしたサービスではありません。
            むしろ、社会の中でまだ力を発揮しきれていない人たちが、
            身の丈を少しずつ上れるような職の提供こそが、私たちの使命です。
            格差が広がる社会に置いていかれないための、足場をつくりたいのです。
          </p>
          <p>
            そのために不可欠なのが、「成長し続けること」です。
            弊社で働く一人ひとりが成長すれば、会社も成長する。
            会社が成長すれば、より多くの人に機会を届けられる——
            この好循環をつくることが、れーゔの存在意義だと思っています。
          </p>
          <p>
            夢を描ける場所、そしてその夢を叶える場所へ。<br />
            これからも挑戦し続けるれーゔを、どうぞよろしくお願いいたします。
          </p>
          <div class="reve-message-sig">
            <div>
              <div class="reve-message-sig-name">飯間 玲太</div>
              <div class="reve-message-sig-title">株式会社れーゔ 代表取締役</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== MVV ===== -->
  <section class="reve-mvv">
    <div class="reve-mvv-inner">
      <div class="reve-mvv-label reveal">Mission / Vision / Value</div>
      <h2 class="reve-mvv-heading reveal">私たちが大切にしていること</h2>
      <div class="reve-mvv-grid">

        <!-- Mission -->
        <div class="reve-mvv-card reveal">
          <div class="reve-mvv-card-en">Mission</div>
          <div class="reve-mvv-card-title">使命</div>
          <div class="reve-mvv-card-sub">私たちが果たすべき役割</div>
          <div class="reve-mvv-card-line"></div>
          <ul class="reve-mvv-card-items">
            <li>レベルアップできる働く職の提供</li>
            <li>社会に必要とされる人材育成に徹する</li>
            <li>常に上を見て、夢を持ち成長し続ける。</li>
          </ul>
        </div>

        <!-- Vision -->
        <div class="reve-mvv-card reveal">
          <div class="reve-mvv-card-en">Vision</div>
          <div class="reve-mvv-card-title">展望</div>
          <div class="reve-mvv-card-sub">私たちが目指す未来</div>
          <div class="reve-mvv-card-line"></div>
          <ul class="reve-mvv-card-items">
            <li>格差社会を戦っていける職を作る。</li>
            <li>今の実力より一段上の役割・収入に挑戦できる環境を用意する</li>
            <li>格差の開く社会に置いていかれない職の提供</li>
          </ul>
        </div>

        <!-- Value -->
        <div class="reve-mvv-card reveal">
          <div class="reve-mvv-card-en">Value</div>
          <div class="reve-mvv-card-title">価値観</div>
          <div class="reve-mvv-card-sub">私たちが共有する考え方</div>
          <div class="reve-mvv-card-line"></div>
          <ul class="reve-mvv-card-items">
            <li>常に一段上の役割に挑戦する</li>
            <li>現状維持は後退</li>
            <li>豊かな人生、職で支える</li>
          </ul>
        </div>

      </div>
    </div>
  </section>

  <hr class="reve-divider" />

  <!-- ===== CTA ===== -->
  <section class="reve-cta">
    <h2 class="reve-cta-title reveal">
      夢を描ける場所、<br />そしてその夢を叶える場所へ。
    </h2>
    <p class="reve-cta-desc reveal">
      れーゔは、挑戦し続けるすべての人と企業のパートナーです。
    </p>
    <a href="/contact" class="btn-orange reveal">お問い合わせ　→</a>
  </section>

</div>

${commonFooter()}
<script>${COMMON_JS}</script>
</body>
</html>`)
})

/* ================================================================
   事業詳細ページ /service/:slug
   ================================================================ */
app.get('/service/:slug', (c) => {
  const slug = c.req.param('slug') as keyof typeof SERVICES
  const svc = SERVICES[slug]
  if (!svc) return c.redirect('/', 302)

  const others = SERVICE_LIST.filter(s => s.slug !== slug)

  const achievementsHtml = svc.achievements.map(a => {
    const match = a.num.match(/^(\d+)(\D*)$/)
    const numVal = match ? match[1] : '0'
    const suffix = match ? match[2] : ''
    return `
    <div class="achievement-card count-card">
      <div class="achievement-num">
        <span class="count-num" data-target="${numVal}" data-suffix="${suffix}">0</span><span>${suffix}</span>
      </div>
      <div class="achievement-label" style="white-space:pre-line;">${a.label}</div>
    </div>`
  }).join('')

  const flowHtml = svc.flow.map((step, i) => `
    <div class="flow-step reveal">
      <div class="flow-step-circle">${i + 1}</div>
      <div class="flow-step-body">
        <h5>${step.title}</h5>
        <p>${step.desc}</p>
      </div>
    </div>`).join('')

  const featuresHtml = svc.features.map(f => `<li>${f}</li>`).join('')

  const otherCardsHtml = others.map(o => {
    const os = SERVICES[o.slug as keyof typeof SERVICES]
    return `
    <a href="/service/${o.slug}" class="other-card reveal">
      <div class="other-card-en">${os.en}</div>
      <div class="other-card-title">${os.title}</div>
      <p class="other-card-desc">${os.lead.split('\n')[0]}</p>
      <span class="other-card-link">詳しく見る →</span>
    </a>`
  }).join('')

  return c.html(`<!DOCTYPE html>
<html lang="ja">
<head>${commonHead(`${svc.title} | 株式会社れーゔ`, `株式会社れーゔの${svc.title}についてご紹介します。${svc.lead.substring(0, 60)}...`)}
<style>
.svc-overview-img-inner-styled {
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
  background: transparent;
  padding: 40px;
}
</style>
</head>
<body>
${commonHeader('service')}

<div class="page-hero">
  <div class="page-hero-orb1"></div><div class="page-hero-orb2"></div><div class="page-hero-shimmer"></div>
  <div class="page-hero-en reveal">${svc.en}</div>
  <h1 class="page-hero-title reveal">${svc.title}</h1>
  <div class="breadcrumb reveal">
    <a href="/">HOME</a>
    <span>›</span>
    <a href="/#service">事業内容</a>
    <span>›</span>
    <span>${svc.title}</span>
  </div>
</div>

<section class="svc-page">
  <div class="svc-page-inner">

    <!-- Overview -->
    <div class="svc-overview">
      <div>
        <div class="svc-num reveal">${svc.num}</div>
        <div class="svc-en reveal">${svc.en}</div>
        <h2 class="svc-title-lg reveal">${svc.title}</h2>
        <div class="svc-line reveal"></div>
        <p class="svc-lead reveal" style="white-space:pre-line;">${svc.lead}</p>
        <a href="/contact" class="btn-orange reveal">この事業について問い合わせる　→</a>
      </div>
      <div class="reveal">
        ${(svc as any).images && (svc as any).images.length >= 2 && (svc as any).images[0] !== (svc as any).images[1]
          ? `<div class="svc-overview-img-duo">
              <div class="duo-img duo-img-1"><img src="${(svc as any).images[0]}" alt="${svc.title} 写真1" /></div>
              <div class="duo-img duo-img-2"><img src="${(svc as any).images[1]}" alt="${svc.title} 写真2" /></div>
            </div>`
          : (svc as any).images && (svc as any).images.length >= 1
          ? `<div class="svc-overview-img">
              <img src="${(svc as any).images[0]}" alt="${svc.title}" style="width:100%;height:100%;object-fit:cover;border-radius:12px;" />
            </div>`
          : `<div class="svc-overview-img">
              <div class="svc-overview-img-inner-styled">
                <img src="/static/logo-business.png" alt="${svc.title}" style="max-width:80%;height:auto;object-fit:contain;" />
              </div>
            </div>`
        }
      </div>
    </div>

    <!-- Features -->
    <div class="svc-features reveal">
      <h4>サービスの特徴</h4>
      <ul>${featuresHtml}</ul>
    </div>

    <!-- Achievements -->
    <div class="svc-achievements">
      <h4 class="reveal">実績・数字で見る${svc.title}</h4>
      <div class="achievements-grid">${achievementsHtml}</div>
    </div>

    <!-- Flow -->
    <div class="svc-flow">
      <h4 class="reveal">ご依頼の流れ</h4>
      <div class="flow-steps">${flowHtml}</div>
    </div>

    <!-- CTA -->
    <div class="svc-cta reveal">
      <h3>${svc.title}のご依頼・ご相談はこちら</h3>
      <p>
        些細なことでも構いません。まずはお気軽にお問い合わせください。<br />
        担当者より2〜3営業日以内にご連絡いたします。
      </p>
      <a href="/contact" class="btn-cta" style="color:#fff;">お問い合わせフォームへ　→</a>
    </div>

  </div>
</section>

<!-- Other Services -->
<section class="other-services">
  <div class="container">
    <h3 class="reveal">その他の事業</h3>
    <div class="other-grid">${otherCardsHtml}</div>
  </div>
</section>

${commonFooter()}

<script>${COMMON_JS}</script>
</body>
</html>`)
})

export default app
