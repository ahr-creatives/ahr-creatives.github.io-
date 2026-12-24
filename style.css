:root {
  --bg: #ffffff;
  --bg-soft: #f4f9f8;
  --card: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --border: #e2e8f0;
  --accent: #0f766e;
  --accent-light: #14b8a6;
  --accent-soft: #e6f7f5;
  --shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
  --shadow-hover: 0 18px 40px rgba(15, 118, 110, 0.12);
  --radius: 18px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, .stat-num, .brand strong {
  font-family: "Plus Jakarta Sans", "DM Sans", sans-serif;
  letter-spacing: -0.025em;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  max-width: 100%;
  display: block;
}

.container {
  width: min(1140px, 92%);
  margin: 0 auto;
}

/* Navbar */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 76px;
  gap: 20px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--accent), var(--accent-light));
  color: #fff;
  font-weight: 800;
  font-size: 1.15rem;
  display: grid;
  place-items: center;
  box-shadow: 0 6px 18px rgba(15, 118, 110, 0.28);
}

.brand-text strong {
  display: block;
  font-size: 1rem;
  line-height: 1.15;
}

.brand-text small {
  display: block;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--muted);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
  font-size: 0.94rem;
  font-weight: 600;
}

.nav-links a:not(.nav-cta) {
  color: #334155;
  transition: color 0.2s ease;
}

.nav-links a:not(.nav-cta):hover {
  color: var(--accent);
}

.nav-cta {
  background: var(--accent);
  color: #fff;
  padding: 10px 18px;
  border-radius: 999px;
  font-weight: 700;
  transition: transform 0.2s ease, background 0.2s ease;
}

.nav-cta:hover {
  background: #0d5f59;
  transform: translateY(-1px);
}

.menu-btn {
  display: none;
  background: none;
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 6px 12px;
  font-size: 1.25rem;
  cursor: pointer;
}

/* Hero */
.hero {
  position: relative;
  overflow: hidden;
  padding: 70px 0 82px;
  background: linear-gradient(180deg, #ffffff 0%, #f5fbfa 100%);
}

.hero-bg-shape {
  position: absolute;
  top: -120px;
  right: -120px;
  width: 560px;
  height: 560px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(20, 184, 166, 0.16) 0%, rgba(20, 184, 166, 0) 68%);
  pointer-events: none;
}

.hero-grid {
  position: relative;
  z-index: 1;
}

.avatar-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 28px;
}

.avatar-ring {
  width: 112px;
  height: 112px;
  border-radius: 50%;
  padding: 4px;
  background: linear-gradient(135deg, var(--accent), var(--accent-light));
  box-shadow: 0 12px 30px rgba(15, 118, 110, 0.22);
}

.avatar-ring img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  object-position: center top;
  background: #e2e8f0;
  border: 3px solid #fff;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 999px;
  background: #fff;
  border: 1px solid #ccebe6;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--accent);
  box-shadow: 0 4px 14px rgba(15, 118, 110, 0.08);
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--accent-light);
  box-shadow: 0 0 0 4px rgba(20, 184, 166, 0.22);
}

.hero-title {
  font-size: clamp(2.8rem, 6.2vw, 4.9rem);
  font-weight: 800;
  line-height: 0.96;
  color: #0b1120;
  position: relative;
  display: inline-block;
}

.title-underline {
  display: block;
  width: 120px;
  height: 6px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--accent), var(--accent-light));
  margin: 14px 0 12px;
}

.hero-role {
  font-size: clamp(1rem, 2vw, 1.35rem);
  font-weight: 800;
  letter-spacing: 0.26em;
  color: var(--accent);
  margin-bottom: 18px;
}

.hero-bio {
  max-width: 650px;
  font-size: 1.08rem;
  color: var(--muted);
  margin-bottom: 30px;
}

.cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 34px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 24px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.95rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn-primary {
  background: var(--accent);
  color: #fff;
  box-shadow: 0 8px 22px rgba(15, 118, 110, 0.25);
}

.btn-primary:hover {
  background: #0d5f59;
}

.btn-outline {
  background: #fff;
  color: var(--accent);
  border: 2px solid var(--accent);
}

.btn-ghost {
  background: #f1f5f9;
  color: var(--text);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 190px));
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  background: #fff;
  border: 1px solid var(--border);
  border-top: 4px solid var(--accent);
  border-radius: 16px;
  padding: 18px 20px;
  box-shadow: var(--shadow);
}

.stat-num {
  font-size: 2rem;
  font-weight: 800;
  color: #0b1120;
  line-height: 1.1;
}

.stat-label {
  font-size: 0.85rem;
  color: var(--muted);
  margin-top: 4px;
}

.pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.pill-row span {
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: #fff;
  font-size: 0.84rem;
  font-weight: 600;
  color: #334155;
}

/* Sections */
.section {
  padding: 80px 0;
}

.section-alt {
  background: var(--bg-soft);
}

.kicker {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  color: var(--accent);
  margin-bottom: 10px;
}

.section h2 {
  font-size: clamp(1.9rem, 3.6vw, 2.7rem);
  font-weight: 800;
  color: #0b1120;
  line-height: 1.15;
}

.section-sub {
  color: var(--muted);
  margin-top: 8px;
  margin-bottom: 34px;
  max-width: 620px;
}

.mb-lg {
  margin-bottom: 30px;
}

/* Featured Work */
.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 32px;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-btn {
  border: 1px solid var(--border);
  background: #fff;
  color: #334155;
  padding: 8px 16px;
  border-radius: 999px;
  font-family: inherit;
  font-weight: 600;
  font-size: 0.86rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-btn.active,
.filter-btn:hover {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}

.work-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.project-card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
}

.project-card.hide {
  display: none;
}

.thumb {
  position: relative;
  aspect-ratio: 16 / 10;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  color: #fff;
}

