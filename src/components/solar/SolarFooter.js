import React from 'react';
import Link from 'next/link';
import styles from './SolarFooter.module.css';

export default function SolarFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        {/* Zero Cost Campaign Footer Bar */}
        <div className={styles.campaignFooterBar}>
          <div className={styles.campaignFooterContent}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <span className={styles.campaignFooterBadge}>⚡ महा-अभियान</span>
              <span className={styles.campaignFooterTitle}>
                अपने घर पर Solar लगवाएं – प्रभावी लागत ₹0!
              </span>
            </div>
            <span className={styles.campaignFooterSub}>
              ZERO DOWN PAYMENT का विकल्प* • केंद्र व यूपी सरकार की ₹1,08,000 तक सब्सिडी* • बिजली बिल में भारी बचत!
            </span>
          </div>
          <a href="#quick-enquiry" className={styles.campaignFooterBtn}>
            अभी इन्क्वायरी दर्ज करें ↗
          </a>
        </div>

        <div className={styles.topGrid}>
          {/* Col 1: Brand Info */}
          <div className={styles.colBrand}>
            <div className={styles.brandRow}>
              <div className={styles.logoBadge}>☀️</div>
              <div>
                <h3 className={styles.brandTitle}>शिवआशुतोष सोलर एजेंसी</h3>
                <span className={styles.brandSub}>SHIVASHUTOSH SOLAR AGENCY</span>
              </div>
            </div>
            <p className={styles.tagline}>
              &quot;हर घर सौर ऊर्जा, हर घर खुशहाली&quot;
            </p>
            <p className={styles.parentOrg}>
              शिवआशुतोष लैब्स (Shivashutosh Labs) का समर्पित हरित ऊर्जा उपक्रम। UPNEDA एम्पैनल्ड वेंडर <strong>राधा एंटरप्राइजेज (वेंडर कोड: AGC2609282705)</strong> के अधिकृत चैनल पार्टनर के रूप में संपूर्ण उत्तर प्रदेश के घरों और व्यावसायिक प्रतिष्ठानों को प्रमाणित सोलर समाधान समर्पित।
            </p>

            {/* Compact Vendor Credential Box */}
            <div className={styles.vendorCredBox}>
              <div className={styles.vendorCredRow}>
                <span className={styles.vendorCredLabel}>UPNEDA Empanelled Vendor:</span>
                <span className={styles.vendorCredVal}>Radha Enterprises</span>
              </div>
              <div className={styles.vendorCredRow}>
                <span className={styles.vendorCredLabel}>UPNEDA Vendor Code:</span>
                <code className={styles.vendorCodePill}>AGC2609282705</code>
              </div>
              <div className={styles.vendorCredRow}>
                <span className={styles.vendorCredLabel}>Shivashutosh Solar Agency:</span>
                <span className={styles.vendorCredPartner}>Authorized Channel Partner</span>
              </div>
            </div>
          </div>

          {/* Col 2: Contact & Service Area */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>संपर्क एवं सेवा क्षेत्र</h4>
            <ul className={styles.contactList}>
              <li>
                <strong>हेल्पलाइन / फोन:</strong>{' '}
                <a href="tel:+919719543259" className={styles.link}>
                  9719543259
                </a>
              </li>
              <li>
                <strong>WhatsApp:</strong>{' '}
                <a
                  href="https://wa.me/919719543259"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  +91 9719543259
                </a>
              </li>
              <li>
                <strong>ईमेल:</strong>{' '}
                <a href="mailto:enquiry@shivashutoshlabs.com" className={styles.link}>
                  enquiry@shivashutoshlabs.com
                </a>
              </li>
              <li>
                <strong>वेबसाइट:</strong>{' '}
                <a href="https://shivashutoshlabs.com/solarsystem" className={styles.link}>
                  shivashutoshlabs.com/solarsystem
                </a>
              </li>
              <li>
                <strong>सेवा क्षेत्र:</strong> संपूर्ण उत्तर प्रदेश (घरेलू, दुकान, संस्थान एवं व्यावसायिक सोलर सिस्टम)।
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>त्वरित लिंक (Quick Links)</h4>
            <ul className={styles.linkList}>
              <li><a href="#hero" className={styles.link}>होम (Home)</a></li>
              <li><a href="#solar-brands" className={styles.link}>ब्रांड विकल्प (TATA, Adani, UTL)</a></li>
              <li><a href="#coverage" className={styles.link}>यूपी सेवा क्षेत्र (UP Coverage)</a></li>
              <li><a href="#packages" className={styles.link}>सोलर पैकेज (Solar Packages)</a></li>
              <li><a href="#subsidy" className={styles.link}>सरकारी सब्सिडी (PM Surya Ghar)</a></li>
              <li><a href="#why-us" className={styles.link}>विशेषताएं (Why Choose Us)</a></li>
              <li><a href="#process" className={styles.link}>स्थापना प्रक्रिया (Installation Process)</a></li>
              <li><a href="#gallery" className={styles.link}>गैलरी (Installation Gallery)</a></li>
              <li><a href="#faq" className={styles.link}>अक्सर पूछे जाने वाले सवाल (FAQ)</a></li>
              <li><a href="#enquiry-form" className={styles.link}>मुफ्त साइट सर्वे बुक करें</a></li>
            </ul>
          </div>

          {/* Col 4: Legal & Policies */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>कानूनी एवं नीतियां</h4>
            <ul className={styles.linkList}>
              <li>
                <Link href="/privacy" className={styles.link}>
                  गोपनीयता नीति (Privacy Policy)
                </Link>
              </li>
              <li>
                <Link href="/terms" className={styles.link}>
                  उपयोग की शर्तें (Terms of Use)
                </Link>
              </li>
              <li>
                <a
                  href="https://pmsuryaghar.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  पीएम सूर्य घर आधिकारिक पोर्टल ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 9: Mandatory Legal Disclaimers */}
        <div className={styles.disclaimerBox}>
          <h5 className={styles.disclaimerHeading}>महत्वपूर्ण कानूनी अस्वीकरण (Important Legal Disclaimers):</h5>
          <p className={styles.disclaimerText}>
            <strong>* UPNEDA वेंडर कोड एवं चैनल पार्टनरशिप:</strong> UPNEDA Vendor Code <code>AGC2609282705</code> मूल रूप से उत्तर प्रदेश सरकार के एम्पैनल्ड वेंडर <strong>Radha Enterprises (राधा एंटरप्राइजेज)</strong> का है। शिवआशुतोष सोलर एजेंसी (Shivashutosh Solar Agency), राधा एंटरप्राइजेज की वैध अधिकृत चैनल पार्टनर (Authorized Channel Partner) के रूप में कार्य करती है तथा समस्त तकनीकी स्थापना व सब्सिडी समन्वय अधिकृत वेंडर के माध्यम से निष्पादित किए जाते हैं।
          </p>
          <p className={styles.disclaimerText}>
            <strong>* प्रभावी लागत ₹0 एवं ZERO DOWN PAYMENT:</strong> *प्रभावी लागत ग्राहक की पात्रता, स्वीकृत सरकारी सब्सिडी, वास्तविक इंस्टॉलेशन लागत और लागू वित्तीय शर्तों पर निर्भर करती है। ZERO DOWN PAYMENT वित्तीय योजनाओं के अंतर्गत पात्र आवासीय ग्राहकों को बिना शुरुआती अग्रिम भुगतान के इंस्टॉलेशन का विकल्प मिलता है। सब्सिडी स्वीकृति योजना की शर्तों एवं डिस्कॉम सत्यापन पर निर्भर है। किसी भी ग्राहक को अंतिम शून्य देय राशि अथवा शून्य बिजली बिल की झूठी गारंटी नहीं दी जाती।
          </p>
          <p className={styles.disclaimerText}>
            <strong>* वारंटी नियम:</strong> सोलर पैनल की परफॉर्मेंस वारंटी निर्माता की नियम एवं शर्तों के अनुसार लागू होगी। इन्वर्टर और बैटरी की वारंटी अलग-अलग होगी।
          </p>
          <p className={styles.disclaimerText}>
            <strong>* सब्सिडी स्वीकृति:</strong> सरकारी सब्सिडी सीधे भारत सरकार के नवीन एवं नवीकरणीय ऊर्जा मंत्रालय (MNRE) और संबंधित डिस्कॉम द्वारा निर्धारित नियमों, बजट और तकनीकी मानकों के अनुसार स्वीकृत की जाती है। शिवआशुतोष सोलर सिस्टम्स सब्सिडी प्रक्रिया में पूर्ण सहयोग प्रदान करता है परंतु किसी भी ग्राहक को सरकारी स्वीकृति का स्वतंत्र गारंटीकृत दावा नहीं करता।
          </p>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <div className={styles.vendorFooterNotice}>
            <span>UPNEDA Empanelled Vendor: <strong>Radha Enterprises</strong> (Vendor Code: <code>AGC2609282705</code>)</span>
            <span className={styles.noticeSep}>|</span>
            <span>Authorized Channel Partner: <strong>Shivashutosh Solar Agency</strong></span>
          </div>
          <p className={styles.copy}>
            © {currentYear} Shivashutosh Solar Systems (A division of Shivashutosh Labs). सर्वाधिकार सुरक्षित।
          </p>
        </div>
      </div>
    </footer>
  );
}

