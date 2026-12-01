'use client';

import React from 'react';
import Image from 'next/image';
import styles from './SolarHero.module.css';
import { trackEvent } from '@/lib/solar/tracking';

export default function SolarHero() {
  const handleSurveyCta = () => {
    trackEvent('site_survey_click', { location: 'hero_primary_cta' });
    const target = document.getElementById('enquiry-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBrandsCta = () => {
    trackEvent('view_brands_click', { location: 'hero_secondary_cta' });
    const target = document.getElementById('solar-brands');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePhoneCta = () => {
    trackEvent('phone_call_click', { location: 'hero_phone_cta' });
  };

  const handleWhatsappCta = () => {
    trackEvent('whatsapp_click', { location: 'hero_whatsapp_cta' });
  };

  const whatsappMessage = encodeURIComponent(
    'नमस्ते शिवआशुतोष सोलर एजेंसी, मुझे अपने घर के लिए प्रभावी लागत ₹0 / Zero Down Payment सोलर सिस्टम, ब्रांड्स (TATA/Adani/UTL) और ₹1,08,000 तक सरकारी सब्सिडी की जानकारी चाहिए।'
  );
  const whatsappUrl = `https://wa.me/919719543259?text=${whatsappMessage}`;

  return (
    <section id="hero" className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.heroGrid}>
          {/* Left Column: Headlines, Priority Badges, 3 Benefit Cards, CTAs */}
          <div className={styles.heroContent}>
            {/* Authorized Badges with UPNEDA Vendor Code */}
            <div className={styles.badgeRow}>
              <div className={styles.authBadge}>
                <span className={styles.authDot} aria-hidden="true" />
                <div className={styles.authBadgeContent}>
                  <span>UPNEDA Empanelled Vendor: <strong>Radha Enterprises</strong></span>
                  <span className={styles.badgeDivider}>|</span>
                  <span>Vendor Code: <span className={styles.codeSnippet}>AGC2609282705</span></span>
                </div>
              </div>
              <div className={styles.partnerBadge}>
                <span className={styles.partnerDot} aria-hidden="true">🤝</span>
                <span>Shivashutosh Solar Agency – <strong>Authorized Channel Partner</strong></span>
              </div>
              <span className={styles.statewideBadge}>
                🏛️ संपूर्ण उत्तर प्रदेश में सोलर सेवाएँ
              </span>
            </div>

            {/* Main Headline - ZERO EFFECTIVE COST CAMPAIGN */}
            <h1 className={styles.headline}>
              अब Solar लगवाने की <span className={styles.highlightZeroCost}>प्रभावी लागत ₹0 तक!</span>
            </h1>

            {/* Supporting Text */}
            <p className={styles.subheading}>
              <strong>ZERO DOWN PAYMENT</strong> का विकल्प* • <strong>₹1,08,000 तक</strong> संभावित सरकारी सब्सिडी* • हर महीने <strong>बिजली बिल में बड़ी बचत</strong> के साथ अपने घर पर Solar लगवाने का सबसे आसान विकल्प!
            </p>

            {/* Three Prominent Benefit Cards */}
            <div className={styles.benefitCards} role="list">
              {/* CARD 1: Statewide Service */}
              <div role="listitem" className={styles.benefitCard}>
                <div className={styles.benefitIconWrap}>
                  <span className={styles.benefitIcon}>📍</span>
                </div>
                <div className={styles.benefitText}>
                  <strong className={styles.benefitTitle}>पूरे उत्तर प्रदेश में सेवा</strong>
                  <span className={styles.benefitDesc}>साइट सर्वे, इंस्टॉलेशन और सहायता।</span>
                </div>
              </div>

              {/* CARD 2: Choice of Brands */}
              <div role="listitem" className={styles.benefitCard}>
                <div className={styles.benefitIconWrap}>
                  <span className={styles.benefitIcon}>☀️</span>
                </div>
                <div className={styles.benefitText}>
                  <strong className={styles.benefitTitle}>अपनी पसंद का ब्रांड</strong>
                  <span className={styles.benefitDesc}>TATA, Adani, UTL और अन्य उपलब्ध विकल्प।</span>
                </div>
              </div>

              {/* CARD 3: Subsidy & Zero Cost */}
              <div role="listitem" className={styles.benefitCard}>
                <div className={styles.benefitIconWrap}>
                  <span className={styles.benefitIcon}>🏛️</span>
                </div>
                <div className={styles.benefitText}>
                  <strong className={styles.benefitTitle}>प्रभावी लागत ₹0 & सब्सिडी</strong>
                  <span className={styles.benefitDesc}>केंद्र (₹78k) + यूपी (₹30k) = ₹1.08 लाख सब्सिडी।*</span>
                </div>
              </div>
            </div>

            {/* Promotional Subsidy & Zero Cost Card */}
            <div className={styles.offerCard}>
              <div className={styles.offerHeader}>
                <span className={styles.offerTag}>🔥 महा-अभियान | ZERO EFFECTIVE COST</span>
                <span className={styles.warrantyTag}>🛡️ 25 साल तक पैनल वारंटी*</span>
              </div>

              <div className={styles.zeroCostHighlightWrap}>
                <span className={styles.zeroCostLabel}>अपने घर पर Solar लगवाएं:</span>
                <div className={styles.zeroCostHeroAmount}>
                  <span className={styles.zeroCostText}>प्रभावी लागत</span>
                  <span className={styles.zeroCostNum}>₹0</span>
                  <span className={styles.zeroCostSuffix}>तक*</span>
                </div>
              </div>

              {/* 4 Supporting Pillars Grid */}
              <div className={styles.heroCampaignGrid}>
                <div className={styles.heroCampaignItem}>
                  <span className={styles.campaignIcon}>💳</span>
                  <div>
                    <strong>ZERO DOWN PAYMENT</strong>
                    <span>शुरुआती भुगतान ₹0 का विकल्प*</span>
                  </div>
                </div>
                <div className={styles.heroCampaignItem}>
                  <span className={styles.campaignIcon}>🏛️</span>
                  <div>
                    <strong>₹1,08,000 तक सरकारी सब्सिडी*</strong>
                    <span>केंद्र (₹78,000) + यूपी राज्य (₹30,000)</span>
                  </div>
                </div>
                <div className={styles.heroCampaignItem}>
                  <span className={styles.campaignIcon}>📉</span>
                  <div>
                    <strong>बिजली बिल में बड़ी बचत</strong>
                    <span>ग्रिड बिजली खरीद की जरूरत कम करें</span>
                  </div>
                </div>
                <div className={styles.heroCampaignItem}>
                  <span className={styles.campaignIcon}>☀️</span>
                  <div>
                    <strong>आसान सोलर विकल्प</strong>
                    <span>TATA, Adani, UTL प्रमुख ब्रांड्स</span>
                  </div>
                </div>
              </div>

              <p className={styles.offerDisclaimer}>
                * प्रभावी लागत ग्राहक की पात्रता, स्वीकृत सरकारी सब्सिडी, वास्तविक इंस्टॉलेशन लागत और लागू वित्तीय शर्तों पर निर्भर करती है। ZERO DOWN PAYMENT वित्तीय साझेदारों की स्वीकृति, पात्रता एवं ईएमआई शर्तों के अधीन है। सब्सिडी केंद्र (₹78,000) व यूपी सरकार (₹30,000) के सत्यापन पर देय है।
              </p>
            </div>

            {/* Dual Primary CTAs + Direct Phone */}
            <div className={styles.ctaRow}>
              <button
                type="button"
                onClick={handleSurveyCta}
                className={styles.primaryCta}
              >
                <span>मुफ्त साइट सर्वे बुक करें</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>

              <button
                type="button"
                onClick={handleBrandsCta}
                className={styles.secondaryCta}
              >
                <span>ब्रांड और कीमत जानें</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </button>
            </div>

            {/* Quick Contact & Trust Bar */}
            <div className={styles.quickContactBar}>
              <a
                href="tel:+919719543259"
                onClick={handlePhoneCta}
                className={styles.phoneChip}
              >
                <span className={styles.phoneIcon} aria-hidden="true">📞</span>
                <span>कॉल: <strong>9719543259</strong></span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsappCta}
                className={styles.whatsappChip}
              >
                <span className={styles.whatsappIcon} aria-hidden="true">💬</span>
                <span>WhatsApp पर पूछें</span>
              </a>

              <span className={styles.trustTag}>
                ✓ प्रभावी लागत ₹0 विकल्प
              </span>

              <span className={styles.trustTag}>
                ✓ 100% निशुल्क साइट सर्वे
              </span>
            </div>
          </div>

          {/* Right Column: High-Quality Imagery & Live Stats Card */}
          <div className={styles.heroVisual}>
            <div className={styles.imageCard}>
              <div className={styles.imageContainer}>
                <Image
                  src="/solar/rooftop-installation.jpg"
                  alt="Uttar Pradesh Rooftop Solar Installation - TATA, Adani, UTL Systems"
                  width={640}
                  height={440}
                  priority
                  className={styles.heroImage}
                />
                <div className={styles.imageOverlayBadge}>
                  <span className={styles.overlayIcon} aria-hidden="true">☀️</span>
                  <div>
                    <strong>संपूर्ण रूफटॉप सोलर सिस्टम</strong>
                    <p>पैनल + इन्वर्टर + बैटरी बैकअप (पसंद अनुसार)</p>
                  </div>
                </div>
              </div>

              {/* Quick Specs Grid under image */}
              <div className={styles.specsGrid}>
                <div className={styles.specCard}>
                  <span className={styles.specVal}>75</span>
                  <span className={styles.specUnit}>जिले</span>
                  <span className={styles.specDesc}>संपूर्ण उत्तर प्रदेश कवरेज</span>
                </div>
                <div className={styles.specCard}>
                  <span className={styles.specVal}>प्रमुख</span>
                  <span className={styles.specUnit}>ब्रांड्स</span>
                  <span className={styles.specDesc}>TATA, Adani, UTL विकल्प</span>
                </div>
                <div className={styles.specCard}>
                  <span className={styles.specVal}>25 वर्ष</span>
                  <span className={styles.specUnit}>वारंटी*</span>
                  <span className={styles.specDesc}>सोलर पैनल परफॉर्मेंस</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
