import { Layout } from "./components/Layout";
import { SeoEffect } from "./components/SeoEffect";
import {
  CategoryShowcase,
  ContactPanel,
  DevicesSection,
  FAQSection,
  FeatureGrid,
  FinalCTA,
  Hero,
  PricingPreview,
  RevealRoot,
  SectionHeading,
  StatsBand,
  StepsSection,
  TrustSection
} from "./components/Sections";
import { aboutValues, blogPosts, faqs, siteConfig } from "./data/site";
import { baseOrganizationSchema, breadcrumbSchema, iptvServiceSchema } from "./lib/seo";

const descriptions = {
  home: "Decouvrez Mon IPTV Premium, une offre IPTV premium en France avec packs flexibles, compatibilite multi-appareils, support client et commande rapide via WhatsApp.",
  tarifs: "Tarifs IPTV Premium en France: offres Basique et Premium selon la duree et le nombre d'appareils pour Mon IPTV Premium.",
  abonnement:
    "Choisissez un abonnement IPTV premium en France avec une experience stable, compatible multi-appareils, packs Basique ou Premium et accompagnement simple.",
  contact: "Contactez Mon IPTV Premium pour une demande d'information, un essai ou une commande via WhatsApp.",
  about: "A propos de Mon IPTV Premium: une marque IPTV premium orientee clarte, design international et experience France.",
  blog: "Blog IPTV Premium: guides, conseils et articles pour comprendre l'IPTV premium en France.",
  legal: "Informations legales de Mon IPTV Premium.",
  sitemap: "Plan du site Mon IPTV Premium: acces rapide aux pages principales, aux offres IPTV, au contact et aux informations legales."
};

export default function App({ path: pathname }: { path: string }) {
  const path = pathname.replace(/\/$/, "") || "/";

  return (
    <Layout>
      <RevealRoot>
        {path === "/" && <HomePage />}
        {path === "/tarifs" && <TarifsPage />}
        {path === "/abonnement-iptv" && <AbonnementPage />}
        {path === "/contactez-nous" && <ContactPage />}
        {path === "/a-propos-de-nous" && <AboutPage />}
        {path === "/blog" && <BlogPage />}
        {path === "/mentions-legales" && <LegalPage type="mentions" />}
        {path === "/conditions-generales" && <LegalPage type="conditions" />}
        {path === "/confidentialite" && <LegalPage type="confidentialite" />}
        {path === "/sitemap" && <SitemapPage />}
        {!knownPaths.includes(path) && <NotFoundPage />}
      </RevealRoot>
    </Layout>
  );
}

const knownPaths = [
  "/",
  "/tarifs",
  "/abonnement-iptv",
  "/contactez-nous",
  "/a-propos-de-nous",
  "/blog",
  "/mentions-legales",
  "/conditions-generales",
  "/confidentialite",
  "/sitemap"
];

const sitemapGroups = [
  {
    title: "Pages principales",
    text: "Les entrees essentielles du site pour decouvrir la marque, les offres et le contact.",
    links: [
      { label: "Accueil", href: "/", note: "Decouvrir le service et les offres" },
      { label: "Tarifs IPTV Premium", href: "/tarifs", note: "Packs Basique et Premium par duree et appareil" },
      { label: "Abonnement IPTV", href: "/abonnement-iptv", note: "Guide pour choisir et commander votre abonnement" },
      { label: "Contactez-nous", href: "/contactez-nous", note: "Formulaire de contact et WhatsApp" }
    ]
  },
  {
    title: "Confiance et contenu",
    text: "Pages utiles pour mieux connaitre le service et trouver des conseils.",
    links: [
      { label: "A propos de nous", href: "/a-propos-de-nous", note: "Valeurs, compatibilite et experience France" },
      { label: "Blog", href: "/blog", note: "Guides et articles autour de l'IPTV premium" }
    ]
  },
  {
    title: "Pages legales",
    text: "Informations administratives et conditions de consultation du site.",
    links: [
      { label: "Mentions legales", href: "/mentions-legales", note: "Editeur, hebergement et responsabilite" },
      { label: "Conditions generales", href: "/conditions-generales", note: "Offres, commande, support et utilisation" },
      { label: "Confidentialite", href: "/confidentialite", note: "Donnees, cookies, droits et securite" }
    ]
  }
];

function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  };

  return (
    <>
      <SeoEffect title={siteConfig.seoTitle} description={descriptions.home} path="/" schema={[baseOrganizationSchema, iptvServiceSchema, faqSchema]} />
      <Hero />
      <StatsBand />
      <FeatureGrid />
      <CategoryShowcase />
      <PricingPreview />
      <StepsSection />
      <DevicesSection />
      <TrustSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}

function TarifsPage() {
  return (
    <>
      <SeoEffect
        title={`Tarifs IPTV Premium | ${siteConfig.brand}`}
        description={descriptions.tarifs}
        path="/tarifs"
        schema={[baseOrganizationSchema, breadcrumbSchema([{ name: "Accueil", path: "/" }, { name: "Tarifs", path: "/tarifs" }])]}
      />
      <PageHero eyebrow="Tarifs" title="Tarifs IPTV Premium" text="Comparez les offres Basique et Premium selon la duree choisie et le nombre d'appareils a connecter." />
      <PricingPreview full />
      <section className="section section-muted">
        <SectionHeading eyebrow="Comparaison" title="Tarifs IPTV Premium – ce qui est inclus dans chaque offre" />
        <div className="compare-box reveal">
          <div>Qualite HD/4K selon contenus</div>
          <div>Compatibilite multi-appareils</div>
          <div>Conseils d'installation</div>
          <div>Support client</div>
        </div>
        <p className="section-note reveal">
          Pour comprendre quel pack choisir, consultez aussi le guide
          <a href="/abonnement-iptv"> abonnement IPTV premium France</a>.
        </p>
      </section>
      <FAQSection keyword="Tarifs IPTV Premium" />
    </>
  );
}

function AbonnementPage() {
  const abonnementFaqs = [
    {
      question: "Qu'est-ce qu'un abonnement IPTV premium ?",
      answer:
        "Un abonnement IPTV premium est une offre de television par internet organisee autour de la stabilite, de la qualite HD ou 4K selon contenu, de la compatibilite multi-appareils et de l'accompagnement client."
    },
    {
      question: "Quelle difference entre Basique et Premium ?",
      answer:
        "Basique vise une experience HD stable avec installation accompagnee. Premium ajoute le confort HD et 4K selon contenu, un anti-freeze avance et un support prioritaire."
    },
    {
      question: "Quel pack choisir pour un foyer en France ?",
      answer:
        "Un foyer peut commencer par 1 ou 3 mois pour tester, choisir 6 ou 12 mois pour l'equilibre, ou 24 mois pour une utilisation longue duree. Les options 1, 2 ou 3 appareils s'adaptent au nombre d'ecrans."
    }
  ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: abonnementFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  };

  return (
    <>
      <SeoEffect
        title={`Abonnement IPTV Premium France | ${siteConfig.brand}`}
        description={descriptions.abonnement}
        path="/abonnement-iptv"
        schema={[
          baseOrganizationSchema,
          iptvServiceSchema,
          breadcrumbSchema([{ name: "Accueil", path: "/" }, { name: "Abonnement IPTV", path: "/abonnement-iptv" }]),
          faqSchema
        ]}
      />
      <PageHero
        eyebrow="Abonnement IPTV"
        title="Abonnement IPTV premium pour la France"
        text="Comparez les packs, les appareils compatibles et les criteres qui comptent pour commander une offre IPTV premium claire."
      />
      <section className="section article-section">
        <div className="article-copy reveal">
          <div className="geo-answer-box">
            <span>Definition courte</span>
            <p>
              Un IPTV premium est une offre de television par internet concue pour offrir une
              experience plus stable, une qualite HD ou 4K selon contenu, une compatibilite avec
              plusieurs appareils et un support client plus clair qu'une offre IPTV generique.
            </p>
          </div>
          <h2>Abonnement IPTV – pourquoi choisir un IPTV premium en France ?</h2>
          <p>
            Un abonnement IPTV premium doit offrir une experience stable, une compatibilite large,
            une qualite d'image adaptee a votre connexion et un accompagnement simple au moment de
            l'installation. Mon IPTV Premium propose une offre iptv premium France avec des packs
            lisibles, des prix transparents et une commande rapide via WhatsApp.
          </p>
          <p>
            Avant de commander, vous pouvez comparer les tarifs par duree et par nombre d'appareils,
            consulter les conditions generales et nous poser vos questions sur WhatsApp.
          </p>
          <h2>Abonnement IPTV – Basique ou Premium : quelle difference ?</h2>
          <p>
            Les packs Basique conviennent aux utilisateurs qui veulent une offre iptv premium simple,
            orientee HD et installation accompagnee. Les packs Premium ajoutent une experience HD et 4K
            selon contenu, un meilleur confort anti-freeze et un support prioritaire.
          </p>
          <ul>
            <li>Basique: ideal pour demarrer avec un pack IPTV premium accessible.</li>
            <li>Premium: recommande pour profiter d'un IPTV HD 4K et d'un confort plus avance.</li>
            <li>Multi-appareils: choisissez 1, 2 ou 3 appareils selon votre foyer.</li>
          </ul>
          <h2>Abonnement IPTV – compatibilite Smart TV, mobile, tablette, ordinateur</h2>
          <p>
            L'offre convient a une utilisation multi-ecrans: Smart TV, mobile, tablette,
            ordinateur, box TV ou navigateur compatible. Cette approche iptv multi-appareils permet de
            choisir le pack qui correspond a votre usage reel.
          </p>
          <h2>Abonnement IPTV – comment commander votre pack premium</h2>
          <ol>
            <li>Comparez les <a href="/tarifs">tarifs IPTV premium</a> selon la duree et le nombre d'appareils.</li>
            <li>Choisissez Basique ou Premium, par exemple un iptv premium 12 mois si vous voulez un bon equilibre.</li>
            <li>Cliquez sur Commander pour envoyer votre pack directement sur WhatsApp.</li>
          </ol>
          <h2>Abonnement IPTV – questions frequentes</h2>
          <p>
            Vous pouvez consulter la FAQ plus bas pour verifier les points essentiels avant de commander:
            prix, compatibilite, support et fonctionnement general. Pour une question specifique,
            la page <a href="/contactez-nous">Contactez-nous</a> reste le chemin le plus direct.
          </p>
          <div className="geo-faq-list">
            {abonnementFaqs.map((faq) => (
              <article key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
        <TrustSection keyword="Abonnement IPTV" />
      </section>
      <section className="section section-muted">
        <SectionHeading
          eyebrow="Choix rapide"
          title="Abonnement IPTV – trouver le bon pack premium"
          text="Les offres sont organisees pour comparer vite la duree, le nombre d'appareils et le niveau Basique ou Premium."
        />
        <div className="grid features-grid">
          <article className="feature-card reveal">
            <h3>Pack court</h3>
            <p>1 ou 3 mois pour tester une offre iptv premium sans engagement long.</p>
          </article>
          <article className="feature-card reveal">
            <h3>Pack equilibre</h3>
            <p>6 ou 12 mois pour profiter d'un meilleur confort et d'un prix plus stable.</p>
          </article>
          <article className="feature-card reveal">
            <h3>Pack longue duree</h3>
            <p>24 mois pour les foyers qui veulent une solution IPTV premium installee durablement.</p>
          </article>
        </div>
      </section>
      <FeatureGrid keyword="Abonnement IPTV" />
      <StepsSection keyword="Abonnement IPTV" />
      <FinalCTA keyword="Abonnement IPTV" />
    </>
  );
}

function ContactPage() {
  return (
    <>
      <SeoEffect
        title={`Contactez-nous | ${siteConfig.brand}`}
        description={descriptions.contact}
        path="/contactez-nous"
        schema={[baseOrganizationSchema, breadcrumbSchema([{ name: "Accueil", path: "/" }, { name: "Contactez-nous", path: "/contactez-nous" }])]}
      />
      <ContactPanel />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <SeoEffect
        title={`A propos de nous | ${siteConfig.brand}`}
        description={descriptions.about}
        path="/a-propos-de-nous"
        schema={[baseOrganizationSchema, breadcrumbSchema([{ name: "Accueil", path: "/" }, { name: "A propos", path: "/a-propos-de-nous" }])]}
      />
      <PageHero
        eyebrow="A propos"
        title={`${siteConfig.brand} – une marque pensee pour inspirer confiance`}
        text="Mon IPTV Premium met l'accent sur la clarte des offres, la simplicite de commande et l'accompagnement des foyers en France."
      />
      <section className="section">
        <div className="grid features-grid">
          {aboutValues.map((value) => (
            <article className="feature-card reveal" key={value.title}>
              <value.icon />
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>
      <DevicesSection keyword={siteConfig.brand} />
      <FinalCTA keyword={siteConfig.brand} />
    </>
  );
}

function BlogPage() {
  return (
    <>
      <SeoEffect
        title={`Blog IPTV Premium | ${siteConfig.brand}`}
        description={descriptions.blog}
        path="/blog"
        schema={[baseOrganizationSchema, breadcrumbSchema([{ name: "Accueil", path: "/" }, { name: "Blog", path: "/blog" }])]}
      />
      <PageHero eyebrow="Blog" title="Blog IPTV Premium – guides et conseils" text="Des conseils pour choisir, installer et utiliser votre IPTV premium en France." />
      <section className="section">
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article className="blog-card reveal" key={post.title}>
              <span>{post.tag}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function SitemapPage() {
  const sitemapSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Plan du site ${siteConfig.brand}`,
    itemListElement: sitemapGroups.flatMap((group) =>
      group.links.map((link, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: link.label,
        url: `${siteConfig.domain}${link.href}`
      }))
    )
  };

  return (
    <>
      <SeoEffect
        title={`Plan du site | ${siteConfig.brand}`}
        description={descriptions.sitemap}
        path="/sitemap"
        schema={[
          baseOrganizationSchema,
          breadcrumbSchema([{ name: "Accueil", path: "/" }, { name: "Plan du site", path: "/sitemap" }]),
          sitemapSchema
        ]}
      />
      <PageHero
        eyebrow="Sitemap"
        title="Plan du site"
        text="Toutes les pages importantes de Mon IPTV Premium sont regroupees ici pour trouver vite ce que vous cherchez."
      />
      <section className="section sitemap-section">
        <div className="sitemap-grid">
          {sitemapGroups.map((group) => (
            <article className="sitemap-card reveal" key={group.title}>
              <div className="sitemap-card-head">
                <span>{group.links.length}</span>
                <div>
                  <h2>Plan du site – {group.title}</h2>
                  <p>{group.text}</p>
                </div>
              </div>
              <div className="sitemap-link-list">
                {group.links.map((link) => (
                  <a href={link.href} key={link.href}>
                    <strong>{link.label}</strong>
                    <span>{link.note}</span>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="sitemap-xml reveal">
          <div>
            <span className="eyebrow">XML</span>
            <h2>Plan du site – sitemap XML technique</h2>
            <p>
              Pour Google et les moteurs de recherche, le fichier XML reste disponible separement.
            </p>
          </div>
          <a className="btn btn-secondary" href="/sitemap.xml">
            Lire sitemap.xml
          </a>
        </div>
      </section>
    </>
  );
}

function LegalPage({ type }: { type: "mentions" | "conditions" | "confidentialite" }) {
  const content = {
    mentions: {
      path: "/mentions-legales",
      title: "Mentions legales",
      intro: "Informations legales relatives au site moniptvpremium.fr et a son editeur.",
      sections: [
        {
          heading: "Editeur du site",
          paragraphs: [
            "Le site moniptvpremium.fr est edite par Mon IPTV Premium.",
            "Responsable de publication : a completer.",
            "Adresse : a completer.",
            "Email de contact : contact@moniptvpremium.fr."
          ]
        },
        {
          heading: "Hebergement",
          paragraphs: [
            "Hebergeur du site : a completer selon la plateforme de deploiement retenue.",
            "Adresse de l'hebergeur : a completer avant la mise en production."
          ]
        },
        {
          heading: "Activite du site",
          paragraphs: [
            "Mon IPTV Premium presente des offres d'abonnement IPTV destinees aux utilisateurs situes en France.",
            "Les informations affichees sur le site ont pour objectif de presenter les services, les compatibilites, les tarifs et les moyens de contact disponibles.",
            "Les prix, coordonnees commerciales et modalites definitives devront etre verifies avant toute publication commerciale."
          ]
        },
        {
          heading: "Propriete intellectuelle",
          paragraphs: [
            "L'ensemble des textes, interfaces, elements graphiques, animations, logos originaux et composants visuels presents sur le site sont la propriete de Mon IPTV Premium ou font l'objet d'une autorisation d'utilisation.",
            "Toute reproduction, representation, modification, adaptation ou exploitation totale ou partielle du site sans autorisation ecrite prealable est interdite.",
            "Le site n'utilise pas volontairement de logos, marques, affiches, noms de plateformes ou contenus appartenant a des tiers proteges."
          ]
        },
        {
          heading: "Responsabilite",
          paragraphs: [
            "Mon IPTV Premium s'efforce de fournir des informations exactes et mises a jour, mais ne garantit pas l'absence totale d'erreur ou d'omission.",
            "L'utilisateur reste responsable du choix de son offre, de la compatibilite de ses appareils, de la qualite de sa connexion internet et du respect des lois applicables dans son pays.",
            "Mon IPTV Premium ne saurait etre tenu responsable d'une interruption liee a un fournisseur d'acces internet, a une mauvaise configuration d'appareil, a une maintenance technique ou a un cas de force majeure."
          ]
        },
        {
          heading: "Contact",
          paragraphs: [
            "Pour toute question relative au site ou aux informations legales, vous pouvez ecrire a contact@moniptvpremium.fr.",
            "Les coordonnees WhatsApp et les informations administratives definitives seront ajoutees lorsque celles-ci seront confirmees."
          ]
        }
      ]
    },
    conditions: {
      path: "/conditions-generales",
      title: "Conditions generales",
      intro: "Conditions generales applicables a l'utilisation du site et a la presentation des offres Mon IPTV Premium.",
      sections: [
        {
          heading: "Objet",
          paragraphs: [
            "Les presentes conditions generales definissent les regles applicables a l'utilisation du site moniptvpremium.fr et aux demandes relatives aux offres IPTV presentees par Mon IPTV Premium.",
            "Toute commande ou demande d'information implique l'acceptation des presentes conditions, sous reserve des informations contractuelles definitives communiquees au client avant validation."
          ]
        },
        {
          heading: "Offres et disponibilite",
          paragraphs: [
            "Les offres presentees peuvent inclure differents packs selon la duree, le nombre d'appareils et le niveau de service Basique ou Premium.",
            "Les tarifs affiches sur le site sont organises par duree, nombre d'appareils et niveau de service afin de faciliter la comparaison avant commande.",
            "Mon IPTV Premium peut modifier ses offres, ses prix, ses caracteristiques et ses conditions commerciales a tout moment avant la validation d'une commande."
          ]
        },
        {
          heading: "Commande",
          paragraphs: [
            "La commande s'effectuera via le moyen de contact ou de paiement indique sur le site lorsque celui-ci sera finalise.",
            "Le client devra fournir des informations exactes afin de permettre le traitement de sa demande, notamment le type d'offre choisi, la duree, le nombre d'appareils et les informations de contact necessaires.",
            "Une commande n'est consideree comme definitive qu'apres confirmation du paiement et validation explicite par Mon IPTV Premium."
          ]
        },
        {
          heading: "Paiement",
          paragraphs: [
            "Les moyens de paiement acceptes seront indiques sur le site ou communiques au client avant validation.",
            "Mon IPTV Premium ne collecte pas de donnees bancaires directement sur la version actuelle du site.",
            "Si un prestataire de paiement externe est utilise, ses propres conditions et politiques de confidentialite s'appliqueront."
          ]
        },
        {
          heading: "Activation et utilisation",
          paragraphs: [
            "Les delais d'activation seront communiques au client lors de la commande.",
            "Le client est responsable de disposer d'une connexion internet suffisante, d'un appareil compatible et d'une application ou configuration adaptee.",
            "L'acces fourni est strictement personnel et ne doit pas etre revendu, partage publiquement ou utilise de maniere abusive."
          ]
        },
        {
          heading: "Support",
          paragraphs: [
            "Le support client accompagne le client dans la configuration et l'utilisation du service selon les moyens de contact disponibles.",
            "Les horaires, delais de reponse et niveaux de support pourront varier selon l'offre Basique ou Premium."
          ]
        },
        {
          heading: "Remboursement et reclamations",
          paragraphs: [
            "Les conditions de remboursement definitives devront etre precisees avant la mise en vente.",
            "Sauf mention contraire, les services numeriques actives rapidement peuvent etre limites en remboursement une fois l'acces fourni et utilise.",
            "Toute reclamation doit etre adressee a contact@moniptvpremium.fr avec les informations permettant d'identifier la commande et le probleme rencontre."
          ]
        },
        {
          heading: "Responsabilite du client",
          paragraphs: [
            "Le client s'engage a utiliser le service conformement aux lois applicables et aux instructions communiquees.",
            "Mon IPTV Premium ne peut etre tenu responsable d'une mauvaise utilisation, d'un appareil incompatible, d'une connexion instable ou d'un blocage provenant d'un tiers."
          ]
        },
        {
          heading: "Droit applicable",
          paragraphs: [
            "Les presentes conditions sont redigees pour une activite ciblee sur le marche francais.",
            "Les informations juridiques definitives devront etre confirmees par l'editeur du site avant publication commerciale."
          ]
        }
      ]
    },
    confidentialite: {
      path: "/confidentialite",
      title: "Politique de confidentialite",
      intro: "Comment Mon IPTV Premium traite vos donnees personnelles et comment exercer vos droits (RGPD).",
      sections: [
        {
          heading: "Responsable du traitement",
          paragraphs: [
            "Le responsable du traitement est Mon IPTV Premium, editeur du site moniptvpremium.fr. Son identite et son adresse figurent dans les mentions legales.",
            "Pour toute question sur vos donnees personnelles : contact@moniptvpremium.fr.",
            "Cette politique applique le Reglement general sur la protection des donnees (RGPD, UE 2016/679) et la loi Informatique et Libertes."
          ]
        },
        {
          heading: "Donnees collectees",
          paragraphs: [
            "Formulaire de contact : nom, message et, si vous le souhaitez, numero de telephone. Le nom et le message sont necessaires pour vous repondre. Le site n'enregistre pas ces informations : il ouvre WhatsApp avec votre message prepare, et rien ne nous parvient tant que vous ne l'envoyez pas.",
            "Commande : le bouton Commander prepare un message WhatsApp avec le pack, la duree, le nombre d'appareils et le prix choisis. En nous ecrivant, vous nous communiquez aussi votre numero et votre nom de profil WhatsApp.",
            "Email : votre adresse et le contenu de votre message si vous nous ecrivez directement.",
            "Donnees techniques traitees par l'hebergeur pour faire fonctionner et securiser le site : adresse IP, type de navigateur, pages consultees, date et heure de consultation."
          ]
        },
        {
          heading: "Finalites du traitement",
          paragraphs: [
            "Vos donnees servent a repondre a vos demandes, preparer et suivre votre commande, assurer le support client, gerer les reclamations et securiser le site.",
            "Elles ne sont pas vendues et ne servent pas a de la publicite ciblee.",
            "Aucune decision automatisee produisant des effets juridiques n'est prise a partir de vos donnees."
          ]
        },
        {
          heading: "Base legale",
          paragraphs: [
            "Demandes d'information, commandes et support : execution d'un contrat ou de mesures precontractuelles prises a votre demande (article 6.1.b du RGPD).",
            "Securite du site et preuve des echanges : interet legitime de Mon IPTV Premium (article 6.1.f du RGPD).",
            "Conservation des pieces comptables : obligation legale (article 6.1.c du RGPD)."
          ]
        },
        {
          heading: "Duree de conservation",
          paragraphs: [
            "Demandes sans commande : le temps necessaire pour y repondre et assurer le suivi de l'echange.",
            "Commandes : pendant la duree de l'abonnement, puis pendant les durees imposees par les obligations comptables et les delais legaux de reclamation.",
            "Vous pouvez demander l'effacement de vos donnees avant ces echeances, sauf lorsque la loi impose de les conserver."
          ]
        },
        {
          heading: "Destinataires",
          paragraphs: [
            "Les personnes chargees de repondre aux demandes et du support client.",
            "L'hebergeur du site et le fournisseur de messagerie, dans la limite de leur mission.",
            "WhatsApp, lorsque vous choisissez de nous ecrire par ce moyen. WhatsApp traite alors vos donnees selon sa propre politique de confidentialite."
          ]
        },
        {
          heading: "Transferts hors de l'Union europeenne",
          paragraphs: [
            "WhatsApp appartient au groupe Meta et peut transferer des donnees hors de l'Union europeenne selon les garanties decrites dans sa politique de confidentialite.",
            "Si vous preferez ne pas utiliser WhatsApp, vous pouvez nous ecrire a contact@moniptvpremium.fr."
          ]
        },
        {
          heading: "Cookies",
          paragraphs: [
            "Le site n'utilise pas de cookies de mesure d'audience, de publicite ou de suivi.",
            "Le theme clair ou sombre s'adapte a l'heure et au fuseau horaire de votre appareil, sans geolocalisation. Si vous le changez, votre choix est memorise dans le stockage de session de votre navigateur et s'efface lorsque vous fermez l'onglet. Cette information reste sur votre appareil, ne nous est pas transmise et ne necessite pas de consentement."
          ]
        },
        {
          heading: "Vos droits",
          paragraphs: [
            "Vous disposez d'un droit d'acces, de rectification, d'effacement, de limitation, d'opposition et de portabilite de vos donnees. Vous pouvez aussi definir des directives sur leur sort apres votre deces.",
            "Pour exercer ces droits, ecrivez a contact@moniptvpremium.fr. Une reponse vous est apportee dans un delai d'un mois, qui peut etre prolonge de deux mois pour une demande complexe.",
            "Si vous estimez que vos droits ne sont pas respectes, vous pouvez deposer une reclamation aupres de la CNIL sur www.cnil.fr."
          ]
        },
        {
          heading: "Securite",
          paragraphs: [
            "Mon IPTV Premium met en oeuvre des mesures raisonnables pour proteger les donnees contre l'acces non autorise, la perte, l'alteration ou la divulgation. Le site est accessible en connexion chiffree (HTTPS).",
            "Aucune transmission sur internet ne peut toutefois etre garantie comme totalement securisee."
          ]
        },
        {
          heading: "Mise a jour",
          paragraphs: [
            "La presente politique peut etre mise a jour afin de refleter les changements du site, des services ou des obligations legales.",
            "Derniere mise a jour : 23 decembre 2026."
          ]
        }
      ]
    }
  }[type];

  return (
    <>
      <SeoEffect title={`${content.title} | ${siteConfig.brand}`} description={descriptions.legal} path={content.path} />
      <PageHero eyebrow="Legal" title={content.title} text={content.intro} />
      <section className="section legal-copy">
        {content.sections.map((section) => (
          <article className="legal-section reveal" key={section.heading}>
            <h2>{content.title} – {section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>
        ))}
      </section>
    </>
  );
}

function NotFoundPage() {
  return (
    <>
      <SeoEffect title={`Page introuvable | ${siteConfig.brand}`} description="Page introuvable." path="/404" />
      <PageHero eyebrow="404" title="Page introuvable" text="La page demandee n'existe pas encore." />
    </>
  );
}

function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="page-hero">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}
