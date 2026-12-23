import type { CommuneRow, DairaId } from "../types";

/**
 * The 1541 communes of Algeria, grouped by daira.
 *
 * Each row is `[id suffix, Arabic name, French name, ONS code, aliases]`.
 * The full commune id is the wilaya code, a dash, then the id suffix,
 * for example `"16-alger-centre"`. Use `getCommunes()` to read them
 * as objects instead of reading this table.
 *
 * - Communes and their dairas: othmanus/algeria-cities, moved to
 *   wilayas 59–69 using MGhemri/DZ_cities_69_wilayas and islam-re/Algeria-wilayas.
 * - ONS codes (48-wilaya nomenclature): dzcode-io/leblad.
 * - French spellings with accents: French Wikipedia. Older spellings are in aliases.
 * See THIRD_PARTY_NOTICES.md.
 */
export const communeRows: Readonly<Record<DairaId, readonly CommuneRow[]>> = {
  // 01
  "01-adrar": [
    ["adrar", "أدرار", "Adrar", 101],
    ["bouda", "بودة", "Bouda", 122],
    ["ouled-ahmed-tammi", "أولاد أحمد تيمي", "Ouled Ahmed Tammi", 121, ["Ouled Ahmed Timmi"]],
  ],
  "01-aoulef": [
    ["akabli", "اقبلي", "Akabli", 119],
    ["aoulef", "أولف", "Aoulef", 112],
    ["tamekten", "تيمقتن", "Tamekten", 113, ["Timekten"]],
    ["tit", "تيت", "Tit", 106],
  ],
  "01-fenoughil": [
    ["fenoughil", "فنوغيل", "Fenoughil", 115],
    ["tamantit", "تامنطيط", "Tamantit", 114],
    ["tamest", "تامست", "Tamest", 102],
  ],
  "01-reggane": [
    ["reggane", "رقان", "Reggane", 104],
    ["sali", "سالي", "Sali", 118],
  ],
  "01-tsabit": [
    ["sebaa", "السبع", "Sebaa", 126],
    ["tsabit", "تسابيت", "Tsabit", 108],
  ],
  "01-zaouiet-kounta": [
    ["in-zghmir", "إن زغمير", "In Zghmir", 105],
    ["zaouiet-kounta", "زاوية كنتة", "Zaouiet Kounta", 111],
  ],
  // 02
  "02-abou-el-hassan": [
    ["abou-el-hassan", "أبو الحسن", "Abou El Hassan", 222, ["Abou El Hassane"]],
    ["tadjena", "تاجنة", "Tadjena", 205],
    ["talassa", "تلعصة", "Talassa", 214],
  ],
  "02-ain-merane": [
    ["ain-merane", "عين مران", "Aïn Merane", 232],
    ["harenfa", "الهرانفة", "Harenfa", 215, ["Herenfa"]],
  ],
  "02-beni-haoua": [
    ["beni-haoua", "بني حواء", "Beni Haoua", 207],
    ["breira", "بريرة", "Breira", 234],
    ["oued-goussine", "وادي قوسين", "Oued Goussine", 216],
  ],
  "02-boukadir": [
    ["boukadir", "بوقادير", "Boukadir", 212],
    ["oued-sly", "وادي سلي", "Oued Sly", 221],
    ["sobha", "الصبحة", "Sobha", 208],
  ],
  "02-chlef": [
    ["chlef", "الشلف", "Chlef", 201],
    ["oum-drou", "أم الدروع", "Oum Drou", 233],
    ["sendjas", "سنجاس", "Sendjas", 219],
  ],
  "02-el-karimia": [
    ["beni-bouateb", "بني بوعتاب", "Beni Bouateb", 235, ["Beni Bouattab"]],
    ["el-karimia", "الكريمية", "El Karimia", 204],
    ["harchoun", "حرشون", "Harchoun", 209],
  ],
  "02-el-marsa": [
    ["el-marsa", "المرسى", "El Marsa", 223],
    ["moussadek", "مصدق", "Moussadek", 226],
  ],
  "02-oued-fodda": [
    ["beni-rached", "بني راشد", "Beni Rached", 213],
    ["oued-fodda", "وادي الفضة", "Oued Fodda", 229],
    ["ouled-abbes", "أولاد عباس", "Ouled Abbes", 218],
  ],
  "02-ouled-ben-abdelkader": [
    ["el-hadjadj", "الحجاج", "El Hadjadj", 227],
    ["ouled-ben-abdelkader", "أولاد بن عبد القادر", "Ouled Ben Abdelkader", 230],
  ],
  "02-ouled-fares": [
    ["chettia", "الشطية", "Chettia", 224],
    ["labiod-medjadja", "الأبيض مجاجة", "Labiod Medjadja", 228],
    ["ouled-fares", "أولاد فارس", "Ouled Fares", 210],
  ],
  "02-taougrit": [
    ["dahra", "الظهرة", "Dahra", 217],
    ["taougrite", "تاوقريت", "Taougrite", 206, ["Taougrit"]],
  ],
  "02-tenes": [
    ["sidi-abderrahmane", "سيدي عبد الرحمن", "Sidi Abderrahmane", 225],
    ["sidi-akkacha", "سيدي عكاشة", "Sidi Akkacha", 211],
    ["tenes", "تنس", "Ténès", 202],
  ],
  "02-zeboudja": [
    ["benairia", "بنايرية", "Bénairia", 203],
    ["bouzeghaia", "بوزغاية", "Bouzeghaia", 231],
    ["zeboudja", "الزبوجة", "Zeboudja", 220],
  ],
  // 03
  "03-ain-madhi": [
    ["ain-madhi", "عين ماضي", "Aïn Madhi", 307],
    ["el-houaita", "الحويطة", "El Houaita", 323, ["El Haouaita"]],
    ["kheneg", "الخنق", "Kheneg", 309],
    ["tadjemout", "تاجموت", "Tadjemout", 308],
    ["tadjrouna", "تاجرونة", "Tadjrouna", 318],
  ],
  "03-hassi-rmel": [
    ["hassi-delaa", "حاسي الدلاعة", "Hassi Delaa", 305],
    ["hassi-rmel", "حاسي الرمل", "Hassi R'Mel", 306],
  ],
  "03-ksar-el-hirane": [
    ["bennasser-benchohra", "بن ناصر بن شهرة", "Bennasser Benchohra", 303, ["Benacer Benchohra"]],
    ["ksar-el-hirane", "قصر الحيران", "Ksar El Hirane", 302],
  ],
  "03-laghouat": [
    ["laghouat", "الأغواط", "Laghouat", 301],
  ],
  "03-sidi-makhlouf": [
    ["el-assafia", "العسافية", "El Assafia", 320],
    ["sidi-makhlouf", "سيدي مخلوف", "Sidi Makhlouf", 304],
  ],
  // 04
  "04-ain-babouche": [
    ["ain-babouche", "عين ببوش", "Aïn Babouche", 408],
    ["ain-diss", "عين الديس", "Aïn Diss", 415],
  ],
  "04-ain-beida": [
    ["ain-beida", "عين البيضاء", "Aïn Beïda", 402],
    ["berriche", "بريش", "Berriche", 409],
    ["zorg", "الزرق", "Zorg", 418],
  ],
  "04-ain-fakroun": [
    ["ain-fakroun", "عين فكرون", "Aïn Fakroun", 425, ["Ain Fekroun"]],
    ["el-fedjoudj-boughrara-saoudi", "الفجوج بوغرارة سعودي", "El Fedjoudj Boughrara Saoudi", 419, ["El Fedjoudj Boughrara Sa"]],
  ],
  "04-ain-kercha": [
    ["ain-kercha", "عين كرشة", "Aïn Kercha", 412],
    ["el-harmilia", "الحرملية", "El Harmilia", 429],
    ["hanchir-toumghani", "هنشير تومغني", "Hanchir Toumghani", 413],
  ],
  "04-ain-mlila": [
    ["ain-mlila", "عين مليلة", "Aïn M'lila", 403],
    ["ouled-gacem", "أولاد قاسم", "Ouled Gacem", 428],
    ["ouled-hamla", "أولاد حملة", "Ouled Hamla", 410],
  ],
  "04-dhalaa": [
    ["dhalaa", "الضلعة", "Dhalâa", 411],
    ["el-djazia", "الجازية", "El Djazia", 414],
  ],
  "04-fkirina": [
    ["fkirina", "فكيرينة", "Fkirina", 416],
    ["oued-nini", "وادي نيني", "Oued Nini", 423],
  ],
  "04-ksar-sbahi": [
    ["ksar-sbahi", "قصر الصباحي", "Ksar Sbahi", 422],
  ],
  "04-meskiana": [
    ["behir-chergui", "بحير الشرقي", "Behir Chergui", 404],
    ["el-belala", "البلالة", "El Belala", 407],
    ["meskiana", "مسكيانة", "Meskiana", 424],
    ["rahia", "الرحية", "Rahia", 426],
  ],
  "04-oum-el-bouaghi": [
    ["ain-zitoun", "عين الزيتون", "Aïn Zitoun", 427],
    ["oum-el-bouaghi", "أم البواقي", "Oum el Bouaghi", 401],
  ],
  "04-sigus": [
    ["el-amiria", "العامرية", "El Amiria", 405],
    ["sigus", "سيقوس", "Sigus", 406],
  ],
  "04-souk-naamane": [
    ["bir-chouhada", "بئر الشهداء", "Bir Chouhada", 421],
    ["ouled-zouai", "أولاد زواي", "Ouled Zouaï", 420],
    ["souk-naamane", "سوق نعمان", "Souk Naamane", 417],
  ],
  // 05
  "05-ain-djasser": [
    ["ain-djasser", "عين جاسر", "Aïn Djasser", 519],
    ["el-hassi", "الحاسي", "El Hassi", 557],
  ],
  "05-ain-touta": [
    ["ain-touta", "عين التوتة", "Aïn Touta", 545],
    ["ben-foudhala-el-hakania", "بني فضالة الحقانية", "Ben Foudhala El Hakania", 532, ["Beni Foudhala El Hakania"]],
    ["maafa", "معافة", "Maafa", 503],
    ["ouled-aouf", "أولاد عوف", "Ouled Aouf", 540],
  ],
  "05-arris": [
    ["arris", "أريس", "Arris", 516],
    ["tighanimine", "تيغانمين", "Tighanimine", 526],
  ],
  "05-batna": [
    ["batna", "باتنة", "Batna", 501],
    ["fesdis", "فسديس", "Fesdis", 523],
    ["oued-chaaba", "وادي الشعبة", "Oued Chaaba", 537],
  ],
  "05-bouzina": [
    ["bouzina", "بوزينة", "Bouzina", 535],
    ["larbaa", "لارباع", "Larbaâ", 561],
  ],
  "05-chemora": [
    ["boulhilat", "بولهيلات", "Boulhilat", 560],
    ["chemora", "الشمرة", "Chemora", 536],
  ],
  "05-el-madher": [
    ["ain-yagout", "عين ياقوت", "Aïn Yagout", 522],
    ["boumia", "بومية", "Boumia", 559],
    ["djerma", "جرمة", "Djerma", 513],
    ["el-madher", "المعذر", "El Madher", 507],
  ],
  "05-ichmoul": [
    ["foum-toub", "فم الطوب", "Foum Toub", 531],
    ["ichmoul", "إشمول", "Ichmoul", 530, ["Ichemoul"]],
    ["inoughissen", "إينوغيسن", "Inoughissen", 511],
  ],
  "05-menaa": [
    ["menaa", "منعة", "Menaa", 506],
    ["tigherghar", "تغرغار", "Tigherghar", 521, ["Tigharghar"]],
  ],
  "05-merouana": [
    ["hidoussa", "حيدوسة", "Hidoussa", 546],
    ["ksar-bellezma", "قصر بلزمة", "Ksar Bellezma", 528],
    ["merouana", "مروانة", "Merouana", 504],
    ["oued-el-ma", "وادي الماء", "Oued El Ma", 533],
  ],
  "05-ngaous": [
    ["boumagueur", "بومقر", "Boumagueur", 541],
    ["ngaous", "نقاوس", "N'Gaous", 509],
    ["sefiane", "سفيان", "Sefiane", 524],
  ],
  "05-ouled-si-slimane": [
    ["lemcene", "لمسان", "Lemcene", 527],
    ["ouled-si-slimane", "أولاد سي سليمان", "Ouled Si Slimane", 553],
    ["taxlent", "تاكسلانت", "Taxlent", 538],
  ],
  "05-ras-el-aioun": [
    ["gosbat", "القصبات", "Gosbat", 539],
    ["guigba", "القيقبة", "Guigba", 510],
    ["ouled-sellam", "أولاد سلام", "Ouled Sellam", 520, ["Ouled Sellem"]],
    ["rahbat", "الرحبات", "Rahbat", 525],
    ["ras-el-aioun", "رأس العيون", "Ras El Aioun", 551],
    ["talkhamet", "تالخمت", "Talkhamet", 534, ["Talkhamt"]],
  ],
  "05-seriana": [
    ["lazrou", "لازرو", "Lazrou", 558],
    ["seriana", "سريانة", "Seriana", 505],
    ["zanat-el-beida", "زانة البيضاء", "Zanat El Beida", 554, ["Zanet El Beida"]],
  ],
  "05-tazoult": [
    ["ouyoun-el-assafir", "عيون العصافير", "Ouyoun El Assafir", 512],
    ["tazoult", "تازولت", "Tazoult", 508],
  ],
  "05-teniet-el-abed": [
    ["chir", "شير", "Chir", 552],
    ["oued-taga", "وادي الطاقة", "Oued Taga", 548],
    ["teniet-el-abed", "ثنية العابد", "Teniet El Abed", 547],
  ],
  "05-timgad": [
    ["ouled-fadel", "أولاد فاضل", "Ouled Fadel", 549],
    ["timgad", "تيمقاد", "Timgad", 550],
  ],
  "05-tkout": [
    ["ghassira", "غسيرة", "Ghassira", 502],
    ["kimmel", "كيمل", "Kimmel", 517],
    ["tkout", "تكوت", "T'Kout", 544],
  ],
  // 06
  "06-adekar": [
    ["adekar", "أدكار", "Adekar", 624],
    ["beni-ksila", "بني كسيلة", "Beni Ksila", 635],
    ["taourirt-ighil", "تاوريرت إغيل", "Taourirt Ighil", 604, ["Taourit Ighil"]],
  ],
  "06-akbou": [
    ["akbou", "أقبو", "Akbou", 625],
    ["chellata", "شلاطة", "Chellata", 605],
    ["ighram", "اغرم", "Ighram", 615],
    ["tamokra", "تامقرة", "Tamokra", 606],
  ],
  "06-amizour": [
    ["amizour", "أميزور", "Amizour", 602],
    ["beni-djellil", "بني جليل", "Beni Djellil", 623],
    ["ferraoun", "فرعون", "Ferraoun", 603, ["Feraoun"]],
    ["semaoun", "سمعون", "Semaoun", 612, ["Smaoun"]],
  ],
  "06-aokas": [
    ["aokas", "أوقاس", "Aokas", 622],
    ["tizi-nberber", "تيزي نبربر", "Tizi N'Berber", 649],
  ],
  "06-barbacha": [
    ["barbacha", "برباشة", "Barbacha", 634],
    ["kendira", "كنديرة", "Kendira", 613],
  ],
  "06-bejaia": [
    ["bejaia", "بجاية", "Béjaïa", 601],
    ["oued-ghir", "وادي غير", "Oued Ghir", 651],
  ],
  "06-beni-maouche": [
    ["beni-maouche", "بني معوش", "Beni Maouche", 650],
  ],
  "06-chemini": [
    ["akfadou", "أكفادو", "Akfadou", 642],
    ["chemini", "شميني", "Chemini", 629],
    ["souk-oufella", "سوق اوفلا", "Souk-Oufella", 630],
    ["tibane", "طيبان", "Tibane", 632],
  ],
  "06-darguina": [
    ["ait-smail", "أيت إسماعيل", "Aït-Smail", 647],
    ["darguina", "درقينة", "Darguina", 620],
    ["taskriout", "تاسكريوت", "Taskriout", 631],
  ],
  "06-el-kseur": [
    ["el-kseur", "القصر", "El Kseur", 640],
    ["fenaia-ilmaten", "فناية الماثن", "Fenaïa Ilmaten", 618],
    ["toudja", "توجة", "Toudja", 619],
  ],
  "06-ighil-ali": [
    ["ait-rzine", "أيت رزين", "Aït-R'zine", 628],
    ["ighil-ali", "إغيل علي", "Ighil Ali", 617],
  ],
  "06-kherrata": [
    ["draa-el-kaid", "ذراع القايد", "Draâ El-Kaïd", 645, ["Dra El Caid"]],
    ["kherrata", "خراطة", "Kherrata", 644],
  ],
  "06-ouzellaguen": [
    ["ouzellaguen", "أوزلاقن", "Ouzellaguen", 636],
  ],
  "06-seddouk": [
    ["amalou", "أمالو", "Amalou", 616],
    ["bouhamza", "بوحمزة", "Bouhamza", 637],
    ["mcisna", "مسيسنة", "M'cisna", 609],
    ["seddouk", "صدوق", "Seddouk", 626],
  ],
  "06-sidi-aich": [
    ["leflaye", "الفلاي", "Leflaye", 643],
    ["sidi-ayad", "سيدي عياد", "Sidi Ayad", 621],
    ["sidi-aich", "سيدي عيش", "Sidi-Aïch", 639],
    ["tifra", "تيفرة", "Tifra", 614],
    ["tinebdar", "تينبدار", "Tinebdar", 610],
  ],
  "06-souk-el-tenine": [
    ["melbou", "مالبو", "Melbou", 641],
    ["souk-el-tenine", "سوق لإثنين", "Souk El Ténine", 608],
    ["tamridjet", "تامريجت", "Tamridjet", 646],
  ],
  "06-tazmalt": [
    ["beni-mellikeche", "بني مليكش", "Beni Mellikeche", 638, ["Beni Mallikeche"]],
    ["boudjellil", "بو جليل", "Boudjellil", 652],
    ["tazmalt", "تازمالت", "Tazmalt", 627],
  ],
  "06-tichy": [
    ["boukhelifa", "بوخليفة", "Boukhelifa", 648],
    ["tala-hamza", "تالة حمزة", "Tala Hamza", 633],
    ["tichy", "تيشي", "Tichy", 611],
  ],
  "06-timezrit": [
    ["timezrit", "تيمزريت", "Timezrit", 607],
  ],
  // 07
  "07-biskra": [
    ["biskra", "بسكرة", "Biskra", 701],
    ["el-hadjeb", "الحاجب", "El Hadjeb", 732, ["El Hadjab"]],
  ],
  "07-foughala": [
    ["el-ghrous", "الغروس", "El Ghrous", 731],
    ["foughala", "فوغالة", "Foughala", 726],
  ],
  "07-mchouneche": [
    ["mchouneche", "مشونش", "M'chouneche", 712],
  ],
  "07-ourlal": [
    ["lioua", "ليوة", "Lioua", 722],
    ["mlili", "مليلي", "M'Lili", 725],
    ["mekhadma", "مخادمة", "Mekhadma", 730],
    ["oumache", "أوماش", "Oumache", 702],
    ["ourlal", "أورلال", "Ourlal", 724],
  ],
  "07-sidi-okba": [
    ["ain-naga", "عين الناقة", "Aïn Naga", 714],
    ["chetma", "شتمة", "Chetma", 704],
    ["el-haouch", "الحوش", "El Haouch", 713],
    ["sidi-okba", "سيدي عقبة", "Sidi Okba", 711],
  ],
  "07-tolga": [
    ["bordj-ben-azzouz", "برج بن عزوز", "Bordj Ben Azzouz", 727],
    ["bouchagroune", "بوشقرون", "Bouchagroune", 729, ["Bouchakroun"]],
    ["lichana", "ليشانة", "Lichana", 723],
    ["tolga", "طولقة", "Tolga", 721],
  ],
  "07-zeribet-el-oued": [
    ["el-feidh", "الفيض", "El Feidh", 716],
    ["khenguet-sidi-nadji", "خنقة سيدي ناجي", "Khenguet Sidi Nadji", 733],
    ["meziraa", "المزيرعة", "Meziraa", 728],
    ["zeribet-el-oued", "زريبة الوادي", "Zeribet El Oued", 715],
  ],
  // 08
  "08-abadla": [
    ["abadla", "العبادلة", "Abadla", 817],
    ["erg-ferradj", "عرق فراج", "Erg Ferradj", 802],
    ["mechraa-houari-boumedienne", "مشرع هواري بومدين", "Mechraa Houari Boumedienne", 809, ["Machraa Houari Boumediene"]],
  ],
  "08-bechar": [
    ["bechar", "بشار", "Béchar", 801],
  ],
  "08-beni-ounif": [
    ["beni-ounif", "بني ونيف", "Beni Ounif", 821],
  ],
  "08-kenadsa": [
    ["kenadsa", "القنادسة", "Kenadsa", 810],
    ["meridja", "المريجة", "Meridja", 804],
  ],
  "08-lahmar": [
    ["boukais", "بوكايس", "Boukais", 815],
    ["lahmar", "لحمر", "Lahmar", 806],
    ["mougheul", "موغل", "Mougheul", 816, ["Mogheul"]],
  ],
  "08-tabelbala": [
    ["tabelbala", "تبلبالة", "Tabelbala", 812],
  ],
  "08-taghit": [
    ["taghit", "تاغيت", "Taghit", 813],
  ],
  // 09
  "09-blida": [
    ["blida", "البليدة", "Blida", 901],
    ["bouarfa", "بوعرفة", "Bouarfa", 920],
  ],
  "09-boufarik": [
    ["boufarik", "بوفاريك", "Boufarik", 916],
    ["guerouaou", "قرواو", "Guerouaou", 923, ["Guerrouaou"]],
    ["soumaa", "الصومعة", "Soumaa", 911],
  ],
  "09-bougara": [
    ["bougara", "بوقرة", "Bougara", 922],
    ["hammam-melouane", "حمام ملوان", "Hammam Melouane", 909, ["Hammam Elouane"]],
    ["ouled-slama", "اولاد سلامة", "Ouled Slama", 915],
  ],
  "09-bouinan": [
    ["bouinan", "بوعينان", "Bouinan", 903],
    ["chebli", "الشبلي", "Chebli", 902],
  ],
  "09-el-affroun": [
    ["el-affroun", "العفرون", "El Affroun", 907],
    ["oued-djer", "وادي جر", "Oued Djer", 918],
  ],
  "09-larbaa": [
    ["larbaa", "الأربعاء", "Larbaa", 917],
    ["souhane", "صوحان", "Souhane", 913],
  ],
  "09-meftah": [
    ["djebabra", "جبابرة", "Djebabra", 925],
    ["meftah", "مفتاح", "Meftah", 914],
  ],
  "09-mouzaia": [
    ["ain-romana", "عين الرمانة", "Aïn Romana", 924],
    ["chiffa", "الشفة", "Chiffa", 908],
    ["mouzaia", "موزاية", "Mouzaia", 912],
  ],
  "09-oued-alleug": [
    ["beni-tamou", "بني تامو", "Beni Tamou", 919],
    ["benkhelil", "بن خليل", "Benkhelil", 910],
    ["oued-alleug", "وادي العلايق", "Oued Alleug", 904, ["Oued El Alleug"]],
  ],
  "09-ouled-yaich": [
    ["beni-mered", "بني مراد", "Beni Mered", 921],
    ["chrea", "الشريعة", "Chréa", 906],
    ["ouled-yaich", "أولاد يعيش", "Ouled Yaich", 905],
  ],
  // 10
  "10-ain-bessem": [
    ["ain-bessem", "عين بسام", "Aïn Bessem", 1035],
    ["ain-el-hadjar", "عين الحجر", "Aïn El Hadjar", 1025],
    ["ain-laloui", "عين العلوي", "Aïn Laloui", 1041],
  ],
  "10-bechloul": [
    ["ahl-el-ksar", "أهل القصر", "Ahl El Ksar", 1022],
    ["bechloul", "بشلول", "Bechloul", 1033],
    ["el-adjiba", "العجيبة", "El Adjiba", 1019],
    ["el-asnam", "الأسنام", "El Asnam", 1002],
    ["ouled-rached", "أولاد راشد", "Ouled Rached", 1040],
  ],
  "10-bir-ghbalou": [
    ["bir-ghbalou", "بئر غبالو", "Bir Ghbalou", 1036],
    ["el-khabouzia", "الخبوزية", "El Khabouzia", 1021],
    ["raouraoua", "روراوة", "Raouraoua", 1010],
  ],
  "10-bordj-okhriss": [
    ["bordj-okhriss", "برج أوخريص", "Bordj Okhriss", 1018],
    ["hadjera-zerga", "الحجرة الزرقاء", "Hadjera Zerga", 1042],
    ["mezdour", "مزدور", "Mezdour", 1011],
    ["taguedit", "تاقديت", "Taguedit", 1028, ["Taguedite"]],
  ],
  "10-bouira": [
    ["ain-turk", "عين الترك", "Aïn Turk", 1029],
    ["ait-laziz", "أيت لعزيز", "Aït Laziz", 1008, ["Ait Laaziz"]],
    ["bouira", "البويرة", "Bouira", 1001],
  ],
  "10-el-hachimia": [
    ["el-hachimia", "الهاشمية", "El Hachimia", 1015],
    ["oued-el-berdi", "وادي البردي", "Oued El Berdi", 1045],
  ],
  "10-haizer": [
    ["haizer", "حيزر", "Haizer", 1012],
    ["taghzout", "تاغزوت", "Taghzout", 1009],
  ],
  "10-kadiria": [
    ["aomar", "أعمر", "Aomar", 1016],
    ["djebahia", "جباحية", "Djebahia", 1026],
    ["kadiria", "قادرية", "Kadiria", 1005],
  ],
  "10-lakhdaria": [
    ["bouderbala", "بودربالة", "Bouderbala", 1023],
    ["boukram", "بوكرم", "Boukram", 1034],
    ["guerrouma", "قرومة", "Guerrouma", 1003],
    ["lakhdaria", "الأخضرية", "Lakhdaria", 1013],
    ["maala", "معلة", "Maala", 1014],
    ["zbarbar", "زبربر", "Z'Barbar", 1024, ["El Isseri"]],
  ],
  "10-mchedallah": [
    ["aghbalou", "أغبالو", "Aghbalou", 1027],
    ["ath-mansour", "آث منصور", "Ath Mansour", 1043],
    ["chorfa", "شرفة", "Chorfa", 1017],
    ["hanif", "حنيف", "Hanif", 1006],
    ["mchedallah", "أمشدالة", "M'Chedallah", 1037],
    ["saharidj", "سحاريج", "Saharidj", 1030],
  ],
  "10-souk-el-khemis": [
    ["el-mokrani", "المقراني", "El Mokrani", 1044],
    ["souk-el-khemis", "سوق الخميس", "Souk El Khemis", 1004],
  ],
  "10-sour-el-ghozlane": [
    ["dechmia", "الدشمية", "Dechmia", 1031],
    ["dirrah", "ديرة", "Dirrah", 1007, ["Dirah"]],
    ["el-hakimia", "الحاكمية", "El Hakimia", 1020],
    ["maamora", "المعمورة", "Maamora", 1039],
    ["ridane", "ريدان", "Ridane", 1032],
    ["sour-el-ghozlane", "سور الغزلان", "Sour El-Ghozlane", 1038],
  ],
  // 11
  "11-silet": [
    ["abalessa", "ابلسة", "Abalessa", 1102, ["Abelsa"]],
  ],
  "11-tamanrasset": [
    ["in-amguel", "عين امقل", "In Amguel", 1109, ["Ain Amguel"]],
    ["tamanrasset", "تمنراست", "Tamanrasset", 1101],
  ],
  "11-tazrouk": [
    ["idles", "أدلس", "Idles", 1105],
    ["tazrouk", "تاظروك", "Tazrouk", 1106],
  ],
  // 12
  "12-bir-mokkadem": [
    ["bir-mokkadem", "بئر مقدم", "Bir Mokkadem", 1210],
    ["guorriguer", "قريقر", "Guorriguer", 1216],
    ["hammamet", "الحمامات", "Hammamet", 1208],
  ],
  "12-cheria": [
    ["cheria", "الشريعة", "Cheria", 1203],
    ["tlidjene", "ثليجان", "Tlidjène", 1222, ["Telidjen"]],
  ],
  "12-el-aouinet": [
    ["boukhadra", "بوخضرة", "Boukhadra", 1218],
    ["el-aouinet", "العوينات", "El Aouinet", 1205],
  ],
  "12-el-kouif": [
    ["bekkaria", "بكارية", "Bekkaria", 1217],
    ["boulhaf-dir", "بولحاف الدير", "Boulhaf Dir", 1225, ["Boulhaf Dyr"]],
    ["el-kouif", "الكويف", "El Kouif", 1211],
  ],
  "12-el-ma-labiodh": [
    ["el-houidjbet", "الحويجبات", "El Houidjbet", 1206],
    ["el-ma-labiodh", "الماء الابيض", "El Ma Labiodh", 1220, ["El Malabiod"]],
  ],
  "12-el-ogla": [
    ["bedjene", "بجن", "Bedjene", 1226],
    ["el-mezeraa", "المزرعة", "El Mezeraa", 1227],
    ["el-ogla", "العقلة", "El Ogla", 1213],
    ["stah-guentis", "سطح قنطيس", "Stah Guentis", 1204],
  ],
  "12-morsott": [
    ["bir-dheb", "بئر الذهب", "Bir Dheb", 1214, ["Bir Dheheb"]],
    ["morsott", "مرسط", "Morsott", 1212],
  ],
  "12-ouenza": [
    ["ain-zerga", "عين الزرقاء", "Aïn Zerga", 1223],
    ["el-meridj", "المريج", "El Meridj", 1224],
    ["ouenza", "الونزة", "Ouenza", 1219],
  ],
  "12-oum-ali": [
    ["oum-ali", "أم علي", "Oum Ali", 1221],
    ["safsaf-el-ouesra", "صفصاف الوسرى", "Safsaf El Ouesra", 1207],
  ],
  "12-tebessa": [
    ["tebessa", "تبسة", "Tébessa", 1201],
  ],
  // 13
  "13-ain-tallout": [
    ["ain-nehala", "عين النحالة", "Aïn Nehala", 1325],
    ["ain-tallout", "عين تالوت", "Aïn Tallout", 1303, ["Ain Tellout"]],
  ],
  "13-bab-el-assa": [
    ["bab-el-assa", "باب العسة", "Bab El Assa", 1318],
    ["souani", "السواني", "Souani", 1308],
    ["souk-tlata", "سوق الثلاثاء", "Souk Tlata", 1333, ["Souk Tleta"]],
  ],
  "13-beni-boussaid": [
    ["beni-boussaid", "بني بوسعيد", "Beni Boussaid", 1338],
    ["sidi-medjahed", "سيدي مجاهد", "Sidi Medjahed", 1337],
  ],
  "13-beni-snous": [
    ["azails", "العزايل", "Azaïls", 1321, ["Azail"]],
    ["beni-bahdel", "بني بهدل", "Beni Bahdel", 1342],
    ["beni-snous", "بني سنوس", "Beni Snous", 1317],
  ],
  "13-bensekrane": [
    ["bensekrane", "بن سكران", "Bensekrane", 1324],
    ["sidi-abdelli", "سيدي العبدلي", "Sidi Abdelli", 1334],
  ],
  "13-chetouane": [
    ["ain-fezza", "عين فزة", "Aïn Fezza", 1312],
    ["amieur", "عمير", "Amieur", 1314],
    ["chetouane", "شتوان", "Chetouane", 1350],
  ],
  "13-fellaoucene": [
    ["ain-fetah", "عين فتاح", "Aïn Fetah", 1331],
    ["ain-kebira", "عين الكبيرة", "Aïn Kebira", 1353],
    ["fellaoucene", "فلاوسن", "Fellaoucene", 1320],
  ],
  "13-ghazaouet": [
    ["dar-yaghmouracene", "دار يغمراسن", "Dar Yaghmouracene", 1319, ["Dar Yaghmoracen"]],
    ["ghazaouet", "الغزوات", "Ghazaouet", 1307],
    ["souahlia", "السواحلية", "Souahlia", 1329],
    ["tienet", "تيانت", "Tienet", 1345, ["Tianet"]],
  ],
  "13-hennaya": [
    ["hennaya", "الحناية", "Hennaya", 1326],
    ["ouled-riyah", "أولاد رياح", "Ouled Riyah", 1346],
    ["zenata", "زناتة", "Zenata", 1316],
  ],
  "13-honaine": [
    ["beni-khellad", "بني خلاد", "Beni Khellad", 1348],
    ["honaine", "هنين", "Honaïne", 1344, ["Honnaine"]],
  ],
  "13-maghnia": [
    ["hammam-boughrara", "حمام بوغرارة", "Hammam Boughrara", 1328],
    ["maghnia", "مغنية", "Maghnia", 1327],
  ],
  "13-mansourah": [
    ["ain-ghoraba", "عين غرابة", "Aïn Ghoraba", 1349],
    ["beni-mester", "بني مستر", "Beni Mester", 1302],
    ["mansourah", "منصورة", "Mansourah", 1351],
    ["terny-beni-hdiel", "تيرني بني هديل", "Terny Beni Hdiel", 1323, ["Terny Beni Hediel"]],
  ],
  "13-marsa-ben-mhidi": [
    ["marsa-ben-mhidi", "مرسى بن مهيدي", "Marsa Ben M'Hidi", 1339],
    ["msirda-fouaga", "مسيردة الفواقة", "MSirda Fouaga", 1330],
  ],
  "13-nedroma": [
    ["djebala", "جبالة", "Djebala", 1309],
    ["nedroma", "ندرومة", "Nedroma", 1340],
  ],
  "13-ouled-mimoun": [
    ["beni-semiel", "بني صميل", "Beni Semiel", 1352, ["Beni Smiel"]],
    ["oued-lakhdar", "وادي الخضر", "Oued Lakhdar", 1311],
    ["ouled-mimoun", "أولاد ميمون", "Ouled Mimoun", 1313],
  ],
  "13-remchi": [
    ["ain-youcef", "عين يوسف", "Aïn Youcef", 1315],
    ["beni-ouarsous", "بني وارسوس", "Beni Ouarsous", 1336],
    ["el-fehoul", "الفحول", "El Fehoul", 1305],
    ["remchi", "الرمشي", "Remchi", 1304],
    ["sebaa-chioukh", "سبعة شيوخ", "Sebaa Chioukh", 1322, ["Sebbaa Chioukh"]],
  ],
  "13-sabra": [
    ["bouhlou", "بوحلو", "Bouhlou", 1347],
    ["sabra", "صبرة", "Sabra", 1306],
  ],
  "13-sebdou": [
    ["sebdou", "سبدو", "Sebdou", 1335],
  ],
  "13-tlemcen": [
    ["tlemcen", "تلمسان", "Tlemcen", 1301],
  ],
  // 14
  "14-ain-deheb": [
    ["ain-deheb", "عين الذهب", "Aïn Deheb", 1406],
    ["chehaima", "شحيمة", "Chehaima", 1436],
    ["naima", "النعيمة", "Naima", 1420],
  ],
  "14-ain-kermes": [
    ["ain-kermes", "عين كرمس", "Aïn Kermes", 1428],
    ["djebilet-rosfa", "جبيلات الرصفاء", "Djebilet Rosfa", 1419],
    ["madna", "مادنة", "Madna", 1410],
    ["medrissa", "مدريسة", "Medrissa", 1408],
    ["sidi-abderrahmane", "سيدي عبد الرحمن", "Sidi Abderrahmane", 1438],
  ],
  "14-dahmouni": [
    ["ain-bouchekif", "عين بوشقيف", "Aïn Bouchekif", 1403],
    ["dahmouni", "دحموني", "Dahmouni", 1413],
  ],
  "14-frenda": [
    ["ain-el-hadid", "عين الحديد", "Aïn El Hadid", 1418],
    ["frenda", "فرندة", "Frenda", 1427],
    ["takhemaret", "تخمرت", "Takhemaret", 1437],
  ],
  "14-mahdia": [
    ["ain-zarit", "عين دزاريت", "Aïn Zarit", 1405, ["Ain Dzarit"]],
    ["mahdia", "مهدية", "Mahdia", 1415],
    ["nadorah", "الناظورة", "Nadorah", 1431],
    ["sebaine", "السبعين", "Sebaïne", 1425],
  ],
  "14-mechraa-safa": [
    ["djillali-ben-amar", "جيلالي بن عمار", "Djillali Ben Amar", 1424],
    ["mechraa-safa", "مشرع الصفا", "Mechraa Safa", 1434],
    ["tagdemt", "تاقدمت", "Tagdemt", 1432, ["Tagdempt"]],
  ],
  "14-medroussa": [
    ["medroussa", "مدروسة", "Medroussa", 1402],
    ["mellakou", "ملاكو", "Mellakou", 1412],
    ["sidi-bakhti", "سيدي بختي", "Sidi Bakhti", 1407],
  ],
  "14-meghila": [
    ["meghila", "مغيلة", "Meghila", 1421],
    ["sebt", "السبت", "Sebt", 1411],
    ["sidi-hosni", "سيدي حسني", "Sidi Hosni", 1423],
  ],
  "14-oued-lilli": [
    ["oued-lilli", "وادي ليلي", "Oued Lilli", 1433],
    ["sidi-ali-mellal", "سيدي علي ملال", "Sidi Ali Mellal", 1404],
    ["tidda", "تيدة", "Tidda", 1442],
  ],
  "14-rahouia": [
    ["guertoufa", "قرطوفة", "Guertoufa", 1422],
    ["rahouia", "الرحوية", "Rahouia", 1414],
  ],
  "14-sougueur": [
    ["faidja", "الفايجة", "Faidja", 1441],
    ["si-abdelghani", "سي عبد الغني", "Si Abdelghani", 1417],
    ["sougueur", "السوقر", "Sougueur", 1416],
    ["tousnina", "توسنينة", "Tousnina", 1426],
  ],
  "14-tiaret": [
    ["tiaret", "تيارت", "Tiaret", 1401],
  ],
  // 15
  "15-ain-el-hammam": [
    ["abi-youcef", "أبي يوسف", "Abi Youcef", 1531],
    ["ain-el-hammam", "عين الحمام", "Aïn El Hammam", 1502],
    ["ait-yahia", "أيت يحيى", "Aït Yahia", 1527],
    ["akbil", "اقبيل", "Akbil", 1503],
  ],
  "15-azazga": [
    ["azazga", "عزازقة", "Azazga", 1518],
    ["freha", "فريحة", "Freha", 1504],
    ["ifigha", "إيفيغاء", "Ifigha", 1541],
    ["yakouren", "إعــكورن", "Yakouren", 1520, ["Yakourene"]],
    ["zekri", "زكري", "Zekri", 1523],
  ],
  "15-azeffoun": [
    ["aghribs", "أغريب", "Aghribs", 1553],
    ["ait-chafaa", "أيت شافع", "Aït Chafâa", 1513],
    ["akerrou", "أقرو", "Akerrou", 1544],
    ["azeffoun", "أزفون", "Azeffoun", 1537],
  ],
  "15-beni-douala": [
    ["ait-mahmoud", "أيت محمود", "Aït Mahmoud", 1528],
    ["beni-aissi", "بني عيسي", "Beni Aissi", 1515],
    ["beni-douala", "بني دوالة", "Beni Douala", 1532],
    ["beni-zmenzer", "بنــــي زمنزار", "Beni Zmenzer", 1516],
  ],
  "15-beni-yenni": [
    ["beni-yenni", "بني يني", "Beni Yenni", 1552],
    ["iboudraren", "إبودرارن", "Iboudraren", 1560, ["Iboudrarene"]],
    ["yatafen", "يطــافن", "Yatafen", 1545, ["Yatafene"]],
  ],
  "15-boghni": [
    ["assi-youcef", "أسي يوسف", "Assi Youcef", 1566],
    ["boghni", "بوغني", "Boghni", 1540],
    ["bounouh", "بونوح", "Bounouh", 1512],
    ["mechtras", "مشطراس", "Mechtras", 1506],
  ],
  "15-bouzeguene": [
    ["beni-ziki", "بني زيكــي", "Beni Ziki", 1546, ["Beni Zikki"]],
    ["bouzguen", "بوزقــن", "Bouzguen", 1534, ["Bouzeguene"]],
    ["idjeur", "إيجــار", "Idjeur", 1549],
    ["illoula-oumalou", "إيلولة أومـــالو", "Illoula Oumalou", 1519],
  ],
  "15-draa-ben-khedda": [
    ["draa-ben-khedda", "ذراع بن خدة", "Draâ Ben Khedda", 1547],
    ["sidi-namane", "سيدي نعمان", "Sidi Namane", 1559],
    ["tadmait", "تادمايت", "Tadmaït", 1564],
    ["tirmitine", "تيرمتين", "Tirmitine", 1543],
  ],
  "15-draa-el-mizan": [
    ["ain-zaouia", "عين الزاوية", "Aïn Zaouia", 1525],
    ["ait-yahia-moussa", "أيت يحي موسى", "Aït Yahia Moussa", 1556],
    ["draa-el-mizan", "ذراع الميزان", "Draâ El Mizan", 1510],
    ["frikat", "فريقات", "Frikat", 1514],
  ],
  "15-iferhounene": [
    ["iferhounene", "إفــرحــونان", "Iferhounène", 1517],
    ["illilten", "إيلـيــلتـن", "Illilten", 1533],
    ["imsouhel", "إمســوحال", "Imsouhel", 1563, ["Imsouhal"]],
  ],
  "15-larbaa-nath-irathen": [
    ["ait-aggouacha", "أيت عقـواشة", "Aït Aggouacha", 1535],
    ["irdjen", "إيرجـــن", "Irdjen", 1507],
    ["larbaa-nath-irathen", "الأربعــاء ناث إيراثن", "Larbaâ Nath Irathen", 1521],
  ],
  "15-maatkas": [
    ["maatkas", "معـــاتقة", "Mâatkas", 1529],
    ["souk-el-thenine", "سوق الإثنين", "Souk El Thenine", 1557, ["Souk El Tenine"]],
  ],
  "15-makouda": [
    ["boudjima", "بوجيمة", "Boudjima", 1555],
    ["makouda", "ماكودة", "Makouda", 1509],
  ],
  "15-mekla": [
    ["ait-khellili", "أيت خليلي", "Aït Khellili", 1558],
    ["mekla", "مقــلع", "Mekla", 1550],
    ["souamaa", "صوامـــع", "Souamaâ", 1505, ["Souama"]],
  ],
  "15-ouacif": [
    ["ait-boumahdi", "أيت بومهدي", "Aït Boumahdi", 1530],
    ["ait-toudert", "أيت تودرت", "Aït Toudert", 1567],
    ["ouacif", "واسيف", "Ouacif", 1548],
  ],
  "15-ouadhia": [
    ["agouni-gueghrane", "أقني قغران", "Agouni Gueghrane", 1561],
    ["ait-bouaddou", "أيت بــوادو", "Aït Bouaddou", 1565],
    ["ouadhia", "واضية", "Ouadhia", 1536, ["Ouadhias"]],
    ["tizi-ntleta", "تيزي نثلاثة", "Tizi N'Tleta", 1551],
  ],
  "15-ouaguenoun": [
    ["ait-aissa-mimoun", "أيت عيسى ميمون", "Aït Aissa Mimoun", 1539],
    ["ouaguenoun", "واقنون", "Ouaguenoun", 1524],
    ["timizart", "تيمـيزار", "Timizart", 1508],
  ],
  "15-tigzirt": [
    ["iflissen", "إفليـــسن", "Iflissen", 1554],
    ["mizrana", "ميزرانـــة", "Mizrana", 1562],
    ["tigzirt", "تيقـزيرت", "Tigzirt", 1538],
  ],
  "15-tizi-gheniff": [
    ["mkira", "مكيرة", "M'Kira", 1526],
    ["tizi-gheniff", "تيزي غنيف", "Tizi Gheniff", 1511],
  ],
  "15-tizi-ouzou": [
    ["tizi-ouzou", "تيزي وزو", "Tizi Ouzou", 1501],
  ],
  "15-tizi-rached": [
    ["ait-oumalou", "أيت أومالو", "Aït Oumalou", 1542],
    ["tizi-rached", "تيزي راشد", "Tizi Rached", 1522],
  ],
  // 16
  "16-bab-el-oued": [
    ["bab-el-oued", "باب الوادي", "Bab El-Oued", 1605],
    ["bologhine-ibnou-ziri", "بولوغين بن زيري", "Bologhine Ibnou Ziri", 1606],
    ["casbah", "القصبة", "Casbah", 1607],
    ["oued-koriche", "وادي قريش", "Oued Koriche", 1608],
    ["rais-hamidou", "الرايس حميدو", "Raïs Hamidou", 1625],
  ],
  "16-baraki": [
    ["baraki", "براقي", "Baraki", 1614],
    ["les-eucalyptus", "الكاليتوس", "Les Eucalyptus", 1633],
    ["sidi-moussa", "سيدي موسى", "Sidi Moussa", 1637],
  ],
  "16-bir-mourad-rais": [
    ["bir-mourad-rais", "بئر مراد رايس", "Bir Mourad Raïs", 1609],
    ["birkhadem", "بئر خادم", "Birkhadem", 1612],
    ["djasr-kasentina", "جسر قسنطينة", "Djasr Kasentina", 1626],
    ["hydra", "حيدرة", "Hydra", 1628],
    ["saoula", "السحاولة", "Saoula", 1645, ["Sehaoula"]],
  ],
  "16-birtouta": [
    ["birtouta", "بئر توتة", "Birtouta", 1636],
    ["ouled-chebel", "اولاد شبل", "Ouled Chebel", 1635],
    ["tessala-el-merdja", "تسالة المرجة", "Tessala El Merdja", 1634],
  ],
  "16-bouzareah": [
    ["ben-aknoun", "ابن عكنون", "Ben Aknoun", 1622],
    ["beni-messous", "بني مسوس", "Beni Messous", 1632],
    ["bouzareah", "بوزريعة", "Bouzareah", 1611],
    ["el-biar", "الابيار", "El-Biar", 1610],
  ],
  "16-cheraga": [
    ["ain-benian", "عين بنيان", "Aïn Benian", 1657],
    ["cheraga", "الشراقة", "Cheraga", 1652],
    ["dely-ibrahim", "دالي ابراهيم", "Dely Ibrahim", 1623],
    ["hammamet", "الحمامات", "Hammamet", 1624],
    ["ouled-fayet", "اولاد فايت", "Ouled Fayet", 1651],
  ],
  "16-dar-el-beida": [
    ["ain-taya", "عين طاية", "Aïn Taya", 1641],
    ["bab-ezzouar", "باب الزوار", "Bab Ezzouar", 1621],
    ["bordj-el-bahri", "برج البحري", "Bordj El Bahri", 1642],
    ["bordj-el-kiffan", "برج الكيفان", "Bordj El Kiffan", 1630],
    ["dar-el-beida", "الدار البيضاء", "Dar El Beïda", 1620],
    ["el-marsa", "المرسى", "El Marsa", 1643],
    ["mohammadia", "المحمدية", "Mohammadia", 1629],
  ],
  "16-draria": [
    ["baba-hassen", "بابا حسن", "Baba Hassen", 1647],
    ["douera", "الدويرة", "Douera", 1648, ["Douira"]],
    ["draria", "الدرارية", "Draria", 1649],
    ["el-achour", "العاشور", "El Achour", 1654],
    ["khraissia", "الخرايسية", "Khraïssia", 1656],
  ],
  "16-el-harrach": [
    ["bachdjerrah", "باش جراح", "Bachdjerrah", 1619, ["Bachedjerah"]],
    ["bourouba", "بوروبة", "Bourouba", 1616],
    ["el-harrach", "الحراش", "El Harrach", 1613],
    ["oued-smar", "وادي السمار", "Oued Smar", 1615],
  ],
  "16-hussein-dey": [
    ["el-magharia", "المغارية", "El Magharia", 1631],
    ["hussein-dey", "حسين داي", "Hussein Dey", 1617],
    ["kouba", "القبة", "Kouba", 1618],
    ["mohamed-belouzdad", "محمد بلوزداد", "Mohamed Belouzdad", 1604],
  ],
  "16-rouiba": [
    ["hraoua", "هراوة", "H'raoua", 1639, ["Herraoua"]],
    ["reghaia", "رغاية", "Reghaïa", 1640],
    ["rouiba", "الرويبة", "Rouïba", 1638],
  ],
  "16-sidi-mhamed": [
    ["alger-centre", "الجزائر الوسطى", "Alger-Centre", 1601],
    ["el-madania", "المدنية", "El Madania", 1603],
    ["el-mouradia", "المرادية", "El Mouradia", 1627],
    ["sidi-mhamed", "سيدي امحمد", "Sidi M'Hamed", 1602],
  ],
  "16-zeralda": [
    ["mahelma", "المعالمة", "Mahelma", 1646, ["Maalma"]],
    ["rahmania", "الرحمانية", "Rahmania", 1650],
    ["souidania", "سويدانية", "Souidania", 1655],
    ["staoueli", "سطاوالي", "Staoueli", 1653],
    ["zeralda", "زرالدة", "Zeralda", 1644],
  ],
  // 17
  "17-ain-el-ibel": [
    ["ain-el-ibel", "عين الإبل", "Aïn El Ibel", 1730],
    ["moudjebara", "مجبارة", "Moudjebara", 1702],
    ["tadmit", "تعظميت", "Tadmit", 1736, ["Taadmit"]],
    ["zaccar", "زكار", "Zaccar", 1710],
  ],
  "17-charef": [
    ["beni-yagoub", "بن يعقوب", "Beni Yagoub", 1727, ["Benyagoub"]],
    ["charef", "الشارف", "Charef", 1726],
    ["el-guedid", "القديد", "El Guedid", 1703],
  ],
  "17-dar-chioukh": [
    ["dar-chioukh", "دار الشيوخ", "Dar Chioukh", 1725],
    ["mliliha", "مليليحة", "M'Liliha", 1713],
    ["sidi-baizid", "سيدي بايزيد", "Sidi Baizid", 1712],
  ],
  "17-djelfa": [
    ["djelfa", "الجلفة", "Djelfa", 1701],
  ],
  "17-el-idrissia": [
    ["ain-chouhada", "عين الشهداء", "Aïn Chouhada", 1723],
    ["douis", "دويس", "Douis", 1715],
    ["el-idrissia", "الادريسية", "El Idrissia", 1714],
  ],
  "17-hassi-bahbah": [
    ["ain-maabed", "عين معبد", "Aïn Maabed", 1705],
    ["hassi-bahbah", "حاسي بحبح", "Hassi Bahbah", 1704],
    ["hassi-el-euch", "حاسي العش", "Hassi El Euch", 1716],
    ["zaafrane", "زعفران", "Zaafrane", 1728],
  ],
  // 18
  "18-chekfa": [
    ["bordj-tahar", "برج الطهر", "Bordj Tahar", 1826, ["Bordj T'har"]],
    ["chekfa", "الشقفة", "Chekfa", 1807],
    ["el-kennar-nouchfi", "القنار نشفي", "El Kennar Nouchfi", 1820],
    ["sidi-abdelaziz", "سيدي عبد العزيز", "Sidi Abdelaziz", 1813],
  ],
  "18-djimla": [
    ["boudriaa-ben-yadjis", "بودريعة بني ياجيس", "Boudriaa Ben Yadjis", 1822, ["Boudria Beniyadjis"]],
    ["djimla", "جيملة", "Djimla", 1817],
  ],
  "18-el-ancer": [
    ["bouraoui-belhadef", "بوراوي بلهادف", "Bouraoui Belhadef", 1816],
    ["djemaa-beni-habibi", "الجمعة بني حبيبي", "Djemaa Beni Habibi", 1825],
    ["el-ancer", "العنصر", "El Ancer", 1812],
    ["kheiri-oued-adjoul", "خيري واد عجول", "Kheïri Oued Adjoul", 1823, ["Khiri Oued Adjoul"]],
  ],
  "18-el-aouana": [
    ["el-aouana", "العوانة", "El Aouana", 1803],
    ["selma-benziada", "سلمى بن زيادة", "Selma Benziada", 1818],
  ],
  "18-el-milia": [
    ["el-milia", "الميلية", "El Milia", 1809],
    ["ouled-yahia-khedrouche", "أولاد يحيى خدروش", "Ouled Yahia Khedrouche", 1821, ["Ouled Yahia Khadrouch"]],
  ],
  "18-jijel": [
    ["jijel", "جيجل", "Jijel", 1801],
  ],
  "18-settara": [
    ["ghebala", "غبالة", "Ghebala", 1815],
    ["settara", "السطارة", "Settara", 1811],
  ],
  "18-sidi-maarouf": [
    ["ouled-rabah", "أولاد رابح", "Ouled Rabah", 1827],
    ["sidi-maarouf", "سيدي معروف", "Sidi Maarouf", 1810, ["Sidi Marouf"]],
  ],
  "18-taher": [
    ["boucif-ouled-askeur", "بوسيف أولاد عسكر", "Boucif Ouled Askeur", 1819, ["Boussif Ouled Askeur"]],
    ["chahna", "الشحنة", "Chahna", 1808],
    ["emir-abdelkader", "الامير عبد القادر", "Emir Abdelkader", 1806],
    ["ouadjana", "وجانة", "Ouadjana", 1828, ["Oudjana"]],
    ["taher", "الطاهير", "Taher", 1805],
  ],
  "18-texenna": [
    ["kaous", "قاوس", "Kaous", 1814],
    ["texenna", "تاكسنة", "Texenna", 1824],
  ],
  "18-ziama-mansouriah": [
    ["erraguene-souissi", "أراقن سويسي", "Erraguene Souissi", 1802],
    ["ziama-mansouriah", "زيامة منصورية", "Ziama Mansouriah", 1804],
  ],
  // 19
  "19-ain-arnat": [
    ["ain-abessa", "عين عباسة", "Aïn Abessa", 1914],
    ["ain-arnat", "عين أرنات", "Aïn Arnat", 1926],
    ["el-ouricia", "أوريسيا", "El Ouricia", 1937],
    ["mezloug", "مزلوق", "Mezloug", 1933],
  ],
  "19-ain-azel": [
    ["ain-azel", "عين أزال", "Aïn Azel", 1940],
    ["ain-lahdjar", "عين الحجر", "Aïn Lahdjar", 1918],
    ["beidha-bordj", "بيضاء برج", "Beidha Bordj", 1929],
    ["bir-haddada", "بئر حدادة", "Bir Haddada", 1934],
  ],
  "19-ain-el-kebira": [
    ["ain-el-kebira", "عين الكبيرة", "Aïn El Kebira", 1902],
    ["dehamcha", "الدهامشة", "Dehamcha", 1915],
    ["ouled-addouane", "أولاد عدوان", "Ouled Addouane", 1924],
  ],
  "19-ain-oulmene": [
    ["ain-oulmene", "عين ولمان", "Aïn Oulmene", 1928],
    ["guellal", "قلال", "Guellal", 1948],
    ["ksar-el-abtal", "قصر الابطال", "Ksar El Abtal", 1952, ["Kasr El Abtal"]],
    ["ouled-si-ahmed", "أولاد سي أحمد", "Ouled Si Ahmed", 1904],
  ],
  "19-amoucha": [
    ["amoucha", "عموشة", "Amoucha", 1927],
    ["oued-el-barad", "واد البارد", "Oued El Barad", 1957, ["Oued El Bared"]],
    ["tizi-nbechar", "تيزي نبشار", "Tizi N'Bechar", 1938],
  ],
  "19-babor": [
    ["babor", "بابور", "Babor", 1916],
    ["serdj-el-ghoul", "سرج الغول", "Serdj El Ghoul", 1935],
  ],
  "19-beni-aziz": [
    ["ain-sebt", "عين السبت", "Aïn Sebt", 1949],
    ["beni-aziz", "بني عزيز", "Beni Aziz", 1903],
    ["maaouia", "معاوية", "Maaouia", 1912],
  ],
  "19-beni-ourtilane": [
    ["ain-legraj", "عين لقراج", "Aïn Legraj", 1913, ["Ain Legradj"]],
    ["beni-chebana", "بني شبانة", "Beni Chebana", 1909],
    ["beni-mouhli", "بني موحلي", "Beni Mouhli", 1946],
    ["beni-ourtilane", "بني ورتيلان", "Beni Ourtilane", 1922],
  ],
  "19-bir-el-arch": [
    ["belaa", "بلاعة", "Belaa", 1925, ["Bellaa"]],
    ["bir-el-arch", "بئر العرش", "Bir El Arch", 1908],
    ["el-ouldja", "الولجة", "El Ouldja", 1959],
    ["tachouda", "تاشودة", "Tachouda", 1945],
  ],
  "19-bouandas": [
    ["ait-naoual-mezada", "أيت نوال مزادة", "Aït Naoual Mezada", 1951],
    ["ait-tizi", "ايت تيزي", "Aït Tizi", 1954],
    ["bouandas", "بوعنداس", "Bouandas", 1930],
    ["bousselam", "بوسلام", "Bousselam", 1919],
  ],
  "19-bougaa": [
    ["ain-roua", "عين الروى", "Aïn Roua", 1906],
    ["beni-oussine", "بني وسين", "Beni Oussine", 1953],
    ["bougaa", "بوقاعة", "Bougaa", 1943],
  ],
  "19-djemila": [
    ["beni-fouda", "بني فودة", "Beni Fouda", 1944],
    ["djemila", "جميلة", "Djemila", 1921],
  ],
  "19-el-eulma": [
    ["bazer-sakhra", "بازر سكرة", "Bazer Sakhra", 1931, ["Bazer Sakra"]],
    ["el-eulma", "العلمة", "El Eulma", 1920],
    ["guelta-zerka", "قلتة زرقاء", "Guelta Zerka", 1956],
  ],
  "19-guenzet": [
    ["guenzet", "قنزات", "Guenzet", 1941],
    ["harbil", "حربيل", "Harbil", 1936],
  ],
  "19-guidjel": [
    ["guidjel", "قجال", "Guidjel", 1917],
    ["ouled-sabor", "أولاد صابر", "Ouled Sabor", 1947],
  ],
  "19-hammam-guergour": [
    ["draa-kebila", "ذراع قبيلة", "Draa Kebila", 1907],
    ["hammam-guergour", "حمام قرقور", "Hammam Guergour", 1950],
  ],
  "19-hammam-soukhna": [
    ["hammam-soukhna", "حمام السخنة", "Hammam Soukhna", 1932, ["Hamam Soukhna"]],
    ["taya", "الطاية", "Taya", 1958],
    ["tella", "التلة", "Tella", 1960],
  ],
  "19-maoklane": [
    ["maoklane", "ماوكلان", "Maoklane", 1955, ["Maouaklane"]],
    ["talaifacene", "تالة إيفاسن", "Talaifacene", 1942],
  ],
  "19-salah-bey": [
    ["boutaleb", "بوطالب", "Boutaleb", 1905],
    ["hamma", "الحامة", "Hamma", 1911],
    ["ouled-tebben", "أولاد تبان", "Ouled Tebben", 1910],
    ["rasfa", "الرصفة", "Rasfa", 1923, ["Rosfa"]],
    ["salah-bey", "صالح باي", "Salah Bey", 1939],
  ],
  "19-setif": [
    ["setif", "سطيف", "Sétif", 1901],
  ],
  // 20
  "20-ain-el-hadjar": [
    ["ain-el-hadjar", "عين الحجر", "Aïn El Hadjar", 2003],
    ["moulay-larbi", "مولاي العربي", "Moulay Larbi", 2005],
    ["sidi-ahmed", "سيدي احمد", "Sidi Ahmed", 2012],
  ],
  "20-el-hassasna": [
    ["ain-sekhouna", "عين السخونة", "Aïn Sekhouna", 2013],
    ["el-hassasna", "الحساسنة", "El Hassasna", 2010],
    ["maamora", "المعمورة", "Maamora", 2011],
  ],
  "20-ouled-brahim": [
    ["ain-soltane", "عين السلطان", "Aïn Soltane", 2016],
    ["ouled-brahim", "أولاد إبراهيم", "Ouled Brahim", 2014],
    ["tircine", "تيرسين", "Tircine", 2015],
  ],
  "20-saida": [
    ["saida", "سعيدة", "Saïda", 2001],
  ],
  "20-sidi-boubekeur": [
    ["hounet", "هونت", "Hounet", 2007],
    ["ouled-khaled", "أولاد خالد", "Ouled Khaled", 2004],
    ["sidi-amar", "سيدي عمر", "Sidi Amar", 2008],
    ["sidi-boubekeur", "سيدي بوبكر", "Sidi Boubekeur", 2009],
  ],
  "20-youb": [
    ["doui-thabet", "دوي ثابت", "Doui Thabet", 2002],
    ["youb", "يوب", "Youb", 2006],
  ],
  // 21
  "21-ain-kechra": [
    ["ain-kechra", "عين قشرة", "Aïn Kechra", 2127],
    ["ouldja-boulballout", "الولجة بولبلوط", "Ouldja Boulballout", 2135, ["Ouldja Boulbalout"]],
  ],
  "21-azzaba": [
    ["ain-charchar", "عين شرشار", "Aïn Charchar", 2106],
    ["azzaba", "عزابة", "Azzaba", 2104],
    ["djendel-saadi-mohamed", "جندل سعدي محمد", "Djendel Saadi Mohamed", 2105],
    ["el-ghedir", "الغدير", "El Ghedir", 2133],
    ["es-sebt", "السبت", "Es Sebt", 2109],
  ],
  "21-ben-azzouz": [
    ["bekkouche-lakhdar", "بكوش لخضر", "Bekkouche Lakhdar", 2107],
    ["ben-azzouz", "بن عزوز", "Ben Azzouz", 2108],
    ["el-marsa", "المرسى", "El Marsa", 2138],
  ],
  "21-collo": [
    ["beni-zid", "بني زيد", "Beni Zid", 2111],
    ["cheraia", "الشرايع", "Cheraia", 2131],
    ["collo", "القل", "Collo", 2110],
  ],
  "21-el-hadaiek": [
    ["ain-zouit", "عين زويت", "Aïn Zouit", 2102],
    ["bouchtata", "بوشطاطة", "Bouchtata", 2134, ["Bouchetata"]],
    ["el-hadaiek", "الحدائق", "El Hadaiek", 2103],
  ],
  "21-el-harrouch": [
    ["el-harrouch", "الحروش", "El Harrouch", 2116, ["El Arrouch"]],
    ["emdjez-edchich", "مجاز الدشيش", "Emdjez Edchich", 2120, ["Emjez Edchich"]],
    ["ouled-hbaba", "أولاد حبابة", "Ouled Hbaba", 2118, ["Ouled Habbaba"]],
    ["salah-bouchaour", "صالح بو الشعور", "Salah Bouchaour", 2125],
    ["zerdaza", "زردازة", "Zerdaza", 2117, ["Zerdezas"]],
  ],
  "21-ouled-attia": [
    ["khenag-maoune", "خناق مايو", "Khenag Maoune", 2136],
    ["oued-zehour", "وادي الزهور", "Oued Zehour", 2114, ["Oued Zhour"]],
    ["ouled-attia", "أولاد عطية", "Ouled Attia", 2113],
  ],
  "21-oum-toub": [
    ["oum-toub", "أم الطوب", "Oum Toub", 2128],
  ],
  "21-ramdane-djamel": [
    ["beni-bechir", "بني بشير", "Beni Bechir", 2124],
    ["ramdane-djamel", "رمضان جمال", "Ramdane Djamel", 2123],
  ],
  "21-sidi-mezghiche": [
    ["ain-bouziane", "عين بوزيان", "Aïn Bouziane", 2122],
    ["beni-oulbane", "بني ولبان", "Beni Oulbane", 2121],
    ["sidi-mezghiche", "سيدي مزغيش", "Sidi Mezghiche", 2119],
  ],
  "21-skikda": [
    ["filfila", "فلفلة", "Filfila", 2130],
    ["hamadi-krouma", "حمادي كرومة", "Hamadi Krouma", 2137, ["Hammadi Krouma"]],
    ["skikda", "سكيكدة", "Skikda", 2101],
  ],
  "21-tamalous": [
    ["bin-el-ouiden", "بين الويدان", "Bin El Ouiden", 2129],
    ["kerkera", "الكركرة", "Kerkera", 2112, ["Kerkara"]],
    ["tamalous", "تمالوس", "Tamalous", 2126],
  ],
  "21-zitouna": [
    ["kanoua", "قنواع", "Kanoua", 2132],
    ["zitouna", "الزيتونة", "Zitouna", 2115],
  ],
  // 22
  "22-ain-el-berd": [
    ["ain-el-berd", "عين البرد", "Aïn el Berd", 2228],
    ["makedra", "مكدرة", "Makedra", 2216],
    ["sidi-brahim", "سيدي ابراهيم", "Sidi Brahim", 2203],
    ["sidi-hamadouche", "سيدي حمادوش", "Sidi Hamadouche", 2241],
  ],
  "22-ben-badis": [
    ["badredine-el-mokrani", "بضرابين المقراني", "Badredine El Mokrani", 2209, ["Bedrabine El Mokrani"]],
    ["chettouane-belaila", "شيطوان البلايلة", "Chettouane Belaila", 2247, ["Chetouane Belaila"]],
    ["hassi-zahana", "حاسي زهانة", "Hassi Zahana", 2220],
    ["ibn-badis", "بن باديس", "Ibn Badis", 2245, ["Ben Badis"]],
  ],
  "22-marhoum": [
    ["bir-el-hammam", "بئر الحمام", "Bir El Hammam", 2248],
    ["marhoum", "مرحوم", "Marhoum", 2210],
    ["sidi-chaib", "سيدي شعيب", "Sidi Chaib", 2235],
  ],
  "22-merine": [
    ["merine", "مرين", "Merine", 2222],
    ["oued-taourira", "وادي تاوريرة", "Oued Taourira", 2231],
    ["tafissour", "تفسور", "Tafissour", 2211, ["Tefessour"]],
    ["taoudmout", "تاودموت", "Taoudmout", 2249],
  ],
  "22-mostefa-ben-brahim": [
    ["belarbi", "بلعربي", "Belarbi", 2242],
    ["mostefa-ben-brahim", "مصطفى بن ابراهيم", "Mostefa Ben Brahim", 2204],
    ["tilmouni", "تلموني", "Tilmouni", 2213],
    ["zerouala", "زروالة", "Zerouala", 2233],
  ],
  "22-moulay-slissen": [
    ["ain-tindamine", "عين تندمين", "Aïn Tindamine", 2224],
    ["el-hacaiba", "الحصيبة", "El Haçaiba", 2219],
    ["moulay-slissen", "مولاي سليسن", "Moulay Slissen", 2218],
  ],
  "22-ras-el-ma": [
    ["oued-sebaa", "وادي السبع", "Oued Sebaa", 2237],
    ["ras-el-ma", "راس الماء", "Ras El Ma", 2223],
    ["redjem-demouche", "رجم دموش", "Redjem Demouche", 2250],
  ],
  "22-sfisef": [
    ["ain-adden", "عين أدن", "Aïn Adden", 2230],
    ["boudjebha-el-bordj", "بوجبهة البرج", "Boudjebha El Bordj", 2238, ["Boudjebaa El Bordj"]],
    ["mcid", "مسيد", "M'Cid", 2226],
    ["sfisef", "سفيزف", "Sfisef", 2229],
  ],
  "22-sidi-ali-benyoub": [
    ["boukhanafis", "بوخنفيس", "Boukhanafis", 2207, ["Boukhanefis"]],
    ["sidi-ali-benyoub", "سيدي علي بن يوب", "Sidi Ali Benyoub", 2246],
    ["tabia", "طابية", "Tabia", 2221],
  ],
  "22-sidi-ali-boussidi": [
    ["ain-kada", "عين قادة", "Aïn Kada", 2225],
    ["lamtar", "لمطار", "Lamtar", 2234],
    ["sidi-ali-boussidi", "سيدي علي بوسيدي", "Sidi Ali Boussidi", 2208],
    ["sidi-daho-des-zairs", "سيدي دحو الزاير", "Sidi Daho des Zairs", 2236, ["Sidi Dahou Zairs"]],
  ],
  "22-sidi-bel-abbes": [
    ["sidi-bel-abbes", "سيدي بلعباس", "Sidi Bel Abbès", 2201],
  ],
  "22-sidi-lahcene": [
    ["amarnas", "العمارنة", "Amarnas", 2212],
    ["sidi-khaled", "سيدي خالد", "Sidi Khaled", 2227],
    ["sidi-lahcene", "سيدي لحسن", "Sidi Lahcene", 2214],
    ["sidi-yacoub", "سيدي يعقوب", "Sidi Yacoub", 2240],
  ],
  "22-telagh": [
    ["dhaya", "الضاية", "Dhaya", 2232],
    ["mezaourou", "مزاورو", "Mezaourou", 2206],
    ["teghalimet", "تغاليمت", "Teghalimet", 2244],
    ["telagh", "تلاغ", "Telagh", 2205],
  ],
  "22-tenira": [
    ["benachiba-chelia", "بن عشيبة شلية", "Benachiba Chelia", 2251],
    ["hassi-dahou", "حاسي دحو", "Hassi Dahou", 2252],
    ["oued-sefioun", "وادي سفيون", "Oued Sefioun", 2243],
    ["tenira", "تنيرة", "Tenira", 2217],
  ],
  "22-tessala": [
    ["ain-thrid", "عين الثريد", "Aïn Thrid", 2215],
    ["sehala-thaoura", "السهالة الثورة", "Sehala Thaoura", 2239],
    ["tessala", "تسالة", "Tessala", 2202],
  ],
  // 23
  "23-ain-berda": [
    ["ain-berda", "عين الباردة", "Aïn Berda", 2309, ["Ain El Berda"]],
    ["cheurfa", "الشرفة", "Cheurfa", 2307],
    ["el-eulma", "العلمة", "El Eulma", 2304],
  ],
  "23-annaba": [
    ["annaba", "عنابة", "Annaba", 2301],
    ["seraidi", "سرايدي", "Seraïdi", 2308],
  ],
  "23-berrahal": [
    ["berrahal", "برحال", "Berrahal", 2302],
    ["oued-el-aneb", "واد العنب", "Oued El Aneb", 2306],
    ["treat", "التريعات", "Treat", 2312],
  ],
  "23-chetaibi": [
    ["chetaibi", "شطايبي", "Chetaïbi", 2310],
  ],
  "23-el-bouni": [
    ["el-bouni", "البوني", "El Bouni", 2305],
  ],
  "23-el-hadjar": [
    ["el-hadjar", "الحجار", "El Hadjar", 2303],
    ["sidi-amar", "سيدي عمار", "Sidi Amar", 2311],
  ],
  // 24
  "24-ain-hessainia": [
    ["houari-boumedienne", "هواري بومدين", "Houari Boumedienne", 2427],
    ["medjez-amar", "مجاز عمار", "Medjez Amar", 2424],
    ["ras-el-agba", "رأس العقبة", "Ras El Agba", 2408],
    ["sellaoua-announa", "سلاوة عنونة", "Sellaoua Announa", 2429],
  ],
  "24-ain-makhlouf": [
    ["ain-larbi", "عين العربي", "Aïn Larbi", 2423],
    ["ain-makhlouf", "عين مخلوف", "Aïn Makhlouf", 2413],
    ["tamlouka", "تاملوكة", "Tamlouka", 2405],
  ],
  "24-bouchegouf": [
    ["ain-ben-beida", "عين بن بيضاء", "Aïn Ben Beida", 2414],
    ["bouchegouf", "بوشقوف", "Bouchegouf", 2425],
    ["medjez-sfa", "مجاز الصفاء", "Medjez Sfa", 2430],
    ["oued-ferragha", "وادي فراغة", "Oued Ferragha", 2406],
  ],
  "24-guelaat-bou-sbaa": [
    ["belkheir", "بلخير", "Belkheir", 2410],
    ["beni-mezline", "بني مزلين", "Beni Mezline", 2416],
    ["boumahra-ahmed", "بومهرة أحمد", "Boumahra Ahmed", 2431],
    ["djeballah-khemissi", "جبالة الخميسي", "Djeballah Khemissi", 2434],
    ["guelaat-bou-sbaa", "قلعة بوصبع", "Guelaat Bou Sbaa", 2418],
    ["nechmaya", "نشماية", "Nechmaya", 2402],
  ],
  "24-guelma": [
    ["bendjarah", "بن جراح", "Bendjarah", 2411],
    ["guelma", "قالمة", "Guelma", 2401],
  ],
  "24-hammam-debagh": [
    ["bou-hamdane", "بوحمدان", "Bou Hamdane", 2412],
    ["hammam-debagh", "حمام دباغ", "Hammam Debagh", 2419],
    ["roknia", "الركنية", "Roknia", 2428],
  ],
  "24-hammam-nbails": [
    ["dahouara", "الدهوارة", "Dahouara", 2409],
    ["hammam-nbail", "حمام النبايل", "Hammam N'bail", 2422],
    ["oued-cheham", "وادي الشحم", "Oued Cheham", 2433],
  ],
  "24-heliopolis": [
    ["bouati-mahmoud", "بوعاتي محمود", "Bouati Mahmoud", 2403],
    ["el-fedjoudj", "الفجوج", "El Fedjoudj", 2420],
    ["heliopolis", "هيليوبوليس", "Heliopolis", 2426],
  ],
  "24-khezarra": [
    ["ain-sandel", "عين صندل", "Aïn Sandel", 2407],
    ["bou-hachana", "بوحشانة", "Bou Hachana", 2417],
    ["khezaras", "لخزارة", "Khezaras", 2415],
  ],
  "24-oued-zenati": [
    ["ain-regada", "عين رقادة", "Aïn Regada", 2432],
    ["bordj-sabath", "برج صباط", "Bordj Sabath", 2421],
    ["oued-zenati", "وادي الزناتي", "Oued Zenati", 2404],
  ],
  // 25
  "25-ain-abid": [
    ["ain-abid", "عين عبيد", "Aïn Abid", 2507],
    ["ibn-badis", "أبن باديس الهرية", "Ibn Badis", 2503, ["Ben Badis"]],
  ],
  "25-ain-smara": [
    ["ain-smara", "عين السمارة", "Aïn Smara", 2510],
  ],
  "25-constantine": [
    ["constantine", "قسنطينة", "Constantine", 2501],
  ],
  "25-el-khroub": [
    ["el-khroub", "الخروب", "El Khroub", 2506],
    ["ouled-rahmoune", "أولاد رحمون", "Ouled Rahmoune", 2509, ["Ouled Rahmoun"]],
  ],
  "25-hamma-bouziane": [
    ["didouche-mourad", "ديدوش مراد", "Didouche Mourad", 2505],
    ["hamma-bouziane", "حامة بوزيان", "Hamma Bouziane", 2502],
  ],
  "25-ibn-ziad": [
    ["ibn-ziad", "ابن زياد", "Ibn Ziad", 2512],
    ["messaoud-boudjriou", "بوجريو مسعود", "Messaoud Boudjriou", 2511, ["Messaoud Boudjeriou"]],
  ],
  "25-zighoud-youcef": [
    ["beni-hamiden", "بني حميدان", "Beni Hamiden", 2508, ["Beni Hamidane"]],
    ["zighoud-youcef", "زيغود يوسف", "Zighoud Youcef", 2504],
  ],
  // 26
  "26-beni-slimane": [
    ["beni-slimane", "بني سليمان", "Beni Slimane", 2646],
    ["bouskene", "بوسكن", "Bouskene", 2619],
    ["sidi-rabie", "سيدي الربيع", "Sidi Rabie", 2655],
  ],
  "26-berrouaghia": [
    ["berrouaghia", "البرواقية", "Berrouaghia", 2647],
    ["ouled-deide", "أولاد دايد", "Ouled Deide", 2606, ["Ouled Deid"]],
    ["rebaia", "الربعية", "Rebaia", 2620],
  ],
  "26-el-azizia": [
    ["el-azizia", "العزيزية", "El Azizia", 2636],
    ["meghraoua", "مغراوة", "Meghraoua", 2639, ["Maghraoua"]],
    ["mihoub", "ميهوب", "Mihoub", 2650],
  ],
  "26-el-guelb-el-kebir": [
    ["bir-ben-laabed", "بئر بن عابد", "Bir Ben Laabed", 2656],
    ["el-guelb-el-kebir", "القلب الكبير", "El Guelb El Kebir", 2609],
    ["sedraia", "سدراية", "Sedraia", 2661, ["Sedraya"]],
  ],
  "26-el-omaria": [
    ["baata", "بعطة", "Baata", 2624],
    ["el-omaria", "العمارية", "El Omaria", 2607],
    ["ouled-brahim", "أولاد إبراهيم", "Ouled Brahim", 2612],
  ],
  "26-medea": [
    ["draa-essamar", "ذراع السمار", "Draa Essamar", 2654, ["Draa Esmar"]],
    ["medea", "المدية", "Médéa", 2601],
    ["tamesguida", "تمسقيدة", "Tamesguida", 2615],
  ],
  "26-ouamri": [
    ["hannacha", "حناشة", "Hannacha", 2660],
    ["ouamri", "عوامري", "Ouamri", 2643],
    ["oued-harbil", "وادي حربيل", "Oued Harbil", 2629],
  ],
  "26-ouzera": [
    ["benchicao", "بن شكاو", "Benchicao", 2630],
    ["el-hamdania", "الحمدانية", "El Hamdania", 2616],
    ["ouzera", "وزرة", "Ouzera", 2602],
    ["tizi-mahdi", "تيزي مهدي", "Tizi Mahdi", 2613],
  ],
  "26-seghouane": [
    ["medjebar", "مجبر", "Medjebar", 2662],
    ["seghouane", "سغوان", "Seghouane", 2648],
    ["tlatet-eddouar", "ثلاث دوائر", "Tlatet Eddouar", 2645, ["Tletat Ed Douair"]],
    ["zoubiria", "الزبيرية", "Zoubiria", 2634],
  ],
  "26-si-mahdjoub": [
    ["bouaichoune", "بوعيشون", "Bouaichoune", 2659],
    ["ouled-bouachra", "أولاد بوعشرة", "Ouled Bouachra", 2627],
    ["si-mahdjoub", "سي المحجوب", "Si Mahdjoub", 2644],
  ],
  "26-sidi-naamane": [
    ["bouchrahil", "بوشراحيل", "Bouchrahil", 2621],
    ["khams-djouamaa", "خمس جوامع", "Khams Djouamaa", 2663],
    ["sidi-naamane", "سيدي نعمان", "Sidi Naamane", 2626],
  ],
  "26-souagui": [
    ["djouab", "جواب", "Djouab", 2637],
    ["sidi-zahar", "سيدي زهار", "Sidi Zahar", 2628],
    ["sidi-ziane", "سيدي زيان", "Sidi Ziane", 2614],
    ["souagui", "السواقي", "Souagui", 2633],
  ],
  "26-tablat": [
    ["aissaouia", "العيساوية", "Aissaouia", 2605],
    ["el-haoudane", "الحوضان", "El Haoudane", 2653],
    ["mezerana", "مزغنة", "Mezerana", 2611],
    ["tablat", "تابلاط", "Tablat", 2652],
  ],
  // 27
  "27-achaacha": [
    ["achaacha", "عشعاشة", "Achaacha", 2717],
    ["khadra", "خضرة", "Khadra", 2718],
    ["nekmaria", "نكمارية", "Nekmaria", 2715],
    ["ouled-boughalem", "أولاد بوغالم", "Ouled Boughalem", 2725],
  ],
  "27-ain-nouissy": [
    ["ain-nouissy", "عين نويسي", "Aïn Nouïssy", 2705],
    ["el-hassiane", "الحسيان", "El Hassiane", 2732, ["Hassiane"]],
    ["fornaka", "فرناقة", "Fornaka", 2703],
  ],
  "27-ain-tedles": [
    ["ain-tedles", "عين تادلس", "Aïn Tedles", 2707],
    ["oued-el-kheir", "وادي الخير", "Oued El Kheir", 2709],
    ["sidi-belattar", "سيدي بلعطار", "Sidi Belattar", 2710, ["Sidi Belaattar"]],
    ["sour", "سور", "Sour", 2708],
  ],
  "27-bouguirat": [
    ["bouguirat", "بوقيراط", "Bouguirat", 2719],
    ["safsaf", "صفصاف", "Safsaf", 2730],
    ["sirat", "سيرات", "Sirat", 2720],
    ["souaflia", "السوافلية", "Souaflia", 2724],
  ],
  "27-hassi-maameche": [
    ["hassi-mameche", "حاسي ماماش", "Hassi Mameche", 2706],
    ["mazagran", "مزغران", "Mazagran", 2727],
    ["stidia", "ستيدية", "Stidia", 2704],
  ],
  "27-kheireddine": [
    ["ain-boudinar", "عين بودينار", "Aïn Boudinar", 2728],
    ["kheireddine", "خير الدين", "Kheireddine", 2711],
    ["sayada", "صيادة", "Sayada", 2702],
  ],
  "27-mesra": [
    ["ain-sidi-cherif", "عين سيدي الشريف", "Aïn Sidi Cherif", 2721],
    ["mansourah", "منصورة", "Mansourah", 2723],
    ["mesra", "ماسرة", "Mesra", 2722],
    ["touahria", "الطواهرية", "Touahria", 2731],
  ],
  "27-mostaganem": [
    ["mostaganem", "مستغانم", "Mostaganem", 2701],
  ],
  "27-sidi-ali": [
    ["ouled-maallah", "أولاد مع الله", "Ouled Maallah", 2726, ["Ouled Maalah"]],
    ["sidi-ali", "سيدي علي", "Sidi Ali", 2712],
    ["tazgait", "تزقايت", "Tazgait", 2729],
  ],
  "27-sidi-lakhdar": [
    ["benabdelmalek-ramdane", "بن عبد المالك رمضان", "Benabdelmalek Ramdane", 2713],
    ["hadjadj", "حجاج", "Hadjadj", 2714],
    ["sidi-lakhdar", "سيدي لخضر", "Sidi Lakhdar", 2716],
  ],
  // 28
  "28-ain-el-hadjel": [
    ["ain-el-hadjel", "عين الحجل", "Aïn El Hadjel", 2817],
    ["sidi-hadjeres", "سيدي هجرس", "Sidi Hadjeres", 2818],
  ],
  "28-chellal": [
    ["chellal", "شلال", "Chellal", 2809],
    ["khettouti-sed-el-djir", "خطوطي سد الجير", "Khettouti Sed El Djir", 2832, ["Khettouti Sed El Jir"]],
    ["maarif", "معاريف", "Maarif", 2829],
    ["ouled-madhi", "أولاد ماضي", "Ouled Madhi", 2810],
  ],
  "28-hammam-dalaa": [
    ["hammam-dalaa", "حمام الضلعة", "Hammam Dalaa", 2803],
    ["ouanougha", "ونوغة", "Ouanougha", 2819],
    ["ouled-mansour", "أولاد منصور", "Ouled Mansour", 2828],
    ["tarmount", "تارمونت", "Tarmount", 2805],
  ],
  "28-magra": [
    ["ain-el-khadra", "عين الخضراء", "Aïn El Khadra", 2813, ["Ain Khadra"]],
    ["belaiba", "بلعايبة", "Belaiba", 2815],
    ["berhoum", "برهوم", "Berhoum", 2812],
    ["dehahna", "دهاهنة", "Dehahna", 2830],
    ["magra", "مقرة", "Magra", 2811],
  ],
  "28-msila": [
    ["msila", "المسيلة", "M'Sila", 2801],
  ],
  "28-ouled-derradj": [
    ["mtarfa", "المطارفة", "M'Tarfa", 2806],
    ["maadid", "المعاضيد", "Maadid", 2802],
    ["ouled-addi-guebala", "أولاد عدي لقبالة", "Ouled Addi Guebala", 2814],
    ["ouled-derradj", "أولاد دراج", "Ouled Derradj", 2804],
    ["souamaa", "السوامع", "Souamaa", 2840],
  ],
  "28-sidi-aissa": [
    ["beni-ilmane", "بني يلمان", "Beni Ilmane", 2845],
    ["bouti-sayah", "بوطي السايح", "Bouti Sayah", 2831, ["Bouti Sayeh"]],
    ["sidi-aissa", "سيدي عيسى", "Sidi Aissa", 2816],
  ],
  // 29
  "29-ain-fares": [
    ["ain-fares", "عين فارس", "Aïn Fares", 2924],
    ["mamounia", "المأمونية", "Mamounia", 2939, ["El Mamounia"]],
  ],
  "29-ain-fekan": [
    ["ain-fekan", "عين فكان", "Aïn Fekan", 2918],
    ["ain-fras", "عين أفرص", "Aïn Fras", 2925, ["Ain Frass"]],
  ],
  "29-aouf": [
    ["aouf", "عوف", "Aouf", 2923],
    ["beniane", "بنيان", "Beniane", 2919, ["Benian"]],
    ["gharrous", "غروس", "Gharrous", 2941],
  ],
  "29-bou-hanifia": [
    ["bou-hanifia", "بوحنيفية", "Bou Hanifia", 2902],
    ["el-guettana", "القطنة", "El Guettana", 2938, ["El Gueitena"]],
    ["hacine", "حسين", "Hacine", 2904],
  ],
  "29-el-bordj": [
    ["el-bordj", "البرج", "El Bordj", 2917],
    ["el-menaouer", "المنور", "El Menaouer", 2921],
    ["khalouia", "خلوية", "Khalouia", 2920],
  ],
  "29-ghriss": [
    ["ghriss", "غريس", "Ghriss", 2912],
    ["makhda", "ماقضة", "Makhda", 2915],
    ["maoussa", "ماوسة", "Maoussa", 2905],
    ["matemore", "المطمور", "Matemore", 2914],
    ["sidi-boussaid", "سيدي بوسعيد", "Sidi Boussaid", 2916],
  ],
  "29-hachem": [
    ["el-hachem", "الحشم", "El Hachem", 2907],
    ["nesmoth", "نسمط", "Nesmoth", 2945, ["Nesmot"]],
    ["zelamta", "زلامطة", "Zelamta", 2909],
  ],
  "29-mascara": [
    ["mascara", "معسكر", "Mascara", 2901],
  ],
  "29-mohammadia": [
    ["el-ghomri", "الغمري", "El Ghomri", 2934],
    ["ferraguig", "فراقيق", "Ferraguig", 2933],
    ["mocta-douz", "مقطع الدوز", "Mocta Douz", 2936],
    ["mohammadia", "المحمدية", "Mohammadia", 2931],
    ["sedjerara", "سجرارة", "Sedjerara", 2935],
    ["sidi-abdelmoumen", "سيدي عبد المومن", "Sidi Abdelmoumen", 2932, ["Sidi Abdelmoumene"]],
  ],
  "29-oggaz": [
    ["alaimia", "العلايمية", "Alaïmia", 2928],
    ["oggaz", "عقاز", "Oggaz", 2927],
    ["ras-el-ain-amirouche", "رأس عين عميروش", "Ras El Aïn Amirouche", 2944],
  ],
  "29-oued-el-abtal": [
    ["ain-ferah", "عين فراح", "Aïn Ferah", 2911],
    ["oued-el-abtal", "وادي الأبطال", "Oued El Abtal", 2910],
    ["sidi-abdeldjebar", "سيدي عبد الجبار", "Sidi Abdeldjebar", 2946],
  ],
  "29-oued-taria": [
    ["guerdjoum", "قرجوم", "Guerdjoum", 2942],
    ["oued-taria", "وادي التاغية", "Oued Taria", 2922],
  ],
  "29-sig": [
    ["bou-henni", "بوهني", "Bou Henni", 2937],
    ["chorfa", "الشرفاء", "Chorfa", 2943],
    ["sig", "سيق", "Sig", 2926],
  ],
  "29-tighennif": [
    ["sehailia", "السهايلية", "Sehailia", 2947],
    ["sidi-kada", "سيدي قادة", "Sidi Kada", 2908],
    ["tighennif", "تيغنيف", "Tighennif", 2906],
  ],
  "29-tizi": [
    ["el-keurt", "القرط", "El Keurt", 2940],
    ["froha", "فروحة", "Froha", 2913],
    ["tizi", "تيزي", "Tizi", 2903],
  ],
  "29-zahana": [
    ["el-gaada", "القعدة", "El Gaada", 2929],
    ["zahana", "زهانة", "Zahana", 2930],
  ],
  // 30
  "30-el-borma": [
    ["el-borma", "البرمة", "El Borma", 3021],
  ],
  "30-hassi-messaoud": [
    ["hassi-messaoud", "حاسي مسعود", "Hassi Messaoud", 3004],
  ],
  "30-ngoussa": [
    ["ngoussa", "انقوسة", "N'Goussa", 3003],
  ],
  "30-ouargla": [
    ["ouargla", "ورقلة", "Ouargla", 3001],
    ["rouissat", "الرويسات", "Rouissat", 3005],
  ],
  "30-sidi-khouiled": [
    ["ain-beida", "عين البيضاء", "Aïn Beida", 3002],
    ["hassi-ben-abdellah", "حاسي بن عبد الله", "Hassi Ben Abdellah", 3012],
    ["sidi-khouiled", "سيدي خويلد", "Sidi Khouiled", 3011],
  ],
  // 31
  "31-ain-el-turk": [
    ["ain-el-turk", "عين الترك", "Aïn El Turk", 3109, ["Ain Turk"]],
    ["bousfer", "بوسفر", "Bousfer", 3116],
    ["el-ancor", "العنصر", "El Ançor", 3110],
    ["mers-el-kebir", "المرسى الكبير", "Mers El Kébir", 3115],
  ],
  "31-arzew": [
    ["arzew", "أرزيو", "Arzew", 3106],
    ["sidi-benyebka", "سيدي بن يبقى", "Sidi Benyebka", 3122],
  ],
  "31-bethioua": [
    ["ain-el-bia", "عين البية", "Aïn El Bia", 3126, ["Ain Biya"]],
    ["bethioua", "بطيوة", "Bethioua", 3107],
    ["marsat-el-hadjadj", "مرسى الحجاج", "Marsat El Hadjadj", 3108],
  ],
  "31-bir-el-djir": [
    ["bir-el-djir", "بئر الجير", "Bir El Djir", 3103],
    ["hassi-ben-okba", "حاسي بن عقبة", "Hassi Ben Okba", 3119],
    ["hassi-bounif", "حاسي بونيف", "Hassi Bounif", 3104],
  ],
  "31-boutlelis": [
    ["ain-el-kerma", "عين الكرمة", "Aïn El Kerma", 3125, ["Ain Kerma"]],
    ["boutlelis", "بوتليليس", "Boutlélis", 3124],
    ["misserghin", "مسرغين", "Misserghin", 3123, ["Messerghin"]],
  ],
  "31-es-senia": [
    ["el-kerma", "الكرمة", "El Kerma", 3117],
    ["es-senia", "السانية", "Es Senia", 3105],
    ["sidi-chami", "سيدي الشحمي", "Sidi Chami", 3113],
  ],
  "31-gdyel": [
    ["ben-freha", "بن فريحة", "Ben Freha", 3120],
    ["gdyel", "قديل", "Gdyel", 3102],
    ["hassi-mefsoukh", "حاسي مفسوخ", "Hassi Mefsoukh", 3121],
  ],
  "31-oran": [
    ["oran", "وهران", "Oran", 3101],
  ],
  "31-oued-tlelat": [
    ["boufatis", "بوفاتيس", "Boufatis", 3114],
    ["el-braya", "البراية", "El Braya", 3118],
    ["oued-tlelat", "وادي تليلات", "Oued Tlelat", 3111],
    ["tafraoui", "طفراوي", "Tafraoui", 3112],
  ],
  // 32
  "32-boualem": [
    ["boualem", "بوعلام", "Boualem", 3206],
    ["sidi-ameur", "سيدي عامر", "Sidi Ameur", 0],
    ["sidi-slimane", "سيدي سليمان", "Sidi Slimane", 0],
    ["sidi-tifour", "سيدي طيفور", "Sidi Tifour", 3222, ["Sidi Tiffour"]],
    ["stitten", "ستيتن", "Stitten", 3203],
  ],
  "32-bougtoub": [
    ["bougtoub", "بوقطب", "Bougtoub", 3210],
    ["el-kheiter", "الخيثر", "El Kheiter", 3211],
    ["tousmouline", "توسمولين", "Tousmouline", 0],
  ],
  "32-brezina": [
    ["brezina", "بريزينة", "Brezina", 3204],
    ["ghassoul", "الغاسول", "Ghassoul", 3205],
    ["kraakda", "كراكدة", "Kraakda", 3215, ["Krakda"]],
  ],
  "32-el-bayadh": [
    ["el-bayadh", "البيض", "El Bayadh", 3201],
  ],
  "32-rogassa": [
    ["cheguig", "الشقيق", "Cheguig", 3217],
    ["kef-el-ahmar", "الكاف الأحمر", "Kef El Ahmar", 3212],
    ["rogassa", "رقاصة", "Rogassa", 3202],
  ],
  // 33
  "33-bordj-omar-driss": [
    ["bordj-omar-driss", "برج عمر إدريس", "Bordj Omar Driss", 3304],
  ],
  "33-debdeb": [
    ["debdeb", "دبداب", "Debdeb", 3303],
  ],
  "33-illizi": [
    ["illizi", "إيليزي", "Illizi", 3301],
  ],
  "33-in-amenas": [
    ["in-amenas", "إن أمناس", "In Amenas", 3306],
  ],
  // 34
  "34-ain-taghrout": [
    ["ain-taghrout", "عين تاغروت", "Aïn Taghrout", 3408],
    ["tixter", "تيكستار", "Tixter", 3426],
  ],
  "34-bir-kasdali": [
    ["bir-kasdali", "بئر قاصد علي", "Bir Kasdali", 3431],
    ["khelil", "خليل", "Khelil", 3420],
    ["sidi-embarek", "سيدي أمبارك", "Sidi Embarek", 3410],
  ],
  "34-bordj-bou-arreridj": [
    ["bordj-bou-arreridj", "برج بوعريرج", "Bordj Bou Arreridj", 3401, ["B. B. Arreridj"]],
  ],
  "34-bordj-ghedir": [
    ["belimour", "بليمور", "Belimour", 3412],
    ["bordj-ghedir", "برج الغدير", "Bordj Ghedir", 3409],
    ["el-annasseur", "العناصر", "El Annasseur", 3428],
    ["ghilassa", "غيلاسة", "Ghilassa", 3432, ["Ghailasa"]],
    ["taglait", "تقلعيت", "Taglait", 3421],
  ],
  "34-bordj-zemoura": [
    ["bordj-zemoura", "برج زمورة", "Bordj Zemoura", 3403, ["Bordj Zemmoura"]],
    ["ouled-dahmane", "أولاد دحمان", "Ouled Dahmane", 3418],
    ["tassameurt", "تسامرت", "Tassameurt", 3429, ["Tassamert"]],
  ],
  "34-djaafra": [
    ["colla", "القلة", "Colla", 3425],
    ["djaafra", "جعافرة", "Djaafra", 3415],
    ["el-main", "الماين", "El Main", 3416],
    ["tefreg", "تفرق", "Tefreg", 3424],
  ],
  "34-el-hamadia": [
    ["el-euch", "العش", "El Euch", 3427],
    ["el-hamadia", "الحمادية", "El Hamadia", 3411, ["Elhammadia"]],
    ["ksour", "القصور", "Ksour", 3422],
    ["rabta", "الرابطة", "Rabta", 3433],
  ],
  "34-mansoura": [
    ["ben-daoud", "بن داود", "Ben Daoud", 3406],
    ["el-mhir", "المهير", "El M'hir", 3405],
    ["haraza", "حرازة", "Haraza", 3434],
    ["mansoura", "المنصورة", "Mansoura", 3404],
    ["ouled-sidi-brahim", "أولاد سيدي ابراهيم", "Ouled Sidi Brahim", 3423],
  ],
  "34-medjana": [
    ["el-achir", "الياشير", "El Achir", 3407],
    ["hasnaoua", "حسناوة", "Hasnaoua", 3419],
    ["medjana", "مجانة", "Medjana", 3413],
    ["teniet-en-nasr", "ثنية النصر", "Teniet En Nasr", 3414],
  ],
  "34-ras-el-oued": [
    ["ain-tesra", "عين تسرة", "Aïn Tesra", 3430],
    ["ouled-brahem", "أولاد أبراهم", "Ouled Brahem", 3417],
    ["ras-el-oued", "رأس الوادي", "Ras El Oued", 3402],
  ],
  // 35
  "35-baghlia": [
    ["baghlia", "بغلية", "Baghlia", 3505],
    ["sidi-daoud", "سيدي داود", "Sidi Daoud", 3506],
    ["taourga", "تاورقة", "Taourga", 3520],
  ],
  "35-bordj-menaiel": [
    ["bordj-menaiel", "برج منايل", "Bordj Menaïel", 3504],
    ["djinet", "جنات", "Djinet", 3508],
    ["leghata", "لقاطة", "Leghata", 3529],
    ["zemmouri", "زموري", "Zemmouri", 3510],
  ],
  "35-boudouaou": [
    ["boudouaou", "بودواو", "Boudouaou", 3502],
    ["boudouaou-el-bahri", "بودواو البحري", "Boudouaou El Bahri", 3527],
    ["bouzegza-keddara", "بوزقزة قدارة", "Bouzegza Keddara", 3519],
    ["el-kharrouba", "الخروبة", "El Kharrouba", 3532],
    ["ouled-hedadj", "أولاد هداج", "Ouled Hedadj", 3528],
  ],
  "35-boumerdes": [
    ["boumerdes", "بومرداس", "Boumerdès", 3501],
    ["corso", "قورصو", "Corso", 3516],
    ["tidjelabine", "تيجلابين", "Tidjelabine", 3512],
  ],
  "35-dellys": [
    ["afir", "أعفير", "Afir", 3503],
    ["ben-choud", "بن شود", "Ben Choud", 3522],
    ["dellys", "دلس", "Dellys", 3523],
  ],
  "35-isser": [
    ["chabet-el-ameur", "شعبة العامر", "Chabet El Ameur", 3513],
    ["isser", "يسر", "Isser", 3509],
    ["si-mustapha", "سي مصطفى", "Si Mustapha", 3511],
    ["timezrit", "تيمزريت", "Timezrit", 3515],
  ],
  "35-khemis-el-kechna": [
    ["hammadi", "حمادي", "Hammadi", 3530, ["Hammedi"]],
    ["khemis-el-khechna", "خميس الخشنة", "Khemis El Khechna", 3531],
    ["larbatache", "الاربعطاش", "Larbatache", 3518],
    ["ouled-moussa", "أولاد موسى", "Ouled Moussa", 3517],
  ],
  "35-naciria": [
    ["naciria", "الناصرية", "Naciria", 3507],
    ["ouled-aissa", "أولاد عيسى", "Ouled Aïssa", 3521],
  ],
  "35-thenia": [
    ["ammal", "عمال", "Ammal", 3524],
    ["beni-amrane", "بني عمران", "Béni Amrane", 3525],
    ["souk-el-had", "سوق الحد", "Souk El Had", 3526],
    ["thenia", "الثنية", "Thénia", 3514],
  ],
  // 36
  "36-ben-mehidi": [
    ["ben-mehidi", "بن مهيدي", "Ben Mehidi", 3603, ["Ben M Hidi"]],
    ["berrihane", "بريحان", "Berrihane", 3610],
    ["echatt", "الشط", "Echatt", 3618],
  ],
  "36-besbes": [
    ["asfour", "عصفور", "Asfour", 3617],
    ["besbes", "البسباس", "Besbes", 3616],
    ["zerizer", "زريزر", "Zerizer", 3619],
  ],
  "36-bouhadjar": [
    ["ain-kerma", "عين الكرمة", "Aïn Kerma", 3621],
    ["bouhadjar", "بوحجار", "Bouhadjar", 3602],
    ["hammam-beni-salah", "حمام بني صالح", "Hammam Beni Salah", 3623],
    ["oued-zitoun", "وادي الزيتون", "Oued Zitoun", 3622],
  ],
  "36-bouteldja": [
    ["bouteldja", "بوثلجة", "Bouteldja", 3608],
    ["chefia", "الشافية", "Chefia", 3612],
    ["lac-des-oiseaux", "بحيرة الطيور", "Lac des Oiseaux", 3611],
  ],
  "36-drean": [
    ["chebaita-mokhtar", "شبيطة مختار", "Chebaita Mokhtar", 3615],
    ["chihani", "شحاني", "Chihani", 3614],
    ["drean", "الذرعـان", "Dréan", 3613],
  ],
  "36-el-kala": [
    ["el-aioun", "العيون", "El Aioun", 3607],
    ["el-kala", "القالة", "El Kala", 3605],
    ["raml-souk", "رمل السوق", "Raml Souk", 3624],
    ["souarekh", "السوارخ", "Souarekh", 3609],
  ],
  "36-el-tarf": [
    ["ain-el-assel", "عين العسل", "Aïn El Assel", 3606],
    ["bougous", "بوقوس", "Bougous", 3604],
    ["el-tarf", "الطارف", "El Tarf", 3601],
    ["zitouna", "الزيتونة", "Zitouna", 3620],
  ],
  // 37
  "37-tindouf": [
    ["oum-el-assel", "أم العسل", "Oum el Assel", 3702],
    ["tindouf", "تندوف", "Tindouf", 3701],
  ],
  // 38
  "38-ammari": [
    ["ammari", "عماري", "Ammari", 3813],
    ["maacem", "المعاصم", "Maacem", 3817],
    ["sidi-abed", "سيدي عابد", "Sidi Abed", 3818],
  ],
  "38-bordj-bou-naama": [
    ["beni-chaib", "بني شعيب", "Beni Chaib", 3805],
    ["beni-lahcene", "بني لحسن", "Beni Lahcene", 3822],
    ["bordj-bou-naama", "برج بونعامة", "Bordj Bou Naama", 3802],
    ["sidi-slimane", "سيدي سليمان", "Sidi Slimane", 3820],
  ],
  "38-bordj-el-emir-abdelkader": [
    ["bordj-el-emir-abdelkader", "برج الأمير عبد القادر", "Bordj El Emir Abdelkader", 3809],
    ["youssoufia", "اليوسفية", "Youssoufia", 3814],
  ],
  "38-khemisti": [
    ["khemisti", "خميستي", "Khemisti", 3811],
    ["layoune", "العيون", "Layoune", 3810],
  ],
  "38-lardjem": [
    ["lardjem", "لرجام", "Lardjem", 3806],
    ["melaab", "الملعب", "Melaab", 3807],
    ["sidi-lantri", "سيدي العنتري", "Sidi Lantri", 3808],
    ["tamalaht", "تملاحت", "Tamalaht", 3819, ["Tamellahet"]],
  ],
  "38-lazharia": [
    ["boucaid", "بوقائد", "Boucaid", 3821],
    ["larbaa", "الأربعاء", "Larbaâ", 3816],
    ["lazharia", "الأزهرية", "Lazharia", 3804],
  ],
  "38-theniet-el-had": [
    ["sidi-boutouchent", "سيدي بوتوشنت", "Sidi Boutouchent", 3815],
    ["theniet-el-had", "ثنية الاحد", "Theniet El Had", 3803],
  ],
  "38-tissemsilt": [
    ["ouled-bessem", "أولاد بسام", "Ouled Bessem", 3812, ["Ouled Bessam"]],
    ["tissemsilt", "تيسمسيلت", "Tissemsilt", 3801],
  ],
  // 39
  "39-bayadha": [
    ["bayadha", "البياضة", "Bayadha", 3904],
  ],
  "39-debila": [
    ["debila", "الدبيلة", "Debila", 3911],
    ["hassani-abdelkrim", "حساني عبد الكريم", "Hassani Abdelkrim", 3912],
  ],
  "39-el-oued": [
    ["el-oued", "الوادي", "El Oued", 3901],
    ["kouinine", "كوينين", "Kouinine", 3907],
  ],
  "39-guemar": [
    ["guemar", "قمار", "Guemar", 3906],
    ["ourmas", "ورماس", "Ourmas", 3920, ["Ourmes"]],
    ["taghzout", "تغزوت", "Taghzout", 3910],
  ],
  "39-hassi-khalifa": [
    ["hassi-khalifa", "حاسي خليفة", "Hassi Khalifa", 3913],
    ["trifaoui", "الطريفاوي", "Trifaoui", 3917],
  ],
  "39-magrane": [
    ["magrane", "المقرن", "Magrane", 3918],
    ["sidi-aoun", "سيدي عون", "Sidi Aoun", 3916],
  ],
  "39-mih-ouansa": [
    ["mih-ouansa", "اميه وانسة", "Mih Ouansa", 3926],
    ["oued-el-alenda", "وادي العلندة", "Oued El Alenda", 3903],
  ],
  "39-reguiba": [
    ["hamraia", "الحمراية", "Hamraia", 3909],
    ["reguiba", "الرقيبة", "Reguiba", 3908],
  ],
  "39-robbah": [
    ["el-ogla", "العقلة", "El Ogla", 3925],
    ["nakhla", "النخلة", "Nakhla", 3905],
    ["robbah", "الرباح", "Robbah", 3902],
  ],
  "39-taleb-larbi": [
    ["beni-guecha", "بن قشة", "Beni Guecha", 3919, ["Ben Guecha"]],
    ["douar-el-ma", "دوار الماء", "Douar El Ma", 3915, ["Douar El Maa"]],
    ["taleb-larbi", "الطالب العربي", "Taleb Larbi", 3914],
  ],
  // 40
  "40-ain-touila": [
    ["ain-touila", "عين الطويلة", "Aïn Touila", 4006],
    ["mtoussa", "متوسة", "M'Toussa", 4002],
  ],
  "40-babar": [
    ["babar", "بابار", "Babar", 4013],
  ],
  "40-bouhmama": [
    ["bouhmama", "بوحمامة", "Bouhmama", 4008],
    ["chelia", "شلية", "Chélia", 4021],
    ["msara", "مصارة", "M'Sara", 4018],
    ["yabous", "يابوس", "Yabous", 4019],
  ],
  "40-chechar": [
    ["chechar", "ششار", "Chechar", 4011],
    ["djellal", "جلال", "Djellal", 4012],
    ["el-oueldja", "الولجة", "El Oueldja", 4009],
    ["khirane", "خيران", "Khirane", 4020],
  ],
  "40-el-hamma": [
    ["baghai", "بغاي", "Baghaï", 4004],
    ["el-hamma", "الحامة", "El Hamma", 4005],
    ["ensigha", "انسيغة", "Ensigha", 4015],
    ["tamza", "طامزة", "Tamza", 4014],
  ],
  "40-kais": [
    ["kais", "قايس", "Kais", 4003],
    ["remila", "الرميلة", "Remila", 4010],
    ["taouzient", "تاوزيانت", "Taouzient", 4007, ["Taouzianat"]],
  ],
  "40-khenchela": [
    ["khenchela", "خنشلة", "Khenchela", 4001],
  ],
  "40-ouled-rechache": [
    ["el-mahmal", "المحمل", "El Mahmal", 4017],
    ["ouled-rechache", "أولاد رشاش", "Ouled Rechache", 4016],
  ],
  // 41
  "41-bir-bou-haouch": [
    ["bir-bou-haouch", "بئر بوحوش", "Bir Bou Haouch", 4114, ["Bir Bouhouche"]],
    ["safel-el-ouiden", "سافل الويدان", "Safel El Ouiden", 4121],
    ["zouabi", "الزوابي", "Zouabi", 4126],
  ],
  "41-heddada": [
    ["heddada", "الحدادة", "Heddada", 4110, ["Haddada"]],
    ["khedara", "الخضارة", "Khedara", 4111],
    ["ouled-moumen", "أولاد مومن", "Ouled Moumen", 4113],
  ],
  "41-mdaourouch": [
    ["mdaourouch", "مداوروش", "M'daourouch", 4115, ["M'daourouche"]],
    ["ragouba", "الراقوبة", "Ragouba", 4122],
    ["tiffech", "تيفاش", "Tiffech", 4106],
  ],
  "41-mechroha": [
    ["hanancha", "الحنانشة", "Hanancha", 4103, ["Hanencha"]],
    ["mechroha", "المشروحة", "Mechroha", 4104, ["Machroha"]],
  ],
  "41-merahna": [
    ["merahna", "المراهنة", "Merahna", 4112],
    ["ouillen", "ويلان", "Ouillen", 4119],
    ["sidi-fredj", "سيدي فرج", "Sidi Fredj", 4120],
  ],
  "41-ouled-driss": [
    ["ain-zana", "عين الزانة", "Aïn Zana", 4117],
    ["ouled-driss", "أولاد إدريس", "Ouled Driss", 4105],
  ],
  "41-oum-el-adhaim": [
    ["oued-keberit", "وادي الكبريت", "Oued Keberit", 4124, ["Oued Kebrit"]],
    ["oum-el-adhaim", "أم العظايم", "Oum El Adhaim", 4116],
    ["terraguelt", "ترقالت", "Terraguelt", 4125],
  ],
  "41-sedrata": [
    ["ain-soltane", "عين سلطان", "Aïn Soltane", 4118],
    ["khemissa", "خميسة", "Khemissa", 4123],
    ["sedrata", "سدراتة", "Sedrata", 4102],
  ],
  "41-souk-ahras": [
    ["souk-ahras", "سوق أهراس", "Souk Ahras", 4101],
  ],
  "41-taoura": [
    ["drea", "الدريعة", "Dréa", 4109],
    ["taoura", "تاورة", "Taoura", 4108],
    ["zaarouria", "الزعرورية", "Zaarouria", 4107],
  ],
  // 42
  "42-ahmar-el-ain": [
    ["ahmar-el-ain", "أحمر العين", "Ahmar El Aïn", 4219, ["Ahmer El Ain"]],
    ["bourkika", "بورقيقة", "Bourkika", 4205],
    ["sidi-rached", "سيدي راشد", "Sidi Rached", 4223],
  ],
  "42-bou-ismail": [
    ["ain-tagourait", "عين تاقورايت", "Aïn Tagourait", 4213],
    ["bou-haroun", "بوهارون", "Bou Haroun", 4220],
    ["bou-ismail", "بواسماعيل", "Bou Ismail", 4218],
    ["khemisti", "خميستي", "Khemisti", 4206],
  ],
  "42-cherchell": [
    ["cherchell", "شرشال", "Cherchell", 4214],
    ["hadjeret-ennous", "حجرة النص", "Hadjeret Ennous", 4228, ["Hadjret Ennous"]],
    ["sidi-ghiles", "سيدي غيلاس", "Sidi Ghiles", 4221],
    ["sidi-semiane", "سيدي سميان", "Sidi Semiane", 4226],
  ],
  "42-damous": [
    ["beni-milleuk", "بني ميلك", "Beni Milleuk", 4227, ["Beni Mileuk"]],
    ["damous", "الداموس", "Damous", 4215],
    ["larhat", "الأرهاط", "Larhat", 4203],
  ],
  "42-fouka": [
    ["douaouda", "دواودة", "Douaouda", 4204],
    ["fouka", "فوكة", "Fouka", 4217],
  ],
  "42-gouraya": [
    ["aghbal", "أغبال", "Aghbal", 4207],
    ["gouraya", "قوراية", "Gouraya", 4210],
    ["messelmoun", "مسلمون", "Messelmoun", 4222],
  ],
  "42-hadjout": [
    ["hadjout", "حجوط", "Hadjout", 4208],
    ["merad", "مراد", "Merad", 4216],
  ],
  "42-kolea": [
    ["attatba", "الحطاطبة", "Attatba", 4225],
    ["chaiba", "الشعيبة", "Chaiba", 4212],
    ["kolea", "القليعة", "Koléa", 4224],
  ],
  "42-sidi-amar": [
    ["menaceur", "مناصر", "Menaceur", 4202],
    ["nador", "الناظور", "Nador", 4211],
    ["sidi-amar", "سيدي عامر", "Sidi Amar", 4209],
  ],
  "42-tipaza": [
    ["tipaza", "تيبازة", "Tipaza", 4201],
  ],
  // 43
  "43-ain-beida-harriche": [
    ["ain-beida-harriche", "عين البيضاء أحريش", "Aïn Beida Harriche", 4330],
    ["elayadi-barbes", "العياضي برباس", "Elayadi Barbes", 4329],
  ],
  "43-boukhatem": [
    ["boukhatem", "بوحاتم", "Boukhatem", 4314, ["Bouhatem"]],
    ["derrahi-bousselah", "دراحي بوصلاح", "Derrahi Bousselah", 4320],
  ],
  "43-chelghoum-laid": [
    ["ain-mellouk", "عين الملوك", "Aïn Mellouk", 4305],
    ["chelghoum-laid", "شلغوم العيد", "Chelghoum Laid", 4303],
    ["oued-athmania", "وادي العثمانية", "Oued Athmania", 4304, ["Oued Athmenia"]],
  ],
  "43-ferdjioua": [
    ["ferdjioua", "فرجيوة", "Ferdjioua", 4302],
    ["yahia-beni-guecha", "يحي بني قشة", "Yahia Beni Guecha", 4331],
  ],
  "43-grarem-gouga": [
    ["grarem-gouga", "القرارم قوقة", "Grarem Gouga", 4317],
    ["hamala", "حمالة", "Hamala", 4324],
  ],
  "43-mila": [
    ["ain-tine", "عين التين", "Aïn Tine", 4325],
    ["mila", "ميلة", "Mila", 4301],
    ["sidi-khelifa", "سيدي خليفة", "Sidi Khelifa", 4327],
  ],
  "43-oued-endja": [
    ["ahmed-rachedi", "أحمد راشدي", "Ahmed Rachedi", 4311],
    ["oued-endja", "وادي النجاء", "Oued Endja", 4310],
    ["zeghaia", "زغاية", "Zeghaia", 4328],
  ],
  "43-rouached": [
    ["rouached", "الرواشد", "Rouached", 4315],
    ["tiberguent", "تيبرقنت", "Tiberguent", 4313],
  ],
  "43-sidi-merouane": [
    ["chigara", "الشيقارة", "Chigara", 4332],
    ["sidi-merouane", "سيدي مروان", "Sidi Merouane", 4318],
  ],
  "43-tadjenanet": [
    ["benyahia-abderrahmane", "بن يحي عبد الرحمن", "Benyahia Abderrahmane", 4309],
    ["ouled-khalouf", "أولاد اخلوف", "Ouled Khalouf", 4312],
    ["tadjenanet", "تاجنانت", "Tadjenanet", 4308],
  ],
  "43-tassadane-haddada": [
    ["minar-zarza", "مينار زارزة", "Minar Zarza", 4321],
    ["tassadane-haddada", "تسدان حدادة", "Tassadane Haddada", 4319],
  ],
  "43-teleghma": [
    ["el-mechira", "مشيرة", "El Mechira", 4326],
    ["oued-seguen", "وادي سقان", "Oued Seguen", 4307],
    ["teleghma", "التلاغمة", "Teleghma", 4306],
  ],
  "43-terrai-bainen": [
    ["amira-arres", "اعميرة اراس", "Amira Arrès", 4322],
    ["terrai-bainen", "ترعي باينان", "Terrai Bainen", 4323],
    ["tessala-lemtai", "تسالة لمطاعي", "Tessala Lemtaï", 4316, ["Tassala Lematai"]],
  ],
  // 44
  "44-ain-defla": [
    ["ain-defla", "عين الدفلى", "Aïn Defla", 4401],
  ],
  "44-ain-lechiekh": [
    ["ain-lechiekh", "عين الاشياخ", "Aïn Lechiekh", 4414, ["Ain Lechiakh"]],
    ["ain-soltane", "عين السلطان", "Aïn Soltane", 4420],
    ["oued-djemaa", "واد الجمعة", "Oued Djemaa", 4415],
  ],
  "44-bathia": [
    ["bathia", "بطحية", "Bathia", 4431],
    ["belaas", "بلعاص", "Belaas", 4436],
    ["el-hassania", "الحسانية", "El Hassania", 4418, ["Hassania"]],
  ],
  "44-bordj-emir-khaled": [
    ["bir-ould-khelifa", "بئر ولد خليفة", "Bir Ould Khelifa", 4419],
    ["bordj-emir-khaled", "برج الأمير خالد", "Bordj Emir Khaled", 4422],
    ["tarik-ibn-ziad", "طارق بن زياد", "Tarik Ibn Ziad", 4421],
  ],
  "44-boumedfaa": [
    ["boumedfaa", "بومدفع", "Boumedfaa", 4403],
    ["hoceinia", "الحسينية", "Hoceinia", 4427],
  ],
  "44-djelida": [
    ["bourached", "بوراشد", "Bourached", 4409],
    ["djelida", "جليدة", "Djelida", 4407],
    ["djemaa-ouled-cheikh", "جمعة أولاد الشيخ", "Djemaa Ouled Cheikh", 4429],
  ],
  "44-djendel": [
    ["birbouche", "بربوش", "Birbouche", 4428],
    ["djendel", "جندل", "Djendel", 4412],
    ["oued-chorfa", "وادي الشرفاء", "Oued Chorfa", 4413],
  ],
  "44-el-abadia": [
    ["ain-bouyahia", "عين بويحيى", "Aïn Bouyahia", 4433],
    ["el-abadia", "العبادية", "El Abadia", 4411],
    ["tacheta-zougagha", "تاشتة زقاغة", "Tacheta Zougagha", 4432, ["Tacheta Zegagha"]],
  ],
  "44-el-amra": [
    ["arib", "عريب", "Arib", 4406],
    ["el-amra", "العامرة", "El Amra", 4408],
    ["mekhatria", "المخاطرية", "Mekhatria", 4430],
  ],
  "44-el-attaf": [
    ["el-attaf", "العطاف", "El Attaf", 4410],
    ["tiberkanine", "تبركانين", "Tiberkanine", 4435],
  ],
  "44-hammam-righa": [
    ["ain-benian", "عين البنيان", "Aïn Benian", 4426],
    ["ain-torki", "عين التركي", "Aïn Torki", 4423],
    ["hammam-righa", "حمام ريغة", "Hammam Righa", 4405],
  ],
  "44-khemis-miliana": [
    ["khemis-miliana", "خميس مليانة", "Khemis Miliana", 4404],
    ["sidi-lakhdar", "سيدي الأخضر", "Sidi Lakhdar", 4424],
  ],
  "44-miliana": [
    ["ben-allal", "بن علال", "Ben Allal", 4425],
    ["miliana", "مليانة", "Miliana", 4402],
  ],
  "44-rouina": [
    ["el-maine", "الماين", "El Maine", 4434],
    ["rouina", "الروينة", "Rouina", 4416],
    ["zeddine", "زدين", "Zeddine", 4417],
  ],
  // 45
  "45-ain-sefra": [
    ["ain-sefra", "عين الصفراء", "Aïn Sefra", 4503],
    ["tiout", "تيوت", "Tiout", 4504],
  ],
  "45-asla": [
    ["asla", "عسلة", "Asla", 4507],
  ],
  "45-makman-ben-amer": [
    ["kasdir", "القصدير", "Kasdir", 4511],
    ["makman-ben-amer", "مكمن بن عمار", "Makman Ben Amer", 4510, ["Makmen Ben Amar"]],
  ],
  "45-mecheria": [
    ["ain-ben-khelil", "عين بن خليل", "Aïn Ben Khelil", 4509],
    ["el-biod", "البيوض", "El Biod", 4512, ["El Biodh"]],
    ["mechria", "المشرية", "Méchria", 4502, ["Mecheria"]],
  ],
  "45-moghrar": [
    ["djeniene-bourezg", "جنين بورزق", "Djeniene Bourezg", 4508, ["Djenienne Bourezg"]],
    ["moghrar", "مغرار", "Moghrar", 4506],
  ],
  "45-naama": [
    ["naama", "النعامة", "Naâma", 4501],
  ],
  "45-sfissifa": [
    ["sfissifa", "سفيسيفة", "Sfissifa", 4505],
  ],
  // 46
  "46-ain-el-arbaa": [
    ["ain-el-arbaa", "عين الأربعاء", "Aïn El Arbaa", 4609],
    ["oued-sebbah", "وادي الصباح", "Oued Sebbah", 4616],
    ["sidi-boumedienne", "سيدي بومدين", "Sidi Boumedienne", 4615, ["Sidi Boumediene"]],
    ["tamzoura", "تامزورة", "Tamzoura", 4610],
  ],
  "46-ain-kihal": [
    ["aghlal", "أغلال", "Aghlal", 4607],
    ["ain-kihal", "عين الكيحل", "Aïn Kihal", 4622],
    ["ain-tolba", "عين الطلبة", "Aïn Tolba", 4618],
    ["aoubellil", "عقب الليل", "Aoubellil", 4613],
  ],
  "46-ain-temouchent": [
    ["ain-temouchent", "عين تموشنت", "Aïn Témouchent", 4601],
    ["sidi-ben-adda", "سيدي بن عدة", "Sidi Ben Adda", 4612],
  ],
  "46-beni-saf": [
    ["beni-saf", "بني صاف", "Beni Saf", 4623],
    ["el-emir-abdelkader", "الأمير عبد القادر", "El Emir Abdelkader", 4627, ["Emir Abdelkader"]],
    ["sidi-safi", "سيدي صافي", "Sidi Safi", 4624],
  ],
  "46-el-amria": [
    ["bouzedjar", "بوزجار", "Bouzedjar", 4605],
    ["el-amria", "العامرية", "El Amria", 4619],
    ["el-messaid", "المساعيد", "El Messaid", 4628],
    ["hassi-el-ghella", "حاسي الغلة", "Hassi El Ghella", 4620],
    ["ouled-boudjemaa", "أولاد بوجمعة", "Ouled Boudjemaa", 4617],
  ],
  "46-el-malah": [
    ["chaabat-el-leham", "شعبة اللحم", "Chaabat El Leham", 4602, ["Chaabat El Ham"]],
    ["el-malah", "المالح", "El Malah", 4614, ["El Maleh"]],
    ["ouled-kihal", "أولاد الكيحل", "Ouled Kihal", 4603],
    ["terga", "تارقة", "Terga", 4608],
  ],
  "46-hammam-bou-hadjar": [
    ["chentouf", "شنتوف", "Chentouf", 4611],
    ["hammam-bou-hadjar", "حمام بوحجر", "Hammam Bou Hadjar", 4604],
    ["hassasna", "الحساسنة", "Hassasna", 4621],
    ["oued-berkeche", "وادي برقش", "Oued Berkeche", 4606],
  ],
  "46-oulhaca-el-gheraba": [
    ["oulhaca-el-gheraba", "ولهاصة الغرابة", "Oulhaça El Gheraba", 4625],
    ["sidi-ouriache", "سيدي ورياش", "Sidi Ouriache", 4626],
  ],
  // 47
  "47-berriane": [
    ["berriane", "بريان", "Berriane", 4704],
  ],
  "47-bounoura": [
    ["bounoura", "بونورة", "Bounoura", 4710],
    ["el-atteuf", "العطف", "El Atteuf", 4707],
  ],
  "47-dhayet-ben-dhahoua": [
    ["dhayet-bendhahoua", "ضاية بن ضحوة", "Dhayet Bendhahoua", 4703],
  ],
  "47-ghardaia": [
    ["ghardaia", "غرداية", "Ghardaïa", 4701],
  ],
  "47-guerrara": [
    ["el-guerrara", "القرارة", "El Guerrara", 4706],
  ],
  "47-mansoura": [
    ["mansoura", "المنصورة", "Mansoura", 4713],
  ],
  "47-metlili": [
    ["metlili", "متليلي", "Metlili", 4705],
    ["sebseb", "سبسب", "Sebseb", 4709],
  ],
  "47-zelfana": [
    ["zelfana", "زلفانة", "Zelfana", 4708],
  ],
  // 48
  "48-ain-tarek": [
    ["ain-tarek", "عين طارق", "Aïn Tarek", 4819],
    ["had-echkalla", "حد الشكالة", "Had Echkalla", 4834],
  ],
  "48-ammi-moussa": [
    ["ammi-moussa", "عمي موسى", "Ammi Moussa", 4811],
    ["el-hassi", "الحاسي", "El Hassi", 4833],
    ["el-ouldja", "الولجة", "El Ouldja", 4836],
    ["ouled-aiche", "أولاد يعيش", "Ouled Aiche", 4805],
  ],
  "48-djidioua": [
    ["djidioua", "جديوية", "Djidioua", 4814, ["Djidiouia"]],
    ["hamri", "حمري", "Hamri", 4816],
    ["ouled-sidi-mihoub", "أولاد سيدي الميهوب", "Ouled Sidi Mihoub", 4838],
  ],
  "48-el-hamadna": [
    ["el-hamadna", "الحمادنة", "El Hamadna", 4807, ["El H'madna"]],
    ["oued-el-djemaa", "وادي الجمعة", "Oued El Djemaa", 4826],
  ],
  "48-el-matmar": [
    ["belassel-bouzegza", "بلعسل بوزقزة", "Belassel Bouzegza", 4803, ["Belaassel Bouzagza"]],
    ["el-matmar", "المطمر", "El Matmar", 4817],
    ["sidi-khettab", "سيدي خطاب", "Sidi Khettab", 4810],
    ["sidi-mhamed-benaouda", "سيدي امحمد بن عودة", "Sidi M'Hamed Benaouda", 4818],
  ],
  "48-mazouna": [
    ["el-guettar", "القطار", "El Guettar", 4815],
    ["mazouna", "مازونة", "Mazouna", 4822],
  ],
  "48-mendes": [
    ["mendes", "منداس", "Mendes", 4828],
    ["oued-essalem", "وادي السلام", "Oued Essalem", 4820],
    ["sidi-lazreg", "سيدي لزرق", "Sidi Lazreg", 4806],
  ],
  "48-oued-rhiou": [
    ["lahlef", "لحلاف", "Lahlef", 4829],
    ["merdja-sidi-abed", "مرجة سيدي عابد", "Merdja Sidi Abed", 4837],
    ["ouarizane", "واريزان", "Ouarizane", 4821],
    ["oued-rhiou", "وادي رهيو", "Oued Rhiou", 4802],
  ],
  "48-ramka": [
    ["ramka", "الرمكة", "Ramka", 4827],
    ["souk-el-had", "سوق الحد", "Souk El Had", 4831],
  ],
  "48-relizane": [
    ["bendaoud", "بن داود", "Bendaoud", 4835],
    ["relizane", "غليزان", "Relizane", 4801],
  ],
  "48-sidi-mhamed-ben-ali": [
    ["beni-zentis", "بني زنطيس", "Beni Zentis", 4830],
    ["mediouna", "مديونة", "Mediouna", 4809],
    ["sidi-mhamed-ben-ali", "سيدي أمحمد بن علي", "Sidi M'Hamed Ben Ali", 4808],
  ],
  "48-yellel": [
    ["ain-rahma", "عين الرحمة", "Aïn Rahma", 4824],
    ["kalaa", "القلعة", "Kalaa", 4823],
    ["sidi-saada", "سيدي سعادة", "Sidi Saada", 4804],
    ["yellel", "يلل", "Yellel", 4825],
  ],
  "48-zemmora": [
    ["beni-dergoun", "بني درقن", "Beni Dergoun", 4813],
    ["dar-ben-abdellah", "دار بن عبد الله", "Dar Ben Abdellah", 4832, ["Dar Ben Abdelah"]],
    ["zemmora", "زمورة", "Zemmora", 4812, ["Zemmoura"]],
  ],
  // 49
  "49-aougrout": [
    ["aougrout", "أوقروت", "Aougrout", 123],
    ["deldoul", "دلدول", "Deldoul", 117],
    ["metarfa", "المطارفة", "Metarfa", 120],
  ],
  "49-charouine": [
    ["charouine", "شروين", "Charouine", 103],
    ["ouled-aissa", "أولاد عيسى", "Ouled Aissa", 127],
    ["talmine", "طالمين", "Talmine", 124],
  ],
  "49-timimoun": [
    ["ouled-said", "أولاد السعيد", "Ouled Said", 110],
    ["timimoun", "تيميمون", "Timimoun", 109],
  ],
  "49-tinerkouk": [
    ["ksar-kaddour", "قصر قدور", "Ksar Kaddour", 107],
    ["tinerkouk", "تنركوك", "Tinerkouk", 116],
  ],
  // 50
  "50-bordj-badji-mokhtar": [
    ["bordj-badji-mokhtar", "برج باجي مختار", "Bordj Badji Mokhtar", 125],
    ["timiaouine", "تيمياوين", "Timiaouine", 128],
  ],
  // 51
  "51-ouled-djellal": [
    ["chaiba", "الشعيبة", "Chaiba", 710],
    ["doucen", "الدوسن", "Doucen", 709],
    ["ouled-djellal", "أولاد جلال", "Ouled Djellal", 705],
  ],
  "51-sidi-khaled": [
    ["besbes", "بسباس", "Besbes", 707],
    ["ras-el-miaad", "رأس الميعاد", "Ras El Miaad", 706, ["Ras El Miad"]],
    ["sidi-khaled", "سيدي خالد", "Sidi Khaled", 708],
  ],
  // 52
  "52-beni-abbes": [
    ["beni-abbes", "بني عباس", "Beni-Abbes", 807],
    ["tamtert", "تامترت", "Tamtert", 820],
  ],
  "52-el-ouata": [
    ["el-ouata", "الواتة", "El Ouata", 814],
  ],
  "52-igli": [
    ["igli", "إقلي", "Igli", 811],
  ],
  "52-kerzaz": [
    ["beni-ikhlef", "بن يخلف", "Beni-Ikhlef", 808],
    ["kerzaz", "كرزاز", "Kerzaz", 818],
    ["timoudi", "تيمودي", "Timoudi", 805],
  ],
  "52-ouled-khodeir": [
    ["ksabi", "القصابي", "Ksabi", 819],
    ["ouled-khodeir", "أولاد خضير", "Ouled-Khodeir", 803],
  ],
  // 53
  "53-in-ghar": [
    ["inghar", "إينغر", "Inghar", 1103],
  ],
  "53-in-salah": [
    ["in-salah", "عين صالح", "In Salah", 1108, ["Ain Salah"]],
    ["foggaret-ezzoua", "فقارة الزوى", "Foggaret Ezzoua", 1110],
  ],
  // 54
  "54-in-guezzam": [
    ["in-guezzam", "عين قزام", "In Guezzam", 1104, ["Ain Guezzam"]],
  ],
  "54-tin-zaouatine": [
    ["tin-zouatine", "تين زواتين", "Tin Zouatine", 1107],
  ],
  // 55
  "55-el-hadjira": [
    ["el-allia", "العالية", "El Allia", 3020, ["El Alia"]],
    ["el-hadjira", "الحجيرة", "El Hadjira", 3014],
  ],
  "55-megarine": [
    ["megarine", "المقارين", "Megarine", 3019],
    ["sidi-slimane", "سيدي سليمان", "Sidi Slimane", 3010],
  ],
  "55-taibet": [
    ["benaceur", "بن ناصر", "Benaceur", 3017],
    ["mnaguer", "المنقر", "M'Naguer", 3018],
    ["taibet", "الطيبات", "Taibet", 3015],
  ],
  "55-tamacine": [
    ["blidet-amor", "بلدة اعمر", "Blidet Amor", 3006],
    ["tamacine", "تماسين", "Tamacine", 3016, ["Temacine"]],
  ],
  "55-touggourt": [
    ["nezla", "النزلة", "Nezla", 3008],
    ["tebesbest", "تبسبست", "Tebesbest", 3007],
    ["touggourt", "تقرت", "Touggourt", 3013],
    ["zaouia-el-abidia", "الزاوية العابدية", "Zaouia El Abidia", 3009],
  ],
  // 56
  "56-djanet": [
    ["bordj-el-haouass", "برج الحواس", "Bordj El Haouass", 3305],
    ["djanet", "جانت", "Djanet", 3302],
  ],
  // 57
  "57-djamaa": [
    ["djamaa", "جامعة", "Djamaa", 3928],
    ["mrara", "المرارة", "M'rara", 3922],
    ["sidi-amrane", "سيدي عمران", "Sidi Amrane", 3930],
    ["tenedla", "تندلة", "Tenedla", 3924],
  ],
  "57-el-mghair": [
    ["el-mghair", "المغير", "El M'Ghair", 3927, ["El Meghaier"]],
    ["oum-touyour", "أم الطيور", "Oum Touyour", 3929],
    ["sidi-khelil", "سيدي خليل", "Sidi Khelil", 3923],
    ["still", "سطيل", "Still", 3921],
  ],
  // 58
  "58-el-meniaa": [
    ["el-meniaa", "المنيعة", "El Meniaa", 4702],
    ["hassi-gara", "حاسي القارة", "Hassi Gara", 4712],
  ],
  "58-mansourah": [
    ["hassi-fehal", "حاسي الفحل", "Hassi Fehal", 4711],
  ],
  // 59
  "59-aflou": [
    ["aflou", "أفلو", "Aflou", 319],
    ["sebgag", "سبقاق", "Sebgag", 316],
    ["sidi-bouzid", "سيدي بوزيد", "Sidi Bouzid", 324],
  ],
  "59-brida": [
    ["brida", "بريدة", "Brida", 313],
    ["hadj-mechri", "الحاج مشري", "Hadj Mechri", 315],
    ["taouila", "تاويالة", "Taouila", 317, ["Taouiala"]],
  ],
  "59-el-ghicha": [
    ["el-ghicha", "الغيشة", "El Ghicha", 314],
  ],
  "59-gueltet-sidi-saad": [
    ["ain-sidi-ali", "عين سيدي علي", "Aïn Sidi Ali", 311],
    ["el-beidha", "البيضاء", "El Beidha", 312],
    ["gueltat-sidi-saad", "قلتة سيدي سعد", "Gueltat Sidi Saad", 310],
  ],
  "59-oued-morra": [
    ["oued-mzi", "وادي مزي", "Oued M'Zi", 322],
    ["oued-morra", "وادي مرة", "Oued Morra", 321],
  ],
  // 60
  "60-barika": [
    ["barika", "بريكة", "Barika", 542],
    ["bitam", "بيطام", "Bitam", 514],
    ["mdoukel", "إمدوكل", "M'doukel", 555, ["M Doukal"]],
  ],
  "60-djezzar": [
    ["azil-abedelkader", "عزيل عبد القادر", "Azil Abedelkader", 515],
    ["djezzar", "الجزار", "Djezzar", 543],
    ["ouled-ammar", "أولاد عمار", "Ouled Ammar", 556],
  ],
  "60-seggana": [
    ["seggana", "سقانة", "Seggana", 529],
    ["tilatou", "تيلاطو", "Tilatou", 518],
  ],
  // 61
  "61-djemorah": [
    ["branis", "برانيس", "Branis", 703],
    ["djemorah", "جمورة", "Djemorah", 720],
  ],
  "61-el-kantara": [
    ["ain-zaatout", "عين زعطوط", "Aïn Zaatout", 718],
    ["el-kantara", "القنطرة", "El Kantara", 717],
  ],
  "61-el-outaya": [
    ["el-outaya", "الوطاية", "El Outaya", 719],
  ],
  // 62
  "62-bir-el-ater": [
    ["bir-el-ater", "بئر العاتر", "Bir El Ater", 1202],
    ["el-ogla-el-malha", "العقلة المالحة", "El Ogla El Malha", 1215],
  ],
  "62-negrine": [
    ["ferkane", "فركان", "Ferkane", 1228],
    ["negrine", "نقرين", "Negrine", 1209],
  ],
  // 63
  "63-el-aricha": [
    ["el-aricha", "العريشة", "El Aricha", 1332],
    ["el-gor", "القور", "El Gor", 1310],
  ],
  "63-sidi-djillali": [
    ["el-bouihi", "البويهي", "El Bouihi", 1343, ["Bouihi"]],
    ["sidi-djillali", "سيدي الجيلالي", "Sidi Djillali", 1341],
  ],
  // 64
  "64-hamadia": [
    ["bougara", "بوقرة", "Bougara", 1440],
    ["hamadia", "حمادية", "Hamadia", 1435],
    ["rechaiga", "الرشايقة", "Rechaïga", 1430],
  ],
  "64-ksar-chellala": [
    ["ksar-chellala", "قصر الشلالة", "Ksar Chellala", 1429],
    ["serghine", "سرغين", "Serghine", 1439],
    ["zmalet-el-emir-abdelkader", "زمالة الأمير عبد القادر", "Zmalet El Emir Abdelkader", 1409, ["Zmalet El Emir Abdelkade"]],
  ],
  // 65
  "65-ain-ouessara": [
    ["ain-ouessara", "عين وسارة", "Aïn Ouessara", 1731, ["Ain Oussera"]],
    ["guernini", "قرنيني", "Guernini", 1721],
  ],
  "65-birine": [
    ["benhar", "بنهار", "Benhar", 1732],
    ["birine", "بيرين", "Birine", 1708],
  ],
  "65-had-sahary": [
    ["ain-fekka", "عين فقه", "Aïn Fekka", 1735],
    ["bouira-lahdab", "بويرة الأحداب", "Bouira Lahdab", 1709],
    ["had-sahary", "حد الصحاري", "Had Sahary", 1720],
  ],
  "65-sidi-ladjel": [
    ["el-khemis", "الخميس", "El Khemis", 1711],
    ["hassi-fedoul", "حاسي فدول", "Hassi Fedoul", 1733],
    ["sidi-laadjel", "سيدي لعجال", "Sidi Laadjel", 1719],
  ],
  // 66
  "66-faidh-el-botma": [
    ["amourah", "عمورة", "Amourah", 1734],
    ["faidh-el-botma", "فيض البطمة", "Faïdh El Botma", 1707],
    ["oum-laadham", "أم العظام", "Oum Laadham", 1724],
  ],
  "66-messaad": [
    ["deldoul", "دلدول", "Deldoul", 1729],
    ["guettara", "قطارة", "Guettara", 1718],
    ["messaad", "مسعد", "Messaad", 1717],
    ["sed-rahal", "سد الرحال", "Sed Rahal", 1706],
    ["selmana", "سلمانة", "Selmana", 1722],
  ],
  // 67
  "67-ain-boucif": [
    ["ain-boucif", "عين بوسيف", "Aïn Boucif", 2604],
    ["el-ouinet", "العوينات", "El Ouinet", 2657],
    ["kef-lakhdar", "الكاف الاخضر", "Kef Lakhdar", 2617],
    ["ouled-maaref", "أولاد امعرف", "Ouled Maaref", 2603, ["Ouled Emaaraf"]],
    ["sidi-damed", "سيدي دامد", "Sidi Damed", 2631, ["Sidi Demed"]],
  ],
  "67-aziz": [
    ["aziz", "عزيز", "Aziz", 2632],
    ["derrag", "دراق", "Derrag", 2608],
    ["oum-el-djalil", "أم الجليل", "Oum El Djalil", 2642, ["Oum El Djellil"]],
  ],
  "67-chahbounia": [
    ["bouaiche", "بوعيش", "Bouaïche", 2610],
    ["boughezoul", "بوغزول", "Boughezoul", 2651, ["Boughzoul"]],
    ["chahbounia", "الشهبونية", "Chahbounia", 2638, ["Chabounia"]],
  ],
  "67-chelalet-el-adhaoura": [
    ["ain-ouksir", "عين اقصير", "Aïn Ouksir", 2641],
    ["chelalet-el-adhaoura", "شلالة العذاورة", "Chelalet El Adhaoura", 2618],
    ["cheniguel", "شنيقل", "Cheniguel", 2640],
    ["tafraout", "تفراوت", "Tafraout", 2623],
  ],
  "67-ksar-el-boukhari": [
    ["ksar-el-boukhari", "قصر البخاري", "Ksar El Boukhari", 2635],
    ["mfatha", "مفاتحة", "M'fatha", 2649],
    ["saneg", "السانق", "Saneg", 2664],
  ],
  "67-ouled-antar": [
    ["boghar", "بوغار", "Boghar", 2625],
    ["ouled-antar", "أولاد عنتر", "Ouled Antar", 2658],
    ["ouled-hellal", "أولاد هلال", "Ouled Hellal", 2622],
  ],
  // 68
  "68-ain-el-melh": [
    ["ain-el-melh", "عين الملح", "Aïn El Melh", 2841],
    ["ain-errich", "عين الريش", "Aïn Errich", 2844, ["Ain Rich"]],
    ["ain-fares", "عين فارس", "Aïn Fares", 2837],
    ["bir-foda", "بئر فضة", "Bir Foda", 2836],
    ["sidi-mhamed", "سيدي امحمد", "Sidi M'hamed", 2838],
  ],
  "68-ben-srour": [
    ["ben-srour", "بن سرور", "Ben Srour", 2824],
    ["mohamed-boudiaf", "محمد بوضياف", "Mohamed Boudiaf", 2834],
    ["ouled-slimane", "أولاد سليمان", "Ouled Slimane", 2825],
    ["zarzour", "زرزور", "Zarzour", 2833],
  ],
  "68-bou-saada": [
    ["bou-saada", "بوسعادة", "Bou Saada", 2820],
    ["el-hamel", "الهامل", "El Hamel", 2827],
    ["oultem", "ولتام", "Oultem", 2846, ["Oulteme"]],
  ],
  "68-djebel-messaad": [
    ["djebel-messaad", "جبل مساعد", "Djebel Messaad", 2847],
    ["slim", "سليم", "Slim", 2843],
  ],
  "68-khoubana": [
    ["el-houamed", "الحوامد", "El Houamed", 2826],
    ["khoubana", "خبانة", "Khoubana", 2807],
    ["mcif", "مسيف", "M'Cif", 2808],
  ],
  "68-medjedel": [
    ["medjedel", "امجدل", "Medjedel", 2842],
    ["menaa", "مناعة", "Menaâ", 2839],
  ],
  "68-ouled-sidi-brahim": [
    ["benzouh", "بن زوه", "Benzouh", 2835],
    ["ouled-sidi-brahim", "أولاد سيدي ابراهيم", "Ouled Sidi Brahim", 2821],
  ],
  "68-sidi-ameur": [
    ["sidi-ameur", "سيدي عامر", "Sidi Ameur", 2822],
    ["tamsa", "تامسة", "Tamsa", 2823],
  ],
  // 69
  "69-boussemghoun": [
    ["boussemghoun", "بوسمغون", "Boussemghoun", 0],
  ],
  "69-chellala": [
    ["chellala", "شلالة", "Chellala", 3214],
    ["el-mehara", "المحرة", "El Mehara", 3219],
  ],
  "69-el-abiodh-sidi-cheikh": [
    ["ain-el-orak", "عين العراك", "Aïn El Orak", 0],
    ["arbaouat", "اربوات", "Arbaouat", 3209],
    ["el-abiodh-sidi-cheikh", "الأبيض سيدي الشيخ", "El Abiodh Sidi Cheikh", 0, ["Labiodh Sidi Cheikh"]],
    ["el-bnoud", "البنود", "El Bnoud", 3216],
  ],
};
