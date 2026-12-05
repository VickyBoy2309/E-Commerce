const giftsSavings = {
  topBanner: new URL(
    "../assets/images/06-Beauty/giftsSavings/Top Banner.png",
    import.meta.url,
  ).href,

  bottomBanner: new URL(
    "../assets/images/06-Beauty/giftsSavings/Bottom Banner.webp",
    import.meta.url,
  ).href,

  products: [
    {
      id: 1,
      image: new URL(
        "../assets/images/06-Beauty/giftsSavings/01-Skincare Combos.webp",
        import.meta.url,
      ).href,
      alt: "Skincare combos - Up to 70% Off",
      link: "/beauty/skincare",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/06-Beauty/giftsSavings/02-Haircare Combos.webp",
        import.meta.url,
      ).href,
      alt: "Hair care combos - Up to 80% Off",
      link: "/beauty/hair-care",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/06-Beauty/giftsSavings/03-Bath Combos.webp",
        import.meta.url,
      ).href,
      alt: "Bath combos - Up to 60% Off",
      link: "/beauty/bath",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/06-Beauty/giftsSavings/04-Fragrance Combos.webp",
        import.meta.url,
      ).href,
      alt: "Fragrance combos - Minimum 75% Off",
      link: "/beauty/fragrance",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/06-Beauty/giftsSavings/05-Grooming Kits.webp",
        import.meta.url,
      ).href,
      alt: "Grooming kits - Up to 60% Off",
      link: "/beauty/grooming",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/06-Beauty/giftsSavings/06-Makeup Kits.webp",
        import.meta.url,
      ).href,
      alt: "Makeup kits - Up to 65% Off",
      link: "/beauty/makeup",
    },
  ],

  // Home Page - Branded Price Cuts Section
  brandedPriceCuts: [
    {
      id: 1,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/01-Incco.webp",
        import.meta.url,
      ).href,
      alt: "INGCO",
      link: "/ingco",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/02-Pigeon.webp",
        import.meta.url,
      ).href,
      alt: "Pigeon",
      link: "/pigeon",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/03-Raymond.webp",
        import.meta.url,
      ).href,
      alt: "Raymond",
      link: "/raymond",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/04-Prestige.webp",
        import.meta.url,
      ).href,
      alt: "Prestige",
      link: "/prestige",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/05-Eveready.webp",
        import.meta.url,
      ).href,
      alt: "Eveready",
      link: "/eveready",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/06-Bergner.png",
        import.meta.url,
      ).href,
      alt: "Bergner",
      link: "/bergner",
    },
    {
      id: 7,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/07-Haus&Kindwe.webp",
        import.meta.url,
      ).href,
      alt: "Haus & Kinder",
      link: "/haus-and-kinder",
    },
    {
      id: 8,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/08-Bed Linen.webp",
        import.meta.url,
      ).href,
      alt: "Bed Linen",
      link: "/bed-linen",
    },
    {
      id: 9,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/09-Huesland.webp",
        import.meta.url,
      ).href,
      alt: "Huesland",
      link: "/huesland",
    },
    {
      id: 10,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/10-Plantex.webp",
        import.meta.url,
      ).href,
      alt: "Plantex",
      link: "/plantex",
    },
    {
      id: 11,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/11-Philips.webp",
        import.meta.url,
      ).href,
      alt: "Philips",
      link: "/philips",
    },
    {
      id: 12,
      image: new URL(
        "../assets/images/07-Home/brandedPriceCuts/12-Monte Carlo.webp",
        import.meta.url,
      ).href,
      alt: "Monte Carlo",
      link: "/monte-carlo",
    },
  ],

  // Toys & Baby Page - Best Budget Combos
  bestBudgetCombos: [
    {
      id: 1,
      image: new URL(
        "../assets/images/09-Toys Baby/bestBudgetCombos/01-Pens & Notebooks.webp",
        import.meta.url,
      ).href,
      alt: "Pens & Notebooks",
      link: "/category/stationery",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/09-Toys Baby/bestBudgetCombos/02-Baby Gift Combos.webp",
        import.meta.url,
      ).href,
      alt: "Baby Gift Combos",
      link: "/category/baby-care",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/09-Toys Baby/bestBudgetCombos/03-Soft Toys.webp",
        import.meta.url,
      ).href,
      alt: "Soft Toys",
      link: "/category/toys",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/09-Toys Baby/bestBudgetCombos/04-Diaper Combo Packs.webp",
        import.meta.url,
      ).href,
      alt: "Diaper Combo Packs",
      link: "/category/baby-care",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/09-Toys Baby/bestBudgetCombos/05-Party Decor.webp",
        import.meta.url,
      ).href,
      alt: "Party Decor",
      link: "/category/toys",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/09-Toys Baby/bestBudgetCombos/06-Feeding Utensils.webp",
        import.meta.url,
      ).href,
      alt: "Feeding Utensils",
      link: "/category/baby-care",
    },
  ],

  // Sports & Fitness Page - Best Budget Combos
  sportsBestBudgetCombos: [
    {
      id: 1,
      image: new URL(
        "../assets/images/10-Sports and Fitness/bestBudgetCombos/01-Home gym combos.webp",
        import.meta.url,
      ).href,
      alt: "Home Gym Combos",
      link: "/category/sports-fitness",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/10-Sports and Fitness/bestBudgetCombos/02-Premium treadmills.webp",
        import.meta.url,
      ).href,
      alt: "Premium Treadmills",
      link: "/category/sports-fitness",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/10-Sports and Fitness/bestBudgetCombos/03-Badminton kits.webp",
        import.meta.url,
      ).href,
      alt: "Badminton Kits",
      link: "/category/sports-fitness",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/10-Sports and Fitness/bestBudgetCombos/04-Dumbbells & more.webp",
        import.meta.url,
      ).href,
      alt: "Dumbbells & More",
      link: "/category/sports-fitness",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/10-Sports and Fitness/bestBudgetCombos/05-Yoga mats.webp",
        import.meta.url,
      ).href,
      alt: "Yoga Mats",
      link: "/category/sports-fitness",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/10-Sports and Fitness/bestBudgetCombos/06-Kids' favorites.webp",
        import.meta.url,
      ).href,
      alt: "Kids' Favorites",
      link: "/category/sports-fitness",
    },
  ],

  // Furniture Page - Top 20 Crazy Deals
  top20CrazyDealsLive: [
    {
      id: 1,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/01-Godrej Interio.webp",
        import.meta.url,
      ).href,
      alt: "Godrej Interio",
      link: "/category/furniture",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/02-Wakefit.webp",
        import.meta.url,
      ).href,
      alt: "Wakefit",
      link: "/category/furniture",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/03-Nilkamal.webp",
        import.meta.url,
      ).href,
      alt: "Nilkamal",
      link: "/category/furniture",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/04-Century.webp",
        import.meta.url,
      ).href,
      alt: "Century",
      link: "/category/furniture",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/05-Green Soul.webp",
        import.meta.url,
      ).href,
      alt: "Green Soul",
      link: "/category/furniture",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/06-Ganpati Arts.webp",
        import.meta.url,
      ).href,
      alt: "Ganpati Arts",
      link: "/category/furniture",
    },
    {
      id: 7,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/07-The Sleep Company.webp",
        import.meta.url,
      ).href,
      alt: "The Sleep Company",
      link: "/category/furniture",
    },
    {
      id: 8,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/08-IAFA Furniture.webp",
        import.meta.url,
      ).href,
      alt: "IAFA Furniture",
      link: "/category/furniture",
    },
    {
      id: 9,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/09-Wakesure.webp",
        import.meta.url,
      ).href,
      alt: "Wakesure",
      link: "/category/furniture",
    },
    {
      id: 10,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/10-Astride.webp",
        import.meta.url,
      ).href,
      alt: "Astride",
      link: "/category/furniture",
    },
    {
      id: 11,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/11-Sleepyhead.webp",
        import.meta.url,
      ).href,
      alt: "Sleepyhead",
      link: "/category/furniture",
    },
    {
      id: 12,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/12-Flipkart Perfect Homes.webp",
        import.meta.url,
      ).href,
      alt: "Flipkart Perfect Homes",
      link: "/category/furniture",
    },
    {
      id: 13,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/13-Emma.webp",
        import.meta.url,
      ).href,
      alt: "Emma",
      link: "/category/furniture",
    },
    {
      id: 14,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/14-Portronics.webp",
        import.meta.url,
      ).href,
      alt: "Portronics",
      link: "/category/furniture",
    },
    {
      id: 15,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/15-Wooden Street.webp",
        import.meta.url,
      ).href,
      alt: "Wooden Street",
      link: "/category/furniture",
    },
    {
      id: 16,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/16-Duroflex.webp",
        import.meta.url,
      ).href,
      alt: "Duroflex",
      link: "/category/furniture",
    },
    {
      id: 17,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/17-Kendalwood.webp",
        import.meta.url,
      ).href,
      alt: "Kendalwood",
      link: "/category/furniture",
    },
    {
      id: 18,
      image: new URL(
        "../assets/images/11-Furniture/top20CrazyDeals/18-SleepyHug.webp",
        import.meta.url,
      ).href,
      alt: "SleepyHug",
      link: "/category/furniture",
    },
  ],

  // Gaming Page - Gaming Zone
  gamingZone: [
    {
      id: 1,
      image: new URL(
        "../assets/images/13-Gaming/gamingZone/01-Gaming-Keyboards.png",
        import.meta.url,
      ).href,
      alt: "Gaming Keyboards",
      link: "/category/gaming-keyboards",
    },
    {
      id: 2,
      image: new URL(
        "../assets/images/13-Gaming/gamingZone/02-Gaming-Mouse.png",
        import.meta.url,
      ).href,
      alt: "Gaming Mouse",
      link: "/category/gaming-mouse",
    },
    {
      id: 3,
      image: new URL(
        "../assets/images/13-Gaming/gamingZone/03-Game-Controllers.png",
        import.meta.url,
      ).href,
      alt: "Game Controllers",
      link: "/category/game-controllers",
    },
    {
      id: 4,
      image: new URL(
        "../assets/images/13-Gaming/gamingZone/04-Video-Games.png",
        import.meta.url,
      ).href,
      alt: "Video Games",
      link: "/category/video-games",
    },
    {
      id: 5,
      image: new URL(
        "../assets/images/13-Gaming/gamingZone/05-Gaming-Monitors.png",
        import.meta.url,
      ).href,
      alt: "Gaming Monitors",
      link: "/category/gaming-monitors",
    },
    {
      id: 6,
      image: new URL(
        "../assets/images/13-Gaming/gamingZone/06-Gaming-Consoles.png",
        import.meta.url,
      ).href,
      alt: "Gaming Consoles",
      link: "/category/gaming-consoles",
    },
    {
      id: 7,
      image: new URL(
        "../assets/images/13-Gaming/gamingZone/07-Game-Wheels.png",
        import.meta.url,
      ).href,
      alt: "Game Wheels",
      link: "/category/game-wheels",
    },
    {
      id: 8,
      image: new URL(
        "../assets/images/13-Gaming/gamingZone/08-Gaming-Headsets.png",
        import.meta.url,
      ).href,
      alt: "Gaming Headsets",
      link: "/category/gaming-headsets",
    },
  ],
};

export default giftsSavings;
