import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, ChevronRight, Mail, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { lazy, Suspense, useState } from "react";
import {
  categories,
  deviceOptions,
  devices,
  faqs,
  features,
  pricingPlans,
  qualityOptions,
  getWhatsAppUrl,
  siteConfig,
  stats,
  steps,
  trustBullets
} from "../data/site";

const HeroScene = lazy(() => import("./HeroScene"));

gsap.registerPlugin(ScrollTrigger);

export function RevealRoot({ children }: { children: React.ReactNode }) {
  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 84%" }
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return <>{children}</>;
}

export function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <motion.span className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          IPTV premium en France
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
          <span>{siteConfig.keyword}</span> – une experience au style international.
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
          {siteConfig.brand} vous propose des packs IPTV en HD et 4K selon le contenu, compatibles
          avec vos ecrans et simples a commander.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
          <a className="btn btn-primary" href="/tarifs">
            Voir les tarifs <ChevronRight size={18} />
          </a>
          <a className="btn btn-secondary" href="/contactez-nous">
            Demander un essai
          </a>
        </motion.div>
      </div>
      <Suspense fallback={<div className="hero-scene hero-scene-fallback" />}>
        <HeroScene />
      </Suspense>
    </section>
  );
}

export function StatsBand() {
  return (
    <section className="stats-band reveal">
      {stats.map((item) => (
        <div key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </section>
  );
}

export function FeatureGrid({ keyword = siteConfig.keyword }: { keyword?: string }) {
  return (
    <section className="section">
      <SectionHeading eyebrow="Pourquoi nous choisir" title={`${keyword} – les avantages pour votre foyer`} />
      <div className="grid features-grid">
        {features.map((item) => (
          <motion.article className="feature-card reveal" key={item.title} whileHover={{ y: -8 }}>
            <item.icon />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function CategoryShowcase() {
  return (
    <section className="section section-muted">
      <SectionHeading eyebrow="Catalogue" title={`${siteConfig.keyword} – sport, cinema, series et famille`} />
      <div className="category-grid">
        {categories.map((item) => (
          <article className={`category-card ${item.tone} reveal`} key={item.title}>
            <img src={item.image} alt={item.alt} loading="lazy" />
            <div className="category-orbit" />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function PricingPreview({ full = false }: { full?: boolean }) {
  const [selectedQuality, setSelectedQuality] = useState(qualityOptions[1].value);
  const [selectedDevices, setSelectedDevices] = useState(deviceOptions[0].value);
  const deviceLabel = deviceOptions.find((option) => option.value === selectedDevices)?.label ?? "1 appareil";
  const quality = qualityOptions.find((option) => option.value === selectedQuality) ?? qualityOptions[1];

  return (
    <section className="section" id="tarifs">
      <SectionHeading
        eyebrow="Tarifs"
        title={full ? "Tarifs IPTV Premium – choisissez votre offre" : `${siteConfig.keyword} – packs par duree`}
        text="Selectionnez Basique ou Premium, le nombre d'appareils, puis choisissez la duree adaptee a votre besoin."
      />
      <div className="pricing-quality-tabs" role="tablist" aria-label="Type d'offre">
        {qualityOptions.map((option) => (
          <button
            className={selectedQuality === option.value ? "active" : ""}
            key={option.value}
            type="button"
            role="tab"
            aria-selected={selectedQuality === option.value}
            onClick={() => setSelectedQuality(option.value)}
          >
            <strong>{option.label}</strong>
            <span>{option.description}</span>
          </button>
        ))}
      </div>
      <div className="pricing-device-tabs" role="tablist" aria-label="Nombre d'appareils">
        {deviceOptions.map((option) => (
          <button
            className={selectedDevices === option.value ? "active" : ""}
            key={option.value}
            type="button"
            role="tab"
            aria-selected={selectedDevices === option.value}
            onClick={() => setSelectedDevices(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          className="pricing-selection-pill"
          key={`pill-${selectedQuality}-${selectedDevices}`}
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          Configuration active : <strong>{quality.label}</strong> · <strong>{deviceLabel}</strong>
        </motion.div>
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <motion.div
          className="pricing-grid"
          key={`pricing-${selectedQuality}-${selectedDevices}`}
          initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -18, filter: "blur(10px)" }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          {pricingPlans.map((plan, index) => {
            const price = plan.prices[selectedQuality as keyof typeof plan.prices][selectedDevices as 1 | 2 | 3];

            return (
              <motion.article
                className={`pricing-card reveal ${plan.highlighted ? "highlighted" : ""}`}
                key={plan.name}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: index * 0.035 }}
                whileHover={{ y: -10 }}
              >
                <span className="plan-badge">{plan.badge}</span>
                <h3>{plan.name}</h3>
                <p className="duration">{plan.duration}</p>
                <strong>{price}</strong>
                <p className="price-note">{plan.note}</p>
                <ul>
                  <li>
                    <Check size={16} /> {deviceLabel}
                  </li>
                  {quality.features.map((feature) => (
                    <li key={feature}>
                      <Check size={16} /> {feature}
                    </li>
                  ))}
                </ul>
                <a
                  className={plan.highlighted ? "btn btn-primary" : "btn btn-secondary"}
                  href={getWhatsAppUrl(
                    `Bonjour, je souhaite commander ${quality.label} - ${plan.duration} - ${deviceLabel} - ${price}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Commander
                </a>
              </motion.article>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

export function StepsSection({ keyword = siteConfig.keyword }: { keyword?: string }) {
  return (
    <section className="section section-muted">
      <SectionHeading eyebrow="Installation" title={`${keyword} – un parcours simple en trois etapes`} />
      <div className="steps-grid">
        {steps.map((step, index) => (
          <article className="step-card reveal" key={step.title}>
            <span>0{index + 1}</span>
            <step.icon />
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function DevicesSection({ keyword = siteConfig.keyword }: { keyword?: string }) {
  return (
    <section className="section">
      <SectionHeading eyebrow="Compatibilite" title={`${keyword} – une experience pensee pour tous les ecrans`} />
      <div className="device-grid">
        {devices.map((device) => (
          <div className="device-pill reveal" key={device}>
            {device}
          </div>
        ))}
      </div>
    </section>
  );
}

export function TrustSection({ keyword = siteConfig.keyword }: { keyword?: string }) {
  return (
    <section className="trust-panel reveal">
      <div>
        <span className="eyebrow">Notre service</span>
        <h2>{keyword} – un service pense pour les foyers en France</h2>
      </div>
      <ul>
        {trustBullets.map((item) => (
          <li key={item}>
            <Check size={18} /> {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FAQSection({ keyword = siteConfig.keyword }: { keyword?: string }) {
  return (
    <section className="section">
      <SectionHeading eyebrow="FAQ" title={`${keyword} – questions frequentes`} />
      <div className="faq-list">
        {faqs.map((faq) => (
          <details className="faq-item reveal" key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function sendOnWhatsApp(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const phone = data.get("telephone");
  const message = `Bonjour, je suis ${data.get("nom")}.${phone ? ` Telephone : ${phone}.` : ""}\n${data.get("message")}`;
  window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}

export function ContactPanel() {
  return (
    <section className="section contact-layout">
      <div>
        <span className="eyebrow">Contact</span>
        <h1>Contact IPTV Premium – contactez-nous</h1>
        <p>
          Une question, une demande d'essai ou un pack a commander ? Remplissez le formulaire : votre
          message s'ouvre dans WhatsApp, il ne vous reste plus qu'a l'envoyer.
        </p>
        <div className="contact-methods">
          <span>
            <Mail size={18} /> {siteConfig.email}
          </span>
          <span>
            <Send size={18} /> WhatsApp : {siteConfig.whatsapp}
          </span>
        </div>
      </div>
      <form className="contact-form" onSubmit={sendOnWhatsApp}>
        <label>
          Nom
          <input name="nom" placeholder="Votre nom" autoComplete="name" required />
        </label>
        <label>
          Telephone
          <input name="telephone" type="tel" placeholder="+33 ..." autoComplete="tel" />
        </label>
        <label>
          Message
          <textarea name="message" placeholder="Votre demande" rows={5} required />
        </label>
        <button className="btn btn-primary" type="submit">
          Envoyer sur WhatsApp
        </button>
        <p className="form-note">
          Vos donnees servent uniquement a traiter votre demande et sont transmises via WhatsApp. Pour en savoir plus
          et exercer vos droits, consultez la <a href="/confidentialite">politique de confidentialite</a>.
        </p>
      </form>
    </section>
  );
}

export function FinalCTA({ keyword = siteConfig.keyword }: { keyword?: string }) {
  return (
    <section className="final-cta reveal">
      <div className="final-cta-copy">
        <span className="eyebrow">Commander</span>
        <h2>{keyword} – pret a choisir votre pack ?</h2>
        <p>Dites-nous combien d'appareils vous utilisez et pour quelle duree : nous vous aidons a choisir le bon pack.</p>
      </div>
      <div className="final-cta-action">
        <a className="btn btn-primary" href="/contactez-nous">
          Contacter un conseiller
        </a>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
