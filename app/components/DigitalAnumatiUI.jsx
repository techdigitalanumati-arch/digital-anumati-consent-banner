/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import styles from "./digitalAnumati.module.css";

const DEMO_URL = "https://digitalanumati.com/book-a-demo";
const WEBSITE_URL = "https://digitalanumati.com/";
const VIDEO_URL = "https://youtu.be/mVKpKlXS7do";
const PRIVACY_URL = "https://digitalanumati.com/privacy-policy/";
const TERMS_URL = "https://digitalanumati.com/term-of-use";
const SUPPORT_EMAIL = "tech.digitalanumati@gmail.com";

function Icon({ name }) {
  switch (name) {
    case "shield":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1856d6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "check":
      return (
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case "code":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "calendar":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case "gavel":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m14 13-7.5 7.5c-.83.83-2.17.83-3 0a2.12 2.12 0 0 1 0-3L11 10" />
          <path d="m16 16 6-6" />
          <path d="m8 8 6-6" />
          <path d="m9 7 8 8" />
          <path d="m21 11-8-8" />
        </svg>
      );
    case "layout":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </svg>
      );
    case "globe":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case "lock":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case "history":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M12 7v5l4 2" />
        </svg>
      );
    default:
      return null;
  }
}

export function Topbar({ activeTab, hasScript, onTabChange }) {
  return (
    <header className={styles.topbar}>
      <div className={styles.brand}>
        <span className={styles.brandLogo} aria-hidden="true">
          <Icon name="shield" />
        </span>
        <div className={styles.brandText}>
          <span className={styles.brandTitle}>Digital Anumati</span>
          <span className={styles.brandSubtitle}>DPDP Consent Banner for Shopify</span>
        </div>
      </div>

      <div className={styles.topbarRight}>
        <nav className={styles.navTabs} aria-label="Digital Anumati navigation">
          <button
            type="button"
            onClick={() => onTabChange("overview")}
            className={`${styles.navTab} ${activeTab === "overview" ? styles.navTabActive : ""}`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => onTabChange("add-script")}
            className={`${styles.navTab} ${activeTab === "add-script" ? styles.navTabActive : ""}`}
          >
            Add Script
          </button>
        </nav>

        {hasScript ? (
          <span className={`${styles.statusPill} ${styles.statusConnected}`}>
            <span className={styles.statusDot} aria-hidden="true" />
            Banner Script Active
          </span>
        ) : (
          <span className={`${styles.statusPill} ${styles.statusPending}`}>
            <span className={styles.statusDot} aria-hidden="true" />
            Setup Required
          </span>
        )}
      </div>
    </header>
  );
}

const STEPS = [
  {
    num: "1",
    title: "Get Your Digital Anumati Script",
    desc: "Book a demo or sign in to your Digital Anumati account to configure your consent notice and generate your site script.",
  },
  {
    num: "2",
    title: "Paste It on the Add Script Page",
    desc: "Open the Add Script page and paste your full Digital Anumati <script> tag, HTTPS script URL, or Site Key.",
  },
  {
    num: "3",
    title: "Enable App Embed & Go Live",
    desc: "Save your script and toggle Digital Anumati Consent ON in your Shopify Theme Customizer App Embeds.",
  },
];

const FEATURES = [
  {
    icon: "gavel",
    title: "Built for India’s DPDP Act 2023",
    desc: "Designed specifically around DPDP Act 2023 and DPDP Rules 2025 terminology for Data Fiduciaries and Data Principals.",
  },
  {
    icon: "layout",
    title: "Customizable Consent Banners",
    desc: "Deliver clean, responsive consent notices and preference centers tailored to match your Shopify store brand identity.",
  },
  {
    icon: "globe",
    title: "Support for 22+ Indian Languages",
    desc: "Present clear, accessible notices across English, Hindi, and Eighth Schedule regional Indian languages.",
  },
  {
    icon: "lock",
    title: "Real-Time Script & Tracker Blocking",
    desc: "Control non-essential cookies and third-party trackers until visitors grant explicit, purpose-specific consent.",
  },
  {
    icon: "history",
    title: "Tamper-Evident Consent Artefacts",
    desc: "Maintain immutable, timestamped consent logs and support easy consent withdrawal for regulatory audits.",
  },
  {
    icon: "code",
    title: "Lightweight & Safe by Default",
    desc: "Zero store bloat. Validates Digital Anumati HTTPS origins and deploys cleanly via Shopify Theme App Embeds.",
  },
];

