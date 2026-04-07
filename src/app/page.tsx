"use client";

import { useState, useEffect } from "react";
import { MapPin, Clock, Phone, Star, ChevronDown, Menu, X, Wheat, CheckCircle } from "lucide-react";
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
];

const menuItems = [
  { category: "Sushi", items: ["Lohisushi", "Katkarapusushi", "California rolls", "Dragon rolls", "Nigiri-valikoima", "Maki-rullat"] },
  { category: "Lämpimät ruoat", items: ["Wok-kasvikset", "Teriyaki-kana", "Friteerattu kala", "Nuudelit", "Riisi", "Kevätrullat"] },
  { category: "Lisäkkeet & Kastikkeet", items: ["Soijakastike", "Wasabi", "Inkivääri", "Miso-keitto", "Salaatit"] },
  { category: "Jälkiruoka", items: ["Kakkuvalikoima", "Hedelmät"] },
];

export default function Home() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeReview, setActiveReview] = useState(0);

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
    { href: "#hinnat", label: "Hinnat" },
    { href: "#arvostelut", label: "Arvostelut" },
    { href: "#yhteystiedot", label: "Yhteystiedot" },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-sm shadow-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" className={`text-xl font-bold tracking-tight transition-colors ${scrolled ? "text-stone-800" : "text-white"}`}>
              Toyama <span className="text-red-500">Sushi & Wok</span>
            </a>
            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-red-500 ${scrolled ? "text-stone-700" : "text-white/90"}`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            {/* Mobile menu button */}
            <button
              className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? "text-stone-800 hover:bg-stone-100" : "text-white hover:bg-white/10"}`}
              onClick={() => setNavOpen(!navOpen)}
            >
              {navOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        <AnimatePresence>
          {navOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-stone-100"
            >
              <div className="px-4 py-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setNavOpen(false)}
                    className="text-stone-700 font-medium py-2 border-b border-stone-50 hover:text-red-500 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-800 to-red-950" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-red-400 text-sm font-semibold tracking-widest uppercase mb-4">
              Iin uusi aasialainen ravintola
            </p>
            <h1 className="text-5xl sm:text-7xl font-bold text-white mb-6 leading-tight">
              Toyama Sushi & Wok
            </h1>
            <p className="text-xl sm:text-2xl text-stone-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Tuoretta sushia, monipuolisia aasialaisia makuja ja lämmin palvelu — kaikki yhdessä buffetissa.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#menu"
                className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105 shadow-lg"
              >
                Katso menu
              </a>
              <a
                href="#yhteystiedot"
                className="border border-white/30 hover:border-white/60 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 hover:bg-white/10"
              >
                Yhteystiedot
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          >
            {[
              { value: "5★", label: "Arvostelut" },
              { value: "10–15€", label: "Per henkilö" },
              { value: "GF", label: "Vaihtoehdot merkitty" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-stone-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40"
        >
          <ChevronDown size={28} />
        </motion.div>
      </section>

      {/* About */}
      <section id="meista" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-red-500 text-sm font-semibold tracking-widest uppercase mb-3">Meistä</p>
              <h2 className="text-4xl font-bold text-stone-800 mb-6 leading-tight">
                Aasian maut<br />sydämessä Iitä
              </h2>
              <p className="text-stone-600 text-lg leading-relaxed mb-6">
                Tervetuloa Toyama Sushi & Wok -ravintolaan! Löydät meidät Kärkkäisen vierestä. Buffetissamme on laaja valikoima tuoretta sushia ja lämpimiä aasialaisia ruokia.
              </p>
              <p className="text-stone-600 leading-relaxed mb-8">
                Panostamme tuoreuteen, monipuolisuuteen ja ystävälliseen palveluun. Gluteenittomat vaihtoehdot on merkitty selkeästi, jotta kaikki voivat nauttia aterialla huoletta.
              </p>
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
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { emoji: "🍣", label: "Sushi", desc: "Tuoretta ja maukasta" },
                { emoji: "🥘", label: "Lämpimät", desc: "Monipuolinen valikoima" },
                { emoji: "🌾", label: "Gluteeniton", desc: "Merkitty selkeästi" },
                { emoji: "💰", label: "Edullinen", desc: "10–15 € / henkilö" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="bg-stone-50 rounded-2xl p-6 text-center hover:bg-red-50 transition-colors"
                >
                  <div className="text-4xl mb-3">{card.emoji}</div>
                  <div className="font-semibold text-stone-800 mb-1">{card.label}</div>
                  <div className="text-sm text-stone-500">{card.desc}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-24 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-red-500 text-sm font-semibold tracking-widest uppercase mb-3">Buffet</p>
            <h2 className="text-4xl font-bold text-stone-800 mb-4">Mitä löydät buffetista</h2>
            <p className="text-stone-500 text-lg max-w-xl mx-auto">
              Laaja valikoima aasialaisia herkkuja — jokaiselle jotain.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuItems.map((section, i) => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="font-bold text-stone-800 text-lg mb-4 pb-3 border-b border-stone-100">
                  {section.category}
                </h3>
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
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 flex items-center justify-center gap-2 text-stone-500 text-sm"
          >
            <Wheat size={15} className="text-amber-500" />
            <span>Gluteenittomat vaihtoehdot merkitty selkeästi</span>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="hinnat" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-red-500 text-sm font-semibold tracking-widest uppercase mb-3">Hinnat</p>
            <h2 className="text-4xl font-bold text-stone-800 mb-6">Reilu hinta, täysi buffet</h2>
            <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-3xl p-10 text-white shadow-xl max-w-sm mx-auto">
              <div className="text-6xl font-bold mb-2">~12 €</div>
              <div className="text-red-200 text-lg mb-6">per henkilö</div>
              <div className="border-t border-red-500 pt-6 space-y-3 text-left">
                {[
                  "Rajaton sushi-buffet",
                  "Lämpimät ruoat",
                  "Jälkiruoka",
                  "Juoma erikseen",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm">
                    <CheckCircle size={16} className="text-red-300 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-6 text-stone-500 text-sm">
              Hinnat noin 10–15 € per henkilö. Tarkista ajankohtaiset hinnat ravintolasta.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reviews */}
      <section id="arvostelut" className="py-24 bg-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-red-400 text-sm font-semibold tracking-widest uppercase mb-3">Arvostelut</p>
            <h2 className="text-4xl font-bold mb-4">Asiakkaat rakastivat meitä</h2>
            <div className="flex items-center justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
              ))}
              <span className="ml-2 text-stone-400 text-sm">Google-arvostelut</span>
            </div>
          </motion.div>

          {/* Featured review */}
          <div className="max-w-2xl mx-auto mb-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="bg-stone-800 rounded-2xl p-8 text-center"
              >
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(reviews[activeReview].rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-stone-300 text-lg leading-relaxed mb-6 italic">
                  &ldquo;{reviews[activeReview].text}&rdquo;
                </p>
                <div className="font-semibold text-white">{reviews[activeReview].name}</div>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-2 mt-4">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveReview(i)}
                  className={`h-2 rounded-full transition-all ${i === activeReview ? "bg-red-500 w-6" : "bg-stone-600 w-2"}`}
                />
              ))}
            </div>
          </div>

          {/* All reviews grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-stone-800/60 rounded-xl p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-sm">{review.name}</span>
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} size={12} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-stone-400 text-sm leading-relaxed">{review.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="yhteystiedot" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-red-500 text-sm font-semibold tracking-widest uppercase mb-3">Yhteystiedot</p>
            <h2 className="text-4xl font-bold text-stone-800">Löydät meidät helposti</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <MapPin size={24} />,
                title: "Sijainti",
                lines: ["Kärkkäisen vieressä", "Ii, Suomi"],
              },
              {
                icon: <Clock size={24} />,
                title: "Aukioloajat",
                lines: ["Ma–Pe: 11:00–21:00", "La–Su: 12:00–21:00", "* Tarkista ajankohtaiset ajat"],
              },
              {
                icon: <Phone size={24} />,
                title: "Ota yhteyttä",
                lines: ["Kysy pöytävarauksista", "tai muista tiedusteluista"],
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center bg-stone-50 rounded-2xl p-8 hover:bg-red-50 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 text-red-600 rounded-full mb-4">
                  {card.icon}
                </div>
                <h3 className="font-bold text-stone-800 text-lg mb-3">{card.title}</h3>
                {card.lines.map((line, j) => (
                  <p
                    key={j}
                    className={
                      line.startsWith("*")
                        ? "text-stone-400 text-xs mt-2"
                        : "text-stone-600"
                    }
                  >
                    {line.startsWith("*") ? line.slice(2) : line}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-10 rounded-2xl overflow-hidden bg-stone-100 h-64 flex items-center justify-center border border-stone-200"
          >
            <div className="text-center text-stone-500">
              <MapPin size={32} className="mx-auto mb-3 text-red-400" />
              <p className="font-medium">Kärkkäisen vieressä, Ii</p>
              <p className="text-sm mt-1">Hae Googlesta: Toyama Sushi & Wok Ii</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-white font-bold text-lg">Toyama</span>
            <span className="text-red-500 font-bold text-lg"> Sushi & Wok</span>
          </div>
          <p className="text-sm text-stone-500">© {new Date().getFullYear()} Toyama Sushi & Wok. Kaikki oikeudet pidätetään.</p>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span>Auki tänään</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
