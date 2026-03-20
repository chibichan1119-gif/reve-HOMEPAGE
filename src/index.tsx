import { Hono } from 'hono'

const app = new Hono()

// Hero background image from reve-company.jp
const HERO_BG = "https://storage.googleapis.com/studio-design-asset-files/projects/65qmx0ZnOV/s-1536x1024_v-fms_webp_6b072b08-2c16-475b-9e0c-cd42e7a81d80.webp"

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>株式会社れーゔ</title>
  <meta name="description" content="株式会社れーゔは、人々の夢の実現を支援し、仕事を通じて人生に新たな選択肢と可能性を提供します。解体事業・イベント催事事業・アウトソーシング事業・SES事業を展開。" />
  <meta property="og:title" content="株式会社れーゔ" />
  <meta property="og:description" content="株式会社れーゔは、人々の夢の実現を支援し、仕事を通じて人生に新たな選択肢と可能性を提供します。" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://storage.googleapis.com/production-os-assets/assets/49ef6ffd-89db-473a-9acd-7016f7a5349c" />
  <link rel="icon" href="https://storage.googleapis.com/production-os-assets/assets/933f21ec-c762-45f4-a086-348b097e0a42" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;600;700&family=Noto+Serif+JP:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <style>
/* ================================================================
   株式会社れーゔ — reve-company.jp 忠実再現
   Colors: #e57e3f / #f8f7f3 / #333333 / #000000 / #ffffff
   Fonts: Noto Serif JP / Noto Sans JP / Poppins
   ================================================================ */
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
  --cream-lt:  #fdfad4;
  --white:     #ffffff;
  --border:    #e6e6e6;
  --font-serif: 'Noto Serif JP', serif;
  --font-sans:  'Noto Sans JP', sans-serif;
  --font-en:    'Poppins', sans-serif;
  --radius-btn: 64px;
  --radius-card: 4px;
  --trans: 0.3s ease;
  --max-w: 1044px;
}

html { scroll-behavior: smooth; font-size: 16px; }
body {
  font-family: var(--font-sans);
  background: var(--white);
  color: var(--gray-md);
  line-height: 1.75;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
ul { list-style: none; }

.container {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0 40px;
}

/* ── Arrow link ── */
.arrow-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--font-sans);
  font-size: 14px;
  color: var(--gray-md);
  transition: color var(--trans);
}
.arrow-link:hover { color: var(--orange); }
.arrow-link .arrow { font-size: 16px; }

/* ── Orange button ── */
.btn-orange {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--orange);
  color: var(--white);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 400;
  line-height: 1;
  padding: 15px 32px;
  border-radius: var(--radius-btn);
  border: none;
  cursor: pointer;
  transition: background var(--trans);
  white-space: nowrap;
}
.btn-orange:hover { background: var(--gray-dk); }

/* ── Reveal ── */
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

/* ================================================================
   HEADER
   ================================================================ */
.header {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  background: var(--white);
  padding: 16px 40px;
  display: flex; align-items: center; justify-content: space-between;
  transition: box-shadow var(--trans);
}
.header.scrolled {
  box-shadow: 0 2px 20px rgba(0,0,0,0.08);
}

/* Logo */
.header-logo {
  display: flex; align-items: center;
  width: 162px; height: 89px;
  flex-shrink: 0;
}
.header-logo img {
  width: 100%; height: 100%;
  object-fit: contain;
}
.header-logo-svg {
  width: 162px; height: 89px;
}

/* Nav pill */
.header-nav-wrap {
  background: var(--cream);
  border-radius: 40px;
  padding: 0 24px;
  height: 62px;
  display: flex; align-items: center;
  gap: 0;
}
.nav-list {
  display: flex; align-items: center;
  gap: 4px;
}
.nav-item {
  position: relative;
}
.nav-link {
  display: block;
  font-family: var(--font-sans);
  font-size: 14px;
  color: var(--gray-dk);
  padding: 4px 12px;
  border-radius: 6px;
  transition: background var(--trans);
  line-height: 1.75;
}
.nav-link:hover { background: var(--border); }
.nav-link::after {
  content: '';
  display: block;
  height: 1px;
  background: var(--gray-dk);
  width: 0%;
  transition: width var(--trans);
}
.nav-link:hover::after { width: 100%; }

/* Contact button */
.nav-contact {
  display: flex; align-items: center; gap: 8px;
  background: rgb(30,30,30);
  border: 1px solid #004f66;
  border-radius: 40px;
  padding: 8px 12px;
  color: var(--white);
  font-family: var(--font-sans);
  font-size: 12px;
  margin-left: 16px;
  transition: background var(--trans);
}
.nav-contact:hover { background: #004f66; }
.nav-contact .material-icon { font-size: 14px; }

/* Hamburger */
.hamburger {
  display: none; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: pointer; padding: 4px;
}
.hamburger span {
  display: block; width: 24px; height: 2px;
  background: var(--gray-dk); border-radius: 2px;
  transition: var(--trans);
}
.hamburger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger.active span:nth-child(2) { opacity: 0; }
.hamburger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* SP nav */
.sp-nav {
  display: none; overflow: hidden; max-height: 0;
  transition: max-height 0.4s ease;
  background: var(--white);
  border-top: 1px solid var(--border);
  position: fixed; top: 62px; left: 0; right: 0; z-index: 99;
}
.sp-nav.open { max-height: 400px; }
.sp-nav-list { padding: 16px 24px 32px; }
.sp-nav-link {
  display: block; padding: 14px 0;
  font-size: 15px; color: var(--gray-dk);
  border-bottom: 1px solid var(--border);
}

/* ================================================================
   HERO
   ================================================================ */
.hero {
  height: 940px;
  position: relative;
  display: flex; align-items: flex-end;
  overflow: hidden;
}

.hero-bg {
  position: absolute; inset: 0;
  background-image: url("${HERO_BG}");
  background-size: cover;
  background-position: center top;
  background-repeat: no-repeat;
}

.hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(255,255,255,0) 0%,
    rgba(255,255,255,0.05) 40%,
    rgba(255,255,255,0.55) 70%,
    rgba(255,255,255,0.88) 85%,
    rgba(255,255,255,1) 100%
  );
}

