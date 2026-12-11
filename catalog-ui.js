// Whiskey Barrel — Category Grid, Product Page & Quick View Modal Engine
// Reusable Wine Category Product Grid Card Renderer (Light Cream Theme)
// Handles of newly added products that should NOT have the "BEST SELLER" badge or tag
const NON_BEST_SELLER_HANDLES = new Set([
  // Newly Uploaded Gin
  "hendricks-gin-750ml",
  "tanqueray-london-dry-gin-750ml",
  "bombay-sapphire-london-dry-gin-750ml",
  "barton-london-extra-dry-gin-375ml",
  "brokers-london-dry-gin-750ml",
  "burnetts-london-dry-gin",
  "beefeater-london-dry-gin-750ml",
  "beefeater-london-dry-gin-175l",
  "cadenheads-old-raj-dry-gin-700ml",
  "bluecoat-american-dry-gin",
  "booths-london-dry-gin-175l",
  "builders-botanical-gin-750ml",
  "bombay-sapphire-london-dry-gin-175l",
  "boodles-british-london-dry-gin-750ml",
  "brooklyn-small-batch-gin-750ml",
  "caorunn-small-batch-scottish-gin",
  "aperol-aperitivo-liqueur-750ml",
  "absente-absinthe-refined-750ml",
  "aperol-aperitivo-liqueur-375ml",
  "aviation-american-gin-750ml",
  // Newly Uploaded Gin (B6)
  "empress-1908-cucumber-lemon-gin-750ml",
  "empress-1908-elderflower-rose-gin-750ml",
  "empress-1908-indigo-gin-750ml",
  // Newly Uploaded Gin (B7)
  "hendricks-gin-175l",
  "fleischmanns-extra-dry-gin",
  "gordons-london-dry-gin",
  "hendricks-gin-50ml",
  "glendalough-wild-botanical-irish-gin-750ml",
  // Newly Uploaded Rum
  "captain-morgan-original-spiced",
  "bacardi-gold-rum-375ml",
  "bacardi-superior-white-rum-50ml",
  "bacardi-gold-rum-200ml",
  "arak-razzouk-750ml",
  "angostura-aromatic-bitters-4oz",
  "blackheart-premium-spiced-rum",
  "bumbu-xo-rum",
  "blue-chair-bay-banana-rum-cream-375ml",
  "blue-chair-bay-coconut-spiced-rum-cream-750ml",
  "brugal-anejo-superior-rum-750ml",
  "blackheart-premium-spiced-rum-50ml",
  "cruzan-black-cherry-rum",
  "cruzan-blueberry-lemonade-rum",
  "captain-morgan-original-spiced-50ml",
  "captain-morgan-original-spiced-175l",
  "captain-morgan-original-spiced-200ml",
  "cruzan-coconut-rum-750ml",
  "cruzan-strawberry-rum-750ml",
      // Newly Uploaded Tequilas
  "arette-artesanal-suave-blanco-tequila-750ml",
  "arette-reposado-tequila-1l",
  "artenom-seleccion-1579-blanco-tequila-750ml",
  "arette-blanco-tequila-1l",
  "arette-artesanal-suave-reposado-tequila-750ml",
  "100-anos-tequila-reposado-750ml",
  "4-copas-organic-blanco-tequila-750ml",
  "818-tequila-anejo-750ml",
  "818-tequila-blanco-750ml",
  "1800-tequila-blanco-375ml",
  "1800-tequila-reposado-375ml",
  "adictivo-tequila-anejo-750ml",
  "olmeca-altos-tequila-anejo-750ml",
  "olmeca-altos-tequila-plata-750ml",
  "olmeca-altos-tequila-reposado-750ml",
  "asombroso-la-rosa-reposado-tequila-750ml",
  "adictivo-tequila-reposado-750ml",
  "arette-artesanal-suave-anejo-tequila-750ml",
  "alma-del-jaguar-tequila-anejo-750ml",
  "alma-del-jaguar-tequila-blanco-750ml",
  "amatitena-tequila-reposado-750ml",
  "casa-dragones-blanco-tequila-750ml",
  "jose-cuervo-especial-gold-tequila-750ml",
  "jose-cuervo-especial-gold-tequila-375ml",
  "corralejo-silver-tequila-175l",
  "jose-cuervo-especial-gold-tequila-175l",
  "corralejo-reposado-tequila-175l",
  "codigo-1530-blanco-tequila-750ml",
  "corralejo-reposado-tequila-750ml",
  "jose-cuervo-especial-gold-tequila-200ml",
  "jose-cuervo-tradicional-plata-tequila-750ml",
  "casa-azul-organico-reposado-tequila-750ml",
  "jose-cuervo-especial-silver-tequila-200ml",
  "jose-cuervo-especial-silver-tequila-375ml",
  "jose-cuervo-tradicional-reposado-tequila-175l",
  "casa-del-sol-reposado-tequila-750ml",
  "casa-noble-reposado-tequila-750ml",
  "casamigos-jalapeno-tequila-750ml",
  "casa-dragones-reposado-tequila-750ml",
  "casa-mexico-anejo-tequila-750ml",
  "casamigos-reposado-tequila-375ml",
  "casa-mexico-reposado-tequila-750ml",
  "casamigos-blanco-tequila-750ml",
  "casamigos-anejo-tequila-750ml",
  "casa-mexico-blanco-tequila-750ml",
  "cascahuin-tahona-blanco-tequila-750ml",
  "cascahuin-blanco-tequila-750ml",
  "cascahuin-plata-48-tequila-750ml",
  "cazadores-blanco-tequila-175l",
  "cincoro-reposado-tequila-750ml",
  "4-copas-organic-reposado-tequila-750ml",
  "cazadores-blanco-tequila-375ml",
  "casa-azul-organico-anejo-tequila-750ml",
  "cincoro-blanco-tequila-750ml",
  "cazadores-reposado-tequila-375ml",
  "clase-azul-reposado-tequila-750ml",
// Newly Uploaded Vodkas
  "99-brand-apples-liqueur-50ml",
  "99-brand-watermelons-liqueur-50ml",
  "absolut-vodka-swedish-375ml",
  "amarula-cream-marula-fruit-liqueur-750ml",
  "99-brand-whipped-liqueur-50ml",
  "barin-vodka-premium-quality",
  "99-brand-bananas-liqueur-50ml",
  "99-brand-peaches-liqueur-50ml",
  "99-brand-fruit-punch-liqueur-50ml",
  "99-brand-grapes-schnapps-liqueur-50ml",
  "99-brand-strawberries-liqueur-50ml",
  "absolut-vodka-swedish-200ml",
  "absolut-vodka-swedish-175l",
  "360-georgia-peach-flavored-vodka-750ml",
  "absolut-citron-lemon-vodka-750ml",
  "360-bing-cherry-flavored-vodka-750ml",
  "360-vodka-american-vodka-175l",
  "ciroc-apple-vodka-375ml",
  "chinook-vodka-1l",
  "ciroc-pineapple-vodka-200ml",
  "chopin-potato-vodka-750ml",
  "ciroc-pineapple-vodka-750ml",
  "ciroc-peach-vodka-750ml",
  "ciroc-summer-citrus-vodka-750ml",
// Newly Uploaded Whiskeys
  "wild-turkey-american-honey-liqueur-50ml",
  "wild-turkey-american-honey-liqueur-175l",
  "wild-turkey-american-honey-liqueur-375ml",
  "wild-turkey-american-honey-liqueur-750ml",
  "brothers-bond-straight-bourbon-750ml",
  "broken-barrel-small-batch-bourbon-750ml",
  "breckenridge-port-cask-finish-whiskey-750ml",
  "buchanans-deluxe-12-year-scotch-750ml",
  "brothers-bond-american-blended-rye-750ml",
  "breckenridge-px-cask-finish-whiskey-750ml",
  "brothers-bond-original-cask-strength-750ml",
  "bunnahabhain-12-year-islay-scotch-750ml",
  "buchanans-master-blended-scotch-750ml",
  "bulleit-bourbon-frontier-whiskey-175l",
  "bulleit-95-rye-frontier-whiskey-375ml",
  "bulleit-95-rye-frontier-whiskey-175l",
  "bulleit-bourbon-frontier-whiskey-375ml",
  "bulleit-bourbon-frontier-whiskey-750ml",
  "canadian-club-classic-12-year-175l",
  "canadian-club-reserve-9-year-175l",
  "canadian-club-reserve-9-year-750ml",
  "canadian-mist-canadian-whisky-175l",
  "canadian-club-classic-12-year-750ml",
  "punchers-chance-kentucky-straight-bourbon-750ml",
  "isaac-bowman-port-barrel-bourbon-750ml",
  "bird-dog-blackberry-flavored-whiskey-750ml",
  "bird-dog-peach-flavored-whiskey-750ml",
  "bird-dog-peanut-butter-flavored-whiskey-750ml",
  "bird-dog-strawberry-flavored-whiskey-750ml",
  "black-maple-hill-oregon-straight-bourbon-750ml",
  "black-maple-hill-oregon-straight-rye-750ml",
  "black-velvet-blended-canadian-whisky-175l",
  "blue-note-unfiltered-straight-rye-750ml",
  "black-velvet-reserve-8-year-canadian-whisky",
  "blue-note-juke-joint-bourbon-750ml",
  "boondocks-8-year-port-barrel-bourbon-750ml",
  "blue-run-emerald-rye-whiskey-750ml",
  "blackened-wes-henderson-bourbon-750ml",
  "bowman-brothers-small-batch-bourbon-750ml",
  "bowmore-15-year-darkest-islay-scotch-750ml",
  "benchmark-old-no-8-bourbon-50ml",
  "basil-hayden-kentucky-straight-bourbon-175l",
  "benchmark-old-no-8-bourbon-750ml",
  "bradshaw-kentucky-straight-bourbon-750ml",
  "benriach-the-original-ten-scotch-750ml",
  "benriach-the-smoky-twelve-scotch-750ml",
  "benriach-the-twelve-scotch-750ml",
  "bird-dog-apple-flavored-whiskey-750ml",
  "bib-and-tucker-6-year-bourbon",
  "bernheim-original-7-year-wheat-whiskey",
  "bird-dog-black-cherry-flavored-whiskey-750ml",
  "amaro-montenegro-liqueur",
  "baileys-chocolate-irish-cream-750ml",
  "10th-mountain-bourbon-whiskey",
  "baileys-original-irish-cream-750ml",
  "baileys-espresso-creme-750ml",
  "bb-dom-liqueur-benedictine-brandy",
  "baileys-original-irish-cream-175l",
  "ancient-age-bourbon-750ml",
  "angels-envy-triple-oak-bourbon",
  "angels-envy-port-finish-375ml",
  "augusta-buckners-10-year-single-barrel",
  "augusta-old-route-8-year-single-barrel",
  "auchentoshan-american-oak-single-malt",
  "backbone-decade-down-uncut-anniversary",
  "291-barrel-proof-colorado-bourbon",
  "1792-small-batch-bourbon-175l",
  "aberlour-12-year-speyside-single-malt",
  "aberfeldy-12-year-highland-single-malt",
  "ancient-age-bourbon-175l",
  "1792-small-batch-bourbon",
  "1620-small-batch-bourbon",
  "bardstown-origin-toasted-cherry-rye",
  "2xo-american-oak-bourbon",
  "barrell-foundation-bourbon",
  "barrell-dovetail-whiskey",
  "compass-box-artist-blend",
  "barrell-seagrass-rye",
  "widow-jane-baby-jane",
  "bakers-7-year-single-barrel",
  "bardstown-origin-high-wheat",
  "bardstown-origin-bottled-in-bond",
  "balcones-baby-blue-corn-whisky",
  "balblair-15-year-single-malt",
  "balcones-texas-pot-still-bourbon",
  "backbone-bourbon-uncut",
  "hennessy-vs-cognac",
  "bushmills-original-irish-whiskey",
  "chivas-regal-12-year-scotch",
  "basil-hayden-bourbon",
  "michters-us1-small-batch",
  "evan-williams-black-label",
  "angels-envy-port-finish",
  "larceny-small-batch-bourbon",
  "crown-royal-regal-apple",
  "crown-royal-deluxe",
  "jim-beam-white-label-175l",
  "jack-daniels-tennessee-honey",
  "gentleman-jack-tennessee-whiskey",
  "old-forester-100-proof",
  "knob-creek-9-year-bourbon",
  "rittenhouse-rye-bottled-in-bond",
  "glenfiddich-14-bourbon-barrel",
  "monkey-shoulder-scotch",
  "crown-royal-vanilla-compact-bottle",
  "cumberland-falls-4yr-kentucky-bourbon",
  "crown-royal-deluxe-canadian-whisky-200ml",
  "crown-royal-regal-apple-traveler-flask",
  "crown-royal-deluxe-traveler-flask",
  "crown-royal-vanilla-375ml",
  "crown-royal-peach-flavored-whisky",
  "crown-royal-regal-apple-hip-flask",
  "crown-royal-regal-apple-175l",
  "crown-royal-vanilla-hip-flask",
  "crown-royal-regal-apple-classic-bottle",
  "crown-royal-deluxe-375ml",
  "crown-royal-vanilla-whisky",
  "cedar-ridge-wheat-whiskey-750ml",
  "chicken-cock-double-oak-8yr-750ml",
  "chicken-cock-kentucky-bourbon-750ml",
  "chivas-regal-12-year-scotch-175l",
  "chivas-regal-15-year-xv-scotch-750ml",
  "clermont-steep-american-single-malt-750ml",
  "coppercraft-straight-rye-whiskey-750ml",
  "candy-corn-flavored-whiskey-750ml",
  "crown-royal-regal-apple-compact-bottle",
  "castle-and-key-restoration-rye-750ml",
  "corner-creek-small-batch-bourbon",
  "cream-of-kentucky-cask-strength-bourbon",
  "cream-of-kentucky-small-batch-750ml",
  "craigellachie-13-year-single-malt-scotch-750ml",
  "crown-royal-deluxe-hip-flask",
  "crown-royal-black-blended-canadian-whisky",
  "crown-royal-blackberry-flavored-whisky",
  "crown-royal-chocolate-flavored-whisky-750ml",
  // Newly Uploaded Whiskeys (B6)
  "dewars-12-year-blended-scotch-whisky",
  "dewars-white-label-blended-scotch-whisky-50ml",
  "dewars-caribbean-smooth-8-year-rum-cask-finish",
  "evan-williams-1783-small-batch-bourbon-175l",
  "dough-ball-cookie-dough-whiskey-750ml",
  "early-times-kentucky-whisky-750ml",
  "doc-swinsons-alter-ego-straight-rye-whiskey-750ml",
  "duke-double-barrel-founders-reserve-rye-whiskey",
  "deanston-12-year-highland-single-malt-scotch-750ml",
  "doc-swinsons-blenders-cut-straight-bourbon-750ml",
  "duke-kentucky-straight-bourbon-small-batch",
  "eight-and-sand-blended-bourbon-whiskey-750ml",
  "dewars-white-label-blended-scotch-whisky-175l",
  "elvis-the-king-straight-rye-whiskey-750ml",
  "early-times-kentucky-whisky-175l",
  "evan-williams-black-label-bourbon",
  "evan-williams-bottled-in-bond-bourbon",
  "ezra-brooks-99-proof-bourbon-50ml",
  "evan-williams-black-label-hip-flask",
  "evan-williams-black-label-traveler-flask",
  "evan-williams-black-label-50ml",
  "ezra-brooks-99-port-wine-cask-finish",
  // Newly Uploaded Whiskeys (B7)
  "horse-soldier-straight-bourbon-whiskey-750ml",
  "stellum-fibonacci-blend-1-rye-whiskey-750ml",
  "the-glendronach-12-year-original-scotch-750ml",
  "the-glenlivet-12-year-double-oak-375ml",
  "green-spot-single-pot-still-irish-whiskey-750ml",
  "gunnars-wheated-bourbon-750ml",
  "hand-barrel-kentucky-straight-bourbon-750ml",
  "hard-truth-high-road-sweet-mash-rye",
  "hard-truth-sweet-mash-bourbon-750ml",
  "hard-truth-sweet-mash-rye-whiskey-750ml",
  "hatozaki-finest-japanese-whisky-750ml",
  "heaven-hill-bottled-in-bond-7-year-bourbon",
  "high-west-bourbon-750ml",
  "heavens-door-revelation-double-barrel-750ml",
  "heavens-door-refuge-straight-rye-750ml",
  "high-n-wicked-kentucky-straight-bourbon-750ml",
  "heavens-door-ascension-bourbon-750ml",
  "high-n-wicked-5yr-cask-strength-rye",
  "high-n-wicked-foursquare-single-grain-irish-750ml",
  "high-west-campfire-whiskey-750ml",
  "high-west-double-rye-750ml",
  "highland-park-12-year-single-malt-scotch-750ml",
  "high-west-rendezvous-rye-750ml",
  "hm-the-king-blended-scotch-whisky-750ml",
  "fireball-torchd-vanilla-whisky-200ml",
  "fireball-torchd-vanilla-whisky",
  "horse-soldier-signature-small-batch-bourbon-750ml",
  "four-roses-small-batch-select-bourbon-750ml",
  "fireball-cinnamon-whisky-10-pack-50ml",
  "gentlemans-cut-kentucky-straight-bourbon",
  "four-roses-small-batch-bourbon-750ml",
  "four-roses-single-barrel-bourbon-750ml",
  "george-dickel-15-year-single-barrel-whisky-750ml",
  "glenmorangie-quinta-ruban-14-year-scotch-750ml",
  "green-river-1885-kentucky-straight-bourbon-1l",
  "gilberts-kentucky-straight-bourbon-1l",
  "glenmorangie-lasanta-12-year-scotch-750ml",
  "glenglassaugh-12-year-highland-scotch-700ml",
  "george-dickel-chill-filtered-rye-whisky",
  "george-dickel-bottled-in-bond-13-year-whisky",
  "green-river-full-proof-bourbon-750ml",
  "green-river-kentucky-straight-bourbon-750ml",
  "green-river-kentucky-straight-rye-750ml",
  "green-spot-chateau-montelena-irish-whiskey-750ml",
  "fireball-cinnamon-whisky-slim-flask",
  "fireball-blazin-apple-whisky",
  "fireball-cinnamon-whisky-pocket-flask",
  "fireball-blazin-apple-whisky-flask",
  "fireball-cinnamon-whisky-50ml",
  "fireball-cinnamon-whisky-flask",
  "few-chicago-smokeworks-whiskey-750ml",
  "fireball-cinnamon-whisky-750ml",
  // Newly Uploaded Tequilas
  "1800-tequila-blanco",
  "jose-cuervo-especial-silver",
  "hornitos-plata-tequila",
  "cazadores-reposado-tequila",
  "camarena-silver-tequila-200ml",
  "calirosa-anejo-tequila",
  "camarena-reposado-tequila-375ml",
  "camarena-silver-tequila-375ml",
  "cabo-wabo-reposado-tequila-750ml",
  "cabo-wabo-blanco-tequila-750ml",
  "camarena-reposado-tequila-200ml",
  // Newly Uploaded Tequilas (B6)
  "camarena-reposado-tequila-750ml",
  "camarena-silver-tequila-175l",
  "camarena-silver-tequila-750ml",
  "herradura-double-barrel-reposado-tequila-750ml",
  "centinela-eterno-anejo-cristalino-tequila-750ml",
  "deleon-blanco-tequila",
  "deleon-reposado-tequila",
  "don-julio-anejo-tequila-375ml",
  "don-julio-anejo-tequila-750ml",
  "don-julio-blanco-tequila-750ml",
  "don-julio-primavera-reposado-tequila-750ml",
  "don-julio-rosado-reposado-tequila-750ml",
  "don-neron-reposado-tequila-750ml",
  "don-neron-silver-tequila-750ml",
  "el-jimador-reposado-tequila-175l",
  "el-jimador-silver-tequila-175l",
  "el-jimador-blanco-tequila-750ml",
  "elvelo-reposado-tequila-1l",
  "el-jimador-reposado-tequila",
  "el-patriarca-reposado-tequila-750ml",
  "espolon-flor-de-oro-reposado-tequila-750ml",
  "el-patriarca-blanco-tequila-750ml",
  "espolon-tequila-blanco-175l",
  "espolon-tequila-reposado-375ml",
  "espolon-tequila-reposado-175l",
  "espolon-tequila-reposado-750ml",
  "el-mayor-anejo-tequila",
  "excellia-anejo-tequila-750ml",
  "excellia-blanco-tequila-750ml",
  "excellia-reposado-tequila-750ml",
  "exotico-reposado-tequila-750ml",
  "camarena-reposado-tequila-175l",
  // Newly Uploaded Tequilas (B7)
  "hornitos-black-barrel-anejo-tequila-750ml",
  "hornitos-cristalino-anejo-tequila-750ml",
  "hornitos-plata-tequila-375ml",
  "hornitos-plata-tequila-flask",
  "hornitos-anejo-tequila-750ml",
  "hornitos-reposado-tequila-750ml",
  "flecha-azul-blanco-tequila-750ml",
  "herradura-silver-tequila-750ml",
  "g4-blanco-90-proof-tequila-750ml",
  "g4-blanco-tequila-750ml",
  "g4-reposado-tequila-750ml",
  "ghost-blanco-spicy-tequila-750ml",
  "gran-centenario-anejo-tequila-750ml",
  "gran-centenario-leyenda-extra-anejo-tequila",
  "gran-centenario-cristalino-anejo-tequila",
  "hacienda-vieja-blanco-tequila-750ml",
  "herradura-reposado-tequila-750ml",
  // Newly Uploaded Vodkas
  "ciroc-snap-frost-vodka",
  "deep-eddy-vodka",
  "new-amsterdam-original-vodka",
  "high-noon-black-cherry-vodka-soda",
  "burnetts-blue-raspberry-flavored-vodka",
  "behind-bars-vodka",
  "burnetts-cherry-flavored-vodka",
  "burnetts-strawberry-banana-vodka",
  "barton-charcoal-filtered-premium-vodka-375ml",
  "burnetts-strawberry-vodka",
  "burnetts-whipped-cream-vodka",
  // Newly Uploaded Vodkas (B6)
  "deep-eddy-lemon-vodka-175l",
  "deep-eddy-lemon-vodka-50ml",
  "deep-eddy-lime-vodka-175l",
  "deep-eddy-ruby-red-vodka-175l",
  "deep-eddy-sweet-tea-vodka-175l",
  // Newly Uploaded Vodkas (B7)
  "grey-goose-vodka-200ml",
  "grey-goose-vodka-375ml",
  "grey-goose-vodka-175l",
  "grey-goose-vodka-50ml",
  // Newly Uploaded Wines
  "josh-cellars-chardonnay",
  "bota-box-pinot-grigio-3l",
  "la-marca-prosecco-doc",
  "decoy-red-wine-duckhorn",
  "barefoot-pinot-grigio",
  "cupcake-vineyards-moscato",
  "apothic-red-winemakers-blend",
  "la-crema-sonoma-coast-chardonnay",
  "kim-crawford-sauvignon-blanc",
  "boones-farm-blue-hawaiian-750ml",
  // Newly Uploaded Beers
  "heineken-original-lager",
  "victoria-cerveza-12pack",
  "busch-light-30pack",
  "yuengling-traditional-lager-12pack",
  "modelo-negra-especial-12pack",
  "coors-banquet-12pack",
  "smirnoff-ice-neon-lemonade-12pack",
  "truly-hard-seltzer-citrus-12pack",
  "mikes-harder-party-pack-12pack",
  // Ready To Enjoy
  "artigiano-bellini-mango-750ml",
  "artigiano-bellini-peach-750ml",
  "artigiano-bellini-strawberry-750ml",
  "bacardi-island-punch-175l",
  "1800-ultimate-strawberry-margarita-175l",
  "1800-ultimate-blood-orange-margarita-175l",
  "1800-ultimate-pineapple-margarita-175l",
  "bartenders-hot-sex-cocktail-750ml",
  "buzzballz-lemon-tea-200ml",
  "big-sipz-classic-lime-margarita-200ml",
  "big-sipz-chocolate-martini-200ml",
  "bartenders-strong-iced-tea",
  "buzzballz-lime-rita-200ml",
  "buzzballz-strawberry-rita-200ml",
  "buzzballz-chili-mango-200ml",
  "buzzballz-cookie-nookie-200ml",
  "buzzballz-berry-cherry-limeade-200ml",
  "buzzballz-choc-tease-200ml",
  "big-sipz-purple-punch-200ml",
  "big-sipz-strawberry-margarita-200ml",
  "carpano-antica-formula-vermouth-375ml",
  "captain-morgan-long-island-iced-tea",
  "captain-morgan-tropical-punch",
  "chi-chis-orange-cream-175l",
  "jose-cuervo-golden-strawberry-margarita-175l",
  "carolans-peanut-butter-irish-cream",
  "carolans-salted-caramel-irish-cream",
  "chambord-black-raspberry-liqueur-700ml",
  "chinola-passion-fruit-liqueur-750ml",
  "cointreau-orange-liqueur-750ml",
  "patron-citronge-orange-liqueur-1l",
  "cantera-negra-cafe-coffee-liqueur-750ml",
  "caravella-limoncello-originale",
  "caravella-orangecello-originale",
  "carolans-irish-cream-750ml",
  "carolans-irish-cream-175l",
  // Ready To Enjoy (B6)
  "delola-spritz-bella-berry-750ml",
  "evan-williams-spiced-cider",
  "dailys-blue-hawaiian-frozen-cocktail-295ml",
  "dailys-strawberry-daiquiri-frozen-cocktail-295ml",
  // Beyond the Classics
  "berentzen-apple-liqueur-750ml",
  "bitter-truth-apricot-liqueur-750ml",
  "bitter-truth-elderflower-liqueur-750ml",
  "campari-bitter-liqueur-375ml",
  "campari-bitter-liqueur-750ml",
  "bitter-truth-grapefruit-bitters-200ml",
  "bitter-truth-orange-bitters-200ml",
  "bitter-truth-aromatic-bitters-200ml",
  "christian-brothers-honey-brandy-750ml",
  "copper-and-kings-american-brandy-750ml",
  "christian-brothers-vs-brandy-750ml",
  // Beyond the Classics (B6)
  "dolin-dry-vermouth-750ml",
  "dolin-rouge-vermouth-750ml",
  "del-maguey-vida-clasico-mezcal-750ml",
  "dr-mcgillicuddys-butterscotch-liqueur-750ml",
  "dr-mcgillicuddys-cherry-liqueur-750ml",
  "dr-mcgillicuddys-mentholmint-liqueur-750ml",
  "dr-mcgillicuddys-root-beer-liqueur-750ml",
  "el-dorado-rum-cream-liquor-750ml",
  "di-amore-amaretto-superiore-liqueur",
  "dusse-vsop-cognac",
  "dekuyper-buttershots-schnapps-375ml",
  "dekuyper-creme-de-cocoa-liqueur",
  "dekuyper-triple-sec-liqueur-1l",
  "dekuyper-pucker-watermelon-schnapps-750ml",
  "dekuyper-triple-sec-liqueur-375ml",
  "ej-xo-brandy",
  "ej-peach-flavored-brandy-750ml",
  "dorda-double-chocolate-liqueur-750ml",
  "dusse-vsop-cognac-175l",
  "ej-vs-brandy",
  "ej-grand-blue-vsop-brandy",
  "dr-mcgillicuddys-apple-pie-liqueur-750ml",
  "ej-vs-brandy-375ml",
  "disaronno-originale-amaretto-375ml",
  "disaronno-originale-amaretto-200ml",
  "disaronno-originale-amaretto-750ml",
  "dekuyper-creme-de-menthe-liqueur-750ml",
  "dekuyper-hot-damn-cinnamon-schnapps-750ml",
  "dekuyper-peachtree-schnapps-750ml",
  "dekuyper-pucker-sour-apple-schnapps-750ml",
  "everclear-190-proof-grain-alcohol",
  "everclear-190-proof-grain-alcohol-flask",
  "fee-brothers-cherry-bitters-150ml",
  "fee-brothers-cranberry-bitters-150ml",
  // Newly Uploaded Beyond The Classics (B7)
  "gallo-extra-dry-vermouth",
  "gallo-sweet-vermouth",
  "galliano-lautentico-liqueur-750ml",
  "goldschlager-cinnamon-schnapps-750ml",
  "fernet-branca-liqueur-750ml",
  "frangelico-hazelnut-liqueur-750ml",
  "grand-marnier-cordon-rouge-750ml",
  "hard-chaw-strong-irish-cream-750ml",
  "grand-marnier-cordon-rouge-375ml",
  "hiram-walker-peppermint-schnapps-90-200ml",
  "hiram-walker-peppermint-schnapps-50ml",
  "hennessy-privilege-vsop-cognac",
  "hiram-walker-apricot-flavored-brandy-750ml",
  "hiram-walker-peach-flavored-brandy-750ml",
  "hiram-walker-blackberry-flavored-brandy-750ml",
  "hennessy-vsop-cognac-200ml",
  "hennessy-very-special-cognac-375ml",
  "fee-brothers-grapefruit-bitters",
  "fee-brothers-mint-bitters-150ml",
  "fee-brothers-peach-bitters-150ml",
  "fee-brothers-aromatic-bitters",
  "fee-brothers-whiskey-barrel-aged-bitters-150ml",
  "jose-cuervo-especial-gold-tequila-50ml",
  "alma-del-jaguar-reposado-tequila-750ml",
  "jose-cuervo-especial-silver-tequila-50ml",
  "jose-cuervo-especial-silver-tequila-175l",
  "insolito-blanco-tequila-750ml",
  "insolito-anejo-tequila-750ml",
  "jose-cuervo-especial-gold-tequila-100ml",
  "jose-cuervo-especial-silver-tequila-100ml",
  "insolito-reposado-tequila-750ml",
  "kamara-pure-retsina-500ml",
  "toms-town-botanical-gin-750ml",
  "khor-platinum-vodka-gold-label",
  "ketel-one-botanical-peach-orange-blossom-750ml",
  "jorvik-vodka-175l",
  "jorvik-vodka-750ml",
  "ketel-one-botanical-cucumber-mint-750ml",
  "khor-platinum-vodka-750ml",
  "ketel-one-vodka-tall",
  "ketel-one-vodka-classic",
  "ketel-one-vodka-175l",
  "jack-daniels-winter-jack-spiced-apple-punch",
  "kahlua-original-coffee-liqueur-175l",
  "kamora-dulce-de-leche-cream-liqueur-750ml",
  "kahlua-original-coffee-liqueur-375ml",
  "izarra-jaune-liqueur-700ml",
  "hpnotiq-liqueur-750ml",
  "izarra-verte-liqueur-700ml",
  "kahlua-chocolate-sips-liqueur-750ml",
  "jackson-morgan-banana-pudding-cream-750ml",
  "kahlua-white-chocolate-sips-liqueur-750ml",
  "jagermeister-herbal-liqueur-175l",
  "jagermeister-herbal-liqueur-50ml",
  "kaiyo-japanese-mizunara-oak-whisky-750ml",
  "kentucky-owl-takumi-edition-bourbon-750ml",
  "kentucky-deluxe-blended-whiskey-175l",
  "kings-family-distillery-bourbon-750ml",
  "john-l-sullivan-irish-whiskey-750ml",
  "kentucky-gentleman-bourbon-375ml",
  "kings-county-blended-bourbon-750ml",
  "jim-beam-kentucky-straight-bourbon-750ml",
  "jim-beam-peach-bourbon-750ml",
  "jim-beam-vanilla-bourbon-750ml",
  "kentucky-deluxe-blended-whiskey-375ml",
  "jim-beam-red-stag-cherry-750ml",
  "kentucky-vintage-small-batch-bourbon-750ml",
  "john-barr-reserve-blend-scotch-750ml",
  "jim-beam-red-stag-cherry-175l",
  "johnnie-walker-blue-label-scotch-750ml",
  "johnnie-walker-green-label-15-year-scotch-750ml",
  "johnnie-walker-gold-label-reserve-scotch-750ml",
  "johnnie-walker-double-black-scotch-750ml",
  "johnnie-walker-high-rye-scotch-750ml",
  "johnnie-walker-red-label-scotch-750ml",
  "johnnie-walker-red-label-scotch-175l",
  "johnny-drum-private-stock-bourbon-750ml",
  "jojo-cookie-dough-chocolate-chip-whiskey-750ml",
  "journeyman-corsets-whips-and-whiskey-750ml",
  "jura-12-year-single-malt-scotch-750ml",
  "journeyman-featherbone-bourbon-750ml",
  "journeyman-last-feather-rye-750ml",
  "jb-rare-blended-scotch-750ml",
  "jack-daniels-bonded-rye-1l",
  "islay-mist-8-year-scotch-750ml",
  "jb-rare-blended-scotch-175l",
  "jw-kelly-old-milford-bourbon-750ml",
  "jack-daniels-bonded-whiskey-700ml",
  "jack-daniels-old-no7-200ml",
  "jack-daniels-old-no7-175l",
  "jack-daniels-old-no7-375ml",
  "jack-daniels-old-no7-100ml",
  "jack-daniels-single-barrel-rye-750ml",
  "jack-daniels-single-barrel-barrel-proof-750ml",
  "jack-daniels-single-barrel-select-750ml",
  "jim-beam-apple-bourbon-375ml",
  "jim-beam-kentucky-straight-bourbon-50ml",
  "jim-beam-black-extra-aged-375ml",
  "jim-beam-kentucky-straight-bourbon-375ml",
  "jeffersons-tropics-aged-in-humidity-750ml",
  "jim-beam-black-7-year-bourbon-750ml",
  "jim-beam-kentucky-fire-750ml",
  "jeffersons-very-small-batch-bourbon-750ml",
  "jesse-james-americas-outlaw-bourbon-750ml",
  "indri-trini-single-malt-indian-whisky-750ml",
  "hand-barrel-white-marble-bourbon-750ml",
  "hudson-bright-lights-big-bourbon-750ml",
  "james-buchanans-special-reserve-18-year-750ml",
  "jura-seven-wood-single-malt-scotch-750ml",
  "jameson-orange-irish-whiskey-750ml",
  "jameson-triple-distilled-irish-whiskey-50ml",
  "jack-daniels-triple-mash-whiskey-700ml",
  "jack-daniels-tennessee-apple-750ml",
  "jameson-black-barrel-irish-whiskey-750ml",
  "jack-daniels-tennessee-fire-750ml",
  "jameson-triple-distilled-irish-whiskey-175l",
  "jeffersons-ocean-rye-voyage-26-750ml",
  "jameson-triple-distilled-irish-whiskey-375ml",
  "jeffersons-reserve-very-small-batch-750ml",
  "jameson-triple-triple-irish-whiskey-750ml",
  "jeffersons-ocean-voyage-32-wheated-750ml",
  "jeffersons-straight-rye-whiskey-750ml"
]);

