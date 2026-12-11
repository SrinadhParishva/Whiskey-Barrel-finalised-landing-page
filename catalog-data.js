// Whiskey Barrel — Static Product Catalog Data & Lookup Helpers
// Uploaded & Curated 119 Products for Whiskey Category
const WHISKEY_PRODUCTS = [
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-1",
      title: "Knob Creek Smoked Maple",
      handle: "knob-creek-smoked-maple",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 Smoked Maple Flavored Bourbon",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "VIVINO", score: "4.8" }, { label: "AGED", score: "RESERVE" }],
      description: "Crafted with Kentucky Straight Bourbon Whiskey and natural smoked maple flavors. 100 proof small batch with rich maple sweetness and smoky charred oak finish.",
      priceRange: { minVariantPrice: { amount: "38.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-knob-creek-smoked-maple.webp", altText: "Knob Creek Smoked Maple Kentucky Straight Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey1", title: "750ml Bottle", price: { amount: "45.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-2",
      title: "Johnnie Walker Black Label 12 Year",
      handle: "johnnie-walker-black-label",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Aged 12 Years Malt & Grain",
      type: "🥃 Blended Scotch Whisky",
      badges: [{ label: "VIVINO", score: "4.9" }, { label: "AGED", score: "RESERVE" }],
      description: "An iconic 12-year blended Scotch whisky delivering deep layers of luscious fruit, creamy toffee, and signature peat smoke.",
      priceRange: { minVariantPrice: { amount: "1.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-johnnie-walker-black-label.webp", altText: "Johnnie Walker Black Label 12 Year Blended Scotch Whisky bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey2", title: "700ml Bottle", price: { amount: "55.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-3",
      title: "Maker's Mark Kentucky Straight Bourbon",
      handle: "makers-mark-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 Red Winter Wheat & Corn",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "WE", score: "94" }, { label: "AGED", score: "RESERVE" }],
      description: "Handmade Kentucky straight bourbon whisky sealed with iconic red wax. Smooth, subtle vanilla, rich caramel, and soft wheated oak.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-makers-mark-bourbon.webp", altText: "Maker's Mark Kentucky Straight Bourbon Whiskey bottle with red wax seal and a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey3", title: "750ml Bottle", price: { amount: "42.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-4",
      title: "Jim Beam Devil's Cut 90 Proof",
      handle: "jim-beam-devils-cut",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 Extra Aged Barrel Extraction",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "RP", score: "91" }, { label: "AGED", score: "RESERVE" }],
      description: "Extracted directly from deep inside the barrel walls and blended with extra-aged bourbon. Robust, deep charred wood, warm vanilla, and bold finish.",
      priceRange: { minVariantPrice: { amount: "23.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-devils-cut.webp", altText: "Jim Beam Devil's Cut 90 Proof Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey4", title: "750ml Bottle", price: { amount: "38.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-5",
      title: "Fireball Cinnamon Whisky",
      handle: "fireball-cinnamon-whisky",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Canadian Whisky & Hot Cinnamon",
      type: "🥃 Cinnamon Flavored Whisky",
      badges: [{ label: "VIVINO", score: "4.6" }, { label: "AGED", score: "RESERVE" }],
      description: "The original hot cinnamon whisky crafted with smooth Canadian whisky and real fiery cinnamon. Red-hot taste with a spicy kick.",
      priceRange: { minVariantPrice: { amount: "28.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-fireball-cinnamon.webp", altText: "Fireball Cinnamon Whisky bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey5", title: "1.75L Bottle", price: { amount: "32.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-6",
      title: "Blue Note Crossroads Straight Bourbon",
      handle: "blue-note-crossroads",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 Toasted Oak Staves Finish",
      type: "🥃 Straight Bourbon Whiskey",
      badges: [{ label: "WE", score: "93" }, { label: "AGED", score: "RESERVE" }],
      description: "Crafted in Memphis, finished with toasted French and American oak staves at 100 proof. Notes of honeycomb, sweet tobacco, and spiced molasses.",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-blue-note-crossroads.webp", altText: "Blue Note Crossroads Straight Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey6", title: "750ml Bottle", price: { amount: "49.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-7",
      title: "Woodford Reserve Distiller's Select",
      handle: "woodford-reserve-select",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 High Rye & Toasted Oak",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "VIVINO", score: "4.9" }, { label: "AGED", score: "RESERVE" }],
      description: "Superbly balanced small-batch Kentucky straight bourbon whiskey. Over 200 distinct flavor notes from bold grain and wood to sweet aromatics and fruit.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-woodford-reserve-select.webp", altText: "Woodford Reserve Distiller's Select Kentucky Straight Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey7", title: "750ml Bottle", price: { amount: "58.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-8",
      title: "Jack Daniel's Old No. 7 Tennessee Whiskey",
      handle: "jack-daniels-old-no7",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 Charcoal Mellowed Sour Mash",
      type: "🥃 Tennessee Sour Mash Whiskey",
      badges: [{ label: "WE", score: "92" }, { label: "AGED", score: "RESERVE" }],
      description: "Mellowed drop by drop through 10 feet of sugar maple charcoal and matured in handcrafted barrels in Lynchburg, Tennessee.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-old-no7.webp", altText: "Jack Daniel's Old No. 7 Tennessee Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey8", title: "750ml Bottle", price: { amount: "36.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-9",
      title: "Bulleit Rye 12 Year Frontier Whiskey",
      handle: "bulleit-rye-12-year",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 95% Rye Mash Bill Aged 12 Years",
      type: "🥃 Straight American Rye Whiskey",
      badges: [{ label: "RP", score: "95" }, { label: "AGED", score: "RESERVE" }],
      description: "Aged 12 years with an exceptionally high 95% rye mash bill. Unmistakable spice, lingering leather, dried fruit, and toasted oak.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bulleit-rye-12-years.webp", altText: "Bulleit Rye 12 Year Frontier Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey9", title: "750ml Bottle", price: { amount: "64.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-10",
      title: "Jameson Triple Distilled Irish Whiskey",
      handle: "jameson-triple-distilled",
      category: "WHISKEY",
      country: "🇮🇪 Ireland",
      composition: "🌾 Triple Distilled Pot Still & Grain",
      type: "🥃 Irish Whiskey",
      badges: [{ label: "VIVINO", score: "4.8" }, { label: "AGED", score: "RESERVE" }],
      description: "Triple distilled and aged in oak casks for a remarkably smooth balance of spicy, nutty, and vanilla notes with hints of sweet sherry.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jameson-triple-distilled.webp", altText: "Jameson Triple Distilled Irish Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey10", title: "750ml Bottle", price: { amount: "39.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-11",
      title: "Crown Royal KC Limited Edition",
      handle: "crown-royal-kc-edition",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Special Reserve Kansas City Blend",
      type: "🥃 Canadian Whisky",
      badges: [{ label: "VIVINO", score: "4.9" }, { label: "AGED", score: "RESERVE" }],
      description: "Limited Edition Kansas City Blend housed in a regal faceted decanter bottle. Silky vanilla, toasted oak, and luscious caramelized stone fruit.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-kc-edition.webp", altText: "Crown Royal KC Limited Edition Canadian Whisky bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey11", title: "750ml Bottle", price: { amount: "68.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-12",
      title: "Elijah Craig 1789 Single Barrel 100 Proof",
      handle: "elijah-craig-1789-single-barrel",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 Deep Charred Oak Single Barrel",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "RP", score: "96" }, { label: "AGED", score: "RESERVE" }],
      description: "Single Barrel Kentucky straight bourbon whiskey bottled at 100 proof. Warm spice, rich caramel, roasted pecan, and a full-bodied finish.",
      priceRange: { minVariantPrice: { amount: "32.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-elijah-craig-1789.webp", altText: "Elijah Craig 1789 Single Barrel 100 Proof Bourbon bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey12", title: "750ml Bottle", price: { amount: "52.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-13",
      title: "Four Roses Kentucky Straight Bourbon",
      handle: "four-roses-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 Handcrafted Mash Bill Blend",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "WE", score: "93" }, { label: "AGED", score: "RESERVE" }],
      description: "Distilled and aged in Kentucky. Gentle aromas of pear and floral accents mingling with gentle spice, crisp fruit, and sweet honeyed finish.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-four-roses-bourbon.webp", altText: "Four Roses Kentucky Straight Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey13", title: "750ml Bottle", price: { amount: "35.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-14",
      title: "Dewar's 'White Label' Blended Scotch",
      handle: "dewars-white-label",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Scottish Highland Malts Blend",
      type: "🥃 Blended Scotch Whisky",
      badges: [{ label: "VIVINO", score: "4.7" }, { label: "AGED", score: "RESERVE" }],
      description: "Crafted since 1846 by John Dewar & Sons. Over 40 fine malt and grain whiskies blended and married in vintage oak casks for unmatched smoothness.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-dewars-white-label.webp", altText: "Dewar's White Label Blended Scotch Whisky bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey14", title: "750ml Bottle", price: { amount: "34.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-15",
      title: "Wild Turkey 101 Proof Bourbon",
      handle: "wild-turkey-101",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 Heavy #4 Deep Alligator Char",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "WE", score: "94" }, { label: "AGED", score: "RESERVE" }],
      description: "Genuine Kentucky Straight Bourbon crafted at 101 proof and aged in #4 deep alligator char barrels. High rye spice, bold vanilla, and rich toffee.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-wild-turkey-101.webp", altText: "Wild Turkey 101 Proof Kentucky Straight Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey15", title: "750ml Bottle", price: { amount: "40.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
,
  // Newly Uploaded Whiskeys (Authentic Bottles - No Best Seller Tag)
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-16",
      title: "Basil Hayden Kentucky Straight Bourbon Whiskey",
      handle: "basil-hayden-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 High-Rye Mash Bill & Charred Oak",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "SMALL BATCH", score: "KENTUCKY" }],
      isBestSeller: false,
      description: "Artfully aged in Kentucky with a trademark high-rye mashbill. Golden amber hue with aromas of spice, tea, and hints of peppermint, followed by gentle rye warmth and clean vanilla on the finish.",
      priceRange: { minVariantPrice: { amount: "41.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-basil-hayden.webp", altText: "Basil Hayden Kentucky Straight Bourbon Whiskey bottle in presentation box with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey16", title: "750ml Bottle", price: { amount: "41.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-17",
      title: "Michter's US*1 Small Batch Bourbon Whiskey",
      handle: "michters-us1-small-batch",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Select Grain Mash & Fire-Charred Oak",
      type: "🥃 Small Batch Bourbon",
      badges: [{ label: "US*1", score: "SMALL BATCH" }],
      isBestSeller: false,
      description: "Truly small batch Kentucky straight bourbon crafted in batches of no more than twenty barrels. Rich notes of dried fruit, candied pecans, rich vanilla, and warm baking spices.",
      priceRange: { minVariantPrice: { amount: "45.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-michters-us1.webp", altText: "Michter's US*1 Small Batch Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey17", title: "750ml Bottle", price: { amount: "45.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-18",
      title: "Evan Williams Kentucky Straight Bourbon Whiskey",
      handle: "evan-williams-black-label",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, Malted Barley & Rye",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "ESTD 1783", score: "KENTUCKY" }],
      isBestSeller: false,
      description: "Named after Kentucky's first commercial distiller who began distilling along the Ohio River in 1783. Aged far longer than required by law, delivering deep vanilla, mint, and toasted oak.",
      priceRange: { minVariantPrice: { amount: "15.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-evan-williams.webp", altText: "Evan Williams Kentucky Straight Bourbon Whiskey bottle in presentation box with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey18", title: "750ml Bottle", price: { amount: "15.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-19",
      title: "Angel's Envy Kentucky Straight Bourbon Whiskey",
      handle: "angels-envy-port-finish",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Bourbon Finished in Port Wine Barrels",
      type: "🥃 Port Barrel Finished Bourbon",
      badges: [{ label: "PORT WINE", score: "FINISHED" }],
      isBestSeller: false,
      description: "Crafted in Louisville, Kentucky and finished in hand-selected ruby port wine casks for 3 to 6 months. Exceptional complexity with golden syrup, raisins, rich maple, and subtle dark chocolate.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-angels-envy.webp", altText: "Angel's Envy Kentucky Straight Bourbon Whiskey Finished in Port Wine Barrels bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey19", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-20",
      title: "Larceny Small Batch Wheated Bourbon 92 Proof",
      handle: "larceny-small-batch-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Wheated Mashbill & Charred American Oak",
      type: "🥃 Small Batch Wheated Bourbon",
      badges: [{ label: "92 PROOF", score: "WHEATED" }],
      isBestSeller: false,
      description: "Using wheat instead of rye as the secondary grain, Larceny delivers a velvety soft mouthfeel and luscious sweetness with notes of fresh baked bread, butterscotch, and honeyed oak.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-larceny-small-batch.webp", altText: "Larceny Small Batch Wheated Bourbon 92 Proof bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey20", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-21",
      title: "Crown Royal Regal Apple Flavored Whisky",
      handle: "crown-royal-regal-apple",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Canadian Whisky Infused with Gala Apples",
      type: "🥃 Flavored Canadian Whisky",
      badges: [{ label: "REGAL GALA", score: "APPLE" }],
      isBestSeller: false,
      description: "Masterfully blended Crown Royal Canadian whisky infused with crisp Regal Gala apples. A lively harmony of tart, crisp apple sweetness balanced with spicy notes of rich Canadian whisky.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-apple.webp", altText: "Crown Royal Regal Apple Flavored Whisky bottle in presentation box with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey21", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-22",
      title: "Crown Royal Fine De Luxe Blended Canadian Whisky",
      handle: "crown-royal-deluxe",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 50 Distinct Rich Canadian Whiskies",
      type: "🥃 Blended Canadian Whisky",
      badges: [{ label: "FINE DE LUXE", score: "CANADA" }],
      isBestSeller: false,
      description: "The timeless standard of Canadian whisky excellence, originally created to celebrate King George VI's visit in 1939. Blend of 50 full-bodied whiskies aged to absolute perfection.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-deluxe.webp", altText: "Crown Royal Fine De Luxe Blended Canadian Whisky bottle in purple presentation box with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey22", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-23",
      title: "Jim Beam Kentucky Straight Bourbon Whiskey 1.75L",
      handle: "jim-beam-white-label-175l",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, Rye, Malted Barley 4 Years Aged",
      type: "🥃 Kentucky Straight Bourbon 1.75L",
      badges: [{ label: "ESTD 1795", score: "1.75 LITERS" }],
      isBestSeller: false,
      description: "The world's No. 1 Kentucky straight bourbon whiskey. Aged for 4 full years in newly charred American white oak barrels for classic vanilla sweetness and a gentle oak finish in a large 1.75L bottle.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-175l.webp", altText: "Jim Beam Kentucky Straight Bourbon Whiskey 1.75L bottle in presentation box with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey23", title: "1.75L Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-24",
      title: "Jack Daniel's Tennessee Honey Liqueur",
      handle: "jack-daniels-tennessee-honey",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Old No. 7 Whiskey & Natural Honey Liqueur",
      type: "🥃 Honey Whiskey Liqueur",
      badges: [{ label: "HONEY", score: "TENNESSEE" }],
      isBestSeller: false,
      description: "A delicious blend of Jack Daniel's Old No. 7 Tennessee Whiskey and a proprietary honey liqueur of our own making, offering a taste that's unexpected and undeniably Jack.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-honey.webp", altText: "Jack Daniel's Tennessee Honey Liqueur bottle in cream presentation box with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey24", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-25",
      title: "Gentleman Jack Double Mellowed Tennessee Whiskey",
      handle: "gentleman-jack-tennessee-whiskey",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Charcoal Mellowed Twice for Rare Smoothness",
      type: "🥃 Double Mellowed Tennessee Whiskey",
      badges: [{ label: "DOUBLE", score: "MELLOWED" }],
      isBestSeller: false,
      description: "Inspired by our founder, Gentleman Jack undergoes a second charcoal mellowing after aging to achieve unprecedented smoothness. Warm caramel, sweet vanilla, and delicate apple oak.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-gentleman-jack.webp", altText: "Gentleman Jack Double Mellowed Tennessee Whiskey bottle in black presentation box with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey25", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-26",
      title: "Old Forester 100 Proof Kentucky Straight Bourbon Whisky",
      handle: "old-forester-100-proof",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Rich High-Rye Grain Mashbill",
      type: "🥃 100 Proof Straight Bourbon",
      badges: [{ label: "100 PROOF", score: "ESTD 1870" }],
      isBestSeller: false,
      description: "Handcrafted using the time-honored recipe formulated in 1870. Bottled at 100 proof to maintain its full flavor profile: roasted coffee, ripe cherry, rich tobacco leaf, and charred oak.",
      priceRange: { minVariantPrice: { amount: "22.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-old-forester-100.webp", altText: "Old Forester 100 Proof Kentucky Straight Bourbon Whisky bottle in black presentation box with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey26", title: "750ml Bottle", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-27",
      title: "Knob Creek 9 Year Small Batch Bourbon 100 Proof",
      handle: "knob-creek-9-year-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Aged 9 Years in Maximum Char Oak",
      type: "🥃 9 Year Aged 100 Proof Bourbon",
      badges: [{ label: "AGED 9 YRS", score: "100 PROOF" }],
      isBestSeller: false,
      description: "Patiently aged for a full 9 years in deeply charred American oak barrels and bottled at an honest 100 proof. Deep copper color with rich copper, maple sugar, toasted nuts, and long warm oak finish.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-knob-creek-9yr.webp", altText: "Knob Creek 9 Year Small Batch Bourbon 100 Proof bottle in wood-grain presentation box with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey27", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-28",
      title: "Rittenhouse Straight Rye Whisky Bottled-in-Bond",
      handle: "rittenhouse-rye-bottled-in-bond",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Rye, Corn, Malted Barley Bottled-in-Bond",
      type: "🥃 Bottled-in-Bond 100 Proof Rye",
      badges: [{ label: "BONDED", score: "100 PROOF" }],
      isBestSeller: false,
      description: "Produced in the traditional Pennsylvania rye style, Bottled-in-Bond at 100 proof under strict U.S. government supervision. Exceptional spicy rye character, cocoa, citrus peel, and cinnamon oak.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-rittenhouse-rye.webp", altText: "Rittenhouse Straight Rye Whisky Bottled-in-Bond 100 Proof bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey28", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-29",
      title: "Glenfiddich 14 Year Old Bourbon Barrel Reserve",
      handle: "glenfiddich-14-bourbon-barrel",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 100% Malted Barley Finished in Charred Oak",
      type: "🥃 Speyside Single Malt Scotch",
      badges: [{ label: "AGED 14 YRS", score: "SPEYSIDE" }],
      isBestSeller: false,
      description: "Matured for 14 years in ex-bourbon American oak casks, then finished in deep-charred new American oak barrels crafted by the Kelvin Cooperage in Louisville, Kentucky. Ripe summer fruits, creamy toffee, and toasted oak.",
      priceRange: { minVariantPrice: { amount: "62.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-glenfiddich-14.webp", altText: "Glenfiddich 14 Year Old Bourbon Barrel Reserve Speyside Single Malt Scotch bottle in blue cylinder tin with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey29", title: "750ml Bottle", price: { amount: "62.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-30",
      title: "Monkey Shoulder Blended Malt Scotch Whisky",
      handle: "monkey-shoulder-scotch",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 100% Speyside Malt Whiskies Married in Bourbon Casks",
      type: "🥃 100% Malt Blended Scotch",
      badges: [{ label: "BATCH 27", score: "MALT SCOTCH" }],
      isBestSeller: false,
      description: "A free-spirited, rich and smooth blended malt crafted from small batches of three of Speyside's finest single malt whiskies, married together in first-fill ex-bourbon casks. Zesty orange, vanilla, honey, and spiced oak.",
      priceRange: { minVariantPrice: { amount: "31.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-monkey-shoulder.webp", altText: "Monkey Shoulder The Original Blended Malt Scotch Whisky bottle with three brass monkeys emblem and a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey30", title: "750ml Bottle", price: { amount: "31.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
,
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-31",
      title: "Bushmills The Original Irish Whiskey",
      handle: "bushmills-original-irish-whiskey",
      category: "WHISKEY",
      country: "🇮🇪 Ireland",
      composition: "🌾 Triple Distilled Malt & Grain Whiskies",
      type: "🥃 Classic Irish Whiskey",
      badges: [{ label: "SINCE 1608", score: "TRIPLE DISTILLED" }],
      isBestSeller: false,
      description: "Crafted at Ireland's oldest licensed distillery (granted 1608). Combining triple-distilled single malt whiskey with a lighter grain whiskey, aged in American oak bourbon casks. Crisp and light with rich warming fruit, vanilla, and honey.",
      priceRange: { minVariantPrice: { amount: "28.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bushmills-original.webp", altText: "Bushmills The Original Irish Whiskey bottle with embossed 1608 logo and a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey31", title: "750ml Bottle", price: { amount: "28.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-32",
      title: "Chivas Regal 12 Year Old Blended Scotch Whisky",
      handle: "chivas-regal-12-year-scotch",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Strathisla Single Malt & Premium Grain Whiskies",
      type: "🥃 12 Year Blended Scotch",
      badges: [{ label: "AGED 12 YRS", score: "SPEYSIDE" }],
      isBestSeller: false,
      description: "An iconic blend of Strathisla single malts and smooth grain whiskies, each aged for a minimum of 12 years. Radiant, warm amber color with wild herbs, heather, honey, and orchard fruits.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-chivas-regal-12.webp", altText: "Chivas Regal 12 Year Old Blended Scotch Whisky bottle in silver presentation box with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey32", title: "1L Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-33",
      title: "Hennessy Very Special (V.S) Cognac",
      handle: "hennessy-vs-cognac",
      category: "WHISKEY",
      country: "🇫🇷 France",
      composition: "🍇 Ugni Blanc Grapes & French Limousin Oak",
      type: "🥃 French V.S Cognac",
      badges: [{ label: "COGNAC", score: "1765" }, { label: "AGED", score: "V.S" }],
      isBestSeller: false,
      description: "The world's most popular Cognac, crafted in Cognac, France since 1765. Masterfully blended from up to 40 eaux-de-vie matured in French Limousin oak barrels, offering rich aromas of toasted oak, roasted almond, and fresh grapes with a vibrant, warming finish.",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-hennessy-vs-cognac.webp", altText: "Bottle of Hennessy V.S Cognac on dark marble bar with Paris Eiffel Tower evening view" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey33", title: "750ml Bottle", price: { amount: "44.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-34",
      title: "Baker's 7 Year Single Barrel Bourbon - 750 mL",
      handle: "bakers-7-year-single-barrel",
      category: "WHISKEY",
      country: "Kentucky, United States",
      composition: "Corn-based bourbon mash; exact ratios not stated by producer",
      type: "Kentucky straight single-barrel bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Standard 7-year single-barrel Baker’s at 107 proof. 750 mL.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bakers-7-year.webp", altText: "Baker's 7 Year Single Barrel 107 Proof Kentucky Straight Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey34", title: "750ml Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-35",
      title: "Bardstown Origin Series High Wheat Bourbon - 750 mL",
      handle: "bardstown-origin-high-wheat",
      category: "WHISKEY",
      country: "Bardstown, Kentucky, United States",
      composition: "53% corn, 39% wheat and 8% malted barley",
      type: "Kentucky straight wheated bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Origin High Wheat, six years and 106 proof. Producer sell sheet confirms UPC 857552008806. 750 mL.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bardstown-origin-high-wheat.webp", altText: "Bardstown Bourbon Company Origin Series High Wheat Kentucky Straight Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey35", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-36",
      title: "Bardstown Origin Series Bottled-in-Bond Bourbon - 750 mL",
      handle: "bardstown-origin-bottled-in-bond",
      category: "WHISKEY",
      country: "Bardstown, Kentucky, United States",
      composition: "68% corn, 20% wheat and 12% malted barley",
      type: "Bottled-in-bond Kentucky straight wheated bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Estate-distilled Origin Bottled-in-Bond, aged six years and bottled at 100 proof. 750 mL.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bardstown-origin-bottled-in-bond.webp", altText: "Bardstown Bourbon Company Origin Series Bottled-in-Bond Kentucky Straight Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey36", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-37",
      title: "Balcones Baby Blue Corn Whisky - 750 mL",
      handle: "balcones-baby-blue-corn-whisky",
      category: "WHISKEY",
      country: "Waco, Texas, United States",
      composition: "Roasted blue corn",
      type: "Texas corn whisky",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Baby Blue pot-distilled corn whisky at 92 proof. 750 mL.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-balcones-baby-blue.webp", altText: "Balcones Baby Blue Roasted Blue Corn Texas Whisky bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey37", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-38",
      title: "Balblair 15 Year Single Malt Scotch Whisky - 750 mL",
      handle: "balblair-15-year-single-malt",
      category: "WHISKEY",
      country: "Edderton, Scottish Highlands, United Kingdom",
      composition: "Malted barley",
      type: "Highland single malt Scotch whisky",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "15-year age statement. Matured in American oak ex-bourbon casks and first-fill ex-sherry oak. 750 mL.",
      priceRange: { minVariantPrice: { amount: "124.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-balblair-15-year.webp", altText: "Balblair 15 Year Old Highland Single Malt Scotch Whisky bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey38", title: "750ml Bottle", price: { amount: "124.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-39",
      title: "Balcones Texas Pot Still Bourbon - 750 mL",
      handle: "balcones-texas-pot-still-bourbon",
      category: "WHISKEY",
      country: "Waco, Texas, United States",
      composition: "Roasted blue corn, Texas wheat, Texas rye and malted barley",
      type: "Texas pot-still straight bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Four-grain bourbon matured in new American oak. 750 mL.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-balcones-texas-pot-still.webp", altText: "Balcones Texas Pot Still Straight Bourbon Whisky bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey39", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-40",
      title: "Backbone Uncut Straight Bourbon - 750 mL",
      handle: "backbone-bourbon-uncut",
      category: "WHISKEY",
      country: "Indiana, United States",
      composition: "75% corn, 21% rye and 4% malted barley",
      type: "Barrel-proof straight bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Backbone Uncut is bottled undiluted. The producer's published batch 29 and original source photo show 116.6 proof / 58.3% ABV. Confirm the inventory batch before using that strength.",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-backbone-bourbon-uncut.webp", altText: "Backbone Bourbon Uncut Batch #29 Straight Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey40", title: "750ml Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-41",
      title: "Bardstown Origin Series Rye Whiskey - 750 mL",
      handle: "bardstown-origin-toasted-cherry-rye",
      category: "WHISKEY",
      country: "Bardstown, Kentucky, United States",
      composition: "95% rye and 5% malted barley",
      type: "Kentucky straight rye whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Origin rye, six years, finished in toasted cherry wood and oak barrels. 750 mL.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bardstown-origin-toasted-cherry-rye.webp", altText: "Bardstown Bourbon Company Origin Series Kentucky Straight Rye Whiskey Finished in Toasted Cherry Wood and Oak Barrels with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey41", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-42",
      title: "2XO American Oak Bourbon - 750 mL",
      handle: "2xo-american-oak-bourbon",
      category: "WHISKEY",
      country: "Kentucky, USA",
      composition: "Corn-forward bourbon mash",
      type: "Kentucky straight bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "American Oak is part of the 2XO Oak Series.",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-2xo-american-oak-bourbon.webp", altText: "2XO American Oak Kentucky Straight Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey42", title: "750ml Bottle", price: { amount: "44.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-43",
      title: "Barrell Foundation Bourbon - 750 mL",
      handle: "barrell-foundation-bourbon",
      category: "WHISKEY",
      country: "United States; blended and bottled in Kentucky",
      composition: "Derived blend mash bill: 73% corn, 23% rye and 4% malted barley",
      type: "Blend of straight bourbon whiskeys",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Standard Foundation blends bourbons from Kentucky, Indiana, Tennessee and Maryland. 100 proof, 750 mL.",
      priceRange: { minVariantPrice: { amount: "55.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-barrell-foundation-bourbon.webp", altText: "Barrell Foundation Bourbon Aged 5 Years A Blend of Straight Bourbon Whiskeys bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey43", title: "750ml Bottle", price: { amount: "55.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-44",
      title: "Barrell Dovetail Whiskey - 750 mL",
      handle: "barrell-dovetail-whiskey",
      category: "WHISKEY",
      country: "United States",
      composition: "Bourbon and other American whiskey components",
      type: "Cask-strength barrel-finished whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "The original Dovetail source bottle shows 125.42 proof / 62.71% ABV. This is the pictured batch. Release strengths vary, so confirm the inventory bottle label. Finished in Cabernet, Port and rum casks.",
      priceRange: { minVariantPrice: { amount: "89.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-barrell-dovetail.webp", altText: "Barrell Dovetail Whiskey Finished in Rum Port and Cabernet Barrels Cask Strength bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey44", title: "750ml Bottle", price: { amount: "89.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-45",
      title: "Compass Box Artist Blend Scotch Whisky - 750 mL",
      handle: "compass-box-artist-blend",
      category: "WHISKEY",
      country: "Scotland, United Kingdom",
      composition: "Malt Scotch whisky, grain Scotch whisky",
      type: "Blended Scotch whisky",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Compass Box Artist Blend 750 mL. The producer lists about 55% malt whisky in the blend.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-compass-box-artist-blend.webp", altText: "Compass Box Artist Blend Scotch Whisky Fruity Creamy Rich bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey45", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-46",
      title: "Barrell Seagrass Rye Whiskey - 750 mL",
      handle: "barrell-seagrass-rye",
      category: "WHISKEY",
      country: "United States and Canada",
      composition: "American and Canadian rye whiskeys",
      type: "Cask-strength barrel-finished rye whiskey blend",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "NC ABC lists this exact UPC at 118.4 proof / 59.2% ABV. This is a regulatory reference value. The source photo has blank proof fields and releases vary, so confirm the inventory bottle label. Finished in rhum, Madeira and apricot-brandy casks.",
      priceRange: { minVariantPrice: { amount: "85.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-barrell-seagrass-rye.webp", altText: "Barrell Seagrass Rye Whiskey Finished in Martinique Rum Madeira and Apricot Brandy Barrels Cask Strength bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey46", title: "750ml Bottle", price: { amount: "85.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-47",
      title: "Widow Jane Baby Jane Bourbon - 750 mL",
      handle: "widow-jane-baby-jane",
      category: "WHISKEY",
      country: "New York and Kentucky, United States",
      composition: "Proprietary Baby Jane heirloom corn; other mash grains undisclosed in the cited release",
      type: "Blend of straight bourbon whiskeys",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Small-batch blend of Brooklyn and Kentucky bourbon. 750 mL.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-widow-jane-baby-jane.webp", altText: "Widow Jane Baby Jane Distilled from Proprietary Heirloom Corn Straight Bourbon Whiskeys bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey47", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-48",
      title: "291 Colorado Barrel Proof Single Barrel Bourbon - 750 mL",
      handle: "291-barrel-proof-colorado-bourbon",
      category: "WHISKEY",
      country: "Colorado, USA",
      composition: "Corn-forward bourbon mash",
      type: "Barrel-proof single-barrel bourbon",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Published reference for this UPC is 63% ABV. Barrel proof varies. The source image shows a 66.9% straight-bourbon bottling, so confirm the pictured expression and batch against the inventory bottle.",
      priceRange: { minVariantPrice: { amount: "119.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-291-barrel-proof-colorado.webp", altText: "291 Barrel Proof Colorado Straight Bourbon Whiskey Finished with Aspen Wood Staves bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey48", title: "750ml Bottle", price: { amount: "119.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-49",
      title: "1792 Small Batch Bourbon - 1.75 L",
      handle: "1792-small-batch-bourbon-175l",
      category: "WHISKEY",
      country: "Kentucky, USA",
      composition: "Corn-forward grain mash with rye",
      type: "Kentucky straight bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "High-rye Small Batch expression in the 1.75 L bottle.",
      priceRange: { minVariantPrice: { amount: "59.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-1792-small-batch-175l.webp", altText: "1792 Small Batch Kentucky Straight Bourbon Whiskey 1.75L bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey49", title: "1.75L Bottle", price: { amount: "59.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-50",
      title: "Aberlour 12 Year Single Malt Scotch Whisky - 750 mL",
      handle: "aberlour-12-year-speyside-single-malt",
      category: "WHISKEY",
      country: "Scotland (Speyside, Aberlour)",
      composition: "Malted barley",
      type: "Speyside single malt Scotch whisky",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Current Pernod Ricard U.S. supplier record for UPC 080432102145 and the original 750 mL bottle photos show 40% ABV / 80 proof. NC ABC has a 43% entry for the same UPC. Use 40% as the U.S. reference and check the inventory label.",
      priceRange: { minVariantPrice: { amount: "64.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-aberlour-12-year.webp", altText: "Aberlour Speyside Single Malt Scotch Whisky Double Cask Matured 12 Years Old bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey50", title: "750ml Bottle", price: { amount: "64.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-51",
      title: "Aberfeldy Highland Single Malt Scotch Whisky - 750 mL",
      handle: "aberfeldy-12-year-highland-single-malt",
      category: "WHISKEY",
      country: "Scotland (Highlands, Aberfeldy)",
      composition: "Malted barley",
      type: "Highland single malt Scotch whisky",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "12 years old. Honeyed malt with fruit, spice and vanilla.",
      priceRange: { minVariantPrice: { amount: "59.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-aberfeldy-12-year.webp", altText: "Aberfeldy Highland Single Malt Scotch Whisky 12 Years in Oak bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey51", title: "750ml Bottle", price: { amount: "59.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-52",
      title: "Ancient Age Bourbon - 1.75 L",
      handle: "ancient-age-bourbon-175l",
      category: "WHISKEY",
      country: "Frankfort, Kentucky, USA",
      composition: "Corn, rye, malted barley",
      type: "Kentucky straight bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Ancient Age 1.75 L, 80 proof. The distillery does not publish the mash proportions.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-ancient-age-bourbon-175l.webp", altText: "Ancient Age Kentucky Straight Bourbon Whiskey 1.75L bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey52", title: "1.75L Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-53",
      title: "1792 Small Batch Bourbon - 750 mL",
      handle: "1792-small-batch-bourbon",
      category: "WHISKEY",
      country: "Kentucky, USA",
      composition: "Corn-forward grain mash with rye",
      type: "Kentucky straight bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "High-rye Small Batch expression in the 750 mL bottle. Label artwork may vary.",
      priceRange: { minVariantPrice: { amount: "30.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-1792-small-batch-bourbon.webp", altText: "1792 Small Batch Kentucky Straight Bourbon Whiskey 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey53", title: "750ml Bottle", price: { amount: "30.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-54",
      title: "1620 Small Batch Bourbon - 750 mL",
      handle: "1620-small-batch-bourbon",
      category: "WHISKEY",
      country: "USA",
      composition: "Corn, rye, malted barley",
      type: "Small batch bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 90-proof Small Batch expression. The distiller lists Full Proof as a separate product.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-1620-small-batch-bourbon.webp", altText: "1620 Distilling Company Small Batch Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey54", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-55",
      title: "Ancient Age Bourbon - 750 mL",
      handle: "ancient-age-bourbon-750ml",
      category: "WHISKEY",
      country: "Frankfort, Kentucky, USA",
      composition: "Corn, rye, malted barley",
      type: "Kentucky straight bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Ancient Age 750 mL, 80 proof.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-ancient-age-bourbon-750ml.webp", altText: "Ancient Age Kentucky Straight Bourbon Whiskey 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey55", title: "750ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-56",
      title: "Angel's Envy Triple Oak Bourbon - 750 mL",
      handle: "angels-envy-triple-oak-bourbon",
      category: "WHISKEY",
      country: "Kentucky, USA",
      composition: "Corn-based bourbon grain mash",
      type: "Oak-finished Kentucky straight bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Angel's Envy Triple Oak 750 mL, 92 proof. Finished in French, Hungarian and Chinkapin oak.",
      priceRange: { minVariantPrice: { amount: "79.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-angels-envy-triple-oak.webp", altText: "Angel's Envy Triple Oak Kentucky Straight Bourbon Whiskey Finished in Hungarian Chinkapin and French Oak Barrels bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey56", title: "750ml Bottle", price: { amount: "79.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-57",
      title: "Angel's Envy Bourbon - 375 mL",
      handle: "angels-envy-port-finish-375ml",
      category: "WHISKEY",
      country: "Kentucky, USA",
      composition: "Corn-based bourbon grain mash",
      type: "Port-finished Kentucky straight bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Angel's Envy Signature Series 375 mL, finished in port wine barrels. Maine lists 86.6 proof for this UPC.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-angels-envy-port-finish-375ml.webp", altText: "Angel's Envy Kentucky Straight Bourbon Whiskey Finished in Port Wine Barrels 375ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey57", title: "375ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-58",
      title: "Augusta 10 Year Single Barrel Bourbon - 750 mL",
      handle: "augusta-buckners-10-year-single-barrel",
      category: "WHISKEY",
      country: "Kentucky, USA",
      composition: "Corn-based bourbon grain mash",
      type: "Single-barrel Kentucky straight bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Buckner's 10 Year source bottle shows 120.4 proof / 60.2% ABV, corroborated by an exact-UPC retailer record. This is a pictured single-barrel value. Confirm the inventory barrel's label.",
      priceRange: { minVariantPrice: { amount: "159.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-augusta-buckners-10-year.webp", altText: "Augusta Distillery Buckner's Single Barrel Aged 10 Years Unfiltered Cask Strength Kentucky Straight Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey58", title: "750ml Bottle", price: { amount: "159.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-59",
      title: "Augusta Old Route 8 Bourbon - 750 mL",
      handle: "augusta-old-route-8-year-single-barrel",
      category: "WHISKEY",
      country: "Kentucky, USA",
      composition: "Corn-based bourbon grain mash",
      type: "Single-barrel Kentucky straight bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Old Route 8 source bottle shows 110 proof / 55% ABV. This is a pictured single-barrel value. Confirm the inventory barrel's label.",
      priceRange: { minVariantPrice: { amount: "119.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-augusta-old-route-8-year.webp", altText: "Augusta Distillery Old Route 8 Single Barrel Cask Strength Traditional Kentucky Straight Bourbon Whiskey Aged 8 Years bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey59", title: "750ml Bottle", price: { amount: "119.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-60",
      title: "Auchentoshan American Oak Single Malt Scotch Whisky - 750 mL",
      handle: "auchentoshan-american-oak-single-malt",
      category: "WHISKEY",
      country: "Glasgow area, Scotland, United Kingdom",
      composition: "Malted barley",
      type: "Lowland single malt Scotch whisky",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Auchentoshan American Oak 750 mL. Triple distilled and matured in American oak ex-bourbon casks.",
      priceRange: { minVariantPrice: { amount: "52.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-auchentoshan-american-oak.webp", altText: "Auchentoshan Single Malt Scotch Whisky American Oak Smooth and Vibrant bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey60", title: "750ml Bottle", price: { amount: "52.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-61",
      title: "Backbone Decade Down Uncut Bourbon - 750 mL",
      handle: "backbone-decade-down-uncut-anniversary",
      category: "WHISKEY",
      country: "Indiana, United States",
      composition: "Corn, rye and malted barley",
      type: "Straight bourbon whiskey, partly sherry-cask finished",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Decade Down Uncut Anniversary Edition blends five- to seven-year bourbons, including a sherry-cask-finished portion. 750 mL.",
      priceRange: { minVariantPrice: { amount: "75.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-backbone-decade-down-anniversary.webp", altText: "Backbone Bourbon Anniversary Edition Decade Down Uncut Straight Bourbon Whiskey bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey61", title: "750ml Bottle", price: { amount: "75.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-62",
      title: "Amaro Montenegro - 750 mL",
      handle: "amaro-montenegro-liqueur",
      category: "WHISKEY",
      country: "Italy (Bologna)",
      composition: "40 botanicals, including spices, citrus peels and roots",
      type: "Italian amaro (herbal liqueur)",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Amaro Montenegro, 750 mL. Bittersweet herbal and citrus profile.",
      priceRange: { minVariantPrice: { amount: "37.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-amaro-montenegro.webp", altText: "Amaro Montenegro Premiata 1885 Specialità bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey62", title: "750ml Bottle", price: { amount: "37.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-63",
      title: "Baileys Chocolate Irish Cream Liqueur - 750 mL",
      handle: "baileys-chocolate-irish-cream-750ml",
      category: "WHISKEY",
      country: "Ireland",
      composition: "Baileys Original Irish Cream and Belgian chocolate",
      type: "Chocolate Irish cream liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Chocolate expression in blue bottle. 750 mL, 31.4 proof.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-baileys-chocolate-irish-cream-750ml.webp", altText: "Baileys Chocolate Irish Cream Liqueur 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey63", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-64",
      title: "10th Mountain Bourbon - 750 mL",
      handle: "10th-mountain-bourbon-whiskey",
      category: "WHISKEY",
      country: "Colorado, USA",
      composition: "Colorado corn, rye, malted barley",
      type: "American bourbon whiskey",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Made with a corn-forward mash and aged in new charred oak.",
      priceRange: { minVariantPrice: { amount: "61.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-10th-mountain-bourbon.webp", altText: "10th Mountain Whiskey & Spirit Company Bourbon Whiskey 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey64", title: "750ml Bottle", price: { amount: "61.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-65",
      title: "Baileys Original Irish Cream - 750 mL",
      handle: "baileys-original-irish-cream-750ml",
      category: "WHISKEY",
      country: "Ireland",
      composition: "Irish whiskey and spirits, Irish dairy cream, chocolate and vanilla flavors",
      type: "Irish cream liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Original Irish Cream, 750 mL bottle.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-baileys-original-irish-cream-750ml.webp", altText: "Baileys The Original Irish Cream Liqueur 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey65", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-66",
      title: "Baileys Espresso Crème Irish Cream Liqueur - 750 mL",
      handle: "baileys-espresso-creme-750ml",
      category: "WHISKEY",
      country: "Ireland",
      composition: "Baileys Original Irish Cream, coffee flavor and other natural flavors",
      type: "Coffee-flavored Irish cream liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Espresso Crème expression. 750 mL, 34 proof.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-baileys-espresso-creme-750ml.webp", altText: "Baileys Irresistible Espresso Crème Liqueur 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey66", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-67",
      title: "B&B D.O.M. Liqueur - 750 mL",
      handle: "bb-dom-liqueur-benedictine-brandy",
      category: "WHISKEY",
      country: "Fécamp, France",
      composition: "Bénédictine herbal liqueur (60%); French brandy (40%)",
      type: "Brandy and herbal liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Blended at Palais Bénédictine and rested in French oak. 750 mL.",
      priceRange: { minVariantPrice: { amount: "38.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bb-dom-liqueur.webp", altText: "B&B D.O.M. Liqueur Bénédictine and Brandy bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey67", title: "750ml Bottle", price: { amount: "38.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-68",
      title: "Baileys Original Irish Cream - 1.75 L",
      handle: "baileys-original-irish-cream-175l",
      category: "WHISKEY",
      country: "Ireland",
      composition: "Irish whiskey and spirits, Irish dairy cream, chocolate and vanilla flavors",
      type: "Irish cream liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Original Irish Cream, 1.75 L bottle.",
      priceRange: { minVariantPrice: { amount: "51.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-baileys-original-irish-cream-175l.webp", altText: "Baileys The Original Irish Cream Liqueur 1.75L bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey68", title: "1.75L Bottle", price: { amount: "51.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-69",
      title: "Wild Turkey American Honey - 50 mL",
      handle: "wild-turkey-american-honey-liqueur-50ml",
      category: "WHISKEY",
      country: "Kentucky, USA",
      composition: "Kentucky bourbon whiskey, honey",
      type: "Bourbon-based honey liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Wild Turkey American Honey 50 mL miniature. The state listing groups the minis in a 12-pack.",
      priceRange: { minVariantPrice: { amount: "1.09", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-wild-turkey-american-honey-50ml.webp", altText: "Wild Turkey American Honey Liqueur 50ml miniature bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey69", title: "50ml Bottle", price: { amount: "1.09", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-70",
      title: "Wild Turkey American Honey Liqueur 1.75L",
      handle: "wild-turkey-american-honey-liqueur-175l",
      category: "WHISKEY",
      country: "United States (Lawrenceburg, Kentucky)",
      composition: "Kentucky bourbon whiskey, honey",
      type: "Bourbon-based honey liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Wild Turkey American Honey 1.75 L, 71 proof. Exceptionally smooth liqueur blended with pure honey and Kentucky bourbon whiskey.",
      priceRange: { minVariantPrice: { amount: "", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-wild-turkey-american-honey-175l.webp", altText: "Wild Turkey American Honey Liqueur 1.75L bottle with a tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey70", title: "1.75L Bottle", price: { amount: "", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-71",
      title: "Wild Turkey American Honey - 375 mL",
      handle: "wild-turkey-american-honey-liqueur-375ml",
      category: "WHISKEY",
      country: "United States (Lawrenceburg, Kentucky)",
      composition: "Kentucky bourbon whiskey and honey",
      type: "Bourbon and honey liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Wild Turkey American Honey, 375 mL. Sweet honey and bourbon profile.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-wild-turkey-american-honey-375ml.webp", altText: "Wild Turkey American Honey Liqueur 375ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey71", title: "375ml Bottle", price: { amount: "14.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-72",
      title: "Wild Turkey American Honey - 750 mL",
      handle: "wild-turkey-american-honey-liqueur-750ml",
      category: "WHISKEY",
      country: "Kentucky, USA",
      composition: "Kentucky bourbon whiskey, honey",
      type: "Bourbon-based honey liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Wild Turkey American Honey 750 mL, 71 proof.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-wild-turkey-american-honey-750ml.webp", altText: "Wild Turkey American Honey Liqueur 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey72", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  // Batch 4 Uploaded Whiskeys
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-73",
      title: "Brother's Bond Straight Bourbon Whiskey - 750 mL",
      handle: "brothers-bond-straight-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 Straight Bourbon Whiskey",
      type: "🥃 Straight Bourbon Whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Brother's Bond Hand Selected Batch Straight Bourbon Whiskey, distilled and crafted in the tradition of great bourbon. 750 mL at 40% ALC/VOL (80 Proof).",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-brothers-bond-straight-bourbon-750ml.webp", altText: "Brother's Bond Straight Bourbon Whiskey 750ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey73", title: "750ml Bottle", price: { amount: "44.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-74",
      title: "Broken Barrel Small Batch Kentucky Straight Bourbon - 750 mL",
      handle: "broken-barrel-small-batch-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 Kentucky Straight Bourbon & Malted Barley",
      type: "🥃 Small Batch Straight Bourbon",
      badges: [{ label: "95 PROOF", score: "47.5% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Broken Barrel Small Batch Kentucky Straight Bourbon Whiskey finished with broken barrel staves. 750 mL bottled at 95 Proof (47.5% ALC/VOL).",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-broken-barrel-small-batch-bourbon-750ml.webp", altText: "Broken Barrel Small Batch Kentucky Straight Bourbon 750ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey74", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-75",
      title: "Breckenridge Whiskey Port Cask Finish - 750 mL",
      handle: "breckenridge-port-cask-finish-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Blend of Whiskeys Finished in Port Casks",
      type: "🥃 Port Cask Finished Whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Breckenridge Colorado Whiskey Port Cask Finish, a blend of whiskeys aged for a minimum of 3 years in new American oak and finished in Port casks. 750 mL at 45% ALC/VOL.",
      priceRange: { minVariantPrice: { amount: "56.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-breckenridge-port-cask-finish-750ml.webp", altText: "Breckenridge Whiskey Port Cask Finish 750ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey75", title: "750ml Bottle", price: { amount: "56.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-76",
      title: "Buchanan's DeLuxe 12 Year Blended Scotch Whisky - 750 mL",
      handle: "buchanans-deluxe-12-year-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Aged 12 Years Scotch Whisky",
      type: "🥃 Blended Scotch Whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Buchanan's DeLuxe Aged 12 Years Blended Scotch Whisky, distilled, blended, and bottled in Scotland by James Buchanan & Co. 750 mL at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-buchanans-deluxe-12yr-scotch-750ml.webp", altText: "Buchanan's DeLuxe 12 Year Blended Scotch Whisky 750ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey76", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-77",
      title: "Brother's Bond American Blended Rye Whiskey - 750 mL",
      handle: "brothers-bond-american-blended-rye-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Four Grain • 77% Rye",
      type: "🥃 American Blended Rye Whiskey",
      badges: [{ label: "95 PROOF", score: "47.5% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Brother's Bond American Blended Rye Whiskey crafted from a four-grain mash with 77% rye. 750 mL bottled at 47.5% ALC/VOL (95 Proof).",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-brothers-bond-blended-rye-750ml.webp", altText: "Brother's Bond American Blended Rye Whiskey 750ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey77", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-78",
      title: "Breckenridge Whiskey PX Cask Finish - 750 mL",
      handle: "breckenridge-px-cask-finish-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Whiskey Finished in Sherry Casks",
      type: "🥃 Sherry Cask Finished Whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Breckenridge Colorado Whiskey PX Cask Finish, aged for a minimum of three years in charred new American oak barrels and finished in sherry casks. 750 mL at 45% ALC/VOL.",
      priceRange: { minVariantPrice: { amount: "56.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-breckenridge-px-cask-finish-750ml.webp", altText: "Breckenridge Whiskey PX Cask Finish 750ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey78", title: "750ml Bottle", price: { amount: "56.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-79",
      title: "Brother's Bond Original Cask Strength Bourbon - 750 mL",
      handle: "brothers-bond-original-cask-strength-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 Uncut & Unfiltered Straight Bourbon",
      type: "🥃 Cask Strength Bourbon",
      badges: [{ label: "115.1 PROOF", score: "57.55% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Brother's Bond Original Cask Strength Straight Bourbon Whiskey, uncut and unfiltered. 750 mL bottled at 57.8% ALC/VOL (115.6 Proof).",
      priceRange: { minVariantPrice: { amount: "84.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-brothers-bond-cask-strength-750ml.webp", altText: "Brother's Bond Original Cask Strength Straight Bourbon Whiskey 750ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey79", title: "750ml Bottle", price: { amount: "84.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
  ,
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-80",
      title: "Bunnahabhain 12 Year Islay Single Malt Scotch Whisky - 750 mL",
      handle: "bunnahabhain-12-year-islay-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland (Islay)",
      composition: "🌾 Natural Colour • Non-Chill Filtered",
      type: "🥃 Islay Single Malt Scotch",
      badges: [{ label: "92.6 PROOF", score: "46.3% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bunnahabhain 12 Year Islay Single Malt Scotch Whisky, small batch distilled in Scotland. Notes of dried fruits, toasted nuts, vanilla, and the coast. Natural colour and non-chill filtered. 750 mL at 46.3% alc./vol.",
      priceRange: { minVariantPrice: { amount: "80.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bunnahabhain-12yr-scotch-750ml.webp", altText: "Bunnahabhain 12 Year Islay Single Malt Scotch Whisky 750ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey80", title: "750ml Bottle", price: { amount: "80.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-81",
      title: "Buchanan's Master Blended Scotch Whisky - 750 mL",
      handle: "buchanans-master-blended-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Master Blender Keith Law Selection",
      type: "🥃 Blended Scotch Whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Buchanan's Master Blended Scotch Whisky, distilled, blended, and bottled in Scotland by James Buchanan & Co. Personal selection of Master Blender Keith Law. 750 mL at 40% Alc/Vol (80 Proof).",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-buchanans-master-scotch-750ml.webp", altText: "Buchanan's Master Blended Scotch Whisky 750ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey81", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-82",
      title: "Bulleit Bourbon Frontier Whiskey - 1.75 L",
      handle: "bulleit-bourbon-frontier-whiskey-175l",
      category: "WHISKEY",
      country: "🇺🇸 United States (Kentucky)",
      composition: "🌽 High-Rye Mashbill & Limestone-Filtered Water",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bulleit Bourbon Frontier Whiskey, Kentucky Straight Bourbon Whiskey made using a high-rye mashbill and pure Kentucky limestone-filtered water. 1.75 L bottled at 45% ALC BY VOL (90 Proof).",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bulleit-bourbon-175l.webp", altText: "Bulleit Bourbon Frontier Whiskey 1.75L bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey82", title: "1.75L Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-83",
      title: "Bulleit 95 Rye Frontier Whiskey - 375 mL",
      handle: "bulleit-95-rye-frontier-whiskey-375ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 95% Rye Mash",
      type: "🥃 Straight American Rye Whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bulleit 95 Rye Frontier Whiskey, Straight American Rye Whiskey made using a 95% rye mash. 375 mL bottled at 45% ALC BY VOL (90 Proof).",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bulleit-95-rye-375ml.webp", altText: "Bulleit 95 Rye Frontier Whiskey 375ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey83", title: "375ml Bottle", price: { amount: "20.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-84",
      title: "Bulleit 95 Rye Frontier Whiskey - 1.75 L",
      handle: "bulleit-95-rye-frontier-whiskey-175l",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 95% Rye Mash",
      type: "🥃 Straight American Rye Whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bulleit 95 Rye Frontier Whiskey, Straight American Rye Whiskey made using a 95% rye mash. 1.75 L bottled at 45% ALC BY VOL (90 Proof).",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bulleit-95-rye-175l.webp", altText: "Bulleit 95 Rye Frontier Whiskey 1.75L bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey84", title: "1.75L Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-85",
      title: "Bulleit Bourbon Frontier Whiskey - 375 mL",
      handle: "bulleit-bourbon-frontier-whiskey-375ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Kentucky)",
      composition: "🌽 Kentucky Straight Bourbon Whiskey",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bulleit Bourbon Frontier Whiskey, Kentucky Straight Bourbon Whiskey. 375 mL bottled at 45% alc/vol.",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bulleit-bourbon-375ml.webp", altText: "Bulleit Bourbon Frontier Whiskey 375ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey85", title: "375ml Bottle", price: { amount: "20.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-86",
      title: "Bulleit Bourbon Frontier Whiskey - 750 mL",
      handle: "bulleit-bourbon-frontier-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Kentucky)",
      composition: "🌽 High-Rye Mashbill & Limestone-Filtered Water",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bulleit Bourbon Frontier Whiskey, Kentucky Straight Bourbon Whiskey made using a high-rye mashbill and pure Kentucky limestone-filtered water. 750 mL bottled at 45% ALC BY VOL (90 Proof).",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bulleit-bourbon-750ml.webp", altText: "Bulleit Bourbon Frontier Whiskey 750ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey86", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
  ,
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-87",
      title: "Canadian Club Classic 12 Year Blended Canadian Whisky - 1.75 L",
      handle: "canadian-club-classic-12-year-175l",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blended Canadian Whisky • Aged 12 Years",
      type: "🥃 Blended Canadian Whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Canadian Club Classic Aged 12 Years Blended Canadian Whisky (Est. 1858). Smooth and refined character. 1.75 L at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-canadian-club-12yr-175l.webp", altText: "Canadian Club Classic 12 Year Blended Canadian Whisky 1.75L bottle with rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey87", title: "1.75L Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-88",
      title: "Canadian Club Reserve 9 Year Blended Canadian Whisky - 1.75 L",
      handle: "canadian-club-reserve-9-year-175l",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blended Canadian Whisky • Aged 9 Years",
      type: "🥃 Blended Canadian Whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Canadian Club Reserve Ultra Aged 9 Years Blended Canadian Whisky (Est. 1858), aged 9 years for a balanced spice and oak finish. 1.75 L at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "32.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-canadian-club-reserve-9yr-175l.webp", altText: "Canadian Club Reserve 9 Year Blended Canadian Whisky 1.75L bottle with rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey88", title: "1.75L Bottle", price: { amount: "32.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-89",
      title: "Canadian Club Reserve 9 Year Blended Canadian Whisky - 750 mL",
      handle: "canadian-club-reserve-9-year-750ml",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blended Canadian Whisky • Aged 9 Years",
      type: "🥃 Blended Canadian Whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Canadian Club Reserve Aged 9 Years Blended Canadian Whisky (Est. 1858), aged 9 years for a balanced spice and oak finish. 750 mL at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-canadian-club-reserve-9yr-750ml.webp", altText: "Canadian Club Reserve 9 Year Blended Canadian Whisky 750ml bottle with rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey89", title: "750ml Bottle", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-90",
      title: "Canadian Mist Blended Canadian Whisky - 1.75 L",
      handle: "canadian-mist-canadian-whisky-175l",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Canadian Whisky with Natural Flavors",
      type: "🥃 Blended Canadian Whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Canadian Mist Canadian Whisky with natural flavors, a blend known for its mellow character and smooth taste. 1.75 L at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-canadian-mist-175l.webp", altText: "Canadian Mist Blended Canadian Whisky 1.75L bottle with rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey90", title: "1.75L Bottle", price: { amount: "18.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-91",
      title: "Canadian Club Classic 12 Year Blended Canadian Whisky - 750 mL",
      handle: "canadian-club-classic-12-year-750ml",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blended Canadian Whisky • Aged 12 Years",
      type: "🥃 Blended Canadian Whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Canadian Club Classic Aged 12 Years Blended Canadian Whisky (Est. 1858), aged 12 years for superior character with rich toffee and oak notes. 750 mL at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "23.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-canadian-club-12yr-750ml.webp", altText: "Canadian Club Classic 12 Year Blended Canadian Whisky 750ml bottle with rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey91", title: "750ml Bottle", price: { amount: "23.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-92",
      title: "Puncher's Chance Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "punchers-chance-kentucky-straight-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Kentucky)",
      composition: "🌽 Kentucky Straight Bourbon Whiskey",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Puncher's Chance Kentucky Straight Bourbon Whiskey. 750 mL bottled at 45% ALC./VOL.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-punchers-chance-bourbon-750ml.webp", altText: "Puncher's Chance Kentucky Straight Bourbon Whiskey 750ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey92", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-93",
      title: "Isaac Bowman Port Barrel Finished Straight Bourbon Whiskey - 750 mL",
      handle: "isaac-bowman-port-barrel-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Virginia)",
      composition: "🌽 Small Batch • Copper Distilled • Port Barrel Finished",
      type: "🥃 Straight Bourbon Whiskey",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Isaac Bowman Pioneer Spirit Straight Bourbon Whiskey (A. Smith Bowman), small batch and copper distilled in Virginia, finished in port barrels. 750 mL bottled at 46% ALC/VOL (92 Proof).",
      priceRange: { minVariantPrice: { amount: "43.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-isaac-bowman-port-barrel-750ml.webp", altText: "Isaac Bowman Port Barrel Finished Straight Bourbon Whiskey 750ml bottle with rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey93", title: "750ml Bottle", price: { amount: "43.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
  ,
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-94",
      title: "Bird Dog Blackberry Flavored Whiskey - 750 mL",
      handle: "bird-dog-blackberry-flavored-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🫐 Blackberry Flavored Whiskey",
      type: "🥃 Flavored Whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bird Dog Blackberry Flavored Whiskey. 750 mL bottled at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bird-dog-blackberry-750ml.webp", altText: "Bird Dog Blackberry Flavored Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey94", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-95",
      title: "Bird Dog Peach Flavored Whiskey - 750 mL",
      handle: "bird-dog-peach-flavored-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍑 Peach Flavored Whiskey",
      type: "🥃 Flavored Whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bird Dog Peach Flavored Whiskey. 750 mL bottled at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bird-dog-peach-750ml.webp", altText: "Bird Dog Peach Flavored Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey95", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-96",
      title: "Bird Dog Peanut Butter Flavored Whiskey - 750 mL",
      handle: "bird-dog-peanut-butter-flavored-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🥜 Peanut Butter Flavored Whiskey",
      type: "🥃 Flavored Whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bird Dog Peanut Butter Flavored Whiskey. 750 mL bottled at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bird-dog-peanut-butter-750ml.webp", altText: "Bird Dog Peanut Butter Flavored Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey96", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-97",
      title: "Bird Dog Strawberry Flavored Whiskey - 750 mL",
      handle: "bird-dog-strawberry-flavored-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍓 Strawberry Flavored Whiskey",
      type: "🥃 Flavored Whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bird Dog Strawberry Flavored Whiskey. 750 mL bottled at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bird-dog-strawberry-750ml.webp", altText: "Bird Dog Strawberry Flavored Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey97", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-98",
      title: "Black Maple Hill Oregon Straight Bourbon Whiskey - 750 mL",
      handle: "black-maple-hill-oregon-straight-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Oregon)",
      composition: "🌽 Premium Small Batch • Aged in Select White Oak Casks",
      type: "🥃 Oregon Straight Bourbon Whiskey",
      badges: [{ label: "95 PROOF", score: "47.5% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Black Maple Hill Limited Edition Oregon Straight Bourbon Whiskey, handmade premium small batch whiskey aged in select white oak casks. 750 mL at 47.5% alc. by vol. (95 Proof).",
      priceRange: { minVariantPrice: { amount: "84.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-black-maple-hill-bourbon-750ml.webp", altText: "Black Maple Hill Oregon Straight Bourbon Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey98", title: "750ml Bottle", price: { amount: "84.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-99",
      title: "Black Maple Hill Oregon Straight Rye Whiskey - 750 mL",
      handle: "black-maple-hill-oregon-straight-rye-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Oregon)",
      composition: "🌾 Premium Small Batch • Aged in Select White Oak Casks",
      type: "🥃 Oregon Straight Rye Whiskey",
      badges: [{ label: "95 PROOF", score: "47.5% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Black Maple Hill Limited Edition Oregon Straight Rye Whiskey, handmade premium small batch whiskey aged in select white oak casks. 750 mL at 47.5% alc. by vol. (95 Proof).",
      priceRange: { minVariantPrice: { amount: "84.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-black-maple-hill-rye-750ml.webp", altText: "Black Maple Hill Oregon Straight Rye Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey99", title: "750ml Bottle", price: { amount: "84.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-100",
      title: "Black Velvet Original Blended Canadian Whisky - 1.75 L",
      handle: "black-velvet-blended-canadian-whisky-175l",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blended Canadian Whisky",
      type: "🥃 Blended Canadian Whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Black Velvet Original Imported Blended Canadian Whisky, blended at birth for whisky smooth as velvet. 1.75 L bottled at 40% ALC BY VOL (80 Proof).",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-black-velvet-canadian-175l.webp", altText: "Black Velvet Blended Canadian Whisky 1.75L bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey100", title: "1.75L Bottle", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
  ,
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-101",
      title: "Blue Note Unfiltered Straight Rye Whiskey - 750 mL",
      handle: "blue-note-unfiltered-straight-rye-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Unfiltered • Small Batch Straight Rye Whiskey",
      type: "🥃 Straight Rye Whiskey",
      badges: [{ label: "93 PROOF", score: "46.5% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Blue Note Unfiltered Small Batch Straight Rye Whiskey by B.R. Distilling Company. 750 mL bottled at 46.5% ALC./VOL. (93 Proof).",
      priceRange: { minVariantPrice: { amount: "36.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-blue-note-rye-750ml.webp", altText: "Blue Note Unfiltered Straight Rye Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey101", title: "750ml Bottle", price: { amount: "36.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-102",
      title: "Black Velvet Reserve 8 Year Blended Canadian Whisky - 1.75 L",
      handle: "black-velvet-reserve-8-year-canadian-whisky",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Barrel-Aged in Oak • Aged 8 Years",
      type: "🥃 Blended Canadian Whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Black Velvet Reserve Imported Blended Canadian Whisky (Est. 1951), barrel-aged in oak for 8 years. Bottled at 40% ALC. BY VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "28.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-black-velvet-reserve-8yr.webp", altText: "Black Velvet Reserve 8 Year Blended Canadian Whisky bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey102", title: "1.75L Bottle", price: { amount: "28.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-103",
      title: "Blue Note Juke Joint Unfiltered Straight Bourbon Whiskey - 750 mL",
      handle: "blue-note-juke-joint-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Tennessee)",
      composition: "🌽 Unfiltered • Crafted in Memphis",
      type: "🥃 Straight Bourbon Whiskey",
      badges: [{ label: "93 PROOF", score: "46.5% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Blue Note Juke Joint Unfiltered Straight Bourbon Whiskey crafted in Memphis by B.R. Distilling Company. 750 mL bottled at 46.5% ALC./VOL. (93 Proof).",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-blue-note-juke-joint-750ml.webp", altText: "Blue Note Juke Joint Unfiltered Straight Bourbon Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey103", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-104",
      title: "Boondocks 8 Year Old Port Barrel Finished Straight Bourbon Whiskey - 750 mL",
      handle: "boondocks-8-year-port-barrel-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Kentucky)",
      composition: "🌽 8 Year Old Straight Bourbon • Finished in Port Barrels",
      type: "🥃 Straight Bourbon Whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Boondocks 8 Year Old Straight Bourbon Whiskey from Bardstown, Kentucky, finished in port barrels by Master Distiller David E. Scheurich. 750 mL bottled at 45% alc./vol. (90 Proof).",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-boondocks-8yr-port-barrel-750ml.webp", altText: "Boondocks 8 Year Old Port Barrel Finished Straight Bourbon Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey104", title: "750ml Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-105",
      title: "Blue Run Emerald Kentucky Straight Rye Whiskey - 750 mL",
      handle: "blue-run-emerald-rye-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Kentucky)",
      composition: "🌾 Kentucky Straight Rye Whiskey",
      type: "🥃 Kentucky Straight Rye Whiskey",
      badges: [{ label: "116.7 PROOF", score: "58.35% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Blue Run Emerald Kentucky Straight Rye Whiskey by Blue Run Spirits. 750 mL bottled at 57.35% ALC/VOL (114.7 Proof).",
      priceRange: { minVariantPrice: { amount: "109.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-blue-run-emerald-rye-750ml.webp", altText: "Blue Run Emerald Kentucky Straight Rye Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey105", title: "750ml Bottle", price: { amount: "109.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-106",
      title: "Blackened x Wes Henderson Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "blackened-wes-henderson-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Kentucky)",
      composition: "🌽 Cask Strength • Finished in White Port Wine Casks",
      type: "🥃 Cask Strength Bourbon",
      badges: [{ label: "116.2 PROOF", score: "58.1% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Blackened x Wes Henderson Master of Whiskey Series Limited Edition Kentucky Straight Bourbon Whiskey, Louisville, finished in white port wine casks. 750 mL at Cask Strength 58.1% ALC/VOL (116.2 Proof).",
      priceRange: { minVariantPrice: { amount: "104.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-blackened-wes-henderson-bourbon-750ml.webp", altText: "Blackened x Wes Henderson Kentucky Straight Bourbon Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey106", title: "750ml Bottle", price: { amount: "104.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-107",
      title: "Bowman Brothers Small Batch Virginia Straight Bourbon Whiskey - 750 mL",
      handle: "bowman-brothers-small-batch-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Virginia)",
      composition: "🌽 Small Batch • Copper Distilled",
      type: "🥃 Straight Bourbon Whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bowman Brothers Pioneer Spirit Small Batch Virginia Straight Bourbon Whiskey (A. Smith Bowman), small batch and copper distilled in Virginia. 750 mL bottled at 45% ALC/VOL (90 Proof).",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bowman-brothers-small-batch-750ml.webp", altText: "Bowman Brothers Small Batch Virginia Straight Bourbon Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey107", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
  ,
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-108",
      title: "Bowmore 15 Year Old Darkest Islay Single Malt Scotch Whisky - 750 mL",
      handle: "bowmore-15-year-darkest-islay-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland (Islay)",
      composition: "🌾 Sherry Cask Finished • Aged 15 Years",
      type: "🥃 Islay Single Malt Scotch",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bowmore Darkest Aged 15 Years Islay Single Malt Scotch Whisky (Estd. 1779), finished in sherry casks and distilled & bottled in Scotland. 750 mL at 43% alc./vol.",
      priceRange: { minVariantPrice: { amount: "129.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bowmore-15yr-darkest-750ml.webp", altText: "Bowmore 15 Year Old Darkest Islay Single Malt Scotch Whisky 750ml bottle with rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey108", title: "750ml Bottle", price: { amount: "129.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-109",
      title: "McAfee's Benchmark Old No. 8 Kentucky Straight Bourbon Whiskey - 50 mL",
      handle: "benchmark-old-no-8-bourbon-50ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Kentucky)",
      composition: "🌽 Kentucky Straight Bourbon Whiskey",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "McAfee's Benchmark Old No. 8 Brand Kentucky Straight Bourbon Whiskey, distilled, aged & bottled by Buffalo Trace Distillery, Frankfort, KY. 50 mL at 40% ALC BY VOL (80 Proof).",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-benchmark-old-no-8-50ml.webp", altText: "McAfee's Benchmark Old No. 8 Kentucky Straight Bourbon Whiskey 50ml bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey109", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-110",
      title: "Basil Hayden Kentucky Straight Bourbon Whiskey - 1.75 L",
      handle: "basil-hayden-kentucky-straight-bourbon-175l",
      category: "WHISKEY",
      country: "🇺🇸 United States (Kentucky)",
      composition: "🌽 Small Batch Kentucky Straight Bourbon",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Basil Hayden Small Batch Kentucky Straight Bourbon Whiskey artfully aged by The James B. Beam Distilling Co., Clermont and Frankfort, Kentucky. 1.75 L at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "85.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-basil-hayden-175l.webp", altText: "Basil Hayden Kentucky Straight Bourbon Whiskey 1.75L bottle with rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey110", title: "1.75L Bottle", price: { amount: "85.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-111",
      title: "McAfee's Benchmark Old No. 8 Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "benchmark-old-no-8-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Kentucky)",
      composition: "🌽 Kentucky Sour Mash Straight Bourbon",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "McAfee's Benchmark Old No. 8 Brand Kentucky Sour Mash Straight Bourbon Whiskey, distilled, aged & bottled by Buffalo Trace Distillery, Frankfort, KY. 750 mL at 40% ALC BY VOL (80 Proof).",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-benchmark-old-no-8-750ml.webp", altText: "McAfee's Benchmark Old No. 8 Kentucky Straight Bourbon Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey111", title: "750ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-112",
      title: "Bradshaw Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "bradshaw-kentucky-straight-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States (Kentucky)",
      composition: "🌽 Kentucky Straight Bourbon Whiskey",
      type: "🥃 Kentucky Straight Bourbon",
      badges: [{ label: "103.8 PROOF", score: "51.9% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bradshaw Kentucky Straight Bourbon Whiskey crafted in the heart of Kentucky bourbon country. 750 mL bottled at 51.9% ALC. BY VOL. (103.8 Proof).",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bradshaw-bourbon-750ml.webp", altText: "Bradshaw Kentucky Straight Bourbon Whiskey 750ml bottle with crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey112", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-113",
      title: "Benriach The Original Ten Speyside Single Malt Scotch Whisky - 750 mL",
      handle: "benriach-the-original-ten-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland (Speyside)",
      composition: "🌾 Three Cask Matured (Bourbon, Sherry & Virgin Oak)",
      type: "🥃 Speyside Single Malt Scotch",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Benriach The Original Ten Speyside Single Malt Scotch Whisky, three cask matured for 10 years in bourbon, sherry, and virgin oak casks. Distilled and bottled in Scotland. 750 mL at 43% ALC./VOL.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-benriach-original-ten-750ml.webp", altText: "Benriach The Original Ten Speyside Single Malt Scotch Whisky 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey113", title: "750ml Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-114",
      title: "Benriach The Smoky Twelve Speyside Single Malt Scotch Whisky - 750 mL",
      handle: "benriach-the-smoky-twelve-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland (Speyside)",
      composition: "🌾 Three Cask Matured (Bourbon, Sherry & Marsala Wine)",
      type: "🥃 Speyside Single Malt Scotch",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Benriach The Smoky Twelve Speyside Single Malt Scotch Whisky, three cask matured for 12 years in bourbon, sherry, and Marsala wine casks. Distilled and bottled in Scotland. 750 mL at 46% ALC./VOL.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-benriach-smoky-twelve-750ml.webp", altText: "Benriach The Smoky Twelve Speyside Single Malt Scotch Whisky 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey114", title: "750ml Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
  ,
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-115",
      title: "Benriach The Twelve Speyside Single Malt Scotch Whisky - 750 mL",
      handle: "benriach-the-twelve-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland (Speyside)",
      composition: "🌾 Three Cask Matured (Bourbon, Sherry & Port Wood)",
      type: "🥃 Speyside Single Malt Scotch",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Benriach The Twelve Speyside Single Malt Scotch Whisky, three cask matured for 12 years in bourbon, sherry, and port wood casks. Distilled and bottled in Scotland. 750 mL at 46% ALC./VOL.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-benriach-the-twelve-750ml.webp", altText: "Benriach The Twelve Speyside Single Malt Scotch Whisky 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey115", title: "750ml Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-116",
      title: "Bird Dog Apple Flavored Whiskey - 750 mL",
      handle: "bird-dog-apple-flavored-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍎 Apple Flavored Whiskey",
      type: "🥃 Flavored Whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bird Dog Apple Flavored Whiskey. 750 mL bottled at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bird-dog-apple-750ml.webp", altText: "Bird Dog Apple Flavored Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey116", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-117",
      title: "Bib & Tucker Aged 6 Years Small Batch Bourbon Whiskey - 750 mL",
      handle: "bib-and-tucker-6-year-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌽 Small Batch Bourbon • Aged 6 Years",
      type: "🥃 Small Batch Bourbon Whiskey",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bib & Tucker Small Batch Bourbon Whiskey aged 6 years. Bottled at 46% ALC. BY VOL. (92 Proof).",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bib-and-tucker-6yr.webp", altText: "Bib & Tucker Aged 6 Years Small Batch Bourbon Whiskey bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey117", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-118",
      title: "Bernheim Original 7 Years Aged Kentucky Straight Wheat Whiskey - 750 mL",
      handle: "bernheim-original-7-year-wheat-whiskey",
      category: "WHISKEY",
      country: "🇺🇸 United States (Kentucky)",
      composition: "🌾 7 Years Aged • Small Batch Straight Wheat Whiskey",
      type: "🥃 Kentucky Straight Wheat Whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bernheim Original Small Batch Kentucky Straight Wheat Whiskey aged 7 years. Bottled at 45% ALC./VOL. (90 Proof).",
      priceRange: { minVariantPrice: { amount: "36.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bernheim-original-7yr-wheat.webp", altText: "Bernheim Original 7 Years Aged Kentucky Straight Wheat Whiskey bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey118", title: "750ml Bottle", price: { amount: "36.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-119",
      title: "Bird Dog Black Cherry Flavored Whiskey - 750 mL",
      handle: "bird-dog-black-cherry-flavored-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍒 Black Cherry Flavored Whiskey",
      type: "🥃 Flavored Whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bird Dog Black Cherry Flavored Whiskey. 750 mL bottled at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-bird-dog-black-cherry-750ml.webp", altText: "Bird Dog Black Cherry Flavored Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey119", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-120",
      title: "Crown Royal Vanilla Flavored Whisky - 200 mL",
      handle: "crown-royal-vanilla-compact-bottle",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blended Canadian whisky with Madagascar Bourbon vanilla flavor",
      type: "🥃 Vanilla-flavored Canadian whisky",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists this U.S. expression at 70 proof.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-vanilla-compact.webp", altText: "Crown Royal Vanilla Flavored Whisky - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey120", title: "200ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-121",
      title: "Cumberland Falls Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "cumberland-falls-4yr-kentucky-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn-based grain mash aged in new charred oak barrels",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer identifies Owensboro as the distillation and bottling location. Maine matches this UPC to its four-year, 86-proof bottling.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-cumberland-falls-4yr-bourbon.webp", altText: "Cumberland Falls 4 Year Kentucky Straight Bourbon Whiskey bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey121", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-122",
      title: "Crown Royal Fine De Luxe Canadian Whisky - 200 mL",
      handle: "crown-royal-deluxe-canadian-whisky-200ml",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blend of matured Canadian grain whiskies, including rye whisky",
      type: "🥃 Blended Canadian whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Fine De Luxe is the 80-proof U.S. expression.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-deluxe-200ml.webp", altText: "Crown Royal Fine De Luxe Canadian Whisky - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey122", title: "200ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-123",
      title: "Crown Royal Regal Apple Flavored Whisky - 100 mL",
      handle: "crown-royal-regal-apple-traveler-flask",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🍏 Blended Canadian whiskies with Regal Gala apple flavor",
      type: "🥃 Apple-flavored Canadian whisky",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 100 mL Regal Apple is bottled at 70 proof.",
      priceRange: { minVariantPrice: { amount: "4.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-apple-traveler-flask.webp", altText: "Crown Royal Regal Apple Flavored Whisky - 100 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey123", title: "100ml Bottle", price: { amount: "4.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-124",
      title: "Crown Royal Fine De Luxe Canadian Whisky - 100 mL",
      handle: "crown-royal-deluxe-traveler-flask",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blend of matured Canadian grain whiskies, including rye whisky",
      type: "🥃 Blended Canadian whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Iowa 100 mL, 80-proof listing uses the expanded UPC 082000007807.",
      priceRange: { minVariantPrice: { amount: "4.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-deluxe-traveler-flask.webp", altText: "Crown Royal Fine De Luxe Canadian Whisky - 100 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey124", title: "100ml Bottle", price: { amount: "4.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-125",
      title: "Crown Royal Vanilla Flavored Whisky - 375 mL",
      handle: "crown-royal-vanilla-375ml",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blended Canadian whisky with Madagascar Bourbon vanilla flavor",
      type: "🥃 Vanilla-flavored Canadian whisky",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists this U.S. expression at 70 proof.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-vanilla-375ml.webp", altText: "Crown Royal Vanilla Flavored Whisky - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey125", title: "375ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-126",
      title: "Crown Royal Peach Flavored Whisky - 750 mL",
      handle: "crown-royal-peach-flavored-whisky",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🍑 Blended Canadian whisky with Georgia peach flavor",
      type: "🥃 Peach-flavored Canadian whisky",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists this U.S. expression at 70 proof.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-peach-whisky.webp", altText: "Crown Royal Peach Flavored Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey126", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-127",
      title: "Crown Royal Regal Apple Flavored Whisky - 50 mL",
      handle: "crown-royal-regal-apple-hip-flask",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🍏 Blended Canadian whiskies with Regal Gala apple flavor",
      type: "🥃 Apple-flavored Canadian whisky",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 50 mL Regal Apple is bottled at 70 proof.",
      priceRange: { minVariantPrice: { amount: "2.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-apple-hip-flask.webp", altText: "Crown Royal Regal Apple Flavored Whisky - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey127", title: "50ml Bottle", price: { amount: "2.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-128",
      title: "Crown Royal Regal Apple Flavored Whisky - 1.75 L",
      handle: "crown-royal-regal-apple-175l",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🍏 Blended Canadian whisky with Regal Gala apple flavor",
      type: "🥃 Apple-flavored Canadian whisky",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists this U.S. expression at 70 proof.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-apple-175l.webp", altText: "Crown Royal Regal Apple Flavored Whisky - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey128", title: "1.75L Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-129",
      title: "Crown Royal Vanilla Flavored Whisky - 50 mL",
      handle: "crown-royal-vanilla-hip-flask",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blended Canadian whisky with Madagascar Bourbon vanilla flavor",
      type: "🥃 Vanilla-flavored Canadian whisky",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists this U.S. expression at 70 proof.",
      priceRange: { minVariantPrice: { amount: "2.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-vanilla-hip-flask.webp", altText: "Crown Royal Vanilla Flavored Whisky - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey129", title: "50ml Bottle", price: { amount: "2.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-130",
      title: "Crown Royal Regal Apple Flavored Whisky - 375 mL",
      handle: "crown-royal-regal-apple-classic-bottle",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🍏 Blended Canadian whiskies with Regal Gala apple flavor",
      type: "🥃 Apple-flavored Canadian whisky",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 375 mL Regal Apple is bottled at 70 proof.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-apple-classic.webp", altText: "Crown Royal Regal Apple Flavored Whisky - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey130", title: "375ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-131",
      title: "Crown Royal Fine De Luxe Canadian Whisky - 375 mL",
      handle: "crown-royal-deluxe-375ml",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blend of matured Canadian grain whiskies, including rye whisky",
      type: "🥃 Blended Canadian whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Fine De Luxe is the 80-proof U.S. expression.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-deluxe-375ml.webp", altText: "Crown Royal Fine De Luxe Canadian Whisky - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey131", title: "375ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-132",
      title: "Crown Royal Vanilla Flavored Whisky - 750 mL",
      handle: "crown-royal-vanilla-whisky",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blended Canadian whisky with Madagascar Bourbon vanilla flavor",
      type: "🥃 Vanilla-flavored Canadian whisky",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists this U.S. expression at 70 proof.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-vanilla-whisky.webp", altText: "Crown Royal Vanilla Flavored Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey132", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-133",
      title: "Cedar Ridge Wheat Whiskey - 750 mL",
      handle: "cedar-ridge-wheat-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 100% malted white winter wheat",
      type: "🥃 Wheat whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Aged two years in American oak. Iowa lists the matching 750 mL SKU at 80 proof.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-cedar-ridge-wheat-750ml.webp", altText: "Cedar Ridge Wheat Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey133", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-134",
      title: "Chicken Cock Double Oak 8 Year Kentucky Whiskey - 750 mL",
      handle: "chicken-cock-double-oak-8yr-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 80.5% corn, 11% rye and 8.5% malted barley",
      type: "🥃 Eight-year double-oaked Kentucky whiskey",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The eight-year release was aged in used bourbon barrels and then new American white oak. Bottled at 92 proof.",
      priceRange: { minVariantPrice: { amount: "94.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-chicken-cock-double-oak-750ml.webp", altText: "Chicken Cock Double Oak Aged 8 Years Kentucky Whiskey 750ml bottle with rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey134", title: "750ml Bottle", price: { amount: "94.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-135",
      title: "Chicken Cock Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "chicken-cock-kentucky-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 70% corn, 21% rye and 9% malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists a minimum age of four years and a bottling strength of 90 proof.",
      priceRange: { minVariantPrice: { amount: "57.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-chicken-cock-bourbon-750ml.webp", altText: "Chicken Cock Kentucky Straight Bourbon Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey135", title: "750ml Bottle", price: { amount: "57.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-136",
      title: "Chivas Regal 12 Year Blended Scotch Whisky - 1.75 L",
      handle: "chivas-regal-12-year-scotch-175l",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malt and grain Scotch whiskies",
      type: "🥃 12-year blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The youngest whisky in the blend is at least 12 years old.",
      priceRange: { minVariantPrice: { amount: "59.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-chivas-regal-12yr-175l.webp", altText: "Chivas Regal 12 Years Blended Scotch Whisky 1.75L bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey136", title: "1.75L Bottle", price: { amount: "59.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-137",
      title: "Chivas Regal XV 15 Year Blended Scotch Whisky - 750 mL",
      handle: "chivas-regal-15-year-xv-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malt and grain Scotch whiskies",
      type: "🥃 15-year blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. brand page lists at least 15 years of maturation and a Cognac cask finish for part of the blend.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-chivas-regal-15yr-xv-750ml.webp", altText: "Chivas Regal XV Aged 15 Years Blended Scotch Whisky 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey137", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-138",
      title: "Clermont Steep American Single Malt Whiskey - 750 mL",
      handle: "clermont-steep-american-single-malt-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 100% American malted barley",
      type: "🥃 American single malt whiskey",
      badges: [{ label: "94 PROOF", score: "47% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Distilled by the James B. Beam Distilling Co. and bottled at 94 proof.",
      priceRange: { minVariantPrice: { amount: "59.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-clermont-steep-single-malt-750ml.webp", altText: "Clermont Steep American Single Malt Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey138", title: "750ml Bottle", price: { amount: "59.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-139",
      title: "Coppercraft Straight Rye Whiskey - 750 mL",
      handle: "coppercraft-straight-rye-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Rye-based grain mash; blend of distilled and sourced rye whiskeys",
      type: "🥃 American straight rye whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Coppercraft combines its own and sourced rye barrels. The producer lists this 750 mL expression at 90 proof.",
      priceRange: { minVariantPrice: { amount: "45.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-coppercraft-straight-rye-750ml.webp", altText: "Coppercraft Distillery Straight Rye Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey139", title: "750ml Bottle", price: { amount: "45.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-140",
      title: "Candy Corn Flavored Whiskey - 750 mL",
      handle: "candy-corn-flavored-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍬 American whiskey, cane sugar and natural flavors",
      type: "🥃 Candy corn-flavored whiskey",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Dehner Distillery makes the flavored whiskey. Iowa lists this 750 mL UPC at 70 proof.",
      priceRange: { minVariantPrice: { amount: "28.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-candy-corn-flavored-750ml.webp", altText: "Candy Corn Flavored Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey140", title: "750ml Bottle", price: { amount: "28.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-141",
      title: "Crown Royal Regal Apple Flavored Whisky - 200 mL",
      handle: "crown-royal-regal-apple-compact-bottle",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🍏 Blended Canadian whiskies with Regal Gala apple flavor",
      type: "🥃 Apple-flavored Canadian whisky",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 200 mL Regal Apple is bottled at 70 proof.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-apple-compact.webp", altText: "Crown Royal Regal Apple Flavored Whisky - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey141", title: "200ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-142",
      title: "Castle & Key Restoration Rye Whiskey - 750 mL",
      handle: "castle-and-key-restoration-rye-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 63% rye, 20% malted barley and 17% yellow corn",
      type: "🥃 Kentucky straight rye whiskey",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists the pictured release at 100 proof. Restoration Rye strength varies by batch. Check the batch and proof on the store bottle.",
      priceRange: { minVariantPrice: { amount: "47.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-castle-key-restoration-rye-750ml.webp", altText: "Castle and Key Restoration Rye Kentucky Straight Rye Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey142", title: "750ml Bottle", price: { amount: "47.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-143",
      title: "Corner Creek Select Cask & Small Batch Bourbon - 750 mL",
      handle: "corner-creek-small-batch-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn-based bourbon mash",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This UPC identifies the 90-proof Select Cask & Small Batch bottling.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-corner-creek-small-batch-bourbon.webp", altText: "Corner Creek Select Cask & Small Batch Kentucky Straight Bourbon Whiskey bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey143", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-144",
      title: "Cream of Kentucky Cask Strength Bourbon - 750 mL",
      handle: "cream-of-kentucky-cask-strength-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malt; proportions vary by release",
      type: "🥃 Cask-strength Kentucky straight bourbon",
      badges: [{ label: "119.6 PROOF", score: "59.8% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "59.8% is the release listed by the packaging source (119.6 proof). The producer’s summer 2024 release was 53.2%. The UPC spans releases. Verify the shelf bottle.",
      priceRange: { minVariantPrice: { amount: "99.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-cream-of-kentucky-cask-strength.webp", altText: "Cream of Kentucky Cask Strength Kentucky Straight Bourbon Whiskey bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey144", title: "750ml Bottle", price: { amount: "99.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-145",
      title: "Cream of Kentucky Small Batch Bourbon - 750 mL",
      handle: "cream-of-kentucky-small-batch-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malt",
      type: "🥃 Small-batch Kentucky straight bourbon",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists the standard Small Batch at 100 proof. North Carolina matches that proof to this UPC.",
      priceRange: { minVariantPrice: { amount: "73.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-cream-of-kentucky-small-batch-750ml.webp", altText: "Cream of Kentucky Small Batch Kentucky Straight Bourbon Whiskey 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey145", title: "750ml Bottle", price: { amount: "73.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-146",
      title: "Craigellachie 13 Year Old Single Malt Scotch Whisky - 750 mL",
      handle: "craigellachie-13-year-single-malt-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malted barley and water",
      type: "🥃 13-year-old single malt Scotch whisky",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 13-year-old is bottled without chill filtration or added caramel coloring.",
      priceRange: { minVariantPrice: { amount: "59.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-craigellachie-13yr-750ml.webp", altText: "Craigellachie Aged 13 Years Speyside Single Malt Scotch Whisky 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey146", title: "750ml Bottle", price: { amount: "59.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-147",
      title: "Crown Royal Deluxe Blended Canadian Whisky - 50 mL",
      handle: "crown-royal-deluxe-hip-flask",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blend of Canadian grain whiskies, including Coffey rye whisky",
      type: "🥃 Blended Canadian whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Fine De Luxe is Crown Royal’s original whisky blend. This item is the 50 mL miniature.",
      priceRange: { minVariantPrice: { amount: "2.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-deluxe-hip-flask.webp", altText: "Crown Royal Deluxe Blended Canadian Whisky - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey147", title: "50ml Bottle", price: { amount: "2.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-148",
      title: "Crown Royal Black Blended Canadian Whisky - 1.75 L",
      handle: "crown-royal-black-blended-canadian-whisky",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🌾 Blend of Canadian grain whiskies",
      type: "🥃 Blended Canadian whisky",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Crown Royal Black is matured in charred oak and bottled at 90 proof.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-black-whisky.webp", altText: "Crown Royal Black Blended Canadian Whisky - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey148", title: "1.75L Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-149",
      title: "Crown Royal Blackberry Flavored Whisky - 750 mL",
      handle: "crown-royal-blackberry-flavored-whisky",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🫐 Blended Canadian whisky with blackberry flavor",
      type: "🥃 Blackberry-flavored Canadian whisky",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists this U.S. expression at 70 proof.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-blackberry-whisky.webp", altText: "Crown Royal Blackberry Flavored Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey149", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-150",
      title: "Crown Royal Chocolate Flavored Whisky - 750 mL",
      handle: "crown-royal-chocolate-flavored-whisky-750ml",
      category: "WHISKEY",
      country: "🇨🇦 Canada",
      composition: "🍫 Blended Canadian whisky with chocolate flavor",
      type: "🥃 Chocolate-flavored Canadian whisky",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "North Carolina ABC lists UPC 082000811053 as 750 mL and 70 proof.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-crown-royal-chocolate-750ml.webp", altText: "Crown Royal Chocolate Flavored Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey150", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-151",
      title: "Dewar’s 12 Year Old Double Aged Blended Scotch Whisky - 750 mL",
      handle: "dewars-12-year-blended-scotch-whisky",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malt Scotch whisky from malted barley, blended with grain Scotch whisky",
      type: "🥃 12-year-old blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Dewar’s uses a two-stage aging process for its 12-year-old blend.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-dewars-12yr-scotch.webp", altText: "Dewar’s 12 Year Old Double Aged Blended Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey151", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-152",
      title: "Dewar’s White Label Blended Scotch Whisky - 50 mL",
      handle: "dewars-white-label-blended-scotch-whisky-50ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malt Scotch whisky from malted barley, blended with grain Scotch whisky",
      type: "🥃 Blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Dewar’s bottles the White Label blend at 80 proof. This SKU is a 50 mL miniature.",
      priceRange: { minVariantPrice: { amount: "2.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-dewars-white-label-50ml.webp", altText: "Dewar’s White Label Blended Scotch Whisky - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey152", title: "50ml Bottle", price: { amount: "2.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-153",
      title: "Dewar’s Caribbean Smooth 8 Year Old Rum Cask Finish Scotch Whisky - 750 mL",
      handle: "dewars-caribbean-smooth-8-year-rum-cask-finish",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malt Scotch whisky from malted barley, blended with grain Scotch whisky",
      type: "🥃 Rum-cask-finished blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Caribbean Smooth blend is aged for at least eight years and finished in Caribbean rum casks.",
      priceRange: { minVariantPrice: { amount: "23.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-dewars-caribbean-smooth-8yr.webp", altText: "Dewar’s Caribbean Smooth 8 Year Old Rum Cask Finish Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey153", title: "750ml Bottle", price: { amount: "23.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-154",
      title: "Evan Williams 1783 Small Batch Bourbon - 1.75 L",
      handle: "evan-williams-1783-small-batch-bourbon-175l",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Small-batch Kentucky straight bourbon",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Clover abbreviates the size as 1.7 L. The UPC identifies 1.75 L. The producer’s current 1783 Small Batch is 90 proof.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-evan-williams-1783-175l.webp", altText: "Evan Williams 1783 Small Batch Bourbon - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey154", title: "1.75L Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-155",
      title: "Dough Ball Cookie Dough Whiskey - 750 mL",
      handle: "dough-ball-cookie-dough-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Whiskey, natural flavors and caramel color",
      type: "🥃 Cookie-dough-flavored whiskey",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US bottle identifies Frank-Lin in Fairfield as the producer and bottler. It is bottled at 70 proof.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-dough-ball-cookie-dough-750ml.webp", altText: "Dough Ball Cookie Dough Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey155", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-156",
      title: "Early Times Kentucky Whisky - 750 mL",
      handle: "early-times-kentucky-whisky-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 American grain whisky made with a corn-led mash",
      type: "🥃 Kentucky whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This 80-proof Kentucky whisky uses oak aging. Early Times also makes a separately labeled bottled-in-bond bourbon.",
      priceRange: { minVariantPrice: { amount: "9.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-early-times-kentucky-750ml.webp", altText: "Early Times Kentucky Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey156", title: "750ml Bottle", price: { amount: "9.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-157",
      title: "Doc Swinson's Alter Ego Solera Method Rye Whiskey - 750 mL",
      handle: "doc-swinsons-alter-ego-straight-rye-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Blend of Indiana rye whiskies from two rye-based grain mash bills",
      type: "🥃 Rum-cask-finished straight rye whiskey",
      badges: [{ label: "95 PROOF", score: "47.5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The UPC identifies the Solera Method straight rye finished in rum casks. The producer’s sales sheet gives 95 proof.",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-doc-swinsons-alter-ego-rye-750ml.webp", altText: "Doc Swinson's Alter Ego Solera Method Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey157", title: "750ml Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-158",
      title: "Duke Double Barrel Founder's Reserve Rye Whiskey - 750 mL",
      handle: "duke-double-barrel-founders-reserve-rye-whiskey",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 95% rye and 5% malted barley",
      type: "🥃 Double-barrel-finished rye whiskey",
      badges: [{ label: "98 PROOF", score: "49% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Duke’s Founder’s Reserve is 98 proof. It is finished in French oak barrels previously used for wine and bourbon.",
      priceRange: { minVariantPrice: { amount: "99.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-duke-double-barrel-founders-reserve-rye.webp", altText: "Duke Double Barrel Founder's Reserve Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey158", title: "750ml Bottle", price: { amount: "99.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-159",
      title: "Deanston 12 Year Old Highland Single Malt Scotch Whisky - 750 mL",
      handle: "deanston-12-year-highland-single-malt-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malted barley",
      type: "🥃 Highland single malt Scotch whisky",
      badges: [{ label: "92.6 PROOF", score: "46.3% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies Deanston’s 12-year-old single malt. The distillery bottles it at 46.3% ABV.",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-deanston-12yr-single-malt-750ml.webp", altText: "Deanston 12 Year Old Highland Single Malt Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey159", title: "750ml Bottle", price: { amount: "44.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-160",
      title: "Doc Swinson's Blender's Cut Cask Strength Bourbon - 750 mL",
      handle: "doc-swinsons-blenders-cut-straight-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Blend of two corn-based bourbon mash bills with rye and malted barley",
      type: "🥃 Cask-strength straight bourbon whiskey",
      badges: [{ label: "115 PROOF", score: "57.5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer’s five-year Blender’s Cut combines two high-rye bourbons at 115 proof.",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-doc-swinsons-blenders-cut-bourbon-750ml.webp", altText: "Doc Swinson's Blender's Cut Cask Strength Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey160", title: "750ml Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-161",
      title: "Duke Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "duke-kentucky-straight-bourbon-small-batch",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and six-row barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "88 PROOF", score: "44% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The standard Duke bourbon is bottled at 88 proof and matured for at least five years.",
      priceRange: { minVariantPrice: { amount: "36.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-duke-small-batch-bourbon.webp", altText: "Duke Kentucky Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey161", title: "750ml Bottle", price: { amount: "36.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-162",
      title: "Eight & Sand Blended Bourbon Whiskey - 750 mL",
      handle: "eight-and-sand-blended-bourbon-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Blend of straight bourbon with corn, rye and light whiskies",
      type: "🥃 Blended bourbon whiskey",
      badges: [{ label: "88 PROOF", score: "44% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "MGP released Eight & Sand as part of its Rack House Series at 88 proof.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-eight-and-sand-blended-bourbon-750ml.webp", altText: "Eight & Sand Blended Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey162", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-163",
      title: "Dewar's White Label Blended Scotch Whisky - 1.75 L",
      handle: "dewars-white-label-blended-scotch-whisky-175l",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Single malt Scotch whiskies from malted barley, blended with grain whiskies",
      type: "🥃 Blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The White Label blend contains up to 30 malt and grain whiskies. Its US bottling is 80 proof.",
      priceRange: { minVariantPrice: { amount: "41.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-dewars-white-label-175l.webp", altText: "Dewar's White Label Blended Scotch Whisky - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey163", title: "1.75L Bottle", price: { amount: "41.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-164",
      title: "Elvis The King Straight Rye Whiskey - 750 mL",
      handle: "elvis-the-king-straight-rye-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Rye-led grain whiskey",
      type: "🥃 Straight rye whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. listing identifies a sourced rye bottled in Tennessee at 90 proof.",
      priceRange: { minVariantPrice: { amount: "43.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-elvis-the-king-straight-rye-750ml.webp", altText: "Elvis The King Straight Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey164", title: "750ml Bottle", price: { amount: "43.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-165",
      title: "Early Times Kentucky Whisky - 1.75 L",
      handle: "early-times-kentucky-whisky-175l",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 American grain whisky made with a corn-led mash",
      type: "🥃 Kentucky whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This 80-proof Kentucky whisky uses oak aging. Early Times also makes a separately labeled bottled-in-bond bourbon.",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-early-times-kentucky-175l.webp", altText: "Early Times Kentucky Whisky - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey165", title: "1.75L Bottle", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-166",
      title: "Evan Williams Black Label Kentucky Straight Bourbon - 1.75 L",
      handle: "evan-williams-black-label-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 78% corn, 10% rye and 12% malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 1.75 L SKU is Evan Williams Black Label, bottled at 86 proof.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-evan-williams-black-label.webp", altText: "Evan Williams Black Label Kentucky Straight Bourbon - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey166", title: "1.75L Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-167",
      title: "Evan Williams Bottled-in-Bond Bourbon - 1.75 L",
      handle: "evan-williams-bottled-in-bond-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Bottled-in-bond Kentucky straight bourbon",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Iowa matches this UPC to the 1.75 L White Label, bottled in bond at 100 proof. Clover abbreviates both size and proof.",
      priceRange: { minVariantPrice: { amount: "36.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-evan-williams-bottled-in-bond.webp", altText: "Evan Williams Bottled-in-Bond Bourbon - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey167", title: "1.75L Bottle", price: { amount: "36.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-168",
      title: "Ezra Brooks 99 Kentucky Straight Bourbon - 50 mL",
      handle: "ezra-brooks-99-proof-bourbon-50ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "99 PROOF", score: "49.5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This UPC identifies the 50 mL Ezra Brooks 99 miniature. The producer lists the standard Kentucky straight bourbon at 99 proof.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-ezra-brooks-99-50ml.webp", altText: "Ezra Brooks 99 Kentucky Straight Bourbon - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey168", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-169",
      title: "Evan Williams Black Label Kentucky Straight Bourbon - 200 mL",
      handle: "evan-williams-black-label-hip-flask",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 78% corn, 10% rye and 12% malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 200 mL SKU is Evan Williams Black Label, bottled at 86 proof.",
      priceRange: { minVariantPrice: { amount: "5.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-evan-williams-hip-flask.webp", altText: "Evan Williams Black Label Kentucky Straight Bourbon - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey169", title: "200ml Bottle", price: { amount: "5.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-170",
      title: "Evan Williams Black Label Kentucky Straight Bourbon - 375 mL",
      handle: "evan-williams-black-label-traveler-flask",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 78% corn, 10% rye and 12% malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 375 mL SKU is Evan Williams Black Label, bottled at 86 proof.",
      priceRange: { minVariantPrice: { amount: "8.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-evan-williams-traveler-flask.webp", altText: "Evan Williams Black Label Kentucky Straight Bourbon - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey170", title: "375ml Bottle", price: { amount: "8.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-171",
      title: "Evan Williams Black Label Kentucky Straight Bourbon - 50 mL",
      handle: "evan-williams-black-label-50ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 78% corn, 10% rye and 12% malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 50 mL SKU is Evan Williams Black Label, bottled at 86 proof.",
      priceRange: { minVariantPrice: { amount: "1.09", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-evan-williams-50ml.webp", altText: "Evan Williams Black Label Kentucky Straight Bourbon - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey171", title: "50ml Bottle", price: { amount: "1.09", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-172",
      title: "Ezra Brooks 99 Port Wine Cask Finish Bourbon - 750 mL",
      handle: "ezra-brooks-99-port-wine-cask-finish",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Port wine cask-finished bourbon",
      badges: [{ label: "99 PROOF", score: "49.5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies the 99-proof Port Wine Cask Finish. Clover’s abbreviated name omits the finish.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-ezra-brooks-99-port-cask.webp", altText: "Ezra Brooks 99 Port Wine Cask Finish Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey172", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-173",
      title: "Horse Soldier Straight Bourbon Whiskey - 750 mL",
      handle: "horse-soldier-straight-bourbon-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Straight bourbon whiskey",
      badges: [{ label: "87 PROOF", score: "43.5% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The original Horse Soldier bourbon is the 87-proof expression. The producer describes it as a four-year straight bourbon.",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-horse-soldier-straight-bourbon-750ml.webp", altText: "Horse Soldier Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey173", title: "750ml Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-174",
      title: "Stellum Black Fibonacci Blend No. 1 Rye Whiskey - 750 mL",
      handle: "stellum-fibonacci-blend-1-rye-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Six rye whiskey blends combined in Fibonacci proportions",
      type: "🥃 Cask-strength blend of straight rye whiskeys",
      badges: [{ label: "115.12 PROOF", score: "57.56% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The UPC identifies Fibonacci Blend No. 1. This release was bottled at 115.12 proof.",
      priceRange: { minVariantPrice: { amount: "99.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-stellum-fibonacci-rye-750ml.webp", altText: "Stellum Black Fibonacci Blend No. 1 Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey174", title: "750ml Bottle", price: { amount: "99.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-175",
      title: "The GlenDronach Original 12 Year Old Highland Single Malt Scotch Whisky - 750 mL",
      handle: "the-glendronach-12-year-original-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malted barley",
      type: "🥃 12-year Highland single malt Scotch whisky",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "GlenDronach matures the whisky in Spanish Pedro Ximénez and Oloroso sherry casks.",
      priceRange: { minVariantPrice: { amount: "63.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-glendronach-12yr-750ml.webp", altText: "The GlenDronach Original 12 Year Old Highland Single Malt Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey175", title: "750ml Bottle", price: { amount: "63.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-176",
      title: "The Glenlivet 12 Year Old Single Malt Scotch Whisky - 375 mL",
      handle: "the-glenlivet-12-year-double-oak-375ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malted barley",
      type: "🥃 12-year Speyside single malt Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US barcode identifies the 375 mL, 80-proof bottle of The Glenlivet 12.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-glenlivet-12yr-375ml.webp", altText: "The Glenlivet 12 Year Old Single Malt Scotch Whisky - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey176", title: "375ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-177",
      title: "Green Spot Single Pot Still Irish Whiskey - 750 mL",
      handle: "green-spot-single-pot-still-irish-whiskey-750ml",
      category: "WHISKEY",
      country: "🇮🇪 Ireland",
      composition: "🌾 Malted and unmalted barley",
      type: "🥃 Single pot still Irish whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Triple-distilled in copper pot stills.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-green-spot-irish-750ml.webp", altText: "Green Spot Single Pot Still Irish Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey177", title: "750ml Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-178",
      title: "Gunnar’s Wheated Bourbon - 750 mL",
      handle: "gunnars-wheated-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 63% corn, 34% wheat, 3% barley",
      type: "🥃 Wheated bourbon whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The brand spells its name Gunnar’s. The standard wheated bourbon is 90 proof.",
      priceRange: { minVariantPrice: { amount: "38.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-gunnars-wheated-bourbon-750ml.webp", altText: "Gunnar’s Wheated Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey178", title: "750ml Bottle", price: { amount: "38.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-179",
      title: "Hand Barrel Double Oak Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "hand-barrel-kentucky-straight-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 64% corn, 24% rye, 12% malted barley",
      type: "🥃 Double-oaked Kentucky straight bourbon whiskey",
      badges: [{ label: "105 PROOF", score: "52.5% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Distilled, aged and bottled in Kentucky. Finished in a second new charred American white oak barrel.",
      priceRange: { minVariantPrice: { amount: "74.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-hand-barrel-bourbon-750ml.webp", altText: "Hand Barrel Double Oak Kentucky Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey179", title: "750ml Bottle", price: { amount: "74.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-180",
      title: "Hard Truth High Road Sweet Mash Rye Whiskey - 750 mL",
      handle: "hard-truth-high-road-sweet-mash-rye",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 55% rye, 36% corn, 9% malted barley",
      type: "🥃 Sweet mash straight rye whiskey",
      badges: [{ label: "93 PROOF", score: "46.5% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bottled at 93 proof.",
      priceRange: { minVariantPrice: { amount: "41.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-hard-truth-high-road-rye.webp", altText: "Hard Truth High Road Sweet Mash Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey180", title: "750ml Bottle", price: { amount: "41.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-181",
      title: "Hard Truth Sweet Mash Bourbon - 750 mL",
      handle: "hard-truth-sweet-mash-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 73% corn, 19% rye, 8% malted barley",
      type: "🥃 Sweet mash bourbon whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Made from grain to glass in Brown County and bottled at 90 proof.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-hard-truth-sweet-mash-bourbon-750ml.webp", altText: "Hard Truth Sweet Mash Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey181", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-182",
      title: "Hard Truth Sweet Mash Rye Whiskey - 750 mL",
      handle: "hard-truth-sweet-mash-rye-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 94% rye, 6% malted barley (mash bill 1)",
      type: "🥃 Barrel-strength sweet mash straight rye whiskey",
      badges: [{ label: "115.2 PROOF", score: "57.6% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer bottles at barrel strength. NC lists 112 proof, Ohio lists 115 proof and batch 001 records 115.2 proof under the same UPC. Read the proof on the shelf bottle.",
      priceRange: { minVariantPrice: { amount: "79.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-hard-truth-sweet-mash-rye-750ml.webp", altText: "Hard Truth Sweet Mash Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey182", title: "750ml Bottle", price: { amount: "79.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-183",
      title: "Hatozaki Finest Whisky - 750 mL",
      handle: "hatozaki-finest-japanese-whisky-750ml",
      category: "WHISKEY",
      country: "🇯🇵 Japan",
      composition: "🌾 Malt and grain whiskies, with at least 40% malt whisky",
      type: "🥃 Blended whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "UPC identifies Hatozaki Finest. The producer confirms use of world and Scotch whiskies.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-hatozaki-finest-japanese-750ml.webp", altText: "Hatozaki Finest Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey183", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-184",
      title: "Heaven Hill 7 Year Old Bottled-in-Bond Bourbon - 750 mL",
      handle: "heaven-hill-bottled-in-bond-7-year-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 78% corn, 12% malted barley, 10% rye",
      type: "🥃 7-year-old bottled-in-bond Kentucky straight bourbon",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies the seven-year, 100-proof bottled-in-bond expression.",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-heaven-hill-bib-7yr.webp", altText: "Heaven Hill 7 Year Old Bottled-in-Bond Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey184", title: "750ml Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-185",
      title: "High West Bourbon Whiskey - 750 mL",
      handle: "high-west-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Blend of straight bourbon whiskeys",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "High West lists two corn, rye and malted barley recipes. Details of other blending components are proprietary.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-high-west-bourbon-750ml.webp", altText: "High West Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey185", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-186",
      title: "Heaven’s Door Revelation Double Barrel Whiskey - 750 mL",
      handle: "heavens-door-revelation-double-barrel-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Two straight bourbons and one straight rye whiskey",
      type: "🥃 Double-barrel blended whiskey",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The label identifies three distillation origins. The whiskey is blended and rested again in oak.",
      priceRange: { minVariantPrice: { amount: "59.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-heavens-door-revelation-750ml.webp", altText: "Heaven’s Door Revelation Double Barrel Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey186", title: "750ml Bottle", price: { amount: "59.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-187",
      title: "Heaven’s Door Refuge Straight Rye Whiskey - 750 mL",
      handle: "heavens-door-refuge-straight-rye-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 100% rye",
      type: "🥃 Sherry-cask-finished straight rye whiskey",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Nova Scotia’s liquor authority classifies Refuge as American. A published bottle review reports Canadian distillation. Confirm the distillation statement on the shelf bottle.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-heavens-door-refuge-rye-750ml.webp", altText: "Heaven’s Door Refuge Straight Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey187", title: "750ml Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-188",
      title: "High n' Wicked 5 Year Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "high-n-wicked-kentucky-straight-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 51% corn, 39% rye and 10% malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "104 PROOF", score: "52% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode matches the standard 104-proof, five-year sweet-mash bourbon.",
      priceRange: { minVariantPrice: { amount: "79.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-high-n-wicked-bourbon-750ml.webp", altText: "High n' Wicked 5 Year Kentucky Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey188", title: "750ml Bottle", price: { amount: "79.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-189",
      title: "Heaven’s Door Ascension Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "heavens-door-ascension-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Two corn-based Kentucky straight bourbons, one high-rye and one traditional",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The blend includes whiskey distilled at Heaven’s Door’s Six Mile Creek facility.",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-heavens-door-ascension-750ml.webp", altText: "Heaven’s Door Ascension Kentucky Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey189", title: "750ml Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-190",
      title: "High n' Wicked 5 Year Cask Strength Kentucky Straight Rye Whiskey - 750 mL",
      handle: "high-n-wicked-5yr-cask-strength-rye",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 91% rye, 9% malted barley",
      type: "🥃 Cask-strength Kentucky straight rye whiskey",
      badges: [{ label: "124 PROOF", score: "62% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This UPC identifies the cask-strength rye. The producer lists 124 proof for its published release. Check the shelf bottle for its batch proof.",
      priceRange: { minVariantPrice: { amount: "72.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-high-n-wicked-cask-strength-rye.webp", altText: "High n' Wicked 5 Year Cask Strength Kentucky Straight Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey190", title: "750ml Bottle", price: { amount: "72.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-191",
      title: "High n' Wicked No. 7 Foursquare Mark X 2007 Finish Single Grain Irish Whiskey - 750 mL",
      handle: "high-n-wicked-foursquare-single-grain-irish-750ml",
      category: "WHISKEY",
      country: "🇮🇪 Ireland",
      composition: "🌾 95% French maize and 5% Irish malted barley",
      type: "🥃 Rum-cask-finished single grain Irish whiskey",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Singular Limited Release No. 7 was finished for six months in Foursquare Mark X 2007 Barbados rum casks.",
      priceRange: { minVariantPrice: { amount: "77.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-high-n-wicked-foursquare-irish-750ml.webp", altText: "High n' Wicked No. 7 Foursquare Mark X 2007 Finish Single Grain Irish Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey191", title: "750ml Bottle", price: { amount: "77.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-192",
      title: "High West Campfire Whiskey - 750 mL",
      handle: "high-west-campfire-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Bourbon and rye whiskeys made with corn, rye and malted grains, plus peated malt Scotch whisky",
      type: "🥃 Blend of bourbon, rye and malt Scotch whiskies",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "High West combines American bourbon and rye with peated malt Scotch whisky.",
      priceRange: { minVariantPrice: { amount: "79.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-high-west-campfire-750ml.webp", altText: "High West Campfire Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey192", title: "750ml Bottle", price: { amount: "79.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-193",
      title: "High West Double Rye Whiskey - 750 mL",
      handle: "high-west-double-rye-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Blend of straight rye whiskeys made from rye, malted rye and malted barley",
      type: "🥃 Blend of straight rye whiskeys",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Double Rye combines column- and pot-distilled rye whiskeys aged at least two years.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-high-west-double-rye-750ml.webp", altText: "High West Double Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey193", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-194",
      title: "Highland Park 12 Year Old Single Malt Scotch Whisky - 750 mL",
      handle: "highland-park-12-year-single-malt-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malted barley",
      type: "🥃 12-year single malt Scotch whisky",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. 750 mL SKU is 86 proof. The distillery matures this single malt in sherry-seasoned oak.",
      priceRange: { minVariantPrice: { amount: "62.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-highland-park-12yr-750ml.webp", altText: "Highland Park 12 Year Old Single Malt Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey194", title: "750ml Bottle", price: { amount: "62.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-195",
      title: "High West Rendezvous Rye Whiskey - 750 mL",
      handle: "high-west-rendezvous-rye-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Blend of straight rye whiskeys made from rye, malted rye and malted barley",
      type: "🥃 Blend of straight rye whiskeys",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies the 92-proof Rendezvous Rye.",
      priceRange: { minVariantPrice: { amount: "67.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-high-west-rendezvous-rye-750ml.webp", altText: "High West Rendezvous Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey195", title: "750ml Bottle", price: { amount: "67.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-196",
      title: "HM The King Blended Scotch Whisky - 750 mL",
      handle: "hm-the-king-blended-scotch-whisky-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Highland malt whiskies and Scottish grain whiskies",
      type: "🥃 Blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The matching barcode identifies HM The King blended Scotch, bottled at 80 proof.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-hm-the-king-scotch-750ml.webp", altText: "HM The King Blended Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey196", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-197",
      title: "Fireball Torch’d Vanilla Whisky - 200 mL",
      handle: "fireball-torchd-vanilla-whisky-200ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Whisky with vanilla and cinnamon flavors",
      type: "🥃 Vanilla and cinnamon flavored whisky",
      badges: [{ label: "66 PROOF", score: "33% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Iowa identifies the 200 mL size at 66 proof. Fireball reports U.S. and Canadian production sites.",
      priceRange: { minVariantPrice: { amount: "4.59", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-fireball-torchd-vanilla-200ml.webp", altText: "Fireball Torch’d Vanilla Whisky - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey197", title: "200ml Bottle", price: { amount: "4.59", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-198",
      title: "Fireball Torch’d Vanilla Whisky PET - 750 mL",
      handle: "fireball-torchd-vanilla-whisky",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Whisky with vanilla and cinnamon flavors",
      type: "🥃 Vanilla and cinnamon flavored whisky",
      badges: [{ label: "66 PROOF", score: "33% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Iowa identifies the 750 mL PET bottle at 66 proof. Fireball reports U.S. and Canadian production sites.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-fireball-torchd-vanilla.webp", altText: "Fireball Torch’d Vanilla Whisky PET - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey198", title: "750ml Bottle", price: { amount: "14.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-199",
      title: "Horse Soldier Small Batch Straight Bourbon Whiskey - 750 mL",
      handle: "horse-soldier-signature-small-batch-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, wheat and malted barley",
      type: "🥃 Small-batch wheated straight bourbon",
      badges: [{ label: "95 PROOF", score: "47.5% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Horse Soldier identifies this as its 95-proof wheated bourbon.",
      priceRange: { minVariantPrice: { amount: "74.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-horse-soldier-signature-750ml.webp", altText: "Horse Soldier Small Batch Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey199", title: "750ml Bottle", price: { amount: "74.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-200",
      title: "Four Roses Small Batch Select Bourbon - 750 mL",
      handle: "four-roses-small-batch-select-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Small batch Kentucky straight bourbon",
      badges: [{ label: "104 PROOF", score: "52% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Four Roses blends six recipes for this non-chill-filtered 104-proof Small Batch Select.",
      priceRange: { minVariantPrice: { amount: "51.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-four-roses-small-batch-select-750ml.webp", altText: "Four Roses Small Batch Select Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey200", title: "750ml Bottle", price: { amount: "51.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-201",
      title: "Fireball Cinnamon Whisky 10 Pack - 10 x 50 mL",
      handle: "fireball-cinnamon-whisky-10-pack-50ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌶️ Whisky with natural cinnamon flavor",
      type: "🥃 Cinnamon flavored whisky",
      badges: [{ label: "66 PROOF", score: "33% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The UPC identifies a 10 × 50 mL pack. Clover lists 50 mL at $0.99, the same price as the single mini (#511). Confirm the selling unit and price on the shelf before using this listing.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-fireball-10pack-50ml.webp", altText: "Fireball Cinnamon Whisky 10 Pack - 10 x 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey201", title: "10 x 50ml Pack", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-202",
      title: "Gentleman’s Cut Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "gentlemans-cut-kentucky-straight-bourbon",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 75% corn, 21% rye and 4% malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Gentleman’s Cut matures this bourbon for five to seven years and bottles it at 90 proof.",
      priceRange: { minVariantPrice: { amount: "84.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-gentlemans-cut-bourbon.webp", altText: "Gentleman’s Cut Kentucky Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey202", title: "750ml Bottle", price: { amount: "84.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-203",
      title: "Four Roses Small Batch Bourbon - 750 mL",
      handle: "four-roses-small-batch-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Small batch Kentucky straight bourbon",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Four Roses blends four bourbon recipes and bottles its Small Batch at 90 proof.",
      priceRange: { minVariantPrice: { amount: "35.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-four-roses-small-batch-750ml.webp", altText: "Four Roses Small Batch Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey203", title: "750ml Bottle", price: { amount: "35.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-204",
      title: "Four Roses Single Barrel Bourbon - 750 mL",
      handle: "four-roses-single-barrel-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Single barrel Kentucky straight bourbon",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The standard Single Barrel bottle is 100 proof. Individual barrels carry their own warehouse and barrel numbers.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-four-roses-single-barrel-750ml.webp", altText: "Four Roses Single Barrel Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey204", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-205",
      title: "George Dickel 15 Year Old Single Barrel Tennessee Whisky - 750 mL",
      handle: "george-dickel-15-year-single-barrel-whisky-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 84% corn, 8% rye and 8% malted barley",
      type: "🥃 15-year single-barrel Tennessee whisky",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The front reference shows 50% ABV. The producer lists 40–52.3% depending on the barrel. Read the store bottle for its exact proof.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-george-dickel-15yr-single-barrel-750ml.webp", altText: "George Dickel 15 Year Old Single Barrel Tennessee Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey205", title: "750ml Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-206",
      title: "Glenmorangie The Quinta Ruban 14 Year Old Single Malt Scotch Whisky - 750 mL",
      handle: "glenmorangie-quinta-ruban-14-year-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malted barley",
      type: "🥃 14-year port-cask Highland single malt Scotch whisky",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies Quinta Ruban. This 14-year-old expression matures in bourbon and Portuguese port casks.",
      priceRange: { minVariantPrice: { amount: "74.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-glenmorangie-quinta-ruban-14yr-750ml.webp", altText: "Glenmorangie The Quinta Ruban 14 Year Old Single Malt Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey206", title: "750ml Bottle", price: { amount: "74.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-207",
      title: "Green River 1885 Kentucky Straight Bourbon Whiskey - 1 L",
      handle: "green-river-1885-kentucky-straight-bourbon-1l",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 76% corn, 15% rye and 9% malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "85 PROOF", score: "42.5% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Green River’s 1885 is aged four years and bottled at 85 proof. The producer identifies this UPC as the 1 L bottle.",
      priceRange: { minVariantPrice: { amount: "22.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-green-river-1885-bourbon-1l.webp", altText: "Green River 1885 Kentucky Straight Bourbon Whiskey - 1 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey207", title: "1L Bottle", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-208",
      title: "Gilbert’s Kentucky Straight Bourbon Whiskey - 1 L",
      handle: "gilberts-kentucky-straight-bourbon-1l",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn-based bourbon grain mash",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 1 L label identifies Allen’s, Ltd. as the bottler and gives 80 proof.",
      priceRange: { minVariantPrice: { amount: "15.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-gilberts-bourbon-1l.webp", altText: "Gilbert’s Kentucky Straight Bourbon Whiskey - 1 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey208", title: "1L Bottle", price: { amount: "15.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-209",
      title: "Glenmorangie The Lasanta 12 Year Old Single Malt Scotch Whisky - 750 mL",
      handle: "glenmorangie-lasanta-12-year-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malted barley",
      type: "🥃 12-year sherry-cask Highland single malt Scotch whisky",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies the 12-year-old Lasanta, matured in bourbon and sherry casks.",
      priceRange: { minVariantPrice: { amount: "64.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-glenmorangie-lasanta-12yr-750ml.webp", altText: "Glenmorangie The Lasanta 12 Year Old Single Malt Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey209", title: "750ml Bottle", price: { amount: "64.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-210",
      title: "Glenglassaugh 12 Year Old Highland Single Malt Scotch Whisky - 700 mL",
      handle: "glenglassaugh-12-year-highland-scotch-700ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malted barley",
      type: "🥃 12-year Highland single malt Scotch whisky",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies the 700 mL bottle at 45% ABV. Clover lists 750 mL. Check the shelf size before publishing.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-glenglassaugh-12yr-700ml.webp", altText: "Glenglassaugh 12 Year Old Highland Single Malt Scotch Whisky - 700 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey210", title: "700ml Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-211",
      title: "George Dickel Rye Whisky - 750 mL",
      handle: "george-dickel-chill-filtered-rye-whisky",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 95% rye and 5% malted barley",
      type: "🥃 Rye whisky",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This 90-proof rye undergoes chill charcoal filtration.",
      priceRange: { minVariantPrice: { amount: "28.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-george-dickel-rye.webp", altText: "George Dickel Rye Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey211", title: "750ml Bottle", price: { amount: "28.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-212",
      title: "George Dickel Bottled in Bond Tennessee Whisky - 750 mL",
      handle: "george-dickel-bottled-in-bond-13-year-whisky",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 84% corn, 8% rye and 8% malted barley",
      type: "🥃 Bottled-in-bond Tennessee whisky",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The UPC and reference show the Fall 2008 distilling season, aged 13 years and bottled at 100 proof.",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-george-dickel-bib-13yr.webp", altText: "George Dickel Bottled in Bond Tennessee Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey212", title: "750ml Bottle", price: { amount: "44.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-213",
      title: "Green River Full Proof Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "green-river-full-proof-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 70% corn, 21% rye, 9% malted barley",
      type: "🥃 Full-proof Kentucky straight bourbon whiskey",
      badges: [{ label: "117.3 PROOF", score: "58.65% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Producer’s specification for this UPC lists 117.3 proof.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-green-river-full-proof-750ml.webp", altText: "Green River Full Proof Kentucky Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey213", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-214",
      title: "Green River Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "green-river-kentucky-straight-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 70% corn, 21% rye, 9% malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Distilled and bottled by Green River Distilling Co.",
      priceRange: { minVariantPrice: { amount: "35.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-green-river-bourbon-750ml.webp", altText: "Green River Kentucky Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey214", title: "750ml Bottle", price: { amount: "35.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-215",
      title: "Green River Kentucky Straight Rye Whiskey - 750 mL",
      handle: "green-river-kentucky-straight-rye-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 95% rye, 5% malted barley",
      type: "🥃 Kentucky straight rye whiskey",
      badges: [{ label: "95 PROOF", score: "47.5% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The distillery specifies 95 proof.",
      priceRange: { minVariantPrice: { amount: "35.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-green-river-rye-750ml.webp", altText: "Green River Kentucky Straight Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey215", title: "750ml Bottle", price: { amount: "35.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-216",
      title: "Green Spot Château Montelena Single Pot Still Irish Whiskey - 750 mL",
      handle: "green-spot-chateau-montelena-irish-whiskey-750ml",
      category: "WHISKEY",
      country: "🇮🇪 Ireland",
      composition: "🌾 Malted and unmalted barley",
      type: "🥃 Wine-cask-finished single pot still Irish whiskey",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "First aged in sherry and bourbon casks, then finished for 12 months in Château Montelena Zinfandel casks.",
      priceRange: { minVariantPrice: { amount: "129.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-green-spot-chateau-montelena-750ml.webp", altText: "Green Spot Château Montelena Single Pot Still Irish Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey216", title: "750ml Bottle", price: { amount: "129.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-217",
      title: "Fireball Cinnamon Whisky - 100 mL",
      handle: "fireball-cinnamon-whisky-slim-flask",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌶️ Whisky with natural cinnamon flavor",
      type: "🥃 Cinnamon flavored whisky",
      badges: [{ label: "66 PROOF", score: "33% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This 100 mL SKU is the 66-proof whisky. Sazerac reports distilling and bottling in Canada, Kentucky and Maine.",
      priceRange: { minVariantPrice: { amount: "1.85", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-fireball-cinnamon-slim-flask.webp", altText: "Fireball Cinnamon Whisky - 100 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey217", title: "100ml Bottle", price: { amount: "1.85", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-218",
      title: "Fireball Blazin’ Apple Whisky - 750 mL",
      handle: "fireball-blazin-apple-whisky",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍏 Whisky with green apple and cinnamon flavors",
      type: "🥃 Apple and cinnamon flavored whisky",
      badges: [{ label: "66 PROOF", score: "33% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. label names Sazerac Company in Louisville. The 750 mL Blazin’ Apple expression is 66 proof.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-fireball-blazin-apple.webp", altText: "Fireball Blazin’ Apple Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey218", title: "750ml Bottle", price: { amount: "14.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-219",
      title: "Fireball Cinnamon Whisky - 200 mL",
      handle: "fireball-cinnamon-whisky-pocket-flask",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌶️ Whisky with natural cinnamon flavor",
      type: "🥃 Cinnamon flavored whisky",
      badges: [{ label: "66 PROOF", score: "33% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This 200 mL SKU is the 66-proof whisky. Sazerac reports distilling and bottling in Canada, Kentucky and Maine.",
      priceRange: { minVariantPrice: { amount: "4.59", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-fireball-cinnamon-pocket-flask.webp", altText: "Fireball Cinnamon Whisky - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey219", title: "200ml Bottle", price: { amount: "4.59", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-220",
      title: "Fireball Blazin’ Apple Whisky - 50 mL",
      handle: "fireball-blazin-apple-whisky-flask",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍏 Whisky with green apple and cinnamon flavors",
      type: "🥃 Apple and cinnamon flavored whisky",
      badges: [{ label: "66 PROOF", score: "33% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. label names Sazerac Company in Louisville. The 50 mL Blazin’ Apple expression is 66 proof.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-fireball-blazin-apple-flask.webp", altText: "Fireball Blazin’ Apple Whisky - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey220", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-221",
      title: "Fireball Cinnamon Whisky - 50 mL",
      handle: "fireball-cinnamon-whisky-50ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌶️ Whisky with natural cinnamon flavor",
      type: "🥃 Cinnamon flavored whisky",
      badges: [{ label: "66 PROOF", score: "33% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This 50 mL SKU is the 66-proof whisky. Sazerac reports distilling and bottling in Canada, Kentucky and Maine.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-fireball-cinnamon-50ml.webp", altText: "Fireball Cinnamon Whisky - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey221", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-222",
      title: "Fireball Cinnamon Whisky - 375 mL",
      handle: "fireball-cinnamon-whisky-flask",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌶️ Whisky with natural cinnamon flavor",
      type: "🥃 Cinnamon flavored whisky",
      badges: [{ label: "66 PROOF", score: "33% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This 375 mL SKU is the 66-proof whisky. Sazerac reports distilling and bottling in Canada, Kentucky and Maine.",
      priceRange: { minVariantPrice: { amount: "7.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-fireball-cinnamon-flask.webp", altText: "Fireball Cinnamon Whisky - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey222", title: "375ml Bottle", price: { amount: "7.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-223",
      title: "FEW Chicago Smokeworks Cherrywood Smoked Malt Whiskey - 750 mL",
      handle: "few-chicago-smokeworks-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍒 Cherrywood-smoked malted barley and rye grain",
      type: "🥃 Cherrywood-smoked malt whiskey",
      badges: [{ label: "93 PROOF", score: "46.5% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "FEW released Chicago Smokeworks at 93 proof to commemorate the Great Chicago Fire.",
      priceRange: { minVariantPrice: { amount: "45.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-few-chicago-smokeworks-750ml.webp", altText: "FEW Chicago Smokeworks Cherrywood Smoked Malt Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey223", title: "750ml Bottle", price: { amount: "45.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-224",
      title: "Fireball Cinnamon Whisky - 750 mL",
      handle: "fireball-cinnamon-whisky-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌶️ Whisky with natural cinnamon flavor",
      type: "🥃 Cinnamon flavored whisky",
      badges: [{ label: "66 PROOF", score: "33% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This 750 mL SKU is the 66-proof whisky. Sazerac reports distilling and bottling in Canada, Kentucky and Maine.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-fireball-cinnamon-750ml.webp", altText: "Fireball Cinnamon Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey224", title: "750ml Bottle", price: { amount: "14.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-225",
      title: "Kaiyō The Signature Mizunara Oak Whisky - 750 mL",
      handle: "kaiyo-japanese-mizunara-oak-whisky-750ml",
      category: "WHISKEY",
      country: "🇯🇵 Japan",
      composition: "🌾 Malt whisky from malted barley",
      type: "🥃 Mizunara oak malt whisky",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The UPC matches the 86-proof Signature Mizunara Oak expression. Clover flags the barcode as shared, so check the bottle associated with this Clover ID.",
      priceRange: { minVariantPrice: { amount: "66.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-kaiyo-mizunara-oak-750ml.webp", altText: "Kaiyō The Signature Mizunara Oak Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey225", title: "750ml Bottle", price: { amount: "66.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-226",
      title: "Kentucky Owl Takumi Edition Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "kentucky-owl-takumi-edition-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Kentucky bourbons made with corn, rye or wheat, and malted barley",
      type: "🥃 Blend of Kentucky straight bourbon whiskeys",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Kentucky Owl and Nagahama’s master blenders collaborated on this Kentucky bourbon blend.",
      priceRange: { minVariantPrice: { amount: "169.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-kentucky-owl-takumi-edition-750ml.webp", altText: "Kentucky Owl Takumi Edition Kentucky Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey226", title: "750ml Bottle", price: { amount: "169.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-227",
      title: "Kentucky Deluxe Blended Whiskey - 1.75 L",
      handle: "kentucky-deluxe-blended-whiskey-175l",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Kentucky whiskey and neutral grain spirits",
      type: "🥃 Blended American whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 1.75 L Heaven Hill blend is listed at 80 proof.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-kentucky-deluxe-175l.webp", altText: "Kentucky Deluxe Blended Whiskey - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey227", title: "1.75L Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-228",
      title: "King's Family Distillery Straight Bourbon Whiskey - 750 mL",
      handle: "kings-family-distillery-bourbon-750ml",
      category: "WHISKEY",
      country: "🇮🇳 India",
      composition: "🌾 99% corn and 1% malted barley",
      type: "🥃 Straight bourbon whiskey",
      badges: [{ label: "87 PROOF", score: "43.5% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Clover description and first ten barcode digits match the standard King's Family bourbon. The producer confirms the 750 mL, 87-proof expression. Verify the full barcode against the store bottle.",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-kings-family-bourbon-750ml.webp", altText: "King's Family Distillery Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey228", title: "750ml Bottle", price: { amount: "44.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-229",
      title: "John L. Sullivan Blended Irish Whiskey - 750 mL",
      handle: "john-l-sullivan-irish-whiskey-750ml",
      category: "WHISKEY",
      country: "🇮🇪 Ireland",
      composition: "🌾 Irish grain whiskey blend, matured in bourbon casks",
      type: "🥃 Blended Irish whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Triple-distilled in copper pot stills. The supplier confirms Irish production, distillation and bottling.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-john-l-sullivan-irish-750ml.webp", altText: "John L. Sullivan Blended Irish Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey229", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-230",
      title: "Kentucky Gentleman Kentucky Bourbon Whiskey A Blend - 375 mL",
      handle: "kentucky-gentleman-bourbon-375ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Bourbon whiskey and grain neutral spirits",
      type: "🥃 Kentucky bourbon whiskey blended with neutral spirits",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The product is labeled Kentucky Bourbon Whiskey, A Blend. The distributor confirms the 375 mL SKU at 80 proof.",
      priceRange: { minVariantPrice: { amount: "4.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-kentucky-gentleman-375ml.webp", altText: "Kentucky Gentleman Kentucky Bourbon Whiskey A Blend - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey230", title: "375ml Bottle", price: { amount: "4.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-231",
      title: "Kings County Distillery Blended Bourbon Whiskey - 750 mL",
      handle: "kings-county-blended-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 A blend of in-house mature bourbon, rye, malt and corn whiskeys",
      type: "🥃 Blended bourbon whiskey",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies the 86-proof Blended Bourbon. The component whiskeys vary by batch.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-kings-county-blended-bourbon-750ml.webp", altText: "Kings County Distillery Blended Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey231", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-232",
      title: "Jim Beam Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "jim-beam-kentucky-straight-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "UPC identifies the standard white-label bourbon.",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-bourbon-750ml.webp", altText: "Jim Beam Kentucky Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey232", title: "750ml Bottle", price: { amount: "18.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-233",
      title: "Jim Beam Peach - 750 mL",
      handle: "jim-beam-peach-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍑 Kentucky straight bourbon whiskey and peach liqueur",
      type: "🥃 Peach-flavored whiskey",
      badges: [{ label: "65 PROOF", score: "32.5% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The reference label and state record both show 65 proof.",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-peach-750ml.webp", altText: "Jim Beam Peach - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey233", title: "750ml Bottle", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-234",
      title: "Jim Beam Vanilla - 750 mL",
      handle: "jim-beam-vanilla-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Kentucky straight bourbon whiskey and vanilla liqueur",
      type: "🥃 Vanilla-flavored whiskey",
      badges: [{ label: "65 PROOF", score: "32.5% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Current label and state listing show 65 proof. The same UPC was previously listed at 70 proof.",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-vanilla-750ml.webp", altText: "Jim Beam Vanilla - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey234", title: "750ml Bottle", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-235",
      title: "Kentucky Deluxe Blended Whiskey - 375 mL",
      handle: "kentucky-deluxe-blended-whiskey-375ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Kentucky whiskey and neutral grain spirits",
      type: "🥃 Blended American whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The distributor’s Oklahoma filing confirms the 375 mL Heaven Hill blend at 80 proof.",
      priceRange: { minVariantPrice: { amount: "4.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-kentucky-deluxe-375ml.webp", altText: "Kentucky Deluxe Blended Whiskey - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey235", title: "375ml Bottle", price: { amount: "4.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-236",
      title: "Jim Beam Red Stag Black Cherry - 750 mL",
      handle: "jim-beam-red-stag-cherry-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍒 Kentucky straight bourbon whiskey and black cherry liqueur",
      type: "🥃 Black cherry-flavored whiskey",
      badges: [{ label: "65 PROOF", score: "32.5% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Current label and state listing show 65 proof. The same UPC was previously listed at 70 proof.",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-red-stag-750ml.webp", altText: "Jim Beam Red Stag Black Cherry - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey236", title: "750ml Bottle", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-237",
      title: "Kentucky Vintage Small Batch Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "kentucky-vintage-small-batch-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and barley",
      type: "🥃 Small-batch Kentucky straight bourbon",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Willett combines two bourbon mash bills for its 90-proof Kentucky Vintage.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-kentucky-vintage-bourbon-750ml.webp", altText: "Kentucky Vintage Small Batch Kentucky Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey237", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-238",
      title: "John Barr Reserve Blend Scotch Whisky - 750 mL",
      handle: "john-barr-reserve-blend-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malt and grain Scotch whiskies from the Highlands and Speyside",
      type: "🥃 Blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "UPC identifies the Reserve Blend.",
      priceRange: { minVariantPrice: { amount: "18.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-john-barr-reserve-blend-750ml.webp", altText: "John Barr Reserve Blend Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey238", title: "750ml Bottle", price: { amount: "18.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-239",
      title: "Jim Beam Red Stag Black Cherry - 1.75 L",
      handle: "jim-beam-red-stag-cherry-175l",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍒 Kentucky straight bourbon whiskey and black cherry liqueur",
      type: "🥃 Black cherry-flavored whiskey",
      badges: [{ label: "65 PROOF", score: "32.5% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Current label and state listing show 65 proof. The same UPC was previously listed at 70 proof.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-red-stag-175l.webp", altText: "Jim Beam Red Stag Black Cherry - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey239", title: "1.75L Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-240",
      title: "Johnnie Walker Blue Label Blended Scotch Whisky - 750 mL",
      handle: "johnnie-walker-blue-label-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malt Scotch whiskies from malted barley blended with grain Scotch whiskies",
      type: "🥃 Blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US Blue Label bottle corresponding to this UPC is 80 proof.",
      priceRange: { minVariantPrice: { amount: "219.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-johnnie-walker-blue-label-750ml.webp", altText: "Johnnie Walker Blue Label Blended Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey240", title: "750ml Bottle", price: { amount: "219.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-241",
      title: "Johnnie Walker Green Label 15 Year Old Blended Malt Scotch Whisky - 750 mL",
      handle: "johnnie-walker-green-label-15-year-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Single malt Scotch whiskies made from malted barley",
      type: "🥃 15-year blended malt Scotch whisky",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Green Label contains malt whiskies aged at least 15 years. The US bottle is 86 proof.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-johnnie-walker-green-label-15yr-750ml.webp", altText: "Johnnie Walker Green Label 15 Year Old Blended Malt Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey241", title: "750ml Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-242",
      title: "Johnnie Walker Gold Label Reserve Blended Scotch Whisky - 750 mL",
      handle: "johnnie-walker-gold-label-reserve-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malt Scotch whiskies from malted barley blended with grain Scotch whiskies",
      type: "🥃 Blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US barcode identifies Gold Label Reserve at 80 proof.",
      priceRange: { minVariantPrice: { amount: "71.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-johnnie-walker-gold-label-reserve-750ml.webp", altText: "Johnnie Walker Gold Label Reserve Blended Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey242", title: "750ml Bottle", price: { amount: "71.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-243",
      title: "Johnnie Walker Double Black Blended Scotch Whisky - 750 mL",
      handle: "johnnie-walker-double-black-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malt Scotch whiskies from malted barley blended with grain Scotch whiskies",
      type: "🥃 Blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US Double Black is 80 proof. Its blend includes peated whiskies and whiskies matured in heavily charred casks.",
      priceRange: { minVariantPrice: { amount: "45.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-johnnie-walker-double-black-750ml.webp", altText: "Johnnie Walker Double Black Blended Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey243", title: "750ml Bottle", price: { amount: "45.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-244",
      title: "Johnnie Walker High Rye Blended Scotch Whisky - 750 mL",
      handle: "johnnie-walker-high-rye-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Scotch whisky blend with a mash bill containing at least 60% rye",
      type: "🥃 Rye-forward blended Scotch whisky",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Diageo specifies 45% ABV for the US High Rye expression.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-johnnie-walker-high-rye-750ml.webp", altText: "Johnnie Walker High Rye Blended Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey244", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-245",
      title: "Johnnie Walker Red Label Blended Scotch Whisky - 750 mL",
      handle: "johnnie-walker-red-label-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malt Scotch whiskies from malted barley blended with grain Scotch whiskies",
      type: "🥃 Blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 750 mL bottle of Red Label is 80 proof.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-johnnie-walker-red-label-750ml.webp", altText: "Johnnie Walker Red Label Blended Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey245", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-246",
      title: "Johnnie Walker Red Label Blended Scotch Whisky - 1.75 L",
      handle: "johnnie-walker-red-label-scotch-175l",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malt Scotch whiskies from malted barley blended with grain Scotch whiskies",
      type: "🥃 Blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 1.75 L SKU is the recycled-PET presentation of Red Label.",
      priceRange: { minVariantPrice: { amount: "42.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-johnnie-walker-red-label-175l.webp", altText: "Johnnie Walker Red Label Blended Scotch Whisky - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey246", title: "1.75L Bottle", price: { amount: "42.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-247",
      title: "Johnny Drum Private Stock Kentucky Bourbon Whiskey - 750 mL",
      handle: "johnny-drum-private-stock-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Blend of two recipes. 65% of the blend uses 72% corn, 13% rye and 15% barley. The other 35% uses 52% corn, 38% rye and 10% barley.",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "101 PROOF", score: "50.5% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Willett distills, ages and bottles this small-batch bourbon.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-johnny-drum-private-stock-750ml.webp", altText: "Johnny Drum Private Stock Kentucky Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey247", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-248",
      title: "JoJo Chocolate Chip Cookie Dough Flavored Whiskey - 750 mL",
      handle: "jojo-cookie-dough-chocolate-chip-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍫 Whiskey with chocolate chip cookie dough flavor",
      type: "🥃 Chocolate chip cookie dough-flavored whiskey",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists 70 proof. The distributor confirms United States origin for this UPC.",
      priceRange: { minVariantPrice: { amount: "27.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jojo-cookie-dough-chocolate-chip-750ml.webp", altText: "JoJo Chocolate Chip Cookie Dough Flavored Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey248", title: "750ml Bottle", price: { amount: "27.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-249",
      title: "Journeyman Corsets, Whips & Whiskey - 750 mL",
      handle: "journeyman-corsets-whips-and-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 100% organic Michigan-grown wheat",
      type: "🥃 Cask-strength wheat whiskey",
      badges: [{ label: "117 PROOF", score: "58.5% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bottled at cask strength. The reference bottle is 117 proof. Check the local bottle for its batch-specific strength.",
      priceRange: { minVariantPrice: { amount: "59.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-journeyman-corsets-whips-750ml.webp", altText: "Journeyman Corsets, Whips & Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey249", title: "750ml Bottle", price: { amount: "59.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-250",
      title: "Jura 12 Year Old Single Malt Scotch Whisky - 750 mL",
      handle: "jura-12-year-single-malt-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malted barley",
      type: "🥃 12-year single malt Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Iowa identifies the Clover barcode as Jura 12 Year, 750 mL, 80 proof.",
      priceRange: { minVariantPrice: { amount: "52.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jura-12yr-scotch-750ml.webp", altText: "Jura 12 Year Old Single Malt Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey250", title: "750ml Bottle", price: { amount: "52.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-251",
      title: "Journeyman Featherbone Bourbon Whiskey - 750 mL",
      handle: "journeyman-featherbone-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 70% organic corn, 25% organic wheat, 5% organic rye",
      type: "🥃 Organic bourbon whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer and UPC-specific product sheet agree on the mash bill and 90-proof bottling.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-journeyman-featherbone-bourbon-750ml.webp", altText: "Journeyman Featherbone Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey251", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-252",
      title: "Journeyman Last Feather Rye Whiskey - 750 mL",
      handle: "journeyman-last-feather-rye-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 60% organic rye, 40% organic wheat",
      type: "🥃 Organic rye whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The distillery lists a single distillation and a bottling strength of 90 proof.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-journeyman-last-feather-rye-750ml.webp", altText: "Journeyman Last Feather Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey252", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-253",
      title: "J&B Rare Blended Scotch Whisky - 750 mL",
      handle: "jb-rare-blended-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Scottish malt and grain whiskies",
      type: "🥃 Blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "J&B Rare combines 42 malt and grain whiskies. This is the 750 mL bottle.",
      priceRange: { minVariantPrice: { amount: "22.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jb-rare-scotch-750ml.webp", altText: "J&B Rare Blended Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey253", title: "750ml Bottle", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-254",
      title: "Jack Daniel’s Bonded Tennessee Rye Whiskey - 700 mL",
      handle: "jack-daniels-bonded-rye-1l",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 70% rye, 18% corn and 12% malted barley",
      type: "🥃 Bottled-in-bond Tennessee rye whiskey",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The distillery identifies this 700 mL bonded rye as a 100-proof release.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-bonded-rye-1l.webp", altText: "Jack Daniel’s Bonded Tennessee Rye Whiskey - 700 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey254", title: "700ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-255",
      title: "Islay Mist 8 Year Old Blended Scotch Whisky - 750 mL",
      handle: "islay-mist-8-year-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Peated malt whisky blended with other malt and grain whiskies",
      type: "🥃 8-year-old blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode matches the 750 mL, eight-year-old, 80-proof blend.",
      priceRange: { minVariantPrice: { amount: "23.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-islay-mist-8yr-scotch-750ml.webp", altText: "Islay Mist 8 Year Old Blended Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey255", title: "750ml Bottle", price: { amount: "23.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-256",
      title: "J&B Rare Blended Scotch Whisky - 1.75 L",
      handle: "jb-rare-blended-scotch-175l",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Scottish malt and grain whiskies",
      type: "🥃 Blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "J&B Rare combines 42 malt and grain whiskies. This is the 1.75 L bottle.",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jb-rare-scotch-175l.webp", altText: "J&B Rare Blended Scotch Whisky - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey256", title: "1.75L Bottle", price: { amount: "44.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-257",
      title: "J.W. Kelly Old Milford Straight Bourbon Whiskey - 750 mL",
      handle: "jw-kelly-old-milford-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn-based whiskey aged in new charred oak",
      type: "🥃 Small batch straight bourbon whiskey",
      badges: [{ label: "94 PROOF", score: "47% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Clover’s UPC is associated with the Old Milford 94-proof straight bourbon. J.W. Kelly is based in Chattanooga, Tennessee.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jw-kelly-old-milford-bourbon-750ml.webp", altText: "J.W. Kelly Old Milford Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey257", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-258",
      title: "Jack Daniel’s Bonded Tennessee Whiskey - 700 mL",
      handle: "jack-daniels-bonded-whiskey-700ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 80% corn, 12% malted barley and 8% rye",
      type: "🥃 Bottled-in-bond Tennessee whiskey",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 700 mL bonded whiskey comes from one distilling season and is bottled at 100 proof.",
      priceRange: { minVariantPrice: { amount: "38.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-bonded-700ml.webp", altText: "Jack Daniel’s Bonded Tennessee Whiskey - 700 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey258", title: "700ml Bottle", price: { amount: "38.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-259",
      title: "Jack Daniel’s Old No. 7 Tennessee Whiskey - 200 mL",
      handle: "jack-daniels-old-no7-200ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Old No. 7 Tennessee whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Charcoal-mellowed Old No. 7, bottled at 80 proof. The packaging reference shows the 200 mL size.",
      priceRange: { minVariantPrice: { amount: "8.59", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-old-no7-200ml.webp", altText: "Jack Daniel’s Old No. 7 Tennessee Whiskey - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey259", title: "200ml Bottle", price: { amount: "8.59", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-260",
      title: "Jack Daniel’s Old No. 7 Tennessee Whiskey - 1.75 L",
      handle: "jack-daniels-old-no7-175l",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Old No. 7 Tennessee whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Charcoal-mellowed Old No. 7, bottled at 80 proof. The packaging reference shows the 1.75 L size.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-old-no7-175l.webp", altText: "Jack Daniel’s Old No. 7 Tennessee Whiskey - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey260", title: "1.75L Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-261",
      title: "Jack Daniel’s Old No. 7 Tennessee Whiskey - 375 mL",
      handle: "jack-daniels-old-no7-375ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Old No. 7 Tennessee whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Charcoal-mellowed Old No. 7, bottled at 80 proof. The packaging reference shows the 375 mL size.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-old-no7-375ml.webp", altText: "Jack Daniel’s Old No. 7 Tennessee Whiskey - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey261", title: "375ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-262",
      title: "Jack Daniel’s Old No. 7 Tennessee Whiskey - 100 mL",
      handle: "jack-daniels-old-no7-100ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Old No. 7 Tennessee whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Charcoal-mellowed Old No. 7, bottled at 80 proof. The packaging reference shows the 100 mL size.",
      priceRange: { minVariantPrice: { amount: "2.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-old-no7-100ml.webp", altText: "Jack Daniel’s Old No. 7 Tennessee Whiskey - 100 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey262", title: "100ml Bottle", price: { amount: "2.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-263",
      title: "Jack Daniel’s Single Barrel Rye Whiskey - 750 mL",
      handle: "jack-daniels-single-barrel-rye-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 70% rye, 18% corn and 12% malted barley",
      type: "🥃 Single barrel Tennessee rye whiskey",
      badges: [{ label: "94 PROOF", score: "47% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This U.S. Single Barrel Rye bottling carries a fixed 94 proof.",
      priceRange: { minVariantPrice: { amount: "53.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-single-barrel-rye-750ml.webp", altText: "Jack Daniel’s Single Barrel Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey263", title: "750ml Bottle", price: { amount: "53.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-264",
      title: "Jack Daniel’s Single Barrel Barrel Proof Tennessee Whiskey - 750 mL",
      handle: "jack-daniels-single-barrel-barrel-proof-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Barrel-proof single barrel Tennessee whiskey",
      badges: [{ label: "130.9 PROOF", score: "65.45% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer gives a U.S. range of 125–140 proof. Read the shelf bottle for its exact ABV.",
      priceRange: { minVariantPrice: { amount: "72.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-single-barrel-proof-750ml.webp", altText: "Jack Daniel’s Single Barrel Barrel Proof Tennessee Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey264", title: "750ml Bottle", price: { amount: "72.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-265",
      title: "Jack Daniel’s Single Barrel Select Tennessee Whiskey - 750 mL",
      handle: "jack-daniels-single-barrel-select-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Single Barrel Select Tennessee whiskey",
      badges: [{ label: "94 PROOF", score: "47% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. Select expression is bottled at 94 proof. Barrel identification varies by bottle.",
      priceRange: { minVariantPrice: { amount: "50.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-single-barrel-select-750ml.webp", altText: "Jack Daniel’s Single Barrel Select Tennessee Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey265", title: "750ml Bottle", price: { amount: "50.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-266",
      title: "Jim Beam Apple - 375 mL",
      handle: "jim-beam-apple-bourbon-375ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍏 Kentucky straight bourbon whiskey and green apple liqueur",
      type: "🥃 Apple-flavored whiskey",
      badges: [{ label: "65 PROOF", score: "32.5% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 375 mL label shows 65 proof. An older state listing gives 70 proof under the same UPC.",
      priceRange: { minVariantPrice: { amount: "12.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-apple-375ml.webp", altText: "Jim Beam Apple - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey266", title: "375ml Bottle", price: { amount: "12.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-267",
      title: "Jim Beam Kentucky Straight Bourbon Whiskey - 50 mL",
      handle: "jim-beam-kentucky-straight-bourbon-50ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Original white-label bourbon, bottled at 80 proof.",
      priceRange: { minVariantPrice: { amount: "1.85", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-bourbon-50ml.webp", altText: "Jim Beam Kentucky Straight Bourbon Whiskey - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey267", title: "50ml Bottle", price: { amount: "1.85", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-268",
      title: "Jim Beam Black Extra-Aged Bourbon - 375 mL",
      handle: "jim-beam-black-extra-aged-375ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Extra-aged Kentucky straight bourbon whiskey",
      badges: [{ label: "86 PROOF", score: "43% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "UPC identifies the original 86-proof Extra-Aged label. The separately listed seven-year expression is 90 proof.",
      priceRange: { minVariantPrice: { amount: "15.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-black-375ml.webp", altText: "Jim Beam Black Extra-Aged Bourbon - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey268", title: "375ml Bottle", price: { amount: "15.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-269",
      title: "Jim Beam Kentucky Straight Bourbon Whiskey - 375 mL",
      handle: "jim-beam-kentucky-straight-bourbon-375ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 Kentucky straight bourbon whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Original white-label bourbon, bottled at 80 proof.",
      priceRange: { minVariantPrice: { amount: "11.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-bourbon-375ml.webp", altText: "Jim Beam Kentucky Straight Bourbon Whiskey - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey269", title: "375ml Bottle", price: { amount: "11.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-270",
      title: "Jefferson’s Tropics Aged in Humidity Straight Bourbon - 750 mL",
      handle: "jeffersons-tropics-aged-in-humidity-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn-based American straight bourbon whiskeys",
      type: "🥃 Humidity-aged straight bourbon",
      badges: [{ label: "104 PROOF", score: "52% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Jefferson’s matured this expression in Singapore’s heat and humidity, then selected the blend in Kentucky and bottled it at 104 proof.",
      priceRange: { minVariantPrice: { amount: "99.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jeffersons-tropics-bourbon-750ml.webp", altText: "Jefferson’s Tropics Aged in Humidity Straight Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey270", title: "750ml Bottle", price: { amount: "99.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-271",
      title: "Jim Beam Black 7 Year Old Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "jim-beam-black-7-year-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn, rye and malted barley",
      type: "🥃 7-year-old Kentucky straight bourbon whiskey",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The seven-year Jim Beam Black is bottled at 90 proof.",
      priceRange: { minVariantPrice: { amount: "27.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-black-7yr-750ml.webp", altText: "Jim Beam Black 7 Year Old Kentucky Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey271", title: "750ml Bottle", price: { amount: "27.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-272",
      title: "Jim Beam Kentucky Fire Cinnamon Whiskey - 750 mL",
      handle: "jim-beam-kentucky-fire-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌶️ Kentucky straight bourbon whiskey and cinnamon liqueur",
      type: "🥃 Cinnamon-flavored whiskey",
      badges: [{ label: "65 PROOF", score: "32.5% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The reference label and 2026 Maine listing show 65 proof. Older stock under this UPC was listed at 70 proof.",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jim-beam-kentucky-fire-750ml.webp", altText: "Jim Beam Kentucky Fire Cinnamon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey272", title: "750ml Bottle", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-273",
      title: "Jefferson’s Very Small Batch Straight Bourbon - 750 mL",
      handle: "jeffersons-very-small-batch-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn-based straight bourbons of different mash bills and ages",
      type: "🥃 Small-batch blend of straight bourbon whiskeys",
      badges: [{ label: "82.3 PROOF", score: "41.15% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "North Carolina lists 82.3 proof for this UPC, equivalent to 41.15% ABV. Jefferson’s current Small Batch specification is 88 proof. Check the store bottle.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jeffersons-bourbon-750ml.webp", altText: "Jefferson’s Very Small Batch Straight Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey273", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-274",
      title: "Jesse James America’s Outlaw Original Bourbon - 750 mL",
      handle: "jesse-james-americas-outlaw-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn-based bourbon grain mash (original Outlaw Bourbon candidate)",
      type: "🥃 Bourbon whiskey (candidate)",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The photographed candidate is the original 80-proof America’s Outlaw Bourbon, listed elsewhere under UPC 089105510331. The Clover UPC is 860004756323. Confirm the expression and proof on the shelf before publishing.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jesse-james-bourbon-750ml.webp", altText: "Jesse James America’s Outlaw Original Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey274", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-275",
      title: "Indri Trini The Three Wood Indian Single Malt Whisky - 750 mL",
      handle: "indri-trini-single-malt-indian-whisky-750ml",
      category: "WHISKEY",
      country: "🇮🇳 India",
      composition: "🌾 Malted six-row Indian barley",
      type: "🥃 Triple-cask Indian single malt whisky",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The state listing matches this 750 mL UPC at 92 proof. Indri matures Trini in bourbon, wine and sherry casks.",
      priceRange: { minVariantPrice: { amount: "64.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-indri-trini-single-malt-750ml.webp", altText: "Indri Trini The Three Wood Indian Single Malt Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey275", title: "750ml Bottle", price: { amount: "64.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-276",
      title: "Hand Barrel Small Batch Kentucky Straight Bourbon Whiskey - 750 mL",
      handle: "hand-barrel-white-marble-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 64% corn, 24% rye and 12% malted barley",
      type: "🥃 Small-batch Kentucky straight bourbon",
      badges: [{ label: "105 PROOF", score: "52.5% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The white marble bottle is Hand Barrel’s 105-proof Small Batch bourbon.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-hand-barrel-white-marble-750ml.webp", altText: "Hand Barrel Small Batch Kentucky Straight Bourbon Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey276", title: "750ml Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-277",
      title: "Hudson Bright Lights, Big Bourbon - 750 mL",
      handle: "hudson-bright-lights-big-bourbon-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 New York corn and malted barley (candidate recipe)",
      type: "🥃 New York straight bourbon (candidate)",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bright Lights, Big Bourbon is a possible match. The supplier lists a different 750 mL UPC. Clover UPC 083664875160 and the exact expression still need a bottle check.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-hudson-bright-lights-bourbon-750ml.webp", altText: "Hudson Bright Lights, Big Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey277", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-278",
      title: "Buchanan’s Special Reserve 18 Year Old Blended Scotch Whisky - 750 mL",
      handle: "james-buchanans-special-reserve-18-year-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malt Scotch whiskies from malted barley blended with grain Scotch whiskies",
      type: "🥃 18-year blended Scotch whisky",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Buchanan’s Special Reserve combines malt and grain whiskies aged at least 18 years.",
      priceRange: { minVariantPrice: { amount: "79.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-james-buchanans-18yr-special-reserve-750ml.webp", altText: "Buchanan’s Special Reserve 18 Year Old Blended Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey278", title: "750ml Bottle", price: { amount: "79.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-279",
      title: "Jura Seven Wood Single Malt Scotch Whisky - 750 mL",
      handle: "jura-seven-wood-single-malt-scotch-750ml",
      category: "WHISKEY",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌾 Malted barley",
      type: "🥃 Single malt Scotch whisky",
      badges: [{ label: "84 PROOF", score: "42% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Matured in ex-bourbon casks and six kinds of French oak. The Canadian liquor board matches this 750 mL barcode.",
      priceRange: { minVariantPrice: { amount: "63.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jura-seven-wood-scotch-750ml.webp", altText: "Jura Seven Wood Single Malt Scotch Whisky - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey279", title: "750ml Bottle", price: { amount: "63.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-280",
      title: "Jameson Orange Irish Whiskey Spirit Drink - 750 mL",
      handle: "jameson-orange-irish-whiskey-750ml",
      category: "WHISKEY",
      country: "🇮🇪 Ireland",
      composition: "🍊 Triple-distilled Jameson Irish whiskey and natural orange flavor",
      type: "🥃 Orange-flavored whiskey spirit",
      badges: [{ label: "60 PROOF", score: "30% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US orange expression is bottled at 60 proof.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jameson-orange-irish-750ml.webp", altText: "Jameson Orange Irish Whiskey Spirit Drink - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey280", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-281",
      title: "Jameson Original Irish Whiskey - 50 mL",
      handle: "jameson-triple-distilled-irish-whiskey-50ml",
      category: "WHISKEY",
      country: "🇮🇪 Ireland",
      composition: "🌾 Blend of Irish pot still whiskey made with malted and unmalted barley and Irish grain whiskey",
      type: "🥃 Blended Irish whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This US 50 mL bottle is a single miniature of Jameson Original.",
      priceRange: { minVariantPrice: { amount: "3.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jameson-irish-50ml.webp", altText: "Jameson Original Irish Whiskey - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey281", title: "50ml Bottle", price: { amount: "3.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-282",
      title: "Jack Daniel’s Triple Mash Blended Straight Whiskey - 700 mL",
      handle: "jack-daniels-triple-mash-whiskey-700ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 60% Tennessee rye whiskey, 20% Tennessee whiskey and 20% American malt whiskey",
      type: "🥃 Bottled-in-bond blended straight whiskey",
      badges: [{ label: "100 PROOF", score: "50% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Three bonded whiskeys from one distilling season make up Triple Mash, bottled at 100 proof.",
      priceRange: { minVariantPrice: { amount: "36.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-triple-mash-700ml.webp", altText: "Jack Daniel’s Triple Mash Blended Straight Whiskey - 700 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey282", title: "700ml Bottle", price: { amount: "36.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-283",
      title: "Jack Daniel’s Tennessee Apple - 750 mL",
      handle: "jack-daniels-tennessee-apple-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🍏 Old No. 7 Tennessee whiskey and apple liqueur",
      type: "🥃 Apple-flavored whiskey specialty",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists Tennessee Apple at 70 proof for the U.S. market.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-tennessee-apple-750ml.webp", altText: "Jack Daniel’s Tennessee Apple - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey283", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-284",
      title: "Jameson Black Barrel Irish Whiskey - 750 mL",
      handle: "jameson-black-barrel-irish-whiskey-750ml",
      category: "WHISKEY",
      country: "🇮🇪 Ireland",
      composition: "🌾 Blend of Irish pot still whiskey made with malted and unmalted barley and Irish grain whiskey",
      type: "🥃 Blended Irish whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 750 mL Black Barrel is 80 proof. Its maturation includes double-charred American oak barrels.",
      priceRange: { minVariantPrice: { amount: "45.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jameson-black-barrel-750ml.webp", altText: "Jameson Black Barrel Irish Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey284", title: "750ml Bottle", price: { amount: "45.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-285",
      title: "Jack Daniel’s Tennessee Fire - 750 mL",
      handle: "jack-daniels-tennessee-fire-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌶️ Old No. 7 Tennessee whiskey and cinnamon liqueur",
      type: "🥃 Cinnamon-flavored whiskey specialty",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Tennessee Fire combines cinnamon liqueur with whiskey and is bottled at 70 proof.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jack-daniels-tennessee-fire-750ml.webp", altText: "Jack Daniel’s Tennessee Fire - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey285", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-286",
      title: "Jameson Original Irish Whiskey - 1.75 L",
      handle: "jameson-triple-distilled-irish-whiskey-175l",
      category: "WHISKEY",
      country: "🇮🇪 Ireland",
      composition: "🌾 Blend of Irish pot still whiskey made with malted and unmalted barley and Irish grain whiskey",
      type: "🥃 Blended Irish whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The large US 1.75 L bottle contains triple-distilled Jameson Original.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jameson-irish-175l.webp", altText: "Jameson Original Irish Whiskey - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey286", title: "1.75L Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-287",
      title: "Jefferson’s Ocean Aged at Sea Rye Whiskey - 750 mL",
      handle: "jeffersons-ocean-rye-voyage-26-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Rye whiskey re-barreled in charred and toasted barrels",
      type: "🥃 Ocean-aged double-barrel rye whiskey",
      badges: [{ label: "96 PROOF", score: "48% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "North Carolina matches this UPC to 750 mL and 96 proof. Jefferson’s uses a second maturation in charred and toasted barrels.",
      priceRange: { minVariantPrice: { amount: "86.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jeffersons-ocean-rye-voyage-26-750ml.webp", altText: "Jefferson’s Ocean Aged at Sea Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey287", title: "750ml Bottle", price: { amount: "86.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-288",
      title: "Jameson Original Irish Whiskey - 375 mL",
      handle: "jameson-triple-distilled-irish-whiskey-375ml",
      category: "WHISKEY",
      country: "🇮🇪 Ireland",
      composition: "🌾 Blend of Irish pot still whiskey made with malted and unmalted barley and Irish grain whiskey",
      type: "🥃 Blended Irish whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This US 375 mL bottle contains the triple-distilled Jameson Original blend.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jameson-irish-375ml.webp", altText: "Jameson Original Irish Whiskey - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey288", title: "375ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-289",
      title: "Jefferson’s Reserve Very Old Very Small Batch Bourbon - 750 mL",
      handle: "jeffersons-reserve-very-small-batch-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn-based Kentucky straight bourbon whiskeys",
      type: "🥃 Small-batch Kentucky straight bourbon",
      badges: [{ label: "90.2 PROOF", score: "45.1% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Very Old, Very Small Batch package is 90.2 proof. The producer’s newer eight-year Reserve is 96 proof. Confirm which label is on the shelf.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jeffersons-reserve-bourbon-750ml.webp", altText: "Jefferson’s Reserve Very Old Very Small Batch Bourbon - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey289", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-290",
      title: "Jameson Triple Triple Irish Whiskey - 750 mL",
      handle: "jameson-triple-triple-irish-whiskey-750ml",
      category: "WHISKEY",
      country: "🇮🇪 Ireland",
      composition: "🌾 Blend of Irish pot still whiskey made with malted and unmalted barley and Irish grain whiskey",
      type: "🥃 Triple-cask blended Irish whiskey",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The reference shows the US Triple Triple Chestnut Cask edition, matured using bourbon, sherry and chestnut casks.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jameson-triple-triple-750ml.webp", altText: "Jameson Triple Triple Irish Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey290", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-291",
      title: "Jefferson’s Ocean Aged at Sea Wheated Bourbon Barrel Selection - 750 mL",
      handle: "jeffersons-ocean-voyage-32-wheated-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Corn-based bourbon mash with wheat as the flavor grain",
      type: "🥃 Wheated single-barrel straight bourbon",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This UPC identifies the 90-proof wheated barrel selection. The package reference shows Voyage 32, barrel 98. Individual barrel, bottle, and store-selection markings need a shelf check.",
      priceRange: { minVariantPrice: { amount: "79.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jeffersons-ocean-voyage-32-wheated-750ml.webp", altText: "Jefferson’s Ocean Aged at Sea Wheated Bourbon Barrel Selection - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey291", title: "750ml Bottle", price: { amount: "79.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-whiskey-292",
      title: "Jefferson’s Straight Rye Whiskey - 750 mL",
      handle: "jeffersons-straight-rye-whiskey-750ml",
      category: "WHISKEY",
      country: "🇺🇸 United States",
      composition: "🌾 Blend of 6-, 7- and 9-year rye whiskeys and Jefferson’s Ocean Rye",
      type: "🥃 Blend of straight rye whiskeys",
      badges: [{ label: "88 PROOF", score: "44% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The new US 750 mL straight rye blend is 88 proof. The producer includes its Canadian Ocean Rye in the blend.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/whiskey-jeffersons-rye-750ml.webp", altText: "Jefferson’s Straight Rye Whiskey - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/whiskey292", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
];

// Uploaded & Curated 14 Products for Rum Category
const RUM_PRODUCTS = [
  {
    node: {
      id: "gid://shopify/Product/custom-rum-1",
      title: "Bacardi Rum Punch 1.75L",
      handle: "bacardi-rum-punch",
      category: "RUM",
      country: "🇵🇷 Puerto Rico",
      composition: "🍹 Rum with Natural Flavors",
      type: "🍹 Ready-to-Serve Rum Punch",
      badges: [{ label: "VIVINO", score: "4.7" }, { label: "READY", score: "TO SERVE" }],
      description: "Crafted with Bacardi superior rum and natural fruit flavors. 1.75L ready-to-serve cocktail bursting with pineapple, orange, and cherry notes at 19.9 proof.",
      priceRange: { minVariantPrice: { amount: "15.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-bacardi-rum-punch.webp", altText: "Bacardi Rum Punch 1.75L ready-to-serve cocktail bottle with tropical citrus notes" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum1", title: "1.75L Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-2",
      title: "Malibu Black Bold Caribbean Rum",
      handle: "malibu-black",
      category: "RUM",
      country: "🇧🇧 Barbados",
      composition: "🥥 Caribbean Rum & Coconut Liqueur",
      type: "🍹 Bold Caribbean Coconut Rum",
      badges: [{ label: "WE", score: "92" }, { label: "70 PROOF", score: "RESERVE" }],
      description: "Malibu Black combines smooth, bold Caribbean rum with coconut liqueur at 70 proof (35% ABV). Richer, deeper coconut flavor with a full-bodied rum finish.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-malibu-black.webp", altText: "Malibu Black Bold Caribbean Coconut Rum bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum2", title: "750ml Bottle", price: { amount: "28.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
,
  // Newly Uploaded Rum (Authentic Bottle - No Best Seller Tag)
  {
    node: {
      id: "gid://shopify/Product/custom-rum-3",
      title: "Captain Morgan Original Spiced Rum",
      handle: "captain-morgan-original-spiced",
      category: "RUM",
      country: "🇻🇮 U.S. Virgin Islands",
      composition: "🍹 Caribbean Rum, Natural Spices & Charred Oak",
      type: "🍹 Original Spiced Rum",
      badges: [{ label: "ORIGINAL", score: "SPICED RUM" }],
      isBestSeller: false,
      description: "The legendary Caribbean rum expertly blended with natural flavors and warming spices, then aged in charred white oak barrels. Rich vanilla, brown sugar, cinnamon, and subtle clove notes for a smooth, balanced finish.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-captain-morgan-spiced.webp", altText: "Captain Morgan Original Spiced Caribbean Rum bottle with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum3", title: "750ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-4",
      title: "Bacardí Gold Rum - 375 mL",
      handle: "bacardi-gold-rum-375ml",
      category: "RUM",
      country: "Puerto Rico, United States",
      composition: "Sugarcane molasses, water and yeast",
      type: "Gold rum",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Toasted-oak-aged amber rum. 375 mL.",
      priceRange: { minVariantPrice: { amount: "9.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-bacardi-gold-375ml.webp", altText: "Bottle of Bacardi Gold Ron Superior Carta Oro Rum 375ml with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum4", title: "375ml Bottle", price: { amount: "9.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-5",
      title: "Bacardí Superior White Rum - 50 mL",
      handle: "bacardi-superior-white-rum-50ml",
      category: "RUM",
      country: "Cataño, Puerto Rico, United States",
      composition: "Sugarcane molasses, water and yeast",
      type: "White rum",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Light white rum, 50 mL per bottle. Same UPC appears as single and 10-pack in different catalogs.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-bacardi-superior-white-50ml.webp", altText: "Bottle of Bacardi Superior Carta Blanca White Rum 50ml miniature with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum5", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-6",
      title: "Bacardí Gold Rum - 200 mL",
      handle: "bacardi-gold-rum-200ml",
      category: "RUM",
      country: "Puerto Rico, United States",
      composition: "Sugarcane molasses, water and yeast",
      type: "Gold rum",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Toasted-oak-aged amber rum. 200 mL.",
      priceRange: { minVariantPrice: { amount: "5.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-bacardi-gold-200ml.webp", altText: "Bottle of Bacardi Gold Ron Superior Carta Oro Rum 200ml with a crystal tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum6", title: "200ml Bottle", price: { amount: "5.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-7",
      title: "Arak Razzouk - 750 mL",
      handle: "arak-razzouk-750ml",
      category: "RUM",
      country: "Lebanon",
      composition: "Distilled grape juice, aniseed",
      type: "Arak / anise-flavored grape spirit",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Arak Razzouk 750 mL, 100 proof. Turns cloudy with added water.",
      priceRange: { minVariantPrice: { amount: "25.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-arak-razzouk-750ml.webp", altText: "Bottle of Arak Razzouk Distilled Anise Spirit 750ml with a glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum7", title: "750ml Bottle", price: { amount: "25.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-8",
      title: "Angostura Aromatic Bitters - 4 fl oz",
      handle: "angostura-aromatic-bitters-4oz",
      category: "RUM",
      country: "Trinidad and Tobago",
      composition: "Alcohol, water, herbs and spices",
      type: "Aromatic cocktail bitters",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Angostura aromatic bitters 4 fl oz. Concentrated cocktail seasoning with a proprietary formula.",
      priceRange: { minVariantPrice: { amount: "11.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-angostura-aromatic-bitters-4oz.webp", altText: "Bottle of Angostura Aromatic Bitters 4 fl oz (118ml) with an Old Fashioned cocktail glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum8", title: "4 fl oz Bottle", price: { amount: "11.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  // Batch 4 Uploaded Rums
  {
    node: {
      id: "gid://shopify/Product/custom-rum-9",
      title: "Blackheart Premium Spiced Rum - 1.75 L",
      handle: "blackheart-premium-spiced-rum",
      category: "RUM",
      country: "",
      composition: "🥃 Rum with Spice & Natural Flavors",
      type: "🍹 Spiced Rum",
      badges: [{ label: "93 PROOF", score: "46.5% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Blackheart Premium Spiced Rum crafted with spice, caramel color, and other natural flavors at 93 proof (46.5% ALC./VOL.).",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-blackheart-spiced.webp", altText: "Blackheart Premium Spiced Rum 93 Proof bottle with a rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum9", title: "1.75L Bottle", price: { amount: "18.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-10",
      title: "Bumbu XO Handcrafted Rum - 375 mL",
      handle: "bumbu-xo-rum",
      category: "RUM",
      country: "",
      composition: "🥃 Handcrafted Small Batch Rum",
      type: "🍹 Dark Aged Rum",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bumbu Rum Co. XO small-batch handcrafted rum presented in a signature matte black bottle.",
      priceRange: { minVariantPrice: { amount: "25.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-bumbu-xo.webp", altText: "Bumbu XO Handcrafted Small Batch Rum matte black bottle with a crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum10", title: "375ml Bottle", price: { amount: "25.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-11",
      title: "Blue Chair Bay Banana Rum Cream - 375 mL",
      handle: "blue-chair-bay-banana-rum-cream-375ml",
      category: "RUM",
      country: "🏝️ Caribbean",
      composition: "🍌 Caribbean Rum, Real Cream & Banana Flavors",
      type: "🍹 Banana Rum Cream",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Blue Chair Bay Premium Blend Banana Rum Cream crafted with Caribbean rum, real cream, and caramelized banana flavors. 375 mL at 15% Alc/Vol.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-blue-chair-bay-banana-cream-375ml.webp", altText: "Blue Chair Bay Banana Rum Cream 375ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum11", title: "375ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-12",
      title: "Blue Chair Bay Coconut Spiced Rum Cream - 750 mL",
      handle: "blue-chair-bay-coconut-spiced-rum-cream-750ml",
      category: "RUM",
      country: "🏝️ Caribbean",
      composition: "🥥 Caribbean Rum, Cream & Coconut Spice",
      type: "🍹 Coconut Spiced Rum Cream",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Blue Chair Bay Premium Blend Coconut Spiced Rum Cream in a 750 mL bottle at 15% Alc/Vol.",
      priceRange: { minVariantPrice: { amount: "23.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-blue-chair-bay-coconut-spiced-cream-750ml.webp", altText: "Blue Chair Bay Coconut Spiced Rum Cream 750ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum12", title: "750ml Bottle", price: { amount: "23.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-13",
      title: "Brugal Añejo Superior Dominican Rum - 750 mL",
      handle: "brugal-anejo-superior-rum-750ml",
      category: "RUM",
      country: "🇩🇴 Dominican Republic",
      composition: "🥃 Aged Sugarcane Rum",
      type: "🍹 Añejo Dominican Rum",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Brugal Añejo Superior Ron Dominicano distilled, aged, and bottled by Brugal & Co., S.A. in Puerto Plata, Dominican Republic. 750 mL at 40% alc./vol.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-brugal-anejo-superior-750ml.webp", altText: "Brugal Anejo Superior Dominican Rum 750ml netted bottle with a crystal rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum13", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-14",
      title: "Blackheart Premium Spiced Rum - 50 mL",
      handle: "blackheart-premium-spiced-rum-50ml",
      category: "RUM",
      country: "",
      composition: "🥃 Imported Rum with Spice & Natural Flavors",
      type: "🍹 Spiced Rum",
      badges: [{ label: "93 PROOF", score: "46.5% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Blackheart Premium Spiced Rum 50 mL miniature bottle, imported rum with spice, caramel, and other natural flavors at 93 proof (46.5% ALC./VOL.).",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-blackheart-spiced-50ml.webp", altText: "Blackheart Premium Spiced Rum 93 Proof 50ml miniature bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum14", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-15",
      title: "Cruzan Black Cherry Rum - 750 mL",
      handle: "cruzan-black-cherry-rum",
      category: "RUM",
      country: "🇻🇮 U.S. Virgin Islands",
      composition: "🍒 Sugarcane molasses rum with black cherry flavor",
      type: "🍹 Black cherry-flavored rum",
      badges: [{ label: "42 PROOF", score: "21% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Iowa lists this 750 mL UPC at 42 proof.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-cruzan-black-cherry.webp", altText: "Cruzan Black Cherry Rum bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum15", title: "750ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-16",
      title: "Cruzan Blueberry Lemonade Rum - 750 mL",
      handle: "cruzan-blueberry-lemonade-rum",
      category: "RUM",
      country: "🇻🇮 U.S. Virgin Islands",
      composition: "🫐 Sugarcane molasses rum with blueberry and lemon flavors",
      type: "🍹 Blueberry lemonade-flavored rum",
      badges: [{ label: "42 PROOF", score: "21% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Iowa lists this 750 mL UPC at 42 proof.",
      priceRange: { minVariantPrice: { amount: "9.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-cruzan-blueberry-lemonade.webp", altText: "Cruzan Blueberry Lemonade Rum bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum16", title: "750ml Bottle", price: { amount: "9.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-17",
      title: "Captain Morgan Original Spiced Rum - 50 mL",
      handle: "captain-morgan-original-spiced-50ml",
      category: "RUM",
      country: "🇻🇮 U.S. Virgin Islands",
      composition: "🌴 Caribbean rum, Madagascar vanilla, spices and other natural flavors",
      type: "🍹 Spiced rum",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Diageo identifies St. Croix as the distillation site for the U.S. rum. Original Spiced is 70 proof.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-captain-morgan-spiced-50ml.webp", altText: "Captain Morgan Original Spiced Rum 50ml miniature bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum17", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-18",
      title: "Captain Morgan Original Spiced Rum - 1.75 L",
      handle: "captain-morgan-original-spiced-175l",
      category: "RUM",
      country: "🇻🇮 U.S. Virgin Islands",
      composition: "🌴 Caribbean rum, Madagascar vanilla, spices and other natural flavors",
      type: "🍹 Spiced rum",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Diageo identifies St. Croix as the distillation site for the U.S. rum. Original Spiced is 70 proof.",
      priceRange: { minVariantPrice: { amount: "28.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-captain-morgan-spiced-175l.webp", altText: "Captain Morgan Original Spiced Rum 1.75L bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum18", title: "1.75L Bottle", price: { amount: "28.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-19",
      title: "Captain Morgan Original Spiced Rum - 200 mL",
      handle: "captain-morgan-original-spiced-200ml",
      category: "RUM",
      country: "🇻🇮 U.S. Virgin Islands",
      composition: "🌴 Caribbean rum, Madagascar vanilla, spices and other natural flavors",
      type: "🍹 Spiced rum",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Diageo identifies St. Croix as the distillation site for the U.S. rum. Original Spiced is 70 proof.",
      priceRange: { minVariantPrice: { amount: "4.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-captain-morgan-spiced-200ml.webp", altText: "Captain Morgan Original Spiced Rum 200ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum19", title: "200ml Bottle", price: { amount: "4.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-20",
      title: "Cruzan Coconut Rum - 750 mL",
      handle: "cruzan-coconut-rum-750ml",
      category: "RUM",
      country: "🇻🇮 U.S. Virgin Islands",
      composition: "🥥 Sugarcane molasses rum with natural coconut flavor",
      type: "🍹 Coconut-flavored rum",
      badges: [{ label: "42 PROOF", score: "21% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Iowa lists this 750 mL UPC at 42 proof.",
      priceRange: { minVariantPrice: { amount: "9.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-cruzan-coconut-750ml.webp", altText: "Cruzan Coconut Rum 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum20", title: "750ml Bottle", price: { amount: "9.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rum-21",
      title: "Cruzan Strawberry Rum - 750 mL",
      handle: "cruzan-strawberry-rum-750ml",
      category: "RUM",
      country: "🇻🇮 U.S. Virgin Islands",
      composition: "🍓 Sugarcane molasses rum with strawberry flavor",
      type: "🍹 Strawberry-flavored rum",
      badges: [{ label: "42 PROOF", score: "21% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Iowa lists this 750 mL UPC at 42 proof.",
      priceRange: { minVariantPrice: { amount: "9.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rum-cruzan-strawberry-750ml.webp", altText: "Cruzan Strawberry Rum 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rum21", title: "750ml Bottle", price: { amount: "9.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
];

// Uploaded & Curated 20 Products for Beer Category
const BEER_PRODUCTS = [
  {
    node: {
      id: "gid://shopify/Product/custom-beer-1",
      title: "Blue Moon Belgian White",
      handle: "blue-moon-belgian-white",
      category: "BEER",
      country: "🇺🇸 United States",
      composition: "🌾 Valencia Orange Peel & Coriander",
      type: "🍺 Belgian-Style Wheat Ale",
      badges: [{ label: "UNTAPPD", score: "4.6" }, { label: "CRAFT", score: "WHITE" }],
      description: "Crisp and tangy Belgian-style wheat ale brewed with Valencia orange peel for subtle sweetness and coriander aroma. Unfiltered and smooth.",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-blue-moon-belgian-white.webp", altText: "Bottle of Blue Moon Belgian White Ale with a poured pint glass of wheat beer and fresh orange slice garnish" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer1", title: "6-Pack 12oz Bottles", price: { amount: "14.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-2",
      title: "Budweiser King of Beers",
      handle: "budweiser-king-of-beers",
      category: "BEER",
      country: "🇺🇸 United States",
      composition: "🌾 Choice Hops & Barley Malt",
      type: "🍺 American Lager",
      badges: [{ label: "RATEBEER", score: "4.2" }, { label: "KING", score: "OF BEERS" }],
      description: "The Great American Lager brewed since 1876 by Anheuser-Busch. Beechwood aged for a crisp, clean, and unmistakable classic flavor in a 16 FL. OZ. can.",
      priceRange: { minVariantPrice: { amount: "28.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-budweiser-king-of-beers.webp", altText: "Cold bottle of Budweiser King of Beers lager with fresh condensation" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer2", title: "16oz Tallboy Can", price: { amount: "12.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-3",
      title: "Bud Light",
      handle: "bud-light",
      category: "BEER",
      country: "🇺🇸 United States",
      composition: "🌾 Barley Malt, Rice & Hops",
      type: "🍺 American Light Lager",
      badges: [{ label: "ABV", score: "4.2%" }, { label: "LIGHT", score: "LAGER" }],
      description: "Always brewed using the choicest hops, best barley malt, and premium rice. Refreshingly easy drinking with an ultra-clean, crisp finish in a 12-pack of 12 fl oz cans.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-bud-light-12pack.webp", altText: "Bud Light 12-Pack retail carton and condensation-beaded blue can on reflective white background" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer3", title: "12-Pack (12 oz Cans)", price: { amount: "14.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-4",
      title: "Miller Lite A Fine Pilsner",
      handle: "miller-lite-pilsner",
      category: "BEER",
      country: "🇺🇸 United States",
      composition: "🌾 Galena Hops & Crystal Malt",
      type: "🍺 Fine Pilsner Beer",
      badges: [{ label: "PILSNER", score: "4.4" }, { label: "ORIGINAL", score: "LITE" }],
      description: "The original light beer brewed with pure water, select barley malt, and Galena hops. True pilsner taste with only 96 calories and unmatched drinkability.",
      priceRange: { minVariantPrice: { amount: "23.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-miller-lite-pilsner.webp", altText: "Chilled bottle of Miller Lite Fine Pilsner with crisp white head" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer4", title: "16oz Aluminum Pint", price: { amount: "12.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-5",
      title: "Corona Extra",
      handle: "corona-extra",
      category: "BEER",
      country: "🇲🇽 Mexico",
      composition: "🌾 Malted Barley, Corn & Hops",
      type: "🍺 Mexican Cerveza Clara",
      badges: [{ label: "CERVEZA", score: "4.7" }, { label: "EXTRA", score: "FINE" }],
      description: "La Cerveza Mas Fina brewed and bottled in Mexico by Cerveceria Modelo. Incomparably crisp, golden pour with refreshing citrus notes, best enjoyed with a lime.",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-corona-extra.webp", altText: "Chilled clear bottle of Corona Extra Mexican lager with fresh lime wedge" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer5", title: "12oz Bottle", price: { amount: "15.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-6",
      title: "Coors Light Cold As The Rockies",
      handle: "coors-light",
      category: "BEER",
      country: "🇺🇸 United States",
      composition: "🌾 Moravian Barley & Water",
      type: "🍺 Rocky Mountain Light Lager",
      badges: [{ label: "COLD", score: "4.5" }, { label: "ROCKIES", score: "LITE" }],
      description: "Born in the Rocky Mountains and cold-filtered at below freezing temperatures. Crisp, refreshing, and clean mountain taste in iconic silver can.",
      priceRange: { minVariantPrice: { amount: "25.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-coors-light.webp", altText: "Chilled bottle of Coors Light Cold as the Rockies with frosty condensation" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer6", title: "16oz Can", price: { amount: "12.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-7",
      title: "Michelob ULTRA Superior Light Beer",
      handle: "michelob-ultra",
      category: "BEER",
      country: "🇺🇸 United States",
      composition: "🌾 Herkules Hops & Whole Grains",
      type: "🍺 Superior Light Beer",
      badges: [{ label: "FIT", score: "4.5" }, { label: "95 CALS", score: "2.6 CARBS" }],
      description: "Brewed for those who go the extra mile. Only 95 calories and 2.6 carbs with an exceptionally crisp, refreshing light beer taste.",
      priceRange: { minVariantPrice: { amount: "15.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-michelob-ultra.webp", altText: "Sleek chilled bottle of Michelob ULTRA Superior Light Beer" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer7", title: "12oz Slim Can", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-8",
      title: "Guinness Extra Stout",
      handle: "guinness-extra-stout",
      category: "BEER",
      country: "🇮🇪 Ireland",
      composition: "🌾 Roasted Barley, Hops & Water",
      type: "🍺 Irish Extra Stout",
      badges: [{ label: "UNTAPPD", score: "4.8" }, { label: "IRISH", score: "STOUT" }],
      description: "Descended from the historic 1821 recipe brewed at St. James's Gate, Dublin. Rich, complex, and full-bodied with roasted bitterness and dark chocolate tones.",
      priceRange: { minVariantPrice: { amount: "9.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-guinness-extra-stout.webp", altText: "Bottle of Guinness Extra Stout with a poured pint of dark stout and creamy head" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer8", title: "12oz Bottle", price: { amount: "16.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-9",
      title: "Dos Equis XX Lager Especial",
      handle: "dos-equis-xx-lager",
      category: "BEER",
      country: "🇲🇽 Mexico",
      composition: "🌾 Choice Mexican Malt & Hops",
      type: "🍺 Mexican Golden Lager",
      badges: [{ label: "CERVEZA", score: "4.6" }, { label: "LAGER", score: "ESPECIAL" }],
      description: "Crisp and refreshing golden lager born in Mexico in 1897. Subtle malt richness, smooth body, and clean finish in an eye-catching golden can.",
      priceRange: { minVariantPrice: { amount: "16.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-dos-equis-lager-especial.webp", altText: "Cold bottle of Dos Equis XX Lager Especial Mexican beer with condensation" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer9", title: "12oz Can", price: { amount: "14.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-10",
      title: "Modelo Especial",
      handle: "modelo-especial",
      category: "BEER",
      country: "🇲🇽 Mexico",
      composition: "🌾 Filtered Water, Barley & Hops",
      type: "🍺 Pilsner-Style Mexican Lager",
      badges: [{ label: "CERVEZA", score: "4.8" }, { label: "PILSNER", score: "ESPECIAL" }],
      description: "Brewed in Mexico since 1925. A golden, full-flavored pilsner-style lager with a clean, crisp finish, subtle orange blossom honey notes, and light hop character.",
      priceRange: { minVariantPrice: { amount: "30.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-modelo-especial.webp", altText: "Cold bottle of Modelo Especial Mexican lager with gold foil neck" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer10", title: "12oz Can", price: { amount: "15.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-11",
      title: "Stella Artois Premium Lager",
      handle: "stella-artois-lager",
      category: "BEER",
      country: "🇧🇪 Belgium",
      composition: "🌾 Saaz Hops & Malted Barley",
      type: "🍺 Belgian European Pale Lager",
      badges: [{ label: "EURO", score: "4.7" }, { label: "ESTD", score: "1366" }],
      description: "Heritage Belgian lager brewed with rich malted barley and fragrant European Saaz hops. Crisp hop bitterness, gentle malt sweetness, and remarkably refined finish.",
      priceRange: { minVariantPrice: { amount: "15.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-stella-artois-lager.webp", altText: "Bottle of Stella Artois European pilsner with classic chalice glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer11", title: "16oz Tallboy Can", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  // Newly Uploaded Beers (Authentic Retail Packs - No Best Seller Tag)
  {
    node: {
      id: "gid://shopify/Product/custom-beer-heineken",
      title: "Heineken Original Lager",
      handle: "heineken-original-lager",
      isBestSeller: false,
      category: "BEER",
      country: "🇳🇱 Netherlands",
      composition: "🌾 Water, Barley Malt & Hops",
      type: "🍺 Dutch Pure Malt Lager",
      badges: [{ label: "IMPORT", score: "5.0%" }, { label: "1873", score: "AMSTERDAM" }],
      description: "Brewed since 1873 with 100% pure malt, water, and unique A-Yeast. Rich, balanced taste with subtle fruity notes in an 18-can pack.",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-heineken-lager-12pack.webp", altText: "Heineken Original Pure Malt Lager 12-Pack retail carton and chilled green can on reflective white background" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer12", title: "12-Pack (12 oz Cans)", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-victoria",
      title: "Victoria Cerveza",
      handle: "victoria-cerveza-12pack",
      isBestSeller: false,
      category: "BEER",
      country: "🇲🇽 Mexico",
      composition: "🌾 Water, Barley Malt, Cereals & Hops",
      type: "🍺 Mexican Vienna-Style Lager",
      badges: [{ label: "MEXICO", score: "1865" }, { label: "ABV", score: "4.0%" }],
      description: "Mexico's oldest beer brand brewed since 1865. An ultra-refreshing Vienna-style amber lager with light-to-medium body, toasted malt sweetness, and a crisp, clean finish.",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-victoria-12pack.webp", altText: "Victoria Cerveza Hecha en Mexico 12-Pack retail carton and chilled longneck bottle on reflective white background" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer13", title: "12-Pack (12 oz Bottles)", price: { amount: "18.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-busch-light",
      title: "Busch Light",
      handle: "busch-light-30pack",
      isBestSeller: false,
      category: "BEER",
      country: "🇺🇸 United States",
      composition: "🌾 Water, Barley Malt, Cereal Grains & Hops",
      type: "🍺 American Light Lager",
      badges: [{ label: "USA", score: "COLD" }, { label: "ABV", score: "4.1%" }],
      description: "Brewed with the finest ingredients and cold-filtered for an exceptionally clean, crisp, and refreshing taste with easy drinkability in a 30-can pack.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-busch-light-30pack.webp", altText: "Busch Light Cold-Filtered 30-Pack carton and chilled blue mountain can on reflective white background" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer14", title: "30-Pack (12 oz Cans)", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-yuengling",
      title: "Yuengling Traditional Lager",
      handle: "yuengling-traditional-lager-12pack",
      isBestSeller: false,
      category: "BEER",
      country: "🇺🇸 United States",
      composition: "🌾 Water, Barley Malt, Corn & Hops",
      type: "🍺 Traditional Amber Lager",
      badges: [{ label: "ESTD", score: "1829" }, { label: "ABV", score: "4.5%" }],
      description: "Crafted by America's Oldest Brewery since 1829. Famous for its rich amber color, medium body, subtle roasted caramel malt sweetness, and cluster and cascade hops.",
      priceRange: { minVariantPrice: { amount: "15.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-yuengling-lager-12pack.webp", altText: "Yuengling Traditional Lager 12-Pack retail carton and chilled amber can on reflective white background" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer15", title: "12-Pack (12 oz Cans)", price: { amount: "15.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-modelo-negra",
      title: "Modelo Negra Especial",
      handle: "modelo-negra-especial-12pack",
      isBestSeller: false,
      category: "BEER",
      country: "🇲🇽 Mexico",
      composition: "🌾 Water, Roasted Barley Malt & Hops",
      type: "🍺 Munich Dunkel Dark Lager",
      badges: [{ label: "ESPECIAL", score: "DARK" }, { label: "ABV", score: "5.4%" }],
      description: "Brewed longer to enhance flavors of slow-roasted caramel malts, dark chocolate accents, and gentle sweetness balanced with a delightfully smooth, crisp pour.",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-modelo-negra-12pack.webp", altText: "Modelo Negra Especial Dunkel Lager 12-Pack retail carton and chilled dark bottle on reflective white background" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer16", title: "12-Pack (12 oz Cans)", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-coors-banquet",
      title: "Coors Banquet",
      handle: "coors-banquet-12pack",
      isBestSeller: false,
      category: "BEER",
      country: "🇺🇸 United States",
      composition: "🌾 Rocky Mountain Water & Moravian Barley",
      type: "🍺 American Golden Lager",
      badges: [{ label: "GOLDEN", score: "1873" }, { label: "ABV", score: "5.0%" }],
      description: "The Original Coors brewed exclusively in Golden, Colorado with 100% Rocky Mountain water and high country Moravian barley since 1873. Full-flavored, bright, and refreshing.",
      priceRange: { minVariantPrice: { amount: "15.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-coors-banquet-12pack.webp", altText: "Coors Banquet Golden Lager 12-Pack retail carton and heritage gold can on reflective white background" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer17", title: "12-Pack (12 oz Cans)", price: { amount: "15.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-smirnoff-ice-neon",
      title: "Smirnoff Ice Neon Lemonade Variety Pack",
      handle: "smirnoff-ice-neon-lemonade-12pack",
      isBestSeller: false,
      category: "BEER",
      country: "🇺🇸 United States",
      composition: "🍋 Real Fruit Juice & Triple-Filtered Malt",
      type: "🍺 Premium Flavored Malt Beverage",
      badges: [{ label: "SMIRNOFF", score: "ICE" }, { label: "ABV", score: "4.5%" }],
      description: "A vibrant variety pack of crisp Smirnoff Ice Neon Lemonades featuring 4 bold flavors: Original Lemonade, Strawberry Lemonade, Peach Lemonade, and Blue Raspberry Lemonade in a 12-can pack.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-smirnoff-ice-neon-lemonade-12pack.webp", altText: "Smirnoff Ice Neon Lemonade 12-Pack variety carton and colorful chilled cans on reflective white background" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer18", title: "12-Pack (12 oz Cans)", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-truly-citrus",
      title: "Truly Hard Seltzer Citrus Variety Pack",
      handle: "truly-hard-seltzer-citrus-12pack",
      isBestSeller: false,
      category: "BEER",
      country: "🇺🇸 United States",
      composition: "🍋 Sparkling Water, Real Fruit Juice & Cane Sugar",
      type: "🍺 Spiked Sparkling Water Hard Seltzer",
      badges: [{ label: "GLUTEN FREE", score: "100 CALS" }, { label: "ABV", score: "5.0%" }],
      description: "Crisp, clean, and endlessly refreshing with 100 calories and only 1g sugar. Features four bright citrus flavors: Lime, Lemon, Grapefruit, and Citrus Squeeze in a 12-can pack.",
      priceRange: { minVariantPrice: { amount: "15.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-truly-hard-seltzer-citrus-12pack.webp", altText: "Truly Hard Seltzer Citrus Variety 12-Pack retail carton and chilled citrus cans on reflective white background" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer19", title: "12-Pack (12 oz Cans)", price: { amount: "15.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beer-mikes-harder",
      title: "Mike's Harder Party Variety Pack",
      handle: "mikes-harder-party-pack-12pack",
      isBestSeller: false,
      category: "BEER",
      country: "🇺🇸 United States",
      composition: "🍋 Real Lemon Juice & Premium Malt Base",
      type: "🍺 Hard Lemonade & Malt Beverage",
      badges: [{ label: "HARDER", score: "PARTY" }, { label: "ABV", score: "8.0%" }],
      description: "An intense, bold flavor punch at 8% ABV. Features 4 fan-favorite party flavors: Original Lemonade, Black Cherry, Cranberry, and Mango in a premium 12-can pack.",
      priceRange: { minVariantPrice: { amount: "18.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beer-mikes-harder-party-pack-12pack.webp", altText: "Mike's Harder Party Variety 12-Pack retail carton and bold chilled cans on reflective white background" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beer20", title: "12-Pack (12 oz Cans)", price: { amount: "18.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
];

// Uploaded & Curated 32 Products for Vodka Category
const VODKA_PRODUCTS = [
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-1",
      title: "Absolut Vodka Original Swedish Vodka",
      handle: "absolut-vodka-swedish",
      category: "VODKA",
      country: "🇸🇪 Sweden",
      composition: "🌾 Winter Wheat & Pristine Deep Well Water",
      type: "🍸 Classic Swedish Vodka",
      badges: [{ label: "VIVINO", score: "4.7" }, { label: "PURITY", score: "SWEDISH" }],
      description: "Rich, full-bodied and complex, yet smooth and mellow with a distinct character of grain, followed by a hint of dried fruit. Crafted exclusively in Åhus, Sweden.",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-absolut-swedish-vodka.webp", altText: "Bottle of Absolut Vodka Original Swedish Vodka with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka1", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-2",
      title: "Grey Goose Vodka",
      handle: "grey-goose-vodka",
      category: "VODKA",
      country: "🇫🇷 France",
      composition: "🌾 Soft Winter Wheat & Gensac Spring Water",
      type: "🍸 French Luxury Vodka",
      badges: [{ label: "WE", score: "95" }, { label: "PRESTIGE", score: "FRENCH" }],
      description: "Distilled and bottled in France using the finest French soft winter wheat from Picardy and naturally filtered Gensac spring water. Luxuriously smooth, clean, and rounded.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-grey-goose-france.webp", altText: "Bottle of Grey Goose French Luxury Vodka with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka2", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-3",
      title: "Tito's Handmade Vodka",
      handle: "titos-handmade-vodka",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🌽 100% Yellow Corn & Old-Fashioned Pot Stills",
      type: "🍸 American Craft Vodka",
      badges: [{ label: "RP", score: "94" }, { label: "POT STILL", score: "AUSTIN" }],
      description: "Award-winning American craft vodka batch distilled in old-fashioned pot stills in Austin, Texas. Naturally gluten-free and distilled from yellow corn for an impeccably smooth finish.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-titos-handmade-vodka.webp", altText: "Bottle of Tito's Handmade American Craft Vodka with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka3", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-4",
      title: "Smirnoff No. 21 Vodka 1.75L",
      handle: "smirnoff-no21-vodka",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🌾 Non-GMO Grain Triple Distilled",
      type: "🍸 Classic Triple Distilled Vodka",
      badges: [{ label: "VIVINO", score: "4.5" }, { label: "10X", score: "FILTERED" }],
      description: "The world's No. 1 vodka. Triple distilled from non-GMO corn and filtered ten times through charcoal for robust flavor with a dry, clean finish in a large 1.75L bottle.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-smirnoff-no21.webp", altText: "Bottle of Smirnoff No. 21 Triple Distilled Vodka 1.75L with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka4", title: "1.75L Bottle", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
,
  // Newly Uploaded Vodkas (Authentic Distilled Bottles - No Best Seller Tag)
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-5",
      title: "Cîroc Snap Frost Vodka",
      handle: "ciroc-snap-frost-vodka",
      category: "VODKA",
      country: "🇫🇷 France",
      composition: "🍇 Fine French Grapes & 5x Distillation",
      type: "🍸 French Grape Vodka",
      badges: [{ label: "FRANCE", score: "5X DISTILLED" }],
      isBestSeller: false,
      description: "Distilled exclusively from fine French Ugni Blanc and Mauzac Blanc grapes. Five times distilled in historic copper pot stills for exceptional clarity, fresh citrus brightness, and a silky smooth finish.",
      priceRange: { minVariantPrice: { amount: "37.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-ciroc-snap-frost.webp", altText: "Bottle of Cîroc Snap Frost French Grape Vodka with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka5", title: "750ml Bottle", price: { amount: "37.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-6",
      title: "Deep Eddy Vodka",
      handle: "deep-eddy-vodka",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🌽 100% Real Corn & Austin Spring Water",
      type: "🍸 American Small Batch Vodka",
      badges: [{ label: "AUSTIN", score: "10X DISTILLED" }],
      isBestSeller: false,
      description: "Handcrafted in Austin, Texas in small batches. Column distilled 10 times in state-of-the-art continuous stills and charcoal filtered for unprecedented smoothness and a pure, clean finish.",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-deep-eddy.webp", altText: "Bottle of Deep Eddy Austin Texas Small Batch Vodka with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka6", title: "750ml Bottle", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-7",
      title: "New Amsterdam Original Vodka",
      handle: "new-amsterdam-original-vodka",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🌾 Selected American Grains & Triple Filtered",
      type: "🍸 American Grain Vodka",
      badges: [{ label: "SMOOTH", score: "5X DISTILLED" }],
      isBestSeller: false,
      description: "Distilled five times from finest American grains and filtered three times through charcoal for an silky smooth mouthfeel with delicate citrus and fruit notes.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-new-amsterdam.webp", altText: "Bottle of New Amsterdam Original 5x Distilled American Vodka with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka7", title: "750ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-8",
      title: "High Noon Vodka Soda Black Cherry",
      handle: "high-noon-black-cherry-vodka-soda",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🍒 Real Vodka, Real Fruit Juice & Sparkling Water",
      type: "🍸 Vodka Soda with Real Fruit Juice",
      badges: [{ label: "REAL JUICE", score: "VODKA SODA" }, { label: "ABV", score: "4.5%" }],
      isBestSeller: false,
      description: "Crafted with real vodka, sparkling water, and real fruit juice. Bursting with rich, juicy black cherry flavor at only 100 calories, gluten-free, with no added sugar.",
      priceRange: { minVariantPrice: { amount: "3.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-high-noon-black-cherry.webp", altText: "Chilled can of High Noon Black Cherry Vodka Soda on a sunny beach rail with ocean backdrop" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka8", title: "355ml Can (12 oz)", price: { amount: "3.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-9",
      title: "Absolut Vodka - 200 mL",
      handle: "absolut-vodka-swedish-200ml",
      category: "VODKA",
      country: "Sweden (Åhus, Skåne)",
      composition: "Swedish winter wheat and well water",
      type: "Vodka",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Absolut Original, 200 mL. Continuous distillation.",
      priceRange: { minVariantPrice: { amount: "7.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-absolut-swedish-vodka-200ml.webp", altText: "Absolut Vodka Swedish Vodka 200ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka9", title: "200ml Bottle", price: { amount: "7.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-10",
      title: "Absolut Vodka - 1.75 L",
      handle: "absolut-vodka-swedish-175l",
      category: "VODKA",
      country: "Sweden (Åhus, Skåne)",
      composition: "Swedish winter wheat and well water",
      type: "Vodka",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Absolut Original, 1.75 L. Continuous distillation.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-absolut-swedish-vodka-175l.webp", altText: "Absolut Vodka Swedish Vodka 1.75L bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka10", title: "1.75L Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-11",
      title: "360 Georgia Peach Vodka - 750 mL",
      handle: "360-georgia-peach-flavored-vodka-750ml",
      category: "VODKA",
      country: "Missouri, USA",
      composition: "Corn-based vodka, peach flavor",
      type: "Peach-flavored vodka",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Georgia Peach is the flavor name. The distiller uses Missouri-grown corn for its vodka base.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-360-georgia-peach-750ml.webp", altText: "360 Georgia Peach Flavored Vodka 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka11", title: "750ml Bottle", price: { amount: "14.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-12",
      title: "Absolut Citron Vodka - 750 mL",
      handle: "absolut-citron-lemon-vodka-750ml",
      category: "VODKA",
      country: "Sweden (Åhus, Skåne)",
      composition: "Vodka and natural citrus flavoring",
      type: "Lemon-flavored vodka",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Absolut Citron, 750 mL. Lemon peel and lime character.",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-absolut-citron-lemon-750ml.webp", altText: "Absolut Citron Lemon Flavored Vodka 750ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka12", title: "750ml Bottle", price: { amount: "20.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-13",
      title: "360 Bing Cherry Vodka - 750 mL",
      handle: "360-bing-cherry-flavored-vodka-750ml",
      category: "VODKA",
      country: "Missouri, USA",
      composition: "Corn-based vodka, Bing cherry flavor",
      type: "Cherry-flavored vodka",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bing cherry expression of 360 Vodka.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-360-bing-cherry-750ml.webp", altText: "360 Bing Cherry Flavored Vodka 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka13", title: "750ml Bottle", price: { amount: "14.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-14",
      title: "360 Vodka - 1.75 L",
      handle: "360-vodka-american-vodka-175l",
      category: "VODKA",
      country: "Missouri, USA",
      composition: "Corn",
      type: "Vodka",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Unflavored 360 Vodka in the 1.75 L bottle.",
      priceRange: { minVariantPrice: { amount: "22.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-360-american-vodka-175l.webp", altText: "360 Vodka Eco Friendly Superior American Vodka 1.75L bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka14", title: "1.75L Bottle", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-15",
      title: "99 Apples Liqueur - 50 mL",
      handle: "99-brand-apples-liqueur-50ml",
      category: "VODKA",
      country: "USA",
      composition: "Liqueur base, apple flavoring",
      type: "Apple-flavored liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "99 Apples 50 mL miniature.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-99-apples-50ml.webp", altText: "99 Brand Apples 99 Proof Liqueur 50ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka15", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-16",
      title: "99 Watermelons Schnapps - 50 mL",
      handle: "99-brand-watermelons-liqueur-50ml",
      category: "VODKA",
      country: "United States (Louisville, Kentucky)",
      composition: "Distilled spirit and watermelon flavoring",
      type: "Watermelon-flavored liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "99 Brand Watermelon miniature, 50 mL.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-99-watermelons-50ml.webp", altText: "99 Brand Watermelons 99 Proof Liqueur 50ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka16", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-17",
      title: "Absolut Vodka - 375 mL",
      handle: "absolut-vodka-swedish-375ml",
      category: "VODKA",
      country: "Sweden (Åhus, Skåne)",
      composition: "Swedish winter wheat and well water",
      type: "Vodka",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Absolut Original, 375 mL. Continuous distillation.",
      priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-absolut-swedish-vodka-375ml.webp", altText: "Absolut Vodka Swedish Vodka 375ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka17", title: "375ml Bottle", price: { amount: "12.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-18",
      title: "Amarula Cream Liqueur - 750 mL",
      handle: "amarula-cream-marula-fruit-liqueur-750ml",
      category: "VODKA",
      country: "South Africa",
      composition: "Marula fruit spirit and dairy cream",
      type: "Cream liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Amarula Original Cream, 750 mL. Marula spirit matures in French oak before blending with cream.",
      priceRange: { minVariantPrice: { amount: "28.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-amarula-cream-liqueur-750ml.webp", altText: "Amarula Cream Marula Fruit Liqueur 750ml bottle with a glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka18", title: "750ml Bottle", price: { amount: "28.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-19",
      title: "99 Whipped Liqueur - 50 mL",
      handle: "99-brand-whipped-liqueur-50ml",
      category: "VODKA",
      country: "United States (Louisville, Kentucky)",
      composition: "Distilled spirit and whipped-cream flavoring",
      type: "Whipped cream–flavored liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "99 Brand Whipped miniature, 50 mL.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-99-whipped-50ml.webp", altText: "99 Brand Whipped 99 Proof Liqueur 50ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka19", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-20",
      title: "Barin Russian Vodka - 375 mL",
      handle: "barin-vodka-premium-quality",
      category: "VODKA",
      country: "Check bottle — origin unverified",
      composition: "Vodka base; fermentation source not disclosed",
      type: "Vodka",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Savas lists Barin at 80 proof and a retailer lists the 375 mL bottle. Confirm the UPC and country from the back label before publication. Different Barin label records identify different countries, and none has been matched to this UPC and size.",
      priceRange: { minVariantPrice: { amount: "2.69", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-barin-premium-vodka.webp", altText: "Barin Vodka Premium Quality bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka20", title: "375ml Bottle", price: { amount: "2.69", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-21",
      title: "99 Bananas Schnapps - 50 mL",
      handle: "99-brand-bananas-liqueur-50ml",
      category: "VODKA",
      country: "USA",
      composition: "Liqueur base, banana flavoring",
      type: "Banana-flavored schnapps",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "99 Bananas 50 mL miniature. Pack listings may describe the distributor multipack.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-99-bananas-50ml.webp", altText: "99 Brand Bananas 99 Proof Liqueur 50ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka21", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-22",
      title: "99 Peaches Schnapps - 50 mL",
      handle: "99-brand-peaches-liqueur-50ml",
      category: "VODKA",
      country: "United States (Louisville, Kentucky)",
      composition: "Distilled spirit and peach flavoring",
      type: "Peach-flavored liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "99 Brand Peach miniature, 50 mL.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-99-peaches-50ml.webp", altText: "99 Brand Peaches 99 Proof Liqueur 50ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka22", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-23",
      title: "99 Fruit Punch Liqueur - 50 mL",
      handle: "99-brand-fruit-punch-liqueur-50ml",
      category: "VODKA",
      country: "USA",
      composition: "Liqueur base, fruit punch flavoring",
      type: "Fruit-punch-flavored liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "99 Fruit Punch 50 mL miniature.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-99-fruit-punch-50ml.webp", altText: "99 Brand Fruit Punch 99 Proof Liqueur 50ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka23", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-24",
      title: "99 Grapes Liqueur - 50 mL",
      handle: "99-brand-grapes-schnapps-liqueur-50ml",
      category: "VODKA",
      country: "United States (Louisville, Kentucky)",
      composition: "Distilled spirit and grape flavoring",
      type: "Grape-flavored liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "99 Brand Grape miniature, 50 mL.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-99-grapes-50ml.webp", altText: "99 Brand Grapes Grape Schnapps 99 Proof Liqueur 50ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka24", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-25",
      title: "99 Strawberries Liqueur - 50 mL",
      handle: "99-brand-strawberries-liqueur-50ml",
      category: "VODKA",
      country: "United States (Louisville, Kentucky)",
      composition: "Distilled spirit and strawberry flavoring",
      type: "Strawberry-flavored liqueur",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "99 Brand Strawberry miniature, 50 mL.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-99-strawberries-50ml.webp", altText: "99 Brand Strawberries 99 Proof Liqueur 50ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka25", title: "50ml Bottle", price: { amount: "0.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  // Batch 4 Uploaded Vodkas
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-26",
      title: "Burnett's Blue Raspberry Flavored Vodka - 750 mL",
      handle: "burnetts-blue-raspberry-flavored-vodka",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🌾 Vodka & Natural Blue Raspberry Flavor",
      type: "🍸 Blue Raspberry Flavored Vodka",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Burnett's Blue Raspberry Flavored Vodka bottled at 35% ALC/VOL (70 Proof) with sweet, vibrant blue raspberry character.",
      priceRange: { minVariantPrice: { amount: "7.41", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-burnetts-blue-raspberry.webp", altText: "Burnett's Blue Raspberry Flavored Vodka bottle with a blue shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka26", title: "750ml Bottle", price: { amount: "7.41", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-27",
      title: "Behind Bars Vodka - 1.75 L",
      handle: "behind-bars-vodka",
      category: "VODKA",
      country: "",
      composition: "🌾 Distilled Grain Spirit & Pure Water",
      type: "🍸 Classic Vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Behind Bars Vodka presented in a clean clear bottle, ready for cocktails or chilled pours.",
      priceRange: { minVariantPrice: { amount: "11.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-behind-bars.webp", altText: "Behind Bars Vodka bottle with a crystal shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka27", title: "1.75L Bottle", price: { amount: "11.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-28",
      title: "Burnett's Cherry Flavored Vodka - 750 mL",
      handle: "burnetts-cherry-flavored-vodka",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🍒 Vodka & Natural Cherry Flavor",
      type: "🍸 Cherry Flavored Vodka",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Burnett's Cherry Flavored Vodka bottled at 35% ALC/VOL (70 Proof), delivering crisp, juicy cherry aroma and smooth finish.",
      priceRange: { minVariantPrice: { amount: "7.41", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-burnetts-cherry.webp", altText: "Burnett's Cherry Flavored Vodka bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka28", title: "750ml Bottle", price: { amount: "7.41", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-29",
      title: "Burnett's Strawberry Banana Vodka - 750 mL",
      handle: "burnetts-strawberry-banana-vodka",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🍓 Vodka Infused with Natural Flavors",
      type: "🍸 Strawberry Banana Vodka",
      badges: [{ label: "60 PROOF", score: "30% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Sir Robert Burnett's Strawberry Banana Vodka infused with natural flavors, made in America and bottled at 30% ALC/VOL (60 Proof).",
      priceRange: { minVariantPrice: { amount: "7.41", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-burnetts-strawberry-banana.webp", altText: "Burnett's Strawberry Banana Vodka bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka29", title: "750ml Bottle", price: { amount: "7.41", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-30",
      title: "Barton Charcoal Filtered Premium Vodka - 375 mL",
      handle: "barton-charcoal-filtered-premium-vodka-375ml",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🌾 Charcoal Filtered Vodka with Natural Flavor",
      type: "🍸 Charcoal Filtered Vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Barton Charcoal Filtered Premium Vodka with natural flavor, bottled by Barton Distilling Company in Owensboro, KY. 375 mL at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "3.29", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-barton-premium-375ml.webp", altText: "Barton Charcoal Filtered Premium Vodka 375ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka30", title: "375ml Bottle", price: { amount: "3.29", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-31",
      title: "Burnett's Strawberry Vodka - 750 mL",
      handle: "burnetts-strawberry-vodka",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🍓 Vodka Infused with Natural Flavors",
      type: "🍸 Strawberry Flavored Vodka",
      badges: [{ label: "60 PROOF", score: "30% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Burnett's Strawberry Vodka infused with natural flavors, made in America and bottled at 30% ALC/VOL (60 Proof).",
      priceRange: { minVariantPrice: { amount: "7.41", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-burnetts-strawberry.webp", altText: "Burnett's Strawberry Vodka bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka31", title: "750ml Bottle", price: { amount: "7.41", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-32",
      title: "Burnett's Whipped Cream Vodka - 750 mL",
      handle: "burnetts-whipped-cream-vodka",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🍦 Vodka Infused with Natural Flavors",
      type: "🍸 Whipped Cream Flavored Vodka",
      badges: [{ label: "60 PROOF", score: "30% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Sir Robert Burnett's Whipped Cream Vodka infused with natural flavors, made in America and bottled at 30% ALC/VOL (60 Proof).",
      priceRange: { minVariantPrice: { amount: "7.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-burnetts-whipped-cream.webp", altText: "Burnett's Whipped Cream Vodka bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka32", title: "750ml Bottle", price: { amount: "7.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-33",
      title: "Cîroc Apple Vodka - 375 mL",
      handle: "ciroc-apple-vodka-375ml",
      category: "VODKA",
      country: "🇫🇷 France",
      composition: "🍏 French grape vodka with apple and other natural flavors",
      type: "🍸 Apple-flavored vodka",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Cîroc’s U.S. label lists 35% ABV. The retailer confirms the 375 mL bottle.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-ciroc-apple-375ml.webp", altText: "Cîroc Apple Vodka 375ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka33", title: "375ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-34",
      title: "Chinook Vodka - 1 L",
      handle: "chinook-vodka-1l",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🌾 Spirits distilled from grain",
      type: "🍸 Vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The federally approved 1 L label names Minhas Micro Distillery as producer and bottler and gives 80 proof. The image uses the approved 1 L label. Its bottle shape is approximate.",
      priceRange: { minVariantPrice: { amount: "7.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-chinook-1l.webp", altText: "Chinook Vodka 1L bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka34", title: "1L Bottle", price: { amount: "7.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-35",
      title: "Cîroc Pineapple Vodka - 200 mL",
      handle: "ciroc-pineapple-vodka-200ml",
      category: "VODKA",
      country: "🇫🇷 France",
      composition: "🍏 French grape vodka, pineapple and other natural flavors",
      type: "🍸 Pineapple-flavored vodka",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 200 mL bottle contains the pineapple expression, bottled at 70 proof for the US market.",
      priceRange: { minVariantPrice: { amount: "11.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-ciroc-pineapple-200ml.webp", altText: "Cîroc Pineapple Vodka 200ml bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka35", title: "200ml Bottle", price: { amount: "11.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-36",
      title: "Chopin Potato Vodka - 750 mL",
      handle: "chopin-potato-vodka-750ml",
      category: "VODKA",
      country: "🇵🇱 Poland",
      composition: "🥔 Polish potatoes and water",
      type: "🍸 Potato vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Chopin distills this potato vodka four times. The Iowa listing matches the 750 mL U.S. SKU.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-chopin-potato-750ml.webp", altText: "Chopin Potato Vodka 750ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka36", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-37",
      title: "Cîroc Pineapple Vodka - 750 mL",
      handle: "ciroc-pineapple-vodka-750ml",
      category: "VODKA",
      country: "🇫🇷 France",
      composition: "🍏 French grape vodka, pineapple and other natural flavors",
      type: "🍸 Pineapple-flavored vodka",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL bottle contains the pineapple expression, bottled at 70 proof for the US market.",
      priceRange: { minVariantPrice: { amount: "37.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-ciroc-pineapple-750ml.webp", altText: "Cîroc Pineapple Vodka 750ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka37", title: "750ml Bottle", price: { amount: "37.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-38",
      title: "Cîroc Peach Vodka - 750 mL",
      handle: "ciroc-peach-vodka-750ml",
      category: "VODKA",
      country: "🇫🇷 France",
      composition: "🍑 French grape vodka, peach and other natural flavors",
      type: "🍸 Peach-flavored vodka",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The grape spirit is distilled five times before flavoring.",
      priceRange: { minVariantPrice: { amount: "37.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-ciroc-peach-750ml.webp", altText: "Cîroc Peach Vodka 750ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka38", title: "750ml Bottle", price: { amount: "37.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-39",
      title: "Cîroc Summer Citrus Vodka - 750 mL",
      handle: "ciroc-summer-citrus-vodka-750ml",
      category: "VODKA",
      country: "🇫🇷 France",
      composition: "🍊 French grape vodka, orange and other citrus flavors",
      type: "🍸 Citrus-flavored vodka",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies Summer Citrus. The producer lists this expression at 70 proof.",
      priceRange: { minVariantPrice: { amount: "37.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-ciroc-summer-citrus-750ml.webp", altText: "Cîroc Summer Citrus Vodka 750ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka39", title: "750ml Bottle", price: { amount: "37.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-40",
      title: "Deep Eddy Lemon Vodka - 1.75 L",
      handle: "deep-eddy-lemon-vodka-175l",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🍋 Corn-distilled vodka and real lemon juice",
      type: "🍸 Lemon vodka",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 1.75 L bottle is 70 proof.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-deep-eddy-lemon-175l.webp", altText: "Deep Eddy Lemon Vodka - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka40", title: "1.75L Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-41",
      title: "Deep Eddy Lemon Vodka - 100 mL",
      handle: "deep-eddy-lemon-vodka-50ml",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🍋 Corn-distilled vodka and real lemon juice",
      type: "🍸 Lemon vodka",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 100 mL bottle is 70 proof.",
      priceRange: { minVariantPrice: { amount: "2.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-deep-eddy-lemon-50ml.webp", altText: "Deep Eddy Lemon Vodka - 100 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka41", title: "100ml Bottle", price: { amount: "2.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-42",
      title: "Deep Eddy Lime Vodka - 1.75 L",
      handle: "deep-eddy-lime-vodka-175l",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🍋 Corn-distilled vodka and real lime juice",
      type: "🍸 Lime vodka",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 1.75 L bottle is 70 proof.",
      priceRange: { minVariantPrice: { amount: "27.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-deep-eddy-lime-175l.webp", altText: "Deep Eddy Lime Vodka - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka42", title: "1.75L Bottle", price: { amount: "27.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-43",
      title: "Deep Eddy Ruby Red Grapefruit Vodka - 1.75 L",
      handle: "deep-eddy-ruby-red-vodka-175l",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🌾 Corn-distilled vodka and real ruby red grapefruit juice",
      type: "🍸 Grapefruit vodka",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 1.75 L bottle is 70 proof.",
      priceRange: { minVariantPrice: { amount: "27.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-deep-eddy-ruby-red-175l.webp", altText: "Deep Eddy Ruby Red Grapefruit Vodka - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka43", title: "1.75L Bottle", price: { amount: "27.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-44",
      title: "Deep Eddy Sweet Tea Vodka - 1.75 L",
      handle: "deep-eddy-sweet-tea-vodka-175l",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🌾 Corn-distilled vodka, organic tea leaves and honey",
      type: "🍸 Sweet tea vodka",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Deep Eddy identifies honey as the sweetener for this 70-proof vodka.",
      priceRange: { minVariantPrice: { amount: "25.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-deep-eddy-sweet-tea-175l.webp", altText: "Deep Eddy Sweet Tea Vodka - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka44", title: "1.75L Bottle", price: { amount: "25.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-45",
      title: "Grey Goose Vodka - 200 mL",
      handle: "grey-goose-vodka-200ml",
      category: "VODKA",
      country: "🇫🇷 France",
      composition: "🌾 French soft winter wheat and spring water from Gensac-la-Pallue",
      type: "🍸 French vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Distilled in Picardy and bottled in Gensac-la-Pallue, in the Cognac region.",
      priceRange: { minVariantPrice: { amount: "9.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-grey-goose-200ml.webp", altText: "Grey Goose Vodka - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka45", title: "200ml Bottle", price: { amount: "9.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-46",
      title: "Grey Goose Vodka - 375 mL",
      handle: "grey-goose-vodka-375ml",
      category: "VODKA",
      country: "🇫🇷 France",
      composition: "🌾 French soft winter wheat and spring water from Gensac-la-Pallue",
      type: "🍸 French vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Distilled in Picardy and bottled in Gensac-la-Pallue, in the Cognac region.",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-grey-goose-375ml.webp", altText: "Grey Goose Vodka - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka46", title: "375ml Bottle", price: { amount: "18.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-47",
      title: "Grey Goose Vodka - 1.75 L",
      handle: "grey-goose-vodka-175l",
      category: "VODKA",
      country: "🇫🇷 France",
      composition: "🌾 French soft winter wheat and spring water from Gensac-la-Pallue",
      type: "🍸 French vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Distilled in Picardy and bottled in Gensac-la-Pallue, in the Cognac region.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-grey-goose-175l.webp", altText: "Grey Goose Vodka - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka47", title: "1.75L Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-48",
      title: "Grey Goose Vodka - 50 mL",
      handle: "grey-goose-vodka-50ml",
      category: "VODKA",
      country: "🇫🇷 France",
      composition: "🌾 French soft winter wheat and spring water from Gensac-la-Pallue",
      type: "🍸 French vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "UPC identifies the blue aluminum 50 mL miniature.",
      priceRange: { minVariantPrice: { amount: "2.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-grey-goose-50ml.webp", altText: "Grey Goose Vodka - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka48", title: "50ml Bottle", price: { amount: "2.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-49",
      title: "Khor Platinum Vodka - 1.75 L",
      handle: "khor-platinum-vodka-gold-label",
      category: "VODKA",
      country: "🇺🇦 Ukraine",
      composition: "🌾 Spirit distilled from corn and filtered water",
      type: "🍸 Unflavored corn vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 1.75 L Khor Platinum bottle is 80 proof.",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-khor-platinum-gold-label.webp", altText: "Khor Platinum Vodka - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka49", title: "1.75L Bottle", price: { amount: "18.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-50",
      title: "Ketel One Botanical Peach & Orange Blossom - 750 mL",
      handle: "ketel-one-botanical-peach-orange-blossom-750ml",
      category: "VODKA",
      country: "🇳🇱 Netherlands",
      composition: "🍑 Wheat vodka, botanicals, peach and orange blossom essences",
      type: "🍸 Peach and orange blossom vodka-based botanical spirit",
      badges: [{ label: "60 PROOF", score: "30% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL U.S. Botanical Peach & Orange Blossom is 60 proof.",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-ketel-one-peach-orange-blossom-750ml.webp", altText: "Ketel One Botanical Peach & Orange Blossom - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka50", title: "750ml Bottle", price: { amount: "20.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-51",
      title: "Jorvik Vodka - 1.75 L",
      handle: "jorvik-vodka-175l",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🌾 100% corn",
      type: "🍸 Corn vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Clover reads 1.75 mL. The planogram matches the Clover barcode to 1.75 L, and the reference bottle shows 1.75 L and 80 proof.",
      priceRange: { minVariantPrice: { amount: "10.59", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-jorvik-triple-distilled-175l.webp", altText: "Jorvik Vodka - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka51", title: "1.75L Bottle", price: { amount: "10.59", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-52",
      title: "Jorvik Vodka - 750 mL",
      handle: "jorvik-vodka-750ml",
      category: "VODKA",
      country: "🇺🇸 United States",
      composition: "🌾 100% corn",
      type: "🍸 Corn vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The distributor shows a 750 mL, 80-proof bottle with a dark-blue label and UPC 736983295255. Clover lists 5060783280872. Confirm the shelf barcode and label artwork.",
      priceRange: { minVariantPrice: { amount: "5.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-jorvik-diamond-750ml.webp", altText: "Jorvik Vodka - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka52", title: "750ml Bottle", price: { amount: "5.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-53",
      title: "Ketel One Botanical Cucumber & Mint - 750 mL",
      handle: "ketel-one-botanical-cucumber-mint-750ml",
      category: "VODKA",
      country: "🇳🇱 Netherlands",
      composition: "🥒 Wheat vodka, botanicals, cucumber and mint essences",
      type: "🍸 Cucumber and mint vodka-based botanical spirit",
      badges: [{ label: "60 PROOF", score: "30% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL U.S. Botanical Cucumber & Mint is 60 proof.",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-ketel-one-cucumber-mint-750ml.webp", altText: "Ketel One Botanical Cucumber & Mint - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka53", title: "750ml Bottle", price: { amount: "20.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-54",
      title: "Khor Platinum Vodka - 750 mL",
      handle: "khor-platinum-vodka-750ml",
      category: "VODKA",
      country: "🇺🇦 Ukraine",
      composition: "🌾 Spirit distilled from corn and filtered water",
      type: "🍸 Unflavored corn vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Clover and the U.S. retail locator list 750 mL, whereas Maine Spirits lists 700 mL for the same barcode. Confirm the store bottle’s volume.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-khor-platinum-750ml.webp", altText: "Khor Platinum Vodka - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka54", title: "750ml Bottle", price: { amount: "14.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-55",
      title: "Ketel One Vodka - 375 mL",
      handle: "ketel-one-vodka-tall",
      category: "VODKA",
      country: "🇳🇱 Netherlands",
      composition: "🌾 European wheat and water",
      type: "🍸 Unflavored wheat vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "North Carolina verifies the 375 mL bottle at 80 proof.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-ketel-one-tall.webp", altText: "Ketel One Vodka - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka55", title: "375ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-56",
      title: "Ketel One Vodka - 750 mL",
      handle: "ketel-one-vodka-classic",
      category: "VODKA",
      country: "🇳🇱 Netherlands",
      composition: "🌾 European wheat and water",
      type: "🍸 Unflavored wheat vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. 750 mL bottle is 80 proof.",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-ketel-one-classic.webp", altText: "Ketel One Vodka - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka56", title: "750ml Bottle", price: { amount: "20.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-vodka-57",
      title: "Ketel One Vodka - 1.75 L",
      handle: "ketel-one-vodka-175l",
      category: "VODKA",
      country: "🇳🇱 Netherlands",
      composition: "🌾 European wheat and water",
      type: "🍸 Unflavored wheat vodka",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Clover says 1.75 mL. The product barcode identifies the 1.75 L bottle at 80 proof.",
      priceRange: { minVariantPrice: { amount: "35.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/vodka-ketel-one-175l.webp", altText: "Ketel One Vodka - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/vodka57", title: "1.75L Bottle", price: { amount: "35.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
];

// Uploaded & Curated 8 Products for Wine Category
const WINE_PRODUCTS = [
  {
    node: {
      id: "gid://shopify/Product/custom-wine-1",
      title: "Apothic Inferno Red Wine",
      handle: "apothic-inferno-red-wine",
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 Red Blend Aged in Whiskey Barrels",
      type: "🍷 California Red Blend",
      badges: [{ label: "VIVINO", score: "4.7" }, { label: "WHISKEY", score: "BARREL" }],
      description: "Crafted in California and aged for 60 days in charred whiskey barrels. Rich layers of dark red fruit, maple, and toasted vanilla with a bold, smoky finish.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/wine-apothic-inferno-red.webp", altText: "Bottle of Apothic Inferno Whiskey Barrel Aged Red Blend with a glass of dark red wine" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/wine1", title: "750ml Bottle", price: { amount: "18.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-2",
      title: "Kendall-Jackson Vintner's Reserve Chardonnay",
      handle: "kendall-jackson-chardonnay",
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 100% California Chardonnay",
      type: "🥂 White Wine (Chardonnay)",
      badges: [{ label: "WE", score: "92" }, { label: "VINTNER", score: "RESERVE" }],
      description: "America's favorite Chardonnay for nearly three decades. Handcrafted from cool coastal vineyards with rich tropical flavors of pineapple, mango, and papaya with vanilla oak.",
      priceRange: { minVariantPrice: { amount: "21.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/wine-kendall-jackson-chardonnay.webp", altText: "Bottle of Kendall-Jackson Vintner's Reserve California Chardonnay with a glass of golden white wine" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/wine2", title: "750ml Bottle", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-3",
      title: "Bota Box Premium California Wine 3L",
      handle: "bota-box-california-3l",
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 Premium California Grapes",
      type: "🍷 Premium Bag-in-Box Wine",
      badges: [{ label: "ECO", score: "4.5" }, { label: "3 LITERS", score: "ON TAP" }],
      description: "Premium California wine in eco-friendly 3L packaging equivalent to 4 bottles. Stays fresh for up to 30 days after opening with rich fruit flavors and a smooth finish.",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/wine-bota-box-california.webp", altText: "3-Liter box of Bota Box Premium California Red Wine with stay-fresh tap and wine glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/wine3", title: "3L Box (4 Bottles)", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-4",
      title: "Sutter Home California Rose",
      handle: "sutter-home-rose",
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 Fresh California Rose Blend",
      type: "🌸 California Rose Wine",
      badges: [{ label: "REFRESH", score: "4.4" }, { label: "NAPA", score: "ESTD 1890" }],
      description: "Delightfully refreshing California Rose featuring delicate aromas of ripe red berries, sweet strawberries, and crisp melon with a clean, uplifting finish.",
      priceRange: { minVariantPrice: { amount: "6.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/wine-sutter-home-rose.webp", altText: "Bottle of Sutter Home California Rose with a glass of chilled blush pink wine" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/wine4", title: "750ml Bottle", price: { amount: "11.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-5",
      title: "[yellow tail] Shiraz 1.5L",
      handle: "yellow-tail-shiraz",
      category: "WINE",
      country: "🇦🇺 Australia",
      composition: "🍇 South Eastern Australian Shiraz",
      type: "🍷 Australian Red Wine",
      badges: [{ label: "VIVINO", score: "4.6" }, { label: "1.5L", score: "MAGNUM" }],
      description: "Crafted by the Casella family in Australia. Vibrant, rich, and juicy with luscious ripe red berry flavors, subtle vanilla notes, and soft warm spice in a generous 1.5L bottle.",
      priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/wine-yellow-tail-shiraz.webp", altText: "Bottle of [yellow tail] Australian Shiraz 1.5L with a glass of rich red wine" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/wine5", title: "1.5L Bottle", price: { amount: "16.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-6",
      title: "Barefoot on Tap Moscato 3L",
      handle: "barefoot-on-tap-moscato",
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 California Sweet Moscato",
      type: "🥂 Sweet White Wine on Tap",
      badges: [{ label: "SWEET", score: "4.7" }, { label: "3 LITERS", score: "ON TAP" }],
      description: "Deliciously sweet with lush aromas of juicy peaches, ripe apricots, and sweet citrus blossom. Convenient 3L box with easy-pour tap that keeps wine fresh to the last glass.",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/wine-barefoot-on-tap-moscato.webp", altText: "3-Liter box of Barefoot On Tap Sweet California Moscato with a glass of white wine" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/wine6", title: "3L Box (4 Bottles)", price: { amount: "21.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-7",
      title: "Meiomi Pinot Noir California 2021",
      handle: "meiomi-pinot-noir",
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 Sonoma, Monterey & Santa Barbara Blend",
      type: "🍷 Coastal California Pinot Noir",
      badges: [{ label: "RP", score: "93" }, { label: "COASTAL", score: "CALIFORNIA" }],
      description: "A richly layered Pinot Noir blending grapes from Sonoma, Monterey, and Santa Barbara counties. Jammy dark fruit, mocha, vanilla, and toasted oak with a silky, velvety texture.",
      priceRange: { minVariantPrice: { amount: "22.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/wine-meiomi-pinot-noir.webp", altText: "Bottle of Meiomi Coastal California Pinot Noir with a glass of elegant red wine" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/wine7", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-8",
      title: "Josh Cellars Cabernet Sauvignon",
      handle: "josh-cellars-cabernet",
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 California Cabernet Sauvignon",
      type: "🍷 California Cabernet Sauvignon",
      badges: [{ label: "WE", score: "93" }, { label: "JOSEPH CARR", score: "VINTAGE" }],
      description: "Blended and bottled by Joseph Carr in honor of his father, Josh. Rich round flavors of dark cherry, blackberry, toasted hazelnut, and cinnamon with fine-grained tannins.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/wine-josh-cellars-cabernet.webp", altText: "Bottle of Josh Cellars California Cabernet Sauvignon with a glass of bold red wine" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/wine8", title: "750ml Bottle", price: { amount: "18.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  // Newly Added Wines (Authentic Bottles - No Best Seller Tag)
  {
    node: {
      id: "gid://shopify/Product/custom-wine-josh-chardonnay",
      title: "Josh Cellars Chardonnay",
      handle: "josh-cellars-chardonnay",
      isBestSeller: false,
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 Chardonnay Grapes & French Oak",
      type: "🍷 California Chardonnay",
      badges: [{ label: "CALIFORNIA", score: "CHARDONNAY" }],
      description: "Crafted from premium California vineyards, bursting with aromas of bright citrus and honey, balanced by gentle oak and lush vanilla on the palate.",
      priceRange: {
        minVariantPrice: { amount: "14.99", currencyCode: "USD" }
      },
      images: {
        edges: [
          {
            node: {
              url: "assets/wine-josh-cellars-chardonnay.webp",
              altText: "Bottle of Josh Cellars California Chardonnay with a glass of chilled crisp white wine"
            }
          }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/wine-josh-chard-1",
              title: "750ml Bottle", price: { amount: "14.99", currencyCode: "USD" },
              availableForSale: true
            }
          }
        ]
      }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-bota-pinot-grigio",
      title: "Bota Box Pinot Grigio 3L",
      handle: "bota-box-pinot-grigio-3l",
      isBestSeller: false,
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 Pinot Grigio Grapes",
      type: "🍷 Boxed Pinot Grigio",
      badges: [{ label: "ECO-BOX", score: "3 LITERS" }],
      description: "Light and crisp with lively aromas of white peach, nectarine, and floral citrus. Eco-friendly premium box packaging keeps wine fresh for up to 30 days after opening.",
      priceRange: {
        minVariantPrice: { amount: "17.99", currencyCode: "USD" }
      },
      images: {
        edges: [
          {
            node: {
              url: "assets/wine-bota-box-pinot-grigio-3l.webp",
              altText: "3-Liter box of Bota Box California Pinot Grigio with a glass of refreshing white wine"
            }
          }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/wine-bota-pg-1",
              title: "3 Liters (Box)", price: { amount: "17.99", currencyCode: "USD" },
              availableForSale: true
            }
          }
        ]
      }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-la-marca",
      title: "La Marca Prosecco D.O.C.",
      handle: "la-marca-prosecco-doc",
      isBestSeller: false,
      category: "WINE",
      country: "🇮🇹 Italy",
      composition: "🍇 100% Glera Sparkling Grapes",
      type: "🥂 Italian Sparkling Wine",
      badges: [{ label: "ITALY", score: "PROSECCO" }],
      description: "A delicate and luminous Italian sparkling wine with aromas of fresh citrus, honey, and white flowers. Crisp, clean, and effervescent with a refreshing finish.",
      priceRange: {
        minVariantPrice: { amount: "17.99", currencyCode: "USD" }
      },
      images: {
        edges: [
          {
            node: {
              url: "assets/wine-la-marca-prosecco.webp",
              altText: "Bottle of La Marca Prosecco D.O.C. Italian sparkling wine with an effervescent glass of Prosecco"
            }
          }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/wine-la-marca-1",
              title: "750ml Bottle", price: { amount: "17.99", currencyCode: "USD" },
              availableForSale: true
            }
          }
        ]
      }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-decoy-red",
      title: "Decoy Red Wine Duckhorn Portfolio",
      handle: "decoy-red-wine-duckhorn",
      isBestSeller: false,
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 Cabernet, Merlot, Zinfandel & Syrah",
      type: "🍷 California Red Blend",
      badges: [{ label: "DUCKHORN", score: "CALIFORNIA" }],
      description: "Crafted by the renowned Duckhorn winemaking team. A rich, alluring blend offering luscious blackberry, plum, and cocoa notes supported by silky tannins.",
      priceRange: {
        minVariantPrice: { amount: "20.99", currencyCode: "USD" }
      },
      images: {
        edges: [
          {
            node: {
              url: "assets/wine-decoy-red-duckhorn.webp",
              altText: "Bottle of Decoy Red Wine Duckhorn Portfolio California blend with a glass of ruby red wine"
            }
          }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/wine-decoy-1",
              title: "750ml Bottle", price: { amount: "20.99", currencyCode: "USD" },
              availableForSale: true
            }
          }
        ]
      }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-barefoot-pg",
      title: "Barefoot Pinot Grigio",
      handle: "barefoot-pinot-grigio",
      isBestSeller: false,
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 Pinot Grigio Grapes",
      type: "🍷 California Pinot Grigio",
      badges: [{ label: "CALIFORNIA", score: "CRISP" }],
      description: "Light-bodied, crisp, and delightfully fresh with vibrant notes of green apples, tart citrus, and juicy white peaches. Pairs seamlessly with light poultry and seafood.",
      priceRange: {
        minVariantPrice: { amount: "7.99", currencyCode: "USD" }
      },
      images: {
        edges: [
          {
            node: {
              url: "assets/wine-barefoot-pinot-grigio.webp",
              altText: "Bottle of Barefoot California Pinot Grigio with a glass of fresh crisp white wine"
            }
          }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/wine-barefoot-pg-1",
              title: "750ml Bottle", price: { amount: "7.99", currencyCode: "USD" },
              availableForSale: true
            }
          }
        ]
      }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-cupcake-moscato",
      title: "Cupcake Vineyards Moscato",
      handle: "cupcake-vineyards-moscato",
      isBestSeller: false,
      category: "WINE",
      country: "🇮🇹 Italy",
      composition: "🍇 Italian Moscato Grapes",
      type: "🍷 Italian Sweet Moscato",
      badges: [{ label: "SWEET", score: "MOSCATO" }],
      description: "Vibrantly sweet and delightfully floral with luscious notes of white peach, honeysuckle, and nectarine balanced by soft effervescence on the finish.",
      priceRange: {
        minVariantPrice: { amount: "10.99", currencyCode: "USD" }
      },
      images: {
        edges: [
          {
            node: {
              url: "assets/wine-cupcake-vineyards-moscato.webp",
              altText: "Bottle of Cupcake Vineyards Italian Sweet Moscato with a glass of fragrant white wine"
            }
          }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/wine-cupcake-1",
              title: "750ml Bottle", price: { amount: "10.99", currencyCode: "USD" },
              availableForSale: true
            }
          }
        ]
      }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-apothic-red",
      title: "Apothic Red Winemaker's Blend",
      handle: "apothic-red-winemakers-blend",
      isBestSeller: false,
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 Zinfandel, Syrah, Cabernet & Merlot",
      type: "🍷 California Red Blend",
      badges: [{ label: "CALIFORNIA", score: "RED BLEND" }],
      description: "A captivating master blend of Zinfandel, Syrah, Cabernet Sauvignon, and Merlot. Deep ruby color with intense flavors of black cherry, vanilla, and mocha spice.",
      priceRange: {
        minVariantPrice: { amount: "10.99", currencyCode: "USD" }
      },
      images: {
        edges: [
          {
            node: {
              url: "assets/wine-apothic-red-winemakers-blend.webp",
              altText: "Bottle of Apothic Red Winemaker's Blend California wine with a glass of rich dark red wine"
            }
          }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/wine-apothic-red-1",
              title: "750ml Bottle", price: { amount: "10.99", currencyCode: "USD" },
              availableForSale: true
            }
          }
        ]
      }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-la-crema",
      title: "La Crema Sonoma Coast Chardonnay",
      handle: "la-crema-sonoma-coast-chardonnay",
      isBestSeller: false,
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍇 Sonoma Coast Chardonnay Grapes",
      type: "🍷 Sonoma Coast Chardonnay",
      badges: [{ label: "SONOMA", score: "CHARDONNAY" }],
      description: "Cool-climate Sonoma Coast Chardonnay displaying Meyer lemon, yellow apple, and toasted brioche notes with rich minerality and a balanced, lingering finish.",
      priceRange: {
        minVariantPrice: { amount: "19.99", currencyCode: "USD" }
      },
      images: {
        edges: [
          {
            node: {
              url: "assets/wine-la-crema-sonoma-chardonnay.webp",
              altText: "Bottle of La Crema Sonoma Coast Chardonnay with a glass of cool-climate white wine"
            }
          }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/wine-la-crema-1",
              title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" },
              availableForSale: true
            }
          }
        ]
      }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-kim-crawford",
      title: "Kim Crawford Marlborough Sauvignon Blanc",
      handle: "kim-crawford-sauvignon-blanc",
      isBestSeller: false,
      category: "WINE",
      country: "🇳🇿 New Zealand",
      composition: "🍇 Marlborough Sauvignon Blanc Grapes",
      type: "🍷 New Zealand Sauvignon Blanc",
      badges: [{ label: "NEW ZEALAND", score: "MARLBOROUGH" }],
      description: "World-famous Marlborough Sauvignon Blanc overflowing with aromas of passionfruit, fresh pink grapefruit, crushed herbs, and bright zesty acidity.",
      priceRange: {
        minVariantPrice: { amount: "15.99", currencyCode: "USD" }
      },
      images: {
        edges: [
          {
            node: {
              url: "assets/wine-kim-crawford-sauvignon-blanc.webp",
              altText: "Bottle of Kim Crawford Marlborough New Zealand Sauvignon Blanc with a glass of zesty white wine"
            }
          }
        ]
      },
      variants: {
        edges: [
          {
            node: {
              id: "gid://shopify/ProductVariant/wine-kim-crawford-1",
              title: "750ml Bottle", price: { amount: "15.99", currencyCode: "USD" },
              availableForSale: true
            }
          }
        ]
      }
    }
  },
  // Batch 4 Uploaded Wine
  {
    node: {
      id: "gid://shopify/Product/custom-wine-18",
      title: "Boone's Farm Blue Hawaiian - 750 mL",
      handle: "boones-farm-blue-hawaiian-750ml",
      category: "WINE",
      country: "🇺🇸 United States",
      composition: "🍹 Flavored Wine with Natural & Artificial Flavors",
      type: "🍷 Flavored Fruit Wine",
      badges: [{ label: "6.4 PROOF", score: "3.2% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Boone's Farm Blue Hawaiian American Original flavored wine with natural and artificial flavors and certified color. 750 mL (25.4 fl oz), 3.2% ALC. BY VOL. Serve cold.",
      priceRange: { minVariantPrice: { amount: "4.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/wine-boones-farm-blue-hawaiian-750ml.webp", altText: "Boone's Farm Blue Hawaiian 750ml bottle with a chilled stemmed glass of blue wine" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/wine18", title: "750ml Bottle", price: { amount: "4.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-wine-19",
      title: "Kamara Retsina - 500 mL",
      handle: "kamara-pure-retsina-500ml",
      category: "WINE",
      country: "🇬🇷 Greece",
      composition: "🍷 50% Roditis and 50% Assyrtiko grapes, fermented with Aleppo pine resin",
      type: "🍷 Retsina white wine",
      badges: [{ label: "24 PROOF", score: "12% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "A published 500 mL listing gives 12% ABV, and the importer lists the 2020 vintage at 13.5%. Clover lists 500 mL, while an overseas catalog associates the barcode with 700 mL. Check shelf volume and vintage-specific ABV.",
      priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/wine-kamara-pure-retsina-500ml.webp", altText: "Kamara Retsina - 500 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/wine19", title: "500ml Bottle", price: { amount: "12.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
];

// Uploaded & Curated 21 Products for Gin Category
const GIN_PRODUCTS = [
  {
    node: {
      id: "gid://shopify/Product/custom-gin-1",
      title: "Nocturne Handcrafted Gin",
      handle: "nocturne-handcrafted-botanical-gin",
      category: "GIN",
      country: "🇬🇧 United Kingdom",
      composition: "🫐 Juniper & Wild Lavender",
      type: "🍸 Craft Botanical Gin",
      badges: [{ label: "VIVINO", score: "4.8" }, { label: "AGED", score: "RESERVE" }],
      description: "Distilled with rare mountain juniper, citrus peel, wild lavender, and cardamom in an amber glass decanter.",
      priceRange: { minVariantPrice: { amount: "95.00", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-reserve.webp", altText: "Bottle of Nocturne Handcrafted Botanical Gin with artisanal aromatics" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin1", title: "700ml Bottle", price: { amount: "95.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-2",
      title: "Highland Mountain Juniper Gin",
      handle: "highland-mountain-juniper-gin",
      category: "GIN",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🫐 Highland Botanicals",
      type: "🍸 Scottish Dry Gin",
      badges: [{ label: "WE", score: "94" }, { label: "AGED", score: "RESERVE" }],
      description: "Crafted in the Scottish Highlands with hand-foraged heather, juniper berries, and pine needles.",
      priceRange: { minVariantPrice: { amount: "78.00", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/cat-gin.webp", altText: "Bottle of Highland Mountain Juniper Gin in mountain mist setting" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin2", title: "700ml Bottle", price: { amount: "78.00", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-17",
      title: "Aperol - 750 mL",
      handle: "aperol-aperitivo-liqueur-750ml",
      category: "GIN",
      country: "Italy",
      composition: "Orange, gentian, chinchona, herbs and spices",
      type: "Italian bitter aperitivo",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Aperol 750 mL, 22 proof. Orange-colored bittersweet aperitivo.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-aperol-aperitivo-liqueur-750ml.webp", altText: "Bottle of Aperol Aperitivo Liqueur 750ml with an aperitif glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin17", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-18",
      title: "Absente Refined Absinthe - 750 mL",
      handle: "absente-absinthe-refined-750ml",
      category: "GIN",
      country: "France (Provence)",
      composition: "Wormwood, anise, mugwort, lemon balm and mint",
      type: "Absinthe (herbal liqueur)",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Absente Absinthe Refined, 110-proof. Anise-forward with herbal notes.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-absente-absinthe-refined-750ml.webp", altText: "Bottle of Absente Absinthe Refined 750ml with a crystal glass of absinthe" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin18", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-19",
      title: "Aperol - 375 mL",
      handle: "aperol-aperitivo-liqueur-375ml",
      category: "GIN",
      country: "Italy",
      composition: "Orange, gentian, chinchona, herbs and spices",
      type: "Italian bitter aperitivo",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Aperol 375 mL, 22 proof. Bottled aperitivo used to make a spritz.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-aperol-aperitivo-liqueur-375ml.webp", altText: "Bottle of Aperol Aperitivo Liqueur 375ml with an aperitif glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin19", title: "375ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-20",
      title: "Aviation American Gin - 750 mL",
      handle: "aviation-american-gin-750ml",
      category: "GIN",
      country: "Portland, Oregon, USA",
      composition: "Neutral spirit, juniper and other botanicals",
      type: "American-style gin",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Aviation American Gin 750 mL, 84 proof. Botanicals include cardamom, lavender, coriander, anise, sarsaparilla and orange peel.",
      priceRange: { minVariantPrice: { amount: "27.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-aviation-american-gin-750ml.webp", altText: "Bottle of Aviation American Gin Batch Distilled 750ml with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin20", title: "750ml Bottle", price: { amount: "27.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-21",
      title: "Hendrick's Gin 750ml",
      handle: "hendricks-gin-750ml",
      category: "GIN",
      country: "Girvan, Scotland",
      composition: "Neutral spirit, juniper, other botanicals, cucumber, rose",
      type: "Gin",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Distillates from carter-head and pot stills are combined, then flavored with cucumber and rose. Distilled and bottled in Girvan, Scotland.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-hendricks-750ml.webp", altText: "Bottle of Hendrick's Gin 750ml with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin21", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-22",
      title: "Tanqueray London Dry Gin 750ml",
      handle: "tanqueray-london-dry-gin-750ml",
      category: "GIN",
      country: "United Kingdom",
      composition: "Grain spirit, juniper, coriander, angelica root, licorice",
      type: "London dry gin",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. Original London Dry expression uses four core botanicals. Distilled four times and bottled in Great Britain.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-tanqueray-london-dry-750ml.webp", altText: "Bottle of Tanqueray Imported London Dry Gin 750ml with a crystal glass and clear ice sphere" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin22", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-23",
      title: "Bombay Sapphire London Dry Gin 750ml",
      handle: "bombay-sapphire-london-dry-gin-750ml",
      category: "GIN",
      country: "Hampshire, England, UK",
      composition: "Neutral spirit, juniper, other botanicals",
      type: "London dry gin",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Botanicals are vapor-infused from a 1761 recipe. The U.S. expression can differ in strength from other markets.",
      priceRange: { minVariantPrice: { amount: "27.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-bombay-sapphire-london-dry-750ml.webp", altText: "Bottle of Bombay Sapphire Distilled London Dry Gin 750ml with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin23", title: "750ml Bottle", price: { amount: "27.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  // Batch 4 Uploaded Gins
  {
    node: {
      id: "gid://shopify/Product/custom-gin-24",
      title: "Barton London Extra Dry Gin - 375 mL",
      handle: "barton-london-extra-dry-gin-375ml",
      category: "GIN",
      country: "🇺🇸 United States",
      composition: "🌿 100% Grain Neutral Spirits & Botanicals",
      type: "🍸 London Extra Dry Gin",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Barton London Extra Dry Gin distilled from 100% grain neutral spirits and bottled by Barton Distilling Company in Louisville, KY. 375 mL at 40% Alcohol (80 Proof).",
      priceRange: { minVariantPrice: { amount: "3.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-barton-london-extra-dry-375ml.webp", altText: "Barton London Extra Dry Gin 375ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin24", title: "375ml Bottle", price: { amount: "3.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-25",
      title: "Broker's London Dry Gin - 750 mL",
      handle: "brokers-london-dry-gin-750ml",
      category: "GIN",
      country: "🇬🇧 England",
      composition: "🌿 100% Grain Spirit & Premium Botanicals",
      type: "🍸 London Dry Gin",
      badges: [{ label: "94 PROOF", score: "47% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Broker's Genuine London Dry Gin distilled in England from 100% grain spirit with premium botanicals. 750 mL at 47% ALC./VOL. (94 Proof).",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-brokers-london-dry-750ml.webp", altText: "Broker's London Dry Gin 750ml bottle with signature bowler hat cap and shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin25", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-26",
      title: "Sir Robert Burnett's London Dry Gin - 1.75 L",
      handle: "burnetts-london-dry-gin",
      category: "GIN",
      country: "",
      composition: "🌿 Grain Neutral Spirits & Botanicals",
      type: "🍸 London Dry Gin",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Sir Robert Burnett's London Distilled Dry Gin crafted according to the Estd. 1770 original formula at 40% ALC/VOL (80 Proof).",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-burnetts-london-dry.webp", altText: "Sir Robert Burnett's London Dry Gin green bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin26", title: "1.75L Bottle", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-27",
      title: "Beefeater London Dry Gin - 750 mL",
      handle: "beefeater-london-dry-gin-750ml",
      category: "GIN",
      country: "🇬🇧 England",
      composition: "🌿 Grain Spirit, Juniper & Botanicals",
      type: "🍸 London Dry Gin",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Beefeater London Dry Gin distilled in the heart of London since 1820. 750 mL at 46% Alc by Vol.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-beefeater-london-dry-750ml.webp", altText: "Beefeater London Dry Gin 750ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin27", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-28",
      title: "Beefeater London Dry Gin - 1.75 L",
      handle: "beefeater-london-dry-gin-175l",
      category: "GIN",
      country: "🇬🇧 England",
      composition: "🌿 Grain Spirit, Juniper & Botanicals",
      type: "🍸 London Dry Gin",
      badges: [{ label: "94 PROOF", score: "47% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Beefeater London Dry Gin distilled from grain by James Burrough Ltd in London, England. 1.75 Litres at 47% alc./vol.",
      priceRange: { minVariantPrice: { amount: "36.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-beefeater-london-dry-175l.webp", altText: "Beefeater London Dry Gin 1.75L bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin28", title: "1.75L Bottle", price: { amount: "36.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-29",
      title: "Cadenhead's Old Raj Dry Gin - 700 mL",
      handle: "cadenheads-old-raj-dry-gin-700ml",
      category: "GIN",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌿 Neutral Grain Spirit & Botanicals",
      type: "🍸 Scottish Dry Gin",
      badges: [{ label: "110 PROOF", score: "55% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Cadenhead's Old Raj Dry Gin distilled in Great Britain and bottled by Wm. Cadenhead in Campbeltown, Argyll. 70 cl (700 mL) at 55% vol.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-cadenheads-old-raj-dry-700ml.webp", altText: "Cadenhead's Old Raj Dry Gin 700ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin29", title: "700ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-30",
      title: "Bluecoat American Dry Gin - 750 mL",
      handle: "bluecoat-american-dry-gin",
      category: "GIN",
      country: "🇺🇸 United States",
      composition: "🌿 Grain Spirit & Organic Botanicals",
      type: "🍸 American Dry Gin",
      badges: [{ label: "94 PROOF", score: "47% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bluecoat The Original American Dry Gin distilled in a hand-hammered copper still. Artisan spirit made in America.",
      priceRange: { minVariantPrice: { amount: "28.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-bluecoat-american-dry.webp", altText: "Bluecoat American Dry Gin cobalt blue bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin30", title: "750ml Bottle", price: { amount: "28.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-31",
      title: "Booth's Distilled London Dry Gin - 1.75 L",
      handle: "booths-london-dry-gin-175l",
      category: "GIN",
      country: "🇺🇸 United States",
      composition: "🌿 100% Neutral Grain Spirits & Botanicals",
      type: "🍸 London Dry Gin",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Booth's Distilled London Dry Gin crafted from 100% neutral grain spirits. Product of USA, 1.75 Liters at 90 Proof (ALC. 45% BY VOL.).",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-booths-london-dry-175l.webp", altText: "Booth's Distilled London Dry Gin 1.75L bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin31", title: "1.75L Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-32",
      title: "Builders Botanical Gin - 750 mL",
      handle: "builders-botanical-gin-750ml",
      category: "GIN",
      country: "🇺🇸 United States",
      composition: "🌿 Midwestern Grain Spirit, Orange Peel, Rose Petals & Meadowsweet",
      type: "🍸 Botanical Gin",
      badges: [{ label: "92 PROOF", score: "46% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Builders Botanical Gin distilled from Midwestern grain with orange peel, rose petals, and meadowsweet. 750 mL at 45% ALC. BY VOL. (90 Proof).",
      priceRange: { minVariantPrice: { amount: "27.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-builders-botanical-750ml.webp", altText: "Builders Botanical Gin 750ml black bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin32", title: "750ml Bottle", price: { amount: "27.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-33",
      title: "Bombay Sapphire London Dry Gin - 1.75 L",
      handle: "bombay-sapphire-london-dry-gin-175l",
      category: "GIN",
      country: "🇬🇧 England",
      composition: "🌿 Vapour-Infused Botanicals & Grain Spirit",
      type: "🍸 London Dry Gin",
      badges: [{ label: "94 PROOF", score: "47% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bombay Sapphire Distilled London Dry Gin vapour infused with hand-selected exotic botanicals from a 1761 recipe. Product of England, 1.75 L at 47% Alc./Vol. (94 Proof).",
      priceRange: { minVariantPrice: { amount: "45.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-bombay-sapphire-london-dry-175l.webp", altText: "Bombay Sapphire London Dry Gin 1.75L bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin33", title: "1.75L Bottle", price: { amount: "45.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-34",
      title: "Boodles British London Dry Gin - 750 mL",
      handle: "boodles-british-london-dry-gin-750ml",
      category: "GIN",
      country: "🇬🇧 Great Britain",
      composition: "🌿 Grain Spirit & Traditional Botanicals",
      type: "🍸 British London Dry Gin",
      badges: [{ label: "90.4 PROOF", score: "45.2% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Boodles British Gin London Dry by Cock Russell and Company, Est. 1845. Imported 750 mL bottled at 45.2% ALC. BY VOL.",
      priceRange: { minVariantPrice: { amount: "22.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-boodles-british-london-dry-750ml.webp", altText: "Boodles British London Dry Gin 750ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin34", title: "750ml Bottle", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-35",
      title: "Brooklyn Handcrafted Small Batch Gin - 750 mL",
      handle: "brooklyn-small-batch-gin-750ml",
      category: "GIN",
      country: "🇺🇸 United States",
      composition: "🌿 Hand-Cracked Juniper Berries & Freshly Cut Citrus Peels",
      type: "🍸 Artisan Small Batch Gin",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Brooklyn Handcrafted Small Batch Artisan Distilled Gin made with hand-cracked juniper berries and freshly cut citrus peels. 750 mL at 40% ALC. BY VOL.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-brooklyn-small-batch-750ml.webp", altText: "Brooklyn Handcrafted Small Batch Gin 750ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin35", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-36",
      title: "Caorunn Small Batch Scottish Gin - 750 mL",
      handle: "caorunn-small-batch-scottish-gin",
      category: "GIN",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌿 Juniper and other botanicals, including five locally foraged Scottish botanicals",
      type: "🍸 Scottish dry gin",
      badges: [{ label: "83.6 PROOF", score: "41.8% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer and the listing for this 750 mL UPC agree on 41.8% ABV.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-caorunn-small-batch-scottish-gin.webp", altText: "Caorunn Small Batch Scottish Gin bottle with a tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin36", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-37",
      title: "Empress 1908 Cucumber Lemon Gin - 750 mL",
      handle: "empress-1908-cucumber-lemon-gin-750ml",
      category: "GIN",
      country: "🇨🇦 Canada",
      composition: "🍋 Distilled spirit with juniper, cucumber, lemon peel, jasmine and other botanicals",
      type: "🍸 Cucumber and lemon gin",
      badges: [{ label: "85 PROOF", score: "42.5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "A clear, eight-botanical gin made by Victoria Distillers and bottled at 85 proof.",
      priceRange: { minVariantPrice: { amount: "41.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-empress-1908-cucumber-lemon-750ml.webp", altText: "Empress 1908 Cucumber Lemon Gin - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin37", title: "750ml Bottle", price: { amount: "41.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-38",
      title: "Empress 1908 Elderflower Rose Gin - 750 mL",
      handle: "empress-1908-elderflower-rose-gin-750ml",
      category: "GIN",
      country: "🇨🇦 Canada",
      composition: "🌿 Juniper, elderflower, red rose petals, black carrot and other botanicals",
      type: "🍸 Elderflower and rose gin",
      badges: [{ label: "85 PROOF", score: "42.5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Rose petals and black carrot give the nine-botanical gin its red color.",
      priceRange: { minVariantPrice: { amount: "41.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-empress-1908-elderflower-rose-750ml.webp", altText: "Empress 1908 Elderflower Rose Gin - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin38", title: "750ml Bottle", price: { amount: "41.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-39",
      title: "Empress 1908 Indigo Gin - 750 mL",
      handle: "empress-1908-indigo-gin-750ml",
      category: "GIN",
      country: "🇨🇦 Canada",
      composition: "🌿 Corn spirit, juniper, black tea, butterfly pea blossom and other botanicals",
      type: "🍸 Indigo gin",
      badges: [{ label: "85 PROOF", score: "42.5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Butterfly pea blossom gives this original eight-botanical gin its indigo color.",
      priceRange: { minVariantPrice: { amount: "41.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-empress-1908-indigo-750ml.webp", altText: "Empress 1908 Indigo Gin - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin39", title: "750ml Bottle", price: { amount: "41.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-40",
      title: "Hendrick’s Gin - 1.75 L",
      handle: "hendricks-gin-175l",
      category: "GIN",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌿 Eleven botanicals including juniper, with cucumber and rose infusions",
      type: "🍸 Scottish gin",
      badges: [{ label: "88 PROOF", score: "44% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. bottling is 88 proof.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-hendricks-175l.webp", altText: "Hendrick’s Gin - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin40", title: "1.75L Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-41",
      title: "Fleischmann’s Extra Dry Gin - 1.75 L",
      handle: "fleischmanns-extra-dry-gin",
      category: "GIN",
      country: "🇺🇸 United States",
      composition: "🌿 Gin with juniper and other natural flavorings",
      type: "🍸 Extra dry gin",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The UPC identifies a 1.75 L PET bottle at 80 proof. The back label names Fleischmann Distilling Company as bottler.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-fleischmanns-extra-dry.webp", altText: "Fleischmann’s Extra Dry Gin - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin41", title: "1.75L Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-42",
      title: "Gordon’s London Dry Gin - 1.75 L",
      handle: "gordons-london-dry-gin",
      category: "GIN",
      country: "🇨🇦 Canada",
      composition: "🌿 Grain neutral spirits with juniper and other botanicals",
      type: "🍸 London dry gin",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 1.75 L US-market label states “Product of Canada,” 100% grain neutral spirits and 80 proof.",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-gordons-london-dry.webp", altText: "Gordon’s London Dry Gin - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin42", title: "1.75L Bottle", price: { amount: "20.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-43",
      title: "Hendrick’s Gin - 50 mL",
      handle: "hendricks-gin-50ml",
      category: "GIN",
      country: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland",
      composition: "🌿 Eleven botanicals including juniper, with cucumber and rose infusions",
      type: "🍸 Scottish gin",
      badges: [{ label: "88 PROOF", score: "44% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. bottling is 88 proof.",
      priceRange: { minVariantPrice: { amount: "4.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-hendricks-50ml.webp", altText: "Hendrick’s Gin - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin43", title: "50ml Bottle", price: { amount: "4.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-44",
      title: "Glendalough Wild Botanical Irish Gin - 750 mL",
      handle: "glendalough-wild-botanical-irish-gin-750ml",
      category: "GIN",
      country: "🇮🇪 Ireland",
      composition: "🌿 Spirit distilled with juniper and seasonally foraged Wicklow botanicals",
      type: "🍸 Irish botanical gin",
      badges: [{ label: "82 PROOF", score: "41% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Freshly foraged plants from the Wicklow landscape provide the botanical blend.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-glendalough-wild-botanical-750ml.webp", altText: "Glendalough Wild Botanical Irish Gin - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin44", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-gin-45",
      title: "Tom's Town Kansas City Chiefs Botanical Gin - 750 mL",
      handle: "toms-town-botanical-gin-750ml",
      category: "GIN",
      country: "🇺🇸 United States",
      composition: "🌿 Distilled spirit with 14 botanicals, including juniper",
      type: "🍸 Botanical gin",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Chiefs collaboration uses Tom’s Town Botanical Gin. The packaging reference shows the 2022 World Champions commemorative bottle. Check the year or design on the store bottle.",
      priceRange: { minVariantPrice: { amount: "30.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/gin-toms-town-botanical-gin-750ml.webp", altText: "Tom's Town Kansas City Chiefs Botanical Gin - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/gin45", title: "750ml Bottle", price: { amount: "30.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
];

// Cigar section items - Coming Soon
const CIGAR_PRODUCTS = [];

// Uploaded & Curated 36 Products for Tequila Category
const TEQUILA_PRODUCTS = [
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-1",
      title: "Sauza Tequila Gold",
      handle: "sauza-tequila-gold",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blue Agave & Cane Sugar Blend",
      type: "🥃 Gold Tequila",
      badges: [{ label: "HECHO EN", score: "MEXICO" }, { label: "GOLD", score: "80 PROOF" }],
      description: "Crafted in Tequila, Jalisco, Mexico. Double distilled with a golden hue, sweet caramel notes, cooked agave, and a warm, clean finish.",
      priceRange: { minVariantPrice: { amount: "0.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-sauza-gold.webp", altText: "Bottle of Sauza Tequila Gold with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila1", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-2",
      title: "Espolòn Tequila Blanco",
      handle: "espolon-tequila-blanco",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber Agave",
      type: "🍸 Pure Agave Blanco",
      badges: [{ label: "WE", score: "94" }, { label: "100%", score: "AGAVE" }],
      description: "Handcrafted in the Los Altos highlands of Jalisco. Double distilled from 100% Blue Weber agave using custom copper pot stills. Vibrant lemon zest, grilled pineapple, and delicate floral pepper.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-espolon-blanco.webp", altText: "Bottle of Espolòn Tequila Blanco 100% Blue Agave with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila2", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-3",
      title: "Patron Reposado Tequila",
      handle: "patron-reposado-tequila",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% De Agave Tahona-Crushed",
      type: "🥃 Oak-Aged Reposado",
      badges: [{ label: "RP", score: "95" }, { label: "HANDCRAFTED", score: "RESERVE" }],
      description: "Handcrafted from 100% Weber Blue Agave and aged in oak barrels for over two months. Smooth balance of fresh agave and oak wood with notes of citrus, honey, and light floral sweetness.",
      priceRange: { minVariantPrice: { amount: "27.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-patron-reposado.webp", altText: "Bottle of Patron Reposado Tequila with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila3", title: "375ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-4",
      title: "Casamigos Tequila Blanco",
      handle: "casamigos-tequila-blanco",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Agave Azul Jalisco",
      type: "🍸 Ultra-Smooth Blanco",
      badges: [{ label: "VIVINO", score: "4.8" }, { label: "SMALL BATCH", score: "BLANCO" }],
      description: "Produced in small batches from 100% Blue Weber agaves slow-cooked in traditional brick ovens for 72 hours. Crisp, clean with subtle hints of vanilla, sweet citrus, and smooth grapefruit.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casamigos-blanco.webp", altText: "Bottle of Casamigos Tequila Blanco Small Batch 100% Agave with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila4", title: "375ml Bottle", price: { amount: "36.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
,
  // Newly Uploaded Tequilas (Authentic Distilled Bottles - No Best Seller Tag)
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-5",
      title: "1800 Tequila Blanco",
      handle: "1800-tequila-blanco",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber Agave Azul",
      type: "🍸 100% De Agave Blanco",
      badges: [{ label: "JALISCO", score: "100% AGAVE" }],
      isBestSeller: false,
      description: "Crafted from 100% Blue Weber Agave harvested at peak maturity in Jalisco, Mexico. Double distilled in copper pot stills for clean, delicate floral and citrus aromas with smooth agave sweetness and black pepper accents.",
      priceRange: { minVariantPrice: { amount: "30.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-1800-blanco.webp", altText: "Bottle of 1800 Tequila Blanco 100% Blue Agave Azul with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila5", title: "750ml Bottle", price: { amount: "30.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-6",
      title: "Jose Cuervo Especial Silver Tequila",
      handle: "jose-cuervo-especial-silver",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blue Agave Silver Blend",
      type: "🍸 Silver Tequila",
      badges: [{ label: "ESTD 1795", score: "SILVER" }],
      isBestSeller: false,
      description: "Master crafted at La Rojeña distillery in Jalisco, Mexico. Crisp, clean, and unaged silver tequila showcasing fresh blue agave, subtle hints of citrus, and a smooth, refreshing finish perfect for sipping or classic cocktails.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-silver.webp", altText: "Bottle of Jose Cuervo Especial Silver Tequila with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila6", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-7",
      title: "Hornitos Plata Tequila",
      handle: "hornitos-plata-tequila",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Puro De Agave",
      type: "🍸 100% Blue Agave Plata",
      badges: [{ label: "CASA SAUZA", score: "100% PURO" }],
      isBestSeller: false,
      description: "Crafted by Casa Sauza in Jalisco using 100% pure Blue Weber agave. Gentle extraction and deep-pot distillation yield a lively herbal profile with fresh floral notes, balanced agave fruitiness, and a clean, zesty finish.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-hornitos-plata.webp", altText: "Bottle of Hornitos Plata 100% Puro de Agave Tequila with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila7", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-8",
      title: "Cazadores Reposado Tequila",
      handle: "cazadores-reposado-tequila",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Agave Virgin Oak Aged",
      type: "🥃 Highland Reposado Tequila",
      badges: [{ label: "HIGHLANDS", score: "REPOSADO" }],
      isBestSeller: false,
      description: "Born in the highlands of Los Altos de Jalisco from 100% Blue Agave. Aged up to one year in new American virgin oak barrels, developing a pale golden hue with aromas of vanilla, wood, and tropical fruit backed by smooth agave richness.",
      priceRange: { minVariantPrice: { amount: "28.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-cazadores-reposado.webp", altText: "Bottle of Cazadores Reposado 100% Blue Agave Tequila with a crystal rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila8", title: "750ml Bottle", price: { amount: "28.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-9",
      title: "Adictivo Añejo Tequila - 750 mL",
      handle: "adictivo-tequila-anejo-750ml",
      category: "TEQUILA",
      country: "Mexico (El Arenal, Jalisco)",
      composition: "100% blue agave",
      type: "Añejo tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "750 mL. French oak maturation with toasted aromas.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-adictivo-anejo-750ml.webp", altText: "Adictivo Tequila Añejo 100% de Agave 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila9", title: "750ml Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-10",
      title: "Olmeca Altos Añejo Tequila - 750 mL",
      handle: "olmeca-altos-tequila-anejo-750ml",
      category: "TEQUILA",
      country: "Mexico (Los Altos, Jalisco)",
      composition: "100% blue agave",
      type: "Añejo tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Olmeca Altos Añejo, 750 mL. Aged at least 12 months in bourbon barrels.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-olmeca-altos-anejo-750ml.webp", altText: "Olmeca Altos 100% Agave Tequila Añejo 750ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila10", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-11",
      title: "Olmeca Altos Plata Tequila - 750 mL",
      handle: "olmeca-altos-tequila-plata-750ml",
      category: "TEQUILA",
      country: "Mexico (Los Altos, Jalisco)",
      composition: "100% blue agave",
      type: "Blanco (plata) tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Olmeca Altos Plata, 750 mL. Unaged with cooked agave and citrus notes.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-olmeca-altos-plata-750ml.webp", altText: "Olmeca Altos 100% Agave Tequila Plata 750ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila11", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-12",
      title: "Olmeca Altos Reposado Tequila - 750 mL",
      handle: "olmeca-altos-tequila-reposado-750ml",
      category: "TEQUILA",
      country: "Mexico (Los Altos, Jalisco)",
      composition: "100% blue agave",
      type: "Reposado tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Olmeca Altos Reposado, 750 mL. Bourbon-barrel aged with cooked agave and oak notes.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-olmeca-altos-reposado-750ml.webp", altText: "Olmeca Altos 100% Agave Tequila Reposado 750ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila12", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-13",
      title: "AsomBroso La Rosa Reposado Tequila - 750 mL",
      handle: "asombroso-la-rosa-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "Jalisco, Mexico",
      composition: "100% blue Weber agave",
      type: "Reposado tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "AsomBroso La Rosa Reposado 750 mL. Rested in French oak Bordeaux wine barrels, which impart a pink tint.",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-asombroso-la-rosa-reposado-750ml.webp", altText: "Asombroso La Rosa Reposado Tequila 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila13", title: "750ml Bottle", price: { amount: "44.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-14",
      title: "Adictivo Reposado Tequila - 750 mL",
      handle: "adictivo-tequila-reposado-750ml",
      category: "TEQUILA",
      country: "Mexico (El Arenal, Jalisco)",
      composition: "100% blue agave",
      type: "Reposado tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "750 mL. French oak maturation with cooked agave and wood aromas.",
      priceRange: { minVariantPrice: { amount: "58.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-adictivo-reposado-750ml.webp", altText: "Adictivo Tequila Reposado 100% de Agave 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila14", title: "750ml Bottle", price: { amount: "58.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-15",
      title: "Arette Artesanal Añejo Tequila - 750 mL",
      handle: "arette-artesanal-suave-anejo-tequila-750ml",
      category: "TEQUILA",
      country: "Tequila, Jalisco, Mexico",
      composition: "100% blue Weber agave",
      type: "Añejo tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Arette Artesanal Suave Añejo 750 mL, aged in oak.",
      priceRange: { minVariantPrice: { amount: "94.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-arette-artesanal-suave-anejo-750ml.webp", altText: "Arette Artesanal Suave Añejo 100% de Agave Tequila 750ml bottle with a shot glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila15", title: "750ml Bottle", price: { amount: "94.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-16",
      title: "Alma del Jaguar Añejo Tequila - 750 mL",
      handle: "alma-del-jaguar-tequila-anejo-750ml",
      category: "TEQUILA",
      country: "Mexico (Los Altos, Jalisco)",
      composition: "100% blue agave, water and yeast",
      type: "Añejo tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Regular Añejo, 750 mL. Bottled unfiltered at the source.",
      priceRange: { minVariantPrice: { amount: "83.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-alma-del-jaguar-anejo-750ml.webp", altText: "Alma Del Jaguar Tequila Añejo 100% Puro de Agave 750ml bottle with a rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila16", title: "750ml Bottle", price: { amount: "83.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-17",
      title: "Alma del Jaguar Blanco Tequila - 750 mL",
      handle: "alma-del-jaguar-tequila-blanco-750ml",
      category: "TEQUILA",
      country: "Mexico (Los Altos, Jalisco)",
      composition: "100% blue agave, water and yeast",
      type: "Blanco tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Blanco, 750 mL. Bottled unfiltered at the source.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-alma-del-jaguar-blanco-750ml.webp", altText: "Alma Del Jaguar Tequila Blanco 100% Puro de Agave 750ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila17", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-18",
      title: "Amatitena Reposado Tequila - 750 mL",
      handle: "amatitena-tequila-reposado-750ml",
      category: "TEQUILA",
      country: "Mexico (Amatitán, Jalisco)",
      composition: "100% blue agave",
      type: "Reposado tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Amatiteña Reposado, 750 mL export bottle. Producer sheet matches the UPC and 42% ABV.",
      priceRange: { minVariantPrice: { amount: "84.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-amatitena-reposado-750ml.webp", altText: "Amatiteña Tequila Reposado 100% de Agave 750ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila18", title: "750ml Bottle", price: { amount: "84.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-19",
      title: "Arette Artesanal Suave Blanco Tequila - 750 mL",
      handle: "arette-artesanal-suave-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "Tequila, Jalisco, Mexico",
      composition: "100% blue Weber agave",
      type: "Blanco tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Arette Artesanal Suave Blanco 750 mL. UPC distinguishes this from Clásica.",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-arette-artesanal-suave-blanco-750ml.webp", altText: "Arette Artesanal Suave Blanco 100% de Agave Tequila 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila19", title: "750ml Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-20",
      title: "Arette Reposado Tequila - 1 L",
      handle: "arette-reposado-tequila-1l",
      category: "TEQUILA",
      country: "Tequila, Jalisco, Mexico",
      composition: "100% blue Weber agave",
      type: "Reposado tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Arette Clásica Reposado 1 L, rested in oak. This is the Clásica 1 L release.",
      priceRange: { minVariantPrice: { amount: "31.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-arette-reposado-1l.webp", altText: "Arette 100% de Agave Reposado Tequila 1.0L bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila20", title: "1.0L Bottle", price: { amount: "31.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-21",
      title: "ArteNOM Selección 1579 Blanco Tequila - 750 mL",
      handle: "artenom-seleccion-1579-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "Jesús María, Jalisco, Mexico",
      composition: "100% highland blue Weber agave",
      type: "Blanco tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "ArteNOM Selección de 1579, made at Destilería El Pandillo. Maine lists 81.4 proof for this UPC.",
      priceRange: { minVariantPrice: { amount: "60.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-artenom-seleccion-1579-blanco-750ml.webp", altText: "ArteNOM Selección de 1579 Blanco Tequila 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila21", title: "750ml Bottle", price: { amount: "60.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-22",
      title: "Arette Blanco Tequila - 1 L",
      handle: "arette-blanco-tequila-1l",
      category: "TEQUILA",
      country: "Tequila, Jalisco, Mexico",
      composition: "100% blue Weber agave",
      type: "Blanco tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Arette Clásica Blanco 1 L, 80 proof.",
      priceRange: { minVariantPrice: { amount: "31.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-arette-blanco-1l.webp", altText: "Arette 100% de Agave Blanco Tequila 1.0L bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila22", title: "1.0L Bottle", price: { amount: "31.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-23",
      title: "Arette Artesanal Suave Reposado Tequila - 750 mL",
      handle: "arette-artesanal-suave-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "Tequila, Jalisco, Mexico",
      composition: "100% blue Weber agave",
      type: "Reposado tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Arette Artesanal Suave Reposado 750 mL, rested in oak. UPC distinguishes this from Clásica.",
      priceRange: { minVariantPrice: { amount: "62.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-arette-artesanal-suave-reposado-750ml.webp", altText: "Arette Artesanal Suave Reposado 100% de Agave Tequila 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila23", title: "750ml Bottle", price: { amount: "62.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-24",
      title: "100 Años Reposado Tequila - 750 mL",
      handle: "100-anos-tequila-reposado-750ml",
      category: "TEQUILA",
      country: "Mexico",
      composition: "Agave-based tequila",
      type: "Reposado tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "100 Años Reposado, 750 mL. NC ABC lists this UPC at 80 proof.",
      priceRange: { minVariantPrice: { amount: "22.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-100-anos-reposado-750ml.webp", altText: "100 Años Tequila Reposado 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila24", title: "750ml Bottle", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-25",
      title: "4 Copas Blanco Tequila - 750 mL",
      handle: "4-copas-organic-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "Jalisco, Mexico",
      composition: "Organic blue agave",
      type: "Organic blanco tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Standard 80-proof Blanco expression. The brand also sells a separate high-proof expression.",
      priceRange: { minVariantPrice: { amount: "52.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-4-copas-organic-blanco-750ml.webp", altText: "4 Copas The Original Organic Tequila Blanco 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila25", title: "750ml Bottle", price: { amount: "52.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-26",
      title: "818 Añejo Tequila - 750 mL",
      handle: "818-tequila-anejo-750ml",
      category: "TEQUILA",
      country: "Jalisco, Mexico",
      composition: "Blue Weber agave",
      type: "Añejo tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "818 ages this expression for over one year in French and American oak.",
      priceRange: { minVariantPrice: { amount: "45.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-818-anejo-750ml.webp", altText: "818 Tequila Añejo 100% Agave Azul 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila26", title: "750ml Bottle", price: { amount: "45.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-27",
      title: "818 Blanco Tequila - 750 mL",
      handle: "818-tequila-blanco-750ml",
      category: "TEQUILA",
      country: "Jalisco, Mexico",
      composition: "Blue Weber agave",
      type: "Blanco tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "818's unaged blanco expression.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-818-blanco-750ml.webp", altText: "818 Tequila Blanco 100% Agave Azul 750ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila27", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-28",
      title: "1800 Blanco Tequila - 375 mL",
      handle: "1800-tequila-blanco-375ml",
      category: "TEQUILA",
      country: "Mexico",
      composition: "Blue Weber agave, yeast, water",
      type: "Blanco tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Double-distilled blanco tequila.",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-1800-blanco-375ml.webp", altText: "1800 Tequila Blanco 100% Agave Azul 375ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila28", title: "375ml Bottle", price: { amount: "18.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-29",
      title: "1800 Reposado Tequila - 375 mL",
      handle: "1800-tequila-reposado-375ml",
      category: "TEQUILA",
      country: "Mexico",
      composition: "Blue Weber agave",
      type: "Reposado tequila",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Oak-aged reposado tequila in the 375 mL bottle.",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-1800-reposado-375ml.webp", altText: "1800 Tequila Reposado 100% Agave Azul 375ml bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila29", title: "375ml Bottle", price: { amount: "18.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  // Batch 4 Uploaded Tequilas
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-30",
      title: "Familia Camarena Silver Tequila - 200 mL",
      handle: "camarena-silver-tequila-200ml",
      category: "TEQUILA",
      country: "🇲🇽 Jalisco, Mexico",
      composition: "🌵 100% Puro Agave Azul",
      type: "🥃 Silver Tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Familia Camarena Silver Tequila crafted in Jalisco, Mexico from 100% Puro Agave Azul (NOM 1596). 200 mL bottled at 40% ALC. BY VOL.",
      priceRange: { minVariantPrice: { amount: "7.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-camarena-silver-200ml.webp", altText: "Familia Camarena Silver Tequila 200ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila30", title: "200ml Bottle", price: { amount: "7.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-31",
      title: "Calirosa Añejo Tequila - 750 mL",
      handle: "calirosa-anejo-tequila",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% de Agave",
      type: "🥃 Añejo Tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Calirosa Añejo Tequila crafted in Mexico from 100% de Agave and bottled at 40% Alc/Vol (80 Proof).",
      priceRange: { minVariantPrice: { amount: "59.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-calirosa-anejo.webp", altText: "Calirosa Anejo Tequila bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila31", title: "750ml Bottle", price: { amount: "59.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-32",
      title: "Familia Camarena Reposado Tequila - 375 mL",
      handle: "camarena-reposado-tequila-375ml",
      category: "TEQUILA",
      country: "🇲🇽 Jalisco, Mexico",
      composition: "🌵 100% Puro Agave Azul",
      type: "🥃 Reposado Tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Familia Camarena Reposado Tequila crafted in Jalisco, Mexico from 100% Puro Agave Azul (NOM 1596). 375 mL bottled at 40% ALC. BY VOL.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-camarena-reposado-375ml.webp", altText: "Familia Camarena Reposado Tequila 375ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila32", title: "375ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-33",
      title: "Familia Camarena Silver Tequila - 375 mL",
      handle: "camarena-silver-tequila-375ml",
      category: "TEQUILA",
      country: "🇲🇽 Jalisco, Mexico",
      composition: "🌵 100% Puro Agave Azul",
      type: "🥃 Silver Tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Familia Camarena Silver Tequila crafted in Jalisco, Mexico from 100% Puro Agave Azul (NOM 1596). 375 mL bottled at 40% ALC. BY VOL.",
      priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-camarena-silver-375ml.webp", altText: "Familia Camarena Silver Tequila 375ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila33", title: "375ml Bottle", price: { amount: "12.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-34",
      title: "Cabo Wabo Tequila Reposado - 750 mL",
      handle: "cabo-wabo-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Puro Agave Azul",
      type: "🥃 Reposado Tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Cabo Wabo Oak Barrel Aged Tequila Reposado crafted in Mexico from 100% Puro Agave Azul. 750 mL bottled at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "33.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-cabo-wabo-reposado-750ml.webp", altText: "Cabo Wabo Tequila Reposado 750ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila34", title: "750ml Bottle", price: { amount: "33.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-35",
      title: "Cabo Wabo Tequila Blanco - 750 mL",
      handle: "cabo-wabo-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Puro Agave Azul",
      type: "🥃 Blanco Tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Cabo Wabo Hand-Harvested Tequila Blanco crafted in Mexico from 100% Puro Agave Azul. 750 mL bottled at 40% ALC./VOL. (80 Proof).",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-cabo-wabo-blanco-750ml.webp", altText: "Cabo Wabo Tequila Blanco 750ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila35", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-36",
      title: "Familia Camarena Reposado Tequila - 200 mL",
      handle: "camarena-reposado-tequila-200ml",
      category: "TEQUILA",
      country: "🇲🇽 Jalisco, Mexico",
      composition: "🌵 100% Puro Agave Azul",
      type: "🥃 Reposado Tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Familia Camarena Reposado Tequila crafted in Jalisco, Mexico from 100% Puro Agave Azul (NOM 1596). 200 mL bottled at 40% ALC. BY VOL.",
      priceRange: { minVariantPrice: { amount: "7.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-camarena-reposado-200ml.webp", altText: "Familia Camarena Reposado Tequila 200ml bottle with a shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila36", title: "200ml Bottle", price: { amount: "7.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-37",
      title: "Casa Dragones Blanco Tequila - 750 mL",
      handle: "casa-dragones-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL barcode match supplies the size omitted from the Clover name.",
      priceRange: { minVariantPrice: { amount: "94.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casa-dragones-blanco-750ml.webp", altText: "Casa Dragones 16 Tequila Blanco 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila37", title: "750ml Bottle", price: { amount: "94.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-38",
      title: "Jose Cuervo Especial Gold Tequila - 750 mL",
      handle: "jose-cuervo-especial-gold-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blue-agave tequila blended from silver and reposado tequilas",
      type: "🌵 Gold (joven) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. producer listing gives 80 proof.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-especial-gold-750ml.webp", altText: "Jose Cuervo Especial Gold Tequila 750ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila38", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-39",
      title: "Jose Cuervo Especial Gold Tequila - 375 mL",
      handle: "jose-cuervo-especial-gold-tequila-375ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blue-agave tequila blended from silver and reposado tequilas",
      type: "🌵 Gold (joven) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. producer listing gives 80 proof.",
      priceRange: { minVariantPrice: { amount: "11.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-especial-gold-375ml.webp", altText: "Jose Cuervo Especial Gold Tequila 375ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila39", title: "375ml Bottle", price: { amount: "11.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-40",
      title: "Corralejo Silver Tequila - 1.75 L",
      handle: "corralejo-silver-tequila-175l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Silver (blanco) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The unaged Silver is double distilled and bottled at Hacienda Corralejo.",
      priceRange: { minVariantPrice: { amount: "55.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-corralejo-silver-175l.webp", altText: "Corralejo Silver Tequila 1.75L bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila40", title: "1.75L Bottle", price: { amount: "55.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-41",
      title: "Jose Cuervo Especial Gold Tequila - 1.75 L",
      handle: "jose-cuervo-especial-gold-tequila-175l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blue-agave tequila blended from silver and reposado tequilas",
      type: "🌵 Gold (joven) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. producer listing gives 80 proof.",
      priceRange: { minVariantPrice: { amount: "33.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-especial-gold-175l.webp", altText: "Jose Cuervo Especial Gold Tequila 1.75L bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila41", title: "1.75L Bottle", price: { amount: "33.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-42",
      title: "Corralejo Reposado Tequila - 1.75 L",
      handle: "corralejo-reposado-tequila-175l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Double-distilled estate tequila rested in oak at Hacienda Corralejo.",
      priceRange: { minVariantPrice: { amount: "55.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-corralejo-reposado-175l.webp", altText: "Corralejo Reposado Tequila 1.75L cobalt bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila42", title: "1.75L Bottle", price: { amount: "55.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-43",
      title: "Código 1530 Blanco Tequila - 750 mL",
      handle: "codigo-1530-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Código bottles its Blanco without barrel aging. The US supplier lists the bottle at 80 proof.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-codigo-1530-blanco-750ml.webp", altText: "Codigo 1530 Blanco Tequila 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila43", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-44",
      title: "Corralejo Reposado Tequila - 750 mL",
      handle: "corralejo-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Double-distilled estate tequila rested in oak at Hacienda Corralejo.",
      priceRange: { minVariantPrice: { amount: "37.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-corralejo-reposado-750ml.webp", altText: "Corralejo Reposado Tequila 750ml cobalt bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila44", title: "750ml Bottle", price: { amount: "37.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-45",
      title: "Jose Cuervo Especial Gold Tequila - 200 mL",
      handle: "jose-cuervo-especial-gold-tequila-200ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blue-agave tequila blended from silver and reposado tequilas",
      type: "🌵 Gold (joven) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. producer listing gives 80 proof.",
      priceRange: { minVariantPrice: { amount: "8.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-especial-gold-200ml.webp", altText: "Jose Cuervo Especial Gold Tequila 200ml flask bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila45", title: "200ml Bottle", price: { amount: "8.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-46",
      title: "Jose Cuervo Tradicional Plata Tequila - 750 mL",
      handle: "jose-cuervo-tradicional-plata-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Tequila distilled from 100% blue Weber agave",
      type: "🌵 Silver (plata/blanco) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Plata is the silver expression marketed in the U.S. as Tradicional Blanco.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-tradicional-plata-750ml.webp", altText: "Jose Cuervo Tradicional Tequila Plata 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila46", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-47",
      title: "Casa Azul Organic Reposado Tequila - 750 mL",
      handle: "casa-azul-organico-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Organic Blue Weber agave, water and yeast",
      type: "🌵 Organic reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Casa Azul ages this expression in American oak bourbon casks.",
      priceRange: { minVariantPrice: { amount: "89.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casa-azul-organico-reposado-750ml.webp", altText: "Casa Azul Organico Tequila Reposado 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila47", title: "750ml Bottle", price: { amount: "89.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-48",
      title: "Jose Cuervo Especial Silver Tequila - 200 mL",
      handle: "jose-cuervo-especial-silver-tequila-200ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Double-distilled, blended tequila made with blue agave",
      type: "🌵 Silver (blanco) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer identifies the family estate in Jalisco and specifies 80 proof for the U.S. expression.",
      priceRange: { minVariantPrice: { amount: "8.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-especial-silver-200ml.webp", altText: "Jose Cuervo Especial Silver Tequila 200ml flask bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila48", title: "200ml Bottle", price: { amount: "8.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-49",
      title: "Jose Cuervo Especial Silver Tequila - 375 mL",
      handle: "jose-cuervo-especial-silver-tequila-375ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Double-distilled, blended tequila made with blue agave",
      type: "🌵 Silver (blanco) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer identifies the family estate in Jalisco and specifies 80 proof for the U.S. expression.",
      priceRange: { minVariantPrice: { amount: "11.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-especial-silver-375ml.webp", altText: "Jose Cuervo Especial Silver Tequila 375ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila49", title: "375ml Bottle", price: { amount: "11.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-50",
      title: "Jose Cuervo Tradicional Reposado Tequila - 1.75 L",
      handle: "jose-cuervo-tradicional-reposado-tequila-175l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Tequila made from 100% blue Weber agave and rested in oak",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. producer lists this reposado at 80 proof.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-tradicional-reposado-175l.webp", altText: "Jose Cuervo Tradicional Reposado Tequila 1.75L bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila50", title: "1.75L Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-51",
      title: "Casa Del Sol Reposado Tequila - 750 mL",
      handle: "casa-del-sol-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Matured at least four months in French oak and Cognac barrels.",
      priceRange: { minVariantPrice: { amount: "79.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casa-del-sol-reposado-750ml.webp", altText: "Casa Del Sol Tequila Reposado 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila51", title: "750ml Bottle", price: { amount: "79.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-52",
      title: "Casa Noble Reposado Tequila - 750 mL",
      handle: "casa-noble-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Casa Noble ages this tequila for 364 days in new French oak barrels.",
      priceRange: { minVariantPrice: { amount: "52.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casa-noble-reposado-750ml.webp", altText: "Casa Noble Tequila Reposado 750ml decanter bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila52", title: "750ml Bottle", price: { amount: "52.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-53",
      title: "Casamigas Jalapeño Blanco Tequila - 750 mL",
      handle: "casamigos-jalapeno-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌶️ Blue Weber agave blanco tequila and natural jalapeño flavor",
      type: "🌵 Jalapeño-flavored blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL bottle is branded Casamigas Jalapeño. The U.S. listing specifies 80 proof.",
      priceRange: { minVariantPrice: { amount: "53.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casamigos-jalapeno-750ml.webp", altText: "Casamigos Jalapeno Tequila Blanco 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila53", title: "750ml Bottle", price: { amount: "53.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-54",
      title: "Casa Dragones Reposado Mizunara Tequila - 750 mL",
      handle: "casa-dragones-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila aged in Japanese Mizunara oak",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists a 750 mL, 40% ABV reposado aged in Mizunara oak.",
      priceRange: { minVariantPrice: { amount: "179.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casa-dragones-reposado-750ml.webp", altText: "Casa Dragones 16 Tequila Reposado Mizunara Casks 750ml bottle with box and Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila54", title: "750ml Bottle", price: { amount: "179.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-55",
      title: "Casa México Añejo Tequila - 750 mL",
      handle: "casa-mexico-anejo-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Casa México lists the standard 750 mL expression at 40% ABV.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casa-mexico-anejo-750ml.webp", altText: "Casa Mexico Tequila Anejo 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila55", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-56",
      title: "Casamigos Reposado Tequila - 375 mL",
      handle: "casamigos-reposado-tequila-375ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Rested in American white oak. The 375 mL retail listing confirms the half-bottle size.",
      priceRange: { minVariantPrice: { amount: "22.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casamigos-reposado-375ml.webp", altText: "Casamigos Tequila Reposado 375ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila56", title: "375ml Bottle", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-57",
      title: "Casa México Reposado Tequila - 750 mL",
      handle: "casa-mexico-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Casa México lists the standard 750 mL expression at 40% ABV.",
      priceRange: { minVariantPrice: { amount: "38.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casa-mexico-reposado-750ml.webp", altText: "Casa Mexico Tequila Reposado 750ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila57", title: "750ml Bottle", price: { amount: "38.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-58",
      title: "Casamigos Blanco Tequila - 750 mL",
      handle: "casamigos-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Shelf identity confirmed by the user as Blanco, matching UPC 856724006114. The original Clover description says Reposado.",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casamigos-blanco-750ml.webp", altText: "Casamigos Tequila Blanco 750ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila58", title: "750ml Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-59",
      title: "Casamigos Añejo Tequila - 750 mL",
      handle: "casamigos-anejo-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Matured in American white oak. The U.S. brand page lists 12 months for this expression.",
      priceRange: { minVariantPrice: { amount: "67.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casamigos-anejo-750ml.webp", altText: "Casamigos Tequila Anejo 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila59", title: "750ml Bottle", price: { amount: "67.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-60",
      title: "Casa México Blanco Tequila - 750 mL",
      handle: "casa-mexico-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Casa México lists the standard 750 mL expression at 40% ABV.",
      priceRange: { minVariantPrice: { amount: "37.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casa-mexico-blanco-750ml.webp", altText: "Casa Mexico Tequila Blanco Silver 750ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila60", title: "750ml Bottle", price: { amount: "37.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-61",
      title: "Cascahuín Tahona Blanco Tequila - 750 mL",
      handle: "cascahuin-tahona-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Tahona blanco tequila",
      badges: [{ label: "84 PROOF", score: "42% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "UPC 718783000062 identifies the stone tahona–crushed blanco, bottled at 84 proof.",
      priceRange: { minVariantPrice: { amount: "89.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-cascahuin-tahona-blanco-750ml.webp", altText: "Cascahuin Tahona Tequila Blanco 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila61", title: "750ml Bottle", price: { amount: "89.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-62",
      title: "Cascahuín Blanco Tequila - 750 mL",
      handle: "cascahuin-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The North Carolina U.S. listing matches UPC 718783000048 at 80 proof. Other markets sell a 38% version.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-cascahuin-blanco-750ml.webp", altText: "Cascahuin Tequila Blanco 750ml green label bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila62", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-63",
      title: "Cascahuín Plata 48 Tequila - 750 mL",
      handle: "cascahuin-plata-48-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 High-proof blanco tequila",
      badges: [{ label: "96 PROOF", score: "48% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Plata 48 is the producer’s unfiltered 96-proof blanco.",
      priceRange: { minVariantPrice: { amount: "84.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-cascahuin-plata-48-750ml.webp", altText: "Cascahuin Plata 48 Tequila 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila63", title: "750ml Bottle", price: { amount: "84.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-64",
      title: "Cazadores Blanco Tequila - 1.75 L",
      handle: "cazadores-blanco-tequila-175l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Unaged highland tequila in the 1.75 L bottle.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-cazadores-blanco-175l.webp", altText: "Tequila Cazadores Blanco 1.75L bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila64", title: "1.75L Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-65",
      title: "Cincoro Reposado Tequila - 750 mL",
      handle: "cincoro-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer ages this reposado in used Tennessee whiskey barrels.",
      priceRange: { minVariantPrice: { amount: "99.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-cincoro-reposado-750ml.webp", altText: "Cincoro Tequila Reposado 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila65", title: "750ml Bottle", price: { amount: "99.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-66",
      title: "4 Copas Organic Reposado Tequila - 750 mL",
      handle: "4-copas-organic-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Organically grown blue agave",
      type: "🌵 Organic reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies 4 Copas Organic Reposado. This listing is the standard 80-proof bottling.",
      priceRange: { minVariantPrice: { amount: "64.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-4-copas-organic-reposado-750ml.webp", altText: "4 Copas Organic Tequila Reposado 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila66", title: "750ml Bottle", price: { amount: "64.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-67",
      title: "Cazadores Blanco Tequila - 375 mL",
      handle: "cazadores-blanco-tequila-375ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Unaged highland tequila in the 375 mL bottle.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-cazadores-blanco-375ml.webp", altText: "Tequila Cazadores Blanco 375ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila67", title: "375ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-68",
      title: "Casa Azul Organic Añejo Tequila - 750 mL",
      handle: "casa-azul-organico-anejo-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Organic Blue Weber agave, water and yeast",
      type: "🌵 Organic añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Casa Azul ages this expression in American oak bourbon casks.",
      priceRange: { minVariantPrice: { amount: "129.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-casa-azul-organico-anejo-750ml.webp", altText: "Casa Azul Organico Tequila Anejo 750ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila68", title: "750ml Bottle", price: { amount: "129.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-69",
      title: "Cincoro Blanco Tequila - 750 mL",
      handle: "cincoro-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Uses blue agave from the highlands and lowlands of Jalisco. Bottled at 80 proof.",
      priceRange: { minVariantPrice: { amount: "99.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-cincoro-blanco-750ml.webp", altText: "Cincoro Tequila Blanco 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila69", title: "750ml Bottle", price: { amount: "99.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-70",
      title: "Cazadores Reposado Tequila - 375 mL",
      handle: "cazadores-reposado-tequila-375ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The reposado is rested in American oak. The retail listing identifies the 375 mL bottle.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-cazadores-reposado-375ml.webp", altText: "Tequila Cazadores Reposado 375ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila70", title: "375ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-71",
      title: "Clase Azul Reposado Tequila - 750 mL",
      handle: "clase-azul-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Aged eight months in oak and sold in a hand-painted blue-and-white ceramic decanter.",
      priceRange: { minVariantPrice: { amount: "199.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-clase-azul-reposado-750ml.webp", altText: "Clase Azul Tequila Reposado 750ml ceramic decanter bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila71", title: "750ml Bottle", price: { amount: "199.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-72",
      title: "Familia Camarena Reposado Tequila - 750 mL",
      handle: "camarena-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Camarena ages this reposado for 60 days in Tennessee whiskey barrels.",
      priceRange: { minVariantPrice: { amount: "25.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-camarena-reposado-750ml.webp", altText: "Familia Camarena Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila72", title: "750ml Bottle", price: { amount: "25.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-73",
      title: "Familia Camarena Silver Tequila - 1.75 L",
      handle: "camarena-silver-tequila-175l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Silver (blanco) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Clover says 1.5 L. The matching barcode identifies Silver in the 1.75 L bottle. Camarena bottles this agave tequila unaged.",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-camarena-silver-175l.webp", altText: "Familia Camarena Silver Tequila - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila73", title: "1.75L Bottle", price: { amount: "44.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-74",
      title: "Familia Camarena Silver Tequila - 750 mL",
      handle: "camarena-silver-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Silver (blanco) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Camarena bottles this agave tequila unaged.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-camarena-silver-750ml.webp", altText: "Familia Camarena Silver Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila74", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-75",
      title: "Herradura Double Barrel Reposado Tequila - 750 mL",
      handle: "herradura-double-barrel-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Double-barrel reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The UPC identifies Herradura Double Barrel Reposado. It spends 11 months in the first barrel and one month in a fresh barrel. Store selections can carry individual barrel markings.",
      priceRange: { minVariantPrice: { amount: "47.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-herradura-double-barrel-reposado-750ml.webp", altText: "Herradura Double Barrel Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila75", title: "750ml Bottle", price: { amount: "47.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-76",
      title: "Centinela Eterno Añejo Cristalino Tequila - 750 mL",
      handle: "centinela-eterno-anejo-cristalino-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Cristalino añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Mexcor and North Carolina identify this bottle as Eterno Añejo Cristalino. North Carolina lists it at 80 proof.",
      priceRange: { minVariantPrice: { amount: "69.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-centinela-eterno-anejo-cristalino-750ml.webp", altText: "Centinela Eterno Añejo Cristalino Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila76", title: "750ml Bottle", price: { amount: "69.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-77",
      title: "DeLeón Blanco Tequila - 750 mL",
      handle: "deleon-blanco-tequila",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 750 mL bottle is 80 proof.",
      priceRange: { minVariantPrice: { amount: "38.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-deleon-blanco.webp", altText: "DeLeón Blanco Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila77", title: "750ml Bottle", price: { amount: "38.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-78",
      title: "DeLeón Reposado Tequila - 750 mL",
      handle: "deleon-reposado-tequila",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 750 mL bottle is 80 proof.",
      priceRange: { minVariantPrice: { amount: "38.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-deleon-reposado.webp", altText: "DeLeón Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila78", title: "750ml Bottle", price: { amount: "38.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-79",
      title: "Don Julio Añejo Tequila - 375 mL",
      handle: "don-julio-anejo-tequila-375ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 375 mL Añejo is aged at least 18 months in American white oak ex-bourbon barrels.",
      priceRange: { minVariantPrice: { amount: "31.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-don-julio-anejo-375ml.webp", altText: "Don Julio Añejo Tequila - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila79", title: "375ml Bottle", price: { amount: "31.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-80",
      title: "Don Julio Añejo Tequila - 750 mL",
      handle: "don-julio-anejo-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL Añejo is aged at least 18 months in American white oak ex-bourbon barrels.",
      priceRange: { minVariantPrice: { amount: "64.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-don-julio-anejo-750ml.webp", altText: "Don Julio Añejo Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila80", title: "750ml Bottle", price: { amount: "64.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-81",
      title: "Don Julio Blanco Tequila - 750 mL",
      handle: "don-julio-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Don Julio’s unaged blanco is bottled at 80 proof.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-don-julio-blanco-750ml.webp", altText: "Don Julio Blanco Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila81", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-82",
      title: "Don Julio Primavera Reposado Tequila - 750 mL",
      handle: "don-julio-primavera-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Orange-wine-cask-finished reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Don Julio finishes this limited-edition reposado in European casks that previously held orange-peel-infused wine.",
      priceRange: { minVariantPrice: { amount: "134.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-don-julio-primavera-reposado-750ml.webp", altText: "Don Julio Primavera Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila82", title: "750ml Bottle", price: { amount: "134.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-83",
      title: "Don Julio Rosado Reposado Tequila - 750 mL",
      handle: "don-julio-rosado-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Ruby-port-cask-finished reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Ruby Port casks from Portugal give the tequila a pink hue. The US 750 mL UPC is 80 proof.",
      priceRange: { minVariantPrice: { amount: "129.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-don-julio-rosado-reposado-750ml.webp", altText: "Don Julio Rosado Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila83", title: "750ml Bottle", price: { amount: "129.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-84",
      title: "Don Nerón Reposado Tequila - 750 mL",
      handle: "don-neron-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Reposado front label states 100% blue agave, 750 mL, and 80 proof.",
      priceRange: { minVariantPrice: { amount: "61.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-don-neron-reposado-750ml.webp", altText: "Don Nerón Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila84", title: "750ml Bottle", price: { amount: "61.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-85",
      title: "Don Nerón Silver Tequila - 750 mL",
      handle: "don-neron-silver-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Silver (blanco) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Silver front label states 100% blue agave, 750 mL, and 80 proof.",
      priceRange: { minVariantPrice: { amount: "56.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-don-neron-silver-750ml.webp", altText: "Don Nerón Silver Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila85", title: "750ml Bottle", price: { amount: "56.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-86",
      title: "El Jimador Reposado Tequila - 1.75 L",
      handle: "el-jimador-reposado-tequila-175l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The state registration for this UPC gives 1.75 L. Clover describes it as 1.5 L. The Batch 6 image uses the barcode size.",
      priceRange: { minVariantPrice: { amount: "33.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-el-jimador-reposado-175l.webp", altText: "El Jimador Reposado Tequila - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila86", title: "1.75L Bottle", price: { amount: "33.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-87",
      title: "El Jimador Silver Tequila - 1.75 L",
      handle: "el-jimador-silver-tequila-175l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Silver (blanco) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The state registration for this UPC gives 1.75 L. Clover describes it as 1.5 L. The Batch 6 image uses the barcode size.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-el-jimador-silver-175l.webp", altText: "El Jimador Silver Tequila - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila87", title: "1.75L Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-88",
      title: "El Jimador Silver Tequila - 750 mL",
      handle: "el-jimador-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Silver (blanco) tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "An unaged, double-distilled tequila made at Casa Herradura.",
      priceRange: { minVariantPrice: { amount: "25.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-el-jimador-blanco-750ml.webp", altText: "El Jimador Silver Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila88", title: "750ml Bottle", price: { amount: "25.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-89",
      title: "ElVelo Reposado Tequila - 1 L",
      handle: "elvelo-reposado-tequila-1l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "89 PROOF", score: "44.5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The supplier’s 1 L specification identifies this expression as 89 proof, rested for five months.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-elvelo-reposado-1l.webp", altText: "ElVelo Reposado Tequila - 1 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila89", title: "1L Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-90",
      title: "El Jimador Reposado Tequila - 750 mL",
      handle: "el-jimador-reposado-tequila",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Double-distilled and rested in oak at Casa Herradura.",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-el-jimador-reposado.webp", altText: "El Jimador Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila90", title: "750ml Bottle", price: { amount: "20.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-91",
      title: "El Patriarca Reposado Tequila - 750 mL",
      handle: "el-patriarca-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The importer identifies this aged 750 mL reposado as an 80-proof tequila.",
      priceRange: { minVariantPrice: { amount: "46.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-el-patriarca-reposado-750ml.webp", altText: "El Patriarca Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila91", title: "750ml Bottle", price: { amount: "46.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-92",
      title: "Espolòn Reposado Flor de Oro Tequila - 750 mL",
      handle: "espolon-flor-de-oro-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blue Weber agave reposado and organic marigold extract",
      type: "🌵 Marigold-flavored reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Limited-release Flor de Oro uses marigold extract. North Carolina matches this UPC to the 750 mL, 80-proof bottle.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-espolon-flor-de-oro-750ml.webp", altText: "Espolòn Reposado Flor de Oro Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila92", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-93",
      title: "El Patriarca Blanco Tequila - 750 mL",
      handle: "el-patriarca-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The importer lists the 750 mL blanco at 40% ABV.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-el-patriarca-blanco-750ml.webp", altText: "El Patriarca Blanco Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila93", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-94",
      title: "Espolòn Blanco Tequila - 1.75 L",
      handle: "espolon-tequila-blanco-175l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 1.75 L blanco is the unaged expression, bottled at 80 proof.",
      priceRange: { minVariantPrice: { amount: "56.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-espolon-blanco-175l.webp", altText: "Espolòn Blanco Tequila - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila94", title: "1.75L Bottle", price: { amount: "56.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-95",
      title: "Espolòn Reposado Tequila - 375 mL",
      handle: "espolon-tequila-reposado-375ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 375 mL reposado is oak-rested and bottled at 80 proof.",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-espolon-reposado-375ml.webp", altText: "Espolòn Reposado Tequila - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila95", title: "375ml Bottle", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-96",
      title: "Espolòn Reposado Tequila - 1.75 L",
      handle: "espolon-tequila-reposado-175l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The tequila rests in American oak for at least two months. State records confirm the listed bottle at 80 proof.",
      priceRange: { minVariantPrice: { amount: "59.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-espolon-reposado-175l.webp", altText: "Espolòn Reposado Tequila - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila96", title: "1.75L Bottle", price: { amount: "59.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-97",
      title: "Espolòn Reposado Tequila - 750 mL",
      handle: "espolon-tequila-reposado-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The tequila rests in American oak for at least two months. State records confirm the listed bottle at 80 proof.",
      priceRange: { minVariantPrice: { amount: "30.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-espolon-reposado-750ml.webp", altText: "Espolòn Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila97", title: "750ml Bottle", price: { amount: "30.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-98",
      title: "El Mayor Añejo Tequila - 750 mL",
      handle: "el-mayor-anejo-tequila",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The añejo rests in white oak barrels before bottling at 80 proof.",
      priceRange: { minVariantPrice: { amount: "32.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-el-mayor-anejo.webp", altText: "El Mayor Añejo Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila98", title: "750ml Bottle", price: { amount: "32.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-99",
      title: "Excellia Añejo Tequila - 750 mL",
      handle: "excellia-anejo-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Maison Villevert identifies Excellia Añejo as a 40% agave tequila matured in former Cognac and Sauternes casks.",
      priceRange: { minVariantPrice: { amount: "79.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-excellia-anejo-750ml.webp", altText: "Excellia Añejo Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila99", title: "750ml Bottle", price: { amount: "79.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-100",
      title: "Excellia Blanco Tequila - 750 mL",
      handle: "excellia-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Clover reads 7500 mL. The product barcode maps to the 750 mL Blanco in US catalogs.",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-excellia-blanco-750ml.webp", altText: "Excellia Blanco Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila100", title: "750ml Bottle", price: { amount: "44.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-101",
      title: "Excellia Reposado Tequila - 750 mL",
      handle: "excellia-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Excellia Reposado is matured in used Cognac and Sauternes casks. The US product catalog identifies this SKU as 750 mL.",
      priceRange: { minVariantPrice: { amount: "67.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-excellia-reposado-750ml.webp", altText: "Excellia Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila101", title: "750ml Bottle", price: { amount: "67.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-102",
      title: "Exotico Reposado Tequila - 750 mL",
      handle: "exotico-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Exotico rests the spirit in white oak bourbon barrels for six months. North Carolina confirms the 750 mL UPC at 80 proof.",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-exotico-reposado-750ml.webp", altText: "Exotico Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila102", title: "750ml Bottle", price: { amount: "18.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-103",
      title: "Familia Camarena Reposado Tequila - 1.75 L",
      handle: "camarena-reposado-tequila-175l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Clover says 1.5 L. The matching barcode identifies Reposado in the 1.75 L bottle. Camarena ages this reposado for 60 days in Tennessee whiskey barrels.",
      priceRange: { minVariantPrice: { amount: "45.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-camarena-reposado-175l.webp", altText: "Familia Camarena Reposado Tequila - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila103", title: "1.75L Bottle", price: { amount: "45.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-104",
      title: "Hornitos Black Barrel Añejo Tequila - 750 mL",
      handle: "hornitos-black-barrel-anejo-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Triple-aged añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The UPC resolves the shortened Clover description to the 750 mL Black Barrel Añejo.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-hornitos-black-barrel-750ml.webp", altText: "Hornitos Black Barrel Añejo Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila104", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-105",
      title: "Hornitos Cristalino Añejo Tequila - 750 mL",
      handle: "hornitos-cristalino-anejo-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Cristalino añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The aged tequila is filtered to remove its color. North Carolina confirms the 750 mL U.S. SKU at 80 proof.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-hornitos-cristalino-750ml.webp", altText: "Hornitos Cristalino Añejo Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila105", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-106",
      title: "Hornitos Plata Tequila - 375 mL",
      handle: "hornitos-plata-tequila-375ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Silver tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "North Carolina confirms the 375 mL Plata at 80 proof.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-hornitos-plata-375ml.webp", altText: "Hornitos Plata Tequila - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila106", title: "375ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-107",
      title: "Hornitos Plata Tequila - 200 mL",
      handle: "hornitos-plata-tequila-flask",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Silver tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Maine Spirits catalog identifies the 200 mL Plata at 80 proof.",
      priceRange: { minVariantPrice: { amount: "11.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-hornitos-plata-flask.webp", altText: "Hornitos Plata Tequila - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila107", title: "200ml Bottle", price: { amount: "11.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-108",
      title: "Hornitos Añejo Tequila - 750 mL",
      handle: "hornitos-anejo-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Hornitos ages the añejo at least one year in white oak.",
      priceRange: { minVariantPrice: { amount: "37.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-hornitos-anejo-750ml.webp", altText: "Hornitos Añejo Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila108", title: "750ml Bottle", price: { amount: "37.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-109",
      title: "Hornitos Reposado Tequila - 750 mL",
      handle: "hornitos-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Rested in American white oak. The 750 mL SKU is 80 proof.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-hornitos-reposado-750ml.webp", altText: "Hornitos Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila109", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-110",
      title: "Flecha Azul Blanco Tequila - 750 mL",
      handle: "flecha-azul-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Flecha Azul’s unaged blanco is bottled at 80 proof.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-flecha-azul-blanco-750ml.webp", altText: "Flecha Azul Blanco Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila110", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-111",
      title: "Herradura Silver Tequila - 750 mL",
      handle: "herradura-silver-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Silver tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. Silver expression rests in American white oak for 45 days.",
      priceRange: { minVariantPrice: { amount: "40.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-herradura-silver-750ml.webp", altText: "Herradura Silver Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila111", title: "750ml Bottle", price: { amount: "40.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-112",
      title: "G4 Blanco Fermentado de Madera Tequila - 750 mL",
      handle: "g4-blanco-90-proof-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Wood-fermented blanco tequila",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This UPC identifies the 90-proof G4 de Madera. Adjacent item 525 carries the regular 80-proof G4 Blanco barcode and a Clover name that suggests Madera. Check the UPC and proof on both shelf bottles together.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-g4-blanco-90-750ml.webp", altText: "G4 Blanco Fermentado de Madera Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila112", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-113",
      title: "G4 Blanco Tequila - 750 mL",
      handle: "g4-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Iowa identifies this UPC as the standard 80-proof G4 Blanco. Clover’s wording suggests de Madera, the expression matched to #526. Check both shelf labels.",
      priceRange: { minVariantPrice: { amount: "66.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-g4-blanco-80-750ml.webp", altText: "G4 Blanco Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila113", title: "750ml Bottle", price: { amount: "66.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-114",
      title: "G4 Reposado Tequila - 750 mL",
      handle: "g4-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "G4 ages this expression for six months in used whiskey barrels.",
      priceRange: { minVariantPrice: { amount: "64.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-g4-reposado-750ml.webp", altText: "G4 Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila114", title: "750ml Bottle", price: { amount: "64.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-115",
      title: "Ghost Blanco Spicy Tequila - 750 mL",
      handle: "ghost-blanco-spicy-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave tequila with ghost pepper",
      type: "🌵 Spicy blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer adds ghost pepper to its Jalisco blanco tequila.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-ghost-spicy-blanco-750ml.webp", altText: "Ghost Blanco Spicy Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila115", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-116",
      title: "Gran Centenario Añejo Tequila - 750 mL",
      handle: "gran-centenario-anejo-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The standard amber añejo ages for approximately 16 months in new American oak barrels.",
      priceRange: { minVariantPrice: { amount: "49.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-gran-centenario-anejo-750ml.webp", altText: "Gran Centenario Añejo Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila116", title: "750ml Bottle", price: { amount: "49.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-117",
      title: "Gran Centenario Leyenda Extra Añejo Tequila - 750 mL",
      handle: "gran-centenario-leyenda-extra-anejo-tequila",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave",
      type: "🌵 Extra añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The UPC identifies Gran Centenario Leyenda Extra Añejo at 80 proof.",
      priceRange: { minVariantPrice: { amount: "152.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-gran-centenario-leyenda.webp", altText: "Gran Centenario Leyenda Extra Añejo Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila117", title: "750ml Bottle", price: { amount: "152.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-118",
      title: "Gran Centenario Cristalino Añejo Tequila - 750 mL",
      handle: "gran-centenario-cristalino-anejo-tequila",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave añejo and extra añejo tequilas",
      type: "🌵 Cristalino tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This UPC identifies Cristalino, which is finished in Calvados casks and filtered to clarity.",
      priceRange: { minVariantPrice: { amount: "89.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-gran-centenario-cristalino.webp", altText: "Gran Centenario Cristalino Añejo Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila118", title: "750ml Bottle", price: { amount: "89.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-119",
      title: "Hacienda Vieja Blanco Tequila - 750 mL",
      handle: "hacienda-vieja-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "UPC identifies 750 mL. The tequila regulator lists Hacienda Vieja under NOM 1412.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-hacienda-vieja-blanco-750ml.webp", altText: "Hacienda Vieja Blanco Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila119", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-120",
      title: "Herradura Reposado Tequila - 750 mL",
      handle: "herradura-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Herradura rests its reposado for 11 months in American white oak.",
      priceRange: { minVariantPrice: { amount: "43.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-herradura-reposado-750ml.webp", altText: "Herradura Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila120", title: "750ml Bottle", price: { amount: "43.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-121",
      title: "Jose Cuervo Especial Gold Tequila - 50 mL",
      handle: "jose-cuervo-especial-gold-tequila-50ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blend of silver and reposado tequilas from blue agave",
      type: "🌵 Joven gold tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. Especial Gold bottling is 80 proof.",
      priceRange: { minVariantPrice: { amount: "2.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-especial-gold-50ml.webp", altText: "Jose Cuervo Especial Gold Tequila - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila121", title: "50ml Bottle", price: { amount: "2.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-122",
      title: "Alma del Jaguar Reposado Tequila - 750 mL",
      handle: "alma-del-jaguar-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% Blue Weber agave (Alma del Jaguar candidate)",
      type: "🌵 Reposado tequila (candidate)",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The official Clover exports have no UPC or SKU. Alma del Jaguar Reposado 750 mL, UPC 660457640862, is a candidate based on the store’s Blanco and Añejo range. Compare the shelf barcode before publishing. The ABV and origin describe this candidate.",
      priceRange: { minVariantPrice: { amount: "59.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-alma-del-jaguar-reposado-750ml.webp", altText: "Alma del Jaguar Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila122", title: "750ml Bottle", price: { amount: "59.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-123",
      title: "Jose Cuervo Especial Silver Tequila - 50 mL",
      handle: "jose-cuervo-especial-silver-tequila-50ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blue agave-based, double-distilled blended tequila",
      type: "🌵 Silver tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. Especial Silver bottling is 80 proof.",
      priceRange: { minVariantPrice: { amount: "2.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-especial-silver-50ml.webp", altText: "Jose Cuervo Especial Silver Tequila - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila123", title: "50ml Bottle", price: { amount: "2.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-124",
      title: "Jose Cuervo Especial Silver Tequila - 1.75 L",
      handle: "jose-cuervo-especial-silver-tequila-175l",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blue agave-based, double-distilled blended tequila",
      type: "🌵 Silver tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Clover name omits the expression. The barcode identifies Especial Silver.",
      priceRange: { minVariantPrice: { amount: "33.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-especial-silver-175l.webp", altText: "Jose Cuervo Especial Silver Tequila - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila124", title: "1.75L Bottle", price: { amount: "33.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-125",
      title: "INSÓLITO Blanco Tequila - 750 mL",
      handle: "insolito-blanco-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Blanco tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Herrera brothers bottle this unaged blanco at 80 proof.",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-insolito-blanco-750ml.webp", altText: "INSÓLITO Blanco Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila125", title: "750ml Bottle", price: { amount: "44.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-126",
      title: "INSÓLITO Añejo Tequila - 750 mL",
      handle: "insolito-anejo-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Añejo tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Aged 18–24 months in new American oak.",
      priceRange: { minVariantPrice: { amount: "64.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-insolito-anejo-750ml.webp", altText: "INSÓLITO Añejo Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila126", title: "750ml Bottle", price: { amount: "64.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-127",
      title: "Jose Cuervo Especial Gold Tequila - 100 mL",
      handle: "jose-cuervo-especial-gold-tequila-100ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blend of silver and reposado tequilas from blue agave",
      type: "🌵 Joven gold tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. Especial Gold bottling is 80 proof.",
      priceRange: { minVariantPrice: { amount: "3.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-especial-gold-100ml.webp", altText: "Jose Cuervo Especial Gold Tequila - 100 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila127", title: "100ml Bottle", price: { amount: "3.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-128",
      title: "Jose Cuervo Especial Silver Tequila - 100 mL",
      handle: "jose-cuervo-especial-silver-tequila-100ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 Blue agave-based, double-distilled blended tequila",
      type: "🌵 Silver tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. Especial Silver bottling is 80 proof.",
      priceRange: { minVariantPrice: { amount: "3.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-jose-cuervo-especial-silver-100ml.webp", altText: "Jose Cuervo Especial Silver Tequila - 100 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila128", title: "100ml Bottle", price: { amount: "3.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-tequila-129",
      title: "INSÓLITO Reposado Tequila - 750 mL",
      handle: "insolito-reposado-tequila-750ml",
      category: "TEQUILA",
      country: "🇲🇽 Mexico",
      composition: "🌵 100% blue Weber agave",
      type: "🌵 Reposado tequila",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Aged 6–10 months in new American oak.",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/tequila-insolito-reposado-750ml.webp", altText: "INSÓLITO Reposado Tequila - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/tequila129", title: "750ml Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
];

// Uploaded & Curated 20 Products for Ready To Enjoy Category
const READY_TO_ENJOY_PRODUCTS = [
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-1",
      title: "Artigiano Mango Bellini - 750 mL",
      handle: "artigiano-bellini-mango-750ml",
      category: "READY_TO_ENJOY",
      country: "Check bottle — conflicting sources",
      composition: "White wine, fruit purée",
      type: "Ready-to-drink wine-based Bellini",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Producer Mango technical specification lists 6% ABV. The regulatory filing assigns this UPC to Peach at 5%, while Clover says Mango. Origin sources conflict between Spain and Germany. Confirm flavor, UPC, ABV and origin on the inventory bottle.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-artigiano-bellini-mango-750ml.webp", altText: "Artigiano Mango Bellini 750 mL bottle with a sparkling flute glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd1", title: "750ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-2",
      title: "Artigiano Peach Bellini - 750 mL",
      handle: "artigiano-bellini-peach-750ml",
      category: "READY_TO_ENJOY",
      country: "Check bottle — conflicting sources",
      composition: "White wine, fruit purée",
      type: "Ready-to-drink wine-based Bellini",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Producer Peach technical specification lists 6% ABV. The regulatory filing assigns this UPC to Mango at 6%, while Clover says Peach. Technical sheets identify Germany and related brand metadata lists Spain. Confirm flavor, UPC and origin on the inventory bottle.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-artigiano-bellini-peach-750ml.webp", altText: "Artigiano Peach Bellini 750 mL bottle with a sparkling flute glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd2", title: "750ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-3",
      title: "Artigiano Strawberry Bellini - 750 mL",
      handle: "artigiano-bellini-strawberry-750ml",
      category: "READY_TO_ENJOY",
      country: "Spain (brand listing)",
      composition: "White wine, strawberry purée",
      type: "Ready-to-drink strawberry Bellini",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Producer Strawberry technical specification lists 6% ABV. The regulatory filing lists 5% for this UPC. Use 6% as the named-product reference and confirm the inventory bottle label.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-artigiano-bellini-strawberry-750ml.webp", altText: "Artigiano Strawberry Bellini 750 mL bottle with a sparkling flute glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd3", title: "750ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-4",
      title: "Bacardí Island Punch Rum Cocktail - 1.75 L",
      handle: "bacardi-island-punch-175l",
      category: "READY_TO_ENJOY",
      country: "Check bottle — origin unverified",
      composition: "BACARDÍ rum, pineapple juice and tropical flavorings",
      type: "Ready-to-serve rum cocktail",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Island Punch with guava, hibiscus, prickly pear and lime flavor notes. 1.75 L. Finished cocktail production site not verified. Retailer country fields conflict, so the country of the finished cocktail requires the package's origin statement.",
      priceRange: { minVariantPrice: { amount: "15.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-bacardi-island-punch-175l.webp", altText: "Bacardí Island Punch Rum Cocktail 1.75 L bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd4", title: "1.75L Bottle", price: { amount: "15.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-5",
      title: "1800 Ultimate Strawberry Margarita - 1.75 L",
      handle: "1800-ultimate-strawberry-margarita-175l",
      category: "READY_TO_ENJOY",
      country: "Lawrenceburg, Indiana, USA",
      composition: "Tequila, strawberry flavoring",
      type: "Ready-to-drink margarita",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Strawberry ready-to-serve margarita in the 1.75 L bottle. Back-label production statement identifies Proximo in Lawrenceburg, Indiana, USA.",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-1800-ultimate-margarita-strawberry-175l.webp", altText: "1800 The Ultimate Strawberry Margarita Ready to Serve 1.75 L bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd5", title: "1.75L Bottle", price: { amount: "20.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-6",
      title: "1800 Ultimate Blood Orange Margarita - 1.75 L",
      handle: "1800-ultimate-blood-orange-margarita-175l",
      category: "READY_TO_ENJOY",
      country: "Lawrenceburg, Indiana, USA",
      composition: "Tequila, blood orange flavoring",
      type: "Ready-to-drink margarita",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Blood orange ready-to-serve margarita. NC ABC lists 19.9 proof for this UPC. Back-label production statement identifies Proximo in Lawrenceburg, Indiana, USA.",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-1800-ultimate-margarita-blood-orange-175l.webp", altText: "1800 The Ultimate Blood Orange Margarita Ready to Serve 1.75 L bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd6", title: "1.75L Bottle", price: { amount: "20.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-7",
      title: "1800 Ultimate Pineapple Margarita - 1.75 L",
      handle: "1800-ultimate-pineapple-margarita-175l",
      category: "READY_TO_ENJOY",
      country: "Lawrenceburg, Indiana, USA",
      composition: "Tequila, pineapple flavoring",
      type: "Ready-to-drink margarita",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Pineapple ready-to-serve margarita in the 1.75 L bottle. Back-label production statement identifies Proximo in Lawrenceburg, Indiana, USA.",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-1800-ultimate-margarita-pineapple-175l.webp", altText: "1800 The Ultimate Pineapple Margarita Ready to Serve 1.75 L bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd7", title: "1.75L Bottle", price: { amount: "20.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-8",
      title: "Bartenders Trading Co. Hot Sex Cocktail - 750 mL",
      handle: "bartenders-hot-sex-cocktail-750ml",
      category: "READY_TO_ENJOY",
      country: "United States",
      composition: "Vodka, ginger liqueur, dairy cream, chocolate flavor and ginseng",
      type: "Ready-to-drink vodka cream cocktail",
      badges: [],
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bartenders Trading Co. Hot Sex chocolate and ginger cocktail, listed at 25 proof by NC ABC. 750 mL.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-bartenders-hot-sex-cocktail-750ml.webp", altText: "Bartenders Trading Co. Hot Sex Ready to Drink Cocktail 750 mL bottle with a rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd8", title: "750ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  // Batch 4 Uploaded Ready To Enjoy
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-9",
      title: "BuzzBallz Cocktails Lemon Tea - 200 mL",
      handle: "buzzballz-lemon-tea-200ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍋 Premium Vodka, Natural Tea Flavors & Lemon Juice",
      type: "🍹 Ready-to-Drink Cocktail",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "BuzzBallz Cocktails Lemon Tea made with premium vodka, natural tea flavors, lemon juice, and caramel color. 200 mL at ALC 15% BY VOL.",
      priceRange: { minVariantPrice: { amount: "3.79", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-buzzballz-lemon-tea-200ml.webp", altText: "BuzzBallz Cocktails Lemon Tea 200ml ready-to-drink cocktail" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd9", title: "200ml Can", price: { amount: "3.79", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-10",
      title: "Big Sipz Classic Lime Margarita - 200 mL",
      handle: "big-sipz-classic-lime-margarita-200ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍋 Wine Cocktail with Lime Flavor",
      type: "🍹 Ready-to-Drink Wine Cocktail",
      badges: [{ label: "32 PROOF", score: "16% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Big Sipz Classic Lime Margarita wine cocktail in a 200 mL ready-to-drink container at 16% ALC/VOL.",
      priceRange: { minVariantPrice: { amount: "3.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-big-sipz-classic-lime-margarita-200ml.webp", altText: "Big Sipz Classic Lime Margarita 200ml wine cocktail" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd10", title: "200ml Can", price: { amount: "3.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-11",
      title: "Big Sipz Chocolate Martini - 200 mL",
      handle: "big-sipz-chocolate-martini-200ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍫 Wine Cocktail with Chocolate Flavor",
      type: "🍹 Ready-to-Drink Wine Cocktail",
      badges: [{ label: "32 PROOF", score: "16% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Big Sipz Chocolate Martini wine cocktail in a 200 mL ready-to-drink container at 16% ALC/VOL. Shake well.",
      priceRange: { minVariantPrice: { amount: "3.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-big-sipz-chocolate-martini-200ml.webp", altText: "Big Sipz Chocolate Martini 200ml wine cocktail" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd11", title: "200ml Can", price: { amount: "3.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-12",
      title: "Bartenders Trading Co. Strong Iced Tea - 750 mL",
      handle: "bartenders-strong-iced-tea",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍹 Vodka, Rum, Gin, Tequila & Natural Flavors",
      type: "🍹 Ready-to-Drink Cocktail",
      badges: [{ label: "50 PROOF", score: "25% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Bartenders Trading Co. Strong Iced Tea ready-to-drink cocktail made with vodka, rum, gin, tequila, natural flavors, and caramel flavors.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-bartenders-strong-iced-tea.webp", altText: "Bartenders Trading Co. Strong Iced Tea ready-to-drink cocktail bottle with iced glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd12", title: "750ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-13",
      title: "BuzzBallz Cocktails Lime 'Rita - 200 mL",
      handle: "buzzballz-lime-rita-200ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍋 Vodka, Triple Sec, Tequila & Natural Flavors",
      type: "🍹 Ready-to-Drink Cocktail",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "BuzzBallz Cocktails Lime 'Rita made with vodka, triple sec, and tequila with natural flavors. 200 mL at ALC 15% BY VOL.",
      priceRange: { minVariantPrice: { amount: "3.79", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-buzzballz-lime-rita-200ml.webp", altText: "BuzzBallz Cocktails Lime Rita 200ml ready-to-drink cocktail" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd13", title: "200ml Can", price: { amount: "3.79", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-14",
      title: "BuzzBallz Cocktails Strawberry 'Rita - 200 mL",
      handle: "buzzballz-strawberry-rita-200ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍓 Vodka, Tequila & Natural Flavors",
      type: "🍹 Ready-to-Drink Cocktail",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "BuzzBallz Cocktails Strawberry 'Rita made with vodka and tequila with natural flavors and certified colors. 200 mL at ALC 15% BY VOL.",
      priceRange: { minVariantPrice: { amount: "3.79", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-buzzballz-strawberry-rita-200ml.webp", altText: "BuzzBallz Cocktails Strawberry Rita 200ml ready-to-drink cocktail" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd14", title: "200ml Can", price: { amount: "3.79", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-15",
      title: "BuzzBallz Cocktails Chili Mango - 200 mL",
      handle: "buzzballz-chili-mango-200ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🥭 Vodka, Tequila & Natural Flavors",
      type: "🍹 Ready-to-Drink Cocktail",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "BuzzBallz Cocktails Chili Mango made with vodka and tequila with natural flavors and certified color. 200 mL at ALC 15% BY VOL.",
      priceRange: { minVariantPrice: { amount: "3.79", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-buzzballz-chili-mango-200ml.webp", altText: "BuzzBallz Cocktails Chili Mango 200ml ready-to-drink cocktail" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd15", title: "200ml Can", price: { amount: "3.79", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-16",
      title: "BuzzBallz Cocktails Cookie Nookie - 200 mL",
      handle: "buzzballz-cookie-nookie-200ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍪 Vodka, Orange Wine, Cream & Natural Cookie Flavors",
      type: "🍹 Ready-to-Drink Cream Cocktail",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "BuzzBallz Cocktails Cookie Nookie made with premium vodka and orange wine with cream, natural cookie flavors, and certified color. 200 mL at ALC 15% BY VOL.",
      priceRange: { minVariantPrice: { amount: "3.79", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-buzzballz-cookie-nookie-200ml.webp", altText: "BuzzBallz Cocktails Cookie Nookie 200ml ready-to-drink cocktail" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd16", title: "200ml Can", price: { amount: "3.79", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-17",
      title: "BuzzBallz Cocktails Berry Cherry Limeade - 200 mL",
      handle: "buzzballz-berry-cherry-limeade-200ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍒 Vodka, Tropical Fruit Juice & Natural Flavors",
      type: "🍹 Ready-to-Drink Cocktail",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "BuzzBallz Cocktails Berry Cherry Limeade made with premium vodka, tropical fruit juice, natural and artificial flavors, and certified color. 200 mL at ALC 15% BY VOL.",
      priceRange: { minVariantPrice: { amount: "3.79", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-buzzballz-berry-cherry-limeade-200ml.webp", altText: "BuzzBallz Cocktails Berry Cherry Limeade 200ml ready-to-drink cocktail" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd17", title: "200ml Can", price: { amount: "3.79", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-18",
      title: "BuzzBallz Cocktails Choc Tease - 200 mL",
      handle: "buzzballz-choc-tease-200ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍫 Vodka, Orange Wine, Cream & Natural Flavors",
      type: "🍹 Ready-to-Drink Cream Cocktail",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "BuzzBallz Cocktails Choc Tease made with premium vodka, orange wine, and cream with natural flavors. 200 mL at ALC 15% BY VOL.",
      priceRange: { minVariantPrice: { amount: "3.79", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-buzzballz-choc-tease-200ml.webp", altText: "BuzzBallz Cocktails Choc Tease 200ml ready-to-drink cocktail" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd18", title: "200ml Can", price: { amount: "3.79", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-19",
      title: "Big Sipz Purple Punch - 200 mL",
      handle: "big-sipz-purple-punch-200ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍇 Wine Cocktail with Purple Punch Flavor",
      type: "🍹 Ready-to-Drink Wine Cocktail",
      badges: [{ label: "32 PROOF", score: "16% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Big Sipz Purple Punch wine cocktail in a 200 mL ready-to-drink container at 16% ALC/VOL.",
      priceRange: { minVariantPrice: { amount: "3.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-big-sipz-purple-punch-200ml.webp", altText: "Big Sipz Purple Punch 200ml wine cocktail" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd19", title: "200ml Can", price: { amount: "3.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-20",
      title: "Big Sipz Strawberry Margarita - 200 mL",
      handle: "big-sipz-strawberry-margarita-200ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍓 Wine Cocktail with Strawberry Margarita Flavor",
      type: "🍹 Ready-to-Drink Wine Cocktail",
      badges: [{ label: "32 PROOF", score: "16% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Big Sipz Strawberry Margarita wine cocktail in a 200 mL ready-to-drink container at 16% ALC/VOL.",
      priceRange: { minVariantPrice: { amount: "3.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-big-sipz-strawberry-margarita-200ml.webp", altText: "Big Sipz Strawberry Margarita 200ml wine cocktail" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd20", title: "200ml Can", price: { amount: "3.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-21",
      title: "Carpano Antica Formula Sweet Vermouth - 375 mL",
      handle: "carpano-antica-formula-vermouth-375ml",
      category: "READY_TO_ENJOY",
      country: "🇮🇹 Italy",
      composition: "🍸 Italian white wine, aromatic herbs and spices, including wormwood, saffron and vanilla, plus burnt sugar",
      type: "🍹 Sweet Italian vermouth",
      badges: [{ label: "33 PROOF", score: "16.5% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer publishes 16.5% ABV and identifies these components of its proprietary formula.",
      priceRange: { minVariantPrice: { amount: "22.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-carpano-antica-formula-375ml.webp", altText: "Carpano Antica Formula Vermouth 375ml bottle with stemmed glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd21", title: "375ml Bottle", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-22",
      title: "Captain Morgan Long Island Iced Tea - 1.75 L",
      handle: "captain-morgan-long-island-iced-tea",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍸 Caribbean rum, vodka and triple sec with lemon flavor. Some labels also list whisky and gin.",
      type: "🍹 Ready-to-serve Long Island iced tea",
      badges: [{ label: "34 PROOF", score: "17% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists 17% ABV. The 1.75 L retailer description also names whisky and gin. Check the shelf label before publishing the complete blend.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-captain-morgan-long-island-iced-tea.webp", altText: "Captain Morgan Long Island Iced Tea bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd22", title: "1.75L Bottle", price: { amount: "14.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-23",
      title: "Captain Morgan Tropical Punch - 1.75 L",
      handle: "captain-morgan-tropical-punch",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍸 Caribbean rum, natural tropical flavors, caramel and certified colors",
      type: "🍹 Ready-to-serve tropical rum punch",
      badges: [{ label: "26 PROOF", score: "13% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer identifies pineapple, orange and coconut flavors. The U.S. 1.75 L listing identifies domestic manufacture.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-captain-morgan-tropical-punch.webp", altText: "Captain Morgan Tropical Punch bottle with a rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd23", title: "1.75L Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-24",
      title: "Chi-Chi's Orange Cream Cocktail - 1.75 L",
      handle: "chi-chis-orange-cream-175l",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍊 Vodka with orange and vanilla cream flavors",
      type: "🍹 Ready-to-drink orange cream cocktail",
      badges: [{ label: "25 PROOF", score: "12.5% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The ready-to-serve 1.75 L cocktail is 25 proof. Its orange and vanilla flavors recall an orange cream ice pop.",
      priceRange: { minVariantPrice: { amount: "11.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-chi-chis-orange-cream-175l.webp", altText: "Chi-Chi's Orange Cream 1.75L bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd24", title: "1.75L Bottle", price: { amount: "11.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-25",
      title: "Jose Cuervo Golden Margarita Strawberry Cocktail - 1.75 L",
      handle: "jose-cuervo-golden-strawberry-margarita-175l",
      category: "READY_TO_ENJOY",
      country: "🇲🇽 Mexico",
      composition: "🍓 Jose Cuervo tequila from Jalisco, triple sec liqueur, pure agave nectar, lime and strawberry flavor. Contains certified color and caramel color.",
      type: "🍹 Ready-to-serve strawberry margarita",
      badges: [{ label: "25.4 PROOF", score: "12.7% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. back label for UPC 811538013314 identifies Jose Cuervo in Lawrenceburg, Indiana as the producer and lists triple sec liqueur. North Carolina ABC confirms 25.4 proof.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-jose-cuervo-golden-strawberry-margarita-175l.webp", altText: "Jose Cuervo Golden Strawberry Margarita 1.75L bottle with coupe glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd25", title: "1.75L Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-26",
      title: "Carolans Peanut Butter Irish Cream - 750 mL",
      handle: "carolans-peanut-butter-irish-cream",
      category: "READY_TO_ENJOY",
      country: "🇮🇪 Ireland",
      composition: "🥜 Irish whiskey, Irish dairy cream and honey, with peanut butter flavor",
      type: "🍹 Peanut butter-flavored Irish cream liqueur",
      badges: [{ label: "34 PROOF", score: "17% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer identifies this U.S. 750 mL expression as 34 proof.",
      priceRange: { minVariantPrice: { amount: "22.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-carolans-peanut-butter.webp", altText: "Carolans Peanut Butter Irish Cream bottle with rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd26", title: "750ml Bottle", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-27",
      title: "Carolans Salted Caramel Irish Cream - 750 mL",
      handle: "carolans-salted-caramel-irish-cream",
      category: "READY_TO_ENJOY",
      country: "🇮🇪 Ireland",
      composition: "🍯 Irish whiskey, Irish dairy cream and honey, with caramel and sea-salt flavors",
      type: "🍹 Salted caramel Irish cream liqueur",
      badges: [{ label: "34 PROOF", score: "17% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Virginia ABC lists 34 proof for this flavored Irish cream.",
      priceRange: { minVariantPrice: { amount: "22.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-carolans-salted-caramel.webp", altText: "Carolans Salted Caramel Irish Cream bottle with rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd27", title: "750ml Bottle", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-28",
      title: "Chambord Black Raspberry Liqueur - 700 mL",
      handle: "chambord-black-raspberry-liqueur-700ml",
      category: "READY_TO_ENJOY",
      country: "🇫🇷 France",
      composition: "🍇 Raspberries, blackberries, blackcurrants, French spirits, vanilla, honey and citrus peel",
      type: "🍹 Black raspberry liqueur",
      badges: [{ label: "33 PROOF", score: "16.5% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Iowa listing matches UPC 083300001403 to a 700 mL bottle at 33 proof.",
      priceRange: { minVariantPrice: { amount: "36.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-chambord-black-raspberry-700ml.webp", altText: "Chambord Black Raspberry Liqueur 700ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd28", title: "700ml Bottle", price: { amount: "36.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-29",
      title: "Chinola Passion Fruit Liqueur - 750 mL",
      handle: "chinola-passion-fruit-liqueur-750ml",
      category: "READY_TO_ENJOY",
      country: "🇩🇴 Dominican Republic",
      composition: "🥭 Fresh passion fruit and neutral cane spirit",
      type: "🍹 Passion fruit liqueur",
      badges: [{ label: "42 PROOF", score: "21% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Made and bottled in the Dominican Republic with locally grown passion fruit. The producer lists 42 proof.",
      priceRange: { minVariantPrice: { amount: "29.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-chinola-passion-fruit-750ml.webp", altText: "Chinola Passion Fruit Liqueur 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd29", title: "750ml Bottle", price: { amount: "29.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-30",
      title: "Cointreau Orange Liqueur - 750 mL",
      handle: "cointreau-orange-liqueur-750ml",
      category: "READY_TO_ENJOY",
      country: "🇫🇷 France",
      composition: "🍊 Sweet and bitter orange peels, sugar-beet neutral alcohol, sugar and water",
      type: "🍹 Orange liqueur (triple sec)",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The original clear orange liqueur is distilled in Angers.",
      priceRange: { minVariantPrice: { amount: "41.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-cointreau-lunique-750ml.webp", altText: "Cointreau L'Unique Orange Liqueur 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd30", title: "750ml Bottle", price: { amount: "41.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-31",
      title: "Patrón Citrónge Orange Liqueur - 1 L",
      handle: "patron-citronge-orange-liqueur-1l",
      category: "READY_TO_ENJOY",
      country: "🇲🇽 Mexico",
      composition: "🍊 Distilled spirit and orange flavor; current recipe uses a tequila base",
      type: "🍹 Orange liqueur (triple sec)",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 1 L packaging reference and North Carolina list 35%. Maine lists 40% for the same UPC, and Patrón’s current US page lists 30%. Read the shelf label before using the proof or formula.",
      priceRange: { minVariantPrice: { amount: "30.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-patron-citronge-orange-1l.webp", altText: "Patron Citronge Orange Liqueur 1L bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd31", title: "1L Bottle", price: { amount: "30.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-32",
      title: "Cantera Negra Café Coffee Liqueur - 750 mL",
      handle: "cantera-negra-cafe-coffee-liqueur-750ml",
      category: "READY_TO_ENJOY",
      country: "🇲🇽 Mexico",
      composition: "☕ Coffee blended with 100% blue agave spirit",
      type: "🍹 Coffee and agave liqueur",
      badges: [{ label: "40 PROOF", score: "20% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. 750 mL label gives 40 proof and identifies this as a coffee liqueur.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-cantera-negra-cafe-750ml.webp", altText: "Cantera Negra Cafe Coffee Liqueur 750ml bottle with shot glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd32", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-33",
      title: "Caravella Limoncello - 750 mL",
      handle: "caravella-limoncello-originale",
      category: "READY_TO_ENJOY",
      country: "🇮🇹 Italy",
      composition: "🍋 Grain spirit infused with lemon juice and peel",
      type: "🍹 Italian lemon liqueur",
      badges: [{ label: "56 PROOF", score: "28% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "North Carolina lists this UPC at 56 proof and 750 mL. A retailer also lists a 32% bottling. Check the shelf label.",
      priceRange: { minVariantPrice: { amount: "18.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-caravella-limoncello.webp", altText: "Caravella Limoncello Originale bottle with cordial glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd33", title: "750ml Bottle", price: { amount: "18.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-34",
      title: "Caravella Orangecello - 750 mL",
      handle: "caravella-orangecello-originale",
      category: "READY_TO_ENJOY",
      country: "🇮🇹 Italy",
      composition: "🍊 Grain spirit, Sicilian orange peel, orange juice and sugar",
      type: "🍹 Italian orange liqueur",
      badges: [{ label: "56 PROOF", score: "28% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Maine lists this UPC at 56 proof. A 750 mL retailer listing gives 30% instead. Check the shelf label.",
      priceRange: { minVariantPrice: { amount: "22.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-caravella-orangecello.webp", altText: "Caravella Orangecello Originale bottle with cordial glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd34", title: "750ml Bottle", price: { amount: "22.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-35",
      title: "Carolans Original Irish Cream - 375 mL",
      handle: "carolans-irish-cream-750ml",
      category: "READY_TO_ENJOY",
      country: "🇮🇪 Ireland",
      composition: "🍸 Irish whiskey, Irish dairy cream and honey",
      type: "🍹 Original Irish cream liqueur",
      badges: [{ label: "34 PROOF", score: "17% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. distributor's filing lists this 375 mL UPC at 34 proof.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-carolans-irish-cream-750ml.webp", altText: "Carolans Original Irish Cream - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd35", title: "375ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-36",
      title: "Carolans Original Irish Cream - 750 mL",
      handle: "carolans-irish-cream-175l",
      category: "READY_TO_ENJOY",
      country: "🇮🇪 Ireland",
      composition: "🍸 Irish whiskey, Irish dairy cream and honey",
      type: "🍹 Original Irish cream liqueur",
      badges: [{ label: "34 PROOF", score: "17% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Iowa confirms the 750 mL UPC and 34 proof.",
      priceRange: { minVariantPrice: { amount: "17.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-carolans-irish-cream-175l.webp", altText: "Carolans Original Irish Cream - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd36", title: "750ml Bottle", price: { amount: "17.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-37",
      title: "Delola Bella Berry Vodka Spritz - 750 mL",
      handle: "delola-spritz-bella-berry-750ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍸 Vodka, berries and hibiscus",
      type: "🍹 Sparkling vodka cocktail",
      badges: [{ label: "21 PROOF", score: "10.5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. label approval for the 10.5% Bella Berry Vodka Spritz identifies the applicant in Clermont, Kentucky.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-delola-spritz-bella-berry-750ml.webp", altText: "Delola Bella Berry Vodka Spritz - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd37", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-38",
      title: "Evan Williams Spiced Apple Cider - 750 mL",
      handle: "evan-williams-spiced-cider",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍏 Apple cider liqueur blended with aged bourbon whiskey",
      type: "🍹 Bourbon and spiced apple cider cocktail",
      badges: [{ label: "34 PROOF", score: "17% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Evan Williams lists its seasonal spiced apple cider at 34 proof. North Carolina confirms the 750 mL SKU.",
      priceRange: { minVariantPrice: { amount: "9.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-evan-williams-spiced-cider.webp", altText: "Evan Williams Spiced Apple Cider - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd38", title: "750ml Bottle", price: { amount: "9.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-39",
      title: "Daily’s Blue Hawaiian Frozen Cocktail Pouch - 295 mL",
      handle: "dailys-blue-hawaiian-frozen-cocktail-295ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍸 Wine with pineapple, coconut and citrus flavors",
      type: "🍹 Frozen wine cocktail",
      badges: [{ label: "10 PROOF", score: "5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Daily’s lists 1% juice and a serving of one 295 mL pouch.",
      priceRange: { minVariantPrice: { amount: "3.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-dailys-blue-hawaiian-295ml.webp", altText: "Daily’s Blue Hawaiian Frozen Cocktail Pouch - 295 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd39", title: "295ml Bottle", price: { amount: "3.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-40",
      title: "Daily’s Strawberry Daiquiri Frozen Cocktail Pouch - 295 mL",
      handle: "dailys-strawberry-daiquiri-frozen-cocktail-295ml",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍓 Wine with strawberry flavor",
      type: "🍹 Frozen wine cocktail",
      badges: [{ label: "10 PROOF", score: "5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Daily’s lists 1% juice and a serving of one 295 mL pouch.",
      priceRange: { minVariantPrice: { amount: "3.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-dailys-strawberry-daiquiri-295ml.webp", altText: "Daily’s Strawberry Daiquiri Frozen Cocktail Pouch - 295 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd40", title: "295ml Bottle", price: { amount: "3.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-rtd-41",
      title: "Jack Daniel’s Winter Jack Tennessee Cider - 750 mL",
      handle: "jack-daniels-winter-jack-spiced-apple-punch",
      category: "READY_TO_ENJOY",
      country: "🇺🇸 United States",
      composition: "🍏 Apple cider liqueur, Old No. 7 Tennessee whiskey and seasonal spices",
      type: "🍹 Spiced apple cider and whiskey punch",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The U.S. Winter Jack release is a 30-proof seasonal cider punch.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/rtd-jack-daniels-winter-jack-spiced-apple-punch.webp", altText: "Jack Daniel’s Winter Jack Tennessee Cider - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/rtd41", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
];

// Uploaded & Curated 8 Products for Beyond the Classics Category
const BEYOND_THE_CLASSICS_PRODUCTS = [
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-1",
      title: "Berentzen Apple Liqueur - 750 mL",
      handle: "berentzen-apple-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇩🇪 Germany",
      composition: "🍏 Imported Apple Liqueur",
      type: "🍏 Apple Liqueur",
      badges: [{ label: "40 PROOF", score: "20% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Berentzen Apple imported finest apple liqueur crafted from the original recipe of the House of Berentzen since 1758. Product of Germany, 750 mL at 20% ALC./VOL.",
      priceRange: { minVariantPrice: { amount: "28.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-berentzen-apple-liqueur-750ml.webp", altText: "Berentzen Apple Imported Apple Liqueur 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond1", title: "750ml Bottle", price: { amount: "28.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-2",
      title: "The Bitter Truth Apricot Liqueur - 750 mL",
      handle: "bitter-truth-apricot-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇩🇪 Germany",
      composition: "🍑 Apricot Liqueur",
      type: "🍑 Fruit Liqueur",
      badges: [{ label: "44 PROOF", score: "22% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Bitter Truth Apricot Liqueur (Est. 2006). Product of Germany, 750 mL bottled at 22% ALC./VOL.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-bitter-truth-apricot-liqueur-750ml.webp", altText: "The Bitter Truth Apricot Liqueur 750ml bottle with cordial glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond2", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-3",
      title: "The Bitter Truth Elderflower Liqueur - 750 mL",
      handle: "bitter-truth-elderflower-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇩🇪 Germany",
      composition: "🌼 Elderflower Liqueur",
      type: "🌼 Floral Liqueur",
      badges: [{ label: "44 PROOF", score: "22% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Bitter Truth Elderflower Liqueur (Est. 2006). Product of Germany, 750 mL bottled at 22% ALC./VOL.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-bitter-truth-elderflower-liqueur-750ml.webp", altText: "The Bitter Truth Elderflower Liqueur 750ml bottle with cordial glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond3", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-4",
      title: "Campari Bitter Liqueur - 375 mL",
      handle: "campari-bitter-liqueur-375ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇮🇹 Italy",
      composition: "🍊 Italian Bitter Liqueur",
      type: "🍸 Bitter Aperitivo",
      badges: [{ label: "48 PROOF", score: "24% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Campari Milano Bitter Liqueur (Since 1860) by Davide Campari Milano. 375 mL bottled at 24% ALC./VOL.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-campari-bitter-375ml.webp", altText: "Campari Bitter Liqueur 375ml bottle with rocks glass on ice" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond4", title: "375ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-5",
      title: "Campari Bitter Liqueur - 750 mL",
      handle: "campari-bitter-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇮🇹 Italy",
      composition: "🍊 Italian Bitter Liqueur",
      type: "🍸 Bitter Aperitivo",
      badges: [{ label: "48 PROOF", score: "24% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Campari Milano Bitter Liqueur by Davide Campari Milano. Product of Italy, 750 mL bottled at 24% ALC./VOL.",
      priceRange: { minVariantPrice: { amount: "35.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-campari-bitter-750ml.webp", altText: "Campari Bitter Liqueur 750ml bottle with rocks glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond5", title: "750ml Bottle", price: { amount: "35.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-6",
      title: "The Bitter Truth Grapefruit Bitters - 200 mL",
      handle: "bitter-truth-grapefruit-bitters-200ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇩🇪 Germany",
      composition: "🍊 All-Natural Grapefruit Bitters",
      type: "🥃 Cocktail Bitters",
      badges: [{ label: "88 PROOF", score: "44% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Bitter Truth Grapefruit Bitters (Est. 2006), ideal as an all-natural cocktail flavoring. Product of Germany, 200 mL at ALC. 44% VOL. (88 Proof).",
      priceRange: { minVariantPrice: { amount: "21.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-bitter-truth-grapefruit-bitters-200ml.webp", altText: "The Bitter Truth Grapefruit Bitters 200ml bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond6", title: "200ml Bottle", price: { amount: "21.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-7",
      title: "The Bitter Truth Orange Bitters - 200 mL",
      handle: "bitter-truth-orange-bitters-200ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇩🇪 Germany",
      composition: "🍊 All-Natural Orange Bitters",
      type: "🥃 Cocktail Bitters",
      badges: [{ label: "78 PROOF", score: "39% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Bitter Truth Orange Bitters (Est. 2006), all-natural cocktail flavoring. Product of Germany, 200 mL at ALC. 39% VOL. (78 Proof).",
      priceRange: { minVariantPrice: { amount: "21.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-bitter-truth-orange-bitters-200ml.webp", altText: "The Bitter Truth Orange Bitters 200ml bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond7", title: "200ml Bottle", price: { amount: "21.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-8",
      title: "The Bitter Truth Old Time Aromatic Bitters - 200 mL",
      handle: "bitter-truth-aromatic-bitters-200ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇩🇪 Germany",
      composition: "🌿 Aromatic Cocktail Bitters",
      type: "🥃 Cocktail Bitters",
      badges: [{ label: "78 PROOF", score: "39% ABV" }],
      batchLabel: "B4",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Bitter Truth Old Time Aromatic Bitters (Est. 2006), the liquid spice cocktail flavoring. Product of Germany, 200 mL at ALC. 39% VOL. (78 Proof).",
      priceRange: { minVariantPrice: { amount: "21.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-bitter-truth-aromatic-bitters-200ml.webp", altText: "The Bitter Truth Old Time Aromatic Bitters 200ml bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond8", title: "200ml Bottle", price: { amount: "21.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-9",
      title: "Christian Brothers Honey Flavored Brandy - 750 mL",
      handle: "christian-brothers-honey-brandy-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍯 Grape brandy and natural honey",
      type: "🥃 Honey-flavored brandy",
      badges: [{ label: "60 PROOF", score: "30% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Combines American brandy with honey. The 750 mL honey expression is bottled at 60 proof.",
      priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-christian-brothers-honey-750ml.webp", altText: "The Christian Brothers Honey Brandy 750ml bottle with Glencairn glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond9", title: "750ml Bottle", price: { amount: "12.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-10",
      title: "Copper & Kings American Craft Brandy - 750 mL",
      handle: "copper-and-kings-american-brandy-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Grape wine distilled into brandy",
      type: "🥃 American grape brandy",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 90-proof American Craft Brandy is copper-pot distilled and matured in Kentucky bourbon barrels.",
      priceRange: { minVariantPrice: { amount: "38.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-copper-and-kings-american-brandy-750ml.webp", altText: "Copper & Kings American Brandy 750ml bottle with tasting glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond10", title: "750ml Bottle", price: { amount: "38.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-11",
      title: "Christian Brothers VS Brandy - 750 mL",
      handle: "christian-brothers-vs-brandy-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Grape brandy and natural flavors",
      type: "🥃 VS brandy with natural flavors",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B5",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Oak-aged grape brandy. The producer identifies CB Vineyards in Bardstown, Kentucky, as the bottler.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-christian-brothers-vs-750ml.webp", altText: "The Christian Brothers VS Very Smooth Brandy 750ml bottle with snifter glass" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond11", title: "750ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-12",
      title: "Dolin Dry Vermouth de Chambéry - 750 mL",
      handle: "dolin-dry-vermouth-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇫🇷 France",
      composition: "🍇 Ugni blanc wine, fortifying spirit and a blend of botanicals and spices",
      type: "🥃 Dry French vermouth",
      badges: [{ label: "35 PROOF", score: "17.5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Dolin describes a blend of 15 botanicals and spices. The US importer lists the 750 mL bottle at 17.5%.",
      priceRange: { minVariantPrice: { amount: "15.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dolin-dry-vermouth-750ml.webp", altText: "Dolin Dry Vermouth de Chambéry - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond12", title: "750ml Bottle", price: { amount: "15.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-13",
      title: "Dolin Rouge Vermouth de Chambéry - 750 mL",
      handle: "dolin-rouge-vermouth-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇫🇷 France",
      composition: "🍇 Ugni blanc wine, fortifying spirit, sugar and botanicals including coriander, hyssop and rhubarb",
      type: "🥃 Sweet red French vermouth",
      badges: [{ label: "32 PROOF", score: "16% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists more than 30 plants and spices. The US importer identifies this sweet vermouth as Rouge.",
      priceRange: { minVariantPrice: { amount: "15.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dolin-rouge-vermouth-750ml.webp", altText: "Dolin Rouge Vermouth de Chambéry - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond13", title: "750ml Bottle", price: { amount: "15.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-14",
      title: "Del Maguey Vida Clásico Mezcal - 750 mL",
      handle: "del-maguey-vida-clasico-mezcal-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇲🇽 Mexico",
      composition: "🍇 Espadín agave (Agave angustifolia)",
      type: "🥃 Espadín mezcal",
      badges: [{ label: "84 PROOF", score: "42% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Del Maguey lists the original Vida Clásico from this village at 42% ABV.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-del-maguey-vida-clasico-750ml.webp", altText: "Del Maguey Vida Clásico Mezcal - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond14", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-15",
      title: "Dr. McGillicuddy's Butterscotch Liqueur - 750 mL",
      handle: "dr-mcgillicuddys-butterscotch-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇨🇦 Canada",
      composition: "🍇 Sweetened spirit with butterscotch flavor",
      type: "🥃 Butterscotch liqueur",
      badges: [{ label: "42 PROOF", score: "21% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US listing identifies Canadian origin. The Quebec liquor board lists the 750 mL product at 21%.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dr-mcgillicuddys-butterscotch-750ml.webp", altText: "Dr. McGillicuddy's Butterscotch Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond15", title: "750ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-16",
      title: "Dr. McGillicuddy's Cherry Liqueur - 750 mL",
      handle: "dr-mcgillicuddys-cherry-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇨🇦 Canada",
      composition: "🍒 Sweetened spirit with cherry flavor",
      type: "🥃 Cherry schnapps liqueur",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "North Carolina matches the 750 mL US barcode to 30 proof.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dr-mcgillicuddys-cherry-750ml.webp", altText: "Dr. McGillicuddy's Cherry Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond16", title: "750ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-17",
      title: "Dr. McGillicuddy's Mentholmint Liqueur - 750 mL",
      handle: "dr-mcgillicuddys-mentholmint-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇨🇦 Canada",
      composition: "🍇 Sweetened spirit with menthol and mint flavor",
      type: "🥃 Mint schnapps liqueur",
      badges: [{ label: "48 PROOF", score: "24% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL US bottle states Product of Canada and 48 proof.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dr-mcgillicuddys-mentholmint-750ml.webp", altText: "Dr. McGillicuddy's Mentholmint Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond17", title: "750ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-18",
      title: "Dr. McGillicuddy's Root Beer Liqueur - 750 mL",
      handle: "dr-mcgillicuddys-root-beer-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇨🇦 Canada",
      composition: "🍇 Sweetened spirit with root beer flavor",
      type: "🥃 Root-beer-flavored liqueur",
      badges: [{ label: "42 PROOF", score: "21% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The Clover name omits the bottle size. North Carolina lists this UPC as 750 mL and 42 proof.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dr-mcgillicuddys-root-beer-750ml.webp", altText: "Dr. McGillicuddy's Root Beer Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond18", title: "750ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-19",
      title: "El Dorado Golden Rum Cream Liqueur - 750 mL",
      handle: "el-dorado-rum-cream-liquor-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇬🇾 Guyana",
      composition: "🍇 Aged Demerara rum blended with dairy cream",
      type: "🥃 Rum cream liqueur",
      badges: [{ label: "33 PROOF", score: "16.5% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "North Carolina confirms 33 proof for this 750 mL UPC. Contains dairy.",
      priceRange: { minVariantPrice: { amount: "21.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-el-dorado-rum-cream-750ml.webp", altText: "El Dorado Golden Rum Cream Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond19", title: "750ml Bottle", price: { amount: "21.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-20",
      title: "Amaretto di Amore Liqueur - 750 mL",
      handle: "di-amore-amaretto-superiore-liqueur",
      category: "BEYOND_THE_CLASSICS",
      country: "🇮🇹 Italy",
      composition: "🍇 Sweetened spirit with apricot essence and an almond flavor",
      type: "🥃 Amaretto liqueur",
      badges: [{ label: "42 PROOF", score: "21% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 750 mL bottle is 42 proof.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-di-amore-amaretto.webp", altText: "Amaretto di Amore Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond20", title: "750ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-21",
      title: "D’USSÉ VSOP Cognac - 200 mL",
      handle: "dusse-vsop-cognac",
      category: "BEYOND_THE_CLASSICS",
      country: "🇫🇷 France",
      composition: "🍇 Oak-aged eaux-de-vie distilled from grape wine",
      type: "🥃 VSOP cognac",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "D’USSÉ produces this VSOP at Château de Cognac. The US 200 mL bottle is 80 proof.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dusse-vsop-cognac.webp", altText: "D’USSÉ VSOP Cognac - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond21", title: "200ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-22",
      title: "DeKuyper Buttershots Butterscotch Schnapps - 375 mL",
      handle: "dekuyper-buttershots-schnapps-375ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Sweetened spirit with butterscotch flavor",
      type: "🥃 Butterscotch schnapps liqueur",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 375 mL US bottle is 30 proof.",
      priceRange: { minVariantPrice: { amount: "6.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dekuyper-buttershots-375ml.webp", altText: "DeKuyper Buttershots Butterscotch Schnapps - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond22", title: "375ml Bottle", price: { amount: "6.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-23",
      title: "DeKuyper Dark Crème de Cacao Liqueur - 750 mL",
      handle: "dekuyper-creme-de-cocoa-liqueur",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍫 Sweetened spirit with African cacao and Madagascar vanilla",
      type: "🥃 Dark chocolate liqueur",
      badges: [{ label: "48 PROOF", score: "24% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies the dark crème de cacao. North Carolina lists the 750 mL bottle at 48 proof.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dekuyper-creme-de-cocoa.webp", altText: "DeKuyper Dark Crème de Cacao Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond23", title: "750ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-24",
      title: "DeKuyper Triple Sec - 1 L",
      handle: "dekuyper-triple-sec-liqueur-1l",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍊 Sweetened spirit with orange flavor",
      type: "🥃 Orange liqueur (triple sec)",
      badges: [{ label: "48 PROOF", score: "24% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 1 L bottle label states 48 proof.",
      priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dekuyper-triple-sec-1l.webp", altText: "DeKuyper Triple Sec - 1 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond24", title: "1L Bottle", price: { amount: "12.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-25",
      title: "DeKuyper Watermelon Pucker Schnapps - 750 mL",
      handle: "dekuyper-pucker-watermelon-schnapps-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍉 Sweetened spirit with watermelon flavor",
      type: "🥃 Watermelon schnapps liqueur",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies the 750 mL plastic (PET) bottle at 30 proof.",
      priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dekuyper-pucker-watermelon-750ml.webp", altText: "DeKuyper Watermelon Pucker Schnapps - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond25", title: "750ml Bottle", price: { amount: "12.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-26",
      title: "DeKuyper Triple Sec - 375 mL",
      handle: "dekuyper-triple-sec-liqueur-375ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍊 Sweetened spirit with orange flavor",
      type: "🥃 Orange liqueur (triple sec)",
      badges: [{ label: "48 PROOF", score: "24% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 375 mL bottle label states 48 proof.",
      priceRange: { minVariantPrice: { amount: "6.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dekuyper-triple-sec-375ml.webp", altText: "DeKuyper Triple Sec - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond26", title: "375ml Bottle", price: { amount: "6.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-27",
      title: "E&J XO Brandy - 750 mL",
      handle: "ej-xo-brandy",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Oak-aged distillate of California grape wine",
      type: "🥃 American XO grape brandy",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The black-label XO is the brand’s extra-smooth expression.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-ej-xo-brandy.webp", altText: "E&J XO Brandy - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond27", title: "750ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-28",
      title: "E&J Peach Flavored Brandy - 750 mL",
      handle: "ej-peach-flavored-brandy-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍑 California grape brandy with peach flavor",
      type: "🥃 Peach-flavored brandy",
      badges: [{ label: "60 PROOF", score: "30% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "North Carolina lists this exact 750 mL peach UPC at 60 proof.",
      priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-ej-peach-brandy-750ml.webp", altText: "E&J Peach Flavored Brandy - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond28", title: "750ml Bottle", price: { amount: "12.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-29",
      title: "Dorda Double Chocolate Liqueur - 750 mL",
      handle: "dorda-double-chocolate-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇵🇱 Poland",
      composition: "🍫 Dark chocolate, milk and Chopin Rye Vodka",
      type: "🥃 Chocolate liqueur",
      badges: [{ label: "36 PROOF", score: "18% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer’s US technical sheet lists milk in this 36-proof chocolate liqueur.",
      priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dorda-double-chocolate-750ml.webp", altText: "Dorda Double Chocolate Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond29", title: "750ml Bottle", price: { amount: "19.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-30",
      title: "D'USSÉ VSOP Cognac - 1.75 L",
      handle: "dusse-vsop-cognac-175l",
      category: "BEYOND_THE_CLASSICS",
      country: "🇫🇷 France",
      composition: "🍇 Grape wine distilled into eaux-de-vie, then aged in oak",
      type: "🥃 VSOP Cognac",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The VSOP blend ages at least four and a half years in the château’s cellars.",
      priceRange: { minVariantPrice: { amount: "99.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dusse-vsop-cognac-175l.webp", altText: "D'USSÉ VSOP Cognac - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond30", title: "1.75L Bottle", price: { amount: "99.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-31",
      title: "E&J VS Brandy - 750 mL",
      handle: "ej-vs-brandy",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Distillate of wine made from California grapes",
      type: "🥃 American VS grape brandy",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This 750 mL original VS bottling is aged in oak and bottled at 80 proof.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-ej-vs-brandy.webp", altText: "E&J VS Brandy - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond31", title: "750ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-32",
      title: "E&J VSOP Grand Blue Brandy - 750 mL",
      handle: "ej-grand-blue-vsop-brandy",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Oak-aged distillate of California grape wine",
      type: "🥃 American VSOP grape brandy",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Grand Blue is E&J’s VSOP expression, bottled at 80 proof.",
      priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-ej-grand-blue-vsop-brandy.webp", altText: "E&J VSOP Grand Blue Brandy - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond32", title: "750ml Bottle", price: { amount: "12.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-33",
      title: "Dr. McGillicuddy's Apple Pie Liqueur - 750 mL",
      handle: "dr-mcgillicuddys-apple-pie-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇨🇦 Canada",
      composition: "🍏 Sweetened spirit with apple and cinnamon flavors",
      type: "🥃 Apple-pie-flavored liqueur",
      badges: [{ label: "42 PROOF", score: "21% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The apple pie expression is bottled at 42 proof.",
      priceRange: { minVariantPrice: { amount: "16.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dr-mcgillicuddys-apple-pie-750ml.webp", altText: "Dr. McGillicuddy's Apple Pie Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond33", title: "750ml Bottle", price: { amount: "16.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-34",
      title: "E&J VS Brandy - 375 mL",
      handle: "ej-vs-brandy-375ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Distillate of wine made from California grapes",
      type: "🥃 American VS grape brandy",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This 375 mL original VS bottling is aged in oak and bottled at 80 proof.",
      priceRange: { minVariantPrice: { amount: "6.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-ej-vs-brandy-375ml.webp", altText: "E&J VS Brandy - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond34", title: "375ml Bottle", price: { amount: "6.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-35",
      title: "Disaronno Originale Amaretto - 375 mL",
      handle: "disaronno-originale-amaretto-375ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇮🇹 Italy",
      composition: "🍇 Alcohol, water, sugar, flavoring, glucose syrup and caramel",
      type: "🥃 Amaretto liqueur",
      badges: [{ label: "56 PROOF", score: "28% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Disaronno Originale in the 375 mL bottle. The maker describes an almond and vanilla aroma.",
      priceRange: { minVariantPrice: { amount: "20.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-disaronno-originale-375ml.webp", altText: "Disaronno Originale Amaretto - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond35", title: "375ml Bottle", price: { amount: "20.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-36",
      title: "Disaronno Originale Amaretto - 200 mL",
      handle: "disaronno-originale-amaretto-200ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇮🇹 Italy",
      composition: "🍇 Alcohol, water, sugar, flavoring, glucose syrup and caramel",
      type: "🥃 Amaretto liqueur",
      badges: [{ label: "56 PROOF", score: "28% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Disaronno Originale in the 200 mL bottle. The maker describes an almond and vanilla aroma.",
      priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-disaronno-originale-200ml.webp", altText: "Disaronno Originale Amaretto - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond36", title: "200ml Bottle", price: { amount: "12.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-37",
      title: "Disaronno Originale Amaretto - 750 mL",
      handle: "disaronno-originale-amaretto-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇮🇹 Italy",
      composition: "🍇 Alcohol, water, sugar, flavoring, glucose syrup and caramel",
      type: "🥃 Amaretto liqueur",
      badges: [{ label: "56 PROOF", score: "28% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Disaronno Originale in the 750 mL bottle. The maker describes an almond and vanilla aroma.",
      priceRange: { minVariantPrice: { amount: "32.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-disaronno-originale-750ml.webp", altText: "Disaronno Originale Amaretto - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond37", title: "750ml Bottle", price: { amount: "32.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-38",
      title: "DeKuyper Green Crème de Menthe Liqueur - 750 mL",
      handle: "dekuyper-creme-de-menthe-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Sweetened spirit flavored with mint leaves",
      type: "🥃 Green mint liqueur",
      badges: [{ label: "60 PROOF", score: "30% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The barcode identifies green crème de menthe. The US listing is 60 proof.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dekuyper-creme-de-menthe-750ml.webp", altText: "DeKuyper Green Crème de Menthe Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond38", title: "750ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-39",
      title: "DeKuyper Hot Damn! Cinnamon Schnapps - 750 mL",
      handle: "dekuyper-hot-damn-cinnamon-schnapps-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Sweetened spirit with cinnamon flavor",
      type: "🥃 Cinnamon schnapps liqueur",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "North Carolina identifies this Hot Damn! expression as 30 proof.",
      priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dekuyper-hot-damn-750ml.webp", altText: "DeKuyper Hot Damn! Cinnamon Schnapps - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond39", title: "750ml Bottle", price: { amount: "12.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-40",
      title: "DeKuyper Peachtree Peach Schnapps - 750 mL",
      handle: "dekuyper-peachtree-schnapps-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍑 Sweetened spirit with peach flavor",
      type: "🥃 Peach schnapps liqueur",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL US bottle is 30 proof.",
      priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dekuyper-peachtree-750ml.webp", altText: "DeKuyper Peachtree Peach Schnapps - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond40", title: "750ml Bottle", price: { amount: "12.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-41",
      title: "DeKuyper Sour Apple Pucker Schnapps - 750 mL",
      handle: "dekuyper-pucker-sour-apple-schnapps-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍏 Sweetened spirit with tart green apple flavor",
      type: "🥃 Sour apple schnapps liqueur",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL US bottle is 30 proof.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-dekuyper-pucker-sour-apple-750ml.webp", altText: "DeKuyper Sour Apple Pucker Schnapps - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond41", title: "750ml Bottle", price: { amount: "14.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-42",
      title: "Everclear 190 Proof Grain Alcohol - 200 mL",
      handle: "everclear-190-proof-grain-alcohol",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Neutral alcohol distilled from American grain",
      type: "🥃 Neutral grain spirit",
      badges: [{ label: "190 PROOF", score: "95% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Luxco’s product specifications identify the 200 mL SKU as the 190-proof version.",
      priceRange: { minVariantPrice: { amount: "6.29", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-everclear-190-grain-alcohol.webp", altText: "Everclear 190 Proof Grain Alcohol - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond42", title: "200ml Bottle", price: { amount: "6.29", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-43",
      title: "Everclear 190 Proof Grain Alcohol - 375 mL",
      handle: "everclear-190-proof-grain-alcohol-flask",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Neutral alcohol distilled from American grain",
      type: "🥃 Neutral grain spirit",
      badges: [{ label: "190 PROOF", score: "95% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Luxco’s product specifications identify the 375 mL SKU as the 190-proof version.",
      priceRange: { minVariantPrice: { amount: "11.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-everclear-190-grain-alcohol-flask.webp", altText: "Everclear 190 Proof Grain Alcohol - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond43", title: "375ml Bottle", price: { amount: "11.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-44",
      title: "Fee Brothers Cherry Bitters - 150 mL",
      handle: "fee-brothers-cherry-bitters-150ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍒 Water, vegetable glycerin, cherry and other flavorings, nutmeg extract and citric acid",
      type: "🥃 Cherry cocktail bitters",
      badges: [{ label: "9.6 PROOF", score: "4.8% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Fee Brothers publishes 4.8% ABV for its 150 mL cherry bitters.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-fee-brothers-cherry-bitters-150ml.webp", altText: "Fee Brothers Cherry Bitters - 150 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond44", title: "150ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-45",
      title: "Fee Brothers Cranberry Bitters - 150 mL",
      handle: "fee-brothers-cranberry-bitters-150ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Water, glycerin, cranberry and other flavorings, and citric acid",
      type: "🥃 Cranberry cocktail bitters",
      badges: [{ label: "8.2 PROOF", score: "4.1% ABV" }],
      batchLabel: "B6",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Fee Brothers publishes 4.1% ABV for its 150 mL cranberry bitters.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-fee-brothers-cranberry-bitters-150ml.webp", altText: "Fee Brothers Cranberry Bitters - 150 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond45", title: "150ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-46",
      title: "Gallo Extra Dry Vermouth - 750 mL",
      handle: "gallo-extra-dry-vermouth",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Grape wine fortified with spirit and flavored with herbs and spices",
      type: "🥃 Extra dry vermouth",
      badges: [{ label: "32 PROOF", score: "16% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL California extra dry vermouth is bottled at 16% ABV.",
      priceRange: { minVariantPrice: { amount: "4.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-gallo-extra-dry-vermouth.webp", altText: "Gallo Extra Dry Vermouth - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond46", title: "750ml Bottle", price: { amount: "4.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-47",
      title: "Gallo Sweet Vermouth - 750 mL",
      handle: "gallo-sweet-vermouth",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Sweetened fortified grape wine flavored with herbs and spices",
      type: "🥃 Sweet vermouth",
      badges: [{ label: "32 PROOF", score: "16% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The label identifies Gallo Vineyards in Modesto as the vintner and bottler.",
      priceRange: { minVariantPrice: { amount: "4.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-gallo-sweet-vermouth.webp", altText: "Gallo Sweet Vermouth - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond47", title: "750ml Bottle", price: { amount: "4.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-48",
      title: "Galliano L’Autentico Herbal Liqueur - 750 mL",
      handle: "galliano-lautentico-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇮🇹 Italy",
      composition: "🍇 Botanical infusions and distillates including anise, vanilla, peppermint and juniper",
      type: "🥃 Herbal liqueur",
      badges: [{ label: "84.6 PROOF", score: "42.3% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The reference label reads “Distilled in Italy.” A separate US 750 mL label names Holland as country of origin. Check the shelf bottle’s country statement.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-galliano-lautentico-750ml.webp", altText: "Galliano L’Autentico Herbal Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond48", title: "750ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-49",
      title: "Goldschläger Cinnamon Schnapps - 750 mL",
      handle: "goldschlager-cinnamon-schnapps-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇨🇦 Canada",
      composition: "🌶️ Sweetened cinnamon-flavored spirit with edible gold flakes",
      type: "🥃 Cinnamon schnapps liqueur",
      badges: [{ label: "87 PROOF", score: "43.5% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US listing identifies Canada. Québec’s liquor board identifies Italian origin and Québec bottling. Check the shelf bottle for its exact origin statement.",
      priceRange: { minVariantPrice: { amount: "27.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-goldschlager-cinnamon-schnapps-750ml.webp", altText: "Goldschläger Cinnamon Schnapps - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond49", title: "750ml Bottle", price: { amount: "27.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-50",
      title: "Fernet-Branca Amaro - 750 mL",
      handle: "fernet-branca-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇮🇹 Italy",
      composition: "🍇 Spirit infused with 27 herbs, roots and spices",
      type: "🥃 Italian fernet (bitter herbal liqueur)",
      badges: [{ label: "78 PROOF", score: "39% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Fratelli Branca produces this 39% U.S. release in Milan. The full botanical recipe is proprietary.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-fernet-branca-750ml.webp", altText: "Fernet-Branca Amaro - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond50", title: "750ml Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-51",
      title: "Frangelico Hazelnut Liqueur - 750 mL",
      handle: "frangelico-hazelnut-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇮🇹 Italy",
      composition: "🌰 Hazelnuts with coffee, cocoa and vanilla distillates or extracts",
      type: "🥃 Italian hazelnut liqueur",
      badges: [{ label: "40 PROOF", score: "20% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL U.S. bottle is 40 proof and uses Frangelico’s friar-shaped bottle and cord belt.",
      priceRange: { minVariantPrice: { amount: "34.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-frangelico-hazelnut-750ml.webp", altText: "Frangelico Hazelnut Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond51", title: "750ml Bottle", price: { amount: "34.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-52",
      title: "Grand Marnier Cordon Rouge Orange Liqueur - 750 mL",
      handle: "grand-marnier-cordon-rouge-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇫🇷 France",
      composition: "🍊 French cognac, distilled bitter orange liqueur and sugar",
      type: "🥃 Cognac and orange liqueur",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 750 mL barcode identifies the 80-proof Cordon Rouge.",
      priceRange: { minVariantPrice: { amount: "43.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-grand-marnier-750ml.webp", altText: "Grand Marnier Cordon Rouge Orange Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond52", title: "750ml Bottle", price: { amount: "43.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-53",
      title: "Hard Chaw Strong Irish Whiskey Cream - 750 mL",
      handle: "hard-chaw-strong-irish-cream-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇮🇪 Ireland",
      composition: "🍇 Irish whiskey, Irish potcheen and dairy cream",
      type: "🥃 Irish whiskey cream liqueur",
      badges: [{ label: "50 PROOF", score: "25% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The brand specifies Irish production and 50 proof.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-hard-chaw-irish-cream-750ml.webp", altText: "Hard Chaw Strong Irish Whiskey Cream - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond53", title: "750ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-54",
      title: "Grand Marnier Cordon Rouge Orange Liqueur - 375 mL",
      handle: "grand-marnier-cordon-rouge-375ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇫🇷 France",
      composition: "🍊 French cognac, distilled bitter orange liqueur and sugar",
      type: "🥃 Cognac and orange liqueur",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 375 mL barcode identifies the 80-proof Cordon Rouge.",
      priceRange: { minVariantPrice: { amount: "26.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-grand-marnier-375ml.webp", altText: "Grand Marnier Cordon Rouge Orange Liqueur - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond54", title: "375ml Bottle", price: { amount: "26.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-55",
      title: "Hiram Walker Peppermint Schnapps 90 Proof - 200 mL",
      handle: "hiram-walker-peppermint-schnapps-90-200ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🌿 Spirit flavored with distilled peppermint oil",
      type: "🥃 Peppermint schnapps",
      badges: [{ label: "90 PROOF", score: "45% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "This 200 mL SKU is the 90-proof version. The brand also sells a 60-proof version under another UPC.",
      priceRange: { minVariantPrice: { amount: "4.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-hiram-walker-peppermint-90-200ml.webp", altText: "Hiram Walker Peppermint Schnapps 90 Proof - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond55", title: "200ml Bottle", price: { amount: "4.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-56",
      title: "Hiram Walker Peppermint Schnapps - 50 mL",
      handle: "hiram-walker-peppermint-schnapps-50ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🌿 Neutral grain spirit and distilled peppermint oil",
      type: "🥃 Peppermint schnapps liqueur",
      badges: [{ label: "60 PROOF", score: "30% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The retailer’s matching 50 mL barcode lists 60 proof.",
      priceRange: { minVariantPrice: { amount: "1.49", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-hiram-walker-peppermint-50ml.webp", altText: "Hiram Walker Peppermint Schnapps - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond56", title: "50ml Bottle", price: { amount: "1.49", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-57",
      title: "Hennessy V.S.O.P Privilege Cognac - 750 mL",
      handle: "hennessy-privilege-vsop-cognac",
      category: "BEYOND_THE_CLASSICS",
      country: "🇫🇷 France",
      composition: "🍇 Eaux-de-vie distilled from Ugni Blanc grape wine",
      type: "🥃 V.S.O.P Cognac",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL Privilege V.S.O.P bottle is listed at 80 proof.",
      priceRange: { minVariantPrice: { amount: "89.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-hennessy-privilege-vsop.webp", altText: "Hennessy V.S.O.P Privilege Cognac - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond57", title: "750ml Bottle", price: { amount: "89.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-58",
      title: "Hiram Walker Apricot Flavored Brandy - 750 mL",
      handle: "hiram-walker-apricot-flavored-brandy-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍑 Brandy with natural apricot flavors",
      type: "🥃 Apricot-flavored brandy",
      badges: [{ label: "60 PROOF", score: "30% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 750 mL apricot-flavored brandy is 60 proof.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-hiram-walker-apricot-brandy-750ml.webp", altText: "Hiram Walker Apricot Flavored Brandy - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond58", title: "750ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-59",
      title: "Hiram Walker Peach Flavored Brandy - 750 mL",
      handle: "hiram-walker-peach-flavored-brandy-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍑 Brandy with natural peach flavors",
      type: "🥃 Peach-flavored brandy",
      badges: [{ label: "60 PROOF", score: "30% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The matching barcode identifies 60-proof peach brandy, distinct from the lower-proof peach schnapps.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-hiram-walker-peach-brandy-750ml.webp", altText: "Hiram Walker Peach Flavored Brandy - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond59", title: "750ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-60",
      title: "Hiram Walker Blackberry Flavored Brandy - 750 mL",
      handle: "hiram-walker-blackberry-flavored-brandy-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🫐 Brandy with blackberry flavor",
      type: "🥃 Blackberry-flavored brandy",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The matching 750 mL Blackberry Brandy is 70 proof.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-hiram-walker-blackberry-brandy-750ml.webp", altText: "Hiram Walker Blackberry Flavored Brandy - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond60", title: "750ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-61",
      title: "Hennessy VSOP Privilège Cognac - 200 mL",
      handle: "hennessy-vsop-cognac-200ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇫🇷 France",
      composition: "🍇 Oak-aged grape eaux-de-vie from Cognac, principally Ugni Blanc grapes",
      type: "🥃 VSOP Cognac",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "UPC identifies the VSOP Privilège 200 mL expression.",
      priceRange: { minVariantPrice: { amount: "23.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-hennessy-vsop-200ml.webp", altText: "Hennessy VSOP Privilège Cognac - 200 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond61", title: "200ml Bottle", price: { amount: "23.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-62",
      title: "Hennessy Very Special Cognac - 375 mL",
      handle: "hennessy-very-special-cognac-375ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇫🇷 France",
      composition: "🍇 Eaux-de-vie distilled from Ugni Blanc grape wine",
      type: "🥃 Very Special Cognac",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The 375 mL Very Special bottle is listed at 80 proof.",
      priceRange: { minVariantPrice: { amount: "24.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-hennessy-vs-375ml.webp", altText: "Hennessy Very Special Cognac - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond62", title: "375ml Bottle", price: { amount: "24.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-63",
      title: "Fee Brothers Grapefruit Bitters - 150 mL",
      handle: "fee-brothers-grapefruit-bitters",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍊 Water, glycerin, natural and artificial flavorings",
      type: "🥃 Grapefruit cocktail bitters",
      badges: [{ label: "34 PROOF", score: "17% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Fee Brothers lists this 150 mL grapefruit bitters at 17% ABV.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-fee-brothers-grapefruit-bitters.webp", altText: "Fee Brothers Grapefruit Bitters - 150 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond63", title: "150ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-64",
      title: "Fee Brothers Mint Bitters - 150 mL",
      handle: "fee-brothers-mint-bitters-150ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🌿 Natural peppermint flavor and water",
      type: "🥃 Peppermint cocktail bitters",
      badges: [{ label: "71.6 PROOF", score: "35.8% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists 35.8% ABV for its 150 mL mint bitters. Use by the dash.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-fee-brothers-mint-bitters-150ml.webp", altText: "Fee Brothers Mint Bitters - 150 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond64", title: "150ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-65",
      title: "Fee Brothers Peach Bitters - 150 mL",
      handle: "fee-brothers-peach-bitters-150ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍑 Water, glycerin, peach flavor, caramel color and bitter almond oil",
      type: "🥃 Peach cocktail bitters",
      badges: [{ label: "3.4 PROOF", score: "1.7% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Fee Brothers lists peach flavor and bitter almond oil in its 150 mL formula.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-fee-brothers-peach-bitters-150ml.webp", altText: "Fee Brothers Peach Bitters - 150 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond65", title: "150ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-66",
      title: "Fee Brothers Old Fashion Aromatic Bitters - 150 mL",
      handle: "fee-brothers-aromatic-bitters",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Water, glycerin, natural flavors, clove extract and caramel color",
      type: "🥃 Aromatic cocktail bitters",
      badges: [{ label: "35 PROOF", score: "17.5% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Clove extract provides the aromatic spice. The 150 mL bottle is 17.5% ABV.",
      priceRange: { minVariantPrice: { amount: "10.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-fee-brothers-aromatic-bitters.webp", altText: "Fee Brothers Old Fashion Aromatic Bitters - 150 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond66", title: "150ml Bottle", price: { amount: "10.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-67",
      title: "Fee Brothers Whiskey Barrel-Aged Bitters - 150 mL",
      handle: "fee-brothers-whiskey-barrel-aged-bitters-150ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍇 Water, glycerin, natural flavors, clove extract and caramel color",
      type: "🥃 Barrel-aged aromatic cocktail bitters",
      badges: [{ label: "35 PROOF", score: "17.5% ABV" }],
      batchLabel: "B7",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Fee Brothers rests its aromatic bitters in emptied, charred whiskey barrels.",
      priceRange: { minVariantPrice: { amount: "13.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-fee-brothers-whiskey-barrel-aged-bitters-150ml.webp", altText: "Fee Brothers Whiskey Barrel-Aged Bitters - 150 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond67", title: "150ml Bottle", price: { amount: "13.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-68",
      title: "Kahlúa Original Rum & Coffee Liqueur - 1.75 L",
      handle: "kahlua-original-coffee-liqueur-175l",
      category: "BEYOND_THE_CLASSICS",
      country: "🇲🇽 Mexico",
      composition: "☕ Cane rum, Arabica coffee and sugar",
      type: "🥃 Rum and coffee liqueur",
      badges: [{ label: "40 PROOF", score: "20% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "North Carolina lists this U.S. 1.75 L bottle at 40 proof.",
      priceRange: { minVariantPrice: { amount: "44.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-kahlua-original-175l.webp", altText: "Kahlúa Original Rum & Coffee Liqueur - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond68", title: "1.75L Bottle", price: { amount: "44.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-69",
      title: "Kamora Dulce de Leche Cream Liqueur - 750 mL",
      handle: "kamora-dulce-de-leche-cream-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍯 Tequila and creamy caramel flavor",
      type: "🥃 Dulce de leche cream liqueur",
      badges: [{ label: "34 PROOF", score: "17% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The product barcode identifies the tequila-based dulce de leche cream liqueur.",
      priceRange: { minVariantPrice: { amount: "14.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-kamora-dulce-de-leche-750ml.webp", altText: "Kamora Dulce de Leche Cream Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond69", title: "750ml Bottle", price: { amount: "14.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-70",
      title: "Kahlúa Original Rum & Coffee Liqueur - 375 mL",
      handle: "kahlua-original-coffee-liqueur-375ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇲🇽 Mexico",
      composition: "☕ Cane rum, Arabica coffee and sugar",
      type: "🥃 Rum and coffee liqueur",
      badges: [{ label: "40 PROOF", score: "20% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "North Carolina lists this U.S. 375 mL bottle at 40 proof.",
      priceRange: { minVariantPrice: { amount: "15.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-kahlua-original-375ml.webp", altText: "Kahlúa Original Rum & Coffee Liqueur - 375 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond70", title: "375ml Bottle", price: { amount: "15.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-71",
      title: "Izarra Jaune Liqueur - 700 mL",
      handle: "izarra-jaune-liqueur-700ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇫🇷 France",
      composition: "🌿 Botanical distillate, Armagnac, walnut husks, prunes, almonds and sugar",
      type: "🥃 Yellow Basque herbal liqueur",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The importer identifies this UPC as Jaune, the yellow expression. Contains walnuts and almonds.",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-izarra-jaune-700ml.webp", altText: "Izarra Jaune Liqueur - 700 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond71", title: "700ml Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-72",
      title: "Hpnotiq Liqueur - 750 mL",
      handle: "hpnotiq-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇫🇷 France",
      composition: "🌿 Tropical fruit juices, French vodka and cognac",
      type: "🥃 French tropical fruit liqueur",
      badges: [{ label: "34 PROOF", score: "17% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The producer lists 17% ABV for the original blue Hpnotiq liqueur.",
      priceRange: { minVariantPrice: { amount: "23.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-hpnotiq-liqueur-750ml.webp", altText: "Hpnotiq Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond72", title: "750ml Bottle", price: { amount: "23.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-73",
      title: "Izarra Verte Liqueur - 700 mL",
      handle: "izarra-verte-liqueur-700ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇫🇷 France",
      composition: "🌿 Peppermint and other botanicals, Armagnac, walnuts, prunes and sugar",
      type: "🥃 Green Basque herbal liqueur",
      badges: [{ label: "80 PROOF", score: "40% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The importer lists this green expression at 40% ABV for the U.S. 700 mL bottle.",
      priceRange: { minVariantPrice: { amount: "54.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-izarra-verte-700ml.webp", altText: "Izarra Verte Liqueur - 700 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond73", title: "700ml Bottle", price: { amount: "54.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-74",
      title: "Kahlúa Chocolate Sips Coffee & Smooth Chocolate Liqueur - 750 mL",
      handle: "kahlua-chocolate-sips-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "☕ Rum and coffee liqueur, cocoa and milk proteins",
      type: "🥃 Chocolate and coffee liqueur",
      badges: [{ label: "32 PROOF", score: "16% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "UPC 089540536408 identifies Smooth Chocolate. The U.S. federal label approval lists this product as domestic under permit DSP-AR-3. The bottle code identifies the actual bottling site.",
      priceRange: { minVariantPrice: { amount: "27.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-kahlua-chocolate-sips-750ml.webp", altText: "Kahlúa Chocolate Sips Coffee & Smooth Chocolate Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond74", title: "750ml Bottle", price: { amount: "27.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-75",
      title: "Jackson Morgan Southern Cream Banana Pudding Cream Liqueur - 750 mL",
      handle: "jackson-morgan-banana-pudding-cream-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "🍌 Tennessee whiskey, dairy cream and banana pudding flavor",
      type: "🥃 Banana pudding cream liqueur",
      badges: [{ label: "30 PROOF", score: "15% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "Jackson Morgan’s published 750 mL barcode identifies Banana Pudding Cream. The label also lists caramel color.",
      priceRange: { minVariantPrice: { amount: "23.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-jackson-morgan-banana-pudding-750ml.webp", altText: "Jackson Morgan Southern Cream Banana Pudding Cream Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond75", title: "750ml Bottle", price: { amount: "23.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-76",
      title: "Kahlúa Chocolate Sips Coffee & White Chocolate Liqueur - 750 mL",
      handle: "kahlua-white-chocolate-sips-liqueur-750ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇺🇸 United States",
      composition: "☕ Rum and coffee liqueur, real dairy cream, milk proteins and white chocolate flavor",
      type: "🥃 White chocolate and coffee cream liqueur",
      badges: [{ label: "32 PROOF", score: "16% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "UPC 089540536415 identifies White Chocolate. The U.S. federal label approval lists this product as domestic under permit DSP-AR-3. The bottle code identifies the actual bottling site.",
      priceRange: { minVariantPrice: { amount: "27.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-kahlua-white-chocolate-sips-750ml.webp", altText: "Kahlúa Chocolate Sips Coffee & White Chocolate Liqueur - 750 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond76", title: "750ml Bottle", price: { amount: "27.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-77",
      title: "Jägermeister Herbal Liqueur - 1.75 L",
      handle: "jagermeister-herbal-liqueur-175l",
      category: "BEYOND_THE_CLASSICS",
      country: "🇩🇪 Germany",
      composition: "🌿 Spirit with a maceration of 56 herbs, roots, spices and other botanicals",
      type: "🥃 German herbal liqueur",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US 1.75 L bottle is 70 proof.",
      priceRange: { minVariantPrice: { amount: "39.99", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-jagermeister-175l.webp", altText: "Jägermeister Herbal Liqueur - 1.75 L bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond77", title: "1.75L Bottle", price: { amount: "39.99", currencyCode: "USD" }, availableForSale: true } }] }
    }
  },
  {
    node: {
      id: "gid://shopify/Product/custom-beyond-78",
      title: "Jägermeister Herbal Liqueur - 50 mL",
      handle: "jagermeister-herbal-liqueur-50ml",
      category: "BEYOND_THE_CLASSICS",
      country: "🇩🇪 Germany",
      composition: "🌿 Spirit with a maceration of 56 herbs, roots, spices and other botanicals",
      type: "🥃 German herbal liqueur",
      badges: [{ label: "70 PROOF", score: "35% ABV" }],
      batchLabel: "B8",
      isBestSeller: false,
      hasNoDetails: false,
      description: "The US single 50 mL miniature is 70 proof.",
      priceRange: { minVariantPrice: { amount: "2.69", currencyCode: "USD" } },
      images: { edges: [{ node: { url: "assets/beyond-jagermeister-50ml.webp", altText: "Jägermeister Herbal Liqueur - 50 mL bottle" } }] },
      variants: { edges: [{ node: { id: "gid://shopify/ProductVariant/beyond78", title: "50ml Bottle", price: { amount: "2.69", currencyCode: "USD" }, availableForSale: true } }] }
    }
  }
];

async function fetchProducts(first = 24) {
  // Instant synchronous/resolved catalog for blazing fast page load
  return [...WHISKEY_PRODUCTS, ...RUM_PRODUCTS, ...BEER_PRODUCTS, ...WINE_PRODUCTS, ...VODKA_PRODUCTS, ...GIN_PRODUCTS, ...TEQUILA_PRODUCTS, ...READY_TO_ENJOY_PRODUCTS, ...BEYOND_THE_CLASSICS_PRODUCTS, ...CIGAR_PRODUCTS];
}

async function fetchProductByHandle(handle) {
  const allProducts = [...WHISKEY_PRODUCTS, ...RUM_PRODUCTS, ...BEER_PRODUCTS, ...WINE_PRODUCTS, ...VODKA_PRODUCTS, ...GIN_PRODUCTS, ...TEQUILA_PRODUCTS, ...READY_TO_ENJOY_PRODUCTS, ...BEYOND_THE_CLASSICS_PRODUCTS, ...CIGAR_PRODUCTS];
  const handleAliases = {
    "macallan-25-fine-oak": "knob-creek-smoked-maple",
    "copper-cask-12-year": "johnnie-walker-black-label",
    "the-serpentine-cask": "makers-mark-bourbon",
    "macallan-30-fine-rare": "jim-beam-devils-cut",
    "baxter-reserve-15-year": "fireball-cinnamon-whisky",
    "highland-decanter-cask-21": "blue-note-crossroads",
    "hand-blown-artisan-malt": "woodford-reserve-select",
    "topographical-map-edition": "jack-daniels-old-no7",
    "organic-flowing-glass-reserve": "bulleit-rye-12-year",
    "studio-crystal-reserve-18": "jameson-triple-distilled",
    "tapered-silver-crest-bourbon": "crown-royal-kc-edition",
    "charred-american-cask-10": "elijah-craig-1789-single-barrel",
    "the-reserve-barrel-proof": "four-roses-bourbon",
    "vintage-cask-collection-1998": "dewars-white-label",
    "heritage-barrel-house-malt": "wild-turkey-101",
    "solera-cask-reserve-20-year": "wild-turkey-101",
    // Rum aliases
    "the-scotchman-18-year-rum": "bacardi-rum-punch",
    "elite-monogram-25-year-rum": "malibu-black",
    "forge-distillery-8-year-rum": "bacardi-rum-punch",
    "terra-vita-18-year-rum": "malibu-black",
    "highland-estate-18-year-rum": "bacardi-rum-punch",
    "islander-solera-reserve-rum": "malibu-black",
    "caribbean-cane-pot-still": "bacardi-rum-punch",
    "barbados-cask-gold-rum": "malibu-black",
    "sanctuary-aged-dark-rum": "bacardi-rum-punch",
    "plantation-vintage-cask-rum": "malibu-black",
    "havana-ember-double-cask": "bacardi-rum-punch",
    "trinidad-overproof-pot-rum": "malibu-black",
    "panama-single-estate-rum": "bacardi-rum-punch",
    "jamaican-high-ester-rum": "malibu-black",
    "admirals-cellar-reserve-30": "bacardi-rum-punch",
    "royal-navy-overproof-cask-rum": "malibu-black",
    // Beer aliases
    "abbaye-saint-feuillien-grand-cru": "blue-moon-belgian-white",
    "cosmic-haze-hazy-ipa": "budweiser-king-of-beers",
    "sunburst-citrus-wheat-ale": "bud-light",
    "rustic-forge-imperial-stout": "miller-lite-pilsner",
    "traditional-cork-belgian-ale": "corona-extra",
    "amber-crown-trappist-ale": "coors-light",
    "black-forest-barrel-aged-stout": "michelob-ultra",
    "highland-heather-craft-ale": "guinness-extra-stout",
    "golden-meadow-belgian-saison": "dos-equis-xx-lager",
    "emerald-coast-double-ipa": "modelo-especial",
    "vintage-cask-oak-quadrupel": "stella-artois-lager",
    "smokehouse-bourbon-barrel-porter": "guinness-extra-stout",
    "cascade-hop-harvest-ale": "blue-moon-belgian-white",
    "artisan-sour-cherry-kriek": "corona-extra",
    "monastery-reserve-tripel": "stella-artois-lager",
    "trappist-oak-quad-2021": "stella-artois-lager",
    // Vodka aliases
    "artisanal-hand-blown-reserve-vodka": "absolut-vodka-swedish",
    "contemporary-craft-distilled-vodka": "grey-goose-vodka",
    "diamond-cut-crystal-vodka": "titos-handmade-vodka",
    "the-frost-cask-organic-vodka": "smirnoff-no21-vodka",
    "valkyrie-crown-platinum-vodka": "absolut-vodka-swedish",
    "nordic-mist-botanical-vodka": "grey-goose-vodka",
    "monogram-crystal-reserve-vodka": "titos-handmade-vodka",
    "glacial-summit-artisan-vodka": "smirnoff-no21-vodka",
    "baltic-amber-cask-vodka": "absolut-vodka-swedish",
    "tundra-reserve-copper-pot": "titos-handmade-vodka",
    "siberian-luxe-faceted-vodka": "smirnoff-no21-vodka",
    "aurora-borealis-prism-vodka": "grey-goose-vodka",
    "golden-flair-prestige-vodka": "absolut-vodka-swedish",
    "arctic-pure-glacial-spring": "grey-goose-vodka",
    "black-diamond-truffle-vodka": "titos-handmade-vodka",
    "imperial-nordic-platinum-vodka": "absolut-vodka-swedish",
    // Wine aliases
    "domaines-des-etoiles-pinot-noir": "apothic-inferno-red-wine",
    "chateau-margaux-cabernet-sauvignon": "josh-cellars-cabernet",
    "veuve-clicquot-la-grande-dame": "kendall-jackson-chardonnay",
    "whispering-angel-provence-rose": "sutter-home-rose",
    "caymus-special-selection-cabernet": "josh-cellars-cabernet",
    "dom-perignon-vintage-luminous": "kendall-jackson-chardonnay",
    "silver-oak-alexander-valley": "josh-cellars-cabernet",
    "chablis-premier-cru-montmains": "kendall-jackson-chardonnay",
    "opulence-reserve-blend-2017": "apothic-inferno-red-wine",
    "barolo-riserva-monfortino-2015": "meiomi-pinot-noir",
    "domaine-leflaive-puligny-montrachet": "kendall-jackson-chardonnay",
    "chateau-dyquem-sauternes-2015": "barefoot-on-tap-moscato",
    "sassicaia-bolgheri-superiore-2019": "yellow-tail-shiraz",
    "belle-glos-clark-telephone-pinot": "meiomi-pinot-noir",
    "sancerre-blanc-les-monts-2022": "bota-box-california-3l",
    "chateau-prestige-pauillac-2018": "apothic-inferno-red-wine",
    // Tequila aliases
    "clase-azul-reposado-agave": "patron-reposado-tequila",
    "don-julio-1942-anejo-reserve": "casamigos-tequila-blanco",
    "fortaleza-still-strength-blanco": "espolon-tequila-blanco",
    "herrero-doble-cask-reposado": "sauza-tequila-gold",
    "casamigos-anejo-highland-reserve": "casamigos-tequila-blanco",
    "tequila-ocho-single-estate-plata": "espolon-tequila-blanco",
    "gran-patron-piedra-extra-anejo": "patron-reposado-tequila",
    "san-matias-tahona-blanco": "sauza-tequila-gold",
    "siete-leguas-d’antano-extra-anejo": "patron-reposado-tequila",
    "el-tesoro-paraiso-extra-anejo": "casamigos-tequila-blanco",
    "cuervo-reserva-de-la-familia": "sauza-tequila-gold",
    "g4-tequila-madera-reposado": "patron-reposado-tequila",
    "volcan-de-mi-tierra-cristalino": "espolon-tequila-blanco",
    "maestro-dobel-50-cristalino": "casamigos-tequila-blanco",
    "arette-artesanal-suave-blanco": "sauza-tequila-gold",
    "clase-azul-ultra-extra-anejo": "patron-reposado-tequila",
  };
  const effectiveHandle = handleAliases[handle] || handle;
  const localMatch = allProducts.find((p) => p.node.handle === effectiveHandle);
  if (localMatch) {
    return localMatch;
  }
  return null;
}

function getAllStoreProductsList() {
  return [
    ...(typeof WHISKEY_PRODUCTS !== "undefined" ? WHISKEY_PRODUCTS : []),
    ...(typeof RUM_PRODUCTS !== "undefined" ? RUM_PRODUCTS : []),
    ...(typeof BEER_PRODUCTS !== "undefined" ? BEER_PRODUCTS : []),
    ...(typeof VODKA_PRODUCTS !== "undefined" ? VODKA_PRODUCTS : []),
    ...(typeof WINE_PRODUCTS !== "undefined" ? WINE_PRODUCTS : []),
    ...(typeof GIN_PRODUCTS !== "undefined" ? GIN_PRODUCTS : []),
    ...(typeof TEQUILA_PRODUCTS !== "undefined" ? TEQUILA_PRODUCTS : []),
    ...(typeof READY_TO_ENJOY_PRODUCTS !== "undefined" ? READY_TO_ENJOY_PRODUCTS : []),
    ...(typeof BEYOND_THE_CLASSICS_PRODUCTS !== "undefined" ? BEYOND_THE_CLASSICS_PRODUCTS : []),
    ...(typeof CIGAR_PRODUCTS !== "undefined" ? CIGAR_PRODUCTS : [])
  ];
}
