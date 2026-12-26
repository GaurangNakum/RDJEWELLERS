/* ==========================================================================
   RD JEWELLERS — Brand Identity & Jewellery Catalogue Data (Showcase Only)
   ========================================================================== */

window.RD_CATALOG = {
  brand: {
    name: "R. D. JEWELLERS",
    tagline: "Trust • Purity • Elegance — Gold, Silver & Diamond Jewellery",
    quote: "Because Every Detail Deserves to Shine",
    phone: "+91 9998403173",
    secondaryPhone: "+91 9998403174",
    contacts: [
      { name: "Mihir V. Gadhiya", phone: "+91 9998403173", tel: "9998403173" },
      { name: "Kalpesh R. Rangani", phone: "+91 9998403174", tel: "9998403174" }
    ],
    address: "Shashwat World, The Commercial Space, Shop No. 1, Shiv Bhawani Chowk, Kothariya Main Road, Kothariya, Rajkot - 360004"
  },

  heroSlides: [
    {
      id: "parampara-bridal",
      theme: "dark",
      pill: "Parampara Bridal • 22K BIS 916 Gold",
      title: "Sacred Heritage, Timeless Grace",
      description:
        "Complete 22K gold shadi trousseaus—sculpted temple chokers, layered rani haars, maang tikkas, jhumkas, and kadas crafted for the modern bride.",
      image: "assets/images/hero-parampara-bridal.jpg",
      primaryCta: { label: "Explore Bridal Gold", href: "catalogue.html?occasion=Bridal" },
      secondaryCta: { label: "Custom Bridal Orders", href: "bespoke.html" }
    },
    {
      id: "bridal-gold",
      theme: "dark",
      pill: "22K Gold • BIS 916 Hallmarked",
      title: "Royal Rajwada Bridal Gold",
      description:
        "Hand-carved 22K temple chokers, heirloom haars, and filigree jhumkas sculpted by master goldsmiths for timeless bridal grandeur.",
      image: "assets/images/hero-bridal-gold.jpg",
      primaryCta: { label: "Explore 22K Gold", href: "catalogue.html?metal=gold" },
      secondaryCta: { label: "Explore New & Latest", href: "catalogue.html?filter=latest" }
    },
    {
      id: "certified-diamonds",
      theme: "dark",
      pill: "IGI & GIA Certified • Natural Solitaires",
      title: "Brilliance That Speaks Forever",
      description:
        "EF-VVS natural diamonds set in 18K rose, white, and yellow gold. Every solitaire carries an independent laser-inscribed certification.",
      image: "assets/images/hero-diamond-solitaire.jpg",
      primaryCta: { label: "Explore Certified Diamonds", href: "catalogue.html?metal=diamond" },
      secondaryCta: { label: "Discover Solitaires", href: "catalogue.html?metal=diamond&category=Rings" }
    },
    {
      id: "everyday-silver",
      theme: "light-theme",
      pill: "Pure 925 Sterling Silver • Hypoallergenic",
      title: "Everyday Silver, Effortless Glow",
      description:
        "Featherlight rhodium-plated and 18K rose-gold vermeil 925 silver chains, rings, and hoops crafted for modern daily elegance.",
      image: "assets/images/hero-silver-everyday.jpg",
      primaryCta: { label: "Explore 925 Silver", href: "catalogue.html?metal=silver" },
      secondaryCta: { label: "Explore Men & Kids", href: "mens-kids.html" }
    }
  ],

  categories: [
    { name: "New & Latest", image: "assets/images/prod-gold-rani-haar.jpg", href: "catalogue.html?filter=latest" },
    { name: "Necklaces", image: "assets/images/prod-diamond-necklace.jpg", href: "catalogue.html?category=Necklaces" },
    { name: "Rings", image: "assets/images/prod-gold-ring.jpg", href: "catalogue.html?category=Rings" },
    { name: "Earrings", image: "assets/images/prod-gold-chandbali.jpg", href: "catalogue.html?category=Earrings" },
    { name: "Bangles & Bracelets", image: "assets/images/prod-gold-bridal-kangan.jpg", href: "catalogue.html?category=Bangles%20%26%20Bracelets" },
    { name: "Men's Jewellery", image: "assets/images/prod-mens-gold-kada.jpg", href: "mens-kids.html#mens" },
    { name: "Kids' Jewellery", image: "assets/images/prod-silver-bracelet.jpg", href: "mens-kids.html#kids" },
    { name: "22K Gold", image: "assets/images/poster-gold-collection.jpg", href: "catalogue.html?metal=gold" },
    { name: "925 Silver", image: "assets/images/poster-silver-collection.jpg", href: "catalogue.html?metal=silver" },
    { name: "Certified Diamonds", image: "assets/images/bold-diamond-campaign.jpg", href: "catalogue.html?metal=diamond" },
    { name: "Bridal Gold", image: "assets/images/model-gold-festive.jpg", href: "catalogue.html?occasion=Bridal" }
  ],

  products: [
    {
      id: "rd-gld-001",
      sku: "RDG-NK-9161",
      name: "Maharani Kundan & Filigree 22K Choker",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Necklaces",
      occasion: "Bridal",
      badge: "Bridal",
      image: "assets/images/prod-gold-necklace.jpg",
      modelImage: "assets/images/hero-bridal-gold.jpg",
      modelPosition: "71% 14%",
      weightGrams: "24.80 g",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Heritage Kundan & Granulation",
      finishes: ["22K Yellow Gold", "22K Antique Matte Gold"],
      sizes: ["16 Inches (Choker)", "18 Inches (Adjustable Dori)"],
      description:
        "A showstopping 22K BIS hallmarked heritage choker sculpted with temple-inspired granulation, delicate gold ghungroo drops, and an adjustable silk dori.",
      highlights: [
        "100% BIS 916 HUID Hallmarked 22K Gold",
        "Handcrafted by master goldsmiths with timeless artistry",
        "Balanced collar drape engineered for bridal ceremonies",
        "Available for viewing at R. D. Jewellers Showroom, Rajkot"
      ]
    },
    {
      id: "rd-gld-002",
      sku: "RDG-BG-9162",
      name: "Surya Carved Heritage 22K Kada Pair",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Bangles & Bracelets",
      occasion: "Festive",
      badge: "Signature",
      image: "assets/images/prod-gold-bangle.jpg",
      modelImage: "assets/images/bold-gold-campaign.jpg",
      modelPosition: "center 100%",
      weightGrams: "19.60 g",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Hand-Chiseled Floral Lattice",
      finishes: ["22K Yellow Gold", "22K Dual-Tone Polish"],
      sizes: ["2.2 (54mm)", "2.4 (57mm)", "2.6 (60mm)", "2.8 (63mm)"],
      description:
        "Richly engraved floral-lattice 22K gold kadas featuring a discreet screw-clasp hinge for effortless wear on weddings and festive evenings.",
      highlights: [
        "Matched pair of 22K solid gold kadas",
        "Concealed screw lock for comfortable sizing",
        "BIS HUID stamped with official purity dossier"
      ]
    },
    {
      id: "rd-gld-003",
      sku: "RDG-ER-9163",
      name: "Noor Filigree Bell 22K Gold Jhumkas",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Earrings",
      occasion: "Festive",
      badge: "Heritage",
      image: "assets/images/prod-gold-jhumka.jpg",
      modelImage: "assets/images/model-earrings.jpg",
      modelPosition: "center 18%",
      weightGrams: "9.20 g",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Open-Work Jaali Filigree",
      finishes: ["22K Yellow Gold"],
      sizes: ["Standard Drop (38mm)"],
      description:
        "Lightweight hollow-filigree 22K gold jhumkas crowned with lotus motifs and fine freshwater pearl accents for graceful movement.",
      highlights: [
        "Featherlight comfort-fit post & screw back",
        "Intricate open-work jaali filigree bell",
        "Hand-strung pearl ghungroo border"
      ]
    },
    {
      id: "rd-gld-004",
      sku: "RDG-NK-7504",
      name: "Aanya Minimalist 18K Gold Everyday Chain",
      metal: "gold",
      metalLabel: "Gold",
      purity: "18K BIS 750 Gold",
      category: "Necklaces",
      occasion: "Daily Wear",
      badge: "Classic",
      image: "assets/images/prod-gold-chain.jpg",
      modelImage: "assets/images/bold-gold-campaign.jpg",
      modelPosition: "center 22%",
      weightGrams: "5.40 g",
      certification: "BIS 750 HUID Hallmarked",
      craftStyle: "Diamond-Cut Box Link",
      finishes: ["18K Yellow Gold", "18K Rose Gold"],
      sizes: ["16 Inches", "18 Inches"],
      description:
        "A whisper-fine diamond-cut 18K gold box-link chain crafted to catch natural light effortlessly—styled solo or layered with fine pendants.",
      highlights: [
        "Designed for seamless office-to-occasion wear",
        "Diamond-cut links for luminous everyday shimmer",
        "Precision lobster clasp with 1-inch extender"
      ]
    },
    {
      id: "rd-gld-005",
      sku: "RDG-RG-9165",
      name: "Aarav Sculpted Band 22K Gold Ring",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Rings",
      occasion: "Daily Wear",
      badge: "Modern",
      image: "assets/images/prod-gold-sculpted-band.jpg",
      modelImage: "assets/images/model-gold-band.jpg",
      modelPosition: "center center",
      weightGrams: "4.60 g",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Dome Mirror Polish",
      finishes: ["22K Yellow Gold", "22K Brushed Satin Gold"],
      sizes: ["10", "12", "14", "16", "18", "20"],
      description:
        "Comfort-fit everyday 22K gold band finished with a sculptural high-polish bevel for timeless personal styling.",
      highlights: [
        "Comfort-fit rounded inner band",
        "Unisex timeless silhouette",
        "Custom bespoke sizing available at our showroom"
      ]
    },
    {
      id: "rd-gld-006",
      sku: "RDG-NK-9166",
      name: "Parampara Multi-Strand Pearl & Kundan 22K Rani Haar",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Necklaces",
      occasion: "Bridal",
      badge: "Latest",
      isLatest: true,
      image: "assets/images/prod-gold-rani-haar.jpg",
      modelImage: "assets/images/hero-parampara-bridal.jpg",
      modelPosition: "69% 22%",
      weightGrams: "46.50 g",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Temple & Kundan Multi-Strand",
      finishes: ["22K Antique Gold", "22K Yellow Gold"],
      sizes: ["24 Inches (Adjustable Silk Dori)", "26 Inches (Bridal Long)"],
      description:
        "A regal multi-strand 22K gold bridal rani haar combining hand-knotted basra-finish pearls, uncut kundan medallions, and a sculptural heritage pendant.",
      highlights: [
        "100% BIS 916 HUID Hallmarked 22K Gold",
        "Designed to layer seamlessly beneath bridal chokers",
        "Available for viewing at R. D. Jewellers Showroom, Rajkot"
      ]
    },
    {
      id: "rd-gld-007",
      sku: "RDG-RG-9167",
      name: "Padmavati Kundan & Filigree 22K Bridal Ring",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Rings",
      occasion: "Bridal",
      badge: "Latest",
      isLatest: true,
      image: "assets/images/prod-gold-ring.jpg",
      modelImage: "assets/images/model-gold-bridal-ring.jpg",
      modelPosition: "center center",
      weightGrams: "7.40 g",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Royal Kundan & Rawa Filigree",
      finishes: ["22K Antique Gold", "22K Yellow Gold"],
      sizes: ["10", "12", "14", "16", "Adjustable"],
      description:
        "A statement royal bridal cocktail ring framed by delicate gold rawa granulation, uncut polki-style kundan petals, and subtle meenakari enamel.",
      highlights: [
        "Intricate heritage filigree gallery",
        "Hand-set kundan halo with smooth comfort band",
        "BIS 916 HUID certified purity"
      ]
    },
    {
      id: "rd-gld-008",
      sku: "RDG-ER-9168",
      name: "Noor-e-Jahan Kundan & Pearl 22K Bridal Chandbalis",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Earrings",
      occasion: "Bridal",
      badge: "Latest",
      isLatest: true,
      image: "assets/images/prod-gold-chandbali.jpg",
      modelImage: "assets/images/model-gold-festive.jpg",
      weightGrams: "16.80 g",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Crescent Kundan & Pearl Cluster",
      finishes: ["22K Antique Gold", "22K Yellow Gold"],
      sizes: ["Bridal Drop (52mm)"],
      description:
        "Crescent-shaped 22K gold bridal chandbalis detailed with symmetrical floral kundan leaves and shimmering pearl cluster fringes.",
      highlights: [
        "Balanced ear-post with comfortable support chain loop",
        "Hand-strung pearl ghungroo border",
        "Pairs naturally with Parampara & Maharani necklaces"
      ]
    },
    {
      id: "rd-gld-009",
      sku: "RDG-BG-9169",
      name: "Meenakari & Kundan 22K Bridal Kangan Set",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Bangles & Bracelets",
      occasion: "Bridal",
      badge: "Latest",
      isLatest: true,
      image: "assets/images/prod-gold-bridal-kangan.jpg",
      modelImage: "assets/images/model-gold-bridal-kangan.jpg",
      modelPosition: "center center",
      weightGrams: "38.20 g",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Kundan & Crimson-Emerald Meenakari",
      finishes: ["22K Heritage Gold"],
      sizes: ["2.2 (54mm)", "2.4 (57mm)", "2.6 (60mm)"],
      description:
        "A matched pair of wide bridal 22K gold kangans encrusted with multi-row kundan stones and hand-painted crimson-and-emerald floral meenakari edges.",
      highlights: [
        "Matched bridal pair with concealed screw clasp",
        "Hand-enamelled meenakari rim detailing",
        "BIS 916 HUID certified 22K gold"
      ]
    },

    /* ---- CERTIFIED DIAMOND COLLECTION ---- */
    {
      id: "rd-dia-001",
      sku: "RDD-RG-1801",
      name: "Elysia 0.75ct Solitaire Cathedral Diamond Ring",
      metal: "diamond",
      metalLabel: "Diamond",
      purity: "18K Gold • IGI EF-VVS Diamond",
      category: "Rings",
      occasion: "Bridal",
      badge: "Certified",
      image: "assets/images/prod-diamond-ring.jpg",
      modelImage: "assets/images/model-diamond-solitaire-ring.jpg",
      modelPosition: "center center",
      weightGrams: "3.90 g (0.75 ct)",
      certification: "IGI & BIS 750 Certified",
      craftStyle: "4-Prong Cathedral Solitaire",
      finishes: ["18K White Gold", "18K Rose Gold", "18K Yellow Gold"],
      sizes: ["9", "10", "12", "14", "16"],
      description:
        "An iconic four-prong cathedral solitaire cradling a conflict-free 0.75ct EF-VVS round brilliant diamond, enhanced by micro-pavé gallery sparkle.",
      highlights: [
        "IGI & GIA laser-inscribed natural solitaire",
        "Ideal Hearts & Arrows symmetry cut",
        "Bespoke inner-band monogram engraving available"
      ]
    },
    {
      id: "rd-dia-002",
      sku: "RDD-NK-1802",
      name: "Lumiere Riviere Diamond Halo Necklace",
      metal: "diamond",
      metalLabel: "Diamond",
      purity: "18K Gold • IGI EF-VVS Diamonds",
      category: "Necklaces",
      occasion: "Bridal",
      badge: "Bridal",
      image: "assets/images/prod-diamond-necklace.jpg",
      modelImage: "assets/images/bold-diamond-campaign.jpg",
      weightGrams: "11.40 g (1.45 ct)",
      certification: "IGI Certified Natural Diamonds",
      craftStyle: "Graduated Articulated Riviere",
      finishes: ["18K White Gold", "18K Yellow Gold"],
      sizes: ["16 Inches", "17.5 Inches"],
      description:
        "Graduated brilliance crafted with 48 individually matched natural diamonds set in fluid articulated 18K gold links that rest seamlessly on the collarbone.",
      highlights: [
        "1.45 total carat weight EF-VVS natural diamonds",
        "Double-safety architectural box clasp",
        "Zero-flip articulated link engineering"
      ]
    },
    {
      id: "rd-dia-003",
      sku: "RDD-ER-1803",
      name: "Celeste Halo Diamond Drop Earrings",
      metal: "diamond",
      metalLabel: "Diamond",
      purity: "18K Gold • IGI GH-VS Diamonds",
      category: "Earrings",
      occasion: "Festive",
      badge: "Signature",
      image: "assets/images/prod-diamond-earrings.jpg",
      modelImage: "assets/images/poster-diamond-collection.jpg",
      modelPosition: "center 8%",
      weightGrams: "4.10 g (0.52 ct)",
      certification: "IGI & BIS 750 Certified",
      craftStyle: "Articulated Halo Drop",
      finishes: ["18K White Gold", "18K Rose Gold"],
      sizes: ["24mm Drop"],
      description:
        "Suspended circular diamond halos that catch every flicker of light from evening receptions to milestone celebrations.",
      highlights: [
        "0.52 ct total diamond weight with IGI dossier",
        "Articulated drop for graceful movement",
        "Comfort-balanced pavé huggie lock"
      ]
    },
    {
      id: "rd-dia-004",
      sku: "RDD-BG-1804",
      name: "Astra Flexible Diamond Tennis Bracelet",
      metal: "diamond",
      metalLabel: "Diamond",
      purity: "18K Gold • IGI EF-VVS Diamonds",
      category: "Bangles & Bracelets",
      occasion: "Gifting",
      badge: "Certified",
      image: "assets/images/prod-diamond-bracelet.jpg",
      modelImage: "assets/images/model-bangles.jpg",
      modelPosition: "center center",
      weightGrams: "7.80 g (1.05 ct)",
      certification: "IGI & BIS 750 Certified",
      craftStyle: "Low-Profile Four-Prong Line",
      finishes: ["18K White Gold", "18K Rose Gold", "18K Yellow Gold"],
      sizes: ["6.5 Inches", "7.0 Inches"],
      description:
        "A supple ribbon of round brilliant diamonds set low in smooth four-prong baskets so it never snags on silk or knitwear.",
      highlights: [
        "1.05 ct continuous diamond brilliance",
        "Snag-free low-profile gallery setting",
        "Complimentary prong inspection at our Rajkot showroom"
      ]
    },
    {
      id: "rd-dia-005",
      sku: "RDD-NK-1805",
      name: "Solis Floating Solitaire Diamond Pendant",
      metal: "diamond",
      metalLabel: "Diamond",
      purity: "18K Gold • IGI EF-VVS Diamond",
      category: "Necklaces",
      occasion: "Daily Wear",
      badge: "Signature",
      image: "assets/images/prod-diamond-solitaire-pendant.jpg",
      modelImage: "assets/images/model-necklaces.jpg",
      modelPosition: "center center",
      weightGrams: "2.45 g (0.30 ct)",
      certification: "IGI & BIS 750 Certified",
      craftStyle: "Minimalist Floating Bail",
      finishes: ["18K Rose Gold", "18K White Gold", "18K Yellow Gold"],
      sizes: ["16 Inches", "18 Inches"],
      description:
        "A minimalist floating 0.30ct solitaire pendant suspended on a whisper-fine 18K gold cable chain—made to wear every single day.",
      highlights: [
        "0.30 ct certified natural diamond",
        "Classic milestone heirloom design",
        "Includes official IGI authenticity card"
      ]
    },
    {
      id: "rd-dia-006",
      sku: "RDD-RG-1806",
      name: "Vanya Baguette & Round Diamond Eternity Band",
      metal: "diamond",
      metalLabel: "Diamond",
      purity: "18K Gold • IGI EF-VVS Diamonds",
      category: "Rings",
      occasion: "Festive",
      badge: "Latest",
      isLatest: true,
      image: "assets/images/prod-diamond-eternity-ring.jpg",
      modelImage: "assets/images/model-diamond-eternity-ring.jpg",
      modelPosition: "center center",
      weightGrams: "3.60 g (1.20 ct)",
      certification: "IGI & BIS 750 Certified",
      craftStyle: "Alternating Baguette & Round Pavé",
      finishes: ["18K White Gold", "18K Yellow Gold", "18K Rose Gold"],
      sizes: ["9", "10", "12", "14", "16"],
      description:
        "An architectural full-circle eternity ring alternating emerald-cut baguettes with brilliant round diamonds in low-profile shared prongs.",
      highlights: [
        "1.20 ct natural EF-VVS calibrated diamonds",
        "Smooth inner comfort bevel for stacking or solo wear",
        "Includes official IGI & BIS 750 certification"
      ]
    },

    /* ---- 925 STERLING SILVER COLLECTION ---- */
    {
      id: "rd-slv-001",
      sku: "RDS-NK-9251",
      name: "Amara Rose-Gold Infinity Solitaire Pendant",
      metal: "silver",
      metalLabel: "Silver",
      purity: "925 Sterling Silver • 18K Rose Vermeil",
      category: "Necklaces",
      occasion: "Gifting",
      badge: "Signature",
      image: "assets/images/prod-silver-pendant.jpg",
      modelImage: "assets/images/model-silver-infinity-pendant.jpg",
      modelPosition: "center center",
      weightGrams: "4.20 g",
      certification: "925 Sterling Silver Stamped",
      craftStyle: "18K Rose-Gold Vermeil",
      finishes: ["18K Rose Gold Plated", "Rhodium Silver"],
      sizes: ["16 Inches + 2 Inch Extender"],
      description:
        "Inspired by modern minimalism—an intertwined infinity loop embracing an AAA+ cubic zirconia stone in anti-tarnish 925 sterling silver.",
      highlights: [
        "Hallmarked 925 Sterling Silver with purity stamp",
        "Anti-tarnish e-coating, gentle on sensitive skin",
        "Balanced dainty chain drape for everyday layering"
      ]
    },
    {
      id: "rd-slv-002",
      sku: "RDS-RG-9252",
      name: "Luna Stackable 925 Silver Band Trio",
      metal: "silver",
      metalLabel: "Silver",
      purity: "925 Sterling Silver • Rhodium Finish",
      category: "Rings",
      occasion: "Daily Wear",
      badge: "Modern",
      image: "assets/images/prod-silver-ring.jpg",
      modelImage: "assets/images/hero-silver-everyday.jpg",
      modelPosition: "74% 12%",
      weightGrams: "3.10 g",
      certification: "925 Sterling Silver Stamped",
      craftStyle: "Mirror Rhodium Stack",
      finishes: ["Rhodium Silver", "18K Gold Vermeil"],
      sizes: ["Adjustable (Fits US 5–8)", "Fixed Size 12", "Fixed Size 14"],
      description:
        "Sleek stackable 925 sterling silver rings finished with radiant rhodium sheen—wear solo for quiet polish or stacked across fingers.",
      highlights: [
        "Pure 925 sterling silver (92.5% silver)",
        "Nickel-free & hypoallergenic rhodium finish",
        "Available in micro-adjustable or fixed sizes"
      ]
    },
    {
      id: "rd-slv-003",
      sku: "RDS-BG-9253",
      name: "Serene Clover & Starlight Silver Bracelet",
      metal: "silver",
      metalLabel: "Silver",
      purity: "925 Sterling Silver • Rhodium Finish",
      category: "Bangles & Bracelets",
      occasion: "Gifting",
      badge: "New",
      image: "assets/images/prod-silver-bracelet.jpg",
      modelImage: "assets/images/poster-silver-collection.jpg",
      modelPosition: "center 92%",
      weightGrams: "5.40 g",
      certification: "925 Sterling Silver Stamped",
      craftStyle: "Station Charm Chain",
      finishes: ["Rhodium Silver", "Rose Gold Vermeil"],
      sizes: ["6.5 Inches + 1 Inch Extender"],
      description:
        "Fine cable chain accented with geometric mirror-cut stations and delicate charms for effortless wrist layering.",
      highlights: [
        "Tarnish-resistant 2-micron rhodium plating",
        "Precision geometric diamond-cut stations",
        "Signature R. D. Jewellers presentation case"
      ]
    },
    {
      id: "rd-slv-004",
      sku: "RDS-ER-9254",
      name: "Aria Sculpted Huggie 925 Silver Hoops",
      metal: "silver",
      metalLabel: "Silver",
      purity: "925 Sterling Silver • Rhodium Finish",
      category: "Earrings",
      occasion: "Daily Wear",
      badge: "Signature",
      image: "assets/images/prod-silver-hoops.jpg",
      modelImage: "assets/images/hero-silver-everyday.jpg",
      modelPosition: "74% 12%",
      weightGrams: "3.45 g",
      certification: "925 Sterling Silver Stamped",
      craftStyle: "Hinged High-Polish Hoop",
      finishes: ["Rhodium Silver", "18K Gold Plated Silver"],
      sizes: ["14mm Huggie", "18mm Everyday Hoop"],
      description:
        "Weightless hinged huggie hoops crafted in solid 925 sterling silver that click shut seamlessly for all-day comfort.",
      highlights: [
        "Click-clasp hinged closure—no separate backings",
        "Featherlight 3.45g balanced pair",
        "Anti-tarnish protective seal"
      ]
    },
    {
      id: "rd-slv-005",
      sku: "RDS-NK-9255",
      name: "Tara Layered Starlight 925 Silver Necklace",
      metal: "silver",
      metalLabel: "Silver",
      purity: "925 Sterling Silver • Rhodium Finish",
      category: "Necklaces",
      occasion: "Daily Wear",
      badge: "Modern",
      image: "assets/images/prod-silver-anklet.jpg",
      modelImage: "assets/images/hero-silver-everyday.jpg",
      modelPosition: "74% 12%",
      weightGrams: "4.80 g",
      certification: "925 Sterling Silver Stamped",
      craftStyle: "Dual-Strand Solitaire Drop",
      finishes: ["Rhodium Silver"],
      sizes: ["16 + 18 Inches Layered Set"],
      description:
        "Dual-strand 925 sterling silver necklace accented with twin solitaire drops for effortless everyday layering.",
      highlights: [
        "Pre-layered two-chain design prevents tangling",
        "Includes 925 Silver purity hallmark",
        "Adjustable extender fits every neckline"
      ]
    },
    {
      id: "rd-slv-006",
      sku: "RDS-ER-9256",
      name: "Kavya Carved Floral 925 Silver Filigree Jhumkas",
      metal: "silver",
      metalLabel: "Silver",
      purity: "925 Sterling Silver • Antique Finish",
      category: "Earrings",
      occasion: "Festive",
      badge: "Latest",
      isLatest: true,
      image: "assets/images/prod-silver-jhumka.jpg",
      modelImage: "assets/images/model-silver-modern.jpg",
      weightGrams: "8.90 g",
      certification: "925 Sterling Silver Stamped",
      craftStyle: "Oxidised Floral Bell Filigree",
      finishes: ["Antique Oxidised Silver", "Bright Rhodium Silver"],
      sizes: ["36mm Traditional Drop"],
      description:
        "Hand-carved 925 sterling silver bell jhumkas featuring floral jaali domes and delicate silver ghungroo droplets for festive and everyday traditional wear.",
      highlights: [
        "Hallmarked 92.5% pure sterling silver",
        "Featherlight hollow-dome artistry",
        "Hypoallergenic sterling silver posts"
      ]
    },

    /* ---- MEN'S & KIDS' JEWELLERY ---- */
    {
      id: "rd-men-001",
      sku: "RDM-BG-9161",
      name: "Rudra 22K Gold Royal Curb Chain & Carved Kada",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Men's Jewellery",
      occasion: "Daily Wear",
      badge: "Latest",
      isLatest: true,
      image: "assets/images/prod-mens-gold-kada.jpg",
      modelImage: "assets/images/model-mens-gold-kada.jpg",
      modelPosition: "center 22%",
      weightGrams: "28.50 g",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Solid Curb Link & Engraved Kada",
      finishes: ["22K Yellow Gold", "22K Satin Matte Gold"],
      sizes: ["20–22 Inch Chain", "2.6–2.10 Men's Kada"],
      description:
        "Bold everyday essentials for men—solid 22K gold diamond-cut curb chain paired with a heritage geometric engraved gold kada.",
      highlights: [
        "100% BIS 916 HUID Hallmarked 22K Gold",
        "Heavy-gauge comfort edges for daily wear",
        "Custom length and wrist sizing at our Rajkot showroom"
      ]
    },
    {
      id: "rd-men-002",
      sku: "RDM-RG-0002",
      name: "Om Heritage Enamel & Stone 22K Men's Ring",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Men's Jewellery",
      subCategory: "Rings",
      occasion: "Festive",
      badge: "Latest",
      isLatest: true,
      image: "New_imgs/Male_rings/02.jpg",
      modelImage: "New_imgs/Male_rings/02.jpg",
      modelPosition: "center center",
      weightGrams: "Showroom Verified",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Sculpted Om, Enamel & Lattice Trim",
      finishes: ["22K Yellow Gold & Enamel"],
      sizes: ["18", "20", "22", "24", "Custom Sizing"],
      description:
        "A signature devotional men's gold ring showcasing a sculpted Om motif inside twin stone arcs, framed by bold dark enamel panels and lattice trim.",
      highlights: [
        "100% BIS 916 HUID Hallmarked 22K Gold",
        "Real showroom piece photographed at R. D. Jewellers",
        "Custom ring sizing available at our Rajkot showroom"
      ]
    },
    {
      id: "rd-men-003",
      sku: "RDM-RG-0003",
      name: "Rajwada Triple-Row Pavé 22K Men's Signet Ring",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Men's Jewellery",
      subCategory: "Rings",
      occasion: "Daily Wear",
      badge: "Latest",
      isLatest: true,
      image: "New_imgs/Male_rings/03.jpg",
      modelImage: "New_imgs/Male_rings/03.jpg",
      modelPosition: "center center",
      weightGrams: "Showroom Verified",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Triple-Row Pavé & Textured Shank",
      finishes: ["22K Yellow Gold"],
      sizes: ["18", "20", "22", "24", "Custom Sizing"],
      description:
        "An architectural rectangular 22K gold men's ring detailed with a triple-row central stone panel, twin accent channels, and textured gold shoulders.",
      highlights: [
        "100% BIS 916 HUID Hallmarked 22K Gold",
        "Real showroom piece photographed at R. D. Jewellers",
        "Comfort-fit shank engineered for daily wear"
      ]
    },
    {
      id: "rd-men-004",
      sku: "RDM-RG-0008",
      name: "Shakti Chevron-Engraved 22K Men's Ring",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Men's Jewellery",
      subCategory: "Rings",
      occasion: "Daily Wear",
      badge: "Latest",
      isLatest: true,
      image: "New_imgs/Male_rings/08.jpg",
      modelImage: "New_imgs/Male_rings/08.jpg",
      modelPosition: "center center",
      weightGrams: "Showroom Verified",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Chevron Satin Plate & Twin Borders",
      finishes: ["22K Satin & Polish Gold"],
      sizes: ["18", "20", "22", "24", "Custom Sizing"],
      description:
        "Satin-finished central gold plate carved with concentric diamond-chevron lines, framed top and bottom by twin stone borders.",
      highlights: [
        "100% BIS 916 HUID Hallmarked 22K Gold",
        "Real showroom piece photographed at R. D. Jewellers",
        "Durable solid gold band with crisp edge bevels"
      ]
    },
    {
      id: "rd-men-005",
      sku: "RDM-RG-0009",
      name: "Veer Diagonal Band 22K Men's Ring",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Men's Jewellery",
      subCategory: "Rings",
      occasion: "Gifting",
      badge: "Latest",
      isLatest: true,
      image: "New_imgs/Male_rings/09.jpg",
      modelImage: "New_imgs/Male_rings/09.jpg",
      modelPosition: "center center",
      weightGrams: "Showroom Verified",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Diagonal Stone Strip & Black Enamel",
      finishes: ["22K Brushed Gold & Black Accent"],
      sizes: ["18", "20", "22", "24", "Custom Sizing"],
      description:
        "A contemporary brushed 22K gold men's ring crossed by a diagonal double-row stone band, crisp black triangle accents, and engraved side shoulders.",
      highlights: [
        "100% BIS 916 HUID Hallmarked 22K Gold",
        "Real showroom piece photographed at R. D. Jewellers",
        "Custom ring sizing available at our Rajkot showroom"
      ]
    },
    {
      id: "rd-men-006",
      sku: "RDM-RG-0010",
      name: "Surya Vertical Crest 22K Men's Signet Ring",
      metal: "gold",
      metalLabel: "Gold",
      purity: "22K BIS 916 Gold",
      category: "Men's Jewellery",
      subCategory: "Rings",
      occasion: "Festive",
      badge: "Latest",
      isLatest: true,
      image: "New_imgs/Male_rings/10.jpg",
      modelImage: "New_imgs/Male_rings/10.jpg",
      modelPosition: "center center",
      weightGrams: "Showroom Verified",
      certification: "BIS 916 HUID Hallmarked",
      craftStyle: "Stepped Vertical Plate & Fluted Shank",
      finishes: ["22K Yellow Gold"],
      sizes: ["18", "20", "22", "24", "Custom Sizing"],
      description:
        "A bold stepped vertical-plate 22K gold signet ring anchored by a triple-row central stone column, twin side stone strips, and carved shoulders.",
      highlights: [
        "100% BIS 916 HUID Hallmarked 22K Gold",
        "Real showroom piece photographed at R. D. Jewellers",
        "Available for viewing at R. D. Jewellers Showroom, Rajkot"
      ]
    },
    {
      id: "rd-kid-001",
      sku: "RDK-SL-9251",
      name: "Little Starlight 925 Silver Kids' Charm Bracelet",
      metal: "silver",
      metalLabel: "Silver",
      purity: "925 Sterling Silver • Hypoallergenic",
      category: "Kids' Jewellery",
      occasion: "Gifting",
      badge: "Latest",
      isLatest: true,
      image: "assets/images/prod-silver-bracelet.jpg",
      modelImage: "assets/images/poster-silver-collection.jpg",
      modelPosition: "center 92%",
      weightGrams: "3.80 g",
      certification: "925 Sterling Silver Stamped",
      craftStyle: "Smooth Rounded Safety Link",
      finishes: ["Bright Rhodium Silver", "18K Rose Vermeil"],
      sizes: ["4.5 Inches (Infant)", "5.5 Inches (Kids)"],
      description:
        "Gentle, nickel-free 925 sterling silver charm bracelet with smooth rounded edges crafted specifically for babies and young children.",
      highlights: [
        "Hypoallergenic 925 sterling silver—safe for sensitive skin",
        "Smooth snag-free clasp with adjustable sizing rings",
        "Ideal for naming ceremonies, birthdays & gifting"
      ]
    },
    {
      id: "rd-kid-002",
      sku: "RDK-GL-7502",
      name: "Aarohi Kids' Featherlight 18K Gold Chain",
      metal: "gold",
      metalLabel: "Gold",
      purity: "18K BIS 750 Gold",
      category: "Kids' Jewellery",
      occasion: "Daily Wear",
      badge: "New",
      isLatest: true,
      image: "assets/images/prod-gold-chain.jpg",
      modelImage: "assets/images/prod-gold-mangalsutra.jpg",
      modelPosition: "center center",
      weightGrams: "3.20 g",
      certification: "BIS 750 HUID Hallmarked",
      craftStyle: "Smooth Rounded Box Link",
      finishes: ["18K Yellow Gold"],
      sizes: ["13 Inches (Toddler)", "14.5 Inches (Kids)"],
      description:
        "A soft, silky-smooth 18K BIS hallmarked gold chain designed to rest comfortably on delicate skin—styled solo or with tiny kids' charms.",
      highlights: [
        "BIS 750 HUID Hallmarked child-safe finish",
        "Smooth rounded box links that do not pull hair",
        "Available in custom toddler and kids' lengths"
      ]
    }
  ],

  craftPillars: [
    {
      eyebrow: "01 • Purity Verified",
      title: "BIS 916 & Karatmeter Precision",
      description:
        "Every 22K and 18K gold piece carries a traceable HUID hallmark, verified at our Rajkot showroom."
    },
    {
      eyebrow: "02 • Ethical Radiance",
      title: "IGI & GIA Graded Diamonds",
      description:
        "Our natural solitaires and riviere creations are hand-selected for EF-VVS brilliance and accompanied by laser-inscribed independent dossiers."
    },
    {
      eyebrow: "03 • Modern Craft",
      title: "925 Sterling Silver Finishing",
      description:
        "Hypoallergenic 92.5% sterling silver sculpted with 2-micron rhodium and 18K rose-gold vermeil seals for lasting everyday lustre."
    }
  ]
};