function createWineProductCardHTML(p, priceStr, image, ratingBadge, customTags, index = 0) {
  const catKey = (p.category || "WHISKEY").toUpperCase();
  const wineTitlesMap = {
    "domaines-des-etoiles-pinot-noir": "Domaines des Etoiles Pinot Noir<br>2021",
    "chateau-margaux-cabernet-sauvignon": "Château Margaux Cabernet<br>Sauvignon 2016",
    "veuve-clicquot-la-grande-dame": "Veuve Clicquot La Grande Dame",
    "chateau-miraval-rose": "Château Miraval Côtes Rose",
    "domaine-de-la-mer-chardonnay": "Domaine de la Mer Chardonnay",
    "sun-drenched-marble-chardonnay": "Sun-Drenched Marble Chardonnay",
    "mahogany-table-cabernet-2018": "Mahogany Table Cabernet 2018",
    "textured-label-pinot-noir": "Textured Label Pinot Noir",
    "gold-foil-vintage-champagne-2012": "Gold Foil Vintage Champagne 2012",
    "silver-bucket-provence-rose": "Silver Bucket Provence Rose",
    "grand-cru-bordeaux-reserve-2015": "Grand Cru Bordeaux Reserve 2015",
    "tuscan-reserve-sangiovese-2019": "Tuscan Reserve Sangiovese 2019",
    "barossa-valley-shiraz-reserve": "Barossa Valley Shiraz Reserve",
    "mendoza-malbec-gran-reserva": "Mendoza Malbec Gran Reserva",
    "sancerre-blanc-les-monts-2022": "Sancerre Blanc Les Monts 2022",
    "chateau-prestige-pauillac-2018": "Château Prestige Pauillac 2018"
  };

  const wineTagsMap = {
    "domaines-des-etoiles-pinot-noir": ["RED", "WINE", "UNITED STATES", "WILLAMETTE VALLEY"],
    "chateau-margaux-cabernet-sauvignon": ["RED WINE", "(GRAND VIN)", "FRANCE", "BORDEAUX"],
    "veuve-clicquot-la-grande-dame": ["SPARKLING", "CHAMPAGNE", "FRANCE", "CHAMPAGNE"],
    "chateau-miraval-rose": ["ROSE WINE", "WINE", "FRANCE", "PROVENCE"],
    "domaine-de-la-mer-chardonnay": ["WHITE WINE", "RESERVE", "FRANCE", "MEDITERRANEAN"],
    "sun-drenched-marble-chardonnay": ["WHITE WINE", "NAPA VALLEY", "UNITED STATES", "CHARDONNAY"],
    "mahogany-table-cabernet-2018": ["RED WINE", "OAKVILLE", "UNITED STATES", "CABERNET"],
    "textured-label-pinot-noir": ["RED WINE", "BURGUNDY", "FRANCE", "PINOT NOIR"],
    "gold-foil-vintage-champagne-2012": ["PRESTIGE", "CHAMPAGNE", "FRANCE", "VINTAGE"],
    "silver-bucket-provence-rose": ["ROSE WINE", "PRESTIGE", "FRANCE", "PROVENCE"],
    "grand-cru-bordeaux-reserve-2015": ["RED WINE", "BORDEAUX", "FRANCE", "GRAND CRU"],
    "tuscan-reserve-sangiovese-2019": ["RED WINE", "BRUNELLO", "ITALY", "SANGIOVESE"],
    "barossa-valley-shiraz-reserve": ["RED WINE", "BAROSSA VALLEY", "AUSTRALIA", "SHIRAZ"],
    "mendoza-malbec-gran-reserva": ["RED WINE", "UCO VALLEY", "ARGENTINA", "MALBEC"],
    "sancerre-blanc-les-monts-2022": ["WHITE WINE", "LOIRE VALLEY", "FRANCE", "SANCERRE"],
    "chateau-prestige-pauillac-2018": ["RED WINE", "BORDEAUX", "FRANCE", "PAUILLAC"]
  };

  const isExplicitNonBestSeller = p.isBestSeller === false || NON_BEST_SELLER_HANDLES.has(p.handle);
  const isBestSeller = !isExplicitNonBestSeller && catKey !== "GIN" && catKey !== "CIGAR";
  const titleHtml = wineTitlesMap[p.handle] || p.title;
  const rawTags = (customTags || wineTagsMap[p.handle] || [p.category]).filter(t => t !== "BEST SELLER");
  const displayedTags = isBestSeller ? ["BEST SELLER", ...rawTags] : rawTags;

  const isInWishlist = typeof Wishlist !== "undefined" && Wishlist.isInWishlist ? Wishlist.isInWishlist(p.handle) : false;
  const heartActiveCls = isInWishlist ? "is-active" : "";
  const heartFill = isInWishlist ? "currentColor" : "none";
  const heartTitle = isInWishlist ? "Remove from Wishlist" : "Save to Wishlist";

  return `
    <article class="product-grid-card wine-card" data-category="${catKey}" style="--prod-index: ${index};">
      
      <!-- Top Arched Image Container -->
      <div class="product-card-arch wine-card-arch">
        ${isBestSeller ? `
          <span class="product-card-bestseller-badge">
            <svg class="bestseller-badge-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            <span>BEST SELLER</span>
          </span>
        ` : ""}
        ${p.batchLabel ? `
          <span class="product-card-batch-badge" aria-label="Batch ${p.batchLabel}">${p.batchLabel}</span>
        ` : ""}
        <a href="product.html?handle=${p.handle}" onclick="openProductQuickView('${p.handle}', event)" class="h-full w-full block relative z-10 overflow-hidden" aria-label="${p.title}">
          ${image ? wbResponsiveImg(image.url, "wine-card-img", image.altText ?? p.title, "(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 260px", index < 2 ? 'decoding="async" fetchpriority="high"' : (index < 4 ? 'decoding="async"' : 'loading="lazy" decoding="async" fetchpriority="low"')) : `
            <div class="flex h-full items-center justify-center text-xs text-[#78716c]">
              No image
            </div>
          `}
        </a>

        <!-- Floating Wishlist Heart Button -->
        <button
          type="button"
          data-heart-handle="${p.handle}"
          onclick="handleWishlistToggle('${p.handle}')"
          class="product-card-heart-btn wine-card-heart-btn ${heartActiveCls}"
          title="${heartTitle}"
          aria-label="${heartTitle}"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="${heartFill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      <!-- Middle Content: Centered Serif Title & Soft Lavender Pill Badges -->
      <div class="flex flex-col items-center text-center relative z-10">
        <a href="product.html?handle=${p.handle}" onclick="openProductQuickView('${p.handle}', event)" class="hover:opacity-80 transition-opacity">
          <h3 class="product-card-title wine-card-title">
            ${titleHtml}
          </h3>
        </a>

        <!-- Soft Lavender Pills -->
        <div class="flex flex-wrap items-center justify-center gap-1.5 mt-1.5 mb-2">
          ${displayedTags.map(tag => `
            <span class="product-card-pill wine-card-pill ${tag === 'BEST SELLER' ? 'pill-bestseller' : ''}">
              ${tag}
            </span>
          `).join("")}
        </div>
      </div>

      <!-- Bottom Bar: MRP Price & Dark Rating Badge Pill -->
      <div class="product-card-footer wine-card-footer">
        ${priceStr ? `
          <div class="flex items-baseline">
            <span class="product-card-mrp-label wine-card-mrp-label">MRP</span>
            <span class="product-card-mrp-price wine-card-mrp-price">
              ${priceStr}
            </span>
          </div>
        ` : `
          <div class="flex items-baseline">
            <span class="product-card-mrp-label wine-card-mrp-label">AVAILABLE IN STORE</span>
          </div>
        `}

        ${ratingBadge ? `
          <div class="product-card-rating-badge wine-card-rating-badge">
            ${ratingBadge}
          </div>
        ` : ""}
      </div>

    </article>
  `;
}

