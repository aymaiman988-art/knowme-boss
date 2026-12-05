/*!
 * KNOWME BOSS - Complete Pro Edition for Squarespace 7.1 (v11)
 * v11 NEW: (1) Floating Pill header ka mobile fix - chhoti screen par pill
 * ki jagah/golai durust, logo-title katega nahi, aur sab se bari khami:
 * mobile menu khulne par pill ka blur (backdrop-filter) menu ko band kar
 * deta tha, ab menu khulte hi blur band ho jata hai aur menu poori screen
 * par sahi khulta hai. (2) Plugin button/panel par naam ab ORYNE dikhega.
 * v10 NEW: (1) Launcher ab SIRF asal Squarespace Editor ke andar dikhega -
 * aam visitor ko, aur login hue client ko bhi, kabhi nazar nahi ayega.
 * (2) Client Delivery Mode: customization mukammal hone par Panel > Header
 * tab se Delivery CSS + Settings Backup copy karein, phir plugin/loader
 * Footer se hata dein - design site par waisa hi rahega, lekin client ke
 * paas plugin nahi hoga, changes ke liye use aap ke paas ana padega.
 * v9 NEW: SAB SE ASAN TAREEQA - Panel ke neeche 'Final Code Copy Karo'
 * button dabane se aap ki settings is code ke ANDAR shamil ho jati hain.
 * Woh code Footer mein ek dafa paste karein, visitors ko foran naya design
 * milega. Na GitHub, na token, na Custom CSS, na CDN ka intezar.
 * v8 NEW: Direct Publish (bina copy-paste) - Panel se ek click par settings
 * GitHub par publish hoti hain, aur visitors ki site CDN se khud updated
 * settings load karke styling apply kar deti hai. Squarespace ke Custom CSS
 * mein kuch paste nahi karna padta. Setup sirf EK dafa (loader + CDN link).
 * v7 NEW: Simple Gradient ka full Angle Select (0-360 slider + number + presets),
 * Buttons mein Glow Effect (marzi ka color, phelao/blur, spread, opacity),
 * aur 12 mukhtalif Button Hover Effects (har ek ke apne color options ke sath).
 * Works in Squarespace Editor & Admin Preview; hidden from public visitors.
 */
