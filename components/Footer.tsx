import Link from "next/link";
import { getContent } from "@/lib/content-store";

const heading = "text-sm font-semibold text-[#183e31]";
const link = "text-sm text-slate-600 transition-colors hover:text-[#183e31]";

function lines(value: string) {
  return value.split("\n").map((line) => (
    <span key={line}>
      {line}
      <br />
    </span>
  ));
}

/** Pied de page commun (accueil et pages intérieures) : marque, plan du site, informations, coordonnées. */
export async function Footer() {
  const { footer, chrome } = await getContent();
  return (
    <footer
      className="w-full border-t border-slate-200 bg-white text-[#183e31]"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-6 py-14 md:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="col-span-2 lg:col-span-5">
          <Link href="/" className="inline-flex items-center gap-3">
            <img src="/images/logo.png" alt="" width={64} height={59} className="h-16 w-auto object-contain" />
            <span className="flex flex-col">
              <span className="font-brand text-2xl font-semibold uppercase tracking-wider">{chrome.brand}</span>
              <span className="text-xs uppercase tracking-widest text-slate-500">Collège &amp; lycée de garçons</span>
            </span>
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-600">
            Chercher le Vrai, contempler le Beau, choisir le Bien : apprendre à être libre pour mieux se donner.
          </p>
          <p className="mt-3 text-sm text-slate-500">Courbevoie et Bois-Colombes</p>
        </div>

        <nav aria-label="Plan du site" className="lg:col-span-2">
          <h2 className={heading}>Le site</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {chrome.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Informations" className="lg:col-span-2">
          <h2 className={heading}>Informations</h2>
          <ul className="mt-4 flex flex-col gap-3">
            <li>
              <a href={chrome.ecoleDirecteHref} target="_blank" rel="noopener noreferrer" className={link}>
                {chrome.ecoleDirecte}
              </a>
            </li>
            <li>
              <Link href="/mentions-legales" className={link}>
                {footer.legalMentions}
              </Link>
            </li>
            <li>
              <Link href="/confidentialite" className={link}>
                {footer.legalPrivacy}
              </Link>
            </li>
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-3">
          <h2 className={heading}>{footer.contactTitle}</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600">
            <p>
              <span className="font-medium text-[#183e31]">Collège Hautefeuille</span>
              <br />
              {lines(footer.addressCourbevoie)}
            </p>
            <p>
              <span className="font-medium text-[#183e31]">Lycée Hautefeuille</span>
              <br />
              {lines(footer.addressBoisColombes)}
            </p>
            <a href={footer.phoneHref} className={link}>
              {footer.phone}
            </a>
            <a href={`mailto:${footer.email}`} className={`${link} break-all`}>
              {footer.email}
            </a>
          </div>
        </div>
      </div>
      <p className="border-t border-slate-200 px-6 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Collège Lycée Hautefeuille. Tous droits réservés.
      </p>
    </footer>
  );
}
