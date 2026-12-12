import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { Calendar, Globe, Mail, MessageCircle, Phone } from "lucide-react";
import { agence, cartes, type SlugCarte } from "@/lib/cartes";
import { ogBase } from "@/lib/seo";
import { CarteSynode3D } from "@/components/carte/carte-synode-3d";
import { ActionsCarte } from "@/components/carte/actions-carte";
import { IconeLinkedIn, rang } from "@/components/carte/outils";

/**
 * LA PAGE D'UNE CARTE DE VISITE VIRTUELLE (12/12/2026) : `/antonino`,
 * `/killian`. Plein écran, sans le menu ni le pied de page du site.
 *
 * Téléphone (référence 390 × 844) : le logo, la carte qui se retourne,
 * l'indice, le nom, les deux boutons, les six actions, la baseline.
 * Ordinateur (900 px et plus) : la carte à gauche, le reste à droite.
 */

const DESCRIPTION =
  "Cofondateur & développeur chez Synode, agence de développement logiciel & IA à Bruxelles. Enregistrez mon contact en un geste.";

export function metadataCarte(slug: SlugCarte): Metadata {
  const carte = cartes[slug];
  const titre = `${carte.prenom} ${carte.nom} · ${agence.nom}`;
  return {
    title: { absolute: titre },
    description: DESCRIPTION,
    alternates: { canonical: `/${slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      ...ogBase("fr"),
      type: "profile",
      firstName: carte.prenom,
      lastName: carte.nom,
      title: titre,
      description: DESCRIPTION,
      url: `/${slug}`,
    },
    twitter: { card: "summary_large_image", title: titre, description: DESCRIPTION },
  };
}

type Action = {
  titre: string;
  sousTitre: string;
  href: string;
  icone: ReactNode;
  nouvelOnglet?: boolean;
};

export function PageCarte({ slug }: { slug: SlugCarte }) {
  const carte = cartes[slug];
  const actions: Action[] = [
    {
      titre: "Appeler",
      sousTitre: carte.telephone,
      href: `tel:${carte.telephoneE164}`,
      icone: <Phone strokeWidth={1.6} aria-hidden="true" />,
    },
    {
      titre: "WhatsApp",
      sousTitre: "Écrire un message",
      href: `https://wa.me/${carte.whatsapp}`,
      icone: <MessageCircle strokeWidth={1.6} aria-hidden="true" />,
      nouvelOnglet: true,
    },
    {
      titre: "E-mail",
      sousTitre: carte.email,
      href: `mailto:${carte.email}`,
      icone: <Mail strokeWidth={1.6} aria-hidden="true" />,
    },
    {
      titre: "Rendez-vous",
      sousTitre: "Réserver un appel",
      href: agence.rendezVous,
      icone: <Calendar strokeWidth={1.6} aria-hidden="true" />,
    },
    {
      titre: "LinkedIn",
      sousTitre: "Voir le profil",
      href: carte.linkedin,
      icone: <IconeLinkedIn />,
      nouvelOnglet: true,
    },
    {
      titre: "Site web",
      sousTitre: agence.siteAffiche,
      href: agence.site,
      icone: <Globe strokeWidth={1.6} aria-hidden="true" />,
    },
  ];

  return (
    <div className="cv-page">
      <div className="cv-fond" aria-hidden="true">
        <Image src="/cartes/fond-carte.jpg" alt="" fill sizes="100vw" preload />
      </div>

      <div className="cv-contenu">
        <header>
          <Image
            className="cv-logo cv-apparait"
            style={rang(0)}
            src="/cartes/logo-synode-blanc.png"
            alt="Synode Agency"
            width={1200}
            height={260}
            sizes="92px"
            preload
          />
        </header>

        <main className="cv-principal">
          <div className="cv-gauche">
            <CarteSynode3D carte={carte} />
          </div>

          <div className="cv-droite">
            <h1 className="cv-nom cv-apparait" style={rang(3)}>
              <span className="cv-nom-prenom">{carte.prenom}</span> <span className="cv-nom-famille">{carte.nom}</span>
            </h1>
            <p className="cv-fonction cv-apparait" style={rang(4)}>
              {carte.fonction}
            </p>

            <ActionsCarte carte={carte} />

            <ul className="cv-actions cv-apparait" style={rang(7)} aria-label={`Contacter ${carte.prenom}`}>
              {actions.map((action) => (
                <li key={action.titre}>
                  <a
                    className="cv-tuile"
                    href={action.href}
                    {...(action.nouvelOnglet ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {action.icone}
                    <span className="cv-tuile-texte">
                      <span className="cv-tuile-titre">{action.titre}</span>
                      <span className="cv-tuile-sous-titre">{action.sousTitre}</span>
                    </span>
                    {action.nouvelOnglet && <span className="cv-invisible"> (nouvel onglet)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </main>

        <footer className="cv-pied cv-apparait" style={rang(8)}>
          {agence.baseline}
        </footer>
      </div>
    </div>
  );
}