.hero-content {
  position: relative; z-index: 1;
  width: 100%; max-width: var(--max-w);
  margin: 0 auto; padding: 0 40px;
  padding-bottom: 80px;
}

.hero-text {
  font-family: var(--font-serif);
  font-size: 19px;
  font-weight: 400;
  line-height: 1.4;
  color: var(--gray-md);
  max-width: 975px;
  margin-bottom: 40px;
}

.hero-btn-wrap {
  display: flex; align-items: center;
}

/* ================================================================
   STRENGTHS (3 pillars)
   ================================================================ */
.strengths {
  background: var(--black);
  padding: 64px 40px 24px;
}

.strengths-inner {
  max-width: var(--max-w);
  margin: 0 auto;
}

.strengths-cards {
  display: flex;
  gap: 24px;
  margin-bottom: 48px;
}

.str-card {
  flex: 1;
  color: var(--white);
}
.str-num {
  font-family: var(--font-en);
  font-size: 12px;
  font-weight: 600;
  color: rgba(255,255,255,0.5);
  letter-spacing: 0.1em;
  margin-bottom: 16px;
}
.str-title {
  font-family: var(--font-sans);
  font-size: 20px;
  font-weight: 600;
  color: var(--white);
  margin-bottom: 16px;
  line-height: 1.4;
}
.str-desc {
  font-family: var(--font-sans);
  font-size: 14px;
  color: rgba(255,255,255,0.65);
  line-height: 1.85;
}

/* Marquee (ticker) */
.marquee-wrap {
  overflow: hidden;
  border-top: 1px solid rgba(255,255,255,0.1);
  padding: 20px 0;
}
.marquee {
  display: flex; gap: 48px;
  white-space: nowrap;
  animation: marquee 28s linear infinite;
  width: max-content;
}
.marquee span {
  font-family: var(--font-sans);
  font-size: 13px;
  color: rgba(255,255,255,0.35);
  letter-spacing: 0.08em;
}
.marquee .sep { color: var(--orange) !important; font-size: 10px !important; }
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* ================================================================
   ABOUT
   ================================================================ */
.about {
  padding: 112px 0;
  background: var(--white);
}

.about-inner {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0 40px;
}

.about-layout {
  display: flex;
  gap: 80px;
  align-items: flex-start;
}

.about-left { flex: 0 0 520px; }
.about-right { flex: 1; }

.about-label {
  font-family: var(--font-en);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.18em;
  color: var(--orange);
  text-transform: uppercase;
  margin-bottom: 24px;
}

.about-title {
  font-family: var(--font-serif);
  font-size: 36px;
  font-weight: 500;
  color: var(--black);
  line-height: 1.3;
  letter-spacing: 0.05em;
  margin-bottom: 36px;
}

.about-body {
  font-family: var(--font-serif);
  font-size: 15px;
  color: var(--gray-md);
  line-height: 1.95;
  margin-bottom: 40px;
}

.about-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--gray-md);
  border-bottom: 1px solid var(--gray-md);
  padding-bottom: 2px;
  transition: color var(--trans), border-color var(--trans);
}
.about-link:hover { color: var(--orange); border-color: var(--orange); }

/* About image */
.about-image {
  width: 100%;
  aspect-ratio: 4/3;
  border-radius: 8px;
  overflow: hidden;
  background: var(--cream);
}
.about-image img {
  width: 100%; height: 100%;
  object-fit: cover;
}

/* ================================================================
   SERVICE TABS
   ================================================================ */
.service {
  background: var(--cream);
  padding: 112px 0;
}

.service-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 40px;
}

.service-header {
  margin-bottom: 64px;
}

.section-label {
  font-family: var(--font-en);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--orange);
  text-transform: uppercase;
  margin-bottom: 16px;
}

.section-title {
  font-family: var(--font-serif);
  font-size: 36px;
  font-weight: 500;
  color: var(--black);
  line-height: 1.3;
}

/* Service tab buttons */
.service-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}
.tab-btn {
  padding: 10px 24px;
  border-radius: 40px;
  border: 1.5px solid var(--border);
  background: var(--white);
  font-family: var(--font-sans);
  font-size: 13px;
  color: var(--gray-md);
  cursor: pointer;
  transition: all var(--trans);
}
.tab-btn:hover,
.tab-btn.active {
  background: var(--orange);
  border-color: var(--orange);
  color: var(--white);
}

/* Service cards grid */
.service-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.svc-card {
  background: var(--white);
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--border);
  transition: box-shadow var(--trans), transform var(--trans);
}
.svc-card:hover {
  box-shadow: 0 8px 40px rgba(0,0,0,0.1);
  transform: translateY(-4px);
}

.svc-card-img {
  width: 100%; height: 220px;
  background: var(--cream);
  position: relative; overflow: hidden;
}
.svc-card-img-inner {
  width: 100%; height: 100%;
  background-size: cover;
  background-position: center;
  transition: transform 0.5s ease;
}
.svc-card:hover .svc-card-img-inner { transform: scale(1.04); }

