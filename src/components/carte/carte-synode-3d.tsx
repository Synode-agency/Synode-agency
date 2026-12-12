"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as PointerEventReact } from "react";
import { Globe, Mail, Phone, RotateCw } from "lucide-react";
import { agence, type Carte } from "@/lib/cartes";
import { rang } from "@/components/carte/outils";

/** L'inclinaison maximale de la carte qui suit la souris, en degrés. */
const INCLINAISON_MAX = 8;

/** Les couches de la tranche, empilées entre le recto et le verso. */
const COUCHES = 12;

/**
 * Chaque couche : sa place dans l'épaisseur (de -0,46 côté verso à +0,46
 * côté recto, en fraction de `--cv-epaisseur`) et sa couleur. Les deux du
 * milieu forment l'âme bleu clair.
 */
const TRANCHE = Array.from({ length: COUCHES }, (_, i) => {
  const f = (i + 0.5) / COUCHES - 0.5;
  return { f, couche: Math.abs(f) < 0.1 ? "coeur" : f > 0 ? "recto" : "verso" };
});

/**
 * LA CARTE DE VISITE EN 3D, recto bleu nuit et verso blanc, identique à la
 * carte imprimée (12/12/2026).
 *
 * Elle se retourne au clic, au toucher, au clavier (Entrée, Espace) et d'un
 * glissement horizontal du doigt. Le bouton qui la retourne est posé SOUS
 * la carte, à la même taille : la carte laisse passer les clics
 * (`pointer-events: none`), sauf ses liens du verso (téléphone, e-mails,
 * site), qui restent cliquables. Un lien à l'intérieur d'un bouton serait
 * du HTML invalide. La face cachée est `inert` : ses liens sortent de la
 * tabulation.
 *
 * Sur un ordinateur, la carte s'incline en plus vers la souris (±8°) et
 * revient doucement au centre. Moins de mouvement demandé : un fondu
 * remplace la rotation, et rien ne s'incline (voir `carte.css`).
 *
 * LA BRILLANCE (12/12/2026, demande d'Antonino : « que ça fasse waouh ») :
 * le logo du recto en argent brossé, traversé d'un éclat toutes les
 * quelques secondes ; une lueur derrière lui, une arête de lumière, un
 * reflet glacé qui suit la souris, et une bande de lumière qui balaie la
 * carte à son arrivée et à chaque retournement.
 *
 * L'ÉPAISSEUR (12/12/2026) : douze fines couches entre les deux faces
 * forment une vraie tranche, bleu nuit côté recto, blanche côté verso, à
 * âme bleu clair. Elle se voit pendant le retournement, à l'arrivée et
 * quand la carte s'incline.
 */
