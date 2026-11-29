import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "locations.json");

const locations = JSON.parse(fs.readFileSync(filePath, "utf8"));

const newLocations = [
  // =========================
  // GOA
  // =========================
  ["Sanguem", "Goa"],
  ["Sanguem Market", "Goa"],
  ["Sanvordem–Curchorem trade belt", "Goa"],
  ["Kushavati", "Goa"],
  ["Dharbandora", "Goa"],
  ["Dharbandora town centre", "Goa"],
  ["Usgao–Dharbandora corridor", "Goa"],
  ["Quepem", "Goa"],
  ["Curchorem", "Goa"],
  ["Curchorem Market", "Goa"],
  ["Curchorem railway area", "Goa"],
  ["Mollem / Goa–Karnataka corridor", "Goa"],
  ["Tiswadi", "Goa"],
  ["Panaji", "Goa"],
  ["Patto / EDC Complex", "Goa"],
  ["Panjim Market", "Goa"],
  ["Kadamba Bus Stand area", "Goa"],
  ["Santa Inez", "Goa"],
  ["Bardez", "Goa"],
  ["Mapusa", "Goa"],
  ["Mapusa Municipal Market", "Goa"],
  ["Mapusa Industrial Estate", "Goa"],
  ["Thivim Industrial Estate", "Goa"],
  ["Karaswada", "Goa"],
  ["Calangute–Candolim belt", "Goa"],
  ["Pernem", "Goa"],
  ["Pernem Market", "Goa"],
  ["Mopa Airport influence area", "Goa"],
  ["Tuem Industrial Estate", "Goa"],
  ["Morjim–Ashwem belt", "Goa"],
  ["Bicholim", "Goa"],
  ["Bicholim Industrial Estate", "Goa"],
  ["Bicholim Market", "Goa"],
  ["Mayem", "Goa"],
  ["Sattari", "Goa"],
  ["Valpoi", "Goa"],
  ["Valpoi Market", "Goa"],
  ["Honda Industrial Estate", "Goa"],
  ["Poriem", "Goa"],
  ["Salcete", "Goa"],
  ["Margao", "Goa"],
  ["Margao Municipal Market", "Goa"],
  ["Madgaon Railway Station area", "Goa"],
  ["Margao Industrial Estate", "Goa"],
  ["Aquem", "Goa"],
  ["Colva Road commercial belt", "Goa"],
  ["Mormugao", "Goa"],
  ["Vasco da Gama", "Goa"],
  ["Mormugao Port area", "Goa"],
  ["Sancoale Industrial Estate", "Goa"],
  ["Verna Industrial Estate", "Goa"],
  ["Dabolim Airport area", "Goa"],
  ["Vasco Market", "Goa"],
  ["Chicalim / Zuarinagar belt", "Goa"],
  ["Ponda", "Goa"],
  ["Kundaim Industrial Estate", "Goa"],
  ["Bethora Industrial Estate", "Goa"],
  ["Marcaim Industrial Estate", "Goa"],
  ["Ponda Market", "Goa"],
  ["Farmagudi", "Goa"],
  ["Kakoda Industrial Estate", "Goa"],
  ["Quepem Market", "Goa"],
  ["Cuncolim Industrial Estate", "Goa"],
  ["Cuncolim Market", "Goa"],
  ["Canacona", "Goa"],
  ["Chaudi / Canacona", "Goa"],
  ["Canacona Market", "Goa"],
  ["Palolem–Agonda belt", "Goa"],
  ["Canacona Industrial Estate", "Goa"],

  // =========================
  // RAJASTHAN
  // =========================
  ["Ajmer", "Rajasthan"],
  ["Kishangarh", "Rajasthan"],
  ["Kishangarh Marble Industrial Area", "Rajasthan"],
  ["Parbatpura Industrial Area", "Rajasthan"],
  ["Makhupura Industrial Area", "Rajasthan"],
  ["Beawar", "Rajasthan"],
  ["Beawar Industrial Area", "Rajasthan"],
  ["Alwar", "Rajasthan"],
  ["Balotra", "Rajasthan"],
  ["Balotra Textile Industrial Area", "Rajasthan"],
  ["Jasol", "Rajasthan"],
  ["Jasol Textile / Handicraft Cluster", "Rajasthan"],
  ["Pachpadra", "Rajasthan"],
  ["Banswara", "Rajasthan"],
  ["Banswara Industrial Area", "Rajasthan"],
  ["Kushalgarh", "Rajasthan"],
  ["Baran", "Rajasthan"],
  ["Baran Industrial Area", "Rajasthan"],
  ["Anta", "Rajasthan"],
  ["Barmer", "Rajasthan"],
  ["Barmer Industrial Area", "Rajasthan"],
  ["Bharatpur", "Rajasthan"],
  ["Brij Industrial Area", "Rajasthan"],
  ["Bhilwara", "Rajasthan"],
  ["Bhilwara Industrial Area", "Rajasthan"],
  ["Textile Park, Rupaheli", "Rajasthan"],
  ["Gulabpura", "Rajasthan"],
  ["Bikaner", "Rajasthan"],
  ["Bichhwal Industrial Area", "Rajasthan"],
  ["Karni Industrial Area", "Rajasthan"],
  ["Ceramic Park, Gajner", "Rajasthan"],
  ["Napasar", "Rajasthan"],
  ["Bundi", "Rajasthan"],
  ["Keshoraipatan", "Rajasthan"],
  ["Chittorgarh", "Rajasthan"],
  ["Chanderiya Industrial Area", "Rajasthan"],
  ["Nimbahera", "Rajasthan"],
  ["Nimbahera Cement Industrial Belt", "Rajasthan"],
  ["Churu", "Rajasthan"],
  ["Sujangarh", "Rajasthan"],
  ["Dausa", "Rajasthan"],
  ["Dausa Industrial Area", "Rajasthan"],
  ["Bandikui", "Rajasthan"],
  ["Didwana", "Rajasthan"],
  ["Didwana Industrial Area", "Rajasthan"],
  ["Deeg", "Rajasthan"],
  ["Dholpur", "Rajasthan"],
  ["Dholpur Industrial Area", "Rajasthan"],
  ["Bari", "Rajasthan"],
  ["Dungarpur", "Rajasthan"],
  ["Sagwara", "Rajasthan"],
  ["Hanumangarh", "Rajasthan"],
  ["Nohar", "Rajasthan"],
  ["Jaipur", "Rajasthan"],
  ["Sitapura Industrial Area / EPIP", "Rajasthan"],
  ["Vishwakarma Industrial Area (VKI)", "Rajasthan"],
  ["Malviya Industrial Area", "Rajasthan"],
  ["Mansarovar Industrial Area", "Rajasthan"],
  ["Bagru", "Rajasthan"],
  ["Johari Bazaar", "Rajasthan"],
  ["Bapu Bazaar", "Rajasthan"],
  ["Kishanpole Bazaar", "Rajasthan"],
  ["Transport Nagar", "Rajasthan"],
  ["Chomu", "Rajasthan"],
  ["Jalore", "Rajasthan"],
  ["Jalore Industrial Area", "Rajasthan"],
  ["Bhinmal", "Rajasthan"],
  ["Jaisalmer", "Rajasthan"],
  ["Pokaran", "Rajasthan"],
  ["Jhalawar", "Rajasthan"],
  ["Mama Bhanja Industrial Area", "Rajasthan"],
  ["Bhawani Mandi", "Rajasthan"],
  ["Jhunjhunu", "Rajasthan"],
  ["Jhunjhunu Industrial Area", "Rajasthan"],
  ["Chirawa", "Rajasthan"],
  ["Jodhpur", "Rajasthan"],
  ["Boranada Industrial Area", "Rajasthan"],
  ["Basni Industrial Area", "Rajasthan"],
  ["Mandore Industrial Area", "Rajasthan"],
  ["Sangariya Industrial Area", "Rajasthan"],
  ["Osian", "Rajasthan"],
  ["Karauli", "Rajasthan"],
  ["Karauli Industrial Area", "Rajasthan"],
  ["Hindaun City", "Rajasthan"],
  ["Khairthal", "Rajasthan"],
  ["Bhiwadi", "Rajasthan"],
  ["Bhiwadi Industrial Area", "Rajasthan"],
  ["Khushkhera Industrial Area", "Rajasthan"],
  ["Tapukara", "Rajasthan"],
  ["Tapukara Industrial Area", "Rajasthan"],
  ["Tijara", "Rajasthan"],
  ["Kota", "Rajasthan"],
  ["Indraprastha Industrial Area", "Rajasthan"],
  ["Ranpur Industrial Area", "Rajasthan"],
  ["Stone Park, Gundi Fatehpur", "Rajasthan"],
  ["Ramganj Mandi", "Rajasthan"],
  ["Kotputli", "Rajasthan"],
  ["Kotputli Industrial Area", "Rajasthan"],
  ["Neemrana", "Rajasthan"],
  ["Neemrana Industrial Area", "Rajasthan"],
  ["Ghiloth Industrial Area", "Rajasthan"],
  ["Shahjahanpur Industrial Area", "Rajasthan"],
  ["Behror", "Rajasthan"],
  ["Nagaur", "Rajasthan"],
  ["Makrana Marble Cluster", "Rajasthan"],
  ["Nagaur Industrial Area", "Rajasthan"],
  ["Merta City", "Rajasthan"],
  ["Pali", "Rajasthan"],
  ["Pali Industrial Area", "Rajasthan"],
  ["Sojat", "Rajasthan"],
  ["Phalodi", "Rajasthan"],
  ["Phalodi Industrial Area", "Rajasthan"],
  ["Pratapgarh", "Rajasthan"],
  ["Pratapgarh Industrial Area", "Rajasthan"],
  ["Chhoti Sadri", "Rajasthan"],
  ["Rajsamand", "Rajasthan"],
  ["Rajsamand Marble Industrial Belt", "Rajasthan"],
  ["Nathdwara", "Rajasthan"],
  ["Salumbar", "Rajasthan"],
  ["Sawai Madhopur", "Rajasthan"],
  ["Kherda Industrial Area", "Rajasthan"],
  ["Gangapur City", "Rajasthan"],
  ["Sikar", "Rajasthan"],
  ["Sikar Industrial Area", "Rajasthan"],
  ["Fatehpur", "Rajasthan"],
  ["Sirohi", "Rajasthan"],
  ["Abu Road", "Rajasthan"],
  ["Abu Road Industrial Area", "Rajasthan"],
  ["Pindwara", "Rajasthan"],
  ["Sri Ganganagar", "Rajasthan"],
  ["Udyog Vihar Industrial Area", "Rajasthan"],
  ["Anupgarh", "Rajasthan"],
  ["Tonk", "Rajasthan"],
  ["Tonk Industrial Area", "Rajasthan"],
  ["Deoli", "Rajasthan"],
  ["Udaipur", "Rajasthan"],
  ["Madri Industrial Area", "Rajasthan"],
  ["Mewar Industrial Area", "Rajasthan"],
  ["Bhamashah / Kaladwas Industrial Area", "Rajasthan"],
  ["Sukher Marble Market", "Rajasthan"],
  ["Fatehnagar", "Rajasthan"],

  // =========================
  // DELHI
  // =========================
  ["Delhi", "Delhi"],
  ["Jangpura", "Delhi"],
  ["Kalkaji", "Delhi"],
  ["Badarpur", "Delhi"],
  ["Sadar Bazar", "Delhi"],
  ["Chandni Chowk", "Delhi"],
  ["Burari", "Delhi"],
  ["Adarsh Nagar", "Delhi"],
  ["Badli", "Delhi"],
  ["Delhi Cantt", "Delhi"],
  ["New Delhi", "Delhi"],
  ["Patel Nagar", "Delhi"],
  ["Karol Bagh", "Delhi"],
  ["Shakur Basti", "Delhi"],
  ["Shalimar Bagh", "Delhi"],
  ["Model Town", "Delhi"],
  ["Najafgarh", "Delhi"],
  ["Matiala", "Delhi"],
  ["Dwarka", "Delhi"],
  ["Bijwasan", "Delhi"],
  ["Mundka", "Delhi"],
  ["Narela", "Delhi"],
  ["Bawana", "Delhi"],
  ["Kirari", "Delhi"],
  ["Nangloi Jat", "Delhi"],
  ["Rohini", "Delhi"],
  ["Karawal Nagar", "Delhi"],
  ["Gokalpur", "Delhi"],
  ["Yamuna Vihar", "Delhi"],
  ["Shahdara", "Delhi"],
  ["Gandhi Nagar", "Delhi"],
  ["Vishwas Nagar", "Delhi"],
  ["Patparganj", "Delhi"],
  ["Chhatarpur", "Delhi"],
  ["Malviya Nagar", "Delhi"],
  ["Deoli", "Delhi"],
  ["Mehrauli", "Delhi"],
  ["Vikaspuri", "Delhi"],
  ["Janakpuri", "Delhi"],
  ["Rajouri Garden", "Delhi"],
  ["Khari Baoli", "Delhi"],
  ["Bhagirath Palace", "Delhi"],
  ["Kashmere Gate", "Delhi"],
  ["Karol Bagh Market", "Delhi"],
  ["Connaught Place", "Delhi"],
  ["Paharganj", "Delhi"],
  ["Azadpur Mandi", "Delhi"],
  ["Wazirpur Industrial Area", "Delhi"],
  ["Lawrence Road Industrial Area", "Delhi"],
  ["Narela Industrial Area", "Delhi"],
  ["Bawana Industrial Area", "Delhi"],
  ["Mundka Industrial Area", "Delhi"],
  ["Nangloi", "Delhi"],
  ["Gandhi Nagar Market", "Delhi"],
  ["Seelampur", "Delhi"],
  ["Ghazipur Fruit & Vegetable Market", "Delhi"],
  ["Patparganj Industrial Area", "Delhi"],
  ["Mayur Vihar", "Delhi"],
  ["Laxmi Nagar", "Delhi"],
  ["Okhla Industrial Area Phase I", "Delhi"],
  ["Okhla Industrial Area Phase II", "Delhi"],
  ["Okhla Industrial Area Phase III", "Delhi"],
  ["Nehru Place", "Delhi"],
  ["Kalkaji Market", "Delhi"],
  ["Jasola District Centre", "Delhi"],
  ["Saket District Centre", "Delhi"],
  ["Hauz Khas", "Delhi"],
  ["Green Park", "Delhi"],
  ["Dwarka Sub-City", "Delhi"],
  ["Kapashera", "Delhi"],
  ["Mundhela Kalan", "Delhi"],
  ["Kirti Nagar Furniture Market", "Delhi"],
  ["Moti Nagar Industrial Area", "Delhi"],
  ["Naraina Industrial Area Phase I", "Delhi"],
  ["Naraina Industrial Area Phase II", "Delhi"],
  ["Mayapuri Industrial Area", "Delhi"],
  ["Tilak Nagar", "Delhi"],
  ["Janakpuri District Centre", "Delhi"],
  ["Uttam Nagar", "Delhi"],
  ["Rajouri Garden Market", "Delhi"],
  ["Inter-district / citywide", "Delhi"],

  // =========================
  // UTTARAKHAND
  // =========================
  ["Almora", "Uttarakhand"],
  ["Ranikhet", "Uttarakhand"],
  ["Dwarahat", "Uttarakhand"],
  ["Bhikiyasain", "Uttarakhand"],
  ["Chaukhutia", "Uttarakhand"],
  ["Sult", "Uttarakhand"],
  ["Syalde", "Uttarakhand"],
  ["Jainti", "Uttarakhand"],
  ["Lamgara", "Uttarakhand"],
  ["Dhaulchina", "Uttarakhand"],
  ["Someshwar", "Uttarakhand"],
  ["Bhanoli", "Uttarakhand"],
  ["Jalali", "Uttarakhand"],
  ["Dhyari", "Uttarakhand"],
  ["Bagwalipokhar", "Uttarakhand"],
  ["Bageshwar", "Uttarakhand"],
  ["Garur", "Uttarakhand"],
  ["Kanda", "Uttarakhand"],
  ["Kapkot", "Uttarakhand"],
  ["Dug-Nakuri", "Uttarakhand"],
  ["Shama", "Uttarakhand"],
  ["Bageshwar Town", "Uttarakhand"],
  ["Chamoli", "Uttarakhand"],
  ["Joshimath", "Uttarakhand"],
  ["Karnaprayag", "Uttarakhand"],
  ["Gairsain", "Uttarakhand"],
  ["Tharali", "Uttarakhand"],
  ["Pokhari", "Uttarakhand"],
  ["Ghat", "Uttarakhand"],
  ["Jilasu", "Uttarakhand"],
  ["Adibadri", "Uttarakhand"],
  ["Nandanagar", "Uttarakhand"],
  ["Badrinath", "Uttarakhand"],
  ["Gopeshwar", "Uttarakhand"],
  ["Champawat", "Uttarakhand"],
  ["Lohaghat", "Uttarakhand"],
  ["Pati", "Uttarakhand"],
  ["Purnagiri", "Uttarakhand"],
  ["Barakot", "Uttarakhand"],
  ["Manch", "Uttarakhand"],
  ["Pulla Gumdesh", "Uttarakhand"],
  ["Champawat Town", "Uttarakhand"],
  ["Dehradun", "Uttarakhand"],
  ["Rishikesh", "Uttarakhand"],
  ["Vikasnagar", "Uttarakhand"],
  ["Doiwala", "Uttarakhand"],
  ["Chakrata", "Uttarakhand"],
  ["Kalsi", "Uttarakhand"],
  ["Tyuni", "Uttarakhand"],
  ["Mussoorie", "Uttarakhand"],
  ["Selaqui", "Uttarakhand"],
  ["Patel Nagar", "Uttarakhand"],
  ["Dehradun City", "Uttarakhand"],
  ["Selaqui Industrial Area", "Uttarakhand"],
  ["Patel Nagar Industrial Area", "Uttarakhand"],
  ["Haridwar", "Uttarakhand"],
  ["Roorkee", "Uttarakhand"],
  ["Laksar", "Uttarakhand"],
  ["Bhagwanpur", "Uttarakhand"],
  ["Narsan", "Uttarakhand"],
  ["Laldhang", "Uttarakhand"],
  ["SIDCUL Integrated Industrial Estate", "Uttarakhand"],
  ["Roorkee Industrial Area", "Uttarakhand"],
  ["Haridwar Main Market", "Uttarakhand"],
  ["Bhagwanpur Industrial Area", "Uttarakhand"],
  ["Nainital", "Uttarakhand"],
  ["Haldwani", "Uttarakhand"],
  ["Ramnagar", "Uttarakhand"],
  ["Kaladhungi", "Uttarakhand"],
  ["Dhari", "Uttarakhand"],
  ["Betalghat", "Uttarakhand"],
  ["Lalkuan", "Uttarakhand"],
  ["Kosya Kutauli", "Uttarakhand"],
  ["Haldwani Mandi", "Uttarakhand"],
  ["Lalkuan Industrial / Logistics Area", "Uttarakhand"],
  ["Nainital Mall Road", "Uttarakhand"],
  ["Pauri Garhwal", "Uttarakhand"],
  ["Pauri", "Uttarakhand"],
  ["Kotdwar", "Uttarakhand"],
  ["Srinagar", "Uttarakhand"],
  ["Lansdowne", "Uttarakhand"],
  ["Thalisain", "Uttarakhand"],
  ["Dhumakot", "Uttarakhand"],
  ["Chakisain", "Uttarakhand"],
  ["Jakhanikhal", "Uttarakhand"],
  ["Birokhal", "Uttarakhand"],
  ["Rikhnikhal", "Uttarakhand"],
  ["Satpuli", "Uttarakhand"],
  ["Pauri Town", "Uttarakhand"],
  ["Srinagar Garhwal", "Uttarakhand"],
  ["Pithoragarh", "Uttarakhand"],
  ["Dharchula", "Uttarakhand"],
  ["Didihat", "Uttarakhand"],
  ["Gangolihat", "Uttarakhand"],
  ["Berinag", "Uttarakhand"],
  ["Munsiyari", "Uttarakhand"],
  ["Kanalichhina", "Uttarakhand"],
  ["Thal", "Uttarakhand"],
  ["Pithoragarh Town", "Uttarakhand"],
  ["Rudraprayag", "Uttarakhand"],
  ["Ukhimath", "Uttarakhand"],
  ["Jakholi", "Uttarakhand"],
  ["Guptkashi", "Uttarakhand"],
  ["Rudraprayag Town", "Uttarakhand"],
  ["Tehri Garhwal", "Uttarakhand"],
  ["Tehri", "Uttarakhand"],
  ["Narendranagar", "Uttarakhand"],
  ["Devprayag", "Uttarakhand"],
  ["Pratapnagar", "Uttarakhand"],
  ["Ghansali", "Uttarakhand"],
  ["Dhanaulti", "Uttarakhand"],
  ["Jakhnidhar", "Uttarakhand"],
  ["Kirtinagar", "Uttarakhand"],
  ["Gaja", "Uttarakhand"],
  ["Balganga", "Uttarakhand"],
  ["New Tehri", "Uttarakhand"],
  ["Udham Singh Nagar", "Uttarakhand"],
  ["Rudrapur", "Uttarakhand"],
  ["Kashipur", "Uttarakhand"],
  ["Khatima", "Uttarakhand"],
  ["Sitarganj", "Uttarakhand"],
  ["Bazpur", "Uttarakhand"],
  ["Jaspur", "Uttarakhand"],
  ["Gadarpur", "Uttarakhand"],
  ["Nanakmatta", "Uttarakhand"],
  ["Pantnagar Industrial Estate", "Uttarakhand"],
  ["Rudrapur SIDCUL", "Uttarakhand"],
  ["Kashipur Industrial Area", "Uttarakhand"],
  ["Uttarkashi", "Uttarakhand"],
  ["Bhatwari", "Uttarakhand"],
  ["Dunda", "Uttarakhand"],
  ["Chinyalisaur", "Uttarakhand"],
  ["Purola", "Uttarakhand"],
  ["Mori", "Uttarakhand"],
  ["Barkot", "Uttarakhand"],
  ["Joshiyara", "Uttarakhand"],
  ["Dhauntari", "Uttarakhand"],
  ["Sankari", "Uttarakhand"],
  ["Barnigad", "Uttarakhand"],
  ["Uttarkashi Town", "Uttarakhand"]
];