// Reusable Exact Reference Product Item Row Renderer (Dark Luxury Website Theme)
// Reusable Product Grid Card Renderer (Exact Match to Reference Image)
function createProductCardHTML(product, index = 0) {
  const p = product.node;
  const hasPrice = p.priceRange && p.priceRange.minVariantPrice?.amount && !isNaN(parseFloat(p.priceRange.minVariantPrice.amount)) && parseFloat(p.priceRange.minVariantPrice.amount) > 0;
  const priceStr = hasPrice ? formatMoney(p.priceRange.minVariantPrice.amount, p.priceRange.minVariantPrice.currencyCode) : "";
  const image = p.images.edges[0]?.node;

  // Clean raw strings from emoji characters
  const cleanCountry = (p.country || "").replace(/[\u{1F300}-\u{1F9FF}]|[\u{1F600}-\u{1F64F}]|[\u{1F680}-\u{1F6FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F1E6}-\u{1F1FF}]|🏴󠁧󠁢󠁳󠁣󠁴󠁿/gu, "").trim();
  const cleanType = (p.type || "").replace(/[\u{1F300}-\u{1F9FF}]|[\u{1F600}-\u{1F64F}]|[\u{1F680}-\u{1F6FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F1E6}-\u{1F1FF}]/gu, "").trim();
  
  // Rating badge (e.g. 4.8 VIVINO)
  const ratingBadge = p.badges && p.badges[0] ? `${p.badges[0].score} ${p.badges[0].label}` : (p.hasNoDetails ? "" : "4.8 VIVINO");

  // Build pill tags
  const tags = [];
  if (p.hasNoDetails) {
    tags.push(p.category || "WHISKEY");
  } else {
    if (cleanType) {
      cleanType.split(" ").forEach(t => {
        const clean = t.replace(/[^a-zA-Z]/g, "").toUpperCase();
        if (clean && clean.length > 1 && !tags.includes(clean)) tags.push(clean);
      });
    } else {
      tags.push(p.category);
    }

    if (cleanCountry) {
      cleanCountry.replace(/[()]/g, "").split(" ").forEach(c => {
        const clean = c.replace(/[^a-zA-Z]/g, "").toUpperCase();
        if (clean && clean.length > 2 && !tags.includes(clean)) tags.push(clean);
      });
    }
  }

  const displayedTags = tags.slice(0, 4);

  // Return wine-styled card for all categories to maintain consistency
  return createWineProductCardHTML(p, priceStr, image, ratingBadge, displayedTags, index);
}

