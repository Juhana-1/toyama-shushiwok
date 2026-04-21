"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Phone, Wheat, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Data ────────────────────────────────────────────────────────────────────

const categories = [
  {
    id: "sushi",
    emoji: "🍣",
    kanji: "寿司",
    title: "Sushi",
    subtitle: "Japanin ylpeys",
    color: "from-red-700 to-red-900",
    light: "bg-red-50 border-red-100",
    badge: "bg-red-600 text-white",
    items: [
      { name: "Lohisushi (sake nigiri)", desc: "Tuore lohi pehmeän sushiriisin päällä", tag: "🇯🇵 Klassikko" },
      { name: "Katkarapusushi (ebi nigiri)", desc: "Keitetty katkarapu riisinyytillä", tag: null },
      { name: "California Roll (uramaki)", desc: "Rapu, avokado, kurpitsa — riisi ulkopuolella", tag: "🌟 Suosittu" },
      { name: "Dragon Roll", desc: "Avokadolla päällystetty maki, täytteenä rapua", tag: "🌟 Suosittu" },
      { name: "Spicy Tuna Roll", desc: "Tonnikalaa, sriracha-majoneesia, kurkkua", tag: "🌶️ Tulinen" },
      { name: "Sake Maki", desc: "Klassinen lohimaki norilevässä", tag: null },
      { name: "Cucumber Roll (kappa maki)", desc: "Virkistävä kurkkurulla — vegaaninen", tag: "🌱 Vegaani" },
      { name: "Nigiri-valikoima", desc: "Päivän tuoreet nigirit — kysy tarjoilijalta", tag: "🎯 Päivän" },
      { name: "Sashimi-lautanen", desc: "Viipaloitu tuore kala ilman riisiä", tag: null },
      { name: "Temaki (käärylekartio)", desc: "Käsin kääritty nori-tuutti haluamillasi täytteillä", tag: null },
    ],
  },
  {
    id: "lammintruoat",
    emoji: "🥘",
    kanji: "料理",
    title: "Lämpimät ruoat",
    subtitle: "Wok & grillatut",
    color: "from-orange-600 to-red-800",
    light: "bg-orange-50 border-orange-100",
    badge: "bg-orange-600 text-white",
    items: [
      { name: "Teriyaki-kana", desc: "Soija-mirillä glaseerattu kana, riisi sivulla — japanilainen klassikko", tag: "🇯🇵 Klassikko" },
      { name: "Wok-kasvikset", desc: "Parsakaalia, porkkanaa, paprikaa, sieniä wok-kastikkeessa", tag: "🌱 Vegaani" },
      { name: "Friteerattu kana (karaage)", desc: "Inkivääri-soija-marinoidut kanapalat rapeana friteerattuna", tag: "🌟 Suosittu" },
      { name: "Pad Thai -nuudelit", desc: "Riisinuudelit, kana tai katkarapu, maapähkinät, lime", tag: null },
      { name: "Fried Rice (yakimeshi)", desc: "Wokattu riisi, kananmuna, soijaa, vihanneksia", tag: null },
      { name: "Sweet & Sour -porsas", desc: "Makea-hapan kastike, ananas, paprika, sipuli", tag: null },
      { name: "Kevätrullat (friteeratut)", desc: "Rapea taikinatuutti täytteenä kasvikset ja liha", tag: "🌟 Suosittu" },
      { name: "Gyoza (dumpling)", desc: "Höyrytetyt tai panetut japanilaiset nyytit soijakastikkeella", tag: "🇯🇵 Klassikko" },
      { name: "Miso-keittokulho", desc: "Perinteinen japanilainen liemi, tofu, wakame, sipuli", tag: "🌱 Vegaani" },
      { name: "Edamame", desc: "Suolalla maustetut höyrytetyt soijapavut", tag: "🌱 Vegaani" },
    ],
  },
  {
    id: "lisat",
    emoji: "🥢",
    kanji: "添え物",
    title: "Lisäkkeet & Kastikkeet",
    subtitle: "Täydennä ateriasi",
    color: "from-stone-700 to-stone-900",
    light: "bg-stone-50 border-stone-200",
    badge: "bg-stone-700 text-white",
    items: [
      { name: "Soijakastike (shoyu)", desc: "Perinteinen fermentoitu soijakastike", tag: null },
      { name: "Wasabi", desc: "Japanilainen piparjuuri — vahvaa, käytä harkiten!", tag: "🌶️ Tulinen" },
      { name: "Inkivääri (gari)", desc: "Pikkelöity inkivääri — puhdistaa suulaen makujen välillä", tag: null },
      { name: "Sesami-kastike", desc: "Pähkinäinen, rikas kastike wok-ruokiin", tag: null },
      { name: "Sriracha-majoneesi", desc: "Tulinen japanilainen majoneesikastike", tag: "🌶️ Tulinen" },
      { name: "Unagi-kastike", desc: "Makea-suolainen ankerias-glasuuri", tag: null },
      { name: "Höyrytetty riisi (gohan)", desc: "Japonese short-grain sushiriisi tai jasmiiniriisi", tag: "🌱 Vegaani" },
      { name: "Salaatit", desc: "Tuoreet vihersalaatit ja japanilaiset salaatit", tag: "🌱 Vegaani" },
    ],
  },
  {
    id: "jalkiruoka",
    emoji: "🍡",
    kanji: "デザート",
    title: "Jälkiruoka",
    subtitle: "Makea lopetus",
    color: "from-pink-600 to-rose-800",
    light: "bg-pink-50 border-pink-100",
    badge: "bg-pink-600 text-white",
    items: [
      { name: "Mochi-jäätelö", desc: "Riisitaikinallakin päällystetty jäätelöpallo — matcha, mansikka tai vanilja", tag: "🇯🇵 Klassikko" },
      { name: "Taiyaki (kalakakulehti)", desc: "Japanilainen vafleli kalanmuodossa, täytteenä adzuki-papu", tag: null },
      { name: "Dorayaki", desc: "Kaksi pehmeää pannukakkua punaisen paputahnan kera", tag: null },
      { name: "Hedelmätarjotin", desc: "Tuoreet kausihedelmät", tag: "🌱 Vegaani" },
      { name: "Kakkuvalikoima", desc: "Päivän kakut ja leivonnaiset — kysy tarjoilijalta", tag: "🎯 Päivän" },
    ],
  },
  {
    id: "juomat",
    emoji: "🍵",
    kanji: "飲み物",
    title: "Juomat",
    subtitle: "Sisältyvät hintaan",
    color: "from-green-700 to-teal-900",
    light: "bg-green-50 border-green-100",
    badge: "bg-green-700 text-white",
    items: [
      { name: "Matcha-tee (vihreä tee)", desc: "Perinteinen japanilainen vihreä tee — kuuma tai kylmä", tag: "🇯🇵 Klassikko" },
      { name: "Jasmiinintee", desc: "Aromaattinen jasmiinilla maustettu tee", tag: null },
      { name: "Mustatee", desc: "Klassinen mustatee maidon ja sokerin kera", tag: null },
      { name: "Vesi", desc: "Hanavesi tai kivennäisvesi", tag: null },
      { name: "Virvoitusjuomat", desc: "Coca-Cola, Fanta, Sprite — kysy saatavuus", tag: null },
      { name: "Mehu", desc: "Appelsiini- tai omenamehu", tag: null },
    ],
  },
];