.thumb-teal { background: linear-gradient(135deg, #0b3b38, #0f766e); }
.thumb-slate { background: linear-gradient(135deg, #0f172a, #334155); }
.thumb-amber { background: linear-gradient(135deg, #7c2d12, #d97706); }
.thumb-indigo { background: linear-gradient(135deg, #1e1b4b, #4338ca); }

.play-circle {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #fff;
  color: var(--accent);
  display: grid;
  place-items: center;
  font-size: 0.9rem;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.22);
}

.cat-badge {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  opacity: 0.88;
  margin-bottom: 4px;
}

.thumb-text {
  font-size: 1.05rem;
  font-weight: 800;
}

.project-meta {
  padding: 16px;
}

.project-meta h3 {
  font-size: 1rem;
  margin-bottom: 4px;
}

.project-meta p {
  font-size: 0.82rem;
  color: var(--muted);
}

.swap-note {
  margin-top: 18px;
  font-size: 0.84rem;
  color: var(--muted);
}

/* About */
.about-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 24px;
}

.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 32px;
  box-shadow: var(--shadow);
}

.about-head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
}

.about-avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center top;
  border: 3px solid var(--accent-soft);
}

.about-card p {
  color: var(--muted);
  margin-bottom: 14px;
}

.muted {
  color: var(--muted);
  font-size: 0.88rem;
}

.text-cta {
  display: inline-block;
  margin-top: 6px;
  font-weight: 700;
  color: var(--accent);
}

.checklist-card h3 {
  margin-bottom: 18px;
}

.check-list {
  list-style: none;
  display: grid;
  gap: 12px;
}

.check-list li {
  position: relative;
  padding-left: 32px;
  color: #334155;
  font-weight: 500;
}

.check-list li::before {
  content: "✓";
  position: absolute;
  left: 0;
  top: 2px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--accent);
  color: #fff;
  font-size: 0.78rem;
  font-weight: 800;
  display: grid;
  place-items: center;
}

/* Services */
.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.service-card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 28px;
  box-shadow: var(--shadow);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--accent);
  display: grid;
  place-items: center;
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.service-card h3 {
  font-size: 1.12rem;
  margin-bottom: 8px;
}

.service-card p {
  font-size: 0.92rem;
  color: var(--muted);
}

/* Tools & Skills */
.tools-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.tool-card {
  background: #fff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 26px;
  box-shadow: var(--shadow);
}

.tool-badge {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-weight: 800;
  color: #fff;
  margin-bottom: 14px;
  font-size: 1.1rem;
}

.tool-badge.pr { background: #312e81; }
.tool-badge.ae { background: #1e1b4b; }
.tool-badge.cc { background: #0f172a; }

.tool-card h3 {
  font-size: 1.08rem;
  margin-bottom: 6px;
}

.tool-card p {
  font-size: 0.9rem;
  color: var(--muted);
}

.skills-card h3 {
  margin-bottom: 16px;
}

.skill-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skill-pills span {
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid #ccebe6;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.88rem;
  font-weight: 700;
}

/* Contact */
.contact-section {
  padding-top: 40px;
  padding-bottom: 80px;
}

.contact-box {
  background: linear-gradient(135deg, #0b1120 0%, #0f766e 100%);
  color: #fff;
  border-radius: 26px;
  padding: 60px 36px;
  text-align: center;
  box-shadow: 0 24px 60px rgba(15, 118, 110, 0.25);
}

.kicker-light {
  color: #99f6e4;
}

.contact-box h2 {
  color: #fff;
  margin-bottom: 12px;
}

.contact-box p {
  max-width: 560px;
  margin: 0 auto 28px;
  color: rgba(255, 255, 255, 0.86);
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.btn-light {
  background: #fff;
  color: #0b1120;
}

.btn-light-outline {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.35);
}

/* Footer */
.footer {
  border-top: 1px solid var(--border);
  padding: 26px 0;
  font-size: 0.88rem;
  color: var(--muted);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.back-top {
  font-weight: 700;
  color: var(--accent);
}

/* Modal */
.modal {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal.open {
  display: flex;
}

.modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(4px);
}

.modal-dialog {
  position: relative;
  z-index: 1;
  width: min(760px, 100%);
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.35);
}

.modal-x {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(15, 23, 42, 0.8);
  color: #fff;
  cursor: pointer;
  font-size: 1rem;
}

.modal-frame {
  aspect-ratio: 16 / 9;
  background: #0b1120;
  display: grid;
  place-items: center;
  color: #fff;
}

.modal-frame iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

.modal-empty {
  text-align: center;
  padding: 24px;
  max-width: 440px;
}

.modal-empty p {
  font-size: 0.9rem;
  color: #cbd5e1;
  margin-top: 8px;
}

.modal-empty code {
  background: rgba(255, 255, 255, 0.14);
  padding: 2px 6px;
  border-radius: 6px;
}

.modal-info {
  padding: 20px 24px;
}

.modal-info p {
  color: var(--muted);
  margin-top: 4px;
  font-size: 0.94rem;
}

/* Scroll Reveal */
.reveal {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Responsive */
@media (max-width: 960px) {
  .work-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .services-grid,
  .tools-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .about-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .menu-btn {
    display: block;
  }
  .nav-links {
    position: absolute;
    top: 76px;
    left: 0;
    right: 0;
    background: #fff;
    border-bottom: 1px solid var(--border);
    flex-direction: column;
    padding: 20px;
    display: none;
  }
  .nav-links.open {
    display: flex;
  }
  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  .stat-card {
    padding: 14px 12px;
  }
  .stat-num {
    font-size: 1.5rem;
  }
  .work-grid,
  .services-grid,
  .tools-grid {
    grid-template-columns: 1fr;
  }
}