// Dedicated Category Page Logic

/* ======================================================== */
/* SUPPLEMENTARY CATEGORY & BOTTLE ENRICHMENT ENGINE        */
/* ======================================================== */

function buildProductEnrichment(p, detail = {}) {
  const clean = (v) => String(v || "").replace(/[\u{1F300}-\u{1F9FF}]|[\u{1F600}-\u{1F64F}]|[\u{1F680}-\u{1F6FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F1E6}-\u{1F1FF}]|🏴󠁧󠁢󠁳󠁣󠁴󠁿/gu, "").trim();
  const cat = String(p.category || "WHISKEY").toUpperCase();
  const title = String(detail.title || p.title || "");
  const style = clean(detail.style || p.type || cat);
  const comp = clean(detail.ingredients || p.composition || "");
  const origin = clean(detail.origin || p.country || "Imported & Curated Reserve");
  const rawDesc = String(detail.description || p.description || "");
  const textBlob = `${title} ${style} ${comp} ${rawDesc}`.toLowerCase();

  // ABV inference from detail or description/title without mutating source
  let abv = detail.abv || "";
  if (!abv) {
    const pctMatch = textBlob.match(/(\d{1,2}(?:\.\d+)?)\s*%\s*(?:abv|alc)?/i);
    const proofMatch = textBlob.match(/(\d{2,3}(?:\.\d+)?)\s*proof/i);
    if (pctMatch) abv = `${pctMatch[1]}% ABV`;
    else if (proofMatch) abv = `${(parseFloat(proofMatch[1]) / 2).toFixed(1).replace(/\.0$/, "")}% ABV (${proofMatch[1]} Proof)`;
    else if (cat === "BEER") abv = "4.2%–8.5% ABV (Style Typical)";
    else if (cat === "WINE") abv = "11%–14.8% ABV (Vintage Typical)";
    else if (cat === "READY_TO_ENJOY") abv = "5%–15% ABV";
    else abv = "40%+ ABV (See Bottle Label)";
  }

  // Volume inference
  let volume = detail.volume || "";
  if (!volume) {
    const volMatch = textBlob.match(/(\d+(?:\.\d+)?\s*(?:ml|l|oz)|\d+\s*-?\s*pack)/i);
    volume = volMatch ? volMatch[1].toUpperCase().replace("ML", "mL") : "750 mL Standard";
  }

  // Cask / Distillation craft cue
  let cask = "Traditional Small-Batch Craft";
  if (/sherry|oloroso|pedro xim|px cask/.test(textBlob)) cask = "Oloroso & PX Sherry Oak Cask Maturation";
  else if (/port cask|port finish|port barrel|ruby port/.test(textBlob)) cask = "Bourbon & Seasoned Ruby Port Pipe Finish";
  else if (/whiskey barrel|whiskey cask|bourbon barrel/.test(textBlob)) cask = "60-Day Charred Whiskey Barrel Rested";
  else if (/single barrel|single cask/.test(textBlob)) cask = "Hand-Selected Single Charred White Oak Barrel";
  else if (/bottled-in-bond|bottled in bond/.test(textBlob)) cask = "Bottled-in-Bond (Aged 4+ Yrs, 100 Proof)";
  else if (/cask strength|barrel proof|uncut/.test(textBlob)) cask = "Uncut Natural Cask-Strength Oak Extraction";
  else if (/wheated|high wheat/.test(textBlob)) cask = "Wheated Mashbill in Charred White Oak";
  else if (/rye/.test(textBlob)) cask = "Rye-Forward Mashbill in Charred New Oak";
  else if (/scotch|single malt|highland|speyside|islay|bowmore/.test(textBlob)) cask = "Scottish Oak Hogsheads & Sherry Seasoning";
  else if (/irish|jameson|bushmills/.test(textBlob)) cask = "Triple-Distilled Copper Pot Still, Bourbon & Sherry Casks";
  else if (/bourbon/.test(textBlob)) cask = "Level #3/#4 Charred New American White Oak";
  else if (/anejo|añejo/.test(textBlob)) cask = "1+ Year Oak Barrel Aged Blue Agave";
  else if (/reposado/.test(textBlob)) cask = "2–11 Months Oak Barrel Rested Agave";
  else if (/blanco|plata|silver/.test(textBlob) && cat === "TEQUILA") cask = "Cooked Blue Weber Agave, Unaged Steel Rest";
  else if (cat === "GIN") cask = "Copper Pot Still Vapor & Steeped Botanicals";
  else if (cat === "RUM") cask = "Pot & Column Still Cane / Molasses Reserve";
  else if (cat === "BEER") cask = "Specialty Malt & Hop Cold Conditioning";
  else if (cat === "WINE") cask = "Varietal Temperature Fermentation & Oak Rest";
  else if (cat === "VODKA") cask = "Continuous Column / Pot Distillation & Polishing";

  // Tailored Nose / Palate / Finish + Pairing
  let nose = "Warm toasted oak, orchard fruit, soft vanilla bean, and spice.";
  let palate = "Balanced mid-palate depth with clean caramel, malt, or natural botanicals.";
  let finish = "Smooth, lingering warmth with refined wood and ingredient balance.";
  let pairing = "Pair with aged cheeses, roasted nuts, seared steak, or enjoy neat at cellar temperature.";
  let serve = "Serve spirits neat in a Glencairn or Rocks glass over a single crystal ice sphere, or stir into an Old Fashioned or Manhattan.";

  if (/maple|honey|peach|apple|blackberry|peanut|strawberry|cinnamon|cream|chocolate|espresso|cherry/.test(textBlob) && (cat === "WHISKEY" || cat === "RUM" || cat === "VODKA")) {
    nose = "Aromatic orchard fruit, warm honeycomb or toasted maple sugar, and soft oak vanilla.";
    palate = "Velvety sweet spice and natural flavor upfront rounded by gentle grain or spirit warmth.";
    finish = "Smooth, approachable, and gently warming with lingering dessert spice.";
    pairing = "Pour over vanilla bean gelato, serve alongside smoked bacon appetizers, pecan pie, or mix with ginger ale.";
    serve = "Serve chilled straight, over crushed ice with club soda or ginger beer, or stirred into spiced autumn cocktails.";
  } else if (/islay|smoky|peat|bowmore/.test(textBlob)) {
    nose = "Maritime sea spray, bonfire peat smoke, dark chocolate truffle, and dried Seville orange.";
    palate = "Rich smoky peat interwoven with salted toffee, espresso roast, and sherry oak.";
    finish = "Long, lingering coastal smoke fading into warm dark oak spice.";
    pairing = "Pair alongside sharp aged cheddar, smoked salmon crostini, grilled lamb chops, or 75% dark chocolate.";
    serve = "Sip neat in a Glencairn glass with two drops of cool spring water to open the maritime fruit layers.";
  } else if (cat === "WHISKEY") {
    if (/rye/.test(textBlob)) {
      nose = "Cracked black pepper, toasted rye bread, spearmint leaf, and bright tangerine peel.";
      palate = "Lively cinnamon spice, honeyed baking clover, charred oak, and clove depth.";
      finish = "Crisp, dry spicy crescendo with lingering warm vanilla oak.";
      pairing = "Excellent alongside pastrami, smoked pork ribs, sharp Gruyère, or dark bitter chocolate.";
      serve = "Stir into an aromatic Sazerac, Paper Plane, or Manhattan with sweet vermouth and brandied cherry.";
    } else if (/scotch|single malt|highland|speyside/.test(textBlob)) {
      nose = "Heather honey, poached pear, toasted almond pastry, and gentle European sherry oak.";
      palate = "Silky malted cereal sweetness layered with dried fig, golden raisin, and soft nut spice.";
      finish = "Graceful, medium-long warmth with oak tannins and orchard fruit echo.";
      pairing = "Serve beside roast poultry, smoked trout, nutty sheep-milk cheese, or butter shortbread.";
      serve = "Pour neat at 60–65°F in a tulip nosing glass; avoid heavy ice dilution on single malts.";
    } else {
      nose = "Caramelized brown sugar, charred white oak, toasted pecan, and bright cherry leather.";
      palate = "Full corn sweetness folded into vanilla custard, dark toffee, and baking rye spice.";
      finish = "Round, balanced warmth highlighting seasoned oak char and mild pepper.";
      pairing = "Pairs effortlessly with smoked BBQ brisket, maple-glazed salmon, aged Gouda, or dark pecans.";
      serve = "Enjoy neat, over one large crystal rock, or build an Old Fashioned with demerara and orange peel.";
    }
  } else if (cat === "TEQUILA") {
    if (/anejo|añejo/.test(textBlob)) {
      nose = "Slow-cooked agave caramel, dark chocolate truffle, toasted coconut, and baking spice.";
      palate = "Velvety roasted vanilla bean, sweet oak tannin, dried apricot, and caramelized nut.";
      finish = "Warm, cocoa-dusted oak sweetness with clean lingering agave earth.";
      pairing = "Pair with mole poblano, dark-roast espresso brownies, roasted pork loin, or aged Manchego.";
      serve = "Sip neat like a reserve whiskey in a Riedel tequila glass or tulip flute at room temperature.";
    } else if (/reposado/.test(textBlob)) {
      nose = "Sun-warmed roasted agave nectar accented by mild vanilla oak, lime zest, and white pepper.";
      palate = "Balanced honeycomb sweetness, light caramelized oak, herb sage, and clean pepper.";
      finish = "Smooth, medium-warm citrus and soft toasted wood clarity.";
      pairing = "Matches fish tacos al pastor, guacamole with Cotija cheese, and grilled carne asada.";
      serve = "Sip neat, pour over ice with sparkling grapefruit soda (Paloma), or shake with fresh lime.";
    } else {
      nose = "Bright roasted blue agave piña, cracked white pepper, wet river stone, and Meyer lemon peel.";
      palate = "Crisp mineral agave sweetness, fresh spearmint, savory brine, and vibrant citrus lift.";
      finish = "Ultra-clean, cooling vegetal snap without woody heaviness.";
      pairing = "Bright with shrimp ceviche, street-style street corn, cilantro lime bowls, and fresh queso fresco.";
      serve = "Shake cold in a Tommy’s Margarita with fresh lime juice and organic agave nectar, or sip chilled.";
    }
  } else if (cat === "GIN") {
    nose = "Wild alpine juniper berry, crushed coriander seed, sweet orange zest, and cool botanicals.";
    palate = "Crisp dry citrus oil balanced by angelica root earth, floral cucumber or lavender, and cardamom.";
    finish = "Dry, invigorating botanical snap leaving refreshing lime and pine aromatics.";
    pairing = "Pair with smoked trout dip, cucumber tea sandwiches, salty green olives, and raw oysters.";
    serve = "Pour 2 oz over frozen cubes topped with tonic water and expressed grapefruit peel, or stir cold with dry vermouth.";
  } else if (cat === "RUM") {
    nose = "Toasted sugarcane molasses, ripe plantain, Madagascar vanilla, and warm allspice.";
    palate = "Lush brown butter caramel, roasted pineapple, cinnamon oak spice, and cocoa nib.";
    finish = "Long island warmth fading gracefully into sweet toasted wood.";
    pairing = "Outstanding alongside jerk chicken wings, coconut flan, glazed pork belly, or dark salted chocolate.";
    serve = "Enjoy darker aged bottles neat in a tulip glass, or shake gold & silver bottles into Daiquiris and Painkillers.";
  } else if (cat === "WINE") {
    if (/chardonnay|sauvignon|pinot grigio|prosecco|moscato|white|blanc|blush|rose/.test(textBlob)) {
      nose = "Crisp green orchard pear, white blossom, lemon curd, or lush ripe apricot nectar.";
      palate = "Vibrant natural acidity (or sweet peach effervescence in Moscato & Prosecco) with clean fruit.";
      finish = "Refreshing citrus zest, wet slate minerality, or delicate fine sparkling bubbles.";
      pairing = "Serve chilled beside seared scallops, goat cheese flatbreads, roast chicken, or light salads.";
      serve = "Chill to 45–50°F (Prosecco/Sauvignon colder at 42–45°F) and pour into medium white wine stemware.";
    } else {
      nose = "Crushed blackcurrant, black cherry preserve, mocha nib, and sweet toasted oak spice.";
      palate = "Generous dark red fruit supported by ripe supple tannins and balanced cellar oak.";
      finish = "Warming spiced cherry and velvet espresso lingering smoothly on the palate.";
      pairing = "Ideal with grilled ribeye steak, herb-crusted lamb rack, sharp aged Parmigiano, or mushroom ragout.";
      serve = "Decant 20–30 minutes at 60–64°F in a broad Bordeaux/Burgundy bowl glass to let aromas bloom.";
    }
  } else if (cat === "BEER") {
    nose = "Toasted pale biscuit malt, bright hop citrus peel, or roasted coffee and bittersweet cocoa.";
    palate = "Balanced carbonation with refreshing grain malt sweetness and crisp hop or roasted balance.";
    finish = "Clean quenching crispness (lagers & whites) or smooth velvet dry roast (stouts).";
    pairing = "Pair effortlessly with brick-oven pizza, smashed cheeseburgers, street tacos, or smoked BBQ wings.";
    serve = "Store cold at 38–42°F and pour with a gentle tilt to build a frothy 1-inch aromatic foam collar.";
  } else if (cat === "VODKA") {
    nose = "Pure neutral grain water, subtle white almond peel, clean mineral snow, or bright fresh fruit.";
    palate = "Silky creamy mouthfeel free of astringency with soft winter-grain warmth.";
    finish = "Crisp, ultra-clean cooling exhale with lingering silky smoothness.";
    pairing = "Match ice-cold pours with smoked salmon on rye, salty crisps, stuffed olives, or citrus crudo.";
    serve = "Store in the refrigerator or freezer before pouring neat, over rocks with lime, or into a chilled Martini or Mule.";
  } else {
    nose = "Vibrant fruit aromatics, balanced botanical herbs, and crisp citrus peel clarity.";
    palate = "Immediate ready-to-serve balance uniting crisp spirit structure, citrus zest, and house richness.";
    finish = "Smooth, refreshing finish made for effortless home pouring and craft cocktails.";
    pairing = "Serve chilled beside savory bar plates, cheese boards, grilled tapas, or fresh citrus desserts.";
    serve = "Chill thoroughly before pouring over fresh cubed ice with an expressed citrus peel or splash of sparkling soda.";
  }

  const craftDetail = `Style: ${style}. Crafted using ${comp || "carefully selected natural base ingredients"} with ${cask.toLowerCase()}. ${rawDesc ? rawDesc : "Selected by Whiskey Barrel for balanced character and reliable shelf quality."}`;
  const originDeep = `Origin & Provenance: ${origin}. Every bottle is selected for authentic regional character—highlighting local water, climate aging, and traditional production standards from ${origin}.`;
  const storeDeep = `Keep this ${volume} ${style.toLowerCase()} stored away from heat and direct light. Stocked for in-store browsing at Whiskey Barrel (12205 Shawnee Mission Pkwy, Shawnee, KS 66216). Call +1 (913) 400-2339 to confirm current floor availability.`;

  return {
    abv,
    volume,
    origin,
    cask,
    nose,
    palate,
    finish,
    craftDetail,
    pairing,
    originDeep,
    serve,
    storeDeep,
    quickTastingSummary: `${nose} Palate shows ${palate.charAt(0).toLowerCase() + palate.slice(1)}`
  };
}

function renderProductEnrichment(p) {
  const detail = (typeof PRODUCT_QUICKVIEW_DETAILS !== "undefined" && PRODUCT_QUICKVIEW_DETAILS[p.handle]) || {};
  const info = buildProductEnrichment(p, detail);
  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el && val) el.textContent = val;
  };
  setTxt("product-spec-abv", info.abv);
  setTxt("product-spec-volume", info.volume);
  setTxt("product-spec-origin", info.origin);
  setTxt("product-spec-cask", info.cask);
  setTxt("product-dossier-title", `${p.title} — Tasting Profile, Craft & Serving Guide`);
  setTxt("product-dossier-intro", `Comprehensive tasting breakdown, distillation/aging craft, and pairing highlights for ${p.title}, curated at Whiskey Barrel in Shawnee, Kansas.`);
  setTxt("product-note-nose", info.nose);
  setTxt("product-note-palate", info.palate);
  setTxt("product-note-finish", info.finish);
  setTxt("product-craft-detail", info.craftDetail);
  setTxt("product-pairing-detail", info.pairing);
  setTxt("product-origin-deep", info.originDeep);
  setTxt("product-serve-deep", info.serve);
  setTxt("product-store-deep", info.storeDeep);
}

async function handleCategoryPage() {
  const productsLoading = document.getElementById("products-loading");
  const productsEmpty = document.getElementById("products-empty");
  const productsGrid = document.getElementById("products-grid");
  if (productsGrid) {
    const warm = () => { if (typeof ensureProductDetailsLoaded === "function") ensureProductDetailsLoaded(); };
    productsGrid.addEventListener("pointerenter", warm, { once: true, passive: true });
    productsGrid.addEventListener("touchstart", warm, { once: true, passive: true });
  }
  const heroTitle = document.getElementById("category-hero-title");
  const heroSubtitle = document.getElementById("category-hero-subtitle");
  const breadcrumbCategoryEl = document.getElementById("breadcrumb-current-category");

  const CATEGORY_META = {
    WHISKEY: {
      title: "Whiskey Collection",
      subtitle: "Explore our hand-selected single malts and small-batch reserve bourbons aged in charred oak.",
      products: WHISKEY_PRODUCTS
    },
    RUM: {
      title: "Rum Collection",
      subtitle: "Discover our rare small-batch aged rums with rich caramel, molasses, and oak spice notes.",
      products: RUM_PRODUCTS
    },
    BEER: {
      title: "Craft Beer Collection",
      subtitle: "Taste our artisanal belgian abbey ales, hazy IPAs, and oak barrel aged reserve stouts.",
      products: BEER_PRODUCTS
    },
    VODKA: {
      title: "Ultra-Premium Vodka",
      subtitle: "Savour our triple-distilled, hand-blown decanter and crystal filtered reserve vodkas.",
      products: VODKA_PRODUCTS
    },
    WINE: {
      title: "Fine Wine Collection",
      subtitle: "Experience vintage Cabernet Sauvignon, Pinot Noir, prestige Champagne, and chilled Provence Rose.",
      products: WINE_PRODUCTS
    },
    GIN: {
      title: "Botanical Gin Collection",
      subtitle: "Handcrafted small-batch gin distilled with rare mountain juniper, citrus peel, and wild lavender.",
      products: GIN_PRODUCTS
    },
    TEQUILA: {
      title: "Tequila & Mezcal Collection",
      subtitle: "Handcrafted 100% blue agave highland tequilas and artisanal smoky mezcals aged in charred white oak.",
      products: TEQUILA_PRODUCTS
    },
    READY_TO_ENJOY: {
      title: "Ready to Enjoy",
      subtitle: "Discover a selection of refreshing, ready-to-serve favourites & cocktails.",
      products: READY_TO_ENJOY_PRODUCTS
    },
    BEYOND_THE_CLASSICS: {
      title: "Beyond the Classics",
      subtitle: "Explore more of what Whiskey Barrel has to offer — imported liqueurs, aperitivos, and aromatic bitters.",
      products: BEYOND_THE_CLASSICS_PRODUCTS
    },
    CIGAR: {
      title: "Artisanal Cigar Collection",
      subtitle: "Hand-rolled Nicaraguan long-filler cigars presented in engraved solid mahogany humidor boxes.",
      products: []
    }
  };

  let currentCategoryProducts = [];
  let activeRenderToken = 0;

  const filterAndRenderProducts = (filteredList) => {
    const token = ++activeRenderToken;
    window.activeCategoryProducts = Array.isArray(filteredList) ? filteredList : [];
    if (!productsGrid) return;
    if (productsLoading) productsLoading.classList.add("hidden");

    if (!filteredList || filteredList.length === 0) {
      productsGrid.classList.add("hidden");
      if (productsEmpty) {
        productsEmpty.classList.remove("hidden");
        const emptyTitle = document.getElementById("products-empty-title");
        const emptyDesc = document.getElementById("products-empty-desc");
        if (emptyTitle) emptyTitle.textContent = "No Products Found";
        if (emptyDesc) emptyDesc.textContent = "No items match your selected price filter. Try selecting another filter option.";
      }
      return;
    }

    productsEmpty?.classList.add("hidden");
    productsGrid.classList.remove("hidden");

    const FIRST_CHUNK = 16;
    const BATCH_SIZE = 24;
    if (filteredList.length <= FIRST_CHUNK) {
      productsGrid.innerHTML = filteredList.map((product, idx) => createProductCardHTML(product, idx)).join("");
      return;
    }

    productsGrid.innerHTML = filteredList.slice(0, FIRST_CHUNK).map((product, idx) => createProductCardHTML(product, idx)).join("");
    let offset = FIRST_CHUNK;
    const appendBatch = () => {
      if (token !== activeRenderToken || offset >= filteredList.length) return;
      const end = Math.min(offset + BATCH_SIZE, filteredList.length);
      let chunkHtml = "";
      for (let i = offset; i < end; i++) {
        chunkHtml += createProductCardHTML(filteredList[i], i);
      }
      productsGrid.insertAdjacentHTML("beforeend", chunkHtml);
      offset = end;
      if (offset < filteredList.length) {
        setTimeout(appendBatch, 0);
      }
    };
    setTimeout(appendBatch, 0);
  };

  const renderCategory = (catKey, updateUrl = false) => {
    const key = (catKey || "WHISKEY").toUpperCase();
    const meta = CATEGORY_META[key] || CATEGORY_META.WHISKEY;

    // Ensure category cards grid (category pile) is hidden on category page
    const categoryCardsGrid = document.getElementById("category-cards-grid");
    if (categoryCardsGrid) {
      categoryCardsGrid.style.display = "none";
    }

    // Update Title, Subtitle, Breadcrumbs, Page Title
    document.title = `${meta.title} — Whiskey Barrel`;
    if (heroTitle) heroTitle.textContent = meta.title;
    if (heroSubtitle) heroSubtitle.textContent = meta.subtitle;
    if (breadcrumbCategoryEl) {
      breadcrumbCategoryEl.textContent = key === "READY_TO_ENJOY" ? "Ready to Enjoy" : (key === "BEYOND_THE_CLASSICS" ? "Beyond the Classics" : key.charAt(0) + key.slice(1).toLowerCase());
    }

    // Toggle Exclusive Category Action Buttons (Maps, Phone, Instagram, WhatsApp) for WHISKEY, RUM, BEER, VODKA, WINE, GIN
    const whiskeyFooterActionsEl = document.getElementById("whiskey-footer-actions");
    const defaultFooterSocialEl = document.getElementById("default-footer-social");
    if (whiskeyFooterActionsEl) {
      if (["WHISKEY", "RUM", "BEER", "VODKA", "WINE", "TEQUILA", "GIN", "READY_TO_ENJOY", "BEYOND_THE_CLASSICS"].includes(key)) {
        whiskeyFooterActionsEl.classList.remove("hidden");
        whiskeyFooterActionsEl.style.display = "flex";
        if (defaultFooterSocialEl) {
          defaultFooterSocialEl.classList.add("hidden");
          defaultFooterSocialEl.style.display = "none";
        }
        if (window.lucide) {
          window.lucide.createIcons({ root: whiskeyFooterActionsEl });
        }
      } else {
        whiskeyFooterActionsEl.classList.add("hidden");
        whiskeyFooterActionsEl.style.display = "none";
        if (defaultFooterSocialEl) {
          defaultFooterSocialEl.classList.remove("hidden");
          defaultFooterSocialEl.style.display = "flex";
        }
      }
    }




    if (updateUrl) {
      const url = new URL(window.location);
      url.searchParams.set("category", key);
      history.pushState({ category: key }, "", url);
    }

    const filterBeamWrapper = document.querySelector(".cask-filter-beam-wrapper");
    const cigarComingSoonEl = document.getElementById("cigar-coming-soon");

    if (key === "CIGAR") {
      if (filterBeamWrapper) filterBeamWrapper.classList.add("hidden");
      if (productsLoading) productsLoading.classList.add("hidden");
      if (productsGrid) productsGrid.classList.add("hidden");
      if (productsEmpty) productsEmpty.classList.add("hidden");
      if (cigarComingSoonEl) {
        cigarComingSoonEl.classList.remove("hidden");
        const comingSoonDesc = cigarComingSoonEl.querySelector("p");
        if (comingSoonDesc) {
          comingSoonDesc.textContent = "Our curated humidor selection and hand-rolled artisanal cigars are currently in preparation. Please check back soon for the official release.";
        }
      }
      return;
    } else {
      if (filterBeamWrapper) filterBeamWrapper.classList.remove("hidden");
      if (cigarComingSoonEl) cigarComingSoonEl.classList.add("hidden");
    }

    currentCategoryProducts = meta.products || [];
    resetAllFilters();
  };

  // Bind Category Page Filter Bar options
  const staffPickBtn = document.getElementById("filter-staff-pick");
  const newArrivalsBtn = document.getElementById("filter-new-arrivals");
  const onSaleBtn = document.getElementById("filter-on-sale");
  const resetBtn = document.getElementById("filter-reset");
  const priceFilterBtn = document.getElementById("price-filter-btn");
  const priceDropdown = document.getElementById("price-dropdown");
  const priceChevron = document.getElementById("price-chevron");
  const priceFilterLabel = document.getElementById("price-filter-label");
  const priceItems = document.querySelectorAll("#price-dropdown .price-dropdown-item");

  let activeQuickFilter = null; // 'staff-pick' | 'new-arrivals' | 'on-sale' | null
  let activePriceRange = "all";

  const clearQuickFilterPills = () => {
    staffPickBtn?.classList.remove("active-pill", "active");
    newArrivalsBtn?.classList.remove("active-pill", "active");
    onSaleBtn?.classList.remove("active-pill", "active");
  };

  const getProductPrice = (p) => {
    const raw = p?.node?.priceRange?.minVariantPrice?.amount ??
                p?.node?.variants?.edges?.[0]?.node?.price?.amount ??
                p?.node?.price?.amount ??
                p?.priceRange?.minVariantPrice?.amount ??
                p?.price?.amount ??
                p?.price ??
                0;
    if (typeof raw === "number") return raw;
    const cleaned = String(raw).replace(/[^0-9.]/g, "");
    return parseFloat(cleaned) || 0;
  };

  const applyCombinedFilters = () => {
    let filtered = [...currentCategoryProducts];

    // 1. Apply quick filter
    if (activeQuickFilter === "staff-pick") {
      const sp = filtered.filter((p) => p.node?.badges?.some((b) => b.label === "VIVINO" || b.label === "WE" || parseFloat(b.score) >= 90));
      filtered = sp.length ? sp : filtered;
    } else if (activeQuickFilter === "new-arrivals") {
      filtered = [...filtered].reverse();
    } else if (activeQuickFilter === "on-sale") {
      const os = filtered.filter((p) => p.node?.badges?.some((b) => b.label === "AGED" || b.label === "LIMITED" || b.label === "RESERVE"));
      filtered = os.length ? os : filtered;
    }

    // 2. Apply price filter
    if (activePriceRange && activePriceRange !== "all") {
      if (activePriceRange === "under-50") {
        filtered = filtered.filter((p) => getProductPrice(p) < 50);
      } else if (activePriceRange === "50-100") {
        filtered = filtered.filter((p) => {
          const amt = getProductPrice(p);
          return amt >= 50 && amt <= 100;
        });
      } else if (activePriceRange === "100-200") {
        filtered = filtered.filter((p) => {
          const amt = getProductPrice(p);
          return amt >= 100 && amt <= 200;
        });
      } else if (activePriceRange === "200-500") {
        filtered = filtered.filter((p) => {
          const amt = getProductPrice(p);
          return amt >= 200 && amt <= 500;
        });
      } else if (activePriceRange === "above-500") {
        filtered = filtered.filter((p) => getProductPrice(p) > 500);
      }
    }

    filterAndRenderProducts(filtered);
  };

  const resetAllFilters = () => {
    activeQuickFilter = null;
    activePriceRange = "all";
    clearQuickFilterPills();
    if (priceFilterBtn) priceFilterBtn.classList.remove("active-pill", "active");
    if (priceFilterLabel) priceFilterLabel.textContent = "PRICE RANGE";
    if (priceChevron) priceChevron.textContent = "▼";
    if (priceDropdown) priceDropdown.classList.add("hidden");
    priceItems.forEach((item) => {
      if (item.getAttribute("data-price-range") === "all") {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });
    applyCombinedFilters();
  };

  const applyPriceRangeFilter = (range, labelText) => {
    activePriceRange = range || "all";

    // Update button text & active button pill state
    if (priceFilterLabel) {
      priceFilterLabel.textContent = !range || range === "all" ? "PRICE RANGE" : (labelText || range.toUpperCase());
    }

    if (priceFilterBtn) {
      if (range && range !== "all") {
        priceFilterBtn.classList.add("active-pill", "active");
      } else {
        priceFilterBtn.classList.remove("active-pill", "active");
      }
    }

    priceItems.forEach((item) => {
      const itemRange = item.getAttribute("data-price-range");
      if (itemRange === activePriceRange) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    applyCombinedFilters();
  };

  priceItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const range = item.getAttribute("data-price-range");
      const labelText = item.textContent.trim();
      priceDropdown?.classList.add("hidden");
      if (priceChevron) priceChevron.textContent = "▼";
      applyPriceRangeFilter(range, labelText);
    });
  });

  if (staffPickBtn) {
    staffPickBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (activeQuickFilter === "staff-pick") {
        activeQuickFilter = null;
        staffPickBtn.classList.remove("active-pill", "active");
      } else {
        clearQuickFilterPills();
        activeQuickFilter = "staff-pick";
        staffPickBtn.classList.add("active-pill", "active");
      }
      applyCombinedFilters();
    });
  }

  if (newArrivalsBtn) {
    newArrivalsBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (activeQuickFilter === "new-arrivals") {
        activeQuickFilter = null;
        newArrivalsBtn.classList.remove("active-pill", "active");
      } else {
        clearQuickFilterPills();
        activeQuickFilter = "new-arrivals";
        newArrivalsBtn.classList.add("active-pill", "active");
      }
      applyCombinedFilters();
    });
  }

  if (onSaleBtn) {
    onSaleBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (activeQuickFilter === "on-sale") {
        activeQuickFilter = null;
        onSaleBtn.classList.remove("active-pill", "active");
      } else {
        clearQuickFilterPills();
        activeQuickFilter = "on-sale";
        onSaleBtn.classList.add("active-pill", "active");
      }
      applyCombinedFilters();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", (e) => {
      e.preventDefault();
      resetAllFilters();
    });
  }

  // Get initial category from query parameter or hash
  const getInitialCategory = () => {
    const params = new URLSearchParams(window.location.search);
    let cat = params.get("category");
    if (!cat) {
      cat = window.location.hash.replace("#", "");
    }
    return cat ? cat.toUpperCase() : "WHISKEY";
  };

  const applyInitialFiltersFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    const initialPrice = params.get("price");
    const initialFilter = params.get("filter");

    if (initialPrice) {
      const matchingItem = Array.from(priceItems).find((i) => i.getAttribute("data-price-range") === initialPrice);
      const label = matchingItem ? matchingItem.textContent.trim() : (initialPrice === "all" ? "ALL PRICES" : initialPrice.toUpperCase());
      applyPriceRangeFilter(initialPrice, label);
    } else if (initialFilter === "staff-pick") {
      staffPickBtn?.click();
    } else if (initialFilter === "new-arrivals") {
      newArrivalsBtn?.click();
    } else if (initialFilter === "on-sale") {
      onSaleBtn?.click();
    }
  };

  renderCategory(getInitialCategory(), false);
  applyInitialFiltersFromUrl();

  window.addEventListener("popstate", () => {
    renderCategory(getInitialCategory(), false);
    applyInitialFiltersFromUrl();
  });
}