const FAQS = [
  {
    q: "What is a DPDP consent banner?",
    a: "A DPDP consent banner is a website notice that informs visitors what personal data is collected and requests clear, specific consent as required under India’s Digital Personal Data Protection Act, 2023 (DPDP Act) and DPDP Rules 2025.",
  },
  {
    q: "Do I need a Digital Anumati script before using this app?",
    a: "Yes. If you already have your Digital Anumati script, go to the Add Script page to paste and activate it. If you do not have a script yet, click Book a Demo to get started with Digital Anumati.",
  },
  {
    q: "Can visitors withdraw consent after accepting the banner?",
    a: "Yes. The DPDP Rules require that withdrawing consent be as easy as giving it. Consent preferences and withdrawals are managed seamlessly through your connected Digital Anumati Consent Manager.",
  },
  {
    q: "Will this app slow down my Shopify store?",
    a: "No. Heavy tasks such as banner delivery, scanning, and consent artefact storage run in the Digital Anumati cloud, keeping your Shopify storefront fast and lightweight.",
  },
  {
    q: "What script formats are accepted on the Add Script page?",
    a: "You can paste your complete Digital Anumati <script>...</script> embed code, an official HTTPS script URL, or your Site Key / Application ID. All formats are validated and injected cleanly into your store’s <head> section.",
  },
];

export function OverviewView({ headScript, shop, themeEditorUrl, onTabChange }) {
  const hasScript = Boolean(headScript && headScript.trim());

  return (
    <div className={styles.wrap}>
      {!hasScript && (
        <div className={`${styles.notice} ${styles.noticeWarning}`}>
          <span>
            Digital Anumati is almost ready. Go to{" "}
            <button
              type="button"
              onClick={() => onTabChange("add-script")}
              className={styles.inlineLinkBtn}
            >
              Add Script
            </button>{" "}
            and paste your header script, then enable the App Embed in your Theme
            Customizer.
          </span>
        </div>
      )}

      <Topbar activeTab="overview" hasScript={hasScript} onTabChange={onTabChange} />

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>DPDP Act 2023 &amp; Rules 2025 Ready</span>
          <h1 className={styles.heroTitle}>
            The Smart DPDP Consent Banner App for Shopify
          </h1>
          <p className={styles.heroSubtitle}>
            Make your Shopify store DPDP-ready without writing code. Connect your
            Digital Anumati Consent Manager to display compliant notices, capture
            verifiable consent artefacts, and honor user withdrawals automatically.
          </p>
          <ul className={styles.heroHighlights}>
            <li>
              <span className={styles.checkIcon} aria-hidden="true">
                <Icon name="check" />
              </span>
              No-code 1-minute setup
            </li>
            <li>
              <span className={styles.checkIcon} aria-hidden="true">
                <Icon name="check" />
              </span>
              22+ Indian languages
            </li>
            <li>
              <span className={styles.checkIcon} aria-hidden="true">
                <Icon name="check" />
              </span>
              Immutable audit ledger
            </li>
            <li>
              <span className={styles.checkIcon} aria-hidden="true">
                <Icon name="check" />
              </span>
              ISO 27001 &amp; VAPT backed
            </li>
          </ul>
        </div>

        <div className={styles.previewShell} aria-label="Consent banner preview">
          <div className={styles.previewBrowserBar}>
            <span className={styles.previewDot} />
            <span className={styles.previewDot} />
            <span className={styles.previewDot} />
            <span className={styles.previewUrl}>{shop || "yourshopifystore.myshopify.com"}</span>
          </div>
          <div className={styles.previewBody}>
            <div className={styles.previewSkeleton} aria-hidden="true">
              <div className={`${styles.skeletonLine} ${styles.skeletonMedium}`} />
              <div className={styles.skeletonLine} />
              <div className={`${styles.skeletonLine} ${styles.skeletonShort}`} />
            </div>
            <div className={styles.bannerMockup}>
              <div className={styles.bannerMockupHead}>
                <strong>We Value Your Privacy (DPDP Notice)</strong>
                <span className={styles.bannerLang}>EN / हिन्दी</span>
              </div>
              <p>
                We process personal data to enhance your browsing experience,
                measure analytics, and deliver relevant content. Manage your
                purpose-based consent below.
              </p>
              <div className={styles.bannerMockupActions}>
                <span className={styles.mockBtn}>Manage Preferences</span>
                <span className={styles.mockBtn}>Reject All</span>
                <span className={`${styles.mockBtn} ${styles.mockBtnPrimary}`}>
                  Accept All
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Choose How to Get Started</h2>
          <p>
            Select an option below depending on whether you already have your
            Digital Anumati consent script.
          </p>
        </div>

        <div className={styles.choiceGrid}>
          <div className={`${styles.choiceCard} ${styles.choiceCardPrimary}`}>
            <div>
              <div className={styles.choiceTop}>
                <span className={`${styles.choiceIcon} ${styles.iconBlue}`} aria-hidden="true">
                  <Icon name="code" />
                </span>
                <span
                  className={`${styles.choiceTag} ${
                    hasScript ? styles.tagReady : styles.tagExisting
                  }`}
                >
                  {hasScript ? "Script Already Configured" : "Have a Script?"}
                </span>
              </div>
              <h3>
                {hasScript
                  ? "Manage Your Digital Anumati Script"
                  : "I Already Have a Digital Anumati Script"}
              </h3>
              <p>
                {hasScript
                  ? "Your header script is already saved. Open the Add Script page to view, update, or replace your Digital Anumati consent snippet."
                  : "Already registered with Digital Anumati and have your script ready? Go straight to the Add Script page to paste and activate your consent banner."}
              </p>
              <ul className={styles.choiceList}>
                <li>Paste your full &lt;script&gt; tag, HTTPS script URL, or Site Key</li>
                <li>Automatically injects the script into your Shopify store &lt;head&gt;</li>
              </ul>
            </div>
            <div className={styles.choiceFooter}>
              <button
                type="button"
                onClick={() => onTabChange("add-script")}
                className={`${styles.btn} ${styles.btnPrimary}`}
              >
                {hasScript ? "Open Add Script Page →" : "Go to Add Script Page →"}
              </button>
              <a
                href={themeEditorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btn} ${styles.btnSecondary}`}
              >
                Open Theme Customizer (App Embeds) ↗
              </a>
            </div>
          </div>

          <div className={styles.choiceCard}>
            <div>
              <div className={styles.choiceTop}>
                <span className={`${styles.choiceIcon} ${styles.iconIndigo}`} aria-hidden="true">
                  <Icon name="calendar" />
                </span>
                <span className={`${styles.choiceTag} ${styles.tagNew}`}>
                  New to Digital Anumati?
                </span>
              </div>
              <h3>I Don’t Have a Script Yet</h3>
              <p>
                Don’t have a Digital Anumati account or script? Book a live demo with
                our compliance team to set up your DPDP Consent Manager and get your
                script.
              </p>
              <ul className={styles.choiceList}>
                <li>Guided DPDP Act 2023 &amp; DPDP Rules 2025 onboarding</li>
                <li>Receive your custom website consent banner script</li>
              </ul>
            </div>
            <div className={styles.choiceFooter}>
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btn} ${styles.btnSecondary}`}
              >
                Book a Demo on Digital Anumati ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.panel}`}>
        <div className={styles.sectionHeader}>
          <h2>Set Up in 3 Simple Steps</h2>
          <p>
            Install the app, connect your script, and automate DPDP consent
            collection across your Shopify store.
          </p>
        </div>
        <div className={styles.stepsGrid}>
          {STEPS.map((step) => (
            <div key={step.num} className={styles.stepCard}>
              <span className={styles.stepNum}>{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Everything You Need for DPDP Consent Compliance</h2>
          <p>
            Built for startups, growing Shopify brands, and Significant Data
            Fiduciaries across India.
          </p>
        </div>
        <div className={styles.featuresGrid}>
          {FEATURES.map((feature) => (
            <article key={feature.title} className={styles.featureCard}>
              <span className={styles.featureIcon} aria-hidden="true">
                <Icon name={feature.icon} />
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.trustBanner}`}>
        <div className={styles.trustCopy}>
          <h2>Enterprise-Grade Security &amp; DPDP Readiness</h2>
          <p>
            Powered by AbyM Technology — helping organizations comply with India’s
            DPDP Act through verifiable consent lifecycles and Data Principal rights
            management.
          </p>
          <div className={styles.trustBadges}>
            <span className={styles.trustBadge}>ISO 27001 Certified</span>
            <span className={styles.trustBadge}>ISO 9001 Certified</span>
            <span className={styles.trustBadge}>VAPT Tested</span>
            <span className={styles.trustBadge}>No-Code Integration</span>
          </div>
        </div>
        <div className={styles.trustActions}>
          <button
            type="button"
            onClick={() => onTabChange("add-script")}
            className={`${styles.btn} ${styles.btnWhite}`}
          >
            Add Script
          </button>
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btn} ${styles.btnOutlineLight}`}
          >
            Book a Demo ↗
          </a>
        </div>
      </section>

      <section className={`${styles.section} ${styles.twoColGrid}`}>
        <div className={styles.resourceCard}>
          <h3>Watch the Setup Walkthrough</h3>
          <p>
            Follow our step-by-step video tutorial covering activation, pasting your
            header script, and verifying the banner on your live storefront.
          </p>
          <a
            href={VIDEO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btn} ${styles.btnDark}`}
          >
            Watch Video Tutorial ↗
          </a>
        </div>

        <div className={styles.resourceCard}>
          <h3>Helpful Links &amp; Support</h3>
          <p>
            Need help configuring your DPDP consent banner or onboarding your
            organization?
          </p>
          <ul className={styles.resourceLinks}>
            <li>
              <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer">
                Visit Digital Anumati Website ↗
              </a>
            </li>
            <li>
              <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                Book a Demo / Request Onboarding ↗
              </a>
            </li>
            <li>
              <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">
                Digital Anumati Privacy Policy ↗
              </a>
            </li>
            <li>
              <a href={TERMS_URL} target="_blank" rel="noopener noreferrer">
                Digital Anumati Terms of Service ↗
              </a>
            </li>
            <li>
              <a href={`mailto:${SUPPORT_EMAIL}`}>Support: {SUPPORT_EMAIL}</a>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers about setting up Digital Anumati on Shopify.</p>
        </div>
        <div className={styles.faqList}>
          {FAQS.map((faq, idx) => (
            <details key={faq.q} className={styles.faqItem} open={idx === 0}>
              <summary>{faq.q}</summary>
              <div className={styles.faqAnswer}>{faq.a}</div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

export function AddScriptView({
  headScript,
  themeEditorUrl,
  liveStoreUrl,
  onTabChange,
  onSavedScript,
}) {
  const [scriptValue, setScriptValue] = useState(headScript || "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    setScriptValue(headScript || "");
  }, [headScript]);

  const hasSavedScript = Boolean(headScript && headScript.trim());

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const formData = new FormData();
      formData.append("head_script", scriptValue);

      let token = "";
      if (typeof window !== "undefined" && window.shopify?.idToken) {
        token = await window.shopify.idToken();
      }

      const targetUrl =
        typeof window !== "undefined"
          ? `${window.location.pathname}${window.location.search}`
          : "/app";

      const response = await window.fetch(targetUrl, {
        method: "POST",
        headers: {
          Accept: "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        const nextValue = result.headScript ?? "";
        setScriptValue(nextValue);
        onSavedScript(nextValue);
        const msg = result.cleared
          ? "Header script removed."
          : "Settings saved. Make sure the Digital Anumati Consent App Embed is toggled ON in your Theme Customizer.";
        setStatusMessage({ type: "success", text: msg });
        window.shopify?.toast?.show(
          result.cleared ? "Header script cleared." : "Header script saved successfully!"
        );
      } else {
        const errMsg = result.error || "Failed to save script";
        setStatusMessage({ type: "error", text: errMsg });
        window.shopify?.toast?.show(errMsg, { isError: true });
      }
    } catch (error) {
      const errMsg = error?.message || "Failed to save script";
      setStatusMessage({ type: "error", text: errMsg });
      window.shopify?.toast?.show(errMsg, { isError: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.wrap}>
      {statusMessage?.type === "success" && (
        <div className={`${styles.notice} ${styles.noticeSuccess}`}>
          <span>{statusMessage.text}</span>
        </div>
      )}

      {statusMessage?.type === "error" && (
        <div className={`${styles.notice} ${styles.noticeError}`}>
          <span>{statusMessage.text}</span>
        </div>
      )}

      <Topbar
        activeTab="add-script"
        hasScript={hasSavedScript}
        onTabChange={onTabChange}
      />

      <div className={styles.addScriptGrid}>
        <div className={styles.scriptCard}>
          <div className={styles.scriptCardHead}>
            <div>
              <h2>Add Digital Anumati Header Script</h2>
              <p>
                Paste your Digital Anumati script tag, HTTPS script URL, or Site
                Key below to activate the DPDP consent banner on your storefront.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onTabChange("overview")}
              className={`${styles.btn} ${styles.btnSecondary}`}
            >
              ← Back to Overview
            </button>
          </div>

          <form method="post" onSubmit={handleSubmit}>
            <label htmlFor="abymdac_head_script" className={styles.fieldLabel}>
              Header Script
            </label>

            <textarea
              id="abymdac_head_script"
              name="head_script"
              rows={9}
              value={scriptValue}
              onChange={(e) => setScriptValue(e.target.value)}
              placeholder='<script async src="https://cdn.digitalanumati.com/..." data-site-key="..." application-id="..."></script>'
              className={styles.scriptTextarea}
            />

            <p className={styles.fieldHelp}>
              Paste your full Digital Anumati <code>&lt;script&gt;...&lt;/script&gt;</code>{" "}
              tag, an official HTTPS script URL, or your Site Key. It will be safely
              injected into your store&apos;s <code>&lt;head&gt;</code> section via
              the App Embed block.
            </p>

            <div className={styles.formActions}>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`${styles.btn} ${styles.btnPrimary}`}
              >
                {isSubmitting ? "Saving..." : "Save Header Script"}
              </button>

              <a
                href={themeEditorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btn} ${styles.btnSecondary}`}
              >
                Enable App Embed in Theme ↗
              </a>

              {hasSavedScript && (
                <a
                  href={liveStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.btn} ${styles.btnSecondary}`}
                >
                  Verify on Live Store ↗
                </a>
              )}
            </div>
          </form>
        </div>

        <aside className={styles.sidebarStack}>
          <div className={styles.sidebarCard}>
            <h3>Quick Checklist</h3>
            <ol className={styles.sidebarSteps}>
              <li>Copy your script snippet from your Digital Anumati dashboard.</li>
              <li>
                Paste the full <code>&lt;script&gt;</code> tag, HTTPS URL, or Site
                Key into the Header Script field.
              </li>
              <li>
                Click <strong>Save Header Script</strong>, toggle{" "}
                <strong>Digital Anumati Consent</strong> ON in Theme Customizer,
                and open your storefront to verify the banner.
              </li>
            </ol>
          </div>

          <div className={`${styles.sidebarCard} ${styles.sidebarCardHighlight}`}>
            <h3>Don’t Have a Script Yet?</h3>
            <p>
              Book a demo with the Digital Anumati team to create your account and
              receive your DPDP consent banner script.
            </p>
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btn} ${styles.btnSecondary} ${styles.btnBlock}`}
            >
              Book a Demo ↗
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function DigitalAnumatiDashboard({
  activeTab,
  onTabChange,
  initialHeadScript,
  shop,
  themeEditorUrl,
  liveStoreUrl,
}) {
  const [savedHeadScript, setSavedHeadScript] = useState(initialHeadScript || "");

  useEffect(() => {
    setSavedHeadScript(initialHeadScript || "");
  }, [initialHeadScript]);

  if (activeTab === "add-script") {
    return (
      <AddScriptView
        headScript={savedHeadScript}
        themeEditorUrl={themeEditorUrl}
        liveStoreUrl={liveStoreUrl}
        onTabChange={onTabChange}
        onSavedScript={setSavedHeadScript}
      />
    );
  }

  return (
    <OverviewView
      headScript={savedHeadScript}
      shop={shop}
      themeEditorUrl={themeEditorUrl}
      onTabChange={onTabChange}
    />
  );
}