const allergens = [
  { code: "G", label: "Gluteeniton", color: "bg-amber-100 text-amber-800 border-amber-200" },
  { code: "VG", label: "Vegaaninen", color: "bg-green-100 text-green-800 border-green-200" },
  { code: "L", label: "Laktoositon", color: "bg-blue-100 text-blue-800 border-blue-200" },
];

// ─── Component ───────────────────────────────────────────────────────────────

function AsianPattern({ opacity = 0.04 }: { opacity?: number }) {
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

function CategorySection({ cat }: { cat: typeof categories[0] }) {
  const [open, setOpen] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl overflow-hidden border border-stone-100 shadow-sm"
      id={cat.id}
    >
      {/* Category header */}
      <button
        onClick={() => setOpen((p) => !p)}
        className={`w-full bg-gradient-to-r ${cat.color} text-white px-6 py-5 flex items-center justify-between gap-4 text-left`}
      >
        <div className="flex items-center gap-4">
          <span className="text-4xl">{cat.emoji}</span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold">{cat.title}</h2>
              <span className="text-white/40 text-xl font-light hidden sm:inline">{cat.kanji}</span>
            </div>
            <p className="text-white/70 text-sm">{cat.subtitle}</p>
          </div>
        </div>
        <div className="text-white/70 flex-shrink-0">
          {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {/* Items */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-white divide-y divide-stone-50">
              {cat.items.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="px-6 py-4 flex items-start justify-between gap-4 hover:bg-stone-50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-stone-800 text-sm">{item.name}</span>
                      {item.tag && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-500 whitespace-nowrap">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    {item.desc && (
                      <p className="text-stone-500 text-xs mt-0.5 leading-relaxed">{item.desc}</p>
                    )}
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      {/* Hero header */}
      <div className="relative bg-gradient-to-br from-stone-950 via-red-950 to-stone-900 overflow-hidden">
        <AsianPattern opacity={0.07} />
        {/* Decorative kanji */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-7xl font-bold text-white/5 select-none hidden lg:block" style={{ writingMode: "vertical-rl" }}>
          メニュー
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-7xl font-bold text-white/5 select-none hidden lg:block" style={{ writingMode: "vertical-rl" }}>
          料理
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowLeft size={16} /> Takaisin etusivulle
          </Link>
          <div className="flex justify-center gap-4 text-3xl mb-4">🍣 🥢 🍱</div>
          <p className="text-red-400 text-xs font-semibold tracking-widest uppercase mb-3">
            Toyama Sushi & Wok
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-3">
            Buffet Menu
          </h1>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            Kaikki buffetissa sisältyvät hintaan. Tuoreet raaka-aineet, autenttinen maku.
          </p>
          {/* Price chips */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {[
              { label: "Ma–Pe", price: "14,50 €", accent: "bg-red-600/80 text-white" },
              { label: "La–Su", price: "16,90 €", accent: "bg-white/10 text-white" },
              { label: "Take Away", price: "13,00 €", accent: "bg-white/10 text-white" },
            ].map((p) => (
              <div key={p.label} className={`flex items-center gap-2 ${p.accent} backdrop-blur-sm border border-white/10 rounded-full px-5 py-2 text-sm`}>
                <span className="font-bold text-lg">{p.price}</span>
                <span className="opacity-70">{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick nav */}
      <div className="bg-white border-b border-stone-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 overflow-x-auto">
          <div className="flex gap-1 py-3 min-w-max">
            {categories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium text-stone-600 hover:text-red-600 hover:bg-red-50 transition-all whitespace-nowrap"
              >
                <span>{cat.emoji}</span>
                <span>{cat.title}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Allergen legend */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-stone-100 p-5 mb-8 flex flex-wrap items-center gap-4"
        >
          <div className="flex items-center gap-2 text-stone-500 text-sm">
            <Wheat size={16} className="text-amber-500" />
            <span className="font-medium">Erityisruokavaliot:</span>
          </div>
          {allergens.map((a) => (
            <span key={a.code} className={`text-xs font-semibold px-3 py-1 rounded-full border ${a.color}`}>
              {a.label}
            </span>
          ))}
          <p className="text-stone-400 text-xs w-full">
            Gluteenittomat ja muut erityisruokavaliovaihtoehdot merkitty ravintolassa selkeästi. Kerro tarpeet henkilökunnalle.
          </p>
        </motion.div>

        {/* Category sections */}
        <div className="space-y-4">
          {categories.map((cat) => (
            <CategorySection key={cat.id} cat={cat} />
          ))}
        </div>

        {/* Japanese cuisine facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-br from-stone-900 to-stone-950 rounded-2xl p-8 text-white relative overflow-hidden"
        >
          <AsianPattern opacity={0.06} />
          <div className="relative">
            <div className="text-center mb-6">
              <div className="text-2xl mb-2">🇯🇵</div>
              <h3 className="text-xl font-bold">Tiesithän tämän susheista?</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-5 text-sm">
              {[
                { kanji: "旨味", fact: "Umami", desc: "Sushiriisi on maustettu riisietikalla, sokerilla ja suolalla luomaan täydellinen umami-tasapaino." },
                { kanji: "新鮮", fact: "Tuoreus", desc: "Oikea sushi valmistetaan aina päivittäin. Kala tulee käyttää mahdollisimman tuoreena." },
                { kanji: "技術", fact: "Taito", desc: "Nigiri-sushissa pehmeästi muotoiltu riisipallo vaatii vuosien harjoittelun — kädenjälki näkyy." },
              ].map((f) => (
                <div key={f.kanji} className="bg-white/5 border border-white/10 rounded-xl p-5">
                  <div className="text-2xl font-bold text-red-400 mb-1">{f.kanji}</div>
                  <div className="font-semibold text-white mb-2">{f.fact}</div>
                  <p className="text-stone-400 text-xs leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 bg-white rounded-2xl border border-stone-100 p-8 text-center"
        >
          <div className="text-3xl mb-3">🏮</div>
          <h3 className="text-xl font-bold text-stone-800 mb-2">Tule maistamaan!</h3>
          <p className="text-stone-500 text-sm mb-5">
            Sorosentie 2, 91100 Ii &mdash; Kärkkäisen vieressä
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="tel:0449893215"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-full transition-all hover:scale-105 shadow-md text-sm"
            >
              <Phone size={15} /> 044 989 3215
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 border border-stone-200 hover:border-red-300 text-stone-700 hover:text-red-600 font-medium px-6 py-3 rounded-full transition-all text-sm"
            >
              <ArrowLeft size={15} /> Etusivulle
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 py-6 mt-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm">
          <span className="text-white font-semibold">Toyama</span>
          <span className="text-red-500 font-semibold"> Sushi & Wok</span>
          <span className="mx-2 text-stone-700">·</span>
          Sorosentie 2, 91100 Ii
          <span className="mx-2 text-stone-700">·</span>
          <a href="tel:0449893215" className="hover:text-red-400 transition-colors">044 989 3215</a>
        </div>
      </footer>
    </div>
  );
}