async function handleProductPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const handle = urlParams.get("handle");

  const productLoading = document.getElementById("product-loading");
  const productNotFound = document.getElementById("product-not-found");
  const productDetails = document.getElementById("product-details");

  if (!handle) {
    if (productLoading) productLoading.classList.add("hidden");
    productNotFound?.classList.remove("hidden");
    return;
  }

  try {
    const product = await fetchProductByHandle(handle);
    if (productLoading) productLoading.classList.add("hidden");

    if (!product || !product.node) {
      productNotFound?.classList.remove("hidden");
      return;
    }

    const p = product.node;
    productDetails?.classList.remove("hidden");

    // Dynamic Back Button according to product category
    const backLink = document.getElementById("product-back-link");
    const backText = document.getElementById("product-back-text");
    if (backLink && p.category) {
      backLink.href = `category.html?category=${encodeURIComponent(p.category)}`;
      if (backText) {
        const catName = p.category === "READY_TO_ENJOY" ? "Ready to Enjoy" : (p.category === "BEYOND_THE_CLASSICS" ? "Beyond the Classics" : p.category.charAt(0).toUpperCase() + p.category.slice(1).toLowerCase());
        backText.textContent = `Back to ${catName} Collection`;
      }
    }

    // Renders the details DOM elements
    document.title = `${p.title} — Whiskey Barrel`;
    
    // Set dynamic meta tags (title / description)
    document.querySelector('meta[name="description"]')?.setAttribute("content", `Buy ${p.title} from Whiskey Barrel, small-batch single malt aged in charred American oak.`);

    const catKey = (p.category || "").toUpperCase();
    const isExplicitNonBestSeller = p.isBestSeller === false || NON_BEST_SELLER_HANDLES.has(p.handle);
    const isBestSeller = !isExplicitNonBestSeller && catKey !== "GIN" && catKey !== "CIGAR";

    const imgContainer = document.getElementById("product-image-container");
    const image = p.images.edges[0]?.node;
    if (imgContainer) {
      if (image) {
        imgContainer.innerHTML = `
          ${isBestSeller ? `
            <span class="product-detail-bestseller-badge">
              <svg class="bestseller-badge-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              <span>BEST SELLER</span>
            </span>
          ` : ""}
          ${wbResponsiveImg(image.url, "h-full w-full object-contain transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105", image.altText ?? p.title, "(max-width: 1024px) 92vw, 560px", 'decoding="async" fetchpriority="high"')}
        `;
      } else {
        imgContainer.innerHTML = `<div class="flex h-[560px] items-center justify-center text-muted-foreground">No image</div>`;
      }
    }

    const titleEl = document.getElementById("product-title");
    if (titleEl) titleEl.textContent = p.title;

    const badgesContainer = document.getElementById("product-badges-container");
    if (badgesContainer) {
      let badgesHtml = "";
      if (isBestSeller) {
        badgesHtml += `
          <span class="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold tracking-wider rounded border border-ember text-ember bg-ember/15 shadow-[0_0_12px_rgba(212,168,106,0.25)]">
            <svg class="w-3 h-3 text-ember fill-current" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <span>BEST SELLER</span>
          </span>
        `;
      }
      if (p.badges) {
        badgesHtml += p.badges.map(b => `
          <span class="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold tracking-wider rounded border border-ember/50 text-ember bg-ember/10">
            <span class="text-[#a1a1aa] font-medium">${b.label}</span>
            <span class="font-bold text-[#ffffff]">${b.score}</span>
          </span>
        `).join("");
      }
      badgesContainer.innerHTML = badgesHtml;
    }

    const countryEl = document.getElementById("product-country");
    if (countryEl && p.country) countryEl.textContent = p.country;

    const compositionEl = document.getElementById("product-composition");
    if (compositionEl && p.composition) compositionEl.textContent = p.composition;

    const typeEl = document.getElementById("product-type");
    if (typeEl && p.type) typeEl.textContent = p.type;

    const descriptionEl = document.getElementById("product-description");
    if (descriptionEl) descriptionEl.textContent = p.description || "Available in store at Whiskey Barrel. Visit us at 12205 Shawnee Mission Parkway for availability and details.";

    const priceEl = document.getElementById("product-price");
    const optionsContainer = document.getElementById("product-variants-container");
    const optionsButtons = document.getElementById("product-variants-buttons");

    let activeVariantIndex = 0;

    const updateSelectedVariantUI = () => {
      const variant = p.variants.edges[activeVariantIndex]?.node;
      
      // Update Price
      if (priceEl) {
        if (variant && variant.price?.amount && parseFloat(variant.price.amount) > 0) {
          priceEl.textContent = formatMoney(variant.price.amount, variant.price.currencyCode);
        } else if (p.priceRange && p.priceRange.minVariantPrice?.amount && parseFloat(p.priceRange.minVariantPrice.amount) > 0) {
          priceEl.textContent = formatMoney(
            p.priceRange.minVariantPrice.amount,
            p.priceRange.minVariantPrice.currencyCode
          );
        } else {
          priceEl.textContent = "Available in Store";
        }
      }

      // Update buttons selected classes
      if (optionsButtons) {
        const buttons = optionsButtons.querySelectorAll("button");
        buttons.forEach((btn, idx) => {
          if (idx === activeVariantIndex) {
            btn.className = "rounded-sm border px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-all duration-500 border-ember text-ember";
          } else {
            btn.className = "rounded-sm border px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-all duration-500 border-border text-muted-foreground hover:border-ember/60";
          }
        });
      }
    };

    // Render option buttons if multiple variants exist
    if (p.variants.edges.length > 1) {
      optionsContainer?.classList.remove("hidden");
      if (optionsButtons) {
        optionsButtons.innerHTML = p.variants.edges.map((v, i) => {
          return `
            <button type="button" data-index="${i}">
              ${v.node.title}
            </button>
          `;
        }).join("");

        // Bind clicks on option buttons
        optionsButtons.querySelectorAll("button").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeVariantIndex = parseInt(btn.getAttribute("data-index"));
            updateSelectedVariantUI();
          });
        });
      }
    }

    // Set initial display
    updateSelectedVariantUI();

    // Product page wishlist button integration
    const prodWishlistBtn = document.getElementById("product-wishlist-btn");
    const prodWishlistText = document.getElementById("product-wishlist-btn-text");
    if (prodWishlistBtn) {
      const updateProdWishlistUI = () => {
        const inWishlist = Wishlist.isInWishlist(p.handle);
        if (inWishlist) {
          prodWishlistBtn.classList.add("bg-ember", "text-[#14100c]");
          prodWishlistBtn.classList.remove("bg-ember/10", "text-ember");
          const svg = prodWishlistBtn.querySelector("svg");
          if (svg) svg.setAttribute("fill", "currentColor");
          if (prodWishlistText) prodWishlistText.textContent = "In Wishlist";
        } else {
          prodWishlistBtn.classList.remove("bg-ember", "text-[#14100c]");
          prodWishlistBtn.classList.add("bg-ember/10", "text-ember");
          const svg = prodWishlistBtn.querySelector("svg");
          if (svg) svg.setAttribute("fill", "none");
          if (prodWishlistText) prodWishlistText.textContent = "Add to Wishlist";
        }
      };

      updateProdWishlistUI();

      prodWishlistBtn.addEventListener("click", () => {
        const selectedVariant = p.variants.edges[activeVariantIndex]?.node;
        Wishlist.toggleItem(p.handle, selectedVariant?.id);
        updateProdWishlistUI();
      });
    }

    renderProductEnrichment(p);

    // Trigger reveal animations on details load
    initRevealAnimations();
  } catch (error) {
    console.error("Failed to load product page details:", error);
    if (productLoading) productLoading.classList.add("hidden");
    productNotFound?.classList.remove("hidden");
  }
}

let quickViewCurrentIndex = 0;
let quickViewActiveList = [];

let wbProductDetailsPromise = null;
function ensureProductDetailsLoaded() {
  if (typeof PRODUCT_QUICKVIEW_DETAILS !== "undefined") return Promise.resolve();
  if (!wbProductDetailsPromise) {
    wbProductDetailsPromise = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = "product-details.min.js";
      s.defer = true;
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });
  }
  return wbProductDetailsPromise;
}

async function openProductQuickView(handle, event) {
  if (event) {
    if (event.ctrlKey || event.metaKey || event.button === 1) return;
    event.preventDefault();
    event.stopPropagation();
  }

  await ensureProductDetailsLoaded();

  // Determine active product list: currently rendered category list if defined and non-empty, else all products
  const activeProducts = (Array.isArray(window.activeCategoryProducts) && window.activeCategoryProducts.length > 0)
    ? window.activeCategoryProducts
    : getAllStoreProductsList();

  const idx = activeProducts.findIndex(p => p.node && p.node.handle === handle);
  if (idx !== -1) {
    quickViewActiveList = activeProducts;
    quickViewCurrentIndex = idx;
    showQuickViewModalForProduct(activeProducts[idx].node);
  } else {
    // Try finding in all products
    const all = getAllStoreProductsList();
    const fallbackIdx = all.findIndex(p => p.node && p.node.handle === handle);
    if (fallbackIdx !== -1) {
      quickViewActiveList = all;
      quickViewCurrentIndex = fallbackIdx;
      showQuickViewModalForProduct(all[fallbackIdx].node);
    }
  }
}

