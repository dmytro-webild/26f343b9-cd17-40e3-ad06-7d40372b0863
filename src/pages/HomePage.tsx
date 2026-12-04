import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import MetricsTrayCounters from "@/components/sections/metrics/MetricsTrayCounters";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="CleanGraffiti"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Fassadenreinigung & Schutz"
          title="Saubere Fassaden ohne Farbrückstände"
          description="CleanGraffiti entfernt Graffitis schonend, schnell und rückstandslos von Klinker, Putz und Beton."
          primaryButton={{
            text: "Angebot anfragen",
            href: "#contact-dark-form-card"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/buildings-around_1127-2870.jpg"
          imageAlt="modern glass building exterior"
          introDelay={1.2}
          kpis={[
            {
              label: "Gereinigte Fläche",
              value: "1.000 m²",
              delta: "+15%",
              trend: [
                200,
                350,
                500,
                750,
                900,
                1000
              ]
            },
            {
              label: "Zufriedenheit",
              value: "98%",
              delta: "+2%"
            },
            {
              label: "Reaktionszeit",
              value: "24h",
              trend: [
                48,
                36,
                24,
                24
              ]
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Werterhalt für Ihre Immobilie durch professionelle Reinigung: CleanGraffiti beseitigt Farbrückstände schonend und schützt Ihre Fassade nachhaltig vor neuen Schmierereien."
          items={[
            {
              icon: "Leaf",
              title: "Umweltschonend",
              description: "Biologisch abbaubare Mittel schonen Untergrund und Umwelt ohne giftige Rückstände."
            },
            {
              icon: "ShieldCheck",
              title: "Nachhaltiger Schutz",
              description: "Transparente Imprägnierung erleichtert zukünftige Reinigungen und schützt das Gemäuer."
            },
            {
              icon: "Clock",
              title: "Schneller Einsatz",
              description: "Unser Team reagiert innerhalb von 24 Stunden, um Farbverschmutzungen direkt zu beseitigen."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Verfahren"
          title="Passgenaue Verfahren für jeden Untergrund"
          description="Vom Schonverfahren bis zum langanhaltenden Graffitischutz wählen wir die richtige Technik."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/worker-holding-spray-gun-white-wall_176420-4749.jpg"
          items={[
            {
              tag: "Untergründe",
              title: "Untergrund und Schutz",
              description: "Gezielte Methoden für Klinker, Putz, Beton und Naturstein.",
              tags: [
                "Klinker",
                "Beton",
                "Naturstein",
                "Putz",
                "Glas",
                "Metall"
              ]
            },
            {
              title: "Hohe Zufriedenheit",
              description: "Höchste Standards bei jeder Wand- und Fassadenreinigung.",
              value: "98%",
              valueLabel: "zufriedene Kunden"
            },
            {
              title: "Chemische Entfernung",
              description: "Biologisch abbaubare Speziallöser für empfindliche Oberflächen.",
              imageSrc: "https://img.b2bpic.net/free-photo/male-doctor-pointing-mobile-phone-protective-suit_176474-23831.jpg",
              imageAlt: "Male doctor pointing at mobile phone in protective suit"
            },
            {
              title: "Mobile Reinigung",
              description: "Status und Auswahl der angewendeten Techniken.",
              rows: [
                {
                  label: "Heißwasser Dampf",
                  value: "Aktiv"
                },
                {
                  label: "Schonendes Strahlen",
                  value: "Verfügbar"
                },
                {
                  label: "Chemische Reiniger",
                  value: "Aktiv"
                }
              ]
            },
            {
              title: "Express Service",
              description: "Schnelle Beseitigung von Vandalismus am Gebäude.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-hand-with-surgical-glove-spraying-window-with-ablution_23-2148561100.jpg",
              imageAlt: "Front view of hand with surgical glove spraying window with ablution"
            },
            {
              title: "Schnelle Hilfe",
              description: "Schnelle Notfallhilfe bei frischen Schmierereien.",
              value: "24h",
              valueLabel: "Express Vor-Ort-Service"
            }
          ]}
        />
      </div>

      <div id="metrics-tray-counters" data-webild-section="MetricsTrayCounters" data-webild-section-id="MetricsTrayCounters-1" data-section="metrics-tray-counters">
        <MetricsTrayCounters
          tag={{
            text: "Zahlen",
            icon: "ChartNoAxesColumn"
          }}
          title="Erfahrung in Quadratmetern"
          description="Erprobte Verfahren für Gewerbe, Hausverwaltungen und Privatobjekte."
          items={[
            {
              value: "1.000+",
              label: "Gereinigte Objekte"
            },
            {
              value: "98%",
              label: "Zufriedene Auftraggeber"
            },
            {
              value: "24h",
              label: "Reaktionszeit im Notfall"
            }
          ]}
          ariaLabel="Kennzahlen der Graffiti-Entfernung"
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Referenzen"
          title="Das sagen Hausverwaltungen und Eigentümer"
          items={[
            {
              company: "Fischer Immobilien",
              quote: "Das Klinkergebäude war innerhalb von drei Stunden komplett frei von Farbrückständen. Extrem gründlicher Service und sehr kompetente Beratung.",
              name: "Stefan Fischer",
              role: "Immobilienverwalter",
              imageSrc: "https://img.b2bpic.net/free-photo/blond-businessman-happy-expression_1194-3861.jpg",
              imageAlt: "blond businessman happy expression",
              stats: [
                {
                  label: "Reinigungsdauer",
                  value: "Unter 3h"
                },
                {
                  label: "Zufriedenheit",
                  value: "98%"
                }
              ]
            },
            {
              company: "Neumann Gewerbe",
              quote: "Die Anti-Graffiti-Beschichtung zahlt sich aus: Neue Schmierereien lassen sich jetzt problemlos mit einfachem Wasser abwaschen.",
              name: "Laura Neumann",
              role: "Facility Managerin",
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-working-warehouse_329181-12823.jpg",
              imageAlt: "Businesswoman working in warehouse",
              stats: [
                {
                  label: "Notfall-Reaktion",
                  value: "24h Service"
                },
                {
                  label: "Fassadenschutz",
                  value: "Dauerhaft"
                }
              ]
            },
            {
              company: "Hoffmann Einzelhandel",
              quote: "Schneller Notfalleinsatz nach Vandalismus über Nacht. Der Sandstein unserer Fassade wurde ohne jegliche Beschädigungen perfekt gereinigt.",
              name: "Florian Hoffmann",
              role: "Inhaber Einzelhandel",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-serious-man-black-shirt-standing-front-closed-door_23-2148164478.jpg",
              imageAlt: "Portrait of serious man in black shirt standing in front of closed door",
              stats: [
                {
                  label: "Reinigungsfläche",
                  value: "1.000+ m²"
                },
                {
                  label: "Farbentfernung",
                  value: "100% Spurlos"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Häufige Fragen"
          title="Häufige Fragen für"
          highlight="Saubere Fassaden"
          items={[
            {
              title: "Wie lange dauert die Graffiti-Entfernung?",
              description: "Kleinere Flächen reinigen wir meist innerhalb von zwei bis drei Stunden vor Ort."
            },
            {
              title: "Sind die Reinigungsmittel umweltverträglich?",
              description: "Wir nutzen biologisch abbaubare Spezialsysteme und fangen das Abwasser nach Vorgabe auf."
            },
            {
              title: "Welchen Schutz gibt es gegen neue Graffitis?",
              description: "Wir tragen transparente Schutzschichten auf, sodass neue Farbe ohne Chemie mit Warmwasser entfernt werden kann."
            },
            {
              title: "Auf welchen Untergründen entfernen Sie Farbe?",
              description: "Wir reinigen Klinker, Naturstein, Putz, Beton, Glas, Metall und Holz mit genau angepassten Druck- und Temperaturverfahren."
            },
            {
              title: "Wie schnell ist das Team im Notfall vor Ort?",
              description: "Unser Express-Team in Berlin reagiert innerhalb von 24 Stunden, um Verunstaltungen rasch und schattenfrei zu beseitigen."
            }
          ]}
          help={{
            label: "Support",
            title: "Noch Fragen zur Reinigung?",
            description: "Maximilian Schneider berät Sie gerne direkt persönlich am Telefon unter 030 4567890.",
            cta: {
              text: "Jetzt anfragen",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/side-view-woman-wheelchair-colleague-holding-tablet_23-2148496196.jpg",
            imageAlt: "Side view of woman in wheelchair and colleague holding tablet"
          }}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Jetzt kostenfreies Angebot anfragen"
          formTitle="Schadenfall direkt melden"
          fields={{
            name: "Vollständiger Name",
            email: "E-Mail-Adresse",
            company: "Firma oder Verwaltung",
            message: "Beschreibung des Schadenfalls"
          }}
          placeholders={{
            name: "Max Mustermann",
            email: "info@cleangraffiti.de",
            company: "Hausverwaltung GmbH",
            message: "Senden Sie uns Details und Foto für eine Einschätzung."
          }}
          submitText="Angebot anfordern"
          sendingText="Wird gesendet..."
          successText="Vielen Dank! Wir melden uns innerhalb von 24 Stunden."
          errorText="Ein Fehler ist aufgetreten. Bitte erneut versuchen."
          imageSrc="https://img.b2bpic.net/free-photo/young-woman-painting-house-wall-full-shot_23-2149344037.jpg"
          imageAlt="Young woman painting house wall full shot"
          ariaLabel="Kontaktformular für Graffiti-Entfernung"
        />
      </div>
    </>
  );
}