.svc-card-body { padding: 28px 28px 32px; }
.svc-card-en {
  font-family: var(--font-en);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  color: var(--orange);
  margin-bottom: 8px;
  text-transform: uppercase;
}
.svc-card-title {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 600;
  color: var(--black);
  margin-bottom: 16px;
  line-height: 1.35;
}
.svc-card-desc {
  font-size: 14px;
  color: var(--gray-md);
  line-height: 1.85;
}

/* ================================================================
   SERVICE DETAIL (alternating layout)
   ================================================================ */
.sdetail {
  padding: 0;
}
.sdetail-row {
  padding: 96px 0;
  border-top: 1px solid var(--border);
}
.sdetail-row:nth-child(even) { background: var(--cream); }
.sdetail-row:nth-child(odd) { background: var(--white); }

.sdetail-inner {
  max-width: var(--max-w);
  margin: 0 auto; padding: 0 40px;
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 80px;
  align-items: start;
}
.sdetail-row:nth-child(even) .sdetail-inner { direction: rtl; }
.sdetail-row:nth-child(even) .sdetail-inner > * { direction: ltr; }

.sdetail-num {
  font-family: var(--font-en);
  font-size: 80px;
  font-weight: 700;
  color: var(--orange);
  opacity: 0.15;
  line-height: 1;
  margin-bottom: -8px;
}
.sdetail-en {
  font-family: var(--font-en);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.16em;
  color: var(--orange);
  margin-bottom: 10px;
  text-transform: uppercase;
}
.sdetail-title {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 600;
  color: var(--black);
  margin-bottom: 20px;
  line-height: 1.35;
}
.sdetail-line {
  width: 36px; height: 2px;
  background: var(--orange);
  border-radius: 2px;
  margin-bottom: 24px;
}
.sdetail-desc {
  font-size: 14px;
  color: var(--gray-md);
  line-height: 2;
  margin-bottom: 32px;
}

.sdetail-list-title {
  font-family: var(--font-en);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: var(--gray-lt);
  text-transform: uppercase;
  margin-bottom: 14px;
}
.sdetail-list {
  display: flex; flex-direction: column; gap: 8px;
  margin-bottom: 24px;
}
.sdetail-list li {
  display: flex; align-items: flex-start; gap: 10px;
  font-size: 14px; color: var(--gray-md); line-height: 1.7;
}
.sdetail-list li::before {
  content: '';
  width: 6px; height: 6px;
  border-radius: 50%;
  background: var(--orange);
  flex-shrink: 0;
  margin-top: 7px;
}

.achievements-box {
  background: var(--cream);
  border-radius: var(--radius-card);
  padding: 20px 24px;
  border-left: 3px solid var(--orange);
}
.sdetail-row:nth-child(even) .achievements-box { background: var(--white); }
.ach-label {
  font-family: var(--font-en);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: var(--gray-lt);
  text-transform: uppercase;
  margin-bottom: 12px;
}
.ach-item {
  font-size: 13px;
  color: var(--gray-md);
  padding: 7px 0;
  border-bottom: 1px solid var(--border);
  line-height: 1.6;
  display: flex; align-items: flex-start; gap: 8px;
}
.ach-item:last-child { border-bottom: none; }
.ach-item::before {
  content: '▸';
  color: var(--orange);
  font-size: 10px;
  flex-shrink: 0;
  margin-top: 2px;
}

/* ================================================================
   RECRUIT
   ================================================================ */
.recruit {
  background: var(--cream);
  padding: 112px 0;
}
.recruit-inner {
  max-width: var(--max-w);
  margin: 0 auto; padding: 0 40px;
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 80px;
  align-items: center;
}
.recruit-label {
  font-family: var(--font-en);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--orange);
  text-transform: uppercase;
  margin-bottom: 24px;
}
.recruit-title {
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 500;
  color: var(--black);
  line-height: 1.35;
  margin-bottom: 28px;
}
.recruit-desc {
  font-size: 14px;
  color: var(--gray-md);
  line-height: 2;
  margin-bottom: 36px;
}
.recruit-image {
  width: 100%;
  aspect-ratio: 16/10;
  border-radius: 8px;
  overflow: hidden;
  background: var(--border);
}
.recruit-image img {
  width: 100%; height: 100%;
  object-fit: cover;
}

/* ================================================================
   CTA SECTION
   ================================================================ */
.cta-section {
  background: var(--black);
  padding: 100px 40px;
  text-align: center;
}
.cta-title {
  font-family: var(--font-serif);
  font-size: 36px;
  font-weight: 500;
  color: var(--white);
  line-height: 1.5;
  margin-bottom: 20px;
  letter-spacing: 0.04em;
}
.cta-desc {
  font-size: 15px;
  color: rgba(255,255,255,0.65);
  margin-bottom: 44px;
  line-height: 1.85;
}

/* ================================================================
   COMPANY (brief)
   ================================================================ */
