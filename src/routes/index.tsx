import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Phone, X, MapPin, Clock, Facebook, Instagram, Menu, UtensilsCrossed, Bike, ShoppingBag, Flame, Sparkles } from "lucide-react";

const logoAsset = "/logo.jpg";
const heroAsset = "/hero.jpg";
const aboutAsset = "/about.jpg";
const margheritaImg = "/margherita.jpg";
const pepperoniImg = "/pepperoni.jpg";
const capricciosaImg = "/capricciosa.jpg";
const diavolaImg = "/diavola.jpg";
const prosciuttoImg = "/prosciutto.jpg";
const fourFormaggiImg = "/four-formaggi.jpg";
const bbqChickenImg = "/bbq-chicken.jpg";
const vegetarianImg = "/vegetarian.jpg";
const cokeImg = "/coke.png";
const fantaImg = "/fanta.png";
const spriteImg = "/sprite.png";
const waterImg = "/water.jpg";

type Pizza = {
  id: string;
  name: string;
  image: string;
  short: string;
  description: string;
  ingredients: string[];
  price: number;
  badge?: string;
};

const pizzas: Pizza[] = [
  {
    id: "margherita",
    name: "Margherita",
    image: margheritaImg,
    short: "Klasikinė itališka pica su pomidorų padažu ir mocarela.",
    description: "Tradicinė neapolietiška pica – paprasta, šviežia ir nepriekaištinga.",
    ingredients: ["Pomidorų padažas", "Mocarela", "Šviežias bazilikas", "Alyvuogių aliejus", "Jūros druska"],
    price: 9.5,
    badge: "Populiariausia",
  },
  {
    id: "pepperoni",
    name: "Pepperoni",
    image: pepperoniImg,
    short: "Aštri pica su gausiu pepperoni dešros sluoksniu.",
    description: "Mėgstamiausia visų laikų klasika su traškia pepperoni dešra.",
    ingredients: ["Pomidorų padažas", "Mocarela", "Pepperoni dešra", "Oregano"],
    price: 11.9,
  },
  {
    id: "capricciosa",
    name: "Capricciosa",
    image: capricciosaImg,
    short: "Kumpis, pievagrybiai ir alyvuogės ant traškios tešlos.",
    description: "Subalansuotas itališkas klasikas su švelniu kumpiu ir grybais.",
    ingredients: ["Pomidorų padažas", "Mocarela", "Itališkas kumpis", "Pievagrybiai", "Juodos alyvuogės", "Bazilikas"],
    price: 12.5,
  },
  {
    id: "diavola",
    name: "Diavola",
    image: diavolaImg,
    short: "Aštrioji pica mėgstantiems tikrą ugnį.",
    description: "Salami picante, čili ir alyvuogės – ne silpnaširdžiams.",
    ingredients: ["Pomidorų padažas", "Mocarela", "Salami picante", "Čili pipirai", "Juodos alyvuogės"],
    price: 12.9,
    badge: "Aštri",
  },
  {
    id: "prosciutto",
    name: "Prosciutto e Rucola",
    image: prosciuttoImg,
    short: "Plonas prosciutto su šviežia rukola ir parmezanu.",
    description: "Elegantiška pica su itališku prosciutto crudo, dedama po kepimo.",
    ingredients: ["Pomidorų padažas", "Mocarela", "Prosciutto crudo", "Šviežia rukola", "Parmezano drožlės"],
    price: 13.5,
    badge: "Premium",
  },
  {
    id: "four-formaggi",
    name: "Quattro Formaggi",
    image: fourFormaggiImg,
    short: "Keturių sūrių pica – švelni, kreminė ir sodri.",
    description: "Tobula sūrių kompozicija mėgstantiems prabangų skonį.",
    ingredients: ["Mocarela", "Gorgonzola", "Parmezanas", "Pecorino", "Pomidorų padažas"],
    price: 13.9,
    badge: "Sūrių klasika",
  },
  {
    id: "bbq-chicken",
    name: "BBQ Chicken",
    image: bbqChickenImg,
    short: "Marinuota vištiena su saldžiu BBQ padažu.",
    description: "Saldžiai aštri pica su švelnia vištiena ir raudonais svogūnais.",
    ingredients: ["BBQ padažas", "Mocarela", "Marinuota vištiena", "Raudonas svogūnas", "Šviežios kalendros"],
    price: 12.5,
  },
  {
    id: "vegetarian",
    name: "Vegetariana",
    image: vegetarianImg,
    short: "Daržovių gausa ant traškios neapolietiškos tešlos.",
    description: "Šviežios sezoninės daržovės su šviežiu baziliku ir medumi.",
    ingredients: ["Pomidorų padažas", "Mocarela", "Pievagrybiai", "Karamelizuotas svogūnas", "Chalapinjai", "Bazilikas", "Medus"],
    price: 11.9,
  },
];

