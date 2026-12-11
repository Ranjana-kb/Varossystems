const fs = require('fs');
const path = require('path');

console.log('=== Generating updated WatsBuy Unified Design System CSS ===');

const cssDir = path.join(__dirname, 'assets', 'css');
if (!fs.existsSync(cssDir)) {
  fs.mkdirSync(cssDir, { recursive: true });
}

const completeCss = `
/* WatsBuy Unified Design System - Theme matching WatsBuy_Full_Pitch_Deck-New.pptx */
:root {
  --navy: #0A1C44;
  --navy-deep: #06122C;
  --navy-light: #14285D;
  --green: #079D4F;
  --green-bright: #10B981;
  --green-dark: #074E32;
  --green-darker: #053A25;
  --teal: #074E32;
  --mint: #EEF8F2;
  --mint-light: #F7FCF9;
  --mint-border: #CFE8D9;
  --mint-accent: #7ED9A0;
  --slate: #475569;
  --grey-bg: #F8FAFC;
  --line: #E2E8F0;
  --white: #FFFFFF;
  --amber: #B45309;
  --amber-bg: #FFFBEB;
  --amber-border: #FEF3C7;
  --shadow: 0 16px 40px rgba(10, 28, 68, 0.08);
  --shadow-sm: 0 4px 14px rgba(10, 28, 68, 0.05);
  --shadow-md: 0 10px 25px rgba(10, 28, 68, 0.08);
  --shadow-lg: 0 24px 55px rgba(10, 28, 68, 0.12);
  --shadow-green: 0 8px 24px rgba(7, 157, 79, 0.22);
}

* { box-sizing: border-box; }
html {
  scroll-behavior: smooth;
  scroll-padding-top: 76px;
}
@media (max-width: 768px) {
  html { scroll-padding-top: 64px; }
}

body {
  margin: 0;
  font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  color: var(--navy);
  background: #FFFFFF;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  overflow-x: clip;
}

a { color: inherit; text-decoration: none; }
button, input, select, textarea { font: inherit; }
button { cursor: pointer; }

/* Images: High-resolution & No stretching */
img {
  max-width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
}

.container {
  width: min(1180px, calc(100% - 40px));
  max-width: 100%;
  margin: auto;
}

.text-green { color: var(--green); }
.text-slate { color: var(--slate); }

/* Top Announcement */
.announcement {
  background: var(--navy-deep);
  color: #E2E8F0;
  text-align: center;
  padding: 5px 16px;
  font-size: 11px;
  letter-spacing: 0.04em;
  font-weight: 550;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  line-height: 1.35;
}
.announcement strong { color: var(--mint-accent); font-weight: 700; }

/* Sticky Header & Navigation - Compact Modern Layout */
.nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--line);
  box-shadow: 0 2px 10px rgba(10, 28, 68, 0.04);
}

.nav-inner {
  min-height: 68px;
  height: auto;
  padding: 6px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  line-height: 1;
  padding: 0;
  margin: 0;
  flex-shrink: 0;
}

.brand-logo-img {
  height: 46px;
  max-height: 46px;
  width: auto;
  max-width: 100%;
  object-fit: contain;
  display: block;
  background-color: #FFFFFF;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.brand:hover .brand-logo-img {
  opacity: 0.95;
  transform: scale(1.01);
}

.brand-mark-crop {
  position: relative;
  display: block;
  width: 56px;
  height: 56px;
  flex: 0 0 56px;
  overflow: hidden;
}

.brand-mark-img {
  position: absolute;
  top: 0;
  left: 50%;
  width: 96px;
  height: 96px;
  max-width: none;
  display: block;
  object-fit: contain;
  margin: 0;
  padding: 0;
  transform: translateX(-50%);
  transition: transform 0.2s ease;
}

.brand:hover .brand-mark-img {
  transform: translateX(-50%) scale(1.02);
}

.brand-lockup {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  line-height: 1;
}

.brand-wordmark-line {
  position: relative;
  display: block;
  padding-bottom: 12px;
  line-height: 1;
  white-space: nowrap;
}

.brand-wordmark {
  display: block;
  color: var(--navy);
  font-family: "Arial Rounded MT Bold", "Nunito Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 34px;
  font-weight: 900;
  letter-spacing: -1.8px;
  line-height: 1;
}

.brand-wordmark-accent {
  color: var(--green);
}

.brand-domain {
  position: absolute;
  right: 4px;
  bottom: 0;
  color: var(--navy);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.5px;
  line-height: 1;
}

.brand-tagline,
.brand-tagline-highlight {
  display: block;
  color: var(--green);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Inter, Arial, sans-serif;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.15px;
  text-transform: none;
  margin: 3px 0 0;
  padding: 0;
  white-space: nowrap;
  background: transparent;
  border: none;
  border-radius: 0;
  line-height: 1.15;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 13.5px;
  font-weight: 650;
}

.nav-links > a, .nav-item > button {
  border: 0;
  background: none;
  color: var(--navy);
  padding: 10px 2px;
  transition: color 0.15s ease;
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-links a:hover, .nav-item > button:hover {
  color: var(--green);
}

.nav-links a.active {
  color: var(--green);
  font-weight: 750;
  position: relative;
}

.nav-links a.active::after {
  content: '';
  position: absolute;
  bottom: 2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--green);
  border-radius: 2px;
}

.nav-item { position: relative; }

.dropdown {
  display: none;
  position: absolute;
  top: calc(100% - 2px);
  left: -15px;
  width: 250px;
  padding: 8px;
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: var(--shadow);
  z-index: 120;
}

.dropdown a {
  display: block;
  padding: 9px 12px;
  border-radius: 8px;
  font-size: 13px;
  color: var(--navy);
  transition: background 0.15s ease, color 0.15s ease;
}

.dropdown a:hover {
  background: var(--mint);
  color: var(--green);
}

.nav-item:hover .dropdown, .nav-item:focus-within .dropdown {
  display: block;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 10px;
  padding: 11px 18px;
  font-size: 13px;
  font-weight: 700;
  border: 1px solid transparent;
  transition: all 0.2s ease;
  cursor: pointer;
  text-decoration: none;
  white-space: nowrap;
}

.btn-primary {
  background: linear-gradient(135deg, #079D4F 0%, #068844 100%);
  color: #FFFFFF;
  box-shadow: 0 4px 14px rgba(7, 157, 79, 0.25);
  border: 1px solid #068844;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #074E32 0%, #053A25 100%);
  border-color: #053A25;
  transform: translateY(-1.5px);
  box-shadow: 0 8px 22px rgba(7, 78, 50, 0.32);
}

.btn-outline {
  border: 1.5px solid #CBD5E1;
  background: #FFFFFF;
  color: var(--navy);
  box-shadow: 0 2px 6px rgba(10, 28, 68, 0.03);
}

.btn-outline:hover {
  border-color: var(--green);
  color: var(--green);
  background: var(--mint-light);
  transform: translateY(-1.5px);
  box-shadow: 0 4px 12px rgba(7, 157, 79, 0.12);
}

.btn-block { width: 100%; }
.btn-sm { padding: 8px 16px; font-size: 12.5px; }

.menu-toggle {
  display: none;
  border: 1px solid var(--line);
  background: #FFFFFF;
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 20px;
  line-height: 1;
  color: var(--navy);
}

/* Section Spacing: Reduced vertical padding without crowding */
.section { padding: 48px 0; }
.section-soft { background: var(--grey-bg); }
.section-mint { background: var(--mint); }
.section-dark {
  background: var(--navy);
  color: #FFFFFF;
}

section[id], div[id], article[id], main[id] {
  scroll-margin-top: 84px;
}
@media (max-width: 768px) {
  section[id], div[id], article[id], main[id] {
    scroll-margin-top: 74px;
  }
}

.section-head {
  max-width: 820px;
  margin: 0 auto 30px;
  text-align: center;
}

.section-head.text-left {
  margin-left: 0;
  text-align: left;
}

.section-kicker {
  display: inline-block;
  text-transform: uppercase;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.4px;
  color: var(--green);
  margin-bottom: 8px;
}

.section-dark .section-kicker {
  color: var(--mint-accent);
}

.section-head h1, .section-head h2 {
  font-size: clamp(28px, 3.4vw, 40px);
  line-height: 1.16;
  letter-spacing: -1.4px;
  margin: 0 0 10px;
  font-weight: 850;
  color: var(--navy);
}

.section-dark .section-head h1, .section-dark .section-head h2 {
  color: #FFFFFF;
}

.section-head p {
  font-size: 15.5px;
  line-height: 1.6;
  color: var(--slate);
  margin: 0;
}

.section-dark .section-head p {
  color: #CFE3EA;
}

/* Page Hero: Compact vertical rhythm */
.page-hero {
  padding: 42px 0 32px;
  background: radial-gradient(ellipse at 85% 15%, #E6F8F0 0, transparent 40%), linear-gradient(180deg, #FFFFFF 0%, #F8FBFB 100%);
  border-bottom: 1px solid var(--line);
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--mint);
  color: var(--green);
  border: 1px solid var(--mint-border);
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 11px;
  letter-spacing: 1.2px;
  font-weight: 800;
  text-transform: uppercase;
}

.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--green-bright);
}

/* Metrics Row */
.metrics-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin: 24px 0;
}

.metric-card {
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 20px 18px;
  text-align: center;
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s ease;
}

.metric-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.metric-card .stat-val {
  font-size: 36px;
  font-weight: 850;
  letter-spacing: -1.4px;
  color: var(--navy);
  margin-bottom: 2px;
}

.metric-card .stat-val.green {
  color: var(--green);
}

.metric-card .stat-label {
  font-size: 13px;
  font-weight: 700;
  color: var(--navy);
  margin-bottom: 4px;
}

.metric-card .stat-desc {
  font-size: 12px;
  color: var(--slate);
  line-height: 1.45;
}

/* Market Shift Section (from 50M reference) */
.market-shift-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin: 32px 0 24px;
}

.market-shift-card {
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 30px 22px 26px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  box-shadow: 0 4px 18px rgba(10, 28, 68, 0.04);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.market-shift-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(10, 28, 68, 0.08);
}

.market-shift-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #079D4F;
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 22px;
  flex-shrink: 0;
}

.market-shift-icon svg {
  width: 24px;
  height: 24px;
  stroke: #FFFFFF;
}

.market-shift-val {
  font-size: clamp(36px, 3.2vw, 48px);
  font-weight: 850;
  letter-spacing: -1.5px;
  color: var(--navy);
  line-height: 1;
  margin-bottom: 12px;
}

.market-shift-desc {
  font-size: 14.5px;
  color: var(--slate);
  line-height: 1.45;
  font-weight: 500;
}

.market-shift-banner {
  background: #E8F8F0;
  border: 1px solid #C8EEDB;
  border-radius: 14px;
  padding: 16px 22px;
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 8px;
}

.market-shift-banner-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #077B50;
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.market-shift-banner-text {
  font-size: 15.5px;
  font-weight: 750;
  color: var(--navy);
  line-height: 1.4;
}

/* Cards & Grids */
.cards-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.cards-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.cards-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px;
}

.cards-grid-2 > *,
.cards-grid-3 > *,
.cards-grid-4 > *,
.pricing-grid > *,
.hero-split-grid > *,
.problem-split-grid > *,
.arch-split-grid > *,
.demo-hero-grid > *,
.split-grid-2 > *,
.legal-two-col > * {
  min-width: 0;
}

.split-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 36px;
  align-items: center;
}
.split-grid-2.split-wide-left {
  grid-template-columns: 1.05fr 0.95fr;
}
.split-grid-2.split-form {
  grid-template-columns: 0.95fr 1.05fr;
  gap: 40px;
  align-items: start;
}

.section-actions-end {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-top: 28px;
  flex-wrap: wrap;
}

.enterprise-approach-banner {
  background: var(--navy);
  color: #FFFFFF;
  border-radius: 22px;
  padding: 48px 36px;
  text-align: center;
  box-shadow: var(--shadow-md);
}

.arch-diagram-card {
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 32px;
  box-shadow: var(--shadow-sm);
  max-width: 960px;
  margin: 0 auto;
}

.arch-flow-grid {
  display: grid;
  grid-template-columns: 1fr auto 1.2fr auto 1fr;
  gap: 14px;
  align-items: center;
  text-align: center;
}

.arch-flow-arrow {
  font-size: 18px;
  color: var(--green);
  font-weight: 800;
  line-height: 1;
}

.arch-features-grid {
  border-top: 1px solid var(--line);
  margin-top: 24px;
  padding-top: 20px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  text-align: left;
  font-size: 12.5px;
  color: var(--slate);
}

.compliance-banner {
  background: linear-gradient(135deg, var(--navy) 0%, var(--teal) 100%);
  color: #FFFFFF;
  border-radius: 18px;
  padding: 28px 32px;
  margin-bottom: 24px;
  box-shadow: var(--shadow);
}

.compliance-banner-inner {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}

.compliance-banner-body {
  flex: 1;
  min-width: 0;
}

.about-main {
  padding: 48px 0;
}

.legal-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.demo-form-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.faq-list-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 12px;
  margin-bottom: 16px;
  font-size: 12.5px;
  color: var(--slate);
}

.trial-cta-card {
  max-width: 760px;
  margin: 48px auto 20px;
  text-align: center;
  box-shadow: var(--shadow);
  border-radius: 20px;
  padding: 36px 32px;
}

.feature-box {
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 24px;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
}

.feature-box:hover {
  border-color: var(--mint-accent);
  box-shadow: var(--shadow);
  transform: translateY(-2px);
}

.box-icon {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: var(--mint);
  color: var(--green);
  font-size: 19px;
  display: grid;
  place-items: center;
  margin-bottom: 14px;
  flex-shrink: 0;
}

.feature-box h3 {
  font-size: 17px;
  letter-spacing: -0.4px;
  margin: 0 0 8px;
  color: var(--navy);
}

.feature-box p {
  font-size: 13.5px;
  color: var(--slate);
  line-height: 1.6;
  margin: 0;
  flex-grow: 1;
}

/* 5-Step & 6-Step Conversational Flow */
.flow-track {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
  margin: 24px 0;
}

.flow-track-5 {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  margin: 24px 0;
}

.flow-step-card {
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 18px 14px;
  text-align: center;
  position: relative;
  transition: all 0.2s ease;
}

.flow-step-card:hover {
  border-color: var(--green);
  box-shadow: var(--shadow-sm);
  transform: translateY(-2px);
}

.flow-num-badge {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--mint);
  color: var(--green);
  font-size: 12.5px;
  font-weight: 850;
  display: grid;
  place-items: center;
  margin: 0 auto 10px;
}

.flow-step-card h4 {
  font-size: 14px;
  margin: 0 0 4px;
  color: var(--navy);
}

.flow-step-card p {
  font-size: 11.5px;
  color: var(--slate);
  line-height: 1.45;
  margin: 0;
}

/* Comparison Tables */
.table-wrapper {
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  max-width: 100%;
  box-shadow: var(--shadow-sm);
  margin: 24px 0;
}

/* Why WatsBuy & Split Grid Layouts */
.hero-split-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 40px;
  align-items: center;
}

.problem-split-grid {
  display: grid;
  grid-template-columns: 38% 62%;
  gap: 28px;
  align-items: center;
}

.arch-split-grid {
  display: grid;
  grid-template-columns: 35% 65%;
  gap: 28px;
  align-items: start;
}

.journey-card {
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 22px;
  box-shadow: var(--shadow-sm);
}

.journey-track {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
  margin-top: 14px;
  text-align: center;
}

.journey-step {
  background: var(--grey-bg);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 12px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.2s ease;
}

.journey-step:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.journey-step.highlight {
  background: var(--mint);
  border-color: var(--mint-border);
}

.journey-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #FFFFFF;
  border: 1px solid var(--line);
  display: grid;
  place-items: center;
  font-size: 15px;
  color: var(--navy);
  margin-bottom: 6px;
}

.journey-step.highlight .journey-icon {
  background: var(--green);
  color: #FFFFFF;
  border-color: var(--green);
}

.journey-step b {
  font-size: 11px;
  font-weight: 700;
  color: var(--navy);
  margin-bottom: 3px;
  white-space: nowrap;
}

.journey-drop {
  display: inline-block;
  background: #FFF0F3;
  color: #E11D48;
  font-size: 11px;
  font-weight: 800;
  padding: 2px 6px;
  border-radius: 6px;
  margin-bottom: 3px;
}

.journey-step small {
  font-size: 9.5px;
  color: var(--slate);
  display: block;
}

.comp-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 13.5px;
}

.comp-table th {
  padding: 16px 18px;
  background: #F7FAF9;
  font-weight: 800;
  color: var(--navy);
  border-bottom: 2px solid var(--line);
}

.comp-table th.col-highlight {
  background: #EEF9F4;
  color: var(--green);
}

.comp-table td {
  padding: 14px 18px;
  border-bottom: 1px solid #EDF1F3;
  vertical-align: top;
  line-height: 1.5;
}

.comp-table td.col-highlight {
  background: #F9FDFB;
  font-weight: 600;
  color: #0B3D2C;
}

.comp-table tr:last-child td { border-bottom: 0; }

/* Pricing Elements: Annual 10% discount tabs & searchable currency selector */
.page-hero.pricing-hero {
  padding: 40px 0 14px;
}

.section.pricing-cards-section {
  padding-top: 22px;
}

.pricing-toggle-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: 100%;
  margin-bottom: 0;
}

.pricing-controls-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.pricing-toggle {
  display: inline-flex;
  background: #E9EFF2;
  padding: 4px;
  border-radius: 999px;
  border: 1px solid #DBE3E8;
}

.currency-selector-wrap {
  position: relative;
  display: inline-block;
}

.currency-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #079D4F 0%, #068844 100%);
  border: 1px solid #068844;
  border-radius: 999px;
  padding: 8px 16px;
  min-height: 41px;
  font-size: 13px;
  font-weight: 750;
  color: #FFFFFF;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(7, 157, 79, 0.25);
  transition: background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.currency-toggle-btn:hover,
.currency-toggle-btn[aria-expanded="true"] {
  background: linear-gradient(135deg, #074E32 0%, #053A25 100%);
  border-color: #053A25;
  transform: translateY(-1px);
  box-shadow: 0 8px 22px rgba(7, 78, 50, 0.32);
}

.currency-toggle-btn:focus-visible {
  outline: 2px solid var(--navy);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(7, 157, 79, 0.28);
}

.currency-toggle-symbol {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  background: #FFFFFF;
  color: #068844;
  font-size: 12px;
  font-weight: 800;
}

.currency-toggle-chevron {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.92);
  transition: transform 0.15s ease;
}

.currency-toggle-btn[aria-expanded="true"] .currency-toggle-chevron {
  transform: rotate(180deg);
}

.currency-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: min(320px, calc(100vw - 32px));
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 14px;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.14);
  padding: 10px;
  z-index: 80;
  text-align: left;
}

.currency-dropdown[hidden] {
  display: none;
}

.currency-search-wrap {
  position: relative;
  margin-bottom: 8px;
}

.currency-search-input {
  width: 100%;
  box-sizing: border-box;
  padding: 9px 12px;
  border: 1px solid #CBD5E1;
  border-radius: 9px;
  font-size: 13px;
  color: var(--navy);
  background: #F8FAFC;
  outline: none;
}

.currency-search-input:focus {
  border-color: var(--green);
  background: #FFFFFF;
  box-shadow: 0 0 0 3px rgba(7, 157, 79, 0.12);
}

.currency-options-list {
  max-height: 250px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.currency-option {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--navy);
  font-size: 12.5px;
  text-align: left;
  cursor: pointer;
  transition: background 0.12s ease;
}

.currency-option:hover,
.currency-option.focused {
  background: #F1F5F9;
}

.currency-option.active {
  background: #E6F8EE;
  color: #0B3D2C;
  font-weight: 700;
}

.currency-option-main {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.currency-option-code {
  font-weight: 800;
  min-width: 36px;
  color: var(--navy);
}

.currency-option.active .currency-option-code {
  color: var(--green);
}

.currency-option-name {
  color: var(--slate);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.currency-option-symbol {
  font-weight: 750;
  color: #556776;
  flex-shrink: 0;
}

.currency-empty {
  padding: 14px 10px;
  text-align: center;
  font-size: 12.5px;
  color: var(--slate);
}

.currency-notice {
  width: 100%;
  max-width: 100%;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--slate);
  margin: 4px 0 0;
  padding: 10px 18px;
  border-radius: 12px;
  background: #F8FAFC;
  border: 1px solid var(--line);
  text-align: center;
  overflow-wrap: break-word;
}

.currency-notice.warning {
  background: #FFFBEB;
  border-color: #FDE68A;
  color: #92400E;
}

.toggle-btn {
  border: 0;
  background: transparent;
  padding: 8px 20px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 750;
  color: #556776;
  transition: all 0.2s ease;
}

.toggle-btn.active {
  background: #FFFFFF;
  color: var(--green);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
}

.annual-badge {
  background: #E6F8EE;
  color: var(--green);
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 99px;
  margin-left: 4px;
  font-weight: 800;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  align-items: stretch;
}

.price-card {
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: all 0.2s ease;
}

.price-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.price-card.popular {
  border-color: #1E293B;
  box-shadow: 0 16px 40px rgba(10, 28, 68, 0.22);
  background: #111C30;
  color: #FFFFFF;
}

.badge-popular {
  position: absolute;
  top: -11px;
  left: 50%;
  transform: translateX(-50%);
  background: #D4A03D;
  color: #0F172A;
  font-size: 10px;
  font-weight: 850;
  letter-spacing: 1px;
  padding: 3px 12px;
  border-radius: 999px;
  text-transform: uppercase;
  white-space: nowrap;
}

.plan-name {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.4px;
  color: var(--navy);
  margin-bottom: 6px;
}
.popular .plan-name { color: #FFFFFF; }

.price-box {
  margin-bottom: 8px;
  min-height: 44px;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
}

.price-val {
  font-size: 38px;
  font-weight: 850;
  letter-spacing: -1.2px;
  color: #0F766E;
}
.popular .price-val {
  color: #E5A93C;
}

.price-period {
  font-size: 13px;
  color: var(--slate);
  font-weight: 600;
  margin-left: 4px;
}
.popular .price-period {
  color: #94A3B8;
}

.price-tax-note {
  font-size: 11.5px;
  color: var(--slate);
  font-weight: 600;
  margin-left: 4px;
  white-space: nowrap;
}
.popular .price-tax-note {
  color: #CBD5E1;
}

.price-annual-note {
  display: block;
  font-size: 11.5px;
  color: var(--green);
  font-weight: 700;
  width: 100%;
  margin-top: 2px;
}
.popular .price-annual-note {
  color: #E5A93C;
}

.plan-subtitle {
  font-size: 13.5px;
  font-style: italic;
  color: var(--slate);
  margin: 6px 0 16px;
  padding-top: 10px;
  border-top: 1px solid var(--line);
}
.popular .plan-subtitle {
  color: #CBD5E1;
  border-top-color: rgba(255, 255, 255, 0.12);
}

.trial-label {
  display: block;
  font-size: 11.5px;
  color: var(--green);
  font-weight: 750;
  text-align: center;
  margin-top: 6px;
}

.price-desc {
  font-size: 12px;
  color: var(--slate);
  line-height: 1.45;
  margin: 0 0 16px;
  min-height: 36px;
}

.plan-features {
  list-style: none;
  padding: 0;
  margin: 0 0 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex-grow: 1;
  font-size: 13.5px;
}

.plan-features li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  line-height: 1.4;
  color: #3B4C5C;
}
.popular .plan-features li {
  color: #F1F5F9;
}

.plan-features .check {
  color: #0F766E;
  font-weight: 800;
  flex-shrink: 0;
}
.popular .plan-features .check {
  color: #E5A93C;
}

.popular .btn-primary {
  background: #E5A93C;
  color: #0F172A;
  border-color: #E5A93C;
  font-weight: 750;
}
.popular .btn-primary:hover {
  background: #F59E0B;
  border-color: #F59E0B;
}
.popular .btn-outline {
  background: #E5A93C;
  color: #000000;
  border-color: #E5A93C;
  font-weight: 750;
}
.popular .btn-outline:hover {
  background: #F59E0B;
  border-color: #F59E0B;
  color: #000000;
}
  flex-shrink: 0;
}

/* Call to Action Band */
.cta-band {
  background: linear-gradient(135deg, var(--navy) 0%, var(--teal) 100%);
  color: #FFFFFF;
  border-radius: 20px;
  padding: 36px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 28px;
  box-shadow: var(--shadow-lg);
}

.cta-band h2 {
  font-size: clamp(24px, 2.8vw, 34px);
  line-height: 1.15;
  letter-spacing: -1.1px;
  margin: 0 0 8px;
  color: #FFFFFF;
}

.cta-band p {
  color: #CFE3EA;
  font-size: 14px;
  margin: 0;
  max-width: 580px;
}

/* Reference Banner (Emergent Link) */
.ref-notice-banner {
  background: #F0FBF6;
  border: 1px solid var(--mint-border);
  border-radius: 12px;
  padding: 12px 18px;
  font-size: 13px;
  color: var(--teal);
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.ref-notice-banner a {
  color: var(--green);
  font-weight: 750;
  text-decoration: underline;
}

/* Policy & Legal Pages */
.legal-hero {
  padding: 36px 0 24px;
  background: linear-gradient(180deg, var(--mint-light) 0%, #FFFFFF 100%);
  border-bottom: 1px solid var(--line);
  margin-bottom: 28px;
}
.legal-hero h1 {
  margin: 0 0 8px;
  font-size: clamp(26px, 3.5vw, 38px);
  letter-spacing: -1px;
  color: var(--navy);
  font-weight: 850;
}
.legal-hero p {
  margin: 0;
  color: var(--slate);
  font-size: 14px;
}
.policy-wrapper {
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 36px;
  box-shadow: var(--shadow);
  margin-bottom: 40px;
}
.policy-header { margin-bottom: 20px; }
.policy-kicker {
  display: inline-block;
  text-transform: uppercase;
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 1.2px;
  color: var(--green);
  margin-bottom: 6px;
}
.policy-header h3 {
  font-size: 24px;
  margin: 4px 0 14px;
  letter-spacing: -0.8px;
  color: var(--navy);
  font-weight: 800;
}
.policy-meta-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--mint);
  color: var(--teal);
  font-size: 12px;
  font-weight: 650;
  padding: 5px 12px;
  border-radius: 99px;
  margin-bottom: 16px;
}
.policy-intro {
  font-size: 14.5px;
  color: var(--slate);
  line-height: 1.65;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
}
.policy-heading {
  font-size: 18px;
  margin: 28px 0 10px;
  padding-top: 12px;
  border-top: 1px solid #F0F3F5;
  color: var(--navy);
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-weight: 800;
}
.policy-subheading {
  font-size: 14.5px;
  margin: 18px 0 8px;
  color: var(--navy);
  font-weight: 750;
}
.policy-heading .num, .policy-subheading .num {
  color: var(--green);
  font-weight: 800;
}
.policy-content p {
  font-size: 14px;
  color: #3B4B59;
  line-height: 1.7;
  margin: 8px 0;
  overflow-wrap: break-word;
}
.policy-list {
  margin: 10px 0 14px 20px;
  padding: 0;
}
.policy-list li {
  font-size: 14px;
  color: #3B4B59;
  line-height: 1.7;
  margin-bottom: 6px;
  overflow-wrap: break-word;
}
.placeholder-badge {
  background: #FFF8E6;
  border: 1px solid #FFE082;
  color: #B78103;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 12.5px;
}

/* Forms */
.form-card {
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 30px;
  box-shadow: var(--shadow-sm);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.field label {
  display: block;
  font-size: 11.5px;
  font-weight: 750;
  margin-bottom: 5px;
  color: var(--navy);
}

.field input, .field select, .field textarea {
  width: 100%;
  border: 1px solid #D5DFE5;
  border-radius: 9px;
  padding: 10px 12px;
  font-size: 13px;
  color: var(--navy);
  background: #FFFFFF;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  font-family: inherit;
  box-sizing: border-box;
}

.field input[type="date"] {
  min-height: 42px;
}

.field input:focus, .field select:focus, .field textarea:focus {
  outline: 0;
  border-color: var(--green);
  box-shadow: 0 0 0 3px rgba(7, 157, 79, 0.15);
}

.field.full { grid-column: 1 / -1; }

.demo-preview-notice {
  background: var(--amber-bg);
  border: 1px solid var(--amber-border);
  color: var(--amber);
  padding: 10px 14px;
  border-radius: 9px;
  font-size: 11.5px;
  line-height: 1.5;
  margin-bottom: 16px;
}

.form-status {
  display: none;
  padding: 12px 14px;
  border-radius: 9px;
  background: var(--mint);
  color: var(--green);
  font-size: 12px;
  font-weight: 600;
  margin-top: 14px;
  line-height: 1.5;
  border: 1px solid var(--mint-border);
}

/* Book a Demo Layout (references/Book-Demo-Reference.png) */
.demo-hero-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 40px;
  align-items: start;
}

.demo-intro-card {
  padding-right: 12px;
}

.demo-benefits-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 20px 0 0;
}

.demo-benefit-item {
  display: flex;
  gap: 14px;
  align-items: flex-start;
}

.demo-benefit-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--mint);
  color: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  flex-shrink: 0;
  font-weight: 800;
  border: 1px solid var(--mint-border);
}

.demo-benefit-text h4 {
  margin: 0 0 3px;
  font-size: 14px;
  color: var(--navy);
  font-weight: 750;
}

.demo-benefit-text p {
  margin: 0;
  font-size: 12.8px;
  color: var(--slate);
  line-height: 1.5;
}

/* Contact Page Styles (references/watsbuy-contact.html) */
.contact-card-box {
  display: flex;
  gap: 15px;
  align-items: flex-start;
  padding: 16px 0;
  border-bottom: 1px solid var(--line);
}
.contact-glyph {
  background: var(--mint);
  color: var(--green);
  border-radius: 12px;
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  font-size: 18px;
  flex-shrink: 0;
  font-weight: 700;
}
.social-links-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 12px;
}
.social-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--line);
  border-radius: 9px;
  padding: 10px 12px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--navy);
  background: #fff;
  text-decoration: none;
  transition: all 0.2s ease;
}
a.social-badge:hover {
  border-color: var(--green);
  color: var(--green);
  background: var(--mint-light);
  transform: translateY(-1px);
  box-shadow: 0 4px 10px rgba(7, 157, 79, 0.12);
  text-decoration: none;
}
.social-badge i {
  font-style: normal;
  background: var(--mint);
  color: var(--green);
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border-radius: 6px;
  font-size: 11px;
}

/* Sign In Modal Styles */
.modal-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(10, 35, 55, 0.65);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 9999;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.modal-overlay.open {
  display: flex;
}
.modal-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 32px;
  max-width: 440px;
  width: 100%;
  box-shadow: 0 24px 50px rgba(10, 35, 55, 0.20);
  position: relative;
  border: 1px solid var(--line);
}
@media (max-width: 480px) {
  .modal-card {
    padding: 24px 18px;
  }
}

/* 7-Day Free Trial Modal Styles */
.trial-modal {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(10, 35, 55, 0.68);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  z-index: 10000;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  overflow-y: auto;
}
.trial-modal.open {
  display: flex;
}
.trial-modal-dialog {
  background: #FFFFFF;
  border-radius: 20px;
  padding: 32px 36px;
  max-width: 680px;
  width: 100%;
  box-shadow: 0 24px 60px rgba(10, 35, 55, 0.25);
  position: relative;
  border: 1px solid var(--line);
  margin: auto;
  box-sizing: border-box;
  animation: trialModalFade 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes trialModalFade {
  from { opacity: 0; transform: translateY(12px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.trial-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
}
.trial-modal-close {
  background: #F0F4F7;
  border: 0;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  font-size: 22px;
  color: var(--navy);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  transition: all 0.15s ease;
  flex-shrink: 0;
}
.trial-modal-close:hover {
  background: #E2E8ED;
  color: #B42318;
}
@media (max-width: 600px) {
  .trial-modal-dialog {
    padding: 24px 18px;
    border-radius: 16px;
  }
}

/* Form Submission Confirmation Popup Modal */
.confirmation-modal {
  display: none;
  position: fixed;
  inset: 0;
  z-index: 99999;
  background: rgba(6, 18, 44, 0.65);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  align-items: center;
  justify-content: center;
  padding: 20px;
  overflow-y: auto;
}
.confirmation-modal.open {
  display: flex;
}
.confirmation-dialog {
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 24px;
  max-width: 490px;
  width: 100%;
  padding: 36px 32px 30px;
  text-align: center;
  box-shadow: 0 25px 60px rgba(10, 28, 68, 0.2), 0 8px 24px rgba(7, 157, 79, 0.12);
  position: relative;
  box-sizing: border-box;
  animation: confirmScaleIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes confirmScaleIn {
  from { opacity: 0; transform: scale(0.92) translateY(12px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
.confirmation-close {
  position: absolute;
  top: 16px;
  right: 18px;
  background: #F1F5F9;
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  font-size: 22px;
  color: #64748B;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  transition: all 0.15s ease;
}
.confirmation-close:hover {
  background: #E2E8F0;
  color: var(--navy);
}
.confirmation-icon-wrap {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #EEF8F2;
  border: 2px solid #CFE8D9;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  color: #079D4F;
}
.confirmation-check {
  font-size: 32px;
  font-weight: 850;
  line-height: 1;
}
.confirmation-badge {
  display: inline-block;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #079D4F;
  background: #EEF8F2;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 10px;
}
.confirmation-title {
  font-size: 22px;
  font-weight: 850;
  color: var(--navy);
  letter-spacing: -0.5px;
  margin: 0 0 10px;
}
.confirmation-message {
  font-size: 14px;
  line-height: 1.6;
  color: var(--slate);
  margin: 0 0 24px;
}
.confirmation-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

/* Sign In Page (signin.html) */
.signin-section {
  padding: 60px 0 80px;
}
.signin-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  max-width: 1040px;
  margin: 0 auto;
}
.signin-form-card {
  background: #ffffff;
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 36px 32px;
  box-shadow: var(--shadow);
}
.signin-preview-panel {
  background: var(--grey-bg);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 36px 32px;
}
.preview-features-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 20px;
}
.preview-feature-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 12px 14px;
  background: #ffffff;
  border: 1px solid var(--line);
  border-radius: 10px;
}
.preview-icon {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: var(--mint);
  display: grid;
  place-items: center;
  font-size: 16px;
  flex-shrink: 0;
}
.preview-feature-item strong {
  display: block;
  font-size: 13.5px;
  color: var(--navy);
  margin-bottom: 2px;
}
.preview-feature-item p {
  font-size: 12.5px;
  color: var(--slate);
  margin: 0;
  line-height: 1.5;
}
@media (max-width: 860px) {
  .signin-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .signin-form-card, .signin-preview-panel {
    padding: 28px 20px;
  }
  .signin-section {
    padding: 40px 0 60px;
  }
}

/* ========================================================
   SUBTLE ANIMATED COMMERCE GRAPHICS & CONTAINED SIMULATED CURSOR
   ======================================================== */

/* Contained Workspace Demo Wrapper */
.workspace-demo-container {
  position: relative;
  background: #FFFFFF;
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 22px;
  box-shadow: 0 20px 48px rgba(10, 28, 68, 0.09);
  overflow: hidden;
  transition: box-shadow 0.3s ease, border-color 0.3s ease;
}
.workspace-demo-container:hover {
  box-shadow: 0 24px 60px rgba(7, 78, 50, 0.12);
  border-color: rgba(7, 157, 79, 0.3);
}

/* Floating Commerce Cards */
.floating-commerce-card {
  position: absolute;
  z-index: 25;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(7, 157, 79, 0.22);
  border-radius: 14px;
  padding: 10px 14px;
  box-shadow: 0 12px 28px rgba(10, 28, 68, 0.12);
  display: flex;
  align-items: center;
  gap: 10px;
  pointer-events: none;
  font-family: inherit;
}

/* Floating Product Card (top-right of workspace) */
.floating-product-card {
  top: 14px;
  right: 14px;
  animation: subtleFloatProduct 5s ease-in-out infinite;
}
.f-card-icon {
  font-size: 20px;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: var(--mint);
  display: flex;
  align-items: center;
  justify-content: center;
}
.f-card-body {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.f-card-title {
  font-size: 11.5px;
  font-weight: 750;
  color: var(--navy);
  line-height: 1.2;
}
.f-card-meta {
  font-size: 10px;
  color: var(--slate);
}
.f-card-badge {
  font-size: 10px;
  font-weight: 750;
  color: #074E32;
  background: #DFF7ED;
  padding: 3px 8px;
  border-radius: 12px;
  white-space: nowrap;
}

/* Floating Live Order Indicator (bottom-left of workspace) */
.floating-order-indicator {
  bottom: 28px;
  left: 14px;
  animation: subtleFloatOrder 5.5s ease-in-out infinite;
}
.pulse-indicator-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #079D4F;
  box-shadow: 0 0 0 0 rgba(7, 157, 79, 0.6);
  animation: pulseIndicator 2s infinite;
  flex-shrink: 0;
}
.f-card-tag {
  font-size: 10px;
  font-weight: 800;
  color: #0A1C44;
  background: #F1F5F9;
  padding: 3px 8px;
  border-radius: 12px;
}

/* Simulated Cursor Track (Strictly contained within illustration) */
.simulated-cursor-track {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 30;
  overflow: hidden;
  border-radius: 20px;
}
.simulated-cursor {
  position: absolute;
  top: 22%;
  left: 32%;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  animation: cursorTrajectory 9s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
  pointer-events: none;
}
.cursor-pointer-icon {
  width: 18px;
  height: 18px;
  filter: drop-shadow(0 3px 6px rgba(10, 28, 68, 0.35));
}
.cursor-label {
  background: var(--navy);
  color: #FFFFFF;
  font-size: 9px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 6px;
  letter-spacing: 0.2px;
  box-shadow: 0 4px 10px rgba(10, 28, 68, 0.2);
}
.cursor-ripple {
  position: absolute;
  top: -2px;
  left: -2px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgba(7, 157, 79, 0.45);
  transform: scale(0);
  opacity: 0;
  pointer-events: none;
  animation: cursorClickRipple 9s ease-out infinite;
}

/* Keyframe Animations */
@keyframes subtleFloatProduct {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-7px) rotate(0.8deg); }
}
@keyframes subtleFloatOrder {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-6px) rotate(-0.8deg); }
}
@keyframes pulseIndicator {
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(7, 157, 79, 0.7); }
  70% { transform: scale(1); box-shadow: 0 0 0 8px rgba(7, 157, 79, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(7, 157, 79, 0); }
}
@keyframes cursorTrajectory {
  0% { top: 20%; left: 24%; opacity: 0; }
  6% { top: 20%; left: 24%; opacity: 1; }
  22% { top: 24%; left: 24%; }
  28% { top: 24%; left: 24%; }
  42% { top: 66%; left: 30%; }
  50% { top: 66%; left: 30%; }
  66% { top: 72%; left: 68%; }
  74% { top: 72%; left: 68%; }
  88% { top: 14%; left: 78%; }
  95% { top: 14%; left: 78%; opacity: 1; }
  100% { top: 20%; left: 24%; opacity: 0; }
}
@keyframes cursorClickRipple {
  0%, 25%, 32%, 71%, 78%, 100% {
    transform: scale(0);
    opacity: 0;
  }
  27% {
    transform: scale(1);
    opacity: 0.8;
  }
  30% {
    transform: scale(2.2);
    opacity: 0;
  }
  73% {
    transform: scale(1);
    opacity: 0.8;
  }
  76% {
    transform: scale(2.2);
    opacity: 0;
  }
}

/* Reduced Motion Override (Respect user preferences) */
@media (prefers-reduced-motion: reduce) {
  .floating-commerce-card,
  .floating-product-card,
  .floating-order-indicator,
  .pulse-indicator-dot,
  .simulated-cursor,
  .cursor-ripple {
    animation: none !important;
    transform: none !important;
  }
  .simulated-cursor-track {
    display: none !important;
  }
}

/* Lower WhatsApp Live Demo Preview (references/Book-Demo-Reference.png) */
.wa-mockup-wrapper {
  max-width: 660px;
  margin: 0 auto;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 20px 48px rgba(10, 35, 55, 0.14);
  border: 1px solid var(--line);
  background: #FFFFFF;
}

.wa-mockup-header {
  background: #075E54;
  color: #FFFFFF;
  padding: 13px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.wa-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #128C7E;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #FFFFFF;
  flex-shrink: 0;
  border: 1.5px solid rgba(255, 255, 255, 0.3);
}

.wa-header-info {
  flex-grow: 1;
}

.wa-header-title {
  font-weight: 750;
  font-size: 15px;
  display: flex;
  align-items: center;
  gap: 6px;
  color: #FFFFFF;
}

.wa-verified-badge {
  background: #25D366;
  color: #FFFFFF;
  font-size: 10px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
}

.wa-header-status {
  font-size: 11.5px;
  color: #C8E6C9;
}

.wa-chat-canvas {
  background: #EFEAE2 url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d8d1c7' fill-opacity='0.22' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E");
  padding: 22px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.wa-msg {
  max-width: 84%;
  padding: 10px 14px;
  font-size: 13.5px;
  line-height: 1.45;
  position: relative;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.wa-msg.in {
  align-self: flex-start;
  background: #FFFFFF;
  border-radius: 0 12px 12px 12px;
  color: #111B21;
}

.wa-msg.out {
  align-self: flex-end;
  background: #D9FDD3;
  border-radius: 12px 0 12px 12px;
  color: #111B21;
}

.wa-time {
  font-size: 10px;
  color: #667781;
  margin-top: 4px;
  text-align: right;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
}

.wa-flow-card {
  background: #F7FAF8;
  border: 1px solid #E1EBE4;
  border-radius: 10px;
  padding: 12px;
  margin-top: 8px;
}

.wa-flow-btn {
  display: block;
  width: 100%;
  background: #075E54;
  color: #FFFFFF !important;
  text-align: center;
  font-weight: 750;
  font-size: 12.5px;
  padding: 9px 14px;
  border-radius: 8px;
  margin-top: 10px;
  text-decoration: none;
  transition: background 0.15s;
}

.wa-flow-btn:hover {
  background: #054c44;
}

.wa-action-bar {
  background: #FFFFFF;
  border-top: 1px solid var(--line);
  padding: 18px 20px;
  text-align: center;
}

/* FAQ Accordion */
.faq-search-wrapper {
  max-width: 620px;
  margin: 0 auto 24px;
}
.faq-search-input {
  width: 100%;
  padding: 13px 18px 13px 42px;
  border: 2px solid var(--line);
  border-radius: 99px;
  font-size: 14.5px;
  outline: none;
  background: #FFFFFF url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="%235B6B7A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>') no-repeat 16px center;
  transition: all 0.2s;
}
.faq-search-input:focus {
  border-color: var(--green);
  box-shadow: 0 0 0 3px rgba(7, 157, 79, 0.1);
}
.faq-categories {
  display: flex;
  gap: 7px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 24px;
}
.faq-cat-pill {
  border: 1px solid var(--line);
  background: #FFFFFF;
  color: var(--slate);
  padding: 6px 14px;
  border-radius: 99px;
  font-size: 12.5px;
  font-weight: 650;
  cursor: pointer;
  transition: all 0.15s;
}
.faq-cat-pill:hover {
  background: var(--grey-bg);
  color: var(--navy);
}
.faq-cat-pill.active {
  background: var(--navy);
  color: #FFFFFF;
  border-color: var(--navy);
}
.faq-card {
  border: 1px solid var(--line);
  background: #FFFFFF;
  border-radius: 12px;
  margin-bottom: 10px;
  overflow: hidden;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.faq-card:hover {
  border-color: #CAD5DF;
}
.faq-card.open {
  border-color: var(--green);
  box-shadow: var(--shadow-sm);
}
.faq-question-btn {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  background: none;
  border: none;
  text-align: left;
  font-size: 15px;
  font-weight: 750;
  color: var(--navy);
}
.faq-question-btn:hover {
  color: var(--green);
}
.faq-icon {
  font-size: 17px;
  color: var(--slate);
  transition: transform 0.2s;
  flex-shrink: 0;
}
.faq-card.open .faq-icon {
  transform: rotate(45deg);
  color: var(--green);
}
.faq-answer-body {
  display: none;
  padding: 0 20px 18px;
  font-size: 14px;
  color: var(--slate);
  line-height: 1.65;
}
.faq-card.open .faq-answer-body {
  display: block;
}

/* Solution Tabs / Anchor Bar */
.solution-tabs-bar {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 8px 0 16px;
  scrollbar-width: none;
}
.solution-tabs-bar::-webkit-scrollbar { display: none; }
.solution-tab-btn {
  white-space: nowrap;
  background: #FFFFFF;
  border: 1px solid var(--line);
  padding: 8px 16px;
  border-radius: 99px;
  font-size: 13px;
  font-weight: 700;
  color: var(--navy);
  transition: all 0.15s;
  display: inline-block;
}
.solution-tab-btn:hover {
  background: var(--mint);
  border-color: var(--mint-border);
  color: var(--teal);
}

/* Footer */
.footer {
  background: var(--navy);
  color: #FFFFFF;
  padding: 24px 0 14px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.3fr repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 16px;
}

.footer-brand p {
  font-size: 11.5px;
  color: #AEBDC7;
  max-width: 260px;
  margin-top: 8px;
  line-height: 1.45;
}

.footer-logo-badge {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  background: #FFFFFF;
  padding: 8px 14px;
  border-radius: 10px;
}

.footer-logo-img {
  height: 48px;
  max-height: 56px;
  width: auto;
  max-width: 220px;
  display: block;
  object-fit: contain;
  margin: 0;
}

.footer-tagline {
  display: block;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Inter, Arial, sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: #079D4F;
  letter-spacing: 0.3px;
  text-transform: none;
  margin: 3px 0 0 0;
  padding: 0;
  line-height: 1.25;
}

.footer h4 {
  font-size: 11.5px;
  margin: 0 0 8px;
  color: #FFFFFF;
  font-weight: 750;
  letter-spacing: 0.4px;
}

.footer a, .footer address {
  display: block;
  color: #AEBDC7;
  font-size: 11.5px;
  margin: 4px 0;
  font-style: normal;
  transition: color 0.15s ease;
  line-height: 1.35;
}

.footer a:hover { color: var(--mint-accent); }

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  color: #8DA0AE;
  font-size: 11px;
  flex-wrap: wrap;
}

.footer-bottom-links {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}
.footer-bottom-links a { color: #8DA0AE; margin: 0; font-size: 11px; }
.footer-bottom-links a:hover { color: #FFFFFF; }

/* Responsive */
@media (max-width: 1080px) {
  .nav-links { gap: 10px; font-size: 13px; }
  .btn-sm { padding: 7px 12px; font-size: 12px; }
}

@media (max-width: 1024px) {
  .pricing-grid { grid-template-columns: repeat(2, 1fr); }
  .market-shift-grid { grid-template-columns: repeat(2, 1fr); }
  .cards-grid-3 { grid-template-columns: repeat(2, 1fr); }
  .cards-grid-4 { grid-template-columns: repeat(2, 1fr); }
  .metrics-row { grid-template-columns: repeat(2, 1fr); }
  .flow-track { grid-template-columns: repeat(3, 1fr); }
  .flow-track-5 { grid-template-columns: repeat(3, 1fr); }
  .footer-grid { grid-template-columns: repeat(3, 1fr); gap: 18px; }
  .footer-brand { grid-column: 1 / -1; }
}

@media (max-width: 960px) {
  .menu-toggle { display: block; }
  .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #FFFFFF;
    padding: 16px 20px 24px;
    border-bottom: 1px solid var(--line);
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    max-height: calc(100vh - 72px);
    overflow-y: auto;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  }
  .nav-links.open { display: flex; }
  .nav-links > a, .nav-item > button {
    padding: 10px 8px;
    width: 100%;
    text-align: left;
    justify-content: space-between;
  }
  .nav-links .btn-sm {
    width: 100%;
    justify-content: center;
    margin-top: 8px;
    padding: 11px 16px;
    font-size: 13.5px;
  }
  .dropdown {
    position: static;
    width: 100%;
    box-shadow: none;
    border: 0;
    background: #F7FAF8;
    padding: 6px 12px;
    margin-bottom: 6px;
  }
}

@media (max-width: 860px) {
  .demo-hero-grid,
  .hero-split-grid,
  .problem-split-grid,
  .arch-split-grid,
  .split-grid-2,
  .split-grid-2.split-wide-left,
  .split-grid-2.split-form {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .demo-intro-card { padding-right: 0; }
  .arch-flow-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }
  .arch-flow-arrow {
    transform: rotate(90deg);
    display: inline-block;
  }
}

@media (max-width: 768px) {
  .container { width: min(100% - 32px, 640px); }
  .section { padding: 36px 0; }
  .section.pricing-cards-section { padding-top: 20px; }
  .page-hero { padding: 32px 0 24px; }
  .page-hero.pricing-hero { padding: 30px 0 14px; }
  .legal-hero { padding: 28px 0 20px; margin-bottom: 20px; }
  .about-main { padding: 28px 0; }
  .nav-inner { min-height: 58px; height: auto; padding: 5px 0; }
  .brand { gap: 8px; }
  .brand-logo-img { height: 38px; max-height: 38px; }
  .brand-mark-crop { width: 48px; height: 48px; flex-basis: 48px; }
  .brand-mark-img { width: 82px; height: 82px; }
  .brand-wordmark { font-size: 30px; letter-spacing: -1.6px; }
  .brand-wordmark-line { padding-bottom: 11px; }
  .brand-domain { font-size: 11px; }
  .brand-tagline, .brand-tagline-highlight { font-size: 11px; letter-spacing: 0.1px; }
  .cards-grid-2, .cards-grid-3, .cards-grid-4, .pricing-grid, .market-shift-grid, .legal-two-col, .arch-features-grid { grid-template-columns: 1fr; }
  .legal-two-col { gap: 14px; }
  .market-shift-card { padding: 24px 18px 20px; }
  .market-shift-banner { flex-direction: column; text-align: center; gap: 10px; padding: 14px 16px; }
  .feature-box { padding: 20px 18px; }
  .journey-card { padding: 16px; }
  .journey-track { overflow-x: auto; -webkit-overflow-scrolling: touch; padding-bottom: 8px; grid-template-columns: repeat(7, minmax(78px, 1fr)); }
  .flow-track { grid-template-columns: 1fr 1fr; }
  .flow-track-5 { grid-template-columns: 1fr 1fr; }
  .metrics-row { grid-template-columns: 1fr; }
  .cta-band { flex-direction: column; text-align: center; padding: 28px 20px; }
  .enterprise-approach-banner { padding: 30px 20px; border-radius: 16px; }
  .arch-diagram-card { padding: 20px 16px; border-radius: 16px; }
  .compliance-banner { padding: 22px 18px; }
  .form-card { padding: 22px 18px; }
  .trial-cta-card { margin: 32px auto 12px; padding: 26px 18px; }
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 16px; }
  .form-grid { grid-template-columns: 1fr; }
  .comp-table { font-size: 12px; }
  .comp-table th, .comp-table td { padding: 12px 10px; }
  .policy-wrapper { padding: 22px 18px; border-radius: 14px; }
  .other-addons-header { padding: 18px 16px 14px; }
}

@media (max-width: 520px) {
  .pricing-controls-row {
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }
  .currency-dropdown {
    left: 50%;
    right: auto;
    transform: translateX(-50%);
  }
}

@media (max-width: 480px) {
  .announcement { font-size: 10.5px; padding: 6px 12px; }
  .nav-inner { min-height: 52px; padding: 4px 0; }
  .brand { gap: 6px; }
  .brand-logo-img { height: 32px; max-height: 32px; }
  .brand-mark-crop { width: 42px; height: 42px; flex-basis: 42px; }
  .brand-mark-img { width: 72px; height: 72px; }
  .brand-wordmark { font-size: 26px; letter-spacing: -1.35px; }
  .brand-wordmark-line { padding-bottom: 9px; }
  .brand-domain { font-size: 10px; }
  .brand-tagline, .brand-tagline-highlight { font-size: 9px; letter-spacing: 0; }
  .menu-toggle { font-size: 18px; padding: 6px 10px; }
  .flow-track { grid-template-columns: 1fr; }
  .flow-track-5 { grid-template-columns: 1fr; }
  .section-actions-end { justify-content: stretch; }
  .section-actions-end .btn { flex: 1 1 100%; justify-content: center; }
  .price-card { padding: 22px 18px; }
  .faq-question-btn { padding: 14px 16px; font-size: 14px; }
  .faq-answer-body { padding: 0 16px 16px; }
  .confirmation-dialog { padding: 28px 20px 24px; }
  .wa-chat-canvas { padding: 16px 12px; }
  .wa-msg { max-width: 92%; }
  .footer-grid { grid-template-columns: 1fr; gap: 14px; }
  .footer-bottom { flex-direction: column; align-items: flex-start; gap: 10px; }
}

@media (max-width: 420px) {
  .social-links-grid { grid-template-columns: 1fr; }
}

`;

fs.writeFileSync(path.join(cssDir, 'style.css'), completeCss, 'utf8');
console.log('Saved updated assets/css/style.css');