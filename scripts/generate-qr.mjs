/**
 * LES QR CODES DES CARTES DE VISITE VIRTUELLES (12/12/2026).
 *
 * Génère, pour chaque carte, `public/cartes/qr/qr-<slug>.png` (1024 × 1024)
 * et `qr-<slug>.svg` : bleu nuit #0C1224 sur blanc, marge de 3 modules,
 * correction d'erreur M. Ce sont les QR codes gardés dans nos photos et
 * affichés dans la feuille « Partager la carte ».
 *
 * Lancer : `npm run qr`, à relancer seulement si une adresse change.
 *
 * ⚠ Les slugs doivent rester ceux de `src/lib/cartes.ts` (la source de
 * vérité des pages) : un QR code imprimé ne se corrige plus.
 */
import { mkdir, writeFile } from "node:fs/promises";
import QRCode from "qrcode";

const SITE = "https://synode-agency.com";
const SLUGS = ["antonino", "killian"];
const DOSSIER = new URL("../public/cartes/qr/", import.meta.url);

const options = {
  errorCorrectionLevel: "M",
  margin: 3,
  color: { dark: "#0C1224", light: "#FFFFFF" },
};

await mkdir(DOSSIER, { recursive: true });

for (const slug of SLUGS) {
  const url = `${SITE}/${slug}`;
  await QRCode.toFile(new URL(`qr-${slug}.png`, DOSSIER).pathname, url, { ...options, type: "png", width: 1024 });
  const svg = await QRCode.toString(url, { ...options, type: "svg" });
  await writeFile(new URL(`qr-${slug}.svg`, DOSSIER), svg);
  console.log(`qr-${slug} : ${url}`);
}