const drinks = [
  { name: "Coca-Cola", image: cokeImg, price: 2.5 },
  { name: "Fanta", image: fantaImg, price: 2.5 },
  { name: "Sprite", image: spriteImg, price: 2.5 },
  { name: "Vanduo", image: waterImg, price: 1.8 },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flame Pizza — Autentiška neapolietiška pica Vilniuje" },
      { name: "description", content: "Šviežia, ilgai brandinta tešla, autentiški itališki ingredientai ir kepimas aukštoje temperatūroje. Užsisakykite per Bolt Food arba Wolt." },
    ],
  }),
  component: Index,
});

function Index() {
  const [active, setActive] = useState<Pizza | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [active]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <About />
      <Pizzas onOpen={setActive} />
      <Drinks />
      <Order />
      <Contacts />
      <Footer />
      {active && <PizzaModal pizza={active} onClose={() => setActive(null)} />}
    </div>
  );
}

function Header({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (v: boolean) => void }) {
  const nav = [
    { label: "Pradžia", href: "#pradzia" },
    { label: "Picos", href: "#picos" },
    { label: "Apie mus", href: "#apie" },
    { label: "Kontaktai", href: "#kontaktai" },
  ];
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-20 flex items-center justify-between">
        <a href="#pradzia" className="flex items-center gap-2">
          <img src={logoAsset} alt="Flame Pizza" className="h-11 w-11 rounded-full object-cover" />
          <span className="font-display text-xl font-bold text-charcoal hidden sm:block">
            Flame <span className="text-flame">Pizza</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-9">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-charcoal/80 hover:text-flame transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="tel:+37060012345"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-flame px-5 py-2.5 text-sm font-semibold text-white shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
          >
            <Phone className="h-4 w-4" /> Skambinti
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted"
            aria-label="Meniu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-5 py-4 flex flex-col gap-3">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="text-base font-medium py-1">
                {n.label}
              </a>
            ))}
            <a href="tel:+37060012345" className="sm:hidden inline-flex items-center gap-2 rounded-full bg-flame px-5 py-2.5 text-sm font-semibold text-white w-fit">
              <Phone className="h-4 w-4" /> Skambinti
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="pradzia" className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 md:py-24 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="space-y-7 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="inline-flex items-center gap-2 rounded-full bg-flame/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-flame">
            <span className="h-1.5 w-1.5 rounded-full bg-flame" /> Neapolietiškas receptas
          </span>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-charcoal">
            Autentiška <span className="text-flame">neapolietiška</span> pica
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            Švieži ingredientai, itališka tešla ir tikras picos skonis – kepta 450 °C temperatūroje per 90 sekundžių.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="#picos" className="inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-white shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all">
              <UtensilsCrossed className="h-4 w-4" /> Peržiūrėti meniu
            </a>
            <a href="tel:+37060012345" className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-7 py-3.5 text-sm font-semibold text-charcoal shadow-soft hover:border-flame hover:text-flame transition-all">
              <Phone className="h-4 w-4" /> Skambinti
            </a>
          </div>
          <div className="flex items-center gap-6 pt-4 text-sm text-muted-foreground">
            <div><span className="font-display text-2xl font-bold text-charcoal">48h</span><div>brandinta tešla</div></div>
            <div className="h-10 w-px bg-border" />
            <div><span className="font-display text-2xl font-bold text-charcoal">450°</span><div>akmens krosnis</div></div>
            <div className="h-10 w-px bg-border" />
            <div><span className="font-display text-2xl font-bold text-charcoal">100%</span><div>itališka</div></div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 bg-flame/10 rounded-full blur-3xl" />
          <div className="relative rounded-3xl overflow-hidden shadow-card">
            <img src={heroAsset} alt="Margherita pica" className="w-full aspect-square object-cover" />
          </div>
          <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card px-5 py-3 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-flame/10 flex items-center justify-center text-flame">★</div>
            <div>
              <div className="text-sm font-semibold text-charcoal">4.9 / 5.0</div>
              <div className="text-xs text-muted-foreground">320+ atsiliepimų</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="apie" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="rounded-3xl overflow-hidden shadow-card order-2 lg:order-1">
          <img src={aboutAsset} alt="Picos gaminimas" className="w-full aspect-[4/3] object-cover" />
        </div>
        <div className="space-y-6 order-1 lg:order-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-flame">Apie mus</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal leading-tight">
            Tikras itališkas skonis – tiesiai iš krosnies
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Flame Pizza – tai tikras meilės reikalas tradicinei neapolietiškai picai. Naudojame tik <strong className="text-charcoal">šviežius, kruopščiai atrinktus ingredientus</strong>: itališką „00“ miltus, šviežią mocarelą fior di latte, San Marzano pomidorus ir bazilikus iš mūsų pačių daržo.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Mūsų tešla <strong className="text-charcoal">brandinama mažiausiai 48 valandas</strong>, todėl ji tampa lengva, kvapni ir lengvai virškinama. Sekame <strong className="text-charcoal">autentišką šimtametį receptą</strong>, perduotą iš Neapolio meistrų, o kiekvieną picą <strong className="text-charcoal">kepame akmens krosnyje 450 °C temperatūroje</strong> – vos 90 sekundžių, kad tešla išliktų minkšta viduje ir traški kraštuose.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            {[
              { t: "Švieži ingredientai", d: "Atrenkami kasdien" },
              { t: "48h tešla", d: "Lėtas brandinimas" },
              { t: "Autentiškas receptas", d: "Iš Neapolio" },
              { t: "Akmens krosnis", d: "450 °C ugnis" },
            ].map((f) => (
              <div key={f.t} className="rounded-2xl bg-cream border border-border p-4">
                <div className="text-sm font-semibold text-charcoal">{f.t}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{f.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Pizzas({ onOpen }: { onOpen: (p: Pizza) => void }) {
  return (
    <section id="picos" className="py-20 md:py-28 bg-cream/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-flame">Mūsų meniu</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mt-3">Picos</h2>
          <p className="text-muted-foreground mt-4">Aštuonios klasikinės ir originalios picos – kiekviena kepta su meile.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pizzas.map((p) => (
            <article
              key={p.id}
              className="group bg-card rounded-3xl overflow-hidden shadow-soft hover:shadow-card transition-all hover:-translate-y-1 flex flex-col"
            >
              <div className="relative aspect-square overflow-hidden">
                <img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {p.badge && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal shadow-soft">
                    <span className="h-1.5 w-1.5 rounded-full bg-flame" /> {p.badge}
                  </span>
                )}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-charcoal">{p.name}</h3>
                  <span className="font-display text-lg font-bold text-flame whitespace-nowrap">{p.price.toFixed(2)} €</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2 flex-1">{p.short}</p>
                <button
                  onClick={() => onOpen(p)}
                  className="mt-4 w-full rounded-full bg-charcoal text-white text-sm font-semibold py-2.5 hover:bg-flame transition-colors"
                >
                  Sudėtis
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Drinks() {
  return (
    <section id="gerimai" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-flame">Atsigaivink</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mt-3">Gėrimai</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {drinks.map((d) => (
            <div key={d.name} className="group bg-card rounded-3xl shadow-soft hover:shadow-card transition-all duration-300 hover:-translate-y-1 p-5 text-center border border-border/40">
              <div className="rounded-2xl bg-cream flex items-center justify-center overflow-hidden mb-4 h-44 p-5">
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    const t = e.currentTarget;
                    t.style.display = "none";
                    const p = t.parentElement;
                    if (p && !p.querySelector(".drink-fallback")) {
                      const span = document.createElement("span");
                      span.className = "drink-fallback font-display text-3xl text-charcoal/30";
                      span.textContent = d.name.charAt(0);
                      p.appendChild(span);
                    }
                  }}
                />
              </div>
              <h3 className="font-display text-lg font-bold text-charcoal">{d.name}</h3>
              <div className="text-flame font-semibold mt-1">{d.price.toFixed(2)} €</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Order() {
  const options = [
    {
      name: "Bolt Food",
      desc: "Greitas pristatymas tiesiai į namus per Bolt Food programėlę.",
      href: "#",
      tag: "Pristatymas ~30 min",
      icon: <Bike className="h-6 w-6" />,
      accent: "bg-[#34D186]",
      tint: "bg-[#34D186]/10 text-[#1f9d63]",
    },
    {
      name: "Wolt",
      desc: "Užsisakyk per Wolt – patogu, greita ir visada šilta.",
      href: "#",
      tag: "Pristatymas ~25 min",
      icon: <ShoppingBag className="h-6 w-6" />,
      accent: "bg-[#00C2E8]",
      tint: "bg-[#00C2E8]/10 text-[#0892ad]",
    },
    {
      name: "Skambinti",
      desc: "Užsisakyk telefonu ir atsiimk vietoje arba pasiimti.",
      href: "tel:+37060012345",
      tag: "+370 600 12345",
      icon: <Phone className="h-6 w-6" />,
      accent: "bg-flame",
      tint: "bg-flame/10 text-flame",
    },
  ];
  return (
    <section id="uzsakymas" className="py-20 md:py-28 bg-cream/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-flame">Užsakymas</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mt-3">Užsisakyk patogiausiu būdu</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {options.map((o) => (
            <a
              key={o.name}
              href={o.href}
              className="group relative bg-card rounded-3xl p-8 border border-border/60 shadow-soft hover:shadow-card hover:-translate-y-1 hover:border-flame/40 transition-all duration-300 flex flex-col overflow-hidden"
            >
              <div className={`absolute top-0 left-0 h-1 w-full ${o.accent} opacity-80`} />
              <div className={`h-14 w-14 rounded-2xl ${o.tint} flex items-center justify-center`}>
                {o.icon}
              </div>
              <h3 className="font-display text-2xl font-bold text-charcoal mt-5">{o.name}</h3>
              <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">{o.desc}</p>
              <div className="mt-5 text-xs font-semibold uppercase tracking-wider text-charcoal/60">{o.tag}</div>
              <span className="mt-4 text-flame font-semibold text-sm group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                Užsisakyti →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contacts() {
  return (
    <section id="kontaktai" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-flame">Kontaktai</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal">Aplankykite mus</h2>
          <p className="text-muted-foreground">Užsukite ragauti šviežios picos arba užsisakykite į namus.</p>
          <div className="space-y-4 pt-2">
            <InfoRow icon={<MapPin className="h-5 w-5" />} title="Adresas" lines={["Gedimino pr. 15, Vilnius"]} />
            <InfoRow icon={<Phone className="h-5 w-5" />} title="Telefonas" lines={["+370 600 12345"]} />
            <InfoRow icon={<Clock className="h-5 w-5" />} title="Darbo laikas" lines={["I–VII", "10:00 – 22:00"]} />
          </div>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-card border border-border">
          <iframe
            title="Flame Pizza žemėlapyje"
            src="https://www.google.com/maps?q=Gedimino+pr.+15,+Vilnius&output=embed"
            className="w-full h-[420px] border-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function InfoRow({ icon, title, lines }: { icon: React.ReactNode; title: string; lines: string[] }) {
  return (
    <div className="flex gap-4 items-start rounded-2xl bg-cream/60 border border-border p-5">
      <div className="h-10 w-10 rounded-xl bg-flame/10 text-flame flex items-center justify-center shrink-0">{icon}</div>
      <div>
        <div className="text-sm font-semibold text-charcoal">{title}</div>
        {lines.map((l) => (
          <div key={l} className="text-sm text-muted-foreground">{l}</div>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-cream/40">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2">
            <img src={logoAsset} alt="Flame Pizza" className="h-10 w-10 rounded-full object-cover" />
            <span className="font-display text-lg font-bold text-charcoal">Flame <span className="text-flame">Pizza</span></span>
          </div>
          <p className="text-sm text-muted-foreground mt-4">Autentiška neapolietiška pica Vilniuje.</p>
        </div>
        <div>
          <div className="text-sm font-semibold text-charcoal mb-3">Adresas</div>
          <p className="text-sm text-muted-foreground">Gedimino pr. 15<br />Vilnius, Lietuva</p>
        </div>
        <div>
          <div className="text-sm font-semibold text-charcoal mb-3">Kontaktai</div>
          <p className="text-sm text-muted-foreground">+370 600 12345</p>
          <div className="text-sm font-semibold text-charcoal mt-4 mb-1">Darbo laikas</div>
          <p className="text-sm text-muted-foreground">I–VII 10:00–22:00</p>
        </div>
        <div>
          <div className="text-sm font-semibold text-charcoal mb-3">Sek mus</div>
          <div className="flex gap-3">
            <a href="#" aria-label="Facebook" className="h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center text-charcoal hover:bg-flame hover:text-white hover:border-flame transition-all">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Instagram" className="h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center text-charcoal hover:bg-flame hover:text-white hover:border-flame transition-all">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© 2026 Flame Pizza. Visos teisės saugomos.</div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-flame transition-colors">Privatumo politika</a>
            <span className="text-border">•</span>
            <a href="#" className="hover:text-flame transition-colors">Slapukų politika</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function PizzaModal({ pizza, onClose }: { pizza: Pizza; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-card w-full md:max-w-3xl rounded-t-3xl md:rounded-3xl overflow-hidden shadow-card animate-in slide-in-from-bottom-6 md:zoom-in-95 duration-300 max-h-[92vh] overflow-y-auto"
      >
        <div className="relative">
          <img src={pizza.image} alt={pizza.name} className="w-full aspect-[16/10] object-cover" />
          {pizza.badge && (
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal shadow-soft">
              <Sparkles className="h-3 w-3 text-flame" /> {pizza.badge}
            </span>
          )}
          <button
            onClick={onClose}
            aria-label="Uždaryti"
            className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/95 backdrop-blur shadow-soft flex items-center justify-center text-charcoal hover:bg-flame hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6 md:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-charcoal">{pizza.name}</h3>
              <p className="text-muted-foreground mt-2 leading-relaxed">{pizza.description}</p>
            </div>
            <div className="font-display text-3xl font-bold text-flame whitespace-nowrap">{pizza.price.toFixed(2)} €</div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-flame mb-3">Sudėtis</div>
            <ul className="flex flex-wrap gap-2">
              {pizza.ingredients.map((i) => (
                <li key={i} className="rounded-full bg-cream border border-border px-4 py-1.5 text-sm text-charcoal">
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-flame/5 border border-flame/15 px-4 py-3 text-sm text-charcoal/80">
            <Flame className="h-4 w-4 text-flame shrink-0" />
            Kepama 450 °C temperatūroje akmens krosnyje.
          </div>
          <button
            onClick={onClose}
            className="w-full rounded-full bg-charcoal text-white font-semibold py-3.5 hover:bg-flame hover:-translate-y-0.5 shadow-soft hover:shadow-card transition-all"
          >
            Uždaryti
          </button>
        </div>
      </div>
    </div>
  );
}
