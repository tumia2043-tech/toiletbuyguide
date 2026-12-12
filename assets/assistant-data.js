// ToiletBuyGuide — Toilet Assistant knowledge base (client-side only).
// Every answer below is taken from a real page on this site — titles, excerpts,
// headings and facts were copied from the published guides and trust pages.
// The assistant must NEVER invent an answer: if no entry matches, it says the
// information is not available on ToiletBuyGuide yet and suggests the closest
// related article. URLs are site-root-relative; assets/assistant.js resolves
// them for pages in subfolders (samples/).
// HOW TO UPDATE: when a new article is published, add it to `articles` and add
// matching Q&A entries to `faqs`. Prices in answers were checked 12 Dec 2026
// and can change — the assistant always says so.
window.TBG_ASSISTANT = {
  siteName: "ToiletBuyGuide",
  fallback: "This information is not available on ToiletBuyGuide yet. I can only answer from the guides published on this site, so I will not guess. Here are the closest guides we do have:",
  articles: [
    {
      id: "toilet-runs-at-night",
      title: "Why Does My Toilet Run After Flushing at Night",
      category: "Buying Guides",
      url: "why-does-my-toilet-run-after-flushing-at-night",
      excerpt: "Night running or ghost flushing is usually a slow tank leak past the flapper, or a fill valve that never shuts off. Dye and waterline tests separate the causes.",
      keywords: ["toilet runs at night", "ghost flushing", "toilet refills itself", "running toilet causes", "flapper leak", "fill valve wont shut off", "dye test toilet"],
      facts: [
        "Ghost flushing: a slow leak drops the tank level, then the fill valve tops it up in a short refill burst.",
        "Dye test: food coloring in the tank for about 15 minutes; color in the bowl means tank water is leaking past the flapper or flush-valve seal.",
        "Continuous hiss with water spilling into the overflow tube points to float height or a fill valve that will not shut off.",
        "EPA WaterSense: a leaking toilet can waste about 200 gallons of water a day."
      ]
    },
    {
      id: "fix-running-toilet-chain",
      title: "How to Fix a Running Toilet With a Chain",
      category: "Buying Guides",
      url: "how-to-fix-a-running-toilet-with-a-chain",
      excerpt: "Set about 1/2 inch of chain slack, trim the long tail, straighten the pull, then prove the seal with three flushes and a dye test.",
      keywords: ["fix running toilet chain", "toilet chain slack", "adjust toilet chain", "chain too tight", "chain too long", "replace toilet chain"],
      facts: [
        "Target slack: about 1/2 inch, roughly 1 to 2 links of free movement with the flapper closed.",
        "A taut chain holds the flapper off its seat; a long tail can trap underneath it and stop the seal.",
        "Move the clip to the lever-arm hole directly above the flapper so the pull is straight, not sideways.",
        "Confirm the fix with three test flushes and a 15 to 20 minute dye test."
      ]
    },
    {
      id: "bathroom-accessories-no-drilling",
      title: "Best Bathroom Accessories for Small Bathroom Without Drilling",
      category: "Bathroom Accessories",
      url: "best-bathroom-accessories-for-small-bathroom-without-drilling",
      excerpt: "Compare 10 no-drill bathroom accessories for a small bathroom: adhesive, suction, tension, over-door and freestanding picks.",
      keywords: ["bathroom accessories", "without drilling", "no drill", "small bathroom storage", "adhesive shower caddy", "suction caddy", "tension pole", "over toilet storage", "command hooks", "renter bathroom"],
      facts: [
        "Best overall: YASONIC Adhesive Shower Caddy 6 Pack — 304 stainless steel, stated 40 lb maximum, regular price seen $25.99 in late Nov 2026.",
        "Best no-adhesive options: Foukus tension pole caddy, GloTika over-toilet frame and a freestanding toilet paper stand touch no wall finish.",
        "Command Large Bath Hooks hold up to 5 lb each and remove cleanly; $9.67 checked 11 Dec 2026.",
        "Adhesive and suction need smooth glazed tile or glass; they fail on textured tile, grout lines and wallpaper.",
        "Several prices could not be verified on 12 Dec 2026 and are labelled as such in the guide — always check the live Amazon listing."
      ]
    },
    {
      id: "toilet-cleaner-hard-water-rust",
      title: "Best Toilet Bowl Cleaner for Hard Water Stains and Rust Rings",
      category: "Toilet Cleaners",
      url: "best-toilet-bowl-cleaner-for-hard-water-stains-and-rust-rings",
      excerpt: "Compare 10 toilet bowl cleaners for hard water stains and rust rings: acid gels, iron remover, gentler descalers and pumice.",
      keywords: ["toilet bowl cleaner", "hard water stains", "rust rings", "limescale", "zep acidic", "lysol power", "iron out", "pumie", "pumice", "clr", "toilet ring"],
      facts: [
        "Strongest for old scale: Zep Acidic Toilet Bowl Cleaner 32 oz — hydrochloric acid gel; 2-pack seen $11.38 on 11 Dec 2026.",
        "Best weekly gel: Lysol Power 24 oz — 9.5% hydrochloric acid, bleach-free, label states septic safe; 2-pack $4.49 checked 10 Dec 2026.",
        "Bleach does not dissolve mineral or rust rings, and bleach must never be mixed with acidic cleaners — the mix releases chlorine gas.",
        "Iron OUT tank tablets prevent orange rust streaks returning; six tablets seen $7.96 in Nov 2026.",
        "A wet PUMIE pumice stick removes waterline rings on porcelain with no chemicals; 2-pack $9.99 checked 11 Dec 2026.",
        "Prices were checked around 12 Dec 2026 and can change — always check the Amazon page before buying."
      ]
    },
    {
      id: "slim-bidet-under-300",
      title: "Best Slim Elongated Bidet Seat for Small Bathrooms Under $300",
      category: "Bidet Seats",
      url: "best-slim-elongated-bidet-seat-for-small-bathrooms-under-300",
      excerpt: "Compare 8 slim elongated bidet seats under $300 for small bathrooms, with fit notes, pros, cons and installation needs.",
      keywords: ["slim", "elongated", "bidet", "small bathroom", "under 300", "low profile", "thin", "alpha gx wave", "brondell ecoseat", "bio bidet", "bio bidet bb-550", "bio bidet bb-300", "kohler purewash", "kohler puretide", "american standard aquawash", "child lock"],
      facts: [
        "Best electric feature set under $300: Alpha GX Wave Elongated — $289 sale / $299 list, hybrid heating, dryer, LED night light.",
        "Best value electric: Bio Bidet Bliss BB-550 Elongated — $219, warm water wash, heated seat, warm-air dryer, night light.",
        "Best no-outlet slim seat: Brondell EcoSeat S101 Elongated — $89.99, thin profile, dual nozzles, adjustable pressure.",
        "Slimmest budget picks: Bio Bidet Slim Zero Elongated — $79, under 3 in tall; Bio Bidet BB-300 Elongated — $79, 2.7 in tall.",
        "Other picks in the guide: Bio Bidet Bliss BB-550 ($219, heated seat), Brondell EcoSeat S101 ($89.99), Bio Bidet Slim Zero ($79), Bio Bidet BB-300 ($79, Child Lock), Kohler PureWash M300 ($124.99), American Standard AquaWash Slim ($149.99), Kohler Puretide K-5724 ($154).",
        "Prices were checked 12 December 2026 and can change — always check the Amazon page before buying.",
        "Electric models need a GFCI outlet and a water connection; non-electric models need only the water line and usually wash with ambient-temperature water."
      ]
    },
    {
      id: "choose-bidet-size",
      title: "How to Choose Bidet Seat Size for Elongated Toilet",
      category: "Buying Guides",
      url: "how-to-choose-bidet-seat-size-for-elongated-toilet",
      excerpt: "Choose the right elongated bidet seat size by bowl length, bolt spacing, rear clearance, width and controls.",
      keywords: ["size", "elongated", "bidet seat size", "choose", "fit", "bowl", "bolt spacing", "rear clearance", "round", "width", "controls", "small bathroom", "electric", "non-electric"],
      facts: [
        "Check three fit numbers: bolt holes to the front of the bowl, bolt-hole spacing, and rear clearance.",
        "Many toilets use bolt spacing around 5.5 inches, but do not assume — some seats need an exact spacing.",
        "Electric bidet seats need space behind the bolt holes for the rear housing; compact one-piece and French-curve toilets can reject seats that fit a standard two-piece toilet.",
        "A round bidet seat can sometimes be bolted to an elongated toilet, but it usually leaves part of the bowl exposed — match elongated seats to elongated bowls.",
        "Side-arm controls add width and can feel crowded beside a vanity or wall; a wireless remote usually gives a cleaner, slimmer outline.",
        "Electric: warm water, heated seat and dryer options, but needs a GFCI outlet within cord reach. Non-electric: slimmer and simpler, no outlet, but water temperature depends on the supply line."
      ]
    },
    {
      id: "measure-elongated",
      title: "How to Measure Elongated Toilet Seat for Bidet Installation",
      category: "Buying Guides",
      url: "how-to-measure-elongated-toilet-seat-for-bidet-installation",
      excerpt: "Step-by-step measurements for elongated bidet installation: bolt holes, bowl length, rear clearance, width, water and power.",
      keywords: ["measure", "measuring", "elongated", "installation", "install", "bolt holes", "bowl length", "rear clearance", "tape measure", "spacing", "width", "water", "power", "tools"],
      facts: [
        "You only need a tape measure. Measuring first prevents the most common return: a seat that bolts on but overhangs, sits too short, hits the tank, or leaves no room for its rear housing.",
        "Step 1: confirm the bowl is elongated — elongated bowls are oval and longer front-to-back; round bowls are more circular. Do not rely only on the old seat shape.",
        "Step 2: measure from the centre line between the two seat bolt holes to the front outside edge of the porcelain, and write the number down exactly.",
        "Step 3: measure bolt-hole spacing. Step 4: measure rear clearance. Step 5: check width and side clearance. Step 6: check water and power — water shutoff valve accessible, GFCI outlet within reach for electric models.",
        "Compare every number with the bidet manufacturer's fit diagram, not only the product's total length."
      ]
    },
    {
      id: "portable-camping-toilet",
      title: "Best Portable Camping Toilet for Car Camping",
      category: "Buying Guides",
      url: "best-portable-camping-toilet-for-car-camping",
      excerpt: "Compare 8 portable camping toilets for car camping — Thetford, Dometic, Cleanwaste and Reliance — tank sizes, seat height, weight and flush type.",
      keywords: ["portable", "camping", "car camping", "folding", "cassette", "bucket", "composting", "suv", "types", "thetford", "dometic", "porta potti", "cleanwaste", "reliance", "best"],
      facts: [
        "Four main types: folding toilets (fold flat, use waste bags, suit compact SUVs and weekend trips), cassette toilets (closest to a home toilet, with a flush and sealed holding tank), bucket toilets, and composting and separating toilets.",
        "Folding toilets are best when storage space matters most. Cassette toilets take more space and must be emptied at a suitable dump point or toilet."
      ]
    },
    {
      id: "compact-suv-toilet",
      title: "Best Portable Toilet for Compact SUV Storage",
      category: "Buying Guides",
      url: "best-portable-toilet-for-compact-suv-storage",
      excerpt: "What to look for when cargo space is tight: folded size, weight, seat height and waste bags.",
      keywords: ["compact suv", "storage", "suv", "portable", "folded size", "weight", "seat height", "cargo"],
      facts: [
        "Check the folded thickness, length and width against the space behind or under your seats.",
        "Do not rely only on the headline weight capacity; check seat size, leg design and user reviews for stability on uneven ground."
      ]
    },
    {
      id: "privacy-tent",
      title: "Best Privacy Tent for Camping Toilet",
      category: "Buying Guides",
      url: "best-privacy-tent-for-camping-toilet",
      excerpt: "Compare 8 privacy tents for a camping toilet — WolfWise, Vidalido, PZT, Wakeman and KingCamp — height, footprint, fabric and setup.",
      keywords: ["privacy tent", "tent", "shower tent", "ventilation", "height", "setup", "camping", "wolfwise", "vidalido", "kingcamp", "best"],
      facts: [
        "Choose enough floor space for the toilet and your feet, plus headroom to stand and change clothes.",
        "Mesh vents reduce condensation and odour. A large door makes night-time use easier, while a second room keeps clothes dry during showers."
      ]
    },
    {
      id: "car-camping-setup",
      title: "Car Camping Bathroom Setup for Beginners",
      category: "Buying Guides",
      url: "car-camping-bathroom-setup-for-beginners",
      excerpt: "Build a simple, private and clean camp bathroom with a toilet, privacy tent and accessories.",
      keywords: ["car camping", "setup", "beginners", "bathroom setup", "camp bathroom", "placement"],
      facts: [
        "Set up on level ground, away from cooking and sleeping areas, and follow local rules for waste disposal. Never dump waste where it is not allowed.",
        "Match the toilet to your vehicle space, trip length and disposal options first."
      ]
    },
    {
      id: "folding-vs-cassette",
      title: "Folding vs Cassette Camping Toilet: Which Should You Buy?",
      category: "Buying Guides",
      url: "folding-vs-cassette-camping-toilet",
      excerpt: "Compare storage, comfort, odour control, cleaning and cost before choosing a camping toilet.",
      keywords: ["folding", "cassette", "versus", "vs", "compare", "comparison", "storage", "comfort", "odour", "cleaning", "cost"],
      facts: [
        "Folding toilets pack flat and are easier to store in a crowded SUV. Cassette toilets need dedicated floor or cargo space.",
        "A cassette toilet usually feels more like home and seals waste in a tank. A folding toilet depends on good bags, gel and prompt disposal."
      ]
    },
    {
      id: "soft-close-toilet-seat-wont-loosen",
      title: "Best Soft Close Elongated Toilet Seat That Wont Loosen",
      category: "Toilet Seats",
      url: "best-soft-close-elongated-toilet-seat-that-wont-loosen",
      excerpt: "Compare 10 soft close elongated toilet seats that will not loosen, with Stay-Tite fastening, verified prices and fit notes.",
      keywords: ["soft close", "toilet seat", "elongated", "wont loosen", "will not loosen", "stay-tite", "sta-tite", "loose toilet seat", "wobbly seat", "tighten toilet seat", "bemis affinity", "bemis ashland", "bemis 7300slec", "kohler cachet", "mayfair cassel", "mayfair caswell", "nextstep2"],
      facts: [
        "Best overall: Bemis Affinity 1200E4 000, solid plastic elongated seat with Stay-Tite fastening and Whisper Close hinge, last seen $71.74 on Amazon and out of stock new at our last check (price checked 12 December 2026).",
        "Best value: Mayfair Cassel 1847SLOW 000, enameled wood elongated seat with Stay-Tite and Whisper Close — Amazon showed no featured offers at our last check; other sellers list it around $35–$45 (price checked 12 December 2026).",
        "Cheapest verified price: Bemis 7300SLEC 000, $28.00 (price checked 12 December 2026). The Kohler Cachet ReadyLatch 4636-RL-0, $33.99, is the only top-mount seat in the guide; it tightens from above the bowl.",
        "Stay-Tite nuts tighten from under the bowl and snap off at the correct torque, so the seat cannot be over-tightened or left loose.",
        "Bemis does not sell replacement hinges on their own, so a broken slow-close hinge usually means replacing the whole seat.",
        "Standard bolt spacing is about 5.5 inches center-to-center; elongated bowls need an elongated seat, about 18.5 inches long."
      ]
    },
    {
      id: "compact-toilet-low-water",
      title: "Best Compact Toilet for Small Bathroom with Low Water Usage",
      category: "Best Toilets",
      url: "best-compact-toilet-for-small-bathroom-with-low-water-usage",
      excerpt: "Compare 10 compact toilets for small bathrooms that use 1.28 GPF or less, with verified prices, dimensions, rough-in and MaP flush scores.",
      keywords: ["compact", "compact toilet", "small bathroom", "low water", "water usage", "1.28", "gpf", "rough-in", "round", "toto aquia", "toto drake", "deervalley", "cadet 3", "compact cadet 3", "cimarron", "santa rosa", "gerber viper", "casta diva", "map score"],
      facts: [
        "Best overall: TOTO Aquia IV MS446124CEMFGN, compact elongated, dual flush 0.9/1.28 GPF, $693.60 (price checked 12 December 2026).",
        "Lowest water use: 0.9 GPF light flush on the two dual-flush models (TOTO Aquia IV and Casta Diva CD-T003). No 0.8 GPF model in this guide is sold on Amazon.",
        "Shortest projection: DeerValley DV-1F52807, 23.5 inches deep, 1.28 GPF single flush, $258.00 (price checked 12 December 2026).",
        "Best budget one-piece: Casta Diva CD-T003, 24.5 inches deep, dual flush 0.9/1.28 GPF, MaP 1000 g — Amazon showed no fixed price at our 12 December 2026 check.",
        "All 10 picks use 1.28 GPF or less and need a standard 12-inch rough-in. Prices can change — check the retailer before buying."
      ]
    },
    {
      id: "dispose-waste",
      title: "How to Dispose of Camping Toilet Waste Safely",
      category: "Buying Guides",
      url: "how-to-dispose-of-camping-toilet-waste-safely",
      excerpt: "Safe, responsible disposal for bag toilets, cassette tanks and composting toilets.",
      keywords: ["dispose", "disposal", "waste", "empty", "dump", "bag", "cassette tank", "composting", "safe"],
      facts: [
        "Bag toilets: seal the bag, place it in a second bag if needed, and dispose of it only where local rules allow. Carry waste out when required.",
        "Cassette toilets: empty tanks only at a dump station or suitable toilet. Rinse carefully and wash your hands afterwards.",
        "Never dump waste where it is not allowed."
      ]
    }
  ],
  faqs: [
    {
      keywords: ["toilet runs at night", "ghost flushing", "toilet flushes itself", "why does my toilet run"],
      answer: "Night running is usually ghost flushing: water leaks slowly past the flapper or flush-valve seal, the tank level drops, and the fill valve briefly tops it up. A fill valve that will not shut off, a float set too high, or a misplaced refill tube can do the same. Run a 15-minute dye test and watch the overflow tube to separate the causes before replacing parts.",
      links: ["toilet-runs-at-night", "fix-running-toilet-chain"]
    },
    {
      keywords: ["how to fix running toilet chain", "toilet chain adjustment", "chain slack toilet"],
      answer: "Set about 1/2 inch of slack (1 to 2 links) with the flapper closed, move the clip to the hole directly above the flapper, and trim any long tail that can trap underneath. Replace a rusty chain with stainless steel. Prove the fix with three flushes and a dye test.",
      links: ["fix-running-toilet-chain", "toilet-runs-at-night"]
    },
    {
      keywords: ["bathroom accessories without drilling", "no drill bathroom storage", "renter bathroom storage", "adhesive shower caddy"],
      answer: "Our guide compares 10 no-drill accessories for a small bathroom. Best overall: YASONIC Adhesive Shower Caddy 6 Pack (304 stainless steel, stated 40 lb maximum). For strict leases, the Foukus tension pole, GloTika over-toilet frame and freestanding paper stand touch no wall finish. Command Large Bath Hooks ($9.67 checked 11 Dec 2026) remove cleanly. Adhesive and suction need smooth tile or glass. Prices can change — check Amazon before buying.",
      links: ["bathroom-accessories-no-drilling"]
    },
    {
      keywords: ["toilet bowl cleaner hard water", "rust ring toilet", "remove limescale toilet", "best toilet cleaner stains"],
      answer: "Match the cleaner to the stain: white crust is limescale and orange streaks are rust, and both need acid or pumice — bleach does not dissolve mineral rings. Strongest: Zep Acidic gel. Best weekly gel: Lysol Power ($4.49 for a 2-pack checked 10 Dec 2026). Iron OUT tablets prevent rust returning, and a wet PUMIE stick removes rings with no chemicals. Never mix bleach with acidic cleaners. Prices can change — check Amazon before buying.",
      links: ["toilet-cleaner-hard-water-rust"]
    },
    {
      keywords: ["loose toilet seat", "toilet seat wont stay tight", "toilet seat keeps loosening", "wobbly toilet seat", "stay-tite", "sta-tite"],
      answer: "Our guide compares 10 soft close elongated toilet seats that will not loosen (prices checked 12 December 2026 — they can change). Best overall: Bemis Affinity 1200E4 000, last seen $71.74 on Amazon and out of stock new at our last check, with Stay-Tite nuts that tighten from under the bowl and snap off at the correct torque. Best value: Mayfair Cassel 1847SLOW 000 — Amazon showed no featured offers at our last check; other sellers list it around $35–$45. Cheapest verified price: Bemis 7300SLEC 000, $28.00. The Kohler Cachet ReadyLatch, $33.99, is the only top-mount seat — it tightens from above the bowl.",
      links: ["soft-close-toilet-seat-wont-loosen"]
    },
    {
      keywords: ["how to tighten toilet seat", "tighten loose toilet seat", "toilet seat hinge broken", "replace toilet seat hinge"],
      answer: "Reach under the bowl and turn the nuts clockwise until snug, tightening both sides evenly. Stay-Tite nuts snap off at the correct torque, so stop when they feel firmly snug — forcing them further can crack the seat. If the slow-close hinge itself breaks, you normally need a new seat: Bemis does not sell replacement hinges on their own.",
      links: ["soft-close-toilet-seat-wont-loosen"]
    },
    {
      keywords: ["compact toilet", "best compact", "small bathroom toilet", "low water", "water usage", "1.28 gpf", "best toilet"],
      answer: "Our guide compares 10 compact toilets for small bathrooms that use 1.28 GPF or less (prices checked 12 December 2026 — they can change). Best overall: TOTO Aquia IV, $693.60. Lowest water use: the 0.9 GPF light flush on the two dual-flush models (Aquia IV and Casta Diva) — no 0.8 GPF pick in this guide is sold on Amazon anymore. Shortest projection: DeerValley DV-1F52807, 23.5 inches deep, $258.00. Best budget one-piece: Casta Diva CD-T003, MaP 1000 g — Amazon showed no fixed price at our last check. All 10 need a standard 12-inch rough-in.",
      links: ["compact-toilet-low-water"]
    },
    {
      keywords: ["rough-in", "rough in", "12 inch", "measure toilet", "how deep", "projection", "will it fit"],
      answer: "Measure the rough-in first: from the finished wall to the centre of the drain flange. Almost every compact toilet in our guide needs a standard 12-inch rough-in. Then measure the projection from the wall to where the front of the bowl will sit, and check the door swing and the 15 inches of clear space needed from the centre of the bowl to each side wall. The shortest pick in our guide, the DeerValley DV-1F52807, is 23.5 inches deep; the longest, the TOTO Entrada, is 28-5/8 inches deep.",
      links: ["compact-toilet-low-water"]
    },
    {
      keywords: ["size", "elongated", "choose", "fit", "which size", "what size"],
      answer: "Choose an elongated model and confirm three fit numbers against your toilet: bolt holes to the front of the bowl, bolt-hole spacing (many toilets are around 5.5 inches, but do not assume), and rear clearance. Electric seats also need space behind the bolt holes for the rear housing — compact one-piece and French-curve toilets can reject seats that fit a standard two-piece toilet. In a small bathroom, rear height, side-control width, cord position and tank clearance matter as much as overall length.",
      links: ["choose-bidet-size", "measure-elongated"]
    },
    {
      keywords: ["measure", "measuring", "how to measure", "tape measure", "bowl length", "bolt holes"],
      answer: "You only need a tape measure. First confirm the bowl is elongated (oval, longer front-to-back). Then measure from the centre line between the two seat bolt holes to the front outside edge of the porcelain and write it down exactly. Next measure bolt-hole spacing, rear clearance, width and side clearance, and check water and power — the shutoff valve should be accessible and an electric model needs a GFCI outlet within reach. Compare every number with the bidet manufacturer's fit diagram, not only the product's total length.",
      links: ["measure-elongated", "choose-bidet-size"]
    },
    {
      keywords: ["best slim", "slim", "under 300", "under $300", "small bathroom", "best bidet"],
      answer: "Our guide compares 8 slim elongated bidet seats under $300 (prices checked 12 December 2026 — they can change). Best electric feature set: Alpha GX Wave, $289 sale / $299 list. Best value electric: Bio Bidet Bliss BB-550, $219, with warm water, a heated seat and a dryer. Best no-outlet slim seat: Brondell EcoSeat S101, $89.99. Slimmest budget picks: Bio Bidet Slim Zero and BB-300, both $79. Rear height, side-control width, tank clearance and outlet position decide whether a seat feels compact or crowded.",
      links: ["slim-bidet-under-300", "choose-bidet-size"]
    },
    {
      keywords: ["electric", "non-electric", "non electric", "electric or", "gfci", "outlet", "power"],
      answer: "Electric bidet seats offer warm water, a heated seat and dryer options, but need a GFCI-protected outlet within cord reach — do not use an extension cord as a permanent solution. Non-electric seats are slimmer and simpler, need only the water line, but usually wash with ambient-temperature water. If your bathroom has no outlet near the toilet, a non-electric seat like the Brondell EcoSeat S101 ($89.99) or Bio Bidet Slim Zero ($79) is the simpler choice. Prices were checked 12 December 2026 and can change.",
      links: ["slim-bidet-under-300", "choose-bidet-size"]
    },
    {
      keywords: ["round", "round seat", "round toilet", "elongated or round"],
      answer: "Elongated bowls are longer and more oval than round bowls. A round bidet seat can sometimes be bolted to an elongated toilet, but it usually leaves part of the bowl exposed, reduces sitting space and looks unfinished. For a proper fit, match an elongated seat to an elongated bowl.",
      links: ["choose-bidet-size", "measure-elongated"]
    },
    {
      keywords: ["bolt spacing", "spacing", "5.5"],
      answer: "Many toilets use bolt spacing around 5.5 inches, but do not assume yours does — some bidet seats allow a range, while others need an exact spacing. Measure your own toilet and filter products by that requirement first.",
      links: ["measure-elongated", "choose-bidet-size"]
    },
    {
      keywords: ["rear clearance", "rear", "tank clearance", "french curve", "one-piece", "one piece"],
      answer: "Electric bidet seats need space behind the bolt holes for the rear housing. Compact one-piece and French-curve toilets can reject seats that fit a standard two-piece toilet, so check rear clearance before ordering — in a small bathroom a slim rear profile can matter more than extra wash features.",
      links: ["choose-bidet-size", "measure-elongated"]
    },
    {
      keywords: ["cheapest", "cheap", "budget", "lowest price", "under 100", "under $100"],
      answer: "The cheapest slim elongated picks in our guide are the Bio Bidet Slim Zero and Bio Bidet BB-300, both $79 at check time (12 December 2026). Both are non-electric, so they need only a water line and wash with ambient-temperature water. The next step up is the Brondell EcoSeat S101 at $89.99. Prices can change — check Amazon before buying.",
      links: ["slim-bidet-under-300"]
    },
    {
      keywords: ["heated seat", "warm water", "dryer", "heated"],
      answer: "For a heated seat on a budget, the Bio Bidet Bliss BB-550 is $219 with a warm water wash, a heated seat and a warm-air dryer — electric, low-profile, and under $300 at check time (12 December 2026). It needs a GFCI outlet and a water connection. (The Bemis Renew, which our earlier version listed at $199, is not sold on Amazon, so it is no longer in the guide.)",
      links: ["slim-bidet-under-300"]
    },
    {
      keywords: ["no outlet", "without outlet", "no electricity", "no power"],
      answer: "Without an outlet near the toilet, choose a non-electric bidet seat — it needs only the water line. Our best no-outlet slim pick is the Brondell EcoSeat S101 at $89.99 (thin profile, dual nozzles, adjustable pressure). The slimmest budget options are the Bio Bidet Slim Zero and BB-300 at $79. Prices were checked 12 December 2026 and can change.",
      links: ["slim-bidet-under-300", "choose-bidet-size"]
    },
    {
      keywords: ["how do you test", "how we test", "methodology", "testing", "review process", "hands-on", "tested"],
      answer: "Every guide follows the same six steps: define the question and its constraints; gather the specifications that decide fit and performance; check the manual for installation requirements; read buyer feedback for recurring problems; compare like with like; and recheck prices and availability before publishing. Most recommendations are research-based — manufacturer specifications, manuals and buyer-feedback patterns. ToiletBuyGuide does not claim hands-on testing unless a guide clearly says a product was physically tested.",
      links: ["how-we-test"]
    },
    {
      keywords: ["affiliate", "commission", "earn", "amazon", "associates", "disclosure"],
      answer: "ToiletBuyGuide may earn a commission when you buy through a link on this site, at no extra cost to you — and that commission never decides what we recommend. The product links in our guides are Amazon affiliate links (Associates tag toiletbuyguide-20). Prices were checked 12 December 2026 and can change — always check the live Amazon price before you buy.",
      links: ["affiliate-disclosure"]
    },
    {
      keywords: ["emma rose", "author", "who writes", "who is emma", "editor"],
      answer: "Emma Rose is the author and editor of ToiletBuyGuide. Her work is research and editing, not sales: she reads manufacturer specification sheets, installation manuals and measurement guides, checks fit and compatibility first (bowl shape, bolt spacing, rear clearance, rough-in size, water and electrical requirements), and reads buyer feedback for patterns rather than star ratings. She is responsible for the accuracy of what the guides claim.",
      links: ["author"]
    },
    {
      keywords: ["about", "what is toiletbuyguide", "what is this site", "who are you"],
      answer: "ToiletBuyGuide is a small, independent, research-based buying-guide website for bathrooms. It covers toilets, bidet seats, toilet seats, bathroom accessories and toilet cleaners, and every guide explains the product properly, shows the measurements and requirements that decide whether it will fit, and says plainly who it suits and who should skip it.",
      links: ["about"]
    },
    {
      keywords: ["categories", "what do you cover", "topics", "what guides"],
      answer: "The site covers six categories: Best Toilets, Bidet Seats, Toilet Seats, Bathroom Accessories, Toilet Cleaners and Buying Guides. So far guides have been published in Best Toilets, Bidet Seats, Toilet Seats and Buying Guides — Bathroom Accessories and Toilet Cleaners open as soon as their first guide is published.",
      links: ["buying-guides", "bidet-seats"]
    },
    {
      keywords: ["portable", "camping toilet", "car camping", "best portable"],
      answer: "There are four main types of portable camping toilet: folding toilets (fold flat, use waste bags, best when storage space matters most), cassette toilets (closest to a home toilet, with a flush and sealed holding tank), bucket toilets, and composting and separating toilets. Cassette toilets take more space and must be emptied at a suitable dump point or toilet.",
      links: ["portable-camping-toilet", "folding-vs-cassette"]
    },
    {
      keywords: ["folding vs cassette", "folding or cassette", "cassette vs folding"],
      answer: "Folding toilets pack flat and are easier to store in a crowded SUV, but depend on good bags, gel and prompt disposal. Cassette toilets usually feel more like home and seal waste in a tank, but need dedicated floor or cargo space and must be emptied at a dump station or suitable toilet.",
      links: ["folding-vs-cassette", "portable-camping-toilet"]
    },
    {
      keywords: ["compact suv", "suv storage", "small suv", "cargo space"],
      answer: "When cargo space is tight, check the folded thickness, length and width against the space behind or under your seats. Also check seat size, leg design and user reviews for stability on uneven ground — do not rely only on the headline weight capacity.",
      links: ["compact-suv-toilet", "portable-camping-toilet"]
    },
    {
      keywords: ["privacy tent", "tent", "shower tent"],
      answer: "Choose a privacy tent with enough floor space for the toilet and your feet, plus headroom to stand and change clothes. Mesh vents reduce condensation and odour, a large door makes night-time use easier, and a second room keeps clothes dry during showers.",
      links: ["privacy-tent", "car-camping-setup"]
    },
    {
      keywords: ["car camping setup", "camping bathroom", "beginner", "camp bathroom"],
      answer: "A simple camp bathroom needs a toilet, a privacy tent and accessories. Set up on level ground, away from cooking and sleeping areas, and follow local rules for waste disposal — never dump waste where it is not allowed. Match the toilet to your vehicle space, trip length and disposal options first.",
      links: ["car-camping-setup", "privacy-tent"]
    },
    {
      keywords: ["dispose", "disposal", "waste", "empty", "dump station"],
      answer: "For bag toilets: seal the bag, place it in a second bag if needed, and dispose of it only where local rules allow — carry waste out when required. For cassette toilets: empty tanks only at a dump station or suitable toilet, rinse carefully and wash your hands afterwards. Never dump waste where it is not allowed.",
      links: ["dispose-waste", "car-camping-setup"]
    },
    {
      keywords: ["install", "installation", "fit", "will it fit", "does it fit"],
      answer: "Measure first: confirm the bowl shape, measure bolt holes to the front of the bowl, bolt-hole spacing, rear clearance, and width and side clearance. Check the water shutoff valve is accessible, and for electric models that a GFCI outlet is within reach. Compare every number with the bidet manufacturer's fit diagram before ordering.",
      links: ["measure-elongated", "choose-bidet-size"]
    },
    {
      keywords: ["price", "prices", "cost", "accurate", "up to date"],
      answer: "Prices in our guides were checked before publishing (the bidet guide's prices were checked 12 December 2026) and can change at any time. Always check the Amazon page for the current price before buying.",
      links: ["slim-bidet-under-300"]
    },
    {
      keywords: ["correction", "mistake", "wrong", "error", "report", "contact"],
      answer: "If you spot an error, you can report it through the Contact page. When we find an error or an outdated detail, we update the guide — and if a recommendation changes, we say so.",
      links: ["contact"]
    },
    {
      keywords: ["editorial", "policy", "independent", "biased", "sponsored"],
      answer: "Our guides must be useful before they are persuasive. We check specifications against manufacturer and retailer information (the manufacturer's specification sheet or manual is the source of truth when they disagree), we do not repeat marketing claims as facts, and a guide that tells you who should not buy a product is doing its job. Affiliate commissions never decide rankings.",
      links: ["editorial-policy"]
    },
    {
      keywords: ["toilet seat", "toilet seats", "soft close", "raised seat"],
      answer: "ToiletBuyGuide covers toilet seats — the Best Soft Close Elongated Toilet Seat That Wont Loosen guide compares 10 soft-close elongated seats that will not loosen, with Stay-Tite fastening. The bidet-seat size and measurement guides also cover bowl shape and bolt spacing for any seat.",
      links: ["choose-bidet-size", "measure-elongated"]
    },
    {
      keywords: ["cleaner", "clean", "cleaning", "septic"],
      answer: "ToiletBuyGuide covers toilet cleaners, including what works on hard-water stains and limescale and what is safe for septic systems — but no cleaner guide has been published yet. A cleaner that works on a ceramic bowl can damage a septic system or a coloured seat, so always check the label before use.",
      links: ["buying-guides"]
    },
    {
      keywords: ["hello", "hi", "hey", "help", "what can you do"],
      answer: "Hi! I can answer questions using only the guides published on ToiletBuyGuide — bidet seat size and measuring, the best slim bidet seats under $300, camping toilets, waste disposal, and how this site reviews products. Try one of the suggested questions below, or ask me anything about toilets and bidet seats.",
      links: ["buying-guides", "slim-bidet-under-300"]
    }
  ],
  // Pages that are not articles but can be linked from answers.
  pages: {
    "how-we-test": { title: "How We Test & Review Methodology", url: "how-we-test" },
    "affiliate-disclosure": { title: "Affiliate Disclosure", url: "affiliate-disclosure" },
    "about": { title: "About ToiletBuyGuide", url: "about" },
    "author": { title: "Emma Rose — Author", url: "author" },
    "editorial-policy": { title: "Editorial Policy", url: "editorial-policy" },
    "contact": { title: "Contact", url: "contact" },
    "buying-guides": { title: "Buying Guides", url: "buying-guides" },
    "bidet-seats": { title: "Bidet Seats", url: "bidet-seats" }
  },
  suggestedQuestions: [
    "How do I measure my toilet for a bidet?",
    "Best slim bidet seat under $300?",
    "Electric or non-electric bidet seat?",
    "How do you test products?",
    "How do I dispose of camping toilet waste?"
  ]
};
