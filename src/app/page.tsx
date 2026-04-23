"use client";

import { useState, useEffect } from "react";
import { MapPin, Clock, Phone, Star, ChevronDown, Menu, X, Wheat, CheckCircle, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    name: "Minna K.",
    rating: 5,
    text: "Aivan mahtava paikka! Sushi oli tuoretta ja herkullista, ja lämpimät ruoat olivat monipuolisia. Henkilökunta oli erittäin ystävällistä. Hinta-laatu-suhde on loistava.",
  },
  {
    name: "Jari P.",
    rating: 5,
    text: "Paras buffet Iissä! Ruokaa oli paljon ja se maistui todella hyvältä. Gluteenittomat vaihtoehdot olivat selkeästi merkitty, mikä on iso plussa. Tulen varmasti uudestaan.",
  },
  {
    name: "Sari L.",
    rating: 4,
    text: "Erittäin hyvä ravintola. Sushi oli maukasta ja henkilökunta ystävällistä. Jälkiruoka oli pakastekakkua, mutta muuten todella positiivinen kokemus. Noin 12 € per henkilö — todella edullista!",
  },
  {
    name: "Timo H.",
    rating: 5,
    text: "Upea löytö Iistä! Käytiin koko perheen kanssa ja kaikki olivat tyytyväisiä. Ruokaa riitti, maistui hyvältä ja henkilökunta oli miellyttävää. Suosittelemme lämpimästi!",
  },
  {
    name: "Päivi M.",
    rating: 5,
    text: "Todella hyvä sushi-buffet. Omistaja vastaa arvosteluihin, mikä kertoo sitoutuneesta asiakaspalvelusta. Ruoka oli maukasta ja monipuolista. Hinta täysin kohtuullinen.",
  },
  {
    name: "Markus V.",
    rating: 5,
    text: "Kävin ensimmäistä kertaa ja yllätyin positiivisesti! Sushi oli tuoretta ja California rollit erityisen hyviä. Wok-ruoat olivat maukkaita ja monipuolisia. Ehdottomasti paras löytö Iissä — tulen takaisin!",
  },
];

const menuItems = [
  { category: "Sushi", emoji: "🍣", items: ["Lohisushi", "Katkarapusushi", "California rolls", "Dragon rolls", "Nigiri-valikoima", "Maki-rullat"] },
  { category: "Lämpimät ruoat", emoji: "🥘", items: ["Wok-kasvikset", "Teriyaki-kana", "Friteerattu kala", "Nuudelit", "Riisi", "Kevätrullat"] },
  { category: "Lisäkkeet & Kastikkeet", emoji: "🥢", items: ["Soijakastike", "Wasabi", "Inkivääri", "Miso-keitto", "Salaatit"] },
  { category: "Jälkiruoka", emoji: "🍡", items: ["Kakkuvalikoima", "Hedelmät"] },
];

const hours = [
  { day: "Maanantai", time: "10:30–20:00" },
  { day: "Tiistai", time: "10:30–20:00" },
  { day: "Keskiviikko", time: "10:30–20:00" },
  { day: "Torstai", time: "10:30–20:00" },
  { day: "Perjantai", time: "10:30–20:00" },
  { day: "Lauantai", time: "12:00–20:00" },
  { day: "Sunnuntai", time: "12:00–19:00" },
];

// Food gallery images from Unsplash (free, no auth needed)
const foodGallery = [
  {
    url: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=80",
    label: "Sushi-valikoima",
    desc: "Tuoretta nigiriä ja maki-rullia",
  },
  {
    url: "https://images.unsplash.com/photo-1562802378-063ec186a863?w=600&q=80",
    label: "California Rolls",
    desc: "Klassisia California rolleja",
  },
  {
    url: "https://images.unsplash.com/photo-1563612116625-3012372fccce?w=600&q=80",
    label: "Dragon Roll",
    desc: "Täyteläinen dragon roll",
  },
  {
    url: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80",
    label: "Sashimi",
    desc: "Tuoretta lohisashimia",
  },
  {
    url: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80",
    label: "Wok-ruoat",
    desc: "Aromaattiset wok-kasvikset",
  },
  {
    url: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&q=80",
    label: "Ramen",
    desc: "Lämmittävä ramen-keitto",
  },
];