function slugify(value) {
  return value
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

const existingKeys = new Set(
  locations.map((item) => {
    const name = String(item.name || "").trim().toLowerCase();
    const state = String(item.state || "").trim().toLowerCase();
    return `${state}|${name}`;
  })
);

const existingSlugs = new Set(
  locations.map((item) => String(item.slug || "").trim().toLowerCase())
);

let added = 0;
let skipped = 0;

for (const [name, state] of newLocations) {
  const cleanName = String(name).trim();
  const cleanState = String(state).trim();

  if (!cleanName || !cleanState) {
    skipped++;
    continue;
  }

  const key = `${cleanState.toLowerCase()}|${cleanName.toLowerCase()}`;

  if (existingKeys.has(key)) {
    skipped++;
    continue;
  }

  let baseSlug = `${slugify(cleanName)}-transport`;
  let slug = baseSlug;
  let counter = 2;

  while (existingSlugs.has(slug.toLowerCase())) {
    slug = `${slugify(cleanName)}-${counter}-transport`;
    counter++;
  }

  locations.push({
    name: cleanName,
    slug,
    state: cleanState
  });

  existingKeys.add(key);
  existingSlugs.add(slug.toLowerCase());

  added++;
}

fs.writeFileSync(
  filePath,
  JSON.stringify(locations, null, 2) + "\n",
  "utf8"
);

const stateCounts = {};

for (const item of locations) {
  const state = String(item.state || "").trim();

  if (
    ["Goa", "Rajasthan", "Delhi", "Uttarakhand"].includes(state)
  ) {
    stateCounts[state] = (stateCounts[state] || 0) + 1;
  }
}

console.log("");
console.log("======================================");
console.log("   FOUR STATES IMPORT COMPLETE");
console.log("======================================");
console.log(`Previous locations: ${locations.length - added}`);
console.log(`New locations added: ${added}`);
console.log(`Duplicates skipped: ${skipped}`);
console.log(`Total locations now: ${locations.length}`);
console.log("");
console.log(`Goa: ${stateCounts["Goa"] || 0}`);
console.log(`Rajasthan: ${stateCounts["Rajasthan"] || 0}`);
console.log(`Delhi: ${stateCounts["Delhi"] || 0}`);
console.log(`Uttarakhand: ${stateCounts["Uttarakhand"] || 0}`);
console.log("");
console.log("======================================");