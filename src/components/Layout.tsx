import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="CleanGraffiti"
          navItems={[
            {
              name: "Über uns",
              href: "#about"
            },
            {
              name: "Leistungen",
              href: "#services"
            },
            {
              name: "Zahlen & Fakten",
              href: "#metrics-tray-counters"
            },
            {
              name: "Kundenstimmen",
              href: "#customers"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Kontakt aufnehmen",
            href: "#contact-dark-form-card"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="CleanGraffiti"
          wordmark="CleanGraffiti."
          columns={[
            {
              title: "Leistungen",
              links: [
                {
                  text: "Graffiti-Entfernung",
                  href: "#services"
                },
                {
                  text: "Fassadenreinigung",
                  href: "#services"
                },
                {
                  text: "Schattenentfernung",
                  href: "#services"
                },
                {
                  text: "Fassadenschutz",
                  href: "#services"
                }
              ]
            },
            {
              title: "Unternehmen",
              links: [
                {
                  text: "Über uns",
                  href: "#about"
                },
                {
                  text: "Referenzen",
                  href: "#customers"
                },
                {
                  text: "Erfolge & Fakten",
                  href: "#metrics-tray-counters"
                }
              ]
            },
            {
              title: "Hilfe & Service",
              links: [
                {
                  text: "Häufige Fragen",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Ersteinschätzung",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Angebot anfordern",
                  href: "#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Kontakt",
              links: [
                {
                  text: "030 4567890",
                  href: "tel:0304567890"
                },
                {
                  text: "info@cleangraffiti.de",
                  href: "mailto:info@cleangraffiti.de"
                },
                {
                  text: "Impressum",
                  href: "#"
                },
                {
                  text: "Datenschutz",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 CleanGraffiti. Alle Rechte vorbehalten."
          topText="Nach oben"
        />
      </footer>
    </div>
  );
}
