// Content for the brand service pages.
// Facts (model names, technology names, purification types) were checked against
// each brand's official website in December 2026. All wording is our own; nothing
// is copied from the manufacturers' sites. We are an independent service provider,
// not any brand's own service centre.

export interface BrandModel {
  name: string;
  image: string;
  note: string;
}

export interface BrandFaq {
  q: string;
  a: string;
}

export interface Brand {
  slug: string;
  name: string;
  /** Tailwind gradient stops used for accents on this brand's page. */
  accent: { from: string; to: string; text: string; soft: string };
  logo: string;
  intro: string;
  about: string[];
  technologies: { title: string; text: string }[];
  models: BrandModel[];
  /** Other current and older ranges we service, listed as text only. */
  otherModels: string[];
  problems: string[];
  faqs: BrandFaq[];
}

const img = (file: string) => `/brands/${file}`;

export const VISIT_FEE = 299;
export const PHONE = "+917676096406";
export const PHONE_DISPLAY = "+91 76760 96406";
export const WHATSAPP_URL = "https://wa.me/+917676096406";

export const serviceAreas = [
  "Koramangala",
  "Whitefield",
  "Indiranagar",
  "HSR Layout",
  "Electronic City",
  "Marathahalli",
  "BTM Layout",
  "Jayanagar",
  "JP Nagar",
  "Hebbal",
  "Yelahanka",
  "Rajajinagar",
  "Malleshwaram",
  "Banashankari",
  "Bellandur",
  "Sarjapur Road",
];

export const commonServices = [
  {
    title: "Installation & Uninstallation",
    text: "Wall, counter or under-sink mounting, inlet and drain connection, first flush and a TDS check of the output water.",
  },
  {
    title: "Repair & Diagnosis",
    text: "No water, leaks, noise, error lights, low flow or bad taste traced to the faulty part before any work starts.",
  },
  {
    title: "Filter & Membrane Change",
    text: "Sediment, carbon, copper, mineral and alkaline cartridges, RO membrane and UV lamp replaced to suit your water.",
  },
  {
    title: "General Service",
    text: "Cleaning of the storage tank and housings, pressure and flow check, and a TDS reading before and after.",
  },
  {
    title: "Annual Maintenance (AMC)",
    text: "Scheduled service visits with filter changes included, so you are not paying for each visit separately.",
  },
  {
    title: "Relocation",
    text: "Safe removal, transport advice and reinstallation of your purifier when you move house or kitchen.",
  },
];

export const brands: Brand[] = [
  {
    slug: "kent-ro-service",
    name: "Kent",
    accent: { from: "from-sky-600", to: "to-blue-700", text: "text-sky-700", soft: "bg-sky-50" },
    logo: img("kent-logo.svg"),
    intro:
      "Doorstep repair, filter change, installation and AMC for Kent RO, UV, alkaline and copper water purifiers across Bangalore.",
    about: [
      "Kent purifiers are made by Kent RO Systems, a company founded by Dr. Mahesh Gupta, and are among the most common purifiers in Indian kitchens. The range covers RO, UV and UF purifiers, alkaline and copper models, non-electric gravity purifiers and even hydrogen-water makers.",
      "Top Kent models stack several stages in one unit, for example RO, UF and inline UV with alkaline, copper and TDS control. Each stage wears at its own pace, so our technicians test every one instead of simply swapping all the filters.",
    ],
    technologies: [
      { title: "RO + UF + inline UV", text: "Three purification stages working together. We check the membrane, the UF cartridge and the UV lamp on every visit." },
      { title: "TDS control", text: "Keeps some natural minerals in the water. We re-adjust it after a membrane change so the taste stays right." },
      { title: "Alkaline & copper stages", text: "Found on models like Sapphire. These cartridges run out over time and are replaced separately." },
      { title: "IoT smart models", text: "Sapphire IoT and Grand IoT track filter life in an app. We reset the counters after a filter change." },
    ],
    models: [
      { name: "Kent Supreme IoT", image: img("kent-supreme-iot.jpg"), note: "Smart RO with app tracking" },
      { name: "Kent Ace IoT", image: img("kent-ace-iot.jpg"), note: "Wall-mount RO + UV" },
      { name: "Kent Supreme Plus Neo", image: img("kent-supreme-plus-neo.jpg"), note: "Mineral RO with TDS control" },
    ],
    otherModels: ["Sapphire", "Sapphire IoT", "Grand Plus", "Grand IoT", "Maxx Plus UV", "Maxx Alkaline", "Gold (gravity)", "Pearl", "Excell", "Sterling", "Superb", "Pride"],
    problems: [
      "No water or very slow flow from the tap",
      "Water leaking from the base or filter housings",
      "Purifier running continuously and not cutting off",
      "Water tasting salty, flat or smelling odd",
      "Filter-change, error or app alert staying on",
      "Pump making loud noise or vibrating",
    ],
    faqs: [
      {
        q: "How often should Kent filters and the membrane be changed?",
        a: "Pre-filters usually need changing every 6–12 months and the RO membrane every 1–2 years. It depends on your input water TDS and daily use, so we measure before recommending anything.",
      },
      {
        q: "Can you adjust the TDS on my Kent purifier?",
        a: "Yes. Where the model has TDS control, we measure input and output water and set it to a comfortable drinking level.",
      },
      {
        q: "Do you service Kent alkaline, UV-only and gravity purifiers too?",
        a: "Yes. We service Kent RO, UV-only models such as Maxx, alkaline models and Gold gravity purifiers, including cartridge and candle replacement.",
      },
    ],
  },
  {
    slug: "aquaguard-ro-service",
    name: "Aquaguard",
    accent: { from: "from-blue-700", to: "to-indigo-700", text: "text-blue-800", soft: "bg-blue-50" },
    logo: img("aquaguard-logo.webp"),
    intro:
      "Repair, filter replacement, installation and AMC for Aquaguard RO, UV, Active Copper and stainless-steel purifiers across Bangalore.",
    about: [
      "Aquaguard is the water purifier brand of Eureka Forbes, and one of the oldest names in Indian water purification. Today's range includes RO+UV, UV+UF and smart Wi-Fi purifiers, many with 9 to 12 purification stages, stainless-steel tanks and long-life filters.",
      "Most current Aquaguard models add copper and an alkaline boost after purification, and some use a water-saving RO design. These extra stages need the right cartridges, so we confirm your exact model before quoting.",
    ],
    technologies: [
      { title: "Active Copper + Alkaline Boost", text: "Adds copper and raises pH after purification on most Enrich and Aspire models. The cartridge is replaced as it wears out." },
      { title: "Aquasaver RO", text: "A water-saving RO design on Sure Delight Aquasaver models. We check the drain flow and the membrane during service." },
      { title: "2X / 4X long-life filters", text: "Filters built to last longer. Sediment pre-filters and tanks still need regular cleaning to protect them." },
      { title: "Smart, WQI & heavy-metal models", text: "Wi-Fi smart purifiers, water quality indicators and heavy-metal removal stages. We test and reset these on service." },
    ],
    models: [
      { name: "Aquaguard Enrich Glory", image: img("aquaguard-enrich-glory.webp"), note: "RO + UV + UF, copper & alkaline" },
      { name: "Aquaguard Enrich Nexen", image: img("aquaguard-enrich-nexen.webp"), note: "RO + UV, Active Copper" },
      { name: "Aquaguard Sure Delight", image: img("aquaguard-sure-delight.jpg"), note: "RO + UV + UF Aquasaver" },
    ],
    otherModels: ["Enrich Ritz Pro", "Enrich Eon", "Aspire Glow", "Aspire Halo", "Sure Delight UV+UF", "Aura", "Marvel", "Superb", "Ritz", "Designo", "Geneus", "Classic"],
    problems: [
      "Change-filter or service light flashing",
      "No water output even though the tank is empty",
      "Water dripping from the tap or under the unit",
      "UV or water-quality indicator not working",
      "Wi-Fi smart purifier not connecting to the app",
      "Too much water going to the drain",
    ],
    faqs: [
      {
        q: "My Aquaguard has 2X filter life. Does it still need servicing?",
        a: "Yes. Long-life filters last longer, but the sediment pre-filter, tank and taps still need periodic cleaning, and the UV lamp needs checking. Regular service also helps the filters reach their full life.",
      },
      {
        q: "Do you replace Aquaguard Active Copper and alkaline cartridges?",
        a: "Yes. We confirm your exact model, show you the cartridge and its price, and fit it only after you agree.",
      },
      {
        q: "Why is the UV light on my Aquaguard not glowing?",
        a: "It is usually a worn-out UV lamp or a faulty UV choke. We test both and replace only what has failed.",
      },
    ],
  },
  {
    slug: "livpure-ro-service",
    name: "Livpure",
    accent: { from: "from-teal-600", to: "to-cyan-700", text: "text-teal-700", soft: "bg-teal-50" },
    logo: img("livpure-logo.webp"),
    intro:
      "Doorstep repair, filter change, installation and AMC for Livpure RO, copper, alkaline, hot-water and under-sink purifiers across Bangalore.",
    about: [
      "Livpure is an Indian home appliance brand with a wide water purifier range: RO+UV+UF purifiers, copper and alkaline models, Wi-Fi smart purifiers with TDS display, hot-water RO and compact under-sink units.",
      "Livpure also offers UV+UF purifiers meant for low-TDS municipal water, and 2X Power Filter models with longer filter life. Because the range is so varied, we identify your model first and carry the matching cartridges.",
    ],
    technologies: [
      { title: "RO + UV + UF + Copper", text: "Multi-stage purification with copper added afterwards on models like Pep Star Copper, Eterna and Sereno." },
      { title: "Alkaline enhancer & minerals", text: "Raises pH and adds minerals on models such as Eterna Premia and Pep Star Alkaline. Replaced on schedule." },
      { title: "Smart Wi-Fi & TDS display", text: "Models like Lotier show TDS and filter status. We reset these after a filter change." },
      { title: "Hot-water & under-sink RO", text: "Victor Hot and Zinger Copper Hot dispense hot water; Stealth and UTC Neon fit under the counter. We service both." },
    ],
    models: [
      { name: "Livpure Allura", image: img("livpure-allura.jpg"), note: "RO + UV purifier" },
      { name: "Livpure Eterna", image: img("livpure-eterna.jpg"), note: "RO + UV + Copper" },
      { name: "Livpure Pep Star Copper", image: img("livpure-pep-star-copper.jpg"), note: "RO + UV + UF, minerals & copper" },
    ],
    otherModels: ["Phenix", "Phenix+", "Allura Premia", "Sereno", "Sereno Neo", "Eterna Premia", "Lotier Smart", "Victor Hot", "Stealth", "UTC Neon", "Glitz", "Touch UV", "Bolt+", "Zinger"],
    problems: [
      "Purifier not starting or no power",
      "Water flow dropped to a trickle",
      "Leaking from the tank, tap or under-sink unit",
      "Hot-water function not heating",
      "TDS display or indicator lights blinking",
      "Excess reject water going to the drain",
    ],
    faqs: [
      {
        q: "Do you service Livpure rental or subscription purifiers?",
        a: "Purifiers on a brand rental or subscription plan should be serviced by the brand under that plan. We service Livpure purifiers that you own.",
      },
      {
        q: "Can you repair Livpure hot-water purifiers like Victor Hot?",
        a: "Yes. We check the heater, thermostat and safety cut-off along with the regular filter service.",
      },
      {
        q: "Can you fix a Livpure purifier that won't power on?",
        a: "Yes. It is often the power adapter (SMPS), a loose connection or the float switch. We diagnose it on the visit and quote before replacing anything.",
      },
    ],
  },
  {
    slug: "pureit-ro-service",
    name: "Pureit",
    accent: { from: "from-cyan-600", to: "to-sky-700", text: "text-cyan-700", soft: "bg-cyan-50" },
    logo: img("pureit-logo.webp"),
    intro:
      "Repair, filter and germ kill kit replacement, installation and AMC for Pureit RO, Eco, Copper and gravity purifiers across Bangalore.",
    about: [
      "Pureit was first launched in India by Hindustan Unilever and is known for both electric RO purifiers and the non-electric Classic gravity purifier. Its current electric range is grouped into Eco (water-saving) mineral RO models, a Copper range, and Classic RO+UV models.",
      "Most Pureit electric purifiers use RO, UV and MF (micro-filtration) stages, while gravity models rely on a replaceable germ kill kit. We confirm which type you have before quoting, so the right part is fitted.",
    ],
    technologies: [
      { title: "RO + UV + MF", text: "Three-stage purification on most electric models. We check the membrane, UV lamp and micro-filter on service." },
      { title: "Eco water-saving RO", text: "Ultima, Marvella and Copper+ Eco models are built to waste less water. We check the drain line and recovery." },
      { title: "Copper & mineral stages", text: "Copper+ and Mineral models add copper or minerals after purification. Replaced when worn out." },
      { title: "Germ kill kit (gravity)", text: "Classic gravity purifiers stop dispensing when the kit runs out. We fit a new kit and clean the chambers." },
    ],
    models: [
      { name: "Pureit Vital Max", image: img("pureit-vital-max.jpg"), note: "RO + UV purifier" },
      { name: "Pureit Ultima Eco Mineral", image: img("pureit-ultima-eco-mineral.jpg"), note: "RO + UV + MF, water saving" },
      { name: "Pureit Copper Mineral", image: img("pureit-copper-mineral.jpg"), note: "RO + UV + MF with copper" },
    ],
    otherModels: ["Copper+ Eco Mineral", "Marvella Eco Mineral", "Classic Nxt", "Classic G2 Mineral", "Classic (gravity)", "Advanced", "Ultima", "Mineral RO+UV"],
    problems: [
      "Gravity purifier stopped dispensing water",
      "RO purifier showing a filter-kit alert",
      "Slow filling of the storage tank",
      "Leakage from tap or bottom tray",
      "UV lamp not working",
      "Water tasting different after a filter change",
    ],
    faqs: [
      {
        q: "Do you replace the germ kill kit on Pureit gravity purifiers?",
        a: "Yes. We identify your model, fit a compatible kit and clean the transparent and storage chambers during the visit.",
      },
      {
        q: "How often does a Pureit RO filter kit need replacing?",
        a: "Typically every 6–12 months, depending on water quality and use. We check flow and TDS before recommending a change.",
      },
      {
        q: "Do Pureit Eco models need special servicing?",
        a: "They use the same core parts, but the water-saving design means drain flow and membrane health matter more. We check both on every Eco service.",
      },
    ],
  },
  {
    slug: "havells-ro-service",
    name: "Havells",
    accent: { from: "from-red-600", to: "to-rose-700", text: "text-red-700", soft: "bg-red-50" },
    logo: img("havells-logo.webp"),
    intro:
      "Doorstep repair, filter change, installation and AMC for Havells RO, UV, alkaline and stainless-steel purifiers across Bangalore.",
    about: [
      "Havells is a large Indian electrical and appliance company based in the Delhi NCR region. Its water purifier range covers RO, UV and UF combinations, a growing alkaline line-up, and wall, counter-top and floor-standing models.",
      "Several Havells purifiers retain minerals such as calcium and magnesium, and Gracia models use a stainless-steel tank. With electronics like UV, digital displays and filter alerts on board, we check both the filters and the electrical parts.",
    ],
    technologies: [
      { title: "RO, UV & UF combinations", text: "RO+UV, RO+UF and UV+UF variants to suit different water. We test every stage, including the UV system." },
      { title: "Alkaline models", text: "Gracia Alkaline, Ceres, Cretes, Mirak and Delite Kopere add an alkaline stage that needs periodic replacement." },
      { title: "Mineral retention", text: "Many models keep calcium and magnesium in the water. We check the mineral stage during service." },
      { title: "Stainless-steel tank & alerts", text: "Gracia models have a steel tank; many show filter alerts. We clean the tank and reset alerts after service." },
    ],
    models: [
      { name: "Havells Fab Neo", image: img("havells-fab-neo.jpg"), note: "RO + UV purifier" },
      { name: "Havells Gracia Neo Smart 4X", image: img("havells-gracia-neo-smart-4x.jpg"), note: "Smart RO + UV, steel tank" },
      { name: "Havells Carina Neo", image: img("havells-carina-neo.jpg"), note: "RO purifier" },
    ],
    otherModels: ["Aquas Neo", "Aquas Pro 3X", "Aquas Lite", "Fab Lite", "Fab Pro", "Gracia Alkaline", "Ceres Alkaline", "Cretes Alkaline", "Delite Kopere", "Mirak Alkaline", "Carina UV", "Auriga"],
    problems: [
      "Purifier showing an error or filter-alert light",
      "No water after a power cut",
      "Leak from the inlet or drain line",
      "UV indicator not working",
      "Low water flow or slow tank filling",
      "Bad smell from the storage tank",
    ],
    faqs: [
      {
        q: "How often should Havells purifier filters be changed?",
        a: "Usually every 6–12 months for RO and UV purifiers, depending on water quality and use. We test TDS and flow before recommending a change.",
      },
      {
        q: "Do you service Havells alkaline purifiers?",
        a: "Yes. We service the full alkaline range and replace the alkaline cartridge along with other filters when it is due.",
      },
      {
        q: "Do you clean the stainless-steel tank in Havells Gracia purifiers?",
        a: "Yes. Tank cleaning and sanitising are part of our general service visit.",
      },
    ],
  },
  {
    slug: "ao-smith-ro-service",
    name: "A. O. Smith",
    accent: { from: "from-blue-600", to: "to-blue-800", text: "text-blue-700", soft: "bg-blue-50" },
    logo: img("aosmith-logo.webp"),
    intro:
      "Repair, filter and membrane change, installation and AMC for A. O. Smith RO, hot-water, under-counter and UV purifiers across Bangalore.",
    about: [
      "A. O. Smith is a global water technology company known for water heaters and purifiers. Its Indian arm makes purifiers near Bengaluru, and the range covers wall-mount and under-counter RO, UV purifiers and hot-and-ambient models.",
      "A. O. Smith purifiers use a few technologies you won't find elsewhere, such as a side-stream RO membrane and a silver-charged membrane stage. These need the right parts and careful handling, which our technicians are experienced with.",
    ],
    technologies: [
      { title: "Side-stream RO", text: "A patented RO design built to waste less water; ProPlanet models carry a water-saving rating. We check membrane health and recovery." },
      { title: "Silver Charged Membrane (SCMT)", text: "A membrane stage that guards purified water against germs after RO. We check it during service." },
      { title: "Alkaline Min-TECH & copper", text: "Mineral, alkaline and copper-fortified stages on many models. Replaced when worn out." },
      { title: "Hot-water models", text: "ProPlanet P6, P7, P8, Z8, Z9 and Intelli UV+Hot dispense hot water. We test the heater and safety features." },
    ],
    models: [
      { name: "A. O. Smith ProPlanet P8 Pro", image: img("aosmith-proplanet-p8-pro.jpg"), note: "Hot & ambient RO" },
      { name: "A. O. Smith X9", image: img("aosmith-x9.jpg"), note: "Under-counter RO" },
      { name: "A. O. Smith Z2 Pro Vogue", image: img("aosmith-z2-pro-vogue.jpg"), note: "Wall-mount RO" },
    ],
    otherModels: ["Z3", "Z8", "Z9", "U2 Pro", "U2 Pro+", "X2 Neo+", "X5+ Neo", "X6+", "ProPlanet P4 Pro", "ProPlanet P7", "Intelli UV", "Intelli UV Pro", "Intelli UV+Hot"],
    problems: [
      "Hot-water function not working",
      "Purifier beeping or showing a filter alert",
      "Low output even with good water pressure",
      "Leak from the base, tap or under-counter unit",
      "Water tasting flat after a filter change",
      "Excess water draining out",
    ],
    faqs: [
      {
        q: "Can you service A. O. Smith hot-water purifiers?",
        a: "Yes. We check the heating module, thermostat and safety cut-off along with the regular filter service.",
      },
      {
        q: "Do you service A. O. Smith under-counter purifiers like the X9?",
        a: "Yes. We service under-counter and under-sink units, including the faucet, tubing and filters below the counter.",
      },
      {
        q: "How often should A. O. Smith filters be changed?",
        a: "It depends on the model and your water, usually every 6–12 months for filters and longer for the membrane. We test TDS and flow before recommending a change.",
      },
    ],
  },
  {
    slug: "lg-ro-service",
    name: "LG",
    accent: { from: "from-rose-700", to: "to-pink-800", text: "text-rose-800", soft: "bg-rose-50" },
    logo: img("lg-logo.svg"),
    intro:
      "Doorstep repair, filter change, installation and AMC for LG RO, UV and Mineral Booster water purifiers with stainless-steel tanks across Bangalore.",
    about: [
      "LG is a South Korean electronics company, and LG Electronics India sells a range of water purifiers built for Indian water. Most current LG models have an 8-litre stainless-steel storage tank and combine RO with UV, UF and a Mineral Booster stage.",
      "Many LG purifiers also run a UV lamp inside the tank to keep stored water fresh. We check the filters, the in-tank UV, the steel tank and the electronics on every visit.",
    ],
    technologies: [
      { title: "True RO + multi-stage filtration", text: "RO with UV, UF or both, depending on the model. We check the membrane and every cartridge, not just the first filter." },
      { title: "Mineral Booster", text: "A cartridge that adds calcium and magnesium back after RO. It wears out over time and is replaced separately." },
      { title: "Stainless-steel tank & in-tank UV", text: "An airtight steel tank with a UV lamp that runs at intervals to keep stored water fresh. We clean the tank and test the UV." },
      { title: "Digital Sterilizing Care", text: "LG's contactless cleaning of the inner water path on supported models. We check it is working during service." },
    ],
    models: [
      { name: "LG WW184ETB", image: img("lg-ww184etb.jpg"), note: "RO + UV + UF, Mineral Booster" },
      { name: "LG WW176GTBW", image: img("lg-ww176gtbw.jpg"), note: "RO + UV, glass finish, steel tank" },
      { name: "LG WW156RTTB", image: img("lg-ww156rttb.jpg"), note: "RO + UV, Mineral Booster" },
    ],
    otherModels: ["WW151NT", "WW155NTB", "WW146RTLB", "WW146RTLC", "WW156RTTC", "WW136RTNB", "WW141NF", "WW132NF", "WW131NF", "WW180EP", "WW151NP", "WW140NP", "WW130NP"],
    problems: [
      "Replace-filter light staying on",
      "No water or slow filling of the steel tank",
      "In-tank UV indicator not working",
      "Water leaking from the tap or bottom of the unit",
      "Water tasting flat or different after a filter change",
      "Purifier not switching off when the tank is full",
    ],
    faqs: [
      {
        q: "Do you replace the LG Mineral Booster cartridge?",
        a: "Yes. We confirm your exact model, show you the cartridge and its price, and fit it only after you agree.",
      },
      {
        q: "Why is the UV light on my LG purifier not working?",
        a: "It is usually a worn-out UV lamp or a faulty UV board. We test both and replace only the part that has failed.",
      },
      {
        q: "My LG purifier is under LG's warranty or maintenance plan. Should I book you?",
        a: "While your purifier is covered by LG's own warranty or maintenance plan, use that service first. We service LG purifiers that are out of warranty or not on an LG plan.",
      },
    ],
  },
];

export const generalFaqs: BrandFaq[] = [
  {
    q: "How much does a service visit cost?",
    a: `The visit and full inspection cost ₹${VISIT_FEE}. Filters, parts and any repair work are extra, as per our rate card, and are always quoted and agreed before work begins.`,
  },
  {
    q: "Which parts do you use?",
    a: "We use original parts where they are available and good-quality compatible parts otherwise. The technician tells you which one is being fitted and its price before fitting it.",
  },
  {
    q: "How quickly can a technician visit?",
    a: "Same-day visits are often possible in Bangalore, depending on your area and the time you book. We confirm the visit time when you call or message.",
  },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
