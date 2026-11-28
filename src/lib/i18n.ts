export type Lang = "en" | "ta" | "hi" | "fr" | "pt";
export const LANGS: { code: Lang; name: string }[] = [
  { code: "en", name: "English" },
  { code: "ta", name: "தமிழ்" },
  { code: "hi", name: "हिन्दी" },
  { code: "fr", name: "Français" },
  { code: "pt", name: "Português" },
];

const en = {
  "nav.find": "Find a bus", "nav.how": "How it works", "nav.conductor": "Conductor console",
  "menu.settings": "Settings", "menu.language": "Language", "menu.theme": "Theme", "theme.light": "Light", "theme.dark": "Dark",
  "menu.about": "About · How to use", "about.guideLang": "Guide language",
  "home.title": "Where are you going?", "search.placeholder": "Enter destination or bus number",
  "home.quick": "Quick picks", "home.nearby": "Buses near you", "home.seeAll": "See all buses",
  "map.title": "Your location", "map.live": "Showing your current location", "map.approx": "Location off — showing Chennai", "map.locate": "Use my location",
  "stat.seats": "Seats available", "stat.crowd": "Standing crowd", "stat.overall": "Overall load", "stat.updated": "Updated",
  "of": "of", "seats": "seats", "justNow": "Just now", "minAgo": "min ago", "noData": "No data",
  "conductorReport": "Reported by conductor",
  "lvl.LOW": "Low", "lvl.MODERATE": "Moderate", "lvl.HIGH": "High", "lvl.UNKNOWN": "Unknown",
  "type.deluxe": "Deluxe", "type.mtc": "Normal MTC", "results": "results", "noResults": "No bus matches that search.", "allBuses": "All buses", "notFound": "Bus not found",
  "unknownNote": "No update in the last 30 minutes, so we show Unknown instead of guessing.", "route": "Route",
  "conductor.seatsLabel": "Exact available seats", "conductor.seatsError": "Enter a whole number from 0 up to the bus's seat capacity.",
  "conductor.levelLabel": "Standing crowd level", "conductor.send": "Send update", "conductor.preview": "What passengers see", "conductor.openPassenger": "Open passenger view",
};
type Dict = typeof en;
export type TKey = keyof Dict;