(function (window, document) {
  "use strict";

  if (window.__SPARK_SQSP_LOADED__) return;
  window.__SPARK_SQSP_LOADED__ = true;

  var STORAGE_KEY = "spark_tailored_draft_v6";
  var SESSION_KEY = "spark_tailored_open_v1";

  /* ---- v8 DIRECT PUBLISH ----
     EK DAFA: neeche apni published settings.json ka CDN link dalein
     (Panel > Header tab > Direct Publish mein Publish karne par link milta hai).
     Is ke baad Squarespace mein kabhi styling copy-paste nahi karni padegi:
     Panel mein design badlein, Publish dabayein, visitors ko khud mil jayega. */
  var PUBLISHED_SETTINGS_URL = "";
  var PUBLISH_STORE_KEY = "knowmeboss_publish_v1";

  var UI_CSS = [
    ".spk-launcher{position:fixed;left:18px;bottom:18px;z-index:2147483600;display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;border:1px solid rgba(255,255,255,0.18);background:#0f172a;color:#fff;font:600 13px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,0.28);cursor:pointer;transition:transform .16s ease,background .16s ease}",
    ".spk-launcher:hover{transform:translateY(-2px);background:#1e293b}",
    ".spk-bolt{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#ec4899);font-size:12px;color:#fff}",
    ".spk-hover{position:fixed;pointer-events:none;z-index:2147483590;border:2px solid #6366f1;background:rgba(99,102,241,0.08);border-radius:6px;display:none;will-change:transform,width,height}",
    ".spk-hover-tag{position:absolute;top:-22px;left:-2px;padding:3px 8px;border-radius:4px 4px 0 0;background:#6366f1;color:#fff;font:600 11px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;white-space:nowrap}",
    ".spk-sel{position:fixed;pointer-events:none;z-index:2147483589;border:2px dashed #ec4899;border-radius:6px;display:none;will-change:transform,width,height}",
    ".spk-panel{position:fixed;top:14px;right:14px;bottom:14px;width:376px;max-width:calc(100vw - 28px);z-index:2147483640;display:none;flex-direction:column;background:#ffffff;color:#0f172a;border-radius:16px;border:1px solid rgba(15,23,42,0.14);box-shadow:0 24px 60px rgba(0,0,0,0.28);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;overflow:hidden}",
    ".spk-panel *{box-sizing:border-box}",
    ".spk-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:#0f172a;color:#fff}",
    ".spk-brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px}",
    ".spk-head-btns{display:flex;gap:6px}",
    ".spk-sm{border:none;border-radius:8px;padding:6px 10px;background:rgba(255,255,255,0.14);color:#fff;font:600 11px/1.2 inherit;cursor:pointer}",
    ".spk-sm:hover{background:rgba(255,255,255,0.24)}",
    ".spk-sm.is-on{background:#6366f1}",
    ".spk-target-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:#f8fafc;border-bottom:1px solid #e2e8f0;font-size:11px;color:#475569}",
    ".spk-target-bar strong{color:#0f172a}",
    ".spk-tabs{display:grid;grid-template-columns:repeat(6,1fr);gap:3px;padding:10px 8px 0;background:#fff}",
    ".spk-tab{border:1px solid #e2e8f0;background:#f8fafc;color:#475569;border-radius:8px;padding:7px 2px;font:600 10.5px/1.1 inherit;cursor:pointer;text-align:center}",
    ".spk-tab.is-active{background:#0f172a;border-color:#0f172a;color:#fff}",
    ".spk-body{flex:1;overflow-y:auto;padding:13px}",
    ".spk-sec{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#64748b;margin:14px 0 8px}",
    ".spk-sec:first-child{margin-top:0}",
    ".spk-box{padding:11px;border:1px solid #e2e8f0;border-radius:12px;background:#f8fafc;margin-bottom:10px}",
    ".spk-toggle{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;border:1px solid #e2e8f0;background:#fff;margin-bottom:8px;font-size:12px;font-weight:600;color:#0f172a;cursor:pointer}",
    ".spk-toggle input{width:16px;height:16px;accent-color:#6366f1;cursor:pointer}",
    ".spk-field{margin-bottom:9px}",
    ".spk-field:last-child{margin-bottom:0}",
    ".spk-field label{display:flex;justify-content:space-between;font-size:11.5px;font-weight:600;color:#334155;margin-bottom:4px}",
    ".spk-field input[type=range]{width:100%;accent-color:#6366f1}",
    ".spk-field input[type=color]{width:100%;height:30px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;padding:2px;cursor:pointer}",
    ".spk-field select,.spk-field input[type=text],.spk-field input[type=number],.spk-field textarea.spk-inp{width:100%;padding:7px 9px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;color:#0f172a;font:12px inherit}",
    ".spk-colors-3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}",
    ".spk-colors-2{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}",
    ".spk-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:7px}",
    ".spk-preset{padding:9px;border-radius:10px;border:1px solid #e2e8f0;background:#fff;color:#0f172a;font:600 11.5px/1.2 inherit;text-align:left;cursor:pointer;display:flex;align-items:center;gap:8px}",
    ".spk-preset:hover{border-color:#6366f1;background:#eef2ff}",
    ".spk-preset.is-on{border-color:#ec4899;background:#fdf2f8;box-shadow:inset 0 0 0 1px #ec4899}",
    ".spk-swatch{width:24px;height:24px;border-radius:6px;flex-shrink:0;border:1px solid rgba(15,23,42,0.12);background-size:cover;background-position:center}",
    ".spk-dir-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-bottom:8px}",
    ".spk-dir-btn{padding:6px 2px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;font:600 10.5px inherit;cursor:pointer;color:#334155}",
    ".spk-dir-btn:hover{border-color:#6366f1;color:#6366f1}",
    ".spk-foot{padding:11px 13px;background:#f8fafc;border-top:1px solid #e2e8f0;display:flex;flex-direction:column;gap:6px}",
    ".spk-primary{width:100%;padding:10px 14px;border:none;border-radius:10px;background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff;font:700 12.5px/1 inherit;cursor:pointer}",
    ".spk-primary:hover{filter:brightness(1.06)}",
    ".spk-note{font-size:10.5px;color:#64748b;text-align:center;margin:0}",
    ".spk-clear{width:100%;padding:7px;border-radius:8px;border:1px solid #fecdd3;background:#fff1f2;color:#be123c;font:600 11.5px inherit;cursor:pointer;margin-top:6px}",
    ".spk-add-btn{width:100%;padding:8px;border-radius:8px;border:1px solid #6366f1;background:#eef2ff;color:#4f46e5;font:700 11.5px inherit;cursor:pointer}",
    ".spk-add-btn:hover{background:#e0e7ff}",
    ".spk-item-list{display:flex;flex-direction:column;gap:6px;margin:8px 0;max-height:190px;overflow-y:auto}",
    ".spk-item-row{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;border-radius:8px;border:1px solid #e2e8f0;background:#fff;font-size:11.5px}",
    ".spk-item-info{display:flex;align-items:center;gap:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}",
    ".spk-item-thumb{width:22px;height:22px;object-fit:contain;border-radius:4px;background:#f1f5f9;flex-shrink:0}",
    ".spk-del-btn{border:none;background:#fee2e2;color:#dc2626;border-radius:6px;padding:3px 7px;font:700 11px inherit;cursor:pointer;flex-shrink:0}",
    ".spk-textarea{width:100%;height:110px;padding:8px;border-radius:8px;border:1px solid #cbd5e1;background:#0f172a;color:#e2e8f0;font:11px/1.4 ui-monospace,Menlo,Consolas,monospace;resize:vertical}",
    ".spk-modal-backdrop{position:fixed;inset:0;z-index:2147483645;background:rgba(15,23,42,0.62);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}",
    ".spk-modal{width:960px;max-width:100%;height:86vh;max-height:760px;background:#fff;border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,0.38);display:flex;flex-direction:column;overflow:hidden;border:1px solid rgba(15,23,42,0.15)}",
    ".spk-modal-head{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;background:#0f172a;color:#fff}",
    ".spk-modal-body{flex:1;display:grid;grid-template-columns:360px 1fr;overflow:hidden}",
    ".spk-modal-left{overflow-y:auto;padding:14px;border-right:1px solid #e2e8f0;background:#f8fafc}",
    ".spk-modal-right{overflow-y:auto;padding:20px;background:#f1f5f9;display:flex;flex-direction:column;gap:14px}",
    ".spk-preview-card{background:#fff;border-radius:14px;padding:18px;border:1px solid #e2e8f0;box-shadow:0 6px 24px rgba(15,23,42,0.06)}",
    ".spk-modal-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 18px;background:#fff;border-top:1px solid #e2e8f0}",
    ".spk-widget-edit-pill{position:absolute;top:10px;right:10px;z-index:50;padding:6px 12px;border-radius:999px;background:#0f172a;color:#fff;font:700 11px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;border:1px solid rgba(255,255,255,0.25);cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,0.24)}",
    "@media(max-width:780px){.spk-modal-body{grid-template-columns:1fr;grid-template-rows:1fr 1fr}}",
    "@media(max-width:480px){.spk-panel{top:auto;left:8px;right:8px;bottom:8px;width:auto;max-width:none;height:68vh}}"
  ].join("\n");

  var PRIMARY_BTN_SEL = ".sqs-button-element--primary, .sqs-block-button-element:not(.sqs-button-element--secondary):not(.sqs-button-element--tertiary), .header-actions .btn, .sqsp-primary-btn";

  var SECTION_PRESETS = {
    sunset: { name: "Sunset Glow", swatch: "linear-gradient(135deg,#f97316,#ec4899,#8b5cf6)", bg: "linear-gradient(135deg, #f97316, #ec4899, #8b5cf6)", animatable: true },
    aurora: { name: "Aurora Mint", swatch: "linear-gradient(135deg,#0ea5e9,#10b981,#6366f1)", bg: "linear-gradient(135deg, #0ea5e9, #10b981, #6366f1)", animatable: true },
    ocean: { name: "Ocean Silk", swatch: "linear-gradient(135deg,#0284c7,#2563eb,#1e1b4b)", bg: "linear-gradient(135deg, #0284c7, #2563eb, #1e1b4b)", animatable: true },
    midnight: { name: "Midnight Neon", swatch: "linear-gradient(135deg,#0f172a,#312e81,#701a75)", bg: "linear-gradient(135deg, #0f172a, #312e81, #701a75)", animatable: true },
    peach: { name: "Warm Peach", swatch: "linear-gradient(135deg,#fff1f2,#ffe4e6,#fef3c7)", bg: "linear-gradient(135deg, #fff1f2, #ffe4e6, #fef3c7)", animatable: true },
    mesh: { name: "Soft Mesh Glow", swatch: "radial-gradient(circle at 20% 20%,#c7d2fe,#fbcfe8,#f8fafc)", bg: "radial-gradient(at 15% 20%, rgba(99,102,241,0.28) 0px, transparent 55%), radial-gradient(at 85% 25%, rgba(236,72,153,0.24) 0px, transparent 55%), radial-gradient(at 50% 85%, rgba(14,165,233,0.22) 0px, transparent 55%), #f8fafc", animatable: false },
    dots: { name: "Dots Pattern", swatch: "radial-gradient(#64748b 1.2px,#f8fafc 1.2px)", bg: "radial-gradient(rgba(15,23,42,0.16) 1.3px, transparent 1.3px) 0 0 / 20px 20px, #f8fafc", animatable: false },
    grid: { name: "Grid Pattern", swatch: "linear-gradient(90deg,rgba(15,23,42,0.12) 1px,transparent 1px),linear-gradient(rgba(15,23,42,0.12) 1px,transparent 1px)", bg: "linear-gradient(to right, rgba(15,23,42,0.07) 1px, transparent 1px) 0 0 / 28px 28px, linear-gradient(to bottom, rgba(15,23,42,0.07) 1px, transparent 1px) 0 0 / 28px 28px, #ffffff", animatable: false },
    stripes: { name: "Diagonal Stripes", swatch: "repeating-linear-gradient(45deg,#f1f5f9,#f1f5f9 6px,#e2e8f0 6px,#e2e8f0 12px)", bg: "repeating-linear-gradient(45deg, rgba(99,102,241,0.06), rgba(99,102,241,0.06) 12px, transparent 12px, transparent 24px), #ffffff", animatable: false },
    zigzag: { name: "Soft Waves", swatch: "radial-gradient(circle at 0 50%,#e0e7ff 20%,transparent 21%),radial-gradient(circle at 100% 50%,#fce7f3 20%,#ffffff 21%)", bg: "radial-gradient(circle at 100% 50%, transparent 20%, rgba(99,102,241,0.08) 21%, rgba(99,102,241,0.08) 34%, transparent 35%, transparent) 0 0 / 40px 40px, radial-gradient(circle at 0% 50%, transparent 20%, rgba(236,72,153,0.08) 21%, rgba(236,72,153,0.08) 34%, transparent 35%, transparent) 0 20px / 40px 40px, #ffffff", animatable: false },
    royal: { name: "Royal Gold", swatch: "linear-gradient(135deg,#1e1b4b,#312e81,#ca8a04)", bg: "linear-gradient(135deg, #1e1b4b, #312e81, #b45309)", animatable: true }
  };

  var COLOR_WORDS = {
    red: "#ef4444", blue: "#3b82f6", purple: "#8b5cf6", pink: "#ec4899",
    orange: "#f97316", yellow: "#eab308", gold: "#eab308", green: "#10b981",
    mint: "#34d399", teal: "#14b8a6", cyan: "#06b6d4", indigo: "#6366f1",
    black: "#0f172a", dark: "#0f172a", white: "#ffffff", gray: "#64748b", grey: "#64748b",
    rose: "#f43f5e", sky: "#0ea5e9", violet: "#7c3aed", lime: "#84cc16"
  };

  function parseSectionPrompt(raw) {
    var txt = (raw || "").trim();
    if (!txt) return null;
    if (/gradient\(|url\(/i.test(txt)) {
      return { bg: txt, animatable: /linear-gradient/i.test(txt) };
    }
    var lower = txt.toLowerCase();
    var tokens = lower.split(/[\s,+/]+/).filter(Boolean);
    var colors = [];
    tokens.forEach(function (tok) {
      if (COLOR_WORDS[tok]) colors.push(COLOR_WORDS[tok]);
      else if (/^#[0-9a-f]{3,8}$/i.test(tok)) colors.push(tok);
    });
    var wantAnim = lower.indexOf("anim") !== -1 || lower.indexOf("move") !== -1;

    if (lower.indexOf("dot") !== -1) {
      return { bg: "radial-gradient(" + (colors[0] || "#6366f1") + " 1.6px, transparent 1.6px) 0 0 / 20px 20px, " + (colors[1] || "#f8fafc"), animatable: false };
    }
    if (lower.indexOf("grid") !== -1) {
      var gc = colors[0] || "rgba(15,23,42,0.12)";
      return { bg: "linear-gradient(to right, " + gc + " 1px, transparent 1px) 0 0 / 28px 28px, linear-gradient(to bottom, " + gc + " 1px, transparent 1px) 0 0 / 28px 28px, " + (colors[1] || "#ffffff"), animatable: false };
    }
    if (lower.indexOf("stripe") !== -1) {
      var sc = colors[0] || "rgba(99,102,241,0.14)";
      return { bg: "repeating-linear-gradient(45deg, " + sc + ", " + sc + " 12px, transparent 12px, transparent 24px), " + (colors[1] || "#ffffff"), animatable: false };
    }
    if (lower.indexOf("mesh") !== -1) {
      return {
        bg: "radial-gradient(at 15% 20%, " + (colors[0] || "#6366f1") + "55 0px, transparent 55%), radial-gradient(at 85% 25%, " + (colors[1] || "#ec4899") + "55 0px, transparent 55%), radial-gradient(at 50% 85%, " + (colors[2] || "#0ea5e9") + "55 0px, transparent 55%), #f8fafc",
        animatable: false
      };
    }
    if (colors.length >= 2) {
      var angMatch = lower.match(/(\d{1,3})\s*(?:deg|°|degree)/);
      var angle = angMatch ? (Math.min(360, Number(angMatch[1])) + "deg") : lower.indexOf("top") !== -1 ? "180deg" : lower.indexOf("left") !== -1 ? "90deg" : "135deg";
      return { bg: "linear-gradient(" + angle + ", " + colors.join(", ") + ")", animatable: true, animate: wantAnim };
    }
    if (colors.length === 1) return { bg: colors[0], animatable: false };
    return null;
  }

  function defaultReviewsConfig() {
    return {
      businessName: "Studio Atelier",
      placeId: "",
      apiKey: "",
      mapsUrl: "https://search.google.com/local/writereview",
      rating: "4.9",
      totalReviews: 128,
      layout: "grid",
      columns: 3,
      showHeader: true,
      showGoogleLogo: true,
      showWriteBtn: true,
      writeBtnText: "Write a Review",
      bgColor: "#f8fafc",
      cardBg: "#ffffff",
      textColor: "#0f172a",
      starColor: "#f59e0b",
      accentColor: "#2563eb",
      cardRadius: 16,
      reviews: [
        { author: "Sarah Jenkins", date: "2 weeks ago", rating: 5, text: "Absolutely blown away by the quality and attention to detail. Everything was delivered ahead of schedule!" },
        { author: "David Chen", date: "1 month ago", rating: 5, text: "Best experience from start to finish. Clean execution, fast communication, and stunning results." },
        { author: "Elena Rostova", date: "1 month ago", rating: 5, text: "Highly recommended! Transformed our entire look and exceeded every single expectation." }
      ]
    };
  }

  function defaultTabsConfig() {
    return {
      tabPosition: "left",
      autoplay: true,
      autoplaySpeed: 5,
      bgColor: "#f5f5f4",
      activeColor: "#0f172a",
      inactiveColor: "#9ca3af",
      textColor: "#1f2937",
      dividerColor: "#d6d3d1",
      panelBg: "#d9f99d",
      panelRadius: 20,
      titleSize: 30,
      descSize: 15,
      tabs: [
        {
          icon: "layout",
          title: "Content",
          desc: "Organize rich sections, visuals, and structured storytelling without cluttering your layout.",
          image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80"
        },
        {
          icon: "sparkles",
          title: "Design",
          desc: "Go beyond Squarespace's defaults with custom animations, hover effects, text effects and scroll interactions.",
          image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=80"
        },
        {
          icon: "dots",
          title: "Navigation",
          desc: "Guide visitors smoothly through interactive chapters on both desktop and mobile screens.",
          image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80"
        }
      ]
    };
  }

  function defaultData() {
    return {
      primaryBtn: {
        gradEnabled: false, c1: "#6366f1", c2: "#ec4899", c3: "#f59e0b",
        use3Colors: true, direction: "90deg", angle: 90, speed: 4,
        shadow3dEnabled: false, shadow3dColor: "#0f172a", shadow3dSize: 5,
        glowEnabled: false, glowColor: "#6366f1", glowOpacity: 80, glowBlur: 24, glowSpread: 0, glowHoverOnly: false,
        hoverEffect: "none", hoverColor: "#ec4899", hoverTextColor: "#ffffff", hoverUseText: false,
        hoverIntensity: 6, hoverGlowBlur: 32
      },
      nav: {
        oneLine: false,
        mobileBreakpoint: 900,
        autoMobile: true,
        headerStyle: "default",
        headerBg: "#ffffff",
        headerOpacity: 88,
        headerBlur: 14,
        headerRadius: 999,
        headerMargin: 16,
        headerBorderColor: "#e2e8f0",
        multiBtnCount: 0,
        multiBtnBg: "#f5d0fe",
        multiBtnText: "#0f172a",
        multiBtnRadius: 10,
        multiBtnPadY: 8,
        multiBtnPadX: 16
      },
      marquee: {
        enabled: false, targetSec: "", position: "after",
        speed: 22, direction: "left", size: 38, gap: 56, paddingY: 22,
        bgColor: "#0f172a", textColor: "#ffffff", pauseHover: true,
        items: [
          { type: "text", value: "FEATURED BRAND" },
          { type: "text", value: "TRUSTED PARTNER" },
          { type: "text", value: "PREMIUM STUDIO" },
          { type: "text", value: "CREATIVE AGENCY" }
        ]
      },
      reviewsWidget: defaultReviewsConfig(),
      tabsWidget: defaultTabsConfig(),
      elements: {}
    };
  }

  function defaultElementRule(kind) {
    return {
      kind: kind || "box",
      tgEnabled: false, tgC1: "#6366f1", tgC2: "#ec4899", tgC3: "#f59e0b",
      tgUse3: false, tgAngle: 90, tgAnimate: false, tgSpeed: 6,
      tgScope: "one", tgTag: "",
      gradEnabled: false, c1: "#6366f1", c2: "#ec4899", c3: "#f59e0b",
      use3Colors: false, direction: "90deg", angle: 90, speed: 4,
      glowEnabled: false, glowColor: "#6366f1", glowOpacity: 80, glowBlur: 24, glowSpread: 0, glowHoverOnly: false,
      hoverEffect: "none", hoverColor: "#ec4899", hoverTextColor: "#ffffff", hoverUseText: false,
      hoverIntensity: 6, hoverGlowBlur: 32,
      txtImgEnabled: false, txtImgUrl: "", txtImgPreset: "gold", txtImgPos: "center", txtImgAnimate: false,
      shadow3dEnabled: false, shadow3dColor: "#0f172a", shadow3dSize: 5,
      shadowEnabled: false, shadowColor: "#0f172a", shadowOpacity: 25,
      shadowBlur: 24, shadowSpread: 0, shadowX: 0, shadowY: 12, shadowUseDrop: false,
      radius: "", imgStyle: "",
      overlayEnabled: false, overlayColor: "#0f172a", overlayColor2: "#ec4899",
      overlayUse2: false, overlayOpacity: 55, overlayDir: "left", overlaySpread: 65,
      glassEnabled: false, glassBlur: 14, glassTint: "#ffffff", glassOpacity: 65,
      secPreset: "", secCustomEnabled: false, secC1: "#6366f1", secC2: "#ec4899", secC3: "#0ea5e9",
      secUse3: true, secAngle: "135deg", secAngleNum: 135, secAnimate: false, secCustomCss: ""
    };
  }

  var TEXT_IMG_PRESETS = {
    gold: { name: "Gold Foil", url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23fef08a'/><stop offset='35%' stop-color='%23eab308'/><stop offset='70%' stop-color='%23ca8a04'/><stop offset='100%' stop-color='%23fde047'/></linearGradient></defs><rect width='300' height='300' fill='url(%23g)'/></svg>" },
    marble: { name: "Silk Marble", url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><defs><linearGradient id='m' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%230f172a'/><stop offset='45%' stop-color='%236366f1'/><stop offset='75%' stop-color='%23ec4899'/><stop offset='100%' stop-color='%23f8fafc'/></linearGradient></defs><rect width='300' height='300' fill='url(%23m)'/></svg>" },
    ocean: { name: "Ocean Wave", url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><defs><linearGradient id='o' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%2306b6d4'/><stop offset='50%' stop-color='%232563eb'/><stop offset='100%' stop-color='%231e1b4b'/></linearGradient></defs><rect width='300' height='300' fill='url(%23o)'/></svg>" },
    fire: { name: "Sunset Fire", url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><defs><linearGradient id='f' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23f97316'/><stop offset='50%' stop-color='%23ef4444'/><stop offset='100%' stop-color='%23a855f7'/></linearGradient></defs><rect width='300' height='300' fill='url(%23f)'/></svg>" }
  };

  function buildImageOverlayCss(sel, r) {
    if (!r || !r.overlayEnabled) return "";
    var c1 = hexToRgba(r.overlayColor || "#0f172a", r.overlayOpacity != null ? r.overlayOpacity : 55);
    var c2 = r.overlayUse2
      ? hexToRgba(r.overlayColor2 || "#ec4899", Math.max(10, (Number(r.overlayOpacity) || 55) - 10))
      : "rgba(0,0,0,0)";
    var sp = Math.max(10, Math.min(100, Number(r.overlaySpread) || 65));
    var dir = r.overlayDir || "left";
    var bgExpr = "";

    if (dir === "solid") {
      bgExpr = r.overlayUse2 ? "linear-gradient(135deg, " + c1 + " 0%, " + c2 + " 100%)" : c1;
    } else if (dir === "left") {
      bgExpr = "linear-gradient(90deg, " + c1 + " 0%, " + c2 + " " + sp + "%, rgba(0,0,0,0) 100%)";
    } else if (dir === "right") {
      bgExpr = "linear-gradient(270deg, " + c1 + " 0%, " + c2 + " " + sp + "%, rgba(0,0,0,0) 100%)";
    } else if (dir === "top") {
      bgExpr = "linear-gradient(180deg, " + c1 + " 0%, " + c2 + " " + sp + "%, rgba(0,0,0,0) 100%)";
    } else if (dir === "bottom") {
      bgExpr = "linear-gradient(0deg, " + c1 + " 0%, " + c2 + " " + sp + "%, rgba(0,0,0,0) 100%)";
    } else {
      bgExpr = "radial-gradient(circle at center, " + c1 + " 0%, " + c2 + " " + sp + "%, rgba(0,0,0,0) 100%)";
    }

    var root = extractImageBlockRoot(sel);
    var target = root || sel;

    if (sel.indexOf("[data-section-id=") === 0 || sel.indexOf(".page-section") !== -1) {
      return [
        sel + " .section-background { position: relative !important; }",
        sel + " .section-background::after { content: '' !important; position: absolute !important; inset: 0 !important; background: " + bgExpr + " !important; pointer-events: none !important; z-index: 2 !important; }",
        sel + " .section-background-overlay { opacity: 0 !important; }"
      ].join("\n");
    }

    return [
      target + " { position: relative !important; }",
      target + "::after { content: '' !important; position: absolute !important; inset: 0 !important; background: " + bgExpr + " !important; pointer-events: none !important; z-index: 3 !important; border-radius: inherit !important; }"
    ].join("\n");
  }

  function extractImageBlockRoot(sel) {
    var m = sel.match(/^(\[data-block-id="[^"]+"\]|#[A-Za-z0-9_-]+)/);
    return m ? m[1] : "";
  }

  function hexToRgba(hex, pct) {
    var h = (hex || "#000000").replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = parseInt(h.slice(0, 2), 16) || 0;
    var g = parseInt(h.slice(2, 4), 16) || 0;
    var b = parseInt(h.slice(4, 6), 16) || 0;
    var a = Math.max(0, Math.min(1, (Number(pct) || 0) / 100));
    return "rgba(" + r + ", " + g + ", " + b + ", " + a.toFixed(2) + ")";
  }

  function escapeHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function directionAngle(dir) {
    if (dir === "lr") return "90deg";
    if (dir === "rl") return "270deg";
    if (dir === "tb") return "180deg";
    if (dir === "bt") return "0deg";
    return dir || "90deg";
  }

  function buildGradientCss(c1, c2, c3, use3, dir) {
    var stops = use3 ? (c1 + ", " + c2 + ", " + c3 + ", " + c1) : (c1 + ", " + c2 + ", " + c1);
    return "linear-gradient(" + directionAngle(dir) + ", " + stops + ")";
  }

  /* v7: koi bhi angle (0-360) ho, us ke qareeb tareen flow animation chun lo */
  function angleDegOf(dir) {
    if (dir === "lr") return 90;
    if (dir === "rl") return 270;
    if (dir === "tb") return 180;
    if (dir === "bt") return 0;
    var n = parseFloat(String(dir == null ? "90" : dir).replace("deg", ""));
    if (isNaN(n)) n = 90;
    return ((n % 360) + 360) % 360;
  }

  function animNameFor(dir) {
    var a = angleDegOf(dir);
    if (a > 22.5 && a <= 67.5) return "spkFlowDiag2";
    if (a > 67.5 && a <= 112.5) return "spkFlowLR";
    if (a > 112.5 && a <= 157.5) return "spkFlowDiag";
    if (a > 157.5 && a <= 202.5) return "spkFlowTB";
    if (a > 202.5 && a <= 247.5) return "spkFlowDiag2";
    if (a > 247.5 && a <= 292.5) return "spkFlowRL";
    if (a > 292.5 && a <= 337.5) return "spkFlowDiag";
    return "spkFlowBT";
  }

  function animKeyframesFor(dir) {
    var name = animNameFor(dir);
    if (name === "spkFlowRL") return "@keyframes spkFlowRL{0%{background-position:100% 50%}50%{background-position:0% 50%}100%{background-position:100% 50%}}";
    if (name === "spkFlowTB") return "@keyframes spkFlowTB{0%{background-position:50% 0%}50%{background-position:50% 100%}100%{background-position:50% 0%}}";
    if (name === "spkFlowBT") return "@keyframes spkFlowBT{0%{background-position:50% 100%}50%{background-position:50% 0%}100%{background-position:50% 100%}}";
    if (name === "spkFlowDiag") return "@keyframes spkFlowDiag{0%{background-position:0% 0%}50%{background-position:100% 100%}100%{background-position:0% 0%}}";
    if (name === "spkFlowDiag2") return "@keyframes spkFlowDiag2{0%{background-position:0% 100%}50%{background-position:100% 0%}100%{background-position:0% 100%}}";
    return "@keyframes spkFlowLR{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}";
  }

  function compileHeaderCss(nav) {
    if (!nav) return "";
    var out = [];

    if (nav.headerStyle && nav.headerStyle !== "default") {
      var bgRgba = hexToRgba(nav.headerBg || "#ffffff", nav.headerOpacity != null ? nav.headerOpacity : 88);
      var blurPx = Number(nav.headerBlur) || 14;
      var rad = Number(nav.headerRadius) || 0;
      var mrg = Number(nav.headerMargin) || 16;
      var bCol = nav.headerBorderColor || "#e2e8f0";

      if (nav.headerStyle === "floating") {
        var mRad = Math.min(Number(nav.headerRadius) || 999, 28);
        out.push([
          "/* Header Style: Floating Pill (v11 mobile fix) */",
          "header#header, .header { position: fixed !important; top: " + mrg + "px !important; left: " + mrg + "px !important; right: " + mrg + "px !important; width: auto !important; max-width: calc(100vw - " + (mrg * 2) + "px) !important; box-sizing: border-box !important; overflow: visible !important; border-radius: " + rad + "px !important; background: " + bgRgba + " !important; backdrop-filter: blur(" + blurPx + "px) !important; -webkit-backdrop-filter: blur(" + blurPx + "px) !important; box-shadow: 0 12px 34px rgba(15,23,42,0.12) !important; border: 1px solid " + bCol + " !important; z-index: 999 !important; }",
          "header#header .header-background-solid, .header .header-background-solid { background: transparent !important; }",
          "header#header .header-inner, .header .header-inner { box-sizing: border-box !important; max-width: 100% !important; }",
          "header#header .header-title-nav-wrapper, .header .header-title-nav-wrapper { min-width: 0 !important; flex: 1 1 auto !important; }",
          "header#header .header-title, .header .header-title { min-width: 0 !important; flex-shrink: 1 !important; }",
          "header#header .header-title-text, .header .header-title-text { white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }",
          "header#header .header-burger, .header .header-burger, header#header .header-actions, .header .header-actions { flex-shrink: 0 !important; }",
          "/* Mobile Menu Fix: menu khulte hi pill ka blur band, warna blur menu ko pill ke andar qaid kar deta tha */",
          "header#header .header-menu, .header .header-menu { z-index: 1002 !important; }",
          "header#header.header--menu-open, .header.header--menu-open { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; filter: none !important; border-radius: 0 !important; }",
          "header#header.header--menu-open .header-menu, .header.header--menu-open .header-menu { position: fixed !important; inset: 0 !important; }",
          "@media (max-width: 1024px) {",
          "  header#header, .header { top: 10px !important; left: 10px !important; right: 10px !important; max-width: calc(100vw - 20px) !important; border-radius: " + mRad + "px !important; }",
          "  header#header .header-inner, .header .header-inner { padding-left: 14px !important; padding-right: 14px !important; }",
          "  header#header .header-title-logo img, .header .header-title-logo img { max-height: 34px !important; width: auto !important; max-width: 150px !important; object-fit: contain !important; }",
          "}"
        ].join("\n"));
      } else if (nav.headerStyle === "glass") {
        out.push([
          "/* Header Style: Glassmorphism */",
          "header#header, .header { background: " + bgRgba + " !important; backdrop-filter: blur(" + blurPx + "px) !important; -webkit-backdrop-filter: blur(" + blurPx + "px) !important; border-bottom: 1px solid rgba(255,255,255,0.45) !important; }",
          "header#header .header-background-solid, .header .header-background-solid { background: transparent !important; }",
          "header#header.header--menu-open, .header.header--menu-open { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; filter: none !important; }",
          "header#header.header--menu-open .header-menu, .header.header--menu-open .header-menu { position: fixed !important; inset: 0 !important; z-index: 1002 !important; }"
        ].join("\n"));
      } else if (nav.headerStyle === "border") {
        out.push([
          "/* Header Style: Bottom Border */",
          "header#header, .header { background: " + bgRgba + " !important; border-bottom: 1.5px solid " + bCol + " !important; }"
        ].join("\n"));
      } else if (nav.headerStyle === "shadow") {
        out.push([
          "/* Header Style: Soft Shadow */",
          "header#header, .header { background: " + bgRgba + " !important; box-shadow: 0 10px 30px rgba(15,23,42,0.10) !important; }"
        ].join("\n"));
      }
    }

    var btnCount = Number(nav.multiBtnCount) || 0;
    if (btnCount > 0) {
      var mBg = nav.multiBtnBg || "#f5d0fe";
      var mTxt = nav.multiBtnText || "#0f172a";
      var mRad = Number(nav.multiBtnRadius) || 10;
      var mPy = Number(nav.multiBtnPadY) || 8;
      var mPx = Number(nav.multiBtnPadX) || 16;
      var nthSel = [];
      for (var i = 1; i <= btnCount; i++) {
        nthSel.push(".header-nav-list > .header-nav-item:nth-last-child(" + i + ") > a");
        nthSel.push(".sqsp-demo-nav > a:nth-last-child(" + i + ")");
      }
      out.push([
        "/* Header Multiple Navigation Buttons (" + btnCount + ") */",
        ".header-nav-list { align-items: center !important; gap: 10px !important; }",
        nthSel.join(",\n") + " {",
        "  background: " + mBg + " !important;",
        "  color: " + mTxt + " !important;",
        "  border-radius: " + mRad + "px !important;",
        "  padding: " + mPy + "px " + mPx + "px !important;",
        "  font-weight: 600 !important;",
        "  display: inline-flex !important;",
        "  align-items: center !important;",
        "  transition: transform .15s ease, filter .15s ease !important;",
        "}",
        nthSel.map(function (s) { return s + ":hover"; }).join(",\n") + " {",
        "  transform: translateY(-1px) !important;",
        "  filter: brightness(0.95) !important;",
        "}"
      ].join("\n"));
    }

    if (nav.oneLine) {
      var bp = Number(nav.mobileBreakpoint) || 900;
      out.push([
        "/* Top Navigation: Single Line + Clean Mobile Switch */",
        ".header-nav-list, .sqsp-demo-nav { flex-wrap: nowrap !important; white-space: nowrap !important; }",
        ".header-nav-item, .header-nav-item > a, .sqsp-nav-link { white-space: nowrap !important; flex-shrink: 0 !important; }",
        "@media (max-width: " + bp + "px) {",
        "  .header-nav, .header-display-desktop .header-nav { display: none !important; }",
        "  .header-burger { display: flex !important; }",
        "  .sqsp-demo-nav { display: none !important; }",
        "  .sqsp-demo-burger { display: inline-flex !important; }",
        "}"
      ].join("\n"));
    }

    if (nav.autoMobile) {
      out.push([
        "/* Auto Mobile Responsive */",
        "@media (max-width: 767px) {",
        "  html, body, #siteWrapper, #page { overflow-x: clip !important; max-width: 100% !important; }",
        "  .page-section .content-wrapper, .sqs-layout, .sqs-block { box-sizing: border-box !important; max-width: 100% !important; }",
        "  .page-section .content-wrapper { padding-left: 18px !important; padding-right: 18px !important; }",
        "  [class*='sqs-col-'] { width: 100% !important; float: none !important; }",
        "  .grid-2 { grid-template-columns: 1fr !important; }",
        "  img, video, iframe { max-width: 100% !important; height: auto !important; }",
        "  h1 { font-size: clamp(1.7rem, 7vw, 2.35rem) !important; line-height: 1.18 !important; word-break: break-word; }",
        "  h2 { font-size: clamp(1.35rem, 5.5vw, 1.9rem) !important; line-height: 1.24 !important; word-break: break-word; }",
        "  h3 { font-size: clamp(1.12rem, 4.5vw, 1.45rem) !important; line-height: 1.3 !important; }",
        "  .sqs-button-element--primary, .sqs-block-button-element, .sqsp-primary-btn { max-width: 100% !important; white-space: normal !important; text-align: center !important; min-height: 44px; }",
        "}"
      ].join("\n"));
    }

    return out.join("\n\n");
  }

  function compileMarqueeCss(mq) {
    if (!mq || !mq.enabled || !mq.items || !mq.items.length) return "";
    var sz = Number(mq.size) || 38;
    var gap = Number(mq.gap) || 56;
    var py = Number(mq.paddingY) || 22;
    var spd = Number(mq.speed) || 22;
    var dirAnim = mq.direction === "right" ? "spkMarqueeR" : "spkMarqueeL";

    return [
      "/* Moving Logos & Text Slider Section */",
      "@keyframes spkMarqueeL { 0% { transform: translate3d(0,0,0); } 100% { transform: translate3d(-50%,0,0); } }",
      "@keyframes spkMarqueeR { 0% { transform: translate3d(-50%,0,0); } 100% { transform: translate3d(0,0,0); } }",
      ".spk-mq-section { width: 100% !important; overflow: hidden !important; background: " + (mq.bgColor || "#0f172a") + " !important; color: " + (mq.textColor || "#ffffff") + " !important; padding: " + py + "px 0 !important; position: relative !important; z-index: 2 !important; }",
      ".spk-mq-track { display: flex !important; width: max-content !important; align-items: center !important; animation: " + dirAnim + " " + spd + "s linear infinite !important; will-change: transform; }",
      (mq.pauseHover ? ".spk-mq-section:hover .spk-mq-track { animation-play-state: paused !important; }" : ""),
      ".spk-mq-group { display: flex !important; align-items: center !important; gap: " + gap + "px !important; padding-right: " + gap + "px !important; flex-shrink: 0 !important; }",
      ".spk-mq-item { display: inline-flex !important; align-items: center !important; justify-content: center !important; flex-shrink: 0 !important; }",
      ".spk-mq-img { height: " + sz + "px !important; width: auto !important; max-width: none !important; object-fit: contain !important; display: block !important; }",
      ".spk-mq-txt { font-size: " + Math.max(12, Math.round(sz * 0.56)) + "px !important; font-weight: 700 !important; letter-spacing: 0.06em !important; white-space: nowrap !important; line-height: 1.2 !important; color: " + (mq.textColor || "#ffffff") + " !important; }"
    ].filter(Boolean).join("\n");
  }

  var lastMqSignature = "";
  function renderMarqueeDom(data) {
    var existing = document.getElementById("spk-live-marquee-sec");
    var mq = data.marquee;
    if (!mq || !mq.enabled || !mq.items || !mq.items.length) {
      if (existing) existing.remove();
      lastMqSignature = "";
      return;
    }

    var target = null;
    if (mq.targetSec) {
      try { target = document.querySelector(mq.targetSec); } catch (e) {}
    }
    if (!target) {
      target = document.querySelector("[data-section-id], .page-section, section:not(.spk-mq-section), main > div");
    }
    if (!target || !target.parentNode) return;

    if (!existing) {
      existing = document.createElement("section");
      existing.id = "spk-live-marquee-sec";
      existing.className = "spk-mq-section";
    }

    var sig = JSON.stringify(mq.items);
    if (sig !== lastMqSignature) {
      lastMqSignature = sig;
      var groupInner = mq.items.map(function (it) {
        if (it.type === "image" && it.value) {
          return '<span class="spk-mq-item"><img class="spk-mq-img" src="' + escapeHtml(it.value) + '" alt="logo" /></span>';
        }
        return '<span class="spk-mq-item"><span class="spk-mq-txt">' + escapeHtml(it.value) + '</span></span>';
      }).join("");

      existing.innerHTML =
        '<div class="spk-mq-track">' +
        '  <div class="spk-mq-group">' + groupInner + '</div>' +
        '  <div class="spk-mq-group" aria-hidden="true">' + groupInner + '</div>' +
        '</div>';
    }

    if (mq.position === "before") {
      if (target.previousElementSibling !== existing) target.parentNode.insertBefore(existing, target);
    } else {
      if (target.nextElementSibling !== existing) target.parentNode.insertBefore(existing, target.nextSibling);
    }
  }

  /* ==========================================================================
     SELF-CONTAINED CODE BLOCK GENERATORS (Work even if main plugin is removed!)
     ========================================================================== */

  function renderGoogleReviewsPreviewHtml(cfg) {
    var cols = Math.max(1, Math.min(4, Number(cfg.columns) || 3));
    var starsSvg = function (n) {
      var out = "";
      for (var i = 0; i < 5; i++) {
        out += '<span style="color:' + (i < n ? cfg.starColor : "#cbd5e1") + ';font-size:15px;">&#9733;</span>';
      }
      return out;
    };
    var gLogo = '<svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>';

    var headerHtml = cfg.showHeader ? (
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;padding:18px 20px;border-radius:' + cfg.cardRadius + 'px;background:' + cfg.cardBg + ';border:1px solid rgba(15,23,42,0.08);margin-bottom:16px;">' +
      '  <div style="display:flex;align-items:center;gap:12px;">' +
      (cfg.showGoogleLogo ? gLogo : "") +
      '    <div>' +
      '      <div style="font-weight:700;font-size:16px;color:' + cfg.textColor + ';">' + escapeHtml(cfg.businessName) + '</div>' +
      '      <div style="display:flex;align-items:center;gap:6px;margin-top:2px;">' +
      '        <strong style="font-size:15px;color:' + cfg.textColor + ';">' + escapeHtml(cfg.rating) + '</strong>' +
      '        <span>' + starsSvg(5) + '</span>' +
      '        <span style="font-size:12px;opacity:.7;color:' + cfg.textColor + ';">(' + Number(cfg.totalReviews || 0) + ' reviews)</span>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      (cfg.showWriteBtn ? '<a href="' + escapeHtml(cfg.mapsUrl || "#") + '" target="_blank" rel="noopener" style="padding:9px 16px;border-radius:999px;background:' + cfg.accentColor + ';color:#fff;font-weight:600;font-size:12.5px;text-decoration:none;">' + escapeHtml(cfg.writeBtnText || "Write a Review") + '</a>' : "") +
      '</div>'
    ) : "";

    var gridStyle = cfg.layout === "carousel"
      ? "display:flex;overflow-x:auto;gap:14px;padding-bottom:6px;scroll-snap-type:x mandatory;"
      : "display:grid;grid-template-columns:repeat(auto-fit,minmax(" + Math.max(210, Math.floor(720 / cols)) + "px,1fr));gap:14px;";

    var cardsHtml = (cfg.reviews || []).map(function (rv) {
      var initial = (rv.author || "G").trim().charAt(0).toUpperCase();
      var cardExtra = cfg.layout === "carousel" ? "min-width:260px;flex:0 0 280px;scroll-snap-align:start;" : "";
      return (
        '<div style="' + cardExtra + 'padding:18px;border-radius:' + cfg.cardRadius + 'px;background:' + cfg.cardBg + ';border:1px solid rgba(15,23,42,0.08);box-shadow:0 4px 16px rgba(15,23,42,0.04);display:flex;flex-direction:column;gap:10px;">' +
        '  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
        '    <div style="display:flex;align-items:center;gap:10px;">' +
        '      <div style="width:36px;height:36px;border-radius:50%;background:' + cfg.accentColor + ';color:#fff;font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + escapeHtml(initial) + '</div>' +
        '      <div>' +
        '        <div style="font-weight:700;font-size:13.5px;color:' + cfg.textColor + ';">' + escapeHtml(rv.author) + '</div>' +
        '        <div style="font-size:11px;opacity:.65;color:' + cfg.textColor + ';">' + escapeHtml(rv.date) + '</div>' +
        '      </div>' +
        '    </div>' +
        (cfg.showGoogleLogo ? gLogo : "") +
        '  </div>' +
        '  <div>' + starsSvg(Number(rv.rating) || 5) + '</div>' +
        '  <p style="margin:0;font-size:13.5px;line-height:1.55;color:' + cfg.textColor + ';">' + escapeHtml(rv.text) + '</p>' +
        '</div>'
      );
    }).join("");

    return (
      '<div class="spk-standalone-widget" data-spk-widget="google-reviews" style="background:' + cfg.bgColor + ';padding:22px;border-radius:' + (Number(cfg.cardRadius) + 4) + 'px;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,sans-serif;position:relative;">' +
      headerHtml +
      '<div style="' + gridStyle + '">' + cardsHtml + '</div>' +
      '</div>'
    );
  }

  function buildGoogleReviewsStandaloneCode(cfg) {
    var payload = JSON.stringify(cfg).replace(/<\/script>/gi, "<\\/script>");
    var html = renderGoogleReviewsPreviewHtml(cfg);
    return [
      "<!-- KNOWME BOSS STANDALONE GOOGLE REVIEWS BLOCK (Works 100% independently even if KNOWME BOSS Plugin is removed) -->",
      "<div class=\"spk-gr-embed\" data-spk-type=\"google-reviews\">",
      html,
      "<script type=\"application/json\" class=\"spk-widget-config\">" + payload + "<\/script>",
      "</div>"
    ].join("\n");
  }

  function tabIconSvg(name, color) {
    if (name === "sparkles") {
      return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>';
    }
    if (name === "dots") {
      return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="8" cy="12" r="1" fill="' + color + '"/><circle cx="12" cy="12" r="1" fill="' + color + '"/><circle cx="16" cy="12" r="1" fill="' + color + '"/></svg>';
    }
    if (name === "bolt") {
      return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
    }
    if (name === "check") {
      return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>';
    }
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>';
  }

  function renderVerticalTabsPreviewHtml(cfg, activeIdx) {
    var tabs = cfg.tabs || [];
    var idx = Math.max(0, Math.min(tabs.length - 1, Number(activeIdx) || 0));
    var uid = "spk_vt_" + Math.random().toString(36).slice(2, 8);
    var isRight = cfg.tabPosition === "right";

    var navItems = tabs.map(function (t, i) {
      var isOn = i === idx;
      var col = isOn ? cfg.activeColor : cfg.inactiveColor;
      return (
        '<div class="spk-vt-item" data-vt-idx="' + i + '" style="padding:18px 0;border-bottom:1px solid ' + cfg.dividerColor + ';cursor:pointer;transition:opacity .2s;">' +
        '  <div style="display:flex;align-items:center;gap:12px;">' +
        '    <span class="spk-vt-ico" style="display:inline-flex;flex-shrink:0;">' + tabIconSvg(t.icon, col) + '</span>' +
        '    <span class="spk-vt-ttl" style="font-size:' + cfg.titleSize + 'px;font-weight:700;line-height:1.15;color:' + col + ';transition:color .2s;">' + escapeHtml(t.title) + '</span>' +
        '  </div>' +
        '  <div class="spk-vt-desc" style="display:' + (isOn ? "block" : "none") + ';margin-top:12px;font-size:' + cfg.descSize + 'px;line-height:1.55;color:' + cfg.textColor + ';font-weight:500;">' + escapeHtml(t.desc) + '</div>' +
        '</div>'
      );
    }).join("");

    var mediaSlides = tabs.map(function (t, i) {
      var isOn = i === idx;
      return (
        '<div class="spk-vt-slide" data-vt-slide="' + i + '" style="display:' + (isOn ? "flex" : "none") + ';align-items:center;justify-content:center;width:100%;height:100%;">' +
        '  <img src="' + escapeHtml(t.image) + '" alt="' + escapeHtml(t.title) + '" style="width:100%;max-height:380px;object-fit:cover;border-radius:' + Math.max(6, Number(cfg.panelRadius) - 6) + 'px;box-shadow:0 16px 40px rgba(15,23,42,0.16);" />' +
        '</div>'
      );
    }).join("");

    return (
      '<div id="' + uid + '" class="spk-standalone-widget spk-vt-root" data-spk-widget="vertical-tabs" style="background:' + cfg.bgColor + ';padding:32px 26px;border-radius:18px;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,sans-serif;position:relative;">' +
      '  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:32px;align-items:center;">' +
      '    <div class="spk-vt-nav" style="order:' + (isRight ? 2 : 1) + ';">' + navItems + '</div>' +
      '    <div class="spk-vt-stage" style="order:' + (isRight ? 1 : 2) + ';background:' + cfg.panelBg + ';border-radius:' + cfg.panelRadius + 'px;padding:24px;min-height:280px;display:flex;align-items:center;justify-content:center;">' + mediaSlides + '</div>' +
      '  </div>' +
      '</div>'
    );
  }

  function buildVerticalTabsStandaloneCode(cfg) {
    var payload = JSON.stringify(cfg).replace(/<\/script>/gi, "<\\/script>");
    var html = renderVerticalTabsPreviewHtml(cfg, 0);
    var runtimeScript = [
      "<script>",
      "(function(){",
      "  var wraps = document.querySelectorAll('.spk-vt-embed');",
      "  wraps.forEach(function(wrap){",
      "    if (wrap.__vtInit) return; wrap.__vtInit = true;",
      "    var cfgEl = wrap.querySelector('.spk-widget-config');",
      "    var cfg = cfgEl ? JSON.parse(cfgEl.textContent) : {};",
      "    var items = wrap.querySelectorAll('.spk-vt-item');",
      "    var slides = wrap.querySelectorAll('.spk-vt-slide');",
      "    if (!items.length) return;",
      "    var cur = 0, timer = null;",
      "    function show(n){",
      "      cur = (n + items.length) % items.length;",
      "      items.forEach(function(it, i){",
      "        var on = i === cur;",
      "        var ttl = it.querySelector('.spk-vt-ttl');",
      "        var desc = it.querySelector('.spk-vt-desc');",
      "        var svg = it.querySelector('svg');",
      "        if (ttl) ttl.style.color = on ? (cfg.activeColor || '#0f172a') : (cfg.inactiveColor || '#9ca3af');",
      "        if (svg) svg.setAttribute('stroke', on ? (cfg.activeColor || '#0f172a') : (cfg.inactiveColor || '#9ca3af'));",
      "        if (desc) desc.style.display = on ? 'block' : 'none';",
      "      });",
      "      slides.forEach(function(sl, i){ sl.style.display = i === cur ? 'flex' : 'none'; });",
      "    }",
      "    items.forEach(function(it, i){ it.addEventListener('click', function(){ show(i); restart(); }); });",
      "    function restart(){",
      "      if (timer) clearInterval(timer);",
      "      if (cfg.autoplay) timer = setInterval(function(){ show(cur + 1); }, (Number(cfg.autoplaySpeed) || 5) * 1000);",
      "    }",
      "    restart();",
      "  });",
      "})();",
      "<\/script>"
    ].join("\n");

    return [
      "<!-- KNOWME BOSS STANDALONE VERTICAL TABS BLOCK (Works 100% independently even if KNOWME BOSS Plugin is removed) -->",
      "<div class=\"spk-vt-embed\" data-spk-type=\"vertical-tabs\">",
      html,
      "<script type=\"application/json\" class=\"spk-widget-config\">" + payload + "<\/script>",
      runtimeScript,
      "</div>"
    ].join("\n");
  }

  function compileAllCss(data) {
    var chunks = [];
    var usedKeyframes = {};

    function addKeyframe(dir) {
      var name = animNameFor(dir);
      if (!usedKeyframes[name]) {
        usedKeyframes[name] = true;
        chunks.push(animKeyframesFor(dir));
      }
    }

    /* ---- v7 helpers: Glow + Hover (primary aur selected, dono ke liye) ---- */
    var PB_HOVER_SEL = ".sqs-button-element--primary:hover, .sqs-block-button-element:not(.sqs-button-element--secondary):not(.sqs-button-element--tertiary):hover, .header-actions .btn:hover, .sqsp-primary-btn:hover";

    function glowShadowOf(o) {
      return "0 0 " + (Number(o.glowBlur) || 24) + "px " + (Number(o.glowSpread) || 0) + "px " + hexToRgba(o.glowColor || "#6366f1", o.glowOpacity != null ? o.glowOpacity : 80);
    }

    function hoverCssFor(baseSel, hoverSel, o, extraBaseShadow) {
      var fx = o.hoverEffect || "none";
      var hasGlowHover = o.glowEnabled && o.glowHoverOnly;
      if (fx === "none" && !hasGlowHover) return "";
      var col = o.hoverColor || "#ec4899";
      var colA = hexToRgba(col, 85);
      var inten = Math.max(2, Math.min(20, Number(o.hoverIntensity) || 6));
      var hGlow = Math.max(4, Math.min(80, Number(o.hoverGlowBlur) || 32));
      var props = [];
      var extra = "";
      if (hasGlowHover) props.push("box-shadow: " + glowShadowOf(o) + " !important;");
      if (fx === "lift") { props.push("transform: translateY(-" + inten + "px) !important;"); }
      else if (fx === "scale") { props.push("transform: scale(" + (1 + inten / 100).toFixed(3) + ") !important;"); }
      else if (fx === "liftScale") { props.push("transform: translateY(-" + Math.round(inten / 2) + "px) scale(" + (1 + inten / 100).toFixed(3) + ") !important;"); }
      else if (fx === "glow") { props.push("box-shadow: 0 0 " + hGlow + "px " + Math.round(hGlow / 6) + "px " + colA + " !important;"); }
      else if (fx === "neon") {
        props.push("border-color: " + col + " !important;");
        props.push("box-shadow: 0 0 " + hGlow + "px " + colA + ", inset 0 0 14px " + hexToRgba(col, 45) + " !important;");
        props.push("text-shadow: 0 0 8px " + hexToRgba(col, 70) + " !important;");
      }
      else if (fx === "shine") {
        extra = baseSel + " { position: relative !important; overflow: hidden !important; }\n" +
          baseSel + "::after { content: '' !important; position: absolute !important; top: 0 !important; left: -90% !important; width: 45% !important; height: 100% !important; background: linear-gradient(105deg, transparent, " + hexToRgba(col, 55) + ", transparent) !important; transform: skewX(-20deg) !important; transition: left .55s ease !important; pointer-events: none !important; }\n" +
          hoverSel + "::after { left: 140% !important; }";
      }
      else if (fx === "fill") {
        props.push("background: " + col + " !important;");
        props.push("background-image: none !important;");
        props.push("border-color: " + col + " !important;");
      }
      else if (fx === "gradient") { props.push("background-position: 100% 50% !important;"); props.push("filter: saturate(1.25) brightness(1.06) !important;"); }
      else if (fx === "darken") { props.push("filter: brightness(0.82) saturate(1.1) !important;"); }
      else if (fx === "brighten") { props.push("filter: brightness(1.16) saturate(1.12) !important;"); }
      else if (fx === "outline") {
        props.push("box-shadow: inset 0 0 0 3px " + col + " !important;");
        props.push("border-color: " + col + " !important;");
        if (!o.hoverUseText) props.push("color: " + col + " !important;");
      }
      else if (fx === "press") { props.push("transform: translateY(2px) scale(0.97) !important;"); props.push("filter: brightness(0.94) !important;"); }
      if (o.hoverUseText && fx !== "none") props.push("color: " + (o.hoverTextColor || "#ffffff") + " !important;");
      var out = "";
      if (props.length) out = hoverSel + " {\n  " + props.join("\n  ") + "\n}";
      if (extra) out = out ? out + "\n" + extra : extra;
      if (extraBaseShadow) out = out;
      return out;
    }

    var pb = data.primaryBtn || {};
    var pbDir = pb.angle != null && pb.angle !== "" ? (Number(pb.angle) || 0) + "deg" : (pb.direction || "90deg");
    var pbProps = [];
    var pbShadows = [];
    if (pb.gradEnabled) {
      addKeyframe(pbDir);
      pbProps.push("background-image: " + buildGradientCss(pb.c1, pb.c2, pb.c3, pb.use3Colors, pbDir) + " !important;");
      pbProps.push("background-size: 250% 250% !important;");
      pbProps.push("animation: " + animNameFor(pbDir) + " " + (pb.speed || 4) + "s ease infinite !important;");
      pbProps.push("border-color: transparent !important;");
    }
    if (pb.shadow3dEnabled) {
      var s3 = Number(pb.shadow3dSize) || 5;
      var c3d = pb.shadow3dColor || "#0f172a";
      pbShadows.push(s3 + "px " + s3 + "px 0 " + c3d);
      pbProps.push("border: 2px solid " + c3d + " !important;");
    }
    if (pb.glowEnabled && !pb.glowHoverOnly) pbShadows.push(glowShadowOf(pb));
    if (pbShadows.length) pbProps.push("box-shadow: " + pbShadows.join(", ") + " !important;");
    if (pb.shadow3dEnabled || pb.glowEnabled || (pb.hoverEffect && pb.hoverEffect !== "none")) {
      pbProps.push("transition: all .25s ease !important;");
    }
    var pbHover = hoverCssFor(PRIMARY_BTN_SEL, PB_HOVER_SEL, pb);
    if (pb.shadow3dEnabled && (!pb.hoverEffect || pb.hoverEffect === "none") && !(pb.glowEnabled && pb.glowHoverOnly)) {
      var s3h = (Number(pb.shadow3dSize) || 5) + 2;
      var hShadows = [s3h + "px " + s3h + "px 0 " + (pb.shadow3dColor || "#0f172a")];
      if (pb.glowEnabled && !pb.glowHoverOnly) hShadows.push(glowShadowOf(pb));
      pbHover = PB_HOVER_SEL + " {\n  transform: translate(-2px, -2px) !important;\n  box-shadow: " + hShadows.join(", ") + " !important;\n}";
    }
    if (pbProps.length || pbHover) {
      var pbCss = "";
      if (pbProps.length) pbCss = "/* Primary Buttons */\n" + PRIMARY_BTN_SEL + " {\n  " + pbProps.join("\n  ") + "\n}";
      if (pbHover) pbCss += (pbCss ? "\n" : "/* Primary Buttons Hover */\n") + pbHover;
      chunks.push(pbCss);
    }

    var hdrCss = compileHeaderCss(data.nav);
    if (hdrCss) chunks.push(hdrCss);

    var mqCss = compileMarqueeCss(data.marquee);
    if (mqCss) chunks.push(mqCss);

    Object.keys(data.elements || {}).forEach(function (sel) {
      var r = data.elements[sel];
      if (!r) return;
      var elChunks = [];

      if (r.overlayEnabled) {
        elChunks.push(buildImageOverlayCss(sel, r));
      }

      if (r.radius !== "" && r.radius !== undefined) {
        if (r.kind === "image") {
          var imgRadRoot = extractImageBlockRoot(sel);
          var radTargets = sel + ", " + sel + " img";
          if (imgRadRoot && imgRadRoot !== sel) {
            radTargets += ", " + imgRadRoot + " .image-block-wrapper, " + imgRadRoot + " .fluid-image-container, " + imgRadRoot + " .sqs-image-shape-container-element";
          }
          elChunks.push(radTargets + " { border-radius: " + r.radius + "px !important; }");
        } else {
          elChunks.push(sel + " { border-radius: " + r.radius + "px !important; }");
        }
      }

      if (r.gradEnabled) {
        var rDir = r.angle != null && r.angle !== "" ? (Number(r.angle) || 0) + "deg" : (r.direction || "90deg");
        addKeyframe(rDir);
        var grad = buildGradientCss(r.c1, r.c2, r.c3, r.use3Colors, rDir);
        if (r.kind === "text") {
          elChunks.push(sel + " { background-image: " + grad + " !important; background-size: 250% 250% !important; -webkit-background-clip: text !important; background-clip: text !important; color: transparent !important; -webkit-text-fill-color: transparent !important; animation: " + animNameFor(rDir) + " " + (r.speed || 4) + "s ease infinite !important; }");
        } else {
          elChunks.push(sel + " { background-image: " + grad + " !important; background-size: 250% 250% !important; animation: " + animNameFor(rDir) + " " + (r.speed || 4) + "s ease infinite !important; border-color: transparent !important; }");
        }
      }

      /* ---- NEW: Simple Text Gradient (2/3 colors, custom angle, one or all of same tag) ---- */
      if (r.kind === "text" && r.tgEnabled) {
        var tgStops = r.tgUse3 ? [r.tgC1, r.tgC2, r.tgC3] : [r.tgC1, r.tgC2];
        if (r.tgAnimate) tgStops.push(r.tgC1);
        var tgGrad = "linear-gradient(" + (Number(r.tgAngle) || 0) + "deg, " + tgStops.join(", ") + ")";

        var tgSel = sel;
        if (r.tgScope === "all" && r.tgTag) {
          /* :where() has zero specificity, so a "Sirf ye ek" rule always wins over it */
          tgSel = ":where(#siteWrapper, main, #page) " + r.tgTag;
        }

        var tgMotion = " background-size: 100% 100% !important;";
        if (r.tgAnimate) {
          addKeyframe("90deg");
          tgMotion = " background-size: 250% 250% !important; animation: spkFlowLR " + (Number(r.tgSpeed) || 6) + "s ease infinite !important;";
        }

        elChunks.push(tgSel + " { background-image: " + tgGrad + " !important;" + tgMotion + " -webkit-background-clip: text !important; background-clip: text !important; color: transparent !important; -webkit-text-fill-color: transparent !important; }");
      }

      if (r.kind === "text" && r.txtImgEnabled) {
        var imgSrc = (r.txtImgUrl && r.txtImgUrl.trim())
          ? r.txtImgUrl.trim()
          : (TEXT_IMG_PRESETS[r.txtImgPreset || "gold"] || TEXT_IMG_PRESETS.gold).url;
        var pos = r.txtImgPos || "center";
        var imgAnimCss = r.txtImgAnimate
          ? " background-size: 160% auto !important; animation: spkFlowLR 8s ease infinite !important;"
          : " background-size: cover !important;";
        if (r.txtImgAnimate) addKeyframe("90deg");
        elChunks.push(sel + ' { background-image: url("' + imgSrc.replace(/"/g, '\\"') + '") !important; background-position: ' + pos + ' !important; background-repeat: no-repeat !important;' + imgAnimCss + ' -webkit-background-clip: text !important; background-clip: text !important; color: transparent !important; -webkit-text-fill-color: transparent !important; }');
      }

      if (r.shadow3dEnabled) {
        var d3 = Number(r.shadow3dSize) || 5;
        var c3 = r.shadow3dColor || "#0f172a";
        elChunks.push(sel + " { border: 2px solid " + c3 + " !important; box-shadow: " + d3 + "px " + d3 + "px 0 " + c3 + " !important; transition: transform .15s ease, box-shadow .15s ease !important; }\n" +
                      sel + ":hover { transform: translate(-2px, -2px) !important; box-shadow: " + (d3 + 2) + "px " + (d3 + 2) + "px 0 " + c3 + " !important; }");
      }

      /* ---- v7: Glow + Hover sirf selected Button par ---- */
      if (r.kind === "button" && (r.glowEnabled || (r.hoverEffect && r.hoverEffect !== "none"))) {
        var btnShadows = [];
        if (r.shadow3dEnabled) btnShadows.push((Number(r.shadow3dSize) || 5) + "px " + (Number(r.shadow3dSize) || 5) + "px 0 " + (r.shadow3dColor || "#0f172a"));
        if (r.glowEnabled && !r.glowHoverOnly) btnShadows.push(glowShadowOf(r));
        if (btnShadows.length) elChunks.push(sel + " { box-shadow: " + btnShadows.join(", ") + " !important; }");
        elChunks.push(sel + " { transition: all .25s ease !important; }");
        var btnHover = hoverCssFor(sel, sel + ":hover", r);
        if (btnHover) elChunks.push(btnHover);
      }

      if (r.shadowEnabled) {
        var rgba = hexToRgba(r.shadowColor, r.shadowOpacity);
        var sx = Number(r.shadowX) || 0;
        var sy = Number(r.shadowY) || 0;
        var sb = Number(r.shadowBlur) || 0;
        var sp = Number(r.shadowSpread) || 0;

        if (r.kind === "text") {
          if (r.gradEnabled || r.txtImgEnabled || r.tgEnabled) {
            elChunks.push(sel + " { filter: drop-shadow(" + sx + "px " + sy + "px " + sb + "px " + rgba + ") !important; }");
          } else {
            elChunks.push(sel + " { text-shadow: " + sx + "px " + sy + "px " + sb + "px " + rgba + " !important; }");
          }
        } else if (r.kind === "image") {
          var bRoot = extractImageBlockRoot(sel);
          if (bRoot) {
            elChunks.push(bRoot + ", " + bRoot + " .sqs-block-content, " + bRoot + " .image-block-outer-wrapper, " + bRoot + " .image-block-wrapper, " + bRoot + " .fluid-image-container { overflow: visible !important; }");
          }
          if (r.shadowUseDrop && bRoot) {
            elChunks.push(bRoot + " .sqs-block-content { filter: drop-shadow(" + sx + "px " + sy + "px " + sb + "px " + rgba + ") !important; }");
          } else if (r.shadowUseDrop) {
            elChunks.push(sel + " { filter: drop-shadow(" + sx + "px " + sy + "px " + sb + "px " + rgba + ") !important; }");
          } else {
            elChunks.push(sel + " { box-shadow: " + sx + "px " + sy + "px " + sb + "px " + sp + "px " + rgba + " !important; }");
          }
        } else {
          elChunks.push(sel + " { box-shadow: " + sx + "px " + sy + "px " + sb + "px " + sp + "px " + rgba + " !important; }");
        }
      }

      if (r.glassEnabled) {
        var gBg = hexToRgba(r.glassTint || "#ffffff", r.glassOpacity || 65);
        var gBlur = Number(r.glassBlur) || 14;
        elChunks.push(sel + " { background: " + gBg + " !important; backdrop-filter: blur(" + gBlur + "px) !important; -webkit-backdrop-filter: blur(" + gBlur + "px) !important; border: 1px solid rgba(255,255,255,0.45) !important; }");
      }

      if (r.kind === "section") {
        var secTarget = sel + " .section-background, " + sel + " .section-background-content, " + sel + " .section-border, " + sel;
        var hasSecBg = false;
        if (r.secCustomCss && r.secCustomCss.trim()) {
          var parsedPrompt = parseSectionPrompt(r.secCustomCss);
          var bgExpr = parsedPrompt ? parsedPrompt.bg : r.secCustomCss.trim();
          var doAnim = r.secAnimate || (parsedPrompt && parsedPrompt.animate);
          if (doAnim && parsedPrompt && parsedPrompt.animatable) {
            addKeyframe("135deg");
            elChunks.push(secTarget + " { background-image: " + bgExpr + " !important; background-size: 250% 250% !important; animation: spkFlowDiag 9s ease infinite !important; }");
          } else {
            elChunks.push(secTarget + " { background: " + bgExpr + " !important; }");
          }
          hasSecBg = true;
        } else if (r.secCustomEnabled) {
          var sGrad = buildGradientCss(r.secC1, r.secC2, r.secC3, r.secUse3, r.secAngle);
          if (r.secAnimate) {
            addKeyframe(r.secAngle);
            elChunks.push(secTarget + " { background-image: " + sGrad + " !important; background-size: 250% 250% !important; animation: " + animNameFor(r.secAngle) + " 8s ease infinite !important; }");
          } else {
            elChunks.push(secTarget + " { background: " + sGrad + " !important; }");
          }
          hasSecBg = true;
        } else if (r.secPreset && SECTION_PRESETS[r.secPreset]) {
          var p = SECTION_PRESETS[r.secPreset];
          if (r.secAnimate && p.animatable) {
            addKeyframe("135deg");
            elChunks.push(secTarget + " { background-image: " + p.bg + " !important; background-size: 250% 250% !important; animation: spkFlowDiag 9s ease infinite !important; }");
          } else {
            elChunks.push(secTarget + " { background: " + p.bg + " !important; }");
          }
          hasSecBg = true;
        }
        if (hasSecBg) {
          elChunks.push(sel + " .section-background-overlay { background: transparent !important; }");
        }
      }

      if (elChunks.length) {
        chunks.push("/* " + sel + " */\n" + elChunks.join("\n"));
      }
    });

    return chunks.join("\n\n");
  }

  function isEditorOrAdmin() {
    /* v10: SAKHT check - launcher sirf ASAL Editor ke andar dikhe.
       Pehle wala check har iframe aur har login hue Squarespace account ko
       editor samajh leta tha, is liye client/visitor ko bhi button dikhta tha. */
    var b = document.body;
    var h = document.documentElement;
    if (b && (b.classList.contains("sqs-edit-mode") || b.classList.contains("sqs-edit-mode-active") || b.classList.contains("sqs-is-page-editing"))) return true;
    if (h && (h.classList.contains("sqs-edit-mode") || h.classList.contains("sqs-edit-mode-active"))) return true;
    var ref = "";
    try { ref = document.referrer || ""; } catch (e) {}
    if (ref.indexOf("/config") !== -1) return true;
    var inFrame = false;
    try { inFrame = window.self !== window.top; } catch (e) { inFrame = true; }
    if (inFrame && ref.indexOf("squarespace.com") !== -1) return true;
    return false;
  }

  function classifyElement(el) {
    if (!el || !el.tagName) return "box";
    if (el.closest && el.closest(".spk-gr-embed, [data-spk-type='google-reviews']")) return "google-reviews";
    if (el.closest && el.closest(".spk-vt-embed, [data-spk-type='vertical-tabs']")) return "vertical-tabs";
    var tag = el.tagName.toLowerCase();
    if (tag === "img" || (el.closest && el.closest(".sqs-block-image, .fluid-image-container, .sqs-image-shape-container-element, .image-block-wrapper, .demo-img-wrap"))) {
      return "image";
    }
    if (tag === "a" || tag === "button" || (el.closest && el.closest(".sqs-block-button, .sqs-block-button-element, .header-actions"))) {
      return "button";
    }
    if (/^h[1-6]$/.test(tag) || tag === "p" || tag === "span") {
      return "text";
    }
    if (el.closest && el.closest(".demo-card, .summary-item, .list-item")) {
      return "box";
    }
    if ((el.getAttribute && el.getAttribute("data-section-id")) ||
        (el.classList && (el.classList.contains("page-section") || el.classList.contains("section-background") || el.classList.contains("section-border") || el.classList.contains("content-wrapper") || el.classList.contains("fluid-engine") || el.classList.contains("sqs-layout") || el.classList.contains("inner") || el.classList.contains("grid-2"))) ||
        tag === "section") {
      return "section";
    }
    if (el.closest && el.closest("[data-block-id], .sqs-block, .fe-block")) {
      return "box";
    }
    if (el.closest && el.closest("[data-section-id], .page-section, section")) {
      return "section";
    }
    return "box";
  }

  function resolveTargetSelector(el, kind) {
    if (!el || el === document.body) return "body";

    if (kind === "image") {
      var sqspBlock = el.closest ? el.closest("[data-block-id], .sqs-block[id^='block-']") : null;
      if (sqspBlock) {
        var bid = sqspBlock.getAttribute("data-block-id");
        var bSel = bid ? '[data-block-id="' + bid + '"]' : "#" + sqspBlock.id;
        if (sqspBlock.querySelector(".sqs-image-shape-container-element")) return bSel + " .sqs-image-shape-container-element";
        if (sqspBlock.querySelector(".fluid-image-container")) return bSel + " .fluid-image-container";
        if (sqspBlock.querySelector(".image-block-wrapper")) return bSel + " .image-block-wrapper";
        return bSel + " img";
      }
      var demoWrap = el.closest ? el.closest(".demo-img-wrap") : null;
      if (demoWrap) el = demoWrap;
    }

    if (kind === "section") {
      var sec = el.closest ? el.closest("[data-section-id], section") : el;
      if (sec) {
        var sid = sec.getAttribute && sec.getAttribute("data-section-id");
        if (sid) return '[data-section-id="' + sid + '"]';
        el = sec;
      }
    }

    if (kind === "button") {
      var btnEl = el.closest ? el.closest(".sqs-block-button-element, a, button") : el;
      if (btnEl) el = btnEl;
    }

    if (el.id && el.id.indexOf("yui_") !== 0 && el.id.indexOf("spk-") !== 0) {
      return "#" + el.id;
    }
    var selfBid = el.getAttribute && el.getAttribute("data-block-id");
    if (selfBid) return '[data-block-id="' + selfBid + '"]';

    var blk = el.closest ? el.closest("[data-block-id], .sqs-block[id^='block-']") : null;
    if (blk) {
      var bId = blk.getAttribute("data-block-id");
      var bRoot = bId ? '[data-block-id="' + bId + '"]' : "#" + blk.id;
      if (kind === "button") return bRoot + " .sqs-block-button-element";
      var t = el.tagName.toLowerCase();
      if (/^h[1-6]$/.test(t) || t === "p") return bRoot + " " + t;
      return bRoot;
    }

    var parts = [];
    var cur = el;
    var depth = 0;
    while (cur && cur !== document.body && depth < 4) {
      if (cur.id && cur.id.indexOf("yui_") !== 0) {
        parts.unshift("#" + cur.id);
        break;
      }
      var cSid = cur.getAttribute && cur.getAttribute("data-section-id");
      if (cSid) { parts.unshift('[data-section-id="' + cSid + '"]'); break; }
      var seg = cur.tagName.toLowerCase();
      var cls = Array.prototype.slice.call(cur.classList || []).filter(function (c) {
        return c && c.indexOf("yui_") !== 0 && c.indexOf("spk-") !== 0;
      });
      if (cls.length) seg += "." + cls[0];
      if (cur.parentElement) {
        var sibs = Array.prototype.filter.call(cur.parentElement.children, function (c) {
          return c.tagName === cur.tagName && (!cls.length || c.classList.contains(cls[0]));
        });
        if (sibs.length > 1) seg += ":nth-of-type(" + (sibs.indexOf(cur) + 1) + ")";
      }
      parts.unshift(seg);
      cur = cur.parentElement;
      depth++;
    }
    return parts.join(" > ");
  }

  function compressUploadedImage(file, maxW, callback) {
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        var w = img.width || 400;
        var h = img.height || 400;
        if (w > maxW) {
          h = Math.round((h * maxW) / w);
          w = maxW;
        }
        var canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        var isPng = file.type === "image/png" || file.type === "image/webp" || file.type === "image/svg+xml";
        callback(canvas.toDataURL(isPng ? "image/png" : "image/jpeg", 0.82));
      };
      img.onerror = function () {
        callback(ev.target && ev.target.result ? String(ev.target.result) : "");
      };
      img.src = ev.target && ev.target.result ? String(ev.target.result) : "";
    };
    reader.readAsDataURL(file);
  }

  function initSpark() {
    if (!document.head || !document.body) return;

    if (!document.getElementById("spark-ui-css")) {
      var st = document.createElement("style");
      st.id = "spark-ui-css";
      st.textContent = UI_CSS;
      document.head.appendChild(st);
    }

    var data = defaultData();
    /* ---- v9: code ke andar wali (embedded) settings pehle lagao ---- */
    if (typeof window.KNOWMEBOSS_EMBEDDED === "object" && window.KNOWMEBOSS_EMBEDDED) {
      var embDef = defaultData();
      data.primaryBtn = Object.assign(embDef.primaryBtn, window.KNOWMEBOSS_EMBEDDED.primaryBtn || {});
      data.nav = Object.assign(embDef.nav, window.KNOWMEBOSS_EMBEDDED.nav || {});
      data.marquee = Object.assign(embDef.marquee, window.KNOWMEBOSS_EMBEDDED.marquee || {});
      data.reviewsWidget = Object.assign(defaultReviewsConfig(), window.KNOWMEBOSS_EMBEDDED.reviewsWidget || {});
      data.tabsWidget = Object.assign(defaultTabsConfig(), window.KNOWMEBOSS_EMBEDDED.tabsWidget || {});
      data.elements = window.KNOWMEBOSS_EMBEDDED.elements || {};
    }
    try {
      var saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && typeof saved === "object") {
        data.primaryBtn = Object.assign(data.primaryBtn, saved.primaryBtn || {});
        data.nav = Object.assign(data.nav, saved.nav || {});
        data.marquee = Object.assign(data.marquee, saved.marquee || {});
        data.reviewsWidget = Object.assign(data.reviewsWidget, saved.reviewsWidget || {});
        data.tabsWidget = Object.assign(data.tabsWidget, saved.tabsWidget || {});
        data.elements = saved.elements || {};
      }
    } catch (e) {}

    var liveStyle = document.getElementById("spark-live-css");
    if (!liveStyle) {
      liveStyle = document.createElement("style");
      liveStyle.id = "spark-live-css";
      document.head.appendChild(liveStyle);
    }

    var saveTimer = null;
    function scheduleStorageSave() {
      if (!isEditorOrAdmin()) return;
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {}
      }, 300);
    }

    function applyAndSave() {
      var css = compileAllCss(data);
      if (liveStyle.textContent !== css) {
        liveStyle.textContent = css;
      }
      renderMarqueeDom(data);
      scheduleStorageSave();
      return css;
    }

    /* ---- v8 helpers: published settings merge + GitHub publish ---- */
    function mergeSettings(src) {
      if (!src || typeof src !== "object") return;
      var d = defaultData();
      data.primaryBtn = Object.assign(d.primaryBtn, src.primaryBtn || {});
      data.nav = Object.assign(d.nav, src.nav || {});
      data.marquee = Object.assign(d.marquee, src.marquee || {});
      data.reviewsWidget = Object.assign(defaultReviewsConfig(), src.reviewsWidget || {});
      data.tabsWidget = Object.assign(defaultTabsConfig(), src.tabsWidget || {});
      data.elements = src.elements || {};
    }

    function loadPubCfg() {
      var cfg = { owner: "", repo: "", branch: "main", path: "knowme/settings.json", token: "" };
      try {
        var raw = JSON.parse(window.localStorage.getItem(PUBLISH_STORE_KEY) || "null");
        if (raw && typeof raw === "object") cfg = Object.assign(cfg, raw);
      } catch (e) {}
      return cfg;
    }

    function savePubCfg(cfg) {
      try { window.localStorage.setItem(PUBLISH_STORE_KEY, JSON.stringify(cfg)); } catch (e) {}
    }

    function b64utf8(str) {
      return btoa(unescape(encodeURIComponent(str)));
    }

    function ghPublishFile(cfg, filePath, text, msg) {
      var api = "https://api.github.com/repos/" + encodeURIComponent(cfg.owner) + "/" + encodeURIComponent(cfg.repo) + "/contents/" + filePath.split("/").map(encodeURIComponent).join("/");
      var headers = { "Authorization": "Bearer " + cfg.token, "Accept": "application/vnd.github+json", "Content-Type": "application/json" };
      return fetch(api + "?ref=" + encodeURIComponent(cfg.branch || "main"), { headers: headers })
        .then(function (r) { return r.ok ? r.json() : null; })
        .catch(function () { return null; })
        .then(function (existing) {
          var body = { message: msg, content: b64utf8(text), branch: cfg.branch || "main" };
          if (existing && existing.sha) body.sha = existing.sha;
          return fetch(api, { method: "PUT", headers: headers, body: JSON.stringify(body) });
        })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) {
            if (!r.ok) throw new Error((j && j.message) || ("GitHub error " + r.status));
            return j;
          });
        });
    }
    applyAndSave();

    var ui = {
      open: false,
      picking: true,
      tab: "blocks",
      el: null,
      kind: "",
      sel: "",
      activeEmbedHost: null
    };

    var hoverBox = document.createElement("div");
    hoverBox.className = "spk-hover";
    var hoverTag = document.createElement("span");
    hoverTag.className = "spk-hover-tag";
    hoverBox.appendChild(hoverTag);

    var selBox = document.createElement("div");
    selBox.className = "spk-sel";

    var launcher = document.createElement("button");
    launcher.type = "button";
    launcher.className = "spk-launcher";
    launcher.innerHTML = '<span class="spk-bolt">&#9889;</span><span>ORYNE</span>';

    var panel = document.createElement("aside");
    panel.className = "spk-panel";
    panel.innerHTML = [
      '<div class="spk-head">',
      '  <div class="spk-brand"><span class="spk-bolt">&#9889;</span><span>ORYNE</span></div>',
      '  <div class="spk-head-btns">',
      '    <button type="button" class="spk-sm is-on" data-spk-pick>Pick: ON</button>',
      '    <button type="button" class="spk-sm" data-spk-close>Close</button>',
      '  </div>',
      '</div>',
      '<div class="spk-target-bar" data-spk-target>Click any Image, Section, Button, Text, or Custom Block</div>',
      '<div class="spk-tabs">',
      '  <button type="button" class="spk-tab is-active" data-spk-tab="blocks">Blocks</button>',
      '  <button type="button" class="spk-tab" data-spk-tab="shadows">Img/Ovr</button>',
      '  <button type="button" class="spk-tab" data-spk-tab="buttons">Buttons</button>',
      '  <button type="button" class="spk-tab" data-spk-tab="text">Text</button>',
      '  <button type="button" class="spk-tab" data-spk-tab="section">Section</button>',
      '  <button type="button" class="spk-tab" data-spk-tab="nav">Header</button>',
      '</div>',
      '<div class="spk-body" data-spk-body></div>',
      '<div class="spk-foot">',
      '  <button type="button" class="spk-primary" style="background:linear-gradient(135deg,#16a34a,#0ea5e9);" data-spk-fullcode>Final Code Copy Karo \u2014 Footer Ke Liye (Sab Se Asan)</button>',
      '  <button type="button" class="spk-primary" data-spk-copy>Copy Global CSS for Squarespace</button>',
      '  <p class="spk-note">Asan tareeqa: design ke baad Final Code wala button dabayein, Footer mein purana code hata kar naya paste kar dein \u2014 visitors ko foran naya design milega, Custom CSS ki zaroorat nahi.</p>',
      '</div>'
    ].join("");

    var modalBackdrop = document.createElement("div");
    modalBackdrop.className = "spk-modal-backdrop";
    modalBackdrop.innerHTML = [
      '<div class="spk-modal">',
      '  <div class="spk-modal-head">',
      '    <div class="spk-brand"><span class="spk-bolt">&#9889;</span><span data-spk-modal-title>Block Customizer Window</span></div>',
      '    <button type="button" class="spk-sm" data-spk-modal-close>Close Window</button>',
      '  </div>',
      '  <div class="spk-modal-body">',
      '    <div class="spk-modal-left" data-spk-modal-controls></div>',
      '    <div class="spk-modal-right">',
      '      <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#64748b;">Live Interactive Preview</div>',
      '      <div class="spk-preview-card" data-spk-modal-preview></div>',
      '      <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#64748b;">Standalone Embed Code (Paste in Squarespace Code Block)</div>',
      '      <textarea class="spk-textarea" style="height:110px;" readonly data-spk-modal-code></textarea>',
      '    </div>',
      '  </div>',
      '  <div class="spk-modal-foot">',
      '    <span style="font-size:11.5px;color:#475569;">Independent Code Block: Remove main plugin anytime &mdash; block keeps working!</span>',
      '    <div style="display:flex;gap:8px;">',
      '      <button type="button" class="spk-add-btn" style="width:auto;padding:9px 14px;" data-spk-modal-apply-live>Update Selected Block on Page</button>',
      '      <button type="button" class="spk-primary" style="width:auto;padding:9px 18px;" data-spk-modal-copy>Copy Block Code</button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join("");

    document.body.appendChild(hoverBox);
    document.body.appendChild(selBox);
    document.body.appendChild(launcher);
    document.body.appendChild(panel);
    document.body.appendChild(modalBackdrop);

    var pickBtn = panel.querySelector("[data-spk-pick]");
    var targetLabel = panel.querySelector("[data-spk-target]");
    var bodyEl = panel.querySelector("[data-spk-body]");
    var copyBtn = panel.querySelector("[data-spk-copy]");

    var modalTitle = modalBackdrop.querySelector("[data-spk-modal-title]");
    var modalControls = modalBackdrop.querySelector("[data-spk-modal-controls]");
    var modalPreview = modalBackdrop.querySelector("[data-spk-modal-preview]");
    var modalCode = modalBackdrop.querySelector("[data-spk-modal-code]");
    var modalCopyBtn = modalBackdrop.querySelector("[data-spk-modal-copy]");
    var modalApplyBtn = modalBackdrop.querySelector("[data-spk-modal-apply-live]");

    function openBlockStudioModal(widgetType, existingHostEl) {
      ui.activeEmbedHost = existingHostEl || null;
      modalApplyBtn.style.display = ui.activeEmbedHost ? "inline-block" : "none";

      if (existingHostEl) {
        var cfgScript = existingHostEl.querySelector(".spk-widget-config");
        if (cfgScript) {
          try {
            var parsedCfg = JSON.parse(cfgScript.textContent || "{}");
            if (widgetType === "google-reviews") {
              data.reviewsWidget = Object.assign(defaultReviewsConfig(), parsedCfg);
            } else if (widgetType === "vertical-tabs") {
              data.tabsWidget = Object.assign(defaultTabsConfig(), parsedCfg);
            }
          } catch (e) {}
        }
      }

      modalBackdrop.style.display = "flex";
      if (widgetType === "google-reviews") {
        modalTitle.textContent = "Google Reviews Block Studio";
        renderGoogleReviewsStudio();
      } else {
        modalTitle.textContent = "Vertical Tabs Block Studio";
        renderVerticalTabsStudio();
      }
    }

    modalBackdrop.querySelector("[data-spk-modal-close]").addEventListener("click", function () {
      modalBackdrop.style.display = "none";
    });

    modalCopyBtn.addEventListener("click", function () {
      var codeVal = modalCode.value || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codeVal).then(function () {
          modalCopyBtn.textContent = "Copied! Paste in Code Block";
          setTimeout(function () { modalCopyBtn.textContent = "Copy Block Code"; }, 2200);
        });
      }
    });

    modalApplyBtn.addEventListener("click", function () {
      if (!ui.activeEmbedHost) return;
      var newHtml = modalCode.value || "";
      var tmp = document.createElement("div");
      tmp.innerHTML = newHtml;
      var replacement = tmp.firstElementChild;
      if (replacement && ui.activeEmbedHost.parentNode) {
        ui.activeEmbedHost.parentNode.replaceChild(replacement, ui.activeEmbedHost);
        ui.activeEmbedHost = replacement;
        hydrateStandaloneWidgets();
        modalApplyBtn.textContent = "Updated on Page!";
        setTimeout(function () { modalApplyBtn.textContent = "Update Selected Block on Page"; }, 1800);
      }
    });

    function renderGoogleReviewsStudio() {
      var cfg = data.reviewsWidget;

      function refreshPreview() {
        modalPreview.innerHTML = renderGoogleReviewsPreviewHtml(cfg);
        modalCode.value = buildGoogleReviewsStandaloneCode(cfg);
        scheduleStorageSave();
      }

      var listHtml = (cfg.reviews || []).map(function (rv, idx) {
        return (
          '<div class="spk-item-row">' +
          '  <div class="spk-item-info"><strong>' + escapeHtml(rv.author) + '</strong> (' + rv.rating + '&#9733;) &mdash; ' + escapeHtml(rv.text.slice(0, 28)) + '...</div>' +
          '  <button type="button" class="spk-del-btn" data-gr-del="' + idx + '">X</button>' +
          '</div>'
        );
      }).join("");

      modalControls.innerHTML = [
        '<div class="spk-sec">1. Connect Google Account / Place</div>',
        '<div class="spk-box">',
        '  <div class="spk-field"><label>Google Place ID (Auto-Sync)</label><input type="text" placeholder="e.g. ChIJN1t_tDeuEmsRUsoyG83frY4" value="' + escapeHtml(cfg.placeId) + '" data-gr="placeId" /></div>',
        '  <div class="spk-field"><label>Google Places API Key (Optional Live Fetch)</label><input type="text" placeholder="AIzaSy..." value="' + escapeHtml(cfg.apiKey) + '" data-gr="apiKey" /></div>',
        '  <button type="button" class="spk-add-btn" data-gr-fetch style="margin-bottom:8px;">Fetch Live Reviews from Google</button>',
        '  <div style="font-size:10.5px;color:#64748b;" data-gr-status>Tip: Connect Place ID + API Key for live sync, or customize reviews manually below.</div>',
        '</div>',

        '<div class="spk-sec">2. Business Info &amp; Layout</div>',
        '<div class="spk-box">',
        '  <div class="spk-field"><label>Business Name</label><input type="text" value="' + escapeHtml(cfg.businessName) + '" data-gr="businessName" /></div>',
        '  <div class="spk-colors-2">',
        '    <div class="spk-field"><label>Rating (e.g. 4.9)</label><input type="text" value="' + escapeHtml(cfg.rating) + '" data-gr="rating" /></div>',
        '    <div class="spk-field"><label>Total Reviews</label><input type="number" value="' + Number(cfg.totalReviews || 0) + '" data-gr="totalReviews" /></div>',
        '  </div>',
        '  <div class="spk-field"><label>Write Review Button Link</label><input type="text" value="' + escapeHtml(cfg.mapsUrl) + '" data-gr="mapsUrl" /></div>',
        '  <div class="spk-colors-2">',
        '    <div class="spk-field"><label>Layout Style</label><select data-gr="layout"><option value="grid"' + (cfg.layout === "grid" ? " selected" : "") + '>Grid</option><option value="carousel"' + (cfg.layout === "carousel" ? " selected" : "") + '>Carousel Slider</option></select></div>',
        '    <div class="spk-field"><label>Columns</label><select data-gr="columns"><option value="2"' + (Number(cfg.columns) === 2 ? " selected" : "") + '>2 Cols</option><option value="3"' + (Number(cfg.columns) === 3 ? " selected" : "") + '>3 Cols</option><option value="4"' + (Number(cfg.columns) === 4 ? " selected" : "") + '>4 Cols</option></select></div>',
        '  </div>',
        '  <label class="spk-toggle"><span>Show Summary Header</span><input type="checkbox" data-gr="showHeader"' + (cfg.showHeader ? " checked" : "") + ' /></label>',
        '  <label class="spk-toggle"><span>Show Google G Badge</span><input type="checkbox" data-gr="showGoogleLogo"' + (cfg.showGoogleLogo ? " checked" : "") + ' /></label>',
        '  <label class="spk-toggle"><span>Show Write Review Button</span><input type="checkbox" data-gr="showWriteBtn"' + (cfg.showWriteBtn ? " checked" : "") + ' /></label>',
        '</div>',

        '<div class="spk-sec">3. Colors &amp; Styling</div>',
        '<div class="spk-box">',
        '  <div class="spk-colors-3" style="margin-bottom:8px;">',
        '    <div class="spk-field"><label>Section BG</label><input type="color" value="' + cfg.bgColor + '" data-gr="bgColor" /></div>',
        '    <div class="spk-field"><label>Card BG</label><input type="color" value="' + cfg.cardBg + '" data-gr="cardBg" /></div>',
        '    <div class="spk-field"><label>Text Color</label><input type="color" value="' + cfg.textColor + '" data-gr="textColor" /></div>',
        '  </div>',
        '  <div class="spk-colors-2">',
        '    <div class="spk-field"><label>Star Color</label><input type="color" value="' + cfg.starColor + '" data-gr="starColor" /></div>',
        '    <div class="spk-field"><label>Accent / Button</label><input type="color" value="' + cfg.accentColor + '" data-gr="accentColor" /></div>',
        '  </div>',
        '  <div class="spk-field"><label>Card Round Corners <span>' + cfg.cardRadius + 'px</span></label><input type="range" min="0" max="32" value="' + cfg.cardRadius + '" data-gr="cardRadius" /></div>',
        '</div>',

        '<div class="spk-sec">4. Manage Reviews (' + (cfg.reviews ? cfg.reviews.length : 0) + ')</div>',
        '<div class="spk-box">',
        '  <div class="spk-field"><label>Reviewer Name</label><input type="text" placeholder="e.g. Ali Raza" data-gr-new-name /></div>',
        '  <div class="spk-field"><label>Review Text</label><input type="text" placeholder="Amazing service..." data-gr-new-text /></div>',
        '  <button type="button" class="spk-add-btn" data-gr-add>+ Add Review Card</button>',
        '  <div class="spk-item-list">' + listHtml + '</div>',
        '</div>'
      ].join("");

      modalControls.querySelectorAll("[data-gr]").forEach(function (inp) {
        var k = inp.getAttribute("data-gr");
        var evt = inp.type === "checkbox" || inp.tagName === "SELECT" ? "change" : "input";
        inp.addEventListener(evt, function () {
          cfg[k] = inp.type === "checkbox" ? inp.checked : inp.value;
          if (inp.type === "range") {
            var sp = inp.parentElement.querySelector("label span");
            if (sp) sp.textContent = inp.value + "px";
          }
          refreshPreview();
        });
      });

      modalControls.querySelector("[data-gr-add]").addEventListener("click", function () {
        var n = modalControls.querySelector("[data-gr-new-name]").value.trim();
        var t = modalControls.querySelector("[data-gr-new-text]").value.trim();
        if (!n || !t) return;
        cfg.reviews.unshift({ author: n, date: "Just now", rating: 5, text: t });
        renderGoogleReviewsStudio();
      });

      modalControls.querySelectorAll("[data-gr-del]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          cfg.reviews.splice(Number(btn.dataset.grDel), 1);
          renderGoogleReviewsStudio();
        });
      });

      modalControls.querySelector("[data-gr-fetch]").addEventListener("click", function () {
        var stEl = modalControls.querySelector("[data-gr-status]");
        if (!cfg.placeId || !cfg.apiKey) {
          stEl.textContent = "Please enter both Place ID and Google Places API Key first.";
          stEl.style.color = "#dc2626";
          return;
        }
        stEl.textContent = "Connecting to Google Places API...";
        stEl.style.color = "#2563eb";
        fetch("https://places.googleapis.com/v1/places/" + encodeURIComponent(cfg.placeId.trim()), {
          headers: {
            "X-Goog-Api-Key": cfg.apiKey.trim(),
            "X-Goog-FieldMask": "displayName,rating,userRatingCount,reviews,googleMapsUri"
          }
        })
          .then(function (res) { return res.json(); })
          .then(function (json) {
            if (json.error) throw new Error(json.error.message || "API Error");
            if (json.displayName && json.displayName.text) cfg.businessName = json.displayName.text;
            if (json.rating) cfg.rating = String(json.rating);
            if (json.userRatingCount) cfg.totalReviews = json.userRatingCount;
            if (json.googleMapsUri) cfg.mapsUrl = json.googleMapsUri;
            if (Array.isArray(json.reviews) && json.reviews.length) {
              cfg.reviews = json.reviews.map(function (r) {
                return {
                  author: (r.authorAttribution && r.authorAttribution.displayName) || "Google User",
                  date: r.relativePublishTimeDescription || "Recently",
                  rating: r.rating || 5,
                  text: (r.text && r.text.text) || ""
                };
              });
            }
            renderGoogleReviewsStudio();
          })
          .catch(function (err) {
            stEl.textContent = "Fetch failed: " + err.message + " (Check API Key / Place ID restrictions)";
            stEl.style.color = "#dc2626";
          });
      });

      refreshPreview();
    }

    function renderVerticalTabsStudio() {
      var cfg = data.tabsWidget;
      var activePreviewIdx = 1;

      function refreshPreview() {
        modalPreview.innerHTML = renderVerticalTabsPreviewHtml(cfg, activePreviewIdx);
        modalPreview.querySelectorAll(".spk-vt-item").forEach(function (it, idx) {
          it.addEventListener("click", function () {
            activePreviewIdx = idx;
            refreshPreview();
          });
        });
        modalCode.value = buildVerticalTabsStandaloneCode(cfg);
        scheduleStorageSave();
      }

      var tabsEditorHtml = (cfg.tabs || []).map(function (tb, idx) {
        return (
          '<div class="spk-box" style="background:#fff;margin-bottom:8px;">' +
          '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
          '    <strong style="font-size:12px;">Tab #' + (idx + 1) + '</strong>' +
          (cfg.tabs.length > 1 ? '<button type="button" class="spk-del-btn" data-vt-del="' + idx + '">Remove</button>' : "") +
          '  </div>' +
          '  <div class="spk-colors-2">' +
          '    <div class="spk-field"><label>Title</label><input type="text" value="' + escapeHtml(tb.title) + '" data-vt-item="' + idx + ':title" /></div>' +
          '    <div class="spk-field"><label>Icon</label><select data-vt-item="' + idx + ':icon">' +
          '      <option value="layout"' + (tb.icon === "layout" ? " selected" : "") + '>Content Box</option>' +
          '      <option value="sparkles"' + (tb.icon === "sparkles" ? " selected" : "") + '>Magic Sparkles</option>' +
          '      <option value="dots"' + (tb.icon === "dots" ? " selected" : "") + '>Navigation Dots</option>' +
          '      <option value="bolt"' + (tb.icon === "bolt" ? " selected" : "") + '>Lightning Bolt</option>' +
          '      <option value="check"' + (tb.icon === "check" ? " selected" : "") + '>Check Circle</option>' +
          '    </select></div>' +
          '  </div>' +
          '  <div class="spk-field"><label>Description</label><textarea class="spk-inp" rows="2" data-vt-item="' + idx + ':desc">' + escapeHtml(tb.desc) + '</textarea></div>' +
          '  <div class="spk-field"><label>Tab Image URL</label><input type="text" value="' + escapeHtml(tb.image) + '" data-vt-item="' + idx + ':image" /></div>' +
          '  <div class="spk-field"><label>Or Upload Image</label><input type="file" accept="image/*" data-vt-file="' + idx + '" style="font-size:11px;width:100%;" /></div>' +
          '</div>'
        );
      }).join("");

      modalControls.innerHTML = [
        '<div class="spk-sec">1. Layout, Autoplay &amp; Typography</div>',
        '<div class="spk-box">',
        '  <div class="spk-field"><label>Tabs Position</label><select data-vt="tabPosition"><option value="left"' + (cfg.tabPosition === "left" ? " selected" : "") + '>Tabs on Left</option><option value="right"' + (cfg.tabPosition === "right" ? " selected" : "") + '>Tabs on Right</option></select></div>',
        '  <label class="spk-toggle"><span>Autoplay Tabs</span><input type="checkbox" data-vt="autoplay"' + (cfg.autoplay ? " checked" : "") + ' /></label>',
        '  <div class="spk-field"><label>Autoplay Speed <span>' + cfg.autoplaySpeed + 's</span></label><input type="range" min="2" max="15" value="' + cfg.autoplaySpeed + '" data-vt="autoplaySpeed" /></div>',
        '  <div class="spk-colors-2">',
        '    <div class="spk-field"><label>Title Size <span>' + cfg.titleSize + 'px</span></label><input type="range" min="18" max="44" value="' + cfg.titleSize + '" data-vt="titleSize" /></div>',
        '    <div class="spk-field"><label>Panel Radius <span>' + cfg.panelRadius + 'px</span></label><input type="range" min="0" max="40" value="' + cfg.panelRadius + '" data-vt="panelRadius" /></div>',
        '  </div>',
        '</div>',

        '<div class="spk-sec">2. Colors</div>',
        '<div class="spk-box">',
        '  <div class="spk-colors-3" style="margin-bottom:8px;">',
        '    <div class="spk-field"><label>Section BG</label><input type="color" value="' + cfg.bgColor + '" data-vt="bgColor" /></div>',
        '    <div class="spk-field"><label>Active Tab</label><input type="color" value="' + cfg.activeColor + '" data-vt="activeColor" /></div>',
        '    <div class="spk-field"><label>Inactive Tab</label><input type="color" value="' + cfg.inactiveColor + '" data-vt="inactiveColor" /></div>',
        '  </div>',
        '  <div class="spk-colors-3">',
        '    <div class="spk-field"><label>Desc Text</label><input type="color" value="' + cfg.textColor + '" data-vt="textColor" /></div>',
        '    <div class="spk-field"><label>Divider</label><input type="color" value="' + cfg.dividerColor + '" data-vt="dividerColor" /></div>',
        '    <div class="spk-field"><label>Image Card BG</label><input type="color" value="' + cfg.panelBg + '" data-vt="panelBg" /></div>',
        '  </div>',
        '</div>',

        '<div class="spk-sec">3. Tabs Content &amp; Images (' + cfg.tabs.length + ')</div>',
        tabsEditorHtml,
        '<button type="button" class="spk-add-btn" data-vt-add>+ Add New Tab</button>'
      ].join("");

      modalControls.querySelectorAll("[data-vt]").forEach(function (inp) {
        var k = inp.getAttribute("data-vt");
        var evt = inp.type === "checkbox" || inp.tagName === "SELECT" ? "change" : "input";
        inp.addEventListener(evt, function () {
          cfg[k] = inp.type === "checkbox" ? inp.checked : inp.value;
          if (inp.type === "range") {
            var sp = inp.parentElement.querySelector("label span");
            if (sp) sp.textContent = inp.value + (k === "autoplaySpeed" ? "s" : "px");
          }
          refreshPreview();
        });
      });

      modalControls.querySelectorAll("[data-vt-item]").forEach(function (inp) {
        var parts = inp.getAttribute("data-vt-item").split(":");
        var i = Number(parts[0]);
        var field = parts[1];
        var evt = inp.tagName === "SELECT" ? "change" : "input";
        inp.addEventListener(evt, function () {
          cfg.tabs[i][field] = inp.value;
          activePreviewIdx = i;
          refreshPreview();
        });
      });

      modalControls.querySelectorAll("[data-vt-file]").forEach(function (inp) {
        inp.addEventListener("change", function () {
          var i = Number(inp.getAttribute("data-vt-file"));
          var file = inp.files && inp.files[0];
          if (!file) return;
          compressUploadedImage(file, 850, function (dataUrl) {
            cfg.tabs[i].image = dataUrl;
            activePreviewIdx = i;
            renderVerticalTabsStudio();
          });
        });
      });

      modalControls.querySelectorAll("[data-vt-del]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          cfg.tabs.splice(Number(btn.dataset.vtDel), 1);
          renderVerticalTabsStudio();
        });
      });

      modalControls.querySelector("[data-vt-add]").addEventListener("click", function () {
        cfg.tabs.push({
          icon: "bolt",
          title: "New Feature Tab",
          desc: "Add your custom description and image for this tab item.",
          image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80"
        });
        activePreviewIdx = cfg.tabs.length - 1;
        renderVerticalTabsStudio();
      });

      refreshPreview();
    }

    function hydrateStandaloneWidgets() {
      document.querySelectorAll(".spk-gr-embed, .spk-vt-embed").forEach(function (wrap) {
        if (!wrap.querySelector(".spk-widget-edit-pill") && isEditorOrAdmin()) {
          wrap.style.position = "relative";
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "spk-widget-edit-pill";
          btn.textContent = "⚡ Customize Block";
          btn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            var wType = wrap.getAttribute("data-spk-type") || (wrap.classList.contains("spk-gr-embed") ? "google-reviews" : "vertical-tabs");
            openBlockStudioModal(wType, wrap);
          });
          wrap.appendChild(btn);
        }

        if (wrap.classList.contains("spk-vt-embed") && !wrap.__vtInit) {
          wrap.__vtInit = true;
          var cfgEl = wrap.querySelector(".spk-widget-config");
          var cfg = {};
          try { cfg = cfgEl ? JSON.parse(cfgEl.textContent) : {}; } catch (e) {}
          var items = wrap.querySelectorAll(".spk-vt-item");
          var slides = wrap.querySelectorAll(".spk-vt-slide");
          if (items.length) {
            var cur = 0, timer = null;
            var showTab = function (n) {
              cur = (n + items.length) % items.length;
              items.forEach(function (it, i) {
                var on = i === cur;
                var ttl = it.querySelector(".spk-vt-ttl");
                var desc = it.querySelector(".spk-vt-desc");
                var svg = it.querySelector("svg");
                if (ttl) ttl.style.color = on ? (cfg.activeColor || "#0f172a") : (cfg.inactiveColor || "#9ca3af");
                if (svg) svg.setAttribute("stroke", on ? (cfg.activeColor || "#0f172a") : (cfg.inactiveColor || "#9ca3af"));
                if (desc) desc.style.display = on ? "block" : "none";
              });
              slides.forEach(function (sl, i) { sl.style.display = i === cur ? "flex" : "none"; });
            };
            items.forEach(function (it, i) {
              it.addEventListener("click", function (ev) {
                if (ui.open && ui.picking) return;
                ev.stopPropagation();
                showTab(i);
                if (timer) clearInterval(timer);
                if (cfg.autoplay) timer = setInterval(function () { showTab(cur + 1); }, (Number(cfg.autoplaySpeed) || 5) * 1000);
              });
            });
            if (cfg.autoplay) {
              timer = setInterval(function () { showTab(cur + 1); }, (Number(cfg.autoplaySpeed) || 5) * 1000);
            }
          }
        }
      });
    }
    hydrateStandaloneWidgets();

    function shouldShowLauncher() {
      if (ui.open) return false;
      return !!(window.SPARK_DEMO || isEditorOrAdmin() || (window.SPARK_CONFIG && window.SPARK_CONFIG.showLauncher));
    }

    function placeBox(box, el) {
      if (!el || !document.body.contains(el)) { box.style.display = "none"; return; }
      var r = el.getBoundingClientRect();
      box.style.display = "block";
      box.style.top = r.top + "px";
      box.style.left = r.left + "px";
      box.style.width = r.width + "px";
      box.style.height = r.height + "px";
    }

    function isUiEl(el) {
      return !el || (el.closest && (el.closest(".spk-panel") || el.closest(".spk-launcher") || el.closest(".spk-mq-section") || el.closest(".spk-modal-backdrop") || el.closest(".spk-widget-edit-pill")));
    }

    function ensureEl(sel, kind) {
      data.elements[sel] = Object.assign(defaultElementRule(kind), data.elements[sel] || {});
      return data.elements[sel];
    }

    function setTab(t) {
      ui.tab = t;
      panel.querySelectorAll("[data-spk-tab]").forEach(function (b) {
        b.classList.toggle("is-active", b.dataset.spkTab === t);
      });
      renderBody();
    }

    function renderGradientControls(prefix, obj) {
      return [
        '<div class="spk-colors-3" style="margin-bottom:8px;">',
        '  <div class="spk-field"><label>Color 1</label><input type="color" value="' + obj.c1 + '" data-' + prefix + '="c1" /></div>',
        '  <div class="spk-field"><label>Color 2</label><input type="color" value="' + obj.c2 + '" data-' + prefix + '="c2" /></div>',
        '  <div class="spk-field"><label>Color 3</label><input type="color" value="' + obj.c3 + '" data-' + prefix + '="c3" /></div>',
        '</div>',
        '<label class="spk-toggle"><span>Use 3 Colors (instead of 2)</span><input type="checkbox" data-' + prefix + '="use3Colors"' + (obj.use3Colors ? " checked" : "") + ' /></label>',
        '<div class="spk-field"><label>Animation Direction</label>',
        '  <select data-' + prefix + '="direction">',
        '    <option value="90deg"' + (obj.direction === "90deg" ? " selected" : "") + '>Left to Right (&rarr;)</option>',
        '    <option value="270deg"' + (obj.direction === "270deg" ? " selected" : "") + '>Right to Left (&larr;)</option>',
        '    <option value="180deg"' + (obj.direction === "180deg" ? " selected" : "") + '>Top to Bottom (&darr;)</option>',
        '    <option value="0deg"' + (obj.direction === "0deg" ? " selected" : "") + '>Bottom to Top (&uarr;)</option>',
        '    <option value="135deg"' + (obj.direction === "135deg" ? " selected" : "") + '>Diagonal (&searr;)</option>',
        '  </select>',
        '</div>',
        '<div class="spk-field"><label>Angle Select <span>' + (obj.angle != null && obj.angle !== "" ? Number(obj.angle) : (parseInt(obj.direction, 10) || 90)) + '&deg;</span></label>',
        '  <input type="range" min="0" max="360" step="1" value="' + (obj.angle != null && obj.angle !== "" ? Number(obj.angle) : (parseInt(obj.direction, 10) || 90)) + '" data-' + prefix + '="angle" />',
        '</div>',
        '<div class="spk-field"><label>Angle Number (0-360)</label>',
        '  <input type="number" min="0" max="360" step="1" value="' + (obj.angle != null && obj.angle !== "" ? Number(obj.angle) : (parseInt(obj.direction, 10) || 90)) + '" data-' + prefix + '="angle" />',
        '</div>',
        '<div class="spk-field"><label>Animation Speed <span>' + (obj.speed || 4) + 's</span></label>',
        '  <input type="range" min="1" max="12" step="1" value="' + (obj.speed || 4) + '" data-' + prefix + '="speed" />',
        '</div>'
      ].join("");
    }

    function renderGlowControls(prefix, obj) {
      return [
        '<label class="spk-toggle"><span>Glow Effect</span><input type="checkbox" data-' + prefix + '="glowEnabled"' + (obj.glowEnabled ? " checked" : "") + ' /></label>',
        (obj.glowEnabled ? [
          '<div class="spk-colors-2" style="margin-bottom:8px;">',
          '  <div class="spk-field"><label>Glow Color (marzi ka)</label><input type="color" value="' + (obj.glowColor || "#6366f1") + '" data-' + prefix + '="glowColor" /></div>',
          '  <div class="spk-field"><label>Glow Shade (Opacity) <span>' + (obj.glowOpacity != null ? obj.glowOpacity : 80) + '%</span></label><input type="range" min="10" max="100" value="' + (obj.glowOpacity != null ? obj.glowOpacity : 80) + '" data-' + prefix + '="glowOpacity" /></div>',
          '</div>',
          '<div class="spk-field"><label>Phelao - Softness (Blur) <span>' + (obj.glowBlur || 24) + 'px</span></label><input type="range" min="0" max="80" step="1" value="' + (obj.glowBlur || 24) + '" data-' + prefix + '="glowBlur" /></div>',
          '<div class="spk-field"><label>Phelao - Size (Spread) <span>' + (obj.glowSpread || 0) + 'px</span></label><input type="range" min="0" max="40" step="1" value="' + (obj.glowSpread || 0) + '" data-' + prefix + '="glowSpread" /></div>',
          '<label class="spk-toggle"><span>Sirf Hover Par Glow Dikhao</span><input type="checkbox" data-' + prefix + '="glowHoverOnly"' + (obj.glowHoverOnly ? " checked" : "") + ' /></label>'
        ].join("") : "")
      ].join("");
    }

    function renderHoverControls(prefix, obj) {
      var fx = obj.hoverEffect || "none";
      var opts = [
        ["none", "None (Koi Effect Nahi)"],
        ["lift", "Lift Up (Upar Uthe)"],
        ["scale", "Zoom / Scale (Bara Ho)"],
        ["liftScale", "Lift + Zoom (Dono)"],
        ["glow", "Glow (Chamak)"],
        ["neon", "Neon (Border + Glow)"],
        ["shine", "Shine Sweep (Roshni Guzre)"],
        ["fill", "Color Fill (Rang Bhar Jaye)"],
        ["gradient", "Gradient Shift"],
        ["darken", "Darken (Gehra Ho)"],
        ["brighten", "Brighten (Halka / Bright)"],
        ["outline", "Outline (Andar Border)"],
        ["press", "Press (Dab Jaye)"]
      ];
      var optHtml = opts.map(function (o) {
        return '<option value="' + o[0] + '"' + (fx === o[0] ? " selected" : "") + '>' + o[1] + '</option>';
      }).join("");
      return [
        '<div class="spk-field"><label>Hover Effect Type</label>',
        '  <select data-' + prefix + '="hoverEffect">' + optHtml + '</select>',
        '</div>',
        (fx !== "none" ? [
          '<div class="spk-colors-2" style="margin-bottom:8px;">',
          '  <div class="spk-field"><label>Hover Color</label><input type="color" value="' + (obj.hoverColor || "#ec4899") + '" data-' + prefix + '="hoverColor" /></div>',
          '  <div class="spk-field"><label>Hover Text Color</label><input type="color" value="' + (obj.hoverTextColor || "#ffffff") + '" data-' + prefix + '="hoverTextColor" /></div>',
          '</div>',
          '<label class="spk-toggle"><span>Hover Par Text Color Bhi Badlo</span><input type="checkbox" data-' + prefix + '="hoverUseText"' + (obj.hoverUseText ? " checked" : "") + ' /></label>',
          '<div class="spk-field"><label>Effect Strength (Lift px / Zoom %) <span>' + (obj.hoverIntensity || 6) + 'px</span></label><input type="range" min="2" max="20" step="1" value="' + (obj.hoverIntensity || 6) + '" data-' + prefix + '="hoverIntensity" /></div>',
          '<div class="spk-field"><label>Hover Glow Phelao (Blur) <span>' + (obj.hoverGlowBlur || 32) + 'px</span></label><input type="range" min="4" max="80" step="1" value="' + (obj.hoverGlowBlur || 32) + '" data-' + prefix + '="hoverGlowBlur" /></div>'
        ].join("") : "")
      ].join("");
    }

    function bindObjInputs(prefix, obj, onAfter) {
      bodyEl.querySelectorAll("[data-" + prefix + "]").forEach(function (inp) {
        var key = inp.getAttribute("data-" + prefix);
        var evt = inp.type === "checkbox" || inp.tagName === "SELECT" ? "change" : "input";
        inp.addEventListener(evt, function () {
          obj[key] = inp.type === "checkbox" ? inp.checked : inp.value;
          if (key === "direction" && "angle" in obj) obj.angle = parseInt(obj.direction, 10) || 0;
          if (key === "angle") obj.direction = (parseInt(obj.angle, 10) || 0) + "deg";
          if (key === "secAngle") obj.secAngleNum = parseInt(obj.secAngle, 10) || 135;
          if (key === "secAngleNum") obj.secAngle = (parseInt(obj.secAngleNum, 10) || 0) + "deg";
          if (inp.type === "range") {
            var sp = inp.parentElement.querySelector("label span");
            if (sp) sp.textContent = inp.value + (key === "speed" || key === "tgSpeed" ? "s" : key === "tgAngle" || key === "angle" || key === "secAngleNum" ? "°" : (key.indexOf("Opacity") !== -1 || key === "overlaySpread" ? "%" : "px"));
          }
          applyAndSave();
          if (onAfter) onAfter(key);
        });
      });
    }

    function renderBody() {
      if (ui.tab === "blocks") {
        bodyEl.innerHTML = [
          '<div class="spk-sec">Custom Standalone Blocks (KNOWME BOSS Style)</div>',
          '<div class="spk-box">',
          '  <div style="font-weight:700;font-size:13px;margin-bottom:4px;">&#11088; Google Reviews Block</div>',
          '  <p style="font-size:11.5px;color:#475569;margin:0 0 9px;line-height:1.45;">Apna Google account / Place ID connect karein, reviews customize karein aur Code Block mein paste karein.</p>',
          '  <button type="button" class="spk-primary" data-open-gr>Open Google Reviews Window</button>',
          '</div>',
          '<div class="spk-box">',
          '  <div style="font-weight:700;font-size:13px;margin-bottom:4px;">&#9889; Vertical Tabs Block</div>',
          '  <p style="font-size:11.5px;color:#475569;margin:0 0 9px;line-height:1.45;">Interactive vertical tabs with icons, images, autoplay aur custom colors &mdash; standalone Code Block ke sath.</p>',
          '  <button type="button" class="spk-primary" data-open-vt>Open Vertical Tabs Window</button>',
          '</div>',
          '<div class="spk-box" style="background:#eef2ff;border-color:#c7d2fe;">',
          '  <div style="font-weight:700;font-size:11.5px;color:#3730a3;margin-bottom:4px;">100% Independent Code Blocks</div>',
          '  <p style="font-size:11px;color:#4338ca;margin:0;line-height:1.45;">In blocks ka code standalone hai. Agar aap Footer Code Injection se KNOWME BOSS plugin remove bhi kar dein, tab bhi yeh blocks site par chalte rahenge &mdash; aur jab plugin on ho to block par click karke dobara edit kar sakte hain.</p>',
          '</div>'
        ].join("");

        bodyEl.querySelector("[data-open-gr]").addEventListener("click", function () {
          openBlockStudioModal("google-reviews", null);
        });
        bodyEl.querySelector("[data-open-vt]").addEventListener("click", function () {
          openBlockStudioModal("vertical-tabs", null);
        });
        return;
      }

      if (ui.tab === "buttons") {
        var pb = data.primaryBtn;
        var html =
          '<div class="spk-sec">Primary Buttons (All Site)</div>' +
          '<div class="spk-box">' +
          '<label class="spk-toggle"><span>Animated Gradient</span><input type="checkbox" data-pb="gradEnabled"' + (pb.gradEnabled ? " checked" : "") + ' /></label>' +
          (pb.gradEnabled ? renderGradientControls("pb", pb) : "") +
          '</div>' +
          '<div class="spk-box">' +
          '<label class="spk-toggle"><span>3D Button Shadow</span><input type="checkbox" data-pb="shadow3dEnabled"' + (pb.shadow3dEnabled ? " checked" : "") + ' /></label>' +
          (pb.shadow3dEnabled
            ? '<div class="spk-field"><label>3D Shadow Color</label><input type="color" value="' + pb.shadow3dColor + '" data-pb="shadow3dColor" /></div>' +
              '<div class="spk-field"><label>3D Depth <span>' + pb.shadow3dSize + 'px</span></label><input type="range" min="2" max="12" value="' + pb.shadow3dSize + '" data-pb="shadow3dSize" /></div>'
            : "") +
          '</div>' +
          '<div class="spk-sec">Button Glow Effect (All Site)</div>' +
          '<div class="spk-box">' + renderGlowControls("pb", pb) + '</div>' +
          '<div class="spk-sec">Button Hover Effects (All Site)</div>' +
          '<div class="spk-box">' + renderHoverControls("pb", pb) + '</div>';

        if (ui.sel && ui.kind === "button") {
          var br = ensureEl(ui.sel, "button");
          html +=
            '<div class="spk-sec">Selected Button Only</div>' +
            '<div class="spk-box">' +
            '<label class="spk-toggle"><span>3D Shadow (Selected)</span><input type="checkbox" data-sb="shadow3dEnabled"' + (br.shadow3dEnabled ? " checked" : "") + ' /></label>' +
            (br.shadow3dEnabled
              ? '<div class="spk-field"><label>3D Shadow Color</label><input type="color" value="' + br.shadow3dColor + '" data-sb="shadow3dColor" /></div>' +
                '<div class="spk-field"><label>3D Depth <span>' + br.shadow3dSize + 'px</span></label><input type="range" min="2" max="12" value="' + br.shadow3dSize + '" data-sb="shadow3dSize" /></div>'
              : "") +
            '<label class="spk-toggle"><span>Animated Gradient (Selected)</span><input type="checkbox" data-sb="gradEnabled"' + (br.gradEnabled ? " checked" : "") + ' /></label>' +
            (br.gradEnabled ? renderGradientControls("sb", br) : "") +
            '<div class="spk-field"><label>Round Corners <span>' + (br.radius || 0) + 'px</span></label><input type="range" min="0" max="50" value="' + (br.radius || 0) + '" data-sb="radius" /></div>' +
            '</div>' +
            '<div class="spk-sec">Glow + Hover (Selected Button)</div>' +
            '<div class="spk-box">' + renderGlowControls("sb", br) + '</div>' +
            '<div class="spk-box">' + renderHoverControls("sb", br) + '</div>';
        }

        bodyEl.innerHTML = html;
        bindObjInputs("pb", pb, function (k) {
          if (k === "gradEnabled" || k === "shadow3dEnabled" || k === "glowEnabled" || k === "glowHoverOnly" || k === "hoverEffect" || k === "hoverUseText") renderBody();
        });
        if (ui.sel && ui.kind === "button") {
          var brRef = ensureEl(ui.sel, "button");
          bindObjInputs("sb", brRef, function (k) {
            if (k === "gradEnabled" || k === "shadow3dEnabled" || k === "glowEnabled" || k === "glowHoverOnly" || k === "hoverEffect" || k === "hoverUseText") renderBody();
          });
        }
        return;
      }

      if (ui.tab === "shadows") {
        if (!ui.sel) {
          bodyEl.innerHTML = '<div class="spk-box" style="text-align:center;color:#475569;font-size:12px;line-height:1.6;">Page par kisi bhi <strong>Hero Section, Image, Card, ya Text</strong> par click karein &mdash; phir <strong>Color Overlay</strong> ya shadow lagayein.</div>';
          return;
        }
        var sr = ensureEl(ui.sel, ui.kind);
        var isText = sr.kind === "text";
        var isImg = sr.kind === "image";
        var canOverlay = sr.kind === "image" || sr.kind === "section" || sr.kind === "box";

        var overlayHtml = "";
        if (canOverlay) {
          overlayHtml =
            '<div class="spk-sec">Image / Hero Color Overlay</div>' +
            '<div class="spk-box">' +
            '<label class="spk-toggle"><span>Enable Color Overlay</span><input type="checkbox" data-sh="overlayEnabled"' + (sr.overlayEnabled ? " checked" : "") + ' /></label>' +
            (sr.overlayEnabled
              ? '<div class="spk-colors-2" style="margin-bottom:8px;">' +
                '  <div class="spk-field"><label>Overlay Color 1</label><input type="color" value="' + sr.overlayColor + '" data-sh="overlayColor" /></div>' +
                '  <div class="spk-field"><label>Overlay Color 2</label><input type="color" value="' + sr.overlayColor2 + '" data-sh="overlayColor2" /></div>' +
                '</div>' +
                '<label class="spk-toggle"><span>Use 2-Color Gradient Overlay</span><input type="checkbox" data-sh="overlayUse2"' + (sr.overlayUse2 ? " checked" : "") + ' /></label>' +
                '<div class="spk-field"><label>Side / Direction</label><select data-sh="overlayDir">' +
                '  <option value="left"' + (sr.overlayDir === "left" ? " selected" : "") + '>From Left (&rarr;)</option>' +
                '  <option value="right"' + (sr.overlayDir === "right" ? " selected" : "") + '>From Right (&larr;)</option>' +
                '  <option value="top"' + (sr.overlayDir === "top" ? " selected" : "") + '>From Top (&darr;)</option>' +
                '  <option value="bottom"' + (sr.overlayDir === "bottom" ? " selected" : "") + '>From Bottom (&uarr;)</option>' +
                '  <option value="center"' + (sr.overlayDir === "center" ? " selected" : "") + '>From Center (Radial)</option>' +
                '  <option value="solid"' + (sr.overlayDir === "solid" ? " selected" : "") + '>Full Image Cover</option>' +
                '</select></div>' +
                '<div class="spk-field"><label>Phelao (Spread) <span>' + (sr.overlaySpread || 65) + '%</span></label><input type="range" min="15" max="100" value="' + (sr.overlaySpread || 65) + '" data-sh="overlaySpread" /></div>' +
                '<div class="spk-field"><label>Color Opacity <span>' + (sr.overlayOpacity || 55) + '%</span></label><input type="range" min="10" max="100" value="' + (sr.overlayOpacity || 55) + '" data-sh="overlayOpacity" /></div>'
              : "") +
            '</div>';
        }

        var sHtml =
          overlayHtml +
          '<div class="spk-sec">Custom Shadow (' + sr.kind.toUpperCase() + ')</div>' +
          '<div class="spk-box">' +
          '<label class="spk-toggle"><span>Enable Shadow</span><input type="checkbox" data-sh="shadowEnabled"' + (sr.shadowEnabled ? " checked" : "") + ' /></label>' +
          '<div class="spk-colors-2" style="margin-bottom:8px;">' +
          '  <div class="spk-field"><label>Shadow Color</label><input type="color" value="' + sr.shadowColor + '" data-sh="shadowColor" /></div>' +
          '  <div class="spk-field"><label>Opacity <span>' + sr.shadowOpacity + '%</span></label><input type="range" min="5" max="100" value="' + sr.shadowOpacity + '" data-sh="shadowOpacity" /></div>' +
          '</div>' +
          '<div class="spk-field"><label>Softness (Blur) <span>' + sr.shadowBlur + 'px</span></label><input type="range" min="0" max="80" value="' + sr.shadowBlur + '" data-sh="shadowBlur" /></div>' +
          (!isText
            ? '<div class="spk-field"><label>Phelao (Spread) <span>' + sr.shadowSpread + 'px</span></label><input type="range" min="-20" max="40" value="' + sr.shadowSpread + '" data-sh="shadowSpread" /></div>'
            : "") +
          '<div class="spk-dir-grid">' +
          '  <button type="button" class="spk-dir-btn" data-dir="0,-16">Top</button>' +
          '  <button type="button" class="spk-dir-btn" data-dir="0,16">Bottom</button>' +
          '  <button type="button" class="spk-dir-btn" data-dir="-16,0">Left</button>' +
          '  <button type="button" class="spk-dir-btn" data-dir="16,0">Right</button>' +
          '  <button type="button" class="spk-dir-btn" data-dir="0,0">Center</button>' +
          '</div>' +
          '<div class="spk-field"><label>Left &harr; Right <span>' + sr.shadowX + 'px</span></label><input type="range" min="-40" max="40" value="' + sr.shadowX + '" data-sh="shadowX" /></div>' +
          '<div class="spk-field"><label>Up &harr; Down <span>' + sr.shadowY + 'px</span></label><input type="range" min="-40" max="40" value="' + sr.shadowY + '" data-sh="shadowY" /></div>' +
          (isImg
            ? '<div class="spk-field"><label>Image Round Corners <span>' + (sr.radius || 0) + 'px</span></label><input type="range" min="0" max="60" value="' + (sr.radius || 0) + '" data-sh="radius" /></div>' +
              '<label class="spk-toggle"><span>Shape / PNG Follow Shadow</span><input type="checkbox" data-sh="shadowUseDrop"' + (sr.shadowUseDrop ? " checked" : "") + ' /></label>'
            : "") +
          '</div>' +
          '<button type="button" class="spk-clear" data-spk-clear-el>Clear Effects on This Element</button>';

        bodyEl.innerHTML = sHtml;
        bindObjInputs("sh", sr, function (k) {
          if (k === "overlayEnabled" || k === "overlayUse2") renderBody();
          placeBox(selBox, ui.el);
        });
        bodyEl.querySelectorAll("[data-dir]").forEach(function (db) {
          db.addEventListener("click", function () {
            var xy = db.dataset.dir.split(",");
            sr.shadowX = Number(xy[0]);
            sr.shadowY = Number(xy[1]);
            sr.shadowEnabled = true;
            applyAndSave();
            renderBody();
          });
        });
        bodyEl.querySelector("[data-spk-clear-el]").addEventListener("click", function () {
          delete data.elements[ui.sel];
          applyAndSave();
          renderBody();
        });
        return;
      }

      if (ui.tab === "text") {
        if (!ui.sel) {
          bodyEl.innerHTML = '<div class="spk-box" style="text-align:center;color:#475569;font-size:12px;line-height:1.6;">Page par kisi bhi <strong>Heading ya Paragraph</strong> par click karein &mdash; phir us par gradient (2/3 color, apna angle) ya <strong>Image Inside Text</strong> lagayein.</div>';
          return;
        }
        var tr = ensureEl(ui.sel, "text");
        tr.kind = "text";

        var tEl = ui.el && ui.el.closest ? ui.el.closest("h1,h2,h3,h4,h5,h6,p") : null;
        var tgTagName = tEl ? tEl.tagName.toLowerCase() : "";
        tr.tgTag = tgTagName;
        var tgLabel = !tgTagName ? "" : (tgTagName === "p" ? "Paragraphs" : "Heading " + tgTagName.charAt(1));

        var imgPresetsHtml = Object.keys(TEXT_IMG_PRESETS).map(function (pk) {
          var tp = TEXT_IMG_PRESETS[pk];
          var on = tr.txtImgEnabled && !tr.txtImgUrl && tr.txtImgPreset === pk;
          return '<button type="button" class="spk-preset' + (on ? " is-on" : "") + '" data-tx-img-p="' + pk + '"><span class="spk-swatch" style="background-image:url(&quot;' + tp.url + '&quot;);background-size:cover;"></span><span>' + tp.name + '</span></button>';
        }).join("");

        var tgHtml =
          '<div class="spk-sec">Text Gradient (Simple)</div>' +
          '<div class="spk-box">' +
          '<label class="spk-toggle"><span>Enable Gradient</span><input type="checkbox" data-tx="tgEnabled"' + (tr.tgEnabled ? " checked" : "") + ' /></label>' +
          (tr.tgEnabled
            ? '<div class="spk-colors-3" style="margin-bottom:8px;">' +
              '  <div class="spk-field"><label>Color 1</label><input type="color" value="' + tr.tgC1 + '" data-tx="tgC1" /></div>' +
              '  <div class="spk-field"><label>Color 2</label><input type="color" value="' + tr.tgC2 + '" data-tx="tgC2" /></div>' +
              (tr.tgUse3 ? '<div class="spk-field"><label>Color 3</label><input type="color" value="' + tr.tgC3 + '" data-tx="tgC3" /></div>' : '<div></div>') +
              '</div>' +
              '<label class="spk-toggle"><span>3 Colors Use Karein</span><input type="checkbox" data-tx="tgUse3"' + (tr.tgUse3 ? " checked" : "") + ' /></label>' +
              '<div class="spk-field"><label>Angle <span>' + tr.tgAngle + '°</span></label><input type="range" min="0" max="360" step="1" value="' + tr.tgAngle + '" data-tx="tgAngle" /></div>' +
              '<div class="spk-dir-grid" style="grid-template-columns:repeat(4,1fr);">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<button type="button" class="spk-dir-btn" data-tg-angle="' + a + '">' + a + '°</button>'; }).join("") + '</div>' +
              '<label class="spk-toggle"><span>Gradient Animate Karein</span><input type="checkbox" data-tx="tgAnimate"' + (tr.tgAnimate ? " checked" : "") + ' /></label>' +
              (tr.tgAnimate ? '<div class="spk-field"><label>Speed <span>' + tr.tgSpeed + 's</span></label><input type="range" min="1" max="15" value="' + tr.tgSpeed + '" data-tx="tgSpeed" /></div>' : "") +
              (tgTagName
                ? '<div class="spk-field"><label>Kahan Apply Karein?</label><select data-tx="tgScope">' +
                  '  <option value="one"' + (tr.tgScope === "one" ? " selected" : "") + '>Sirf ye ek (selected)</option>' +
                  '  <option value="all"' + (tr.tgScope === "all" ? " selected" : "") + '>Saare ' + tgLabel + ' par</option>' +
                  '</select></div>'
                : '')
            : "") +
          '</div>';

        bodyEl.innerHTML =
          tgHtml +
          '<div class="spk-sec">Image Inside Text (Heading Fill)</div>' +
          '<div class="spk-box">' +
          '<label class="spk-toggle"><span>Use Image Instead of Color</span><input type="checkbox" data-tx="txtImgEnabled"' + (tr.txtImgEnabled ? " checked" : "") + ' /></label>' +
          (tr.txtImgEnabled
            ? '<div class="spk-grid" style="margin-bottom:8px;">' + imgPresetsHtml + '</div>' +
              '<div class="spk-field"><label>Image URL Paste Karein</label><input type="text" placeholder="https://.../your-image.jpg" value="' + (tr.txtImgUrl || "").replace(/"/g, "&quot;") + '" data-tx="txtImgUrl" /></div>' +
              '<div class="spk-field"><label>Ya Computer se Image Chunein</label><input type="file" accept="image/*" data-tx-file style="font-size:11px;width:100%;" /></div>' +
              '<div class="spk-field"><label>Image Position</label><select data-tx="txtImgPos">' +
              '  <option value="center"' + (tr.txtImgPos === "center" ? " selected" : "") + '>Center</option>' +
              '  <option value="top"' + (tr.txtImgPos === "top" ? " selected" : "") + '>Top</option>' +
              '  <option value="bottom"' + (tr.txtImgPos === "bottom" ? " selected" : "") + '>Bottom</option>' +
              '  <option value="left"' + (tr.txtImgPos === "left" ? " selected" : "") + '>Left</option>' +
              '  <option value="right"' + (tr.txtImgPos === "right" ? " selected" : "") + '>Right</option>' +
              '</select></div>' +
              '<label class="spk-toggle"><span>Animate Image Pan</span><input type="checkbox" data-tx="txtImgAnimate"' + (tr.txtImgAnimate ? " checked" : "") + ' /></label>'
            : "") +
          '</div>' +
          '<button type="button" class="spk-clear" data-spk-clear-el>Clear Text Styles</button>';

        bindObjInputs("tx", tr, function (k) {
          if (k === "tgEnabled" && tr.tgEnabled) { tr.txtImgEnabled = false; tr.gradEnabled = false; applyAndSave(); }
          if (k === "txtImgEnabled" && tr.txtImgEnabled) { tr.tgEnabled = false; tr.gradEnabled = false; applyAndSave(); }
          if (k === "tgEnabled" || k === "tgUse3" || k === "tgAnimate" || k === "txtImgEnabled") renderBody();
        });

        bodyEl.querySelectorAll("[data-tg-angle]").forEach(function (ab) {
          ab.addEventListener("click", function () {
            tr.tgAngle = Number(ab.dataset.tgAngle);
            tr.tgEnabled = true;
            applyAndSave();
            renderBody();
          });
        });

        bodyEl.querySelectorAll("[data-tx-img-p]").forEach(function (pbBtn) {
          pbBtn.addEventListener("click", function () {
            tr.txtImgPreset = pbBtn.dataset.txImgP;
            tr.txtImgUrl = "";
            tr.txtImgEnabled = true;
            tr.tgEnabled = false;
            tr.gradEnabled = false;
            applyAndSave();
            renderBody();
          });
        });

        var fileInp = bodyEl.querySelector("[data-tx-file]");
        if (fileInp) {
          fileInp.addEventListener("change", function () {
            var file = fileInp.files && fileInp.files[0];
            if (!file) return;
            compressUploadedImage(file, 700, function (dataUrl) {
              tr.txtImgUrl = dataUrl;
              tr.txtImgEnabled = true;
              tr.tgEnabled = false;
              tr.gradEnabled = false;
              applyAndSave();
              renderBody();
            });
          });
        }

        bodyEl.querySelector("[data-spk-clear-el]").addEventListener("click", function () {
          delete data.elements[ui.sel];
          applyAndSave();
          renderBody();
        });
        return;
      }

      if (ui.tab === "section") {
        var activeEl = ui.el;
        var activeSec = activeEl && activeEl.closest ? activeEl.closest("[data-section-id], .page-section, section") : null;
        if (!activeSec) activeSec = document.querySelector("[data-section-id], .page-section, section:not(.spk-mq-section)");

        var mode = ui.secTabMode || (ui.kind === "box" ? "glass" : "section");
        var switchHtml =
          '<div class="spk-colors-3" style="margin-bottom:10px;">' +
          '  <button type="button" class="spk-sm' + (mode === "section" ? " is-on" : "") + '" style="padding:8px 4px;color:#0f172a;background:' + (mode === "section" ? "#6366f1;color:#fff" : "#e2e8f0") + ';" data-sec-mode="section">Section BG</button>' +
          '  <button type="button" class="spk-sm' + (mode === "marquee" ? " is-on" : "") + '" style="padding:8px 4px;color:#0f172a;background:' + (mode === "marquee" ? "#6366f1;color:#fff" : "#e2e8f0") + ';" data-sec-mode="marquee">Logo Slider</button>' +
          '  <button type="button" class="spk-sm' + (mode === "glass" ? " is-on" : "") + '" style="padding:8px 4px;color:#0f172a;background:' + (mode === "glass" ? "#6366f1;color:#fff" : "#e2e8f0") + ';" data-sec-mode="glass">Card Glass</button>' +
          '</div>';

        if (mode === "marquee") {
          var mq = data.marquee;
          if (activeSec && !mq.targetSec) mq.targetSec = resolveTargetSelector(activeSec, "section");

          var itemsHtml = (mq.items || []).map(function (it, idx) {
            var preview = it.type === "image"
              ? '<img class="spk-item-thumb" src="' + escapeHtml(it.value) + '" alt="" /><span>Logo Image #' + (idx + 1) + '</span>'
              : '<strong style="color:#0f172a;">T</strong><span>' + escapeHtml(it.value) + '</span>';
            return '<div class="spk-item-row"><div class="spk-item-info">' + preview + '</div><button type="button" class="spk-del-btn" data-mq-del="' + idx + '">X</button></div>';
          }).join("");

          bodyEl.innerHTML =
            switchHtml +
            '<div class="spk-sec">Moving Logos / Text Slider Section</div>' +
            '<div class="spk-box">' +
            '<label class="spk-toggle"><span>Insert Moving Slider Section</span><input type="checkbox" data-mq="enabled"' + (mq.enabled ? " checked" : "") + ' /></label>' +
            '<div class="spk-field"><label>Section Position</label><select data-mq="position">' +
            '  <option value="after"' + (mq.position === "after" ? " selected" : "") + '>After Selected Section</option>' +
            '  <option value="before"' + (mq.position === "before" ? " selected" : "") + '>Before Selected Section</option>' +
            '</select></div>' +
            '<div class="spk-colors-2" style="margin-bottom:8px;">' +
            '  <div class="spk-field"><label>Background</label><input type="color" value="' + mq.bgColor + '" data-mq="bgColor" /></div>' +
            '  <div class="spk-field"><label>Text Color</label><input type="color" value="' + mq.textColor + '" data-mq="textColor" /></div>' +
            '</div>' +
            '<div class="spk-field"><label>Logo / Text Size <span>' + mq.size + 'px</span></label><input type="range" min="18" max="120" value="' + mq.size + '" data-mq="size" /></div>' +
            '<div class="spk-field"><label>Speed (Kam = Fast) <span>' + mq.speed + 's</span></label><input type="range" min="5" max="60" value="' + mq.speed + '" data-mq="speed" /></div>' +
            '<div class="spk-field"><label>Gap Between Items <span>' + mq.gap + 'px</span></label><input type="range" min="20" max="140" value="' + mq.gap + '" data-mq="gap" /></div>' +
            '<div class="spk-field"><label>Section Height (Padding) <span>' + mq.paddingY + 'px</span></label><input type="range" min="8" max="70" value="' + mq.paddingY + '" data-mq="paddingY" /></div>' +
            '<div class="spk-field"><label>Move Direction</label><select data-mq="direction">' +
            '  <option value="left"' + (mq.direction === "left" ? " selected" : "") + '>Right to Left (&larr;)</option>' +
            '  <option value="right"' + (mq.direction === "right" ? " selected" : "") + '>Left to Right (&rarr;)</option>' +
            '</select></div>' +
            '<label class="spk-toggle"><span>Pause on Hover</span><input type="checkbox" data-mq="pauseHover"' + (mq.pauseHover ? " checked" : "") + ' /></label>' +
            '</div>' +
            '<div class="spk-sec">Add Text or Logo Images (' + (mq.items ? mq.items.length : 0) + ')</div>' +
            '<div class="spk-box">' +
            '<div class="spk-field"><label>Add Text Item</label><input type="text" placeholder="e.g. Nike, Apple, 100% Organic..." data-mq-new-txt /></div>' +
            '<button type="button" class="spk-add-btn" data-mq-add-txt style="margin-bottom:9px;">+ Add Text to Slider</button>' +
            '<div class="spk-field"><label>Add Logo Image URL</label><input type="text" placeholder="https://.../logo.png" data-mq-new-url /></div>' +
            '<button type="button" class="spk-add-btn" data-mq-add-url style="margin-bottom:9px;">+ Add Image URL</button>' +
            '<div class="spk-field"><label>Ya Computer se Logo Image Upload Karein</label><input type="file" accept="image/*" multiple data-mq-file style="font-size:11px;width:100%;" /></div>' +
            '<div class="spk-item-list">' + (itemsHtml || '<div style="font-size:11px;color:#64748b;text-align:center;padding:6px;">Koi item nahi hai.</div>') + '</div>' +
            '</div>';

          bindObjInputs("mq", mq, function (k) {
            if (k === "enabled" && mq.enabled && activeSec) {
              mq.targetSec = resolveTargetSelector(activeSec, "section");
              applyAndSave();
            }
          });
          bodyEl.querySelector("[data-mq-add-txt]").addEventListener("click", function () {
            var val = bodyEl.querySelector("[data-mq-new-txt]").value.trim();
            if (!val) return;
            mq.items.push({ type: "text", value: val });
            mq.enabled = true;
            applyAndSave();
            renderBody();
          });
          bodyEl.querySelector("[data-mq-add-url]").addEventListener("click", function () {
            var val = bodyEl.querySelector("[data-mq-new-url]").value.trim();
            if (!val) return;
            mq.items.push({ type: "image", value: val });
            mq.enabled = true;
            applyAndSave();
            renderBody();
          });
          var mqFile = bodyEl.querySelector("[data-mq-file]");
          if (mqFile) {
            mqFile.addEventListener("change", function () {
              var files = Array.prototype.slice.call(mqFile.files || []);
              if (!files.length) return;
              var pending = files.length;
              files.forEach(function (file) {
                compressUploadedImage(file, 260, function (dataUrl) {
                  if (dataUrl) mq.items.push({ type: "image", value: dataUrl });
                  pending--;
                  if (pending === 0) {
                    mq.enabled = true;
                    applyAndSave();
                    renderBody();
                  }
                });
              });
            });
          }
          bodyEl.querySelectorAll("[data-mq-del]").forEach(function (db) {
            db.addEventListener("click", function () {
              mq.items.splice(Number(db.dataset.mqDel), 1);
              applyAndSave();
              renderBody();
            });
          });
        } else if (mode === "section") {
          var secSel = ui.kind === "section" && ui.sel
            ? ui.sel
            : (activeSec ? resolveTargetSelector(activeSec, "section") : "");

          if (!secSel) {
            bodyEl.innerHTML = switchHtml + '<div class="spk-box" style="text-align:center;color:#475569;font-size:12px;">Page par kisi <strong>Section</strong> par click karein gradient ya pattern lagane ke liye.</div>';
          } else {
            var srSec = ensureEl(secSel, "section");
            srSec.kind = "section";
            var presetsHtml = Object.keys(SECTION_PRESETS).map(function (pk) {
              var pr = SECTION_PRESETS[pk];
              var on = srSec.secPreset === pk && !srSec.secCustomEnabled && !srSec.secCustomCss;
              return '<button type="button" class="spk-preset' + (on ? " is-on" : "") + '" data-sec-p="' + pk + '"><span class="spk-swatch" style="background:' + pr.swatch + '"></span><span>' + pr.name + '</span></button>';
            }).join("");

            bodyEl.innerHTML =
              switchHtml +
              '<div class="spk-sec">Simple Type Karke Banayein</div>' +
              '<div class="spk-box">' +
              '<div class="spk-field"><label>Colors ya Pattern Likhein</label><input type="text" placeholder="e.g. pink purple blue | dots blue | grid | mesh" value="' + (srSec.secCustomCss || "").replace(/"/g, "&quot;") + '" data-sc="secCustomCss" /></div>' +
              '<label class="spk-toggle"><span>Animate Section Gradient</span><input type="checkbox" data-sc="secAnimate"' + (srSec.secAnimate ? " checked" : "") + ' /></label>' +
              '</div>' +
              '<div class="spk-sec">Ready-Made Gradients &amp; Patterns</div>' +
              '<div class="spk-grid" style="margin-bottom:10px;">' + presetsHtml + '</div>' +
              '<div class="spk-box">' +
              '<label class="spk-toggle"><span>Custom Multi-Color Picker</span><input type="checkbox" data-sc="secCustomEnabled"' + (srSec.secCustomEnabled ? " checked" : "") + ' /></label>' +
              (srSec.secCustomEnabled
                ? '<div class="spk-colors-3" style="margin-bottom:8px;">' +
                  '  <div class="spk-field"><label>Color 1</label><input type="color" value="' + srSec.secC1 + '" data-sc="secC1" /></div>' +
                  '  <div class="spk-field"><label>Color 2</label><input type="color" value="' + srSec.secC2 + '" data-sc="secC2" /></div>' +
                  '  <div class="spk-field"><label>Color 3</label><input type="color" value="' + srSec.secC3 + '" data-sc="secC3" /></div>' +
                  '</div>' +
                  '<label class="spk-toggle"><span>Use 3 Colors</span><input type="checkbox" data-sc="secUse3"' + (srSec.secUse3 ? " checked" : "") + ' /></label>' +
                  '<div class="spk-field"><label>Direction</label><select data-sc="secAngle">' +
                  '  <option value="135deg"' + (srSec.secAngle === "135deg" ? " selected" : "") + '>Diagonal</option>' +
                  '  <option value="90deg"' + (srSec.secAngle === "90deg" ? " selected" : "") + '>Left to Right</option>' +
                  '  <option value="180deg"' + (srSec.secAngle === "180deg" ? " selected" : "") + '>Top to Bottom</option>' +
                  '  <option value="0deg"' + (srSec.secAngle === "0deg" ? " selected" : "") + '>Bottom to Top</option>' +
                  '  <option value="270deg"' + (srSec.secAngle === "270deg" ? " selected" : "") + '>Right to Left</option>' +
                  '</select></div>' +
                  '<div class="spk-field"><label>Angle Select <span>' + (srSec.secAngleNum != null ? srSec.secAngleNum : (parseInt(srSec.secAngle, 10) || 135)) + '°</span></label><input type="range" min="0" max="360" step="1" value="' + (srSec.secAngleNum != null ? srSec.secAngleNum : (parseInt(srSec.secAngle, 10) || 135)) + '" data-sc="secAngleNum" /></div>' +
                  '<div class="spk-dir-grid" style="grid-template-columns:repeat(4,1fr);">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<button type="button" class="spk-dir-btn" data-sec-angle="' + a + '">' + a + '°</button>'; }).join("") + '</div>'
                : "") +
              '</div>' +
              '<button type="button" class="spk-clear" data-spk-clear-sec>Clear Section Background</button>';

            bodyEl.querySelectorAll("[data-sec-p]").forEach(function (pbBtn) {
              pbBtn.addEventListener("click", function () {
                var pk = pbBtn.dataset.secP;
                srSec.secPreset = srSec.secPreset === pk ? "" : pk;
                srSec.secCustomEnabled = false;
                srSec.secCustomCss = "";
                applyAndSave();
                renderBody();
              });
            });
            bindObjInputs("sc", srSec, function (k) {
              if (k === "secCustomEnabled") renderBody();
            });
            bodyEl.querySelectorAll("[data-sec-angle]").forEach(function (ab) {
              ab.addEventListener("click", function () {
                srSec.secAngleNum = Number(ab.dataset.secAngle);
                srSec.secAngle = srSec.secAngleNum + "deg";
                srSec.secCustomEnabled = true;
                applyAndSave();
                renderBody();
              });
            });
            bodyEl.querySelector("[data-spk-clear-sec]").addEventListener("click", function () {
              delete data.elements[secSel];
              applyAndSave();
              renderBody();
            });
          }
        } else {
          if (!ui.sel || ui.kind === "section") {
            bodyEl.innerHTML = switchHtml + '<div class="spk-box" style="text-align:center;color:#475569;font-size:12px;line-height:1.6;">Kisi <strong>Card ya Block</strong> par click karein usay <strong>Glass Card</strong> banane ke liye.</div>';
          } else {
            var sr2 = ensureEl(ui.sel, ui.kind);
            bodyEl.innerHTML =
              switchHtml +
              '<div class="spk-sec">Convert Card to Glassmorphism</div>' +
              '<div class="spk-box">' +
              '<label class="spk-toggle"><span>Glass Card Effect</span><input type="checkbox" data-gl="glassEnabled"' + (sr2.glassEnabled ? " checked" : "") + ' /></label>' +
              '<div class="spk-field"><label>Glass Blur <span>' + sr2.glassBlur + 'px</span></label><input type="range" min="2" max="32" value="' + sr2.glassBlur + '" data-gl="glassBlur" /></div>' +
              '<div class="spk-colors-2">' +
              '  <div class="spk-field"><label>Glass Tint</label><input type="color" value="' + sr2.glassTint + '" data-gl="glassTint" /></div>' +
              '  <div class="spk-field"><label>Opacity <span>' + sr2.glassOpacity + '%</span></label><input type="range" min="10" max="95" value="' + sr2.glassOpacity + '" data-gl="glassOpacity" /></div>' +
              '</div>' +
              '<div class="spk-field"><label>Card Round Corners <span>' + (sr2.radius || 0) + 'px</span></label><input type="range" min="0" max="40" value="' + (sr2.radius || 0) + '" data-gl="radius" /></div>' +
              '</div>' +
              '<button type="button" class="spk-clear" data-spk-clear-el>Clear Card Glass</button>';

            bindObjInputs("gl", sr2);
            bodyEl.querySelector("[data-spk-clear-el]").addEventListener("click", function () {
              delete data.elements[ui.sel];
              applyAndSave();
              renderBody();
            });
          }
        }

        bodyEl.querySelectorAll("[data-sec-mode]").forEach(function (mb) {
          mb.addEventListener("click", function () {
            ui.secTabMode = mb.dataset.secMode;
            renderBody();
          });
        });
        return;
      }

      if (ui.tab === "nav") {
        var nv = data.nav;
        var pubCfg = loadPubCfg();
        var pubCdn = pubCfg.owner && pubCfg.repo ? "https://cdn.jsdelivr.net/gh/" + pubCfg.owner + "/" + pubCfg.repo + "@" + (pubCfg.branch || "main") + "/" + (pubCfg.path || "knowme/settings.json") : "";
        var cssPreview = compileAllCss(data);
        bodyEl.innerHTML = [
          '<div class="spk-sec">Header Design Styles</div>',
          '<div class="spk-box">',
          '  <div class="spk-grid" style="margin-bottom:8px;">',
          '    <button type="button" class="spk-preset' + (nv.headerStyle === "default" ? " is-on" : "") + '" data-hdr-st="default"><span>Default</span></button>',
          '    <button type="button" class="spk-preset' + (nv.headerStyle === "floating" ? " is-on" : "") + '" data-hdr-st="floating"><span>Floating Pill</span></button>',
          '    <button type="button" class="spk-preset' + (nv.headerStyle === "glass" ? " is-on" : "") + '" data-hdr-st="glass"><span>Glassmorphism</span></button>',
          '    <button type="button" class="spk-preset' + (nv.headerStyle === "border" ? " is-on" : "") + '" data-hdr-st="border"><span>Bottom Border</span></button>',
          '    <button type="button" class="spk-preset' + (nv.headerStyle === "shadow" ? " is-on" : "") + '" data-hdr-st="shadow"><span>Soft Shadow</span></button>',
          '  </div>',
          (nv.headerStyle !== "default"
            ? '  <div class="spk-colors-2" style="margin-bottom:8px;">' +
              '    <div class="spk-field"><label>Header Color</label><input type="color" value="' + nv.headerBg + '" data-nv="headerBg" /></div>' +
              '    <div class="spk-field"><label>Border Color</label><input type="color" value="' + nv.headerBorderColor + '" data-nv="headerBorderColor" /></div>' +
              '  </div>' +
              '  <div class="spk-field"><label>Opacity <span>' + nv.headerOpacity + '%</span></label><input type="range" min="15" max="100" value="' + nv.headerOpacity + '" data-nv="headerOpacity" /></div>' +
              '  <div class="spk-field"><label>Glass Blur <span>' + nv.headerBlur + 'px</span></label><input type="range" min="0" max="30" value="' + nv.headerBlur + '" data-nv="headerBlur" /></div>' +
              (nv.headerStyle === "floating"
                ? '<div class="spk-field"><label>Pill Radius <span>' + nv.headerRadius + 'px</span></label><input type="range" min="0" max="999" value="' + nv.headerRadius + '" data-nv="headerRadius" /></div>' +
                  '<div class="spk-field"><label>Top/Side Gap <span>' + nv.headerMargin + 'px</span></label><input type="range" min="6" max="40" value="' + nv.headerMargin + '" data-nv="headerMargin" /></div>'
                : "")
            : ""),
          '</div>',

          '<div class="spk-sec">Multiple Header Buttons (1, 2, or 3)</div>',
          '<div class="spk-box">',
          '  <div class="spk-field"><label>Convert Last Nav Links to Buttons</label>',
          '    <select data-nv="multiBtnCount">',
          '      <option value="0"' + (Number(nv.multiBtnCount) === 0 ? " selected" : "") + '>0 (Normal Links)</option>',
          '      <option value="1"' + (Number(nv.multiBtnCount) === 1 ? " selected" : "") + '>1 Button (Last Link)</option>',
          '      <option value="2"' + (Number(nv.multiBtnCount) === 2 ? " selected" : "") + '>2 Buttons (Last 2 Links)</option>',
          '      <option value="3"' + (Number(nv.multiBtnCount) === 3 ? " selected" : "") + '>3 Buttons (Last 3 Links)</option>',
          '    </select>',
          '  </div>',
          (Number(nv.multiBtnCount) > 0
            ? '  <div class="spk-colors-2" style="margin-bottom:8px;">' +
              '    <div class="spk-field"><label>Button BG</label><input type="color" value="' + nv.multiBtnBg + '" data-nv="multiBtnBg" /></div>' +
              '    <div class="spk-field"><label>Text Color</label><input type="color" value="' + nv.multiBtnText + '" data-nv="multiBtnText" /></div>' +
              '  </div>' +
              '  <div class="spk-field"><label>Corner Radius <span>' + nv.multiBtnRadius + 'px</span></label><input type="range" min="0" max="50" value="' + nv.multiBtnRadius + '" data-nv="multiBtnRadius" /></div>' +
              '  <div class="spk-colors-2">' +
              '    <div class="spk-field"><label>Height Pad <span>' + nv.multiBtnPadY + 'px</span></label><input type="range" min="4" max="20" value="' + nv.multiBtnPadY + '" data-nv="multiBtnPadY" /></div>' +
              '    <div class="spk-field"><label>Width Pad <span>' + nv.multiBtnPadX + 'px</span></label><input type="range" min="8" max="32" value="' + nv.multiBtnPadX + '" data-nv="multiBtnPadX" /></div>' +
              '  </div>'
            : ""),
          '</div>',

          '<div class="spk-sec">Mobile &amp; Single-Line Nav</div>',
          '<div class="spk-box">',
          '  <label class="spk-toggle"><span>Keep Nav Text on Single Line</span><input type="checkbox" data-nv="oneLine"' + (nv.oneLine ? " checked" : "") + ' /></label>',
          '  <div class="spk-field"><label>Mobile Menu Switch Width</label>',
          '    <select data-nv="mobileBreakpoint">',
          '      <option value="767"' + (Number(nv.mobileBreakpoint) === 767 ? " selected" : "") + '>767px (Standard Mobile)</option>',
          '      <option value="900"' + (Number(nv.mobileBreakpoint) === 900 ? " selected" : "") + '>900px (Recommended)</option>',
          '      <option value="1024"' + (Number(nv.mobileBreakpoint) === 1024 ? " selected" : "") + '>1024px (Tablet / Many Links)</option>',
          '    </select>',
          '  </div>',
          '  <label class="spk-toggle"><span>Auto Mobile Responsive</span><input type="checkbox" data-nv="autoMobile"' + (nv.autoMobile ? " checked" : "") + ' /></label>',
          '</div>',

          '<div class="spk-sec">Direct Publish \u2014 Bina Copy-Paste (v8)</div>',
          '<div class="spk-box">',
          '  <p style="font-size:11px;color:#475569;margin:0 0 9px;line-height:1.5;">Design badlein aur <strong>Publish</strong> dabayein \u2014 settings GitHub par chali jayengi aur visitors ki site CDN se khud update ho jayegi. Squarespace ke Custom CSS mein kuch paste nahi karna. Token sirf aap ke is browser mein rehta hai, public code mein kabhi nahi jata. Token banate waqt sirf isi ek repo ko <strong>Contents: Read and write</strong> permission dein.</p>',
          '  <div class="spk-colors-2" style="margin-bottom:8px;">',
          '    <div class="spk-field"><label>GitHub Username</label><input type="text" placeholder="e.g. lopa" value="' + String(pubCfg.owner || "").replace(/"/g, "&quot;") + '" data-pub="owner" /></div>',
          '    <div class="spk-field"><label>Repo Name</label><input type="text" placeholder="e.g. knowme-boss" value="' + String(pubCfg.repo || "").replace(/"/g, "&quot;") + '" data-pub="repo" /></div>',
          '  </div>',
          '  <div class="spk-colors-2" style="margin-bottom:8px;">',
          '    <div class="spk-field"><label>Branch</label><input type="text" value="' + String(pubCfg.branch || "main").replace(/"/g, "&quot;") + '" data-pub="branch" /></div>',
          '    <div class="spk-field"><label>Settings File Path</label><input type="text" value="' + String(pubCfg.path || "knowme/settings.json").replace(/"/g, "&quot;") + '" data-pub="path" /></div>',
          '  </div>',
          '  <div class="spk-field"><label>GitHub Token (fine-grained, sirf ye repo)</label><input type="password" placeholder="github_pat_..." value="' + String(pubCfg.token || "").replace(/"/g, "&quot;") + '" data-pub="token" /></div>',
          '  <button type="button" class="spk-primary" data-pub-go>Publish \u2014 Ek Click (No Copy-Paste)</button>',
          '  <div data-pub-status style="font-size:11px;margin-top:7px;line-height:1.5;color:#475569;">Pehle fields bharein, phir Publish dabayein.</div>',
          '  <div class="spk-field" style="margin-top:8px;"><label>CDN Link (sirf EK dafa code ki PUBLISHED_SETTINGS_URL line mein dalna hai)</label><input type="text" readonly data-pub-cdn value="' + pubCdn.replace(/"/g, "&quot;") + '" /></div>',
          '</div>',

          '<div class="spk-sec">Client Delivery \u2014 Plugin Hatayein, Design Baqee (v10)</div>',
          '<div class="spk-box" style="background:#f0fdf4;border-color:#bbf7d0;">',
          '  <p style="font-size:11px;color:#475569;margin:0 0 9px;line-height:1.55;">Customization mukammal ho jaye to: <strong>1)</strong> Settings Backup copy karke apne paas mehfooz rakhein, <strong>2)</strong> Delivery CSS copy karke Squarespace ke <strong>Custom CSS</strong> mein paste karein, <strong>3)</strong> Footer se plugin/loader hata dein. Design waisa hi rahega, lekin client ke paas plugin nahi hoga \u2014 changes ke liye use aap ke paas ana padega. Dobara kaam karna ho to plugin phir lagayein aur backup wali settings se wohi design wapas aa jayega.</p>',
          '  <button type="button" class="spk-primary" style="margin-bottom:6px;" data-del-settings>1) Settings Backup Copy Karein (Apne Liye)</button>',
          '  <button type="button" class="spk-primary" style="margin-bottom:6px;" data-del-css>2) Delivery CSS Copy Karein (Custom CSS Ke Liye)</button>',
          '  <button type="button" class="spk-primary" data-del-marquee>Logo Slider Ka HTML Copy Karein (Agar Slider Lagaya Tha)</button>',
          '  <div data-del-status style="font-size:11px;margin-top:7px;line-height:1.5;color:#475569;">Note: Gradient, Glow, Hover, Shadow, Glass, Header aur Section Background \u2014 sab CSS se chalega. Sirf Logo Slider JS se banta hai, is liye us ka HTML neeche wale button se alag copy karke Code Block mein rakhna hai.</div>',
          '</div>',

          '<div class="spk-sec">Export Global CSS (Purana Tareeqa)</div>',
          '<textarea class="spk-textarea" readonly></textarea>',
          '<button type="button" class="spk-clear" data-spk-reset-all>Reset All Settings</button>'
        ].join("");

        bodyEl.querySelector(".spk-textarea").value = cssPreview;
        bodyEl.querySelectorAll("[data-hdr-st]").forEach(function (hb) {
          hb.addEventListener("click", function () {
            nv.headerStyle = hb.getAttribute("data-hdr-st");
            applyAndSave();
            renderBody();
          });
        });
        bindObjInputs("nv", nv, function (k) {
          if (k === "multiBtnCount") renderBody();
          else bodyEl.querySelector(".spk-textarea").value = compileAllCss(data);
        });
        bodyEl.querySelector("[data-spk-reset-all]").addEventListener("click", function () {
          data = defaultData();
          try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
          applyAndSave();
          renderBody();
        });
        bodyEl.querySelectorAll("[data-pub]").forEach(function (inp) {
          inp.addEventListener("input", function () {
            pubCfg[inp.getAttribute("data-pub")] = inp.value.trim();
            savePubCfg(pubCfg);
            var cdnEl = bodyEl.querySelector("[data-pub-cdn]");
            if (cdnEl) cdnEl.value = pubCfg.owner && pubCfg.repo ? "https://cdn.jsdelivr.net/gh/" + pubCfg.owner + "/" + pubCfg.repo + "@" + (pubCfg.branch || "main") + "/" + (pubCfg.path || "knowme/settings.json") : "";
          });
        });
        var pubBtn = bodyEl.querySelector("[data-pub-go]");
        if (pubBtn) pubBtn.addEventListener("click", function () {
          var st = bodyEl.querySelector("[data-pub-status]");
          if (!pubCfg.owner || !pubCfg.repo || !pubCfg.token) {
            st.textContent = "Pehle GitHub Username, Repo aur Token bharein.";
            st.style.color = "#dc2626";
            return;
          }
          var settingsPath = pubCfg.path || "knowme/settings.json";
          var cssPath = /\.json$/i.test(settingsPath) ? settingsPath.replace(/\.json$/i, ".css") : settingsPath + ".css";
          st.textContent = "Publishing... pehle settings file GitHub par ja rahi hai.";
          st.style.color = "#2563eb";
          ghPublishFile(pubCfg, settingsPath, JSON.stringify(data, null, 2), "KNOWME BOSS: publish settings")
            .then(function () {
              st.textContent = "Settings ho gayi. Ab compiled CSS file publish ho rahi hai...";
              return ghPublishFile(pubCfg, cssPath, compileAllCss(data), "KNOWME BOSS: publish css");
            })
            .then(function () {
              st.textContent = "Publish ho gaya! Visitors ko naya design CDN se khud mil jayega (jsDelivr cache ki wajah se aam tor par kuch minutes lagte hain). Neeche wala CDN Link sirf pehli dafa code ki PUBLISHED_SETTINGS_URL wali line mein dalna hai.";
              st.style.color = "#16a34a";
            })
            .catch(function (err) {
              st.textContent = "Publish fail: " + err.message + " \u2014 Token ki permission (Contents: Read and write) aur Repo ka naam check karein.";
              st.style.color = "#dc2626";
            });
        });
        var delStatus = bodyEl.querySelector("[data-del-status]");
        function delCopy(text, storeKey, okMsg, btn) {
          window[storeKey] = text;
          var done = function () { if (delStatus) { delStatus.textContent = okMsg; delStatus.style.color = "#16a34a"; } };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(done);
          else done();
        }
        var delCssBtn = bodyEl.querySelector("[data-del-css]");
        if (delCssBtn) delCssBtn.addEventListener("click", function () {
          var css = "/* ============ KNOWME BOSS DELIVERY CSS (START) ============ */\n" + compileAllCss(data) + "\n/* ============ KNOWME BOSS DELIVERY CSS (END) ============ */";
          delCopy(css, "KNOWMEBOSS_DELIVERY_CSS", "Delivery CSS copy ho gaya! Ab Squarespace ke Custom CSS mein paste karein (agar pehle wali KNOWME BOSS CSS ho to START/END ke darmiyan wala purana hisa hata kar naya rakhein), phir Footer se plugin/loader hata dein.", delCssBtn);
        });
        var delSetBtn = bodyEl.querySelector("[data-del-settings]");
        if (delSetBtn) delSetBtn.addEventListener("click", function () {
          delCopy(JSON.stringify(data, null, 2), "KNOWMEBOSS_SETTINGS_BACKUP", "Settings backup copy ho gaya! Ise apne paas kisi file mein save karke mehfooz rakhein \u2014 dobara plugin lagane par yehi settings kaam ayengi.", delSetBtn);
        });
        var delMqBtn = bodyEl.querySelector("[data-del-marquee]");
        if (delMqBtn) delMqBtn.addEventListener("click", function () {
          var mq = data.marquee || {};
          if (!mq.enabled || !mq.items || !mq.items.length) {
            if (delStatus) { delStatus.textContent = "Logo Slider on nahi hai, is liye HTML ki zaroorat nahi."; delStatus.style.color = "#dc2626"; }
            return;
          }
          var groupInner = mq.items.map(function (it) {
            if (it.type === "image" && it.value) return '<span class="spk-mq-item"><img class="spk-mq-img" src="' + escapeHtml(it.value) + '" alt="logo" /></span>';
            return '<span class="spk-mq-item"><span class="spk-mq-txt">' + escapeHtml(it.value) + '</span></span>';
          }).join("");
          var mqHtml = '<section class="spk-mq-section"><div class="spk-mq-track"><div class="spk-mq-group">' + groupInner + '</div><div class="spk-mq-group" aria-hidden="true">' + groupInner + '</div></div></section>';
          delCopy(mqHtml, "KNOWMEBOSS_MARQUEE_HTML", "Slider ka HTML copy ho gaya! Jahan slider chahiye wahan Code Block bana kar ye paste karein (Delivery CSS Custom CSS mein hona zaroori hai, usi se slider chalega).", delMqBtn);
        });
      }
    }

    function openPanel() {
      ui.open = true;
      panel.style.display = "flex";
      launcher.style.display = "none";
      try { window.sessionStorage.setItem(SESSION_KEY, "1"); } catch (e) {}
      renderBody();
    }

    function closePanel() {
      ui.open = false;
      panel.style.display = "none";
      hoverBox.style.display = "none";
      selBox.style.display = "none";
      launcher.style.display = shouldShowLauncher() ? "inline-flex" : "none";
      try { window.sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
    }

    launcher.addEventListener("click", openPanel);
    panel.querySelector("[data-spk-close]").addEventListener("click", closePanel);

    pickBtn.addEventListener("click", function () {
      ui.picking = !ui.picking;
      pickBtn.classList.toggle("is-on", ui.picking);
      pickBtn.textContent = "Pick: " + (ui.picking ? "ON" : "OFF");
      if (!ui.picking) hoverBox.style.display = "none";
    });

    panel.querySelectorAll("[data-spk-tab]").forEach(function (tb) {
      tb.addEventListener("click", function () {
        setTab(tb.dataset.spkTab);
      });
    });

    var fullBtn = panel.querySelector("[data-spk-fullcode]");
    if (fullBtn) fullBtn.addEventListener("click", function () {
      var finishFull = function (codeText) {
        var embJson = JSON.stringify(data).replace(/<\/script>/gi, "<\\/script>");
        var full = "<script>window.KNOWMEBOSS_EMBEDDED = " + embJson + ";</" + "script>\n<script>" + codeText + "\n</" + "script>";
        window.KNOWMEBOSS_LAST_CODE = full;
        var doneTxt = "Copied! Ab Footer mein purana code hata kar Paste kar dein";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(full).then(function () {
            fullBtn.textContent = doneTxt;
            setTimeout(function () { fullBtn.textContent = "Final Code Copy Karo \u2014 Footer Ke Liye (Sab Se Asan)"; }, 3000);
          }).catch(function () { fullBtn.textContent = "Copy fail \u2014 dobara try karein"; });
        } else {
          fullBtn.textContent = doneTxt;
          setTimeout(function () { fullBtn.textContent = "Final Code Copy Karo \u2014 Footer Ke Liye (Sab Se Asan)"; }, 3000);
        }
      };
      var ownText = "";
      var allScripts = document.querySelectorAll("script");
      for (var si = 0; si < allScripts.length; si++) {
        var stxt = allScripts[si].textContent || "";
        if (stxt.indexOf("KNOWME BOSS - Complete Pro Edition") !== -1) { ownText = stxt; break; }
      }
      if (ownText) { finishFull(ownText); return; }
      var extSrc = "";
      for (var ei = 0; ei < allScripts.length; ei++) {
        var esrc = allScripts[ei].getAttribute("src") || "";
        if (esrc.indexOf("knowme-boss") !== -1) { extSrc = esrc; break; }
      }
      if (extSrc && typeof window.fetch === "function") {
        fullBtn.textContent = "Code tayyar ho raha hai...";
        window.fetch(extSrc).then(function (r) { return r.text(); }).then(finishFull).catch(function () { fullBtn.textContent = "Code na mila \u2014 GitHub Publish wala tareeqa use karein"; });
      } else {
        fullBtn.textContent = "Code na mila \u2014 GitHub Publish wala tareeqa use karein";
      }
    });

    copyBtn.addEventListener("click", function () {
      var css = applyAndSave() || "/* Turn on a setting or select an element first */";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(css).then(function () {
          copyBtn.textContent = "Copied! Paste in Custom CSS";
          setTimeout(function () { copyBtn.textContent = "Copy Global CSS for Squarespace"; }, 2200);
        });
      } else {
        setTab("nav");
      }
    });

    var hoverRaf = false;
    var lastHoverEl = null;
    document.addEventListener("mousemove", function (e) {
      if (!ui.open || !ui.picking) return;
      var el = e.target;
      if (el === lastHoverEl) return;
      lastHoverEl = el;
      if (hoverRaf) return;
      hoverRaf = true;
      window.requestAnimationFrame(function () {
        hoverRaf = false;
        if (!ui.open || !ui.picking || !lastHoverEl || isUiEl(lastHoverEl)) {
          hoverBox.style.display = "none";
          return;
        }
        var k = classifyElement(lastHoverEl);
        hoverTag.textContent = k.toUpperCase();
        placeBox(hoverBox, lastHoverEl);
      });
    }, { passive: true });

    document.addEventListener("click", function (e) {
      if (!ui.open || !ui.picking) return;
      var el = e.target;
      if (isUiEl(el)) return;
      e.preventDefault();
      e.stopPropagation();

      var k = classifyElement(el);

      if (k === "google-reviews" || k === "vertical-tabs") {
        var host = el.closest(".spk-gr-embed, .spk-vt-embed");
        openBlockStudioModal(k, host);
        return;
      }

      ui.el = el;
      ui.kind = k;
      ui.sel = resolveTargetSelector(el, k);
      targetLabel.innerHTML = "Selected: <strong>" + k.toUpperCase() + "</strong>";
      placeBox(selBox, el);

      if (k === "image") setTab("shadows");
      else if (k === "button") setTab("buttons");
      else if (k === "section") {
        if (ui.secTabMode === "marquee") {
          data.marquee.targetSec = ui.sel;
          applyAndSave();
          setTab("section");
        } else {
          setTab("shadows");
        }
      }
      else if (k === "text") setTab("text");
      else { ui.secTabMode = "glass"; setTab("section"); }
    }, true);

    var scrollRaf = false;
    window.addEventListener("scroll", function () {
      if (!ui.open || !ui.el || scrollRaf) return;
      scrollRaf = true;
      window.requestAnimationFrame(function () {
        scrollRaf = false;
        if (ui.open && ui.el) placeBox(selBox, ui.el);
      });
    }, { passive: true });

    document.addEventListener("keydown", function (e) {
      var hit = (e.ctrlKey && e.shiftKey && (e.key === "E" || e.key === "e")) ||
                (e.altKey && (e.key === "S" || e.key === "s"));
      if (hit) {
        e.preventDefault();
        if (ui.open) closePanel();
        else openPanel();
      }
    });

    if (typeof MutationObserver !== "undefined") {
      var hydrateTimer = null;
      var mo = new MutationObserver(function () {
        if (!ui.open) {
          launcher.style.display = shouldShowLauncher() ? "inline-flex" : "none";
        }
        if (hydrateTimer) clearTimeout(hydrateTimer);
        hydrateTimer = setTimeout(hydrateStandaloneWidgets, 250);
      });
      mo.observe(document.body, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true });
    }

    var q = window.location.search || "";
    var urlHit = /[?&](spark|customize|knowme|boss)=1/i.test(q);
    var sessHit = false;
    try { sessHit = window.sessionStorage.getItem(SESSION_KEY) === "1"; } catch (e) {}

    if (urlHit || sessHit) {
      openPanel();
    } else {
      launcher.style.display = shouldShowLauncher() ? "inline-flex" : "none";
    }

    /* ---- v8: Published settings load karo (visitors ke liye direct apply) ---- */
    var KB_PUBLISHED_URL = (typeof window.KNOWMEBOSS_SETTINGS_URL === "string" && window.KNOWMEBOSS_SETTINGS_URL) || PUBLISHED_SETTINGS_URL;
    if (KB_PUBLISHED_URL && typeof window.fetch === "function") {
      var kbBust = Math.floor(Date.now() / 3600000);
      window.fetch(KB_PUBLISHED_URL + (KB_PUBLISHED_URL.indexOf("?") === -1 ? "?" : "&") + "kbv=" + kbBust)
        .then(function (r) { if (!r.ok) throw new Error("settings " + r.status); return r.json(); })
        .then(function (json) {
          mergeSettings(json);
          if (saved && isEditorOrAdmin()) {
            data.primaryBtn = Object.assign(data.primaryBtn, saved.primaryBtn || {});
            data.nav = Object.assign(data.nav, saved.nav || {});
            data.marquee = Object.assign(data.marquee, saved.marquee || {});
            data.reviewsWidget = Object.assign(data.reviewsWidget, saved.reviewsWidget || {});
            data.tabsWidget = Object.assign(data.tabsWidget, saved.tabsWidget || {});
            data.elements = Object.assign({}, json.elements || {}, saved.elements || {});
          }
          applyAndSave();
          if (ui.open) renderBody();
        })
        .catch(function () {});
    }

    window.SparkSQSP = {
      /* KNOWME BOSS = naya naam, SparkSQSP purani compatibility ke liye rakha hai */
      open: openPanel,
      close: closePanel,
      openReviewsStudio: function () { openBlockStudioModal("google-reviews", null); },
      openTabsStudio: function () { openBlockStudioModal("vertical-tabs", null); },
      getCSS: function () { return compileAllCss(data); }
    };
    window.KNOWMEBOSS = window.SparkSQSP;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSpark);
  } else {
    initSpark();
  }
})(window, document);