function showQuickViewModalForProduct(p) {
  const modal = document.getElementById("product-quickview-modal");
  if (!modal) return;

  const detail = (typeof PRODUCT_QUICKVIEW_DETAILS !== "undefined" && PRODUCT_QUICKVIEW_DETAILS[p.handle]) || {};
  
  // Clean raw strings from emoji characters
  const cleanCountry = (p.country || "").replace(/[\u{1F300}-\u{1F9FF}]|[\u{1F600}-\u{1F64F}]|[\u{1F680}-\u{1F6FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F1E6}-\u{1F1FF}]|🏴󠁧󠁢󠁳󠁣󠁴󠁿/gu, "").trim();
  const cleanType = (p.type || "").replace(/[\u{1F300}-\u{1F9FF}]|[\u{1F600}-\u{1F64F}]|[\u{1F680}-\u{1F6FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F1E6}-\u{1F1FF}]/gu, "").trim();
  const cleanComposition = (p.composition || "").replace(/[\u{1F300}-\u{1F9FF}]|[\u{1F600}-\u{1F64F}]|[\u{1F680}-\u{1F6FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F1E6}-\u{1F1FF}]/gu, "").trim();

  const hasPrice = p.priceRange && p.priceRange.minVariantPrice?.amount && !isNaN(parseFloat(p.priceRange.minVariantPrice.amount)) && parseFloat(p.priceRange.minVariantPrice.amount) > 0;
  const priceStr = hasPrice ? formatMoney(p.priceRange.minVariantPrice.amount, p.priceRange.minVariantPrice.currencyCode) : "Available in Store";
  const imageUrl = p.images?.edges?.[0]?.node?.url || "assets/cat-whiskey-lux.webp";

  // Elements
  const topBadgeText = document.getElementById("modal-top-badge-text");
  const originText = document.getElementById("modal-origin-text");
  const eyebrowEl = document.getElementById("modal-eyebrow");
  const titleEl = document.getElementById("modal-product-title");
  const codeEl = document.getElementById("modal-product-code");
  const priceEl = document.getElementById("modal-product-price");
  const styleEl = document.getElementById("modal-spec-style");
  const ingredientsEl = document.getElementById("modal-spec-ingredients");
  const originSpecEl = document.getElementById("modal-spec-origin");
  const abvEl = document.getElementById("modal-spec-abv");
  const volumeEl = document.getElementById("modal-spec-volume");
  const descEl = document.getElementById("modal-product-desc");
  const imgEl = document.getElementById("modal-product-img");

  if (topBadgeText) topBadgeText.textContent = detail.badge || (cleanType ? cleanType.toUpperCase() : p.category);
  if (originText) originText.textContent = "Origin: " + (detail.origin || cleanCountry || "Imported");
  if (eyebrowEl) eyebrowEl.textContent = detail.eyebrow || (cleanType ? cleanType.toUpperCase() : (p.category + " SELECTION"));
  if (titleEl) titleEl.textContent = detail.title || p.title;
  if (codeEl) codeEl.textContent = detail.subtitle || (p.title.toUpperCase() + " 750ML");
  if (priceEl) priceEl.textContent = detail.price || priceStr;
  if (styleEl) styleEl.textContent = detail.style || cleanType || p.category;
  if (ingredientsEl) ingredientsEl.textContent = detail.ingredients || cleanComposition || "Fine selected grains & pure spring water";
  if (originSpecEl) originSpecEl.textContent = detail.origin || cleanCountry || "Imported";
  if (abvEl) abvEl.textContent = detail.abv || "40% ABV";
  if (volumeEl) volumeEl.textContent = detail.volume || "750 ml";
  if (descEl) descEl.textContent = detail.description || p.description || "Available in store at Whiskey Barrel. Visit us at 12205 Shawnee Mission Parkway for pricing, tasting notes, and bottle availability.";

  if (imgEl) {
    const avifSrc = document.getElementById("modal-product-src-avif");
    const webpSrc = document.getElementById("modal-product-src-webp");
    const modalSizes = "(max-width: 768px) 75vw, 420px";
    const avifSet = wbImgSrcset(imageUrl, "avif");
    const webpSet = wbImgSrcset(imageUrl, "webp");
    if (avifSrc) {
      if (avifSet) { avifSrc.srcset = avifSet; avifSrc.sizes = modalSizes; }
      else { avifSrc.removeAttribute("srcset"); avifSrc.removeAttribute("sizes"); }
    }
    if (webpSrc) {
      if (webpSet) { webpSrc.srcset = webpSet; webpSrc.sizes = modalSizes; }
      else { webpSrc.removeAttribute("srcset"); webpSrc.removeAttribute("sizes"); }
    }
    imgEl.src = imageUrl;
    const modalBase = wbImgBase(imageUrl);
    if (modalBase) {
      const [mw, mh] = wbImgDims(modalBase);
      imgEl.setAttribute("width", String(mw));
      imgEl.setAttribute("height", String(mh));
    } else {
      imgEl.removeAttribute("width");
      imgEl.removeAttribute("height");
    }
    imgEl.alt = (p.images?.edges?.[0]?.node?.altText) || (detail.title ? `${detail.title} - ${detail.style || p.category || "Fine Spirits"}` : p.title);
  }

  const modalEnrich = buildProductEnrichment(p, detail);
  const mAccTasting = document.getElementById("modal-acc-tasting");
  const mAccCraft = document.getElementById("modal-acc-craft");
  const mAccPairing = document.getElementById("modal-acc-pairing");
  const mAccDetails = document.getElementById("modal-tasting-accordion");
  if (mAccTasting) mAccTasting.textContent = modalEnrich.quickTastingSummary;
  if (mAccCraft) mAccCraft.textContent = modalEnrich.craftDetail;
  if (mAccPairing) mAccPairing.textContent = modalEnrich.pairing;
  if (mAccDetails) mAccDetails.removeAttribute("open");

  // Display modal
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeProductQuickView() {
  const modal = document.getElementById("product-quickview-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function navigateQuickView(direction) {
  if (!quickViewActiveList || quickViewActiveList.length === 0) return;
  quickViewCurrentIndex = (quickViewCurrentIndex + direction + quickViewActiveList.length) % quickViewActiveList.length;
  const nextProd = quickViewActiveList[quickViewCurrentIndex];
  if (nextProd && nextProd.node) {
    showQuickViewModalForProduct(nextProd.node);
  }
}

// Bind modal controls once DOM is ready
function setupProductQuickViewListeners() {
  const modal = document.getElementById("product-quickview-modal");
  if (!modal) return;

  const closeBtn = document.getElementById("modal-close-btn");
  if (closeBtn) {
    closeBtn.onclick = (e) => {
      e.stopPropagation();
      closeProductQuickView();
    };
  }

  const prevBtn = document.getElementById("modal-prev-btn");
  if (prevBtn) {
    prevBtn.onclick = (e) => {
      e.stopPropagation();
      navigateQuickView(-1);
    };
  }

  const nextBtn = document.getElementById("modal-next-btn");
  if (nextBtn) {
    nextBtn.onclick = (e) => {
      e.stopPropagation();
      navigateQuickView(1);
    };
  }

  // Close on clicking backdrop
  modal.onclick = (e) => {
    if (e.target === modal || e.target.classList.contains("product-modal-container")) {
      closeProductQuickView();
    }
  };

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (modal.classList.contains("hidden")) return;
    if (e.key === "Escape") {
      closeProductQuickView();
    } else if (e.key === "ArrowLeft") {
      navigateQuickView(-1);
    } else if (e.key === "ArrowRight") {
      navigateQuickView(1);
    }
  });
}

// Auto-bind on load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupProductQuickViewListeners);
} else {
  setupProductQuickViewListeners();
}

window.openProductQuickView = openProductQuickView;
window.closeProductQuickView = closeProductQuickView;
window.navigateQuickView = navigateQuickView;
window.handleCategoryPage = handleCategoryPage;
window.handleProductPage = handleProductPage;