const ta: Dict = {
  "nav.find": "பேருந்து தேடு", "nav.how": "இது எப்படி செயல்படுகிறது", "nav.conductor": "நடத்துநர் பகுதி",
  "menu.settings": "அமைப்புகள்", "menu.language": "மொழி", "menu.theme": "தோற்றம்", "theme.light": "வெளிச்சம்", "theme.dark": "இருள்",
  "menu.about": "பற்றி · பயன்படுத்தும் முறை", "about.guideLang": "வழிகாட்டி மொழி",
  "home.title": "நீங்கள் எங்கே போகிறீர்கள்?", "search.placeholder": "சேருமிடம் அல்லது பேருந்து எண்",
  "home.quick": "விரைவுத் தேர்வுகள்", "home.nearby": "அருகிலுள்ள பேருந்துகள்", "home.seeAll": "எல்லா பேருந்துகளும்",
  "map.title": "உங்கள் இருப்பிடம்", "map.live": "உங்கள் தற்போதைய இருப்பிடம்", "map.approx": "இருப்பிடம் இல்லை — சென்னை காட்டப்படுகிறது", "map.locate": "என் இருப்பிடம்",
  "stat.seats": "காலி இருக்கைகள்", "stat.crowd": "நிற்கும் கூட்டம்", "stat.overall": "மொத்த நெரிசல்", "stat.updated": "புதுப்பிப்பு",
  "of": "/", "seats": "இருக்கைகள்", "justNow": "இப்போது", "minAgo": "நிமி முன்", "noData": "தகவல் இல்லை",
  "conductorReport": "நடத்துநர் தெரிவிப்பு",
  "lvl.LOW": "குறைவு", "lvl.MODERATE": "மிதமான", "lvl.HIGH": "அதிகம்", "lvl.UNKNOWN": "தெரியாது",
  "type.deluxe": "டீலக்ஸ்", "type.mtc": "சாதாரண MTC", "results": "முடிவுகள்", "noResults": "பொருந்தும் பேருந்து இல்லை.", "allBuses": "எல்லா பேருந்துகள்", "notFound": "பேருந்து கிடைக்கவில்லை",
  "unknownNote": "கடந்த 30 நிமிடங்களில் புதுப்பிப்பு இல்லை, எனவே \"தெரியாது\" காட்டுகிறோம்.", "route": "வழித்தடம்",
  "conductor.seatsLabel": "சரியான காலி இருக்கைகள்", "conductor.seatsError": "பேருந்தின் இருக்கைகள் வரை முழு எண்ணை உள்ளிடுங்கள்.",
  "conductor.levelLabel": "நிற்கும் கூட்ட நிலை", "conductor.send": "அனுப்பு", "conductor.preview": "பயணிகள் காணும் தோற்றம்", "conductor.openPassenger": "பயணிகள் பகுதியைத் திற",
};
const hi: Dict = {
  "nav.find": "बस खोजें", "nav.how": "यह कैसे काम करता है", "nav.conductor": "कंडक्टर कंसोल",
  "menu.settings": "सेटिंग्स", "menu.language": "भाषा", "menu.theme": "थीम", "theme.light": "लाइट", "theme.dark": "डार्क",
  "menu.about": "परिचय · उपयोग कैसे करें", "about.guideLang": "गाइड की भाषा",
  "home.title": "आप कहाँ जा रहे हैं?", "search.placeholder": "गंतव्य या बस नंबर लिखें",
  "home.quick": "जल्दी चुनें", "home.nearby": "आपके पास की बसें", "home.seeAll": "सभी बसें देखें",
  "map.title": "आपका स्थान", "map.live": "आपका वर्तमान स्थान", "map.approx": "स्थान बंद — चेन्नई दिखाया जा रहा है", "map.locate": "मेरा स्थान",
  "stat.seats": "खाली सीटें", "stat.crowd": "खड़ी भीड़", "stat.overall": "कुल भार", "stat.updated": "अपडेट",
  "of": "/", "seats": "सीटें", "justNow": "अभी", "minAgo": "मिनट पहले", "noData": "डेटा नहीं",
  "conductorReport": "कंडक्टर की रिपोर्ट",
  "lvl.LOW": "कम", "lvl.MODERATE": "मध्यम", "lvl.HIGH": "ज़्यादा", "lvl.UNKNOWN": "अज्ञात",
  "type.deluxe": "डीलक्स", "type.mtc": "सामान्य MTC", "results": "परिणाम", "noResults": "कोई बस नहीं मिली।", "allBuses": "सभी बसें", "notFound": "बस नहीं मिली",
  "unknownNote": "पिछले 30 मिनट में कोई अपडेट नहीं, इसलिए अनुमान की जगह \"अज्ञात\" दिखाते हैं।", "route": "रूट",
  "conductor.seatsLabel": "सटीक खाली सीटें", "conductor.seatsError": "बस की सीट क्षमता तक कोई पूर्ण संख्या दर्ज करें।",
  "conductor.levelLabel": "खड़ी भीड़ का स्तर", "conductor.send": "अपडेट भेजें", "conductor.preview": "यात्री क्या देखेंगे", "conductor.openPassenger": "यात्री दृश्य खोलें",
};
const fr: Dict = {
  "nav.find": "Trouver un bus", "nav.how": "Fonctionnement", "nav.conductor": "Console du receveur",
  "menu.settings": "Paramètres", "menu.language": "Langue", "menu.theme": "Thème", "theme.light": "Clair", "theme.dark": "Sombre",
  "menu.about": "À propos · Mode d'emploi", "about.guideLang": "Langue du guide",
  "home.title": "Où allez-vous ?", "search.placeholder": "Destination ou numéro de bus",
  "home.quick": "Accès rapide", "home.nearby": "Bus près de vous", "home.seeAll": "Voir tous les bus",
  "map.title": "Votre position", "map.live": "Votre position actuelle", "map.approx": "Position désactivée — Chennai affichée", "map.locate": "Ma position",
  "stat.seats": "Places libres", "stat.crowd": "Foule debout", "stat.overall": "Charge globale", "stat.updated": "Mis à jour",
  "of": "sur", "seats": "places", "justNow": "À l'instant", "minAgo": "min", "noData": "Aucune donnée",
  "conductorReport": "Signalé par le receveur",
  "lvl.LOW": "Faible", "lvl.MODERATE": "Modérée", "lvl.HIGH": "Élevée", "lvl.UNKNOWN": "Inconnue",
  "type.deluxe": "Deluxe", "type.mtc": "MTC normal", "results": "résultats", "noResults": "Aucun bus ne correspond.", "allBuses": "Tous les bus", "notFound": "Bus introuvable",
  "unknownNote": "Aucune mise à jour depuis 30 minutes : nous affichons Inconnue plutôt que deviner.", "route": "Itinéraire",
  "conductor.seatsLabel": "Places libres exactes", "conductor.seatsError": "Saisissez un nombre entier entre 0 et la capacité du bus.",
  "conductor.levelLabel": "Niveau de la foule debout", "conductor.send": "Envoyer", "conductor.preview": "Ce que voient les passagers", "conductor.openPassenger": "Ouvrir la vue passager",
};
const pt: Dict = {
  "nav.find": "Encontrar ônibus", "nav.how": "Como funciona", "nav.conductor": "Painel do cobrador",
  "menu.settings": "Configurações", "menu.language": "Idioma", "menu.theme": "Tema", "theme.light": "Claro", "theme.dark": "Escuro",
  "menu.about": "Sobre · Como usar", "about.guideLang": "Idioma do guia",
  "home.title": "Para onde você vai?", "search.placeholder": "Destino ou número do ônibus",
  "home.quick": "Atalhos", "home.nearby": "Ônibus perto de você", "home.seeAll": "Ver todos os ônibus",
  "map.title": "Sua localização", "map.live": "Mostrando sua localização atual", "map.approx": "Localização desligada — mostrando Chennai", "map.locate": "Minha localização",
  "stat.seats": "Assentos livres", "stat.crowd": "Lotação em pé", "stat.overall": "Lotação geral", "stat.updated": "Atualizado",
  "of": "de", "seats": "assentos", "justNow": "Agora", "minAgo": "min atrás", "noData": "Sem dados",
  "conductorReport": "Relatado pelo cobrador",
  "lvl.LOW": "Baixa", "lvl.MODERATE": "Moderada", "lvl.HIGH": "Alta", "lvl.UNKNOWN": "Desconhecida",
  "type.deluxe": "Deluxe", "type.mtc": "MTC comum", "results": "resultados", "noResults": "Nenhum ônibus encontrado.", "allBuses": "Todos os ônibus", "notFound": "Ônibus não encontrado",
  "unknownNote": "Sem atualização nos últimos 30 minutos, então mostramos Desconhecida em vez de adivinhar.", "route": "Rota",
  "conductor.seatsLabel": "Assentos livres exatos", "conductor.seatsError": "Digite um número inteiro de 0 até a capacidade do ônibus.",
  "conductor.levelLabel": "Nível de lotação em pé", "conductor.send": "Enviar atualização", "conductor.preview": "O que os passageiros veem", "conductor.openPassenger": "Abrir visão do passageiro",
};
export const DICTS: Record<Lang, Dict> = { en, ta, hi, fr, pt };

export const GUIDE: Record<Lang, { title: string; steps: string[] }> = {
  en: { title: "How to use CrowdFlow", steps: ["Type your destination or bus number in the search bar.", "Pick a bus to open its dashboard.", "Check seats available, standing passengers, standing crowd and total passengers — each in its own box.", "Green = Low, amber = Moderate, red = High. Grey means no recent data.", "Conductors only set how many people can stand; seats update automatically from ticket boardings and drop-offs."] },
  ta: { title: "CrowdFlow பயன்படுத்துவது எப்படி", steps: ["தேடல் பட்டியில் சேருமிடம் அல்லது பேருந்து எண்ணை உள்ளிடுங்கள்.", "ஒரு பேருந்தைத் தேர்ந்தெடுத்து அதன் விவரங்களைப் பாருங்கள்.", "காலி இருக்கைகள், நிற்பவர்கள், நிற்கும் கூட்டம், மொத்த பயணிகள் — ஒவ்வொன்றும் தனிப் பெட்டியில்.", "பச்சை = குறைவு, மஞ்சள் = மிதமான, சிவப்பு = அதிகம். சாம்பல் = சமீபத்திய தகவல் இல்லை.", "நடத்துநர் நிற்கக்கூடியவர்களின் எண்ணிக்கையை மட்டும் தருவார்; இருக்கைகள் டிக்கெட் தரவிலிருந்து தானாகப் புதுப்பிக்கப்படும்."] },
  hi: { title: "CrowdFlow का उपयोग कैसे करें", steps: ["सर्च बार में गंतव्य या बस नंबर लिखें।", "बस चुनकर उसका डैशबोर्ड खोलें।", "खाली सीटें, खड़े यात्री, खड़ी भीड़ और कुल यात्री — हर एक अलग बॉक्स में देखें।", "हरा = कम, पीला = मध्यम, लाल = ज़्यादा। स्लेटी = हाल का डेटा नहीं।", "कंडक्टर सिर्फ़ बताते हैं कि कितने लोग खड़े हो सकते हैं; सीटें टिकट डेटा से अपने-आप अपडेट होती हैं।"] },
  fr: { title: "Comment utiliser CrowdFlow", steps: ["Tapez votre destination ou un numéro de bus.", "Choisissez un bus pour ouvrir son tableau de bord.", "Consultez places libres, passagers debout, foule debout et total — chacun dans sa case.", "Vert = faible, orange = modérée, rouge = élevée. Gris = pas de données récentes.", "Le receveur indique seulement combien de personnes peuvent rester debout ; les places se mettent à jour avec les billets."] },
  pt: { title: "Como usar o CrowdFlow", steps: ["Digite seu destino ou o número do ônibus na busca.", "Escolha um ônibus para abrir o painel.", "Veja assentos livres, passageiros em pé, lotação em pé e total — cada um em seu quadro.", "Verde = baixa, âmbar = moderada, vermelho = alta. Cinza = sem dados recentes.", "O cobrador só informa quantas pessoas cabem em pé; os assentos se atualizam pelas passagens."] },
};