.company {
  background: var(--white);
  padding: 112px 0;
}
.company-inner {
  max-width: var(--max-w);
  margin: 0 auto; padding: 0 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: start;
}
.company-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 16px;
}
.company-table tr {
  border-bottom: 1px solid var(--border);
}
.company-table tr:first-child { border-top: 1px solid var(--border); }
.company-table th {
  padding: 16px 0;
  font-size: 12px;
  font-weight: 600;
  color: var(--gray-lt);
  vertical-align: top;
  width: 100px;
  letter-spacing: 0.05em;
}
.company-table td {
  padding: 16px 0 16px 16px;
  font-size: 14px;
  color: var(--gray-md);
  line-height: 1.85;
}
.map-placeholder {
  width: 100%;
  aspect-ratio: 4/3;
  background: linear-gradient(145deg, var(--cream), var(--border));
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: 1px solid var(--border);
}
.map-placeholder svg { opacity: 0.35; }
.map-placeholder p { font-size: 13px; color: var(--gray-lt); text-align: center; line-height: 1.7; }
.map-link {
  font-size: 12px;
  color: var(--orange);
  border: 1px solid rgba(229,126,63,0.4);
  padding: 8px 20px;
  border-radius: 40px;
  transition: background var(--trans);
}
.map-link:hover { background: rgba(229,126,63,0.08); }

/* ================================================================
   CONTACT
   ================================================================ */
.contact {
  background: var(--cream);
  padding: 112px 0;
}
.contact-inner {
  max-width: 720px;
  margin: 0 auto; padding: 0 40px;
}
.contact-form {
  background: var(--white);
  border-radius: 8px;
  padding: 52px 52px;
  border: 1px solid var(--border);
  display: flex; flex-direction: column; gap: 20px;
}
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-group { display: flex; flex-direction: column; gap: 7px; }
.form-group label {
  font-size: 12px; font-weight: 600;
  color: var(--gray-lt); letter-spacing: 0.06em;
}
.req { color: var(--orange); margin-left: 2px; }
.form-group input,
.form-group select,
.form-group textarea {
  background: var(--cream);
  border: 1.5px solid var(--border);
  border-radius: 6px;
  padding: 12px 16px;
  font-family: var(--font-sans);
  font-size: 14px;
  color: var(--gray-dk);
  outline: none;
  width: 100%;
  transition: border-color var(--trans), box-shadow var(--trans);
}
.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--orange);
  box-shadow: 0 0 0 3px rgba(229,126,63,0.12);
}
.form-group input::placeholder,
.form-group textarea::placeholder { color: rgba(51,51,51,0.3); }
.form-group textarea { resize: vertical; min-height: 120px; }
.form-note { font-size: 11px; color: var(--gray-lt); text-align: center; }

/* ================================================================
   FOOTER
   ================================================================ */
.footer {
  background: var(--black);
  color: rgba(255,255,255,0.55);
}
.footer-top {
  padding: 64px 40px 56px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  max-width: 1280px;
  margin: 0 auto;
}
.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 56px;
}

.footer-brand-tagline {
  font-family: var(--font-serif);
  font-size: 16px;
  font-weight: 500;
  color: var(--white);
  line-height: 1.6;
  margin-bottom: 16px;
  margin-top: 20px;
}
.footer-brand-name {
  font-family: var(--font-en);
  font-size: 11px;
  color: rgba(255,255,255,0.4);
  letter-spacing: 0.1em;
  margin-bottom: 20px;
}
.footer-addr {
  font-size: 12px;
  color: rgba(255,255,255,0.3);
  line-height: 1.9;
  font-style: normal;
}

.footer-nav h4 {
  font-family: var(--font-en);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.25em;
  color: rgba(255,255,255,0.9);
  text-transform: uppercase;
  margin-bottom: 20px;
}
.footer-nav ul { display: flex; flex-direction: column; gap: 12px; }
.footer-nav li a {
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  transition: color var(--trans);
}
.footer-nav li a:hover { color: var(--white); }