export function CarteSynode3D({ carte }: { carte: Carte }) {
  const [retournee, setRetournee] = useState(false);
  /* Le nombre de retournements : la bande de lumière est recréée à chacun,
     ce qui relance son passage. */
  const [tours, setTours] = useState(0);
  const zone = useRef<HTMLDivElement>(null);
  const inclinaison = useRef<HTMLDivElement>(null);
  const depart = useRef<{ x: number; y: number; id: number } | null>(null);
  const ignorerClic = useRef(false);

  const basculer = () => {
    setRetournee((r) => !r);
    setTours((t) => t + 1);
  };

  /* L'inclinaison qui suit la souris : écrite directement sur l'élément,
     une fois par image, sans repasser par React. */
  useEffect(() => {
    const element = zone.current;
    const cible = inclinaison.current;
    if (!element || !cible) return;
    const souris = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)");
    let image = 0;

    const bouger = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !souris.matches || calme.matches) return;
      const r = element.getBoundingClientRect();
      const x = Math.min(Math.max((e.clientX - r.left) / r.width - 0.5, -0.5), 0.5);
      const y = Math.min(Math.max((e.clientY - r.top) / r.height - 0.5, -0.5), 0.5);
      cancelAnimationFrame(image);
      image = requestAnimationFrame(() => {
        cible.style.transform = `rotateX(${(-y * 2 * INCLINAISON_MAX).toFixed(2)}deg) rotateY(${(x * 2 * INCLINAISON_MAX).toFixed(2)}deg)`;
        /* Le reflet glacé suit la souris, l'argent du logo aussi. */
        cible.style.setProperty("--cv-rx", `${((x + 0.5) * 100).toFixed(1)}%`);
        cible.style.setProperty("--cv-ry", `${((y + 0.5) * 100).toFixed(1)}%`);
        cible.style.setProperty("--cv-mx", x.toFixed(3));
        cible.dataset.survol = "true";
      });
    };
    const quitter = () => {
      cancelAnimationFrame(image);
      cible.style.transform = "";
      for (const nom of ["--cv-rx", "--cv-ry", "--cv-mx"]) cible.style.removeProperty(nom);
      delete cible.dataset.survol;
    };

    element.addEventListener("pointermove", bouger);
    element.addEventListener("pointerleave", quitter);
    return () => {
      cancelAnimationFrame(image);
      element.removeEventListener("pointermove", bouger);
      element.removeEventListener("pointerleave", quitter);
    };
  }, []);

  /* Le glissement horizontal du doigt retourne la carte. */
  const debutGlisse = (e: PointerEventReact) => {
    depart.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const finGlisse = (e: PointerEventReact) => {
    const d = depart.current;
    depart.current = null;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      basculer();
      /* Le navigateur peut encore envoyer un clic : il ne doit pas
         retourner la carte une seconde fois. */
      ignorerClic.current = true;
      window.setTimeout(() => (ignorerClic.current = false), 400);
    }
  };

  return (
    <>
      <div className="cv-carte" ref={zone}>
        <button
          type="button"
          className="cv-carte-bouton"
          aria-label="Retourner la carte"
          aria-pressed={retournee}
          onClick={(e) => {
            /* `detail` vaut 0 pour Entrée et Espace : le clavier n'est
               jamais ignoré, seulement le clic qui suit un glissement. */
            if (ignorerClic.current && e.detail > 0) return;
            basculer();
          }}
          onPointerDown={debutGlisse}
          onPointerUp={finGlisse}
          onPointerCancel={() => (depart.current = null)}
        />
        <div className="cv-carte-entree">
          <div className="cv-carte-pose">
            <div className="cv-carte-inclinaison" ref={inclinaison}>
              <div className="cv-carte-flip" data-retournee={retournee}>
                {TRANCHE.map(({ f, couche }) => (
                  <span
                    key={f}
                    className="cv-tranche"
                    data-couche={couche}
                    style={{ "--cv-f": f.toFixed(4) } as CSSProperties}
                  />
                ))}
                <div className="cv-face cv-recto" aria-hidden="true" inert={retournee}>
                  <Image
                    src="/cartes/fond-carte.jpg"
                    alt=""
                    fill
                    sizes="(min-width: 900px) 480px, (min-width: 420px) 372px, calc(100vw - 48px)"
                    className="cv-recto-fond"
                    preload
                  />
                  <span className="cv-recto-lueur" />
                  {/* Le logo en argent : un dégradé découpé à la forme du
                      logo (`logo-synode-masque.png`, 9 Ko). */}
                  <span className="cv-recto-logo">
                    <span className="cv-argent" />
                  </span>
                  <span className="cv-reflet" />
                  <span key={tours} className="cv-balayage" data-arrivee={tours === 0} />
                </div>

                <div className="cv-face cv-verso" inert={!retournee}>
                  <div className="cv-verso-gauche">
                    <div className="cv-verso-haut">
                      <Image
                        src="/cartes/n-synode-marine.png"
                        alt="Synode"
                        width={320}
                        height={253}
                        sizes="(min-width: 900px) 40px, 30px"
                        className="cv-verso-n"
                      />
                      <p className="cv-verso-baseline">
                        Agence de développement
                        <br />
                        logiciel & IA · {agence.ville}
                      </p>
                    </div>
                    <div className="cv-verso-bas">
                      <p className="cv-verso-prenom">{carte.prenom}</p>
                      <p className="cv-verso-nom">{carte.nom}</p>
                      <p className="cv-verso-fonction">
                        {carte.fonction.split(" · ").map((mot, i) => (
                          <span key={mot}>
                            {i > 0 && <br />}
                            {mot}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>

                  <div className="cv-verso-droite">
                    <div className="cv-verso-filet" />
                    <ul className="cv-verso-contacts">
                      <li>
                        <a className="cv-verso-contact" href={`tel:${carte.telephoneE164}`}>
                          <Phone aria-hidden="true" strokeWidth={1.75} />
                          <span>{carte.telephone}</span>
                        </a>
                      </li>
                      <li>
                        <a className="cv-verso-contact" href={`mailto:${carte.email}`}>
                          <Mail aria-hidden="true" strokeWidth={1.75} />
                          <span>{carte.email}</span>
                        </a>
                      </li>
                      <li>
                        <a className="cv-verso-contact" href={`mailto:${agence.emailContact}`}>
                          <Mail aria-hidden="true" strokeWidth={1.75} />
                          <span>{agence.emailContact}</span>
                        </a>
                      </li>
                      <li>
                        <a className="cv-verso-contact" href={agence.site}>
                          <Globe aria-hidden="true" strokeWidth={1.75} />
                          <span>{agence.siteAffiche}</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                  <span className="cv-reflet" />
                  <span key={tours} className="cv-balayage" data-arrivee={tours === 0} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="cv-indice cv-apparait" style={rang(2)}>
        <RotateCw aria-hidden="true" strokeWidth={2} />
        <span className="cv-indice-doigt">
          {retournee ? "Touchez pour revoir le recto" : "Touchez la carte pour la retourner"}
        </span>
        <span className="cv-indice-souris">
          {retournee ? "Cliquez pour revoir le recto" : "Cliquez sur la carte pour la retourner"}
        </span>
      </p>
    </>
  );
}