// Wave SVG divider
function WaveDivider({ flip = false, fromColor = "#f5f5f4", toColor = "#ffffff" }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${flip ? "rotate-180" : ""}`} style={{ background: toColor }}>
      <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12" style={{ display: "block" }}>
        <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill={fromColor} />
      </svg>
    </div>
  );
}

// Decorative cherry blossom / Asian pattern background
function AsianPattern({ opacity = 0.05 }: { opacity?: number }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23cc2200' fill-opacity='1'%3E%3Ccircle cx='40' cy='8' r='3'/%3E%3Ccircle cx='40' cy='72' r='3'/%3E%3Ccircle cx='8' cy='40' r='3'/%3E%3Ccircle cx='72' cy='40' r='3'/%3E%3Ccircle cx='17' cy='17' r='2'/%3E%3Ccircle cx='63' cy='17' r='2'/%3E%3Ccircle cx='17' cy='63' r='2'/%3E%3Ccircle cx='63' cy='63' r='2'/%3E%3Cpath d='M40 20 Q44 28 40 36 Q36 28 40 20Z' /%3E%3Cpath d='M40 44 Q44 52 40 60 Q36 52 40 44Z' /%3E%3Cpath d='M20 40 Q28 44 36 40 Q28 36 20 40Z' /%3E%3Cpath d='M44 40 Q52 44 60 40 Q52 36 44 40Z' /%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: "80px 80px",
      }}
    />
  );
}

// Floating sakura petal
function SakuraPetal({ style }: { style: React.CSSProperties }) {
  return (
    <motion.div
      className="absolute text-pink-300 text-lg pointer-events-none select-none"
      style={style}
      animate={{ y: [0, 80, 160], x: [0, 20, -10], rotate: [0, 180, 360], opacity: [0.8, 0.6, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
    >
      🌸
    </motion.div>
  );
}

export default function Home() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeReview, setActiveReview] = useState(0);

  const today = new Date().getDay(); // 0=Sun, 1=Mon, ...
  const todayIndex = today === 0 ? 6 : today - 1;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const navLinks = [
    { href: "#meista", label: "Meistä" },
    { href: "#menu", label: "Menu" },
    { href: "#kuvagalleria", label: "Ruokakuvat" },
    { href: "#hinnat", label: "Hinnat" },
    { href: "#arvostelut", label: "Arvostelut" },
    { href: "#yhteystiedot", label: "Yhteystiedot" },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-sm shadow-md" : "bg-transparent"}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" className={`flex items-center gap-2 font-bold tracking-tight transition-colors ${scrolled ? "text-stone-800" : "text-white"}`}>
              <span className="text-xl">🍱</span>
              <span className="text-lg">Toyama <span className="text-red-500">Sushi & Wok</span></span>
            </a>
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className={`text-sm font-medium transition-colors hover:text-red-500 ${scrolled ? "text-stone-700" : "text-white/90"}`}>
                  {link.label}
                </a>
              ))}
              <a href="tel:0449893215" className={`flex items-center gap-1.5 text-sm font-semibold transition-colors hover:text-red-400 ${scrolled ? "text-red-600" : "text-red-300"}`}>
                <Phone size={14} /> 044 989 3215
              </a>
            </div>
            <button className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? "text-stone-800 hover:bg-stone-100" : "text-white hover:bg-white/10"}`} onClick={() => setNavOpen(!navOpen)}>
              {navOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {navOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-white border-t border-stone-100">
              <div className="px-4 py-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} onClick={() => setNavOpen(false)} className="text-stone-700 font-medium py-2 border-b border-stone-50 hover:text-red-500 transition-colors">
                    {link.label}
                  </a>
                ))}
                <a href="tel:0449893215" className="flex items-center gap-2 text-red-600 font-semibold py-2">
                  <Phone size={15} /> 044 989 3215
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Deep red/black gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-stone-950 via-red-950 to-stone-900" />
        {/* Asian pattern overlay */}
        <AsianPattern opacity={0.08} />
        {/* Decorative circles */}
        <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-red-600/10 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-red-800/15 blur-3xl" />
        {/* Floating kanji decorative text */}
        <div className="absolute left-6 top-1/3 text-8xl font-bold text-white/5 select-none hidden lg:block" style={{ writingMode: "vertical-rl" }}>寿司</div>
        <div className="absolute right-6 top-1/4 text-8xl font-bold text-white/5 select-none hidden lg:block" style={{ writingMode: "vertical-rl" }}>炒鍋</div>
        {/* Additional kanji */}
        <div className="absolute left-1/4 bottom-16 text-6xl font-bold text-white/3 select-none hidden xl:block" style={{ writingMode: "vertical-rl" }}>美味</div>
        <div className="absolute right-1/4 top-20 text-5xl font-bold text-white/3 select-none hidden xl:block" style={{ writingMode: "vertical-rl" }}>和食</div>

        {/* Floating sakura petals */}
        <SakuraPetal style={{ left: "15%", top: "10%" }} />
        <SakuraPetal style={{ left: "70%", top: "5%" }} />
        <SakuraPetal style={{ left: "40%", top: "15%", animationDelay: "2s" }} />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            {/* Lantern row */}
            <div className="flex justify-center gap-6 mb-8">
              {["🏮", "🌸", "🏮"].map((e, i) => (
                <motion.span key={i} className="text-2xl" animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}>
                  {e}
                </motion.span>
              ))}
            </div>
            <p className="text-red-400 text-sm font-semibold tracking-widest uppercase mb-4">Iin uusi aasialainen ravintola</p>
            <h1 className="text-5xl sm:text-7xl font-bold text-white mb-3 leading-tight">Toyama</h1>
            <h2 className="text-2xl sm:text-4xl font-light text-red-300 mb-8 tracking-widest">Sushi & Wok</h2>
            <p className="text-xl text-stone-300 mb-10 max-w-xl mx-auto leading-relaxed">
              Tuoretta sushia ja monipuolisia wok-herkkuja — aasialaiset maut Iin sydämessä.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#menu" className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105 shadow-lg">
                🍣 Katso menu
              </a>
              <a href="tel:0449893215" className="border border-white/30 hover:border-red-400 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 hover:bg-red-900/30 flex items-center gap-2">
                <Phone size={16} /> 044 989 3215
              </a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto">
            {[
              { value: "5★", label: "Google-arvostelut" },
              { value: "14,50€", label: "Ma–Pe buffet" },
              { value: "GF", label: "Vaihtoehdot merkitty" },
            ].map((stat) => (
              <div key={stat.label} className="text-center border border-white/10 rounded-xl py-4 px-2 bg-white/5 backdrop-blur-sm">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-stone-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30">
          <ChevronDown size={28} />
        </motion.div>
      </section>

      <WaveDivider fromColor="#1c0a09" toColor="#ffffff" />

      {/* Opening hours bar */}
      <section className="bg-white border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-red-500" />
              <span className="text-sm font-semibold tracking-widest uppercase text-red-500">Aukioloajat</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 w-full max-w-4xl">
              {hours.map((h, i) => (
                <div
                  key={h.day}
                  className={`flex flex-col items-center justify-center rounded-xl py-3 px-2 text-center transition-all ${
                    i === todayIndex
                      ? "bg-red-600 text-white shadow-lg scale-105"
                      : "bg-stone-50 border border-stone-100 text-stone-700"
                  }`}
                >
                  <span className={`text-xs font-bold uppercase tracking-wide mb-1 ${i === todayIndex ? "text-red-200" : "text-stone-400"}`}>
                    {h.day.slice(0, 2)}
                  </span>
                  <span className={`text-xs font-semibold ${i === todayIndex ? "text-white" : "text-stone-600"}`}>
                    {h.time}
                  </span>
                  {i === todayIndex && (
                    <span className="mt-1 text-[10px] bg-white/20 rounded-full px-2 py-0.5 text-white font-medium">Tänään</span>
                  )}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 text-stone-500 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>Tänään auki: <strong className="text-stone-700">{hours[todayIndex].time}</strong></span>
              <span className="text-stone-300 mx-1">·</span>
              <a href="tel:0449893215" className="text-red-500 hover:text-red-700 font-medium transition-colors flex items-center gap-1">
                <Phone size={13} /> 044 989 3215
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="meista" className="py-20 bg-white relative overflow-hidden">
        <AsianPattern opacity={0.025} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <p className="text-red-500 text-sm font-semibold tracking-widest uppercase mb-3">Meistä</p>
              <h2 className="text-4xl font-bold text-stone-800 mb-6 leading-tight">
                Aasian maut<br />Iin sydämessä
              </h2>
              <p className="text-stone-600 text-lg leading-relaxed mb-6">
                Tervetuloa Toyama Sushi & Wok -ravintolaan! Löydät meidät osoitteesta <strong>Sorosentie 2, 91100 Ii</strong>, Kärkkäisen vierestä. Buffetissamme on laaja valikoima tuoretta sushia ja lämpimiä wok-ruokia.
              </p>
              <p className="text-stone-600 leading-relaxed mb-8">
                Panostamme japanilaiseen tarkkuuteen, autenttisiin mauihin ja ystävälliseen palveluun. Gluteenittomat vaihtoehdot on merkitty selkeästi, jotta kaikki voivat nauttia aterialla huoletta.
              </p>
              {/* Japanese philosophy badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { kanji: "新鮮", label: "Tuoreus" },
                  { kanji: "丁寧", label: "Huolellisuus" },
                  { kanji: "美味", label: "Herkullinen" },
                  { kanji: "和", label: "Harmonia" },
                ].map((b) => (
                  <div key={b.kanji} className="flex items-center gap-1.5 bg-red-50 border border-red-100 rounded-full px-3 py-1.5 text-sm">
                    <span className="text-red-600 font-bold text-base">{b.kanji}</span>
                    <span className="text-stone-600">{b.label}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                {[
                  "Tuore sushi päivittäin",
                  "Gluteenittomat vaihtoehdot selkeästi merkitty",
                  "Ystävällinen ja sitoutunut henkilökunta",
                  "Erinomainen hinta-laatu-suhde",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={18} className="text-red-500 flex-shrink-0" />
                    <span className="text-stone-700">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="grid grid-cols-2 gap-4">
              {[
                { emoji: "🍣", label: "Sushi", desc: "Tuoretta ja maukasta" },
                { emoji: "🥢", label: "Wok", desc: "Räiskyvät maut" },
                { emoji: "🌾", label: "Gluteeniton", desc: "Merkitty selkeästi" },
                { emoji: "🏮", label: "Tunnelma", desc: "Aasialainen fiilis" },
              ].map((card) => (
                <div key={card.label} className="bg-stone-50 border border-stone-100 rounded-2xl p-6 text-center hover:bg-red-50 hover:border-red-100 transition-all">
                  <div className="text-4xl mb-3">{card.emoji}</div>
                  <div className="font-semibold text-stone-800 mb-1">{card.label}</div>
                  <div className="text-sm text-stone-500">{card.desc}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <WaveDivider fromColor="#ffffff" toColor="#f5f5f4" flip />

      {/* Menu */}
      <section id="menu" className="py-20 bg-stone-50 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <div className="flex justify-center gap-3 text-2xl mb-4">🍱🍜🍣</div>
            <p className="text-red-500 text-sm font-semibold tracking-widest uppercase mb-3">Buffet</p>
            <h2 className="text-4xl font-bold text-stone-800 mb-4">Mitä löydät buffetista</h2>
            <p className="text-stone-500 text-lg max-w-xl mx-auto">Laaja valikoima aasialaisia herkkuja — jokaiselle jotain.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuItems.map((section, i) => (
              <motion.div key={section.category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all border border-stone-100 hover:border-red-100">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-stone-100">
                  <span className="text-2xl">{section.emoji}</span>
                  <h3 className="font-bold text-stone-800">{section.category}</h3>
                </div>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="text-stone-600 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Japanese cuisine details strip */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-12 bg-white rounded-2xl border border-stone-100 p-8">
            <h3 className="text-center font-bold text-stone-800 text-xl mb-6 flex items-center justify-center gap-2">
              <span className="text-2xl">🇯🇵</span> Japanilaisen keittiön helmiä
            </h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
              {[
                { kanji: "握り", name: "Nigiri-sushi", desc: "Käsin muotoiltu riisipallo tuoreen kalan kera — sushi parhaimmillaan." },
                { kanji: "巻き", name: "Maki-rulat", desc: "Merilevään kääritty sushi, täytteenä kala, kasvikset tai katkarapu." },
                { kanji: "照り焼き", name: "Teriyaki", desc: "Soijalla, mirillä ja sokerilla glaseerattu kana — makea-suolainen klassikko." },
                { kanji: "春巻き", name: "Kevätrullat", desc: "Rapeaksi friteerattu rulla täytteenä tuoreet kasvikset ja liha." },
                { kanji: "味噌汁", name: "Miso-keitto", desc: "Perinteinen japanilainen keitto, täynnä umami-makua." },
                { kanji: "炒め物", name: "Wok-ruoat", desc: "Korkealla lämmöllä nopeasti valmistettu — maut tiivistyneenä." },
              ].map((dish) => (
                <div key={dish.kanji} className="flex gap-3 items-start p-3 rounded-xl hover:bg-red-50 transition-colors">
                  <div className="text-2xl text-red-600 font-bold min-w-[3rem] text-center bg-red-50 rounded-lg py-1 px-2 border border-red-100">
                    {dish.kanji}
                  </div>
                  <div>
                    <div className="font-semibold text-stone-800 text-sm">{dish.name}</div>
                    <div className="text-stone-500 text-xs mt-0.5 leading-relaxed">{dish.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-8 flex items-center justify-center gap-2 text-stone-500 text-sm">
            <Wheat size={15} className="text-amber-500" />
            <span>Gluteenittomat vaihtoehdot merkitty selkeästi</span>
          </motion.div>
        </div>
      </section>

      <WaveDivider fromColor="#f5f5f4" toColor="#0c0a09" flip />

      {/* Food Gallery */}
      <section id="kuvagalleria" className="py-20 bg-stone-950 relative overflow-hidden">
        <AsianPattern opacity={0.04} />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-800 via-red-500 to-red-800" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <div className="flex justify-center gap-3 text-2xl mb-4">🍣🍱🥢</div>
            <p className="text-red-400 text-sm font-semibold tracking-widest uppercase mb-3">Ruokakuvat</p>
            <h2 className="text-4xl font-bold text-white mb-4">Katso, mitä tarjoilemme</h2>
            <p className="text-stone-400 text-lg max-w-xl mx-auto">Tuoretta sushia, täyteläisiä rolleja ja herkullisia wok-ruokia — kaikki buffetissa.</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {foodGallery.map((img, i) => (
              <motion.div
                key={img.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl aspect-square"
              >
                <img
                  src={img.url}
                  alt={img.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="font-bold text-white text-sm">{img.label}</div>
                  <div className="text-stone-300 text-xs mt-0.5">{img.desc}</div>
                </div>
                {/* Always visible label on mobile */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent md:hidden">
                  <div className="font-semibold text-white text-xs">{img.label}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sushi types info */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-12 grid sm:grid-cols-4 gap-4">
            {[
              { emoji: "🍣", name: "Nigiri", detail: "Riisipallo + kala" },
              { emoji: "🌀", name: "Maki", detail: "Norilevässä kääritty" },
              { emoji: "🌯", name: "Temaki", detail: "Käsin kääritty tuutti" },
              { emoji: "🔄", name: "Uramaki", detail: "Riisi ulkopuolella" },
            ].map((s) => (
              <div key={s.name} className="bg-stone-800/60 border border-stone-700/50 rounded-xl p-4 text-center hover:bg-red-900/20 hover:border-red-700/40 transition-all">
                <div className="text-3xl mb-2">{s.emoji}</div>
                <div className="font-bold text-white text-sm">{s.name}</div>
                <div className="text-stone-400 text-xs mt-1">{s.detail}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <WaveDivider fromColor="#0c0a09" toColor="#ffffff" />

      {/* Pricing */}
      <section id="hinnat" className="py-20 bg-white relative overflow-hidden">
        <AsianPattern opacity={0.025} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <div className="text-3xl mb-4">💴</div>
            <p className="text-red-500 text-sm font-semibold tracking-widest uppercase mb-3">Hinnat</p>
            <h2 className="text-4xl font-bold text-stone-800">Reilu hinta, täysi buffet</h2>
          </motion.div>

          {/* Main price cards */}
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            {/* Weekday */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0 }}
              className="bg-gradient-to-br from-red-700 to-red-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
              <div className="relative">
                <div className="text-sm text-red-200 font-medium mb-1 uppercase tracking-wider">Ma – Pe</div>
                <div className="text-5xl font-bold mb-1">14,50€</div>
                <div className="text-red-200 text-sm mb-5">per henkilö</div>
                <div className="border-t border-red-600 pt-4 space-y-2">
                  {["Rajaton sushi-buffet", "Lämpimät wok-ruoat", "Jälkiruoka", "Juomat sisältyvät"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={14} className="text-red-300 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Weekend */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-stone-800 to-stone-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden border-2 border-red-500">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/5" />
              <div className="absolute top-3 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">La & Su</div>
              <div className="relative mt-2">
                <div className="text-sm text-stone-400 font-medium mb-1 uppercase tracking-wider">La – Su</div>
                <div className="text-5xl font-bold mb-1">16,90€</div>
                <div className="text-stone-400 text-sm mb-5">per henkilö</div>
                <div className="border-t border-stone-700 pt-4 space-y-2">
                  {["Rajaton sushi-buffet", "Lämpimät wok-ruoat", "Jälkiruoka", "Juomat sisältyvät"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle size={14} className="text-red-400 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Takeaway */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="bg-stone-50 border border-stone-200 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-stone-100" />
              <div className="relative">
                <div className="text-sm text-stone-500 font-medium mb-1 uppercase tracking-wider">🥡 Take Away</div>
                <div className="text-5xl font-bold text-stone-800 mb-1">13,00€</div>
                <div className="text-stone-500 text-sm mb-5">per laatikko</div>
                <div className="border-t border-stone-200 pt-4 space-y-2">
                  {["Oma valinta buffetista", "Mukaan otettava", "Nopea palvelu"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-stone-600">
                      <CheckCircle size={14} className="text-red-500 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Secondary prices */}
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {/* Sushi à la carte */}
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="bg-red-50 border border-red-100 rounded-2xl p-5 flex items-center gap-4">
              <span className="text-3xl">🍣</span>
              <div>
                <div className="font-bold text-stone-800">Sushi à la carte</div>
                <div className="text-2xl font-bold text-red-600">1,00 € <span className="text-base font-normal text-stone-500">/ kpl</span></div>
              </div>
            </motion.div>

            {/* Children */}
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
              className="bg-amber-50 border border-amber-100 rounded-2xl p-5 flex items-center gap-4">
              <span className="text-3xl">👦</span>
              <div>
                <div className="font-bold text-stone-800">Lapset (2–12 v.)</div>
                <div className="text-2xl font-bold text-amber-600">2–12 € <span className="text-base font-normal text-stone-500">/ hlö</span></div>
                <div className="text-xs text-stone-500 mt-0.5">Ikä = hinta euroissa</div>
              </div>
            </motion.div>

            {/* Discount */}
            <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="bg-green-50 border border-green-100 rounded-2xl p-5 flex items-center gap-4">
              <span className="text-3xl">🎖️</span>
              <div>
                <div className="font-bold text-stone-800">Alennus −10%</div>
                <div className="text-sm text-stone-600 mt-1">Sotilaat · Eläkeläiset</div>
                <div className="text-sm text-stone-600">Opiskelijat</div>
              </div>
            </motion.div>
          </div>

          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-center text-stone-400 text-sm">
            Juomat sisältyvät hintaan. Hinnat sisältävät ALV.
          </motion.p>
        </div>
      </section>

      {/* Reviews */}
      <section id="arvostelut" className="py-20 bg-stone-950 text-white relative overflow-hidden">
        <AsianPattern opacity={0.04} />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-800 via-red-500 to-red-800" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <div className="text-3xl mb-4">🌸</div>
            <p className="text-red-400 text-sm font-semibold tracking-widest uppercase mb-3">Arvostelut</p>
            <h2 className="text-4xl font-bold mb-4">Asiakkaat rakastivat meitä</h2>
            <div className="flex items-center justify-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />)}
              <span className="ml-2 text-stone-400 text-sm">Google-arvostelut</span>
            </div>
          </motion.div>

          <div className="max-w-2xl mx-auto mb-12">
            <AnimatePresence mode="wait">
              <motion.div key={activeReview} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}
                className="bg-stone-800/80 border border-stone-700 rounded-2xl p-8 text-center backdrop-blur-sm">
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(reviews[activeReview].rating)].map((_, i) => <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-stone-300 text-lg leading-relaxed mb-6 italic">&ldquo;{reviews[activeReview].text}&rdquo;</p>
                <div className="font-semibold text-white">{reviews[activeReview].name}</div>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-2 mt-4">
              {reviews.map((_, i) => (
                <button key={i} onClick={() => setActiveReview(i)} className={`h-2 rounded-full transition-all ${i === activeReview ? "bg-red-500 w-6" : "bg-stone-600 w-2"}`} />
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviews.map((review, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-stone-800/50 border border-stone-700/50 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-sm">{review.name}</span>
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, j) => <Star key={j} size={12} className="fill-yellow-400 text-yellow-400" />)}
                  </div>
                </div>
                <p className="text-stone-400 text-sm leading-relaxed">{review.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider fromColor="#0c0a09" toColor="#ffffff" />

      {/* Contact */}
      <section id="yhteystiedot" className="py-20 bg-white relative overflow-hidden">
        <AsianPattern opacity={0.025} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <div className="text-3xl mb-4">🏮</div>
            <p className="text-red-500 text-sm font-semibold tracking-widest uppercase mb-3">Yhteystiedot</p>
            <h2 className="text-4xl font-bold text-stone-800">Löydät meidät helposti</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-10">
            {/* Location */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0 }}
              className="text-center bg-stone-50 border border-stone-100 rounded-2xl p-8 hover:border-red-200 hover:bg-red-50/40 transition-all">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 text-red-600 rounded-full mb-4">
                <MapPin size={22} />
              </div>
              <h3 className="font-bold text-stone-800 text-lg mb-3">Sijainti</h3>
              <p className="text-stone-700 font-semibold">Sorosentie 2</p>
              <p className="text-stone-700 font-semibold">91100 Ii</p>
              <p className="text-stone-500 text-sm mt-1">Kärkkäisen vieressä</p>
              <a
                href="https://maps.google.com/?q=Sorosentie+2,+91100+Ii"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-red-500 hover:text-red-700 text-sm font-medium mt-3 transition-colors"
              >
                Avaa kartalla <ExternalLink size={13} />
              </a>
            </motion.div>

            {/* Phone */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="text-center bg-stone-50 border border-stone-100 rounded-2xl p-8 hover:border-red-200 hover:bg-red-50/40 transition-all">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 text-red-600 rounded-full mb-4">
                <Phone size={22} />
              </div>
              <h3 className="font-bold text-stone-800 text-lg mb-3">Puhelin</h3>
              <a href="tel:0449893215" className="text-red-600 hover:text-red-700 font-bold text-xl transition-colors">
                044 989 3215
              </a>
              <p className="text-stone-500 text-sm mt-2">Pöytävaraukset ja tiedustelut</p>
            </motion.div>

            {/* Hours summary */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="text-center bg-stone-50 border border-stone-100 rounded-2xl p-8 hover:border-red-200 hover:bg-red-50/40 transition-all">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 text-red-600 rounded-full mb-4">
                <Clock size={22} />
              </div>
              <h3 className="font-bold text-stone-800 text-lg mb-3">Tänään auki</h3>
              <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-green-700 font-semibold text-sm">{hours[todayIndex].time}</span>
              </div>
              <p className="text-stone-500 text-xs mt-3">Katso kaikki aukioloajat alta</p>
            </motion.div>
          </div>

          {/* Full hours table */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-stone-50 border border-stone-100 rounded-2xl p-8 max-w-md mx-auto mb-10">
            <h3 className="font-bold text-stone-800 text-lg mb-5 text-center flex items-center justify-center gap-2">
              <Clock size={18} className="text-red-500" /> Aukioloajat
            </h3>
            <div className="space-y-2">
              {hours.map((h, i) => (
                <div key={h.day} className={`flex justify-between items-center py-2 px-3 rounded-lg text-sm ${i === todayIndex ? "bg-red-600 text-white font-semibold" : "text-stone-700"}`}>
                  <span>{h.day}</span>
                  <span className={i === todayIndex ? "text-white" : "text-stone-500"}>{h.time}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Map embed */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-stone-200 h-64">
            <iframe
              title="Toyama Sushi & Wok sijainti"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU3Kzs&q=Sorosentie+2,+91100+Ii,+Finland"
            />
          </motion.div>
          {/* Fallback map placeholder if embed fails */}
          <div className="mt-3 text-center">
            <a
              href="https://maps.google.com/?q=Sorosentie+2,+91100+Ii,+Finland"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
            >
              <MapPin size={14} /> Avaa Google Mapsissa — Sorosentie 2, 91100 Ii <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-10 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-700 to-transparent" />
        <AsianPattern opacity={0.04} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🍱</span>
            <div>
              <span className="text-white font-bold text-lg">Toyama</span>
              <span className="text-red-500 font-bold text-lg"> Sushi & Wok</span>
              <p className="text-stone-600 text-xs">Sorosentie 2, 91100 Ii</p>
            </div>
          </div>
          <p className="text-sm text-stone-600">© {new Date().getFullYear()} Toyama Sushi & Wok. Kaikki oikeudet pidätetään.</p>
          <a href="tel:0449893215" className="flex items-center gap-2 text-stone-400 hover:text-red-400 transition-colors text-sm">
            <Phone size={14} /> 044 989 3215
          </a>
        </div>
      </footer>
    </div>
  );
}