.footer-bottom {
  max-width: 1280px;
  margin: 0 auto;
  padding: 20px 40px;
  display: flex; align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.footer-links { display: flex; gap: 24px; }
.footer-links a {
  font-size: 11px;
  color: rgba(255,255,255,0.25);
  transition: color var(--trans);
}
.footer-links a:hover { color: rgba(255,255,255,0.55); }
.copyright {
  font-family: var(--font-en);
  font-size: 11px;
  color: rgba(255,255,255,0.2);
}

/* ================================================================
   RESPONSIVE
   ================================================================ */
@media (max-width: 990px) {
  .header-nav-wrap { display: none; }
  .hamburger { display: flex; }
  .sp-nav { display: block; }
  .header { padding: 16px 24px; }

  .hero { height: 700px; }
  .hero-text { font-size: 16px; }

  .strengths-cards { flex-direction: column; gap: 36px; }
  .about-layout { flex-direction: column; gap: 48px; }
  .about-left { flex: none; width: 100%; }
  .service-grid { grid-template-columns: 1fr; }
  .sdetail-inner, .sdetail-row:nth-child(even) .sdetail-inner { grid-template-columns: 1fr; direction: ltr; }
  .recruit-inner { grid-template-columns: 1fr; gap: 48px; }
  .company-inner { grid-template-columns: 1fr; gap: 48px; }
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
}
@media (max-width: 540px) {
  .container, .about-inner, .sdetail-inner, .recruit-inner, .company-inner { padding: 0 16px; }
  .section { padding: 72px 0; }
  .hero { height: 782px; }
  .hero-content { padding: 0 16px 60px; }
  .hero-text { font-size: 12px; }
  .strengths { padding: 48px 16px 24px; }
  .service-inner { padding: 0 16px; }
  .form-row { grid-template-columns: 1fr; }
  .contact-form { padding: 32px 24px; }
  .footer-grid { grid-template-columns: 1fr; gap: 32px; }
  .footer-top, .footer-bottom { padding-left: 16px; padding-right: 16px; }
  .footer-bottom { flex-direction: column; text-align: center; }
}
  </style>
</head>
<body>

<!-- ===== HEADER ===== -->
<header class="header" id="header">
  <!-- Logo -->
  <a href="/" class="header-logo" aria-label="株式会社れーゔ トップへ">
    <svg class="header-logo-svg" viewBox="0 0 162 89" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lgLogo" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e57e3f"/>
          <stop offset="100%" stop-color="#b86437"/>
        </linearGradient>
      </defs>
      <!-- 人型シンボル: 左 -->
      <circle cx="54" cy="30" r="10" fill="url(#lgLogo)"/>
      <path d="M34 64c0-11 9-20 20-20s20 9 20 20" stroke="url(#lgLogo)" stroke-width="5" stroke-linecap="round" fill="none"/>
      <!-- 人型シンボル: 右 -->
      <circle cx="108" cy="30" r="10" fill="url(#lgLogo)" opacity="0.8"/>
      <path d="M88 64c0-11 9-20 20-20s20 9 20 20" stroke="url(#lgLogo)" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.8"/>
      <!-- 繋がり -->
      <path d="M54 63 Q81 73 108 63" stroke="url(#lgLogo)" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.45"/>
      <!-- RÊVE text -->
      <text x="81" y="83" font-family="'Poppins', sans-serif" font-size="14" font-weight="700" fill="#e57e3f" text-anchor="middle" letter-spacing="4">RÊVE</text>
    </svg>
  </a>

  <!-- Desktop nav -->
  <div class="header-nav-wrap">
    <nav>
      <ul class="nav-list">
        <li class="nav-item"><a href="#about" class="nav-link">会社概要</a></li>
        <li class="nav-item"><a href="#service" class="nav-link">事業内容</a></li>
        <li class="nav-item"><a href="#about" class="nav-link">れーゔについて</a></li>
        <li class="nav-item"><a href="#recruit" class="nav-link">採用情報</a></li>
      </ul>
    </nav>
    <a href="#contact" class="nav-contact">
      <span>お問い合わせ</span>
      <span style="font-size:13px">→</span>
    </a>
  </div>

  <!-- Hamburger -->
  <button class="hamburger" id="hamburger" aria-label="メニュー">
    <span></span><span></span><span></span>
  </button>
</header>

<!-- SP nav -->
<nav class="sp-nav" id="spNav">
  <ul class="sp-nav-list">
    <li><a href="#about" class="sp-nav-link">会社概要</a></li>
    <li><a href="#service" class="sp-nav-link">事業内容</a></li>
    <li><a href="#recruit" class="sp-nav-link">採用情報</a></li>
    <li><a href="#contact" class="sp-nav-link">お問い合わせ</a></li>
  </ul>
</nav>

<!-- ===== HERO ===== -->
<section class="hero" id="top">
  <div class="hero-bg"></div>
  <div class="hero-overlay"></div>
  <div class="hero-content">
    <p class="hero-text">
      株式会社れーゔは、仕事を通じて人々の人生に新たな選択肢と可能性を提供します。仕事は人生の大半を占める大切な要素であり、私たちは単なる雇用の仲介ではなく、<br />
      一人ひとりが自分らしく生きるための「人生選択」を支援する存在でありたいと考えています。<br /><br />
      「reve（れーゔ）」はフランス語で「夢」を意味します。<br />
      この名前には、夢を持ち、それを実現するための挑戦を支えるという想いが込められています。<br />
      私たちは、働く人と企業の間に真のマッチングを実現し、 個々の成長、企業の発展、そして社会全体の活力につなげます。<br />
      れーゔは夢を描ける場所、そしてその夢を叶える場所として挑戦を続けます。
    </p>
    <div class="hero-btn-wrap">
      <a href="#about" class="btn-orange">会社概要へ　➣</a>
    </div>
  </div>
</section>

<!-- ===== STRENGTHS (dark section) ===== -->
<div class="strengths">
  <div class="strengths-inner">
    <div class="strengths-cards">
      <div class="str-card reveal">
        <div class="str-num">01</div>
        <div class="str-title">現場対応力</div>
        <div class="str-desc">
          急な増員・即日対応が必要な現場にも、<br />
          機動力のある体制で迅速に対応。<br />
          お客様のあらゆるニーズに答えます。
        </div>
      </div>
      <div class="str-card reveal">
        <div class="str-num">02</div>
        <div class="str-title">実績と信頼</div>
        <div class="str-desc">
          羽田空港・東京都庁・デフリンピックなど、<br />
          規模・難易度の高い現場での<br />
          豊富な運営実績を誇ります。
        </div>
      </div>
      <div class="str-card reveal">
        <div class="str-num">03</div>
        <div class="str-title">育成力</div>
        <div class="str-desc">
          未経験からエンジニアへの育成を半年で実現。<br />
          育てる力と送り出す力を兼ね備えた<br />
          一貫体制が強みです。
        </div>
      </div>
    </div>
    <!-- Marquee -->
    <div class="marquee-wrap">
      <div class="marquee">
        <span>解体事業</span><span class="sep">✦</span>
        <span>イベント・催事事業</span><span class="sep">✦</span>
        <span>アウトソーシング事業</span><span class="sep">✦</span>
        <span>SES事業</span><span class="sep">✦</span>
        <span>内装解体工事</span><span class="sep">✦</span>
        <span>人材キャスティング</span><span class="sep">✦</span>
        <span>IT人材育成</span><span class="sep">✦</span>
        <span>BPO</span><span class="sep">✦</span>
        <span>エンジニア育成</span><span class="sep">✦</span>
        <span>解体事業</span><span class="sep">✦</span>
        <span>イベント・催事事業</span><span class="sep">✦</span>
        <span>アウトソーシング事業</span><span class="sep">✦</span>
        <span>SES事業</span><span class="sep">✦</span>
        <span>内装解体工事</span><span class="sep">✦</span>
        <span>人材キャスティング</span><span class="sep">✦</span>
        <span>IT人材育成</span><span class="sep">✦</span>
        <span>BPO</span><span class="sep">✦</span>
        <span>エンジニア育成</span><span class="sep">✦</span>
      </div>
    </div>
  </div>
</div>

<!-- ===== ABOUT ===== -->
<section class="about" id="about">
  <div class="about-inner">
    <div class="about-layout">
      <div class="about-left">
        <div class="about-label reveal">About</div>
        <h2 class="about-title reveal">
          人の人生を<br />担える会社へ。
        </h2>
        <p class="about-body reveal">
          株式会社れーゔは、仕事を通じて人々の人生に新たな選択肢と可能性を提供します。<br /><br />
          「reve（れーゔ）」はフランス語で「夢」を意味し、夢を持ちそれを実現するための挑戦を支えるという想いが込められています。<br /><br />
          私たちは、働く人と企業の間に真のマッチングを実現し、個々の成長、企業の発展、そして社会全体の活力につなげます。
        </p>
        <a href="#company" class="about-link reveal">
          会社概要へ　<span>➣</span>
        </a>
      </div>
      <div class="about-right reveal">
        <div class="about-image">
          <img
            src="https://storage.googleapis.com/studio-design-asset-files/projects/65qmx0ZnOV/s-1280x720_v-fms_webp_d6054893-d716-43f5-bc69-5a905ebc7f2c_middle.webp"
            alt="株式会社れーゔ"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== SERVICE ===== -->
<section class="service" id="service">
  <div class="service-inner">
    <div class="service-header">
      <div class="section-label reveal">Service</div>
      <h2 class="section-title reveal">事業内容</h2>
    </div>
    <div class="service-grid">
      <!-- 01 解体 -->
      <div class="svc-card reveal">
        <div class="svc-card-img">
          <div class="svc-card-img-inner" style="background-image:url('https://storage.googleapis.com/studio-design-asset-files/projects/65qmx0ZnOV/s-777x436_v-fs_webp_def9cbe8-2d4c-486a-8703-5f43d8a86cf4_small.webp'); background-color:#e8e0d8;"></div>
        </div>
        <div class="svc-card-body">
          <div class="svc-card-en">Demolition Business</div>
          <div class="svc-card-title">解体事業</div>
          <p class="svc-card-desc">
            内装解体を中心に、商業施設・オフィス・住宅など幅広い現場に対応。
            請負工事から常用作業員の手配まで柔軟に対応いたします。
          </p>
        </div>
      </div>
      <!-- 02 イベント -->
      <div class="svc-card reveal">
        <div class="svc-card-img">
          <div class="svc-card-img-inner" style="background-color:#d8e0e8; background-image: linear-gradient(135deg, #c8d8e8 0%, #e8d8c8 100%);"></div>
        </div>
        <div class="svc-card-body">
          <div class="svc-card-en">Event &amp; Exhibition</div>
          <div class="svc-card-title">イベント・催事事業</div>
          <p class="svc-card-desc">
            イベント運営における人材キャスティングから当日の現場統括まで、
            トータルでサポートいたします。
          </p>
        </div>
      </div>
      <!-- 03 BPO -->
      <div class="svc-card reveal">
        <div class="svc-card-img">
          <div class="svc-card-img-inner" style="background-color:#e0d8e8; background-image: linear-gradient(135deg, #e8e0d0 0%, #d8e8e0 100%);"></div>
        </div>
        <div class="svc-card-body">
          <div class="svc-card-en">Business Process Outsourcing</div>
          <div class="svc-card-title">アウトソーシング事業</div>
          <p class="svc-card-desc">
            企業様の業務負担軽減および効率化を目的とした人材支援。必要人数・稼働期間に応じた柔軟な対応が可能です。
          </p>
        </div>
      </div>
      <!-- 04 SES -->
      <div class="svc-card reveal">
        <div class="svc-card-img">
          <div class="svc-card-img-inner" style="background-color:#d8e8d8; background-image: linear-gradient(135deg, #d0e0e8 0%, #e8e0d0 100%);"></div>
        </div>
        <div class="svc-card-body">
          <div class="svc-card-en">SES / IT Solutions</div>
          <div class="svc-card-title">SES事業</div>
          <p class="svc-card-desc">
            未経験人材の育成からエンジニアの技術提供まで一貫対応。
            企業様のIT課題解決を人材面から支援いたします。
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ===== SERVICE DETAIL ===== -->
<div class="sdetail" id="service-detail">
  <!-- 01 解体 -->
  <div class="sdetail-row">
    <div class="sdetail-inner">
      <div>
        <div class="sdetail-num reveal">01</div>
        <div class="sdetail-en reveal">Demolition Business</div>
        <h3 class="sdetail-title reveal">解体事業</h3>
        <div class="sdetail-line reveal"></div>
        <p class="sdetail-desc reveal">
          内装解体を中心に、商業施設・オフィス・住宅など幅広い現場に対応しております。
          請負工事から常用作業員の手配まで、お客様のご要望に合わせた柔軟な体制構築が可能です。
          現場調査から施工計画、安全対策の徹底、工程管理まで一貫して対応。
          スピードと丁寧さを両立した施工を強みとしております。
        </p>
      </div>
      <div>
        <div class="sdetail-list-title reveal">業務内容</div>
        <ul class="sdetail-list reveal">
          <li>テナント・店舗の内装解体工事</li>
          <li>オフィス改修・原状回復工事</li>
          <li>マンション・住宅一室の解体工事</li>
          <li>商業施設リニューアルに伴う部分解体</li>
          <li>スケルトン解体</li>
          <li>解体後の廃材分別・搬出作業</li>
          <li>安全管理・近隣配慮対応</li>
          <li>常用作業員の手配（1名〜複数名対応）</li>
        </ul>
        <div class="achievements-box reveal">
          <div class="ach-label">Main Achievements</div>
          <div class="ach-item">某地方銀行 内装解体工事</div>
          <div class="ach-item">テナント解体工事（請負）</div>
          <div class="ach-item">マンション一室 解体工事（請負）</div>
        </div>
      </div>
    </div>
  </div>

  <!-- 02 イベント -->
  <div class="sdetail-row">
    <div class="sdetail-inner">
      <div>
        <div class="sdetail-num reveal">02</div>
        <div class="sdetail-en reveal">Event &amp; Exhibition</div>
        <h3 class="sdetail-title reveal">イベント・催事事業</h3>
        <div class="sdetail-line reveal"></div>
        <p class="sdetail-desc reveal">
          イベント運営における人材キャスティングから当日の現場統括まで、トータルでサポートいたします。
          短期催事から長期運営案件まで対応可能です。
          大規模イベントから商業施設内催事まで、現場を円滑に回す運営体制を構築いたします。
        </p>
      </div>
      <div>
        <div class="sdetail-list-title reveal">業務内容</div>
        <ul class="sdetail-list reveal">
          <li>イベントスタッフのキャスティング</li>
          <li>現場ディレクター・責任者配置</li>
          <li>設営・撤去作業</li>
          <li>受付・案内業務</li>
          <li>レジ対応・物販管理</li>
          <li>来場者誘導・導線管理</li>
          <li>ブース運営管理</li>
          <li>長期展示会・催事の常駐運営</li>
        </ul>
        <div class="achievements-box reveal">
          <div class="ach-label">Main Achievements</div>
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

  <!-- 03 BPO -->
  <div class="sdetail-row">
    <div class="sdetail-inner">
      <div>
        <div class="sdetail-num reveal">03</div>
        <div class="sdetail-en reveal">Business Process Outsourcing</div>
        <h3 class="sdetail-title reveal">アウトソーシング事業</h3>
        <div class="sdetail-line reveal"></div>
        <p class="sdetail-desc reveal">
          企業様の業務負担軽減および効率化を目的とした人材支援を行っております。
          必要人数・稼働期間に応じた柔軟な対応が可能です。
          業務内容に応じた適切な人材選定を行い、即戦力として稼働可能な体制を整えます。
        </p>
      </div>
      <div>
        <div class="sdetail-list-title reveal">業務内容</div>
        <ul class="sdetail-list reveal">
          <li>コールセンターオペレーターの人材提供</li>
          <li>受電業務（インバウンド対応）</li>
          <li>発信業務（アウトバウンド対応）</li>
          <li>カスタマーサポート業務</li>
          <li>問い合わせ対応窓口の運営補助</li>
          <li>データ入力・事務処理サポート</li>
          <li>業務繁忙期の増員対応</li>
          <li>長期常駐スタッフの配置</li>
        </ul>
      </div>
    </div>
  </div>

  <!-- 04 SES -->
  <div class="sdetail-row">
    <div class="sdetail-inner">
      <div>
        <div class="sdetail-num reveal">04</div>
        <div class="sdetail-en reveal">SES / IT Solutions</div>
        <h3 class="sdetail-title reveal">SES事業</h3>
        <div class="sdetail-line reveal"></div>
        <p class="sdetail-desc reveal">
          未経験人材の育成からエンジニアの技術提供まで一貫対応。
          企業様のIT課題解決を人材面から支援いたします。
          育成と実務を両立した人材供給体制により、持続的なIT支援を実現いたします。
        </p>
      </div>
      <div>
        <div class="sdetail-list-title reveal">業務内容</div>
        <ul class="sdetail-list reveal">
          <li>未経験者向けIT基礎研修</li>
          <li>プログラミング教育（基礎〜実務レベル）</li>
          <li>インフラ・ネットワーク基礎研修</li>
          <li>常駐型エンジニアの提供</li>
          <li>システム開発支援</li>
          <li>インフラ構築・運用支援</li>
          <li>社内ヘルプデスク業務</li>
          <li>技術者のマッチング・紹介</li>
        </ul>
        <div class="achievements-box reveal">
          <div class="ach-label">Achievements</div>
          <div class="ach-item">半年で20名のエンジニア育成・輩出</div>
          <div class="ach-item">某大手企業への出向および紹介実績</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- ===== RECRUIT ===== -->
<section class="recruit" id="recruit">
  <div class="recruit-inner">
    <div>
      <div class="recruit-label reveal">Recruit</div>
      <h2 class="recruit-title reveal">
        採用情報
      </h2>
      <p class="recruit-desc reveal">
        株式会社れーゔは、共に「人の人生を担える会社」をつくっていく仲間を<br />
        募集しています。<br /><br />
        解体・イベント・アウトソーシング・SESの4事業で、<br />
        多様なキャリアパスが用意されています。<br />
        未経験からでもチャレンジできる環境です。
      </p>
      <a href="#contact" class="btn-orange reveal">採用情報を見る</a>
    </div>
    <div class="reveal">
      <div class="recruit-image">
        <img
          src="https://storage.googleapis.com/studio-design-asset-files/projects/65qmx0ZnOV/s-1536x1024_v-fms_webp_6b072b08-2c16-475b-9e0c-cd42e7a81d80.webp"
          alt="採用情報"
          loading="lazy"
        />
      </div>
    </div>
  </div>
</section>

<!-- ===== CTA ===== -->
<div class="cta-section">
  <div class="container">
    <h2 class="cta-title reveal">
      夢を描ける場所、<br />
      そしてその夢を叶える場所へ。
    </h2>
    <p class="cta-desc reveal">れーゔは、挑戦し続けるすべての人と企業のパートナーです。</p>
    <a href="#contact" class="btn-orange reveal">お問い合わせ　➣</a>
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
        <tr><th>事業内容</th><td>解体事業 / イベント・催事事業<br />アウトソーシング事業 / SES事業</td></tr>
      </table>
    </div>
    <div class="reveal">
      <div class="map-placeholder">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#e57e3f"/>
        </svg>
        <p>東京都新宿区新宿5丁目14-12<br />天翔オフィス603</p>
        <a href="https://maps.google.com/?q=東京都新宿区新宿5丁目14-12天翔オフィス" target="_blank" rel="noopener noreferrer" class="map-link">
          Google マップで見る →
        </a>
      </div>
    </div>
  </div>
</section>

<!-- ===== CONTACT ===== -->
<section class="contact" id="contact">
  <div class="contact-inner">
    <div class="section-label reveal" style="justify-content:center;display:flex">Contact</div>
    <h2 class="section-title reveal" style="text-align:center;margin-bottom:8px">お問い合わせ</h2>
    <div style="width:36px;height:2px;background:var(--orange);border-radius:2px;margin:16px auto 40px" class="reveal"></div>
    <p style="text-align:center;font-size:14px;color:var(--gray-lt);margin-bottom:40px;line-height:1.9" class="reveal">
      些細なことでも構いません。必要事項をご記入の上、<br />お気軽にお問合せください。
    </p>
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
        <textarea name="message" rows="5" placeholder="ご相談内容をご記入ください" required></textarea>
      </div>
      <button type="submit" class="btn-orange" style="width:100%;font-size:15px;padding:18px;">
        送信する
      </button>
      <p class="form-note">※ 個人情報は適切に管理し、第三者への提供は行いません。</p>
    </form>
  </div>
</section>

<!-- ===== FOOTER ===== -->
<footer class="footer">
  <div class="footer-top">
    <div class="footer-grid">
      <!-- Brand -->
      <div>
        <svg width="80" height="44" viewBox="0 0 162 89" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lgF" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#e57e3f"/>
              <stop offset="100%" stop-color="#b86437"/>
            </linearGradient>
          </defs>
          <circle cx="54" cy="30" r="10" fill="url(#lgF)"/>
          <path d="M34 64c0-11 9-20 20-20s20 9 20 20" stroke="url(#lgF)" stroke-width="5" stroke-linecap="round" fill="none"/>
          <circle cx="108" cy="30" r="10" fill="url(#lgF)" opacity="0.8"/>
          <path d="M88 64c0-11 9-20 20-20s20 9 20 20" stroke="url(#lgF)" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.8"/>
          <path d="M54 63 Q81 73 108 63" stroke="url(#lgF)" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.45"/>
          <text x="81" y="83" font-family="'Poppins', sans-serif" font-size="14" font-weight="700" fill="#e57e3f" text-anchor="middle" letter-spacing="4">RÊVE</text>
        </svg>
        <p class="footer-brand-tagline">人の人生を担える会社へ</p>
        <p class="footer-brand-name">株式会社れーゔ</p>
        <address class="footer-addr">
          〒160-0022<br />
          東京都新宿区新宿5丁目14-12天翔オフィス603
        </address>
      </div>
      <!-- Company -->
      <div class="footer-nav">
        <h4>Company</h4>
        <ul>
          <li><a href="#about">会社概要</a></li>
          <li><a href="#about">代表メッセージ</a></li>
          <li><a href="#about">企業理念</a></li>
          <li><a href="#">ニュース</a></li>
        </ul>
      </div>
      <!-- Service -->
      <div class="footer-nav">
        <h4>Service</h4>
        <ul>
          <li><a href="#service-detail">解体事業</a></li>
          <li><a href="#service-detail">イベント・催事事業</a></li>
          <li><a href="#service-detail">SES事業</a></li>
          <li><a href="#service-detail">アウトソーシング事業</a></li>
        </ul>
      </div>
      <!-- Recruit -->
      <div class="footer-nav">
        <h4>Recruit</h4>
        <ul>
          <li><a href="#recruit">採用情報</a></li>
          <li><a href="#contact">お問い合わせ</a></li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <ul class="footer-links">
      <li><a href="#">プライバシーポリシー</a></li>
      <li><a href="#">利用規約</a></li>
    </ul>
    <p class="copyright">＠2026株式会社れーゔ All Rights Reserved.</p>
  </div>
</footer>

<script>
/* ── Header scroll ── */
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ── Hamburger ── */
const hamburger = document.getElementById('hamburger');
const spNav = document.getElementById('spNav');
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

/* ── Smooth scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = header.offsetHeight + 8;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth'
      });
    }
  });
});

/* ── Reveal ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.06, rootMargin: '0px 0px -36px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  const siblings = Array.from(el.parentElement.children).filter(c => c.classList && c.classList.contains('reveal'));
  const idx = siblings.indexOf(el);
  el.style.transitionDelay = Math.min(idx * 0.1, 0.35) + 's';
  revealObs.observe(el);
});

/* ── Contact form ── */
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '✓ 送信しました。ありがとうございます。';
    btn.style.background = '#43a047';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.background = '';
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
