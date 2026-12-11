// Responsive optimized image catalog (assets/opt/<name>-<w>.{avif,webp})
const WB_OPT_PRODUCTS_STR = "whiskey-johnnie-walker-black-label,whiskey-makers-mark-bourbon,whiskey-jim-beam-devils-cut,whiskey-knob-creek-smoked-maple,whiskey-jack-daniels-old-no7,whiskey-fireball-cinnamon,whiskey-blue-note-crossroads,whiskey-woodford-reserve-select,whiskey-bulleit-rye-12-years,whiskey-jameson-triple-distilled,whiskey-elijah-craig-1789,whiskey-four-roses-bourbon,whiskey-crown-royal-kc-edition,whiskey-dewars-white-label,whiskey-wild-turkey-101,whiskey-basil-hayden,whiskey-michters-us1,whiskey-evan-williams,whiskey-angels-envy,whiskey-larceny-small-batch,whiskey-crown-royal-apple,whiskey-crown-royal-deluxe,whiskey-jim-beam-175l,whiskey-jack-daniels-honey,whiskey-gentleman-jack,whiskey-knob-creek-9yr,whiskey-old-forester-100,whiskey-rittenhouse-rye,whiskey-glenfiddich-14,whiskey-bushmills-original,whiskey-monkey-shoulder,whiskey-chivas-regal-12,whiskey-hennessy-vs-cognac,whiskey-bakers-7-year,whiskey-bardstown-origin-high-wheat,whiskey-bardstown-origin-bottled-in-bond,whiskey-balcones-baby-blue,whiskey-balblair-15-year,whiskey-balcones-texas-pot-still,whiskey-backbone-bourbon-uncut,whiskey-bardstown-origin-toasted-cherry-rye,whiskey-2xo-american-oak-bourbon,whiskey-barrell-foundation-bourbon,whiskey-barrell-dovetail,whiskey-compass-box-artist-blend,whiskey-barrell-seagrass-rye,whiskey-widow-jane-baby-jane,whiskey-291-barrel-proof-colorado,whiskey-1792-small-batch-175l,whiskey-aberlour-12-year,whiskey-aberfeldy-12-year,whiskey-ancient-age-bourbon-175l,whiskey-1792-small-batch-bourbon,whiskey-1620-small-batch-bourbon,whiskey-ancient-age-bourbon-750ml,whiskey-angels-envy-triple-oak,whiskey-angels-envy-port-finish-375ml,whiskey-augusta-buckners-10-year,whiskey-augusta-old-route-8-year,whiskey-auchentoshan-american-oak,whiskey-backbone-decade-down-anniversary,whiskey-amaro-montenegro,whiskey-baileys-chocolate-irish-cream-750ml,whiskey-baileys-original-irish-cream-750ml,whiskey-10th-mountain-bourbon,whiskey-baileys-espresso-creme-750ml,whiskey-baileys-original-irish-cream-175l,whiskey-bb-dom-liqueur,whiskey-wild-turkey-american-honey-50ml,whiskey-wild-turkey-american-honey-375ml,whiskey-wild-turkey-american-honey-175l,whiskey-brothers-bond-straight-bourbon-750ml,whiskey-wild-turkey-american-honey-750ml,whiskey-broken-barrel-small-batch-bourbon-750ml,whiskey-buchanans-deluxe-12yr-scotch-750ml,whiskey-breckenridge-port-cask-finish-750ml,whiskey-brothers-bond-blended-rye-750ml,whiskey-breckenridge-px-cask-finish-750ml,whiskey-brothers-bond-cask-strength-750ml,whiskey-bunnahabhain-12yr-scotch-750ml,whiskey-buchanans-master-scotch-750ml,whiskey-bulleit-bourbon-175l,whiskey-bulleit-95-rye-375ml,whiskey-bulleit-95-rye-175l,whiskey-bulleit-bourbon-375ml,whiskey-bulleit-bourbon-750ml,whiskey-canadian-club-12yr-175l,whiskey-canadian-club-reserve-9yr-175l,whiskey-canadian-mist-175l,whiskey-canadian-club-reserve-9yr-750ml,whiskey-punchers-chance-bourbon-750ml,whiskey-canadian-club-12yr-750ml,whiskey-isaac-bowman-port-barrel-750ml,whiskey-bird-dog-blackberry-750ml,whiskey-bird-dog-peach-750ml,whiskey-bird-dog-peanut-butter-750ml,whiskey-bird-dog-strawberry-750ml,whiskey-black-maple-hill-bourbon-750ml,whiskey-black-maple-hill-rye-750ml,whiskey-black-velvet-canadian-175l,whiskey-blue-note-rye-750ml,whiskey-blue-note-juke-joint-750ml,whiskey-black-velvet-reserve-8yr,whiskey-boondocks-8yr-port-barrel-750ml,whiskey-blue-run-emerald-rye-750ml,whiskey-blackened-wes-henderson-bourbon-750ml,whiskey-bowmore-15yr-darkest-750ml,whiskey-bowman-brothers-small-batch-750ml,whiskey-benchmark-old-no-8-50ml,whiskey-basil-hayden-175l,whiskey-benchmark-old-no-8-750ml,whiskey-bradshaw-bourbon-750ml,whiskey-benriach-original-ten-750ml,whiskey-benriach-smoky-twelve-750ml,whiskey-benriach-the-twelve-750ml,whiskey-bird-dog-apple-750ml,whiskey-bib-and-tucker-6yr,whiskey-bernheim-original-7yr-wheat,whiskey-bird-dog-black-cherry-750ml,rum-malibu-black,rum-captain-morgan-spiced,rum-bacardi-rum-punch,rum-bacardi-gold-375ml,rum-bacardi-superior-white-50ml,rum-bacardi-gold-200ml,rum-blackheart-spiced,rum-arak-razzouk-750ml,rum-blue-chair-bay-banana-cream-375ml,rum-angostura-aromatic-bitters-4oz,rum-bumbu-xo,rum-blue-chair-bay-coconut-spiced-cream-750ml,rum-brugal-anejo-superior-750ml,rum-blackheart-spiced-50ml,rum-cruzan-black-cherry,rum-cruzan-blueberry-lemonade,rum-captain-morgan-spiced-50ml,rum-captain-morgan-spiced-175l,rum-captain-morgan-spiced-200ml,rum-cruzan-coconut-750ml,rum-cruzan-strawberry-750ml,beer-blue-moon-belgian-white,beer-budweiser-king-of-beers,beer-bud-light-12pack,beer-miller-lite-pilsner,beer-corona-extra,beer-coors-light,beer-michelob-ultra,beer-dos-equis-lager-especial,beer-guinness-extra-stout,beer-modelo-especial,beer-stella-artois-lager,beer-heineken-lager-12pack,beer-victoria-12pack,beer-busch-light-30pack,beer-yuengling-lager-12pack,beer-modelo-negra-12pack,beer-coors-banquet-12pack,beer-truly-hard-seltzer-citrus-12pack,beer-smirnoff-ice-neon-lemonade-12pack,vodka-absolut-swedish-vodka,vodka-grey-goose-france,beer-mikes-harder-party-pack-12pack,vodka-titos-handmade-vodka,vodka-deep-eddy,vodka-ciroc-snap-frost,vodka-new-amsterdam,vodka-smirnoff-no21,vodka-high-noon-black-cherry,vodka-absolut-swedish-vodka-200ml,vodka-absolut-swedish-vodka-175l,vodka-360-georgia-peach-750ml,vodka-absolut-citron-lemon-750ml,vodka-360-bing-cherry-750ml,vodka-360-american-vodka-175l,vodka-99-apples-50ml,vodka-99-watermelons-50ml,vodka-amarula-cream-liqueur-750ml,vodka-absolut-swedish-vodka-375ml,vodka-99-whipped-50ml,vodka-barin-premium-vodka,vodka-99-peaches-50ml,vodka-99-bananas-50ml,vodka-99-grapes-50ml,vodka-99-fruit-punch-50ml,vodka-burnetts-blue-raspberry,vodka-behind-bars,vodka-99-strawberries-50ml,vodka-burnetts-cherry,vodka-burnetts-strawberry-banana,vodka-burnetts-strawberry,vodka-burnetts-whipped-cream,vodka-barton-premium-375ml,vodka-ciroc-apple-375ml,vodka-chinook-1l,vodka-ciroc-pineapple-200ml,vodka-chopin-potato-750ml,vodka-ciroc-pineapple-750ml,vodka-ciroc-peach-750ml,vodka-ciroc-summer-citrus-750ml,wine-apothic-inferno-red,wine-kendall-jackson-chardonnay,wine-sutter-home-rose,wine-bota-box-california,wine-yellow-tail-shiraz,wine-josh-cellars-cabernet,wine-meiomi-pinot-noir,wine-barefoot-on-tap-moscato,wine-josh-cellars-chardonnay,wine-decoy-red-duckhorn,wine-la-marca-prosecco,wine-bota-box-pinot-grigio-3l,wine-barefoot-pinot-grigio,wine-cupcake-vineyards-moscato,wine-apothic-red-winemakers-blend,wine-la-crema-sonoma-chardonnay,wine-kim-crawford-sauvignon-blanc,gin-reserve,wine-boones-farm-blue-hawaiian-750ml,cat-gin,gin-aperol-aperitivo-liqueur-750ml,gin-absente-absinthe-refined-750ml,gin-aperol-aperitivo-liqueur-375ml,gin-aviation-american-gin-750ml,gin-hendricks-750ml,gin-barton-london-extra-dry-375ml,gin-tanqueray-london-dry-750ml,gin-brokers-london-dry-750ml,gin-bombay-sapphire-london-dry-750ml,gin-burnetts-london-dry,gin-beefeater-london-dry-750ml,gin-beefeater-london-dry-175l,gin-bluecoat-american-dry,gin-cadenheads-old-raj-dry-700ml,gin-booths-london-dry-175l,gin-builders-botanical-750ml,gin-bombay-sapphire-london-dry-175l,gin-boodles-british-london-dry-750ml,gin-brooklyn-small-batch-750ml,gin-caorunn-small-batch-scottish-gin,tequila-sauza-gold,tequila-espolon-blanco,tequila-casamigos-blanco,tequila-patron-reposado,tequila-1800-blanco,tequila-jose-cuervo-silver,tequila-hornitos-plata,tequila-cazadores-reposado,tequila-adictivo-anejo-750ml,tequila-olmeca-altos-anejo-750ml,tequila-olmeca-altos-plata-750ml,tequila-olmeca-altos-reposado-750ml,tequila-asombroso-la-rosa-reposado-750ml,tequila-adictivo-reposado-750ml,tequila-alma-del-jaguar-anejo-750ml,tequila-arette-artesanal-suave-anejo-750ml,tequila-alma-del-jaguar-blanco-750ml,tequila-amatitena-reposado-750ml,tequila-arette-artesanal-suave-blanco-750ml,tequila-arette-reposado-1l,tequila-artenom-seleccion-1579-blanco-750ml,tequila-arette-blanco-1l,tequila-arette-artesanal-suave-reposado-750ml,tequila-100-anos-reposado-750ml,tequila-4-copas-organic-blanco-750ml,tequila-818-anejo-750ml,tequila-818-blanco-750ml,tequila-camarena-silver-200ml,tequila-1800-blanco-375ml,tequila-1800-reposado-375ml,tequila-calirosa-anejo,tequila-camarena-reposado-375ml,tequila-camarena-silver-375ml,tequila-cabo-wabo-reposado-750ml,tequila-cabo-wabo-blanco-750ml,rtd-artigiano-bellini-mango-750ml,tequila-camarena-reposado-200ml,tequila-casa-dragones-blanco-750ml,tequila-jose-cuervo-especial-gold-750ml,tequila-jose-cuervo-especial-gold-375ml,tequila-corralejo-silver-175l,tequila-jose-cuervo-especial-gold-175l,tequila-corralejo-reposado-175l,tequila-codigo-1530-blanco-750ml,tequila-corralejo-reposado-750ml,tequila-jose-cuervo-especial-gold-200ml,tequila-jose-cuervo-tradicional-plata-750ml,tequila-casa-azul-organico-reposado-750ml,tequila-jose-cuervo-especial-silver-200ml,tequila-jose-cuervo-especial-silver-375ml,tequila-jose-cuervo-tradicional-reposado-175l,tequila-casa-del-sol-reposado-750ml,tequila-casa-noble-reposado-750ml,tequila-casamigos-jalapeno-750ml,tequila-casa-dragones-reposado-750ml,tequila-casa-mexico-anejo-750ml,tequila-casamigos-reposado-375ml,tequila-casa-mexico-reposado-750ml,tequila-casamigos-blanco-750ml,tequila-casamigos-anejo-750ml,tequila-casa-mexico-blanco-750ml,tequila-cascahuin-tahona-blanco-750ml,tequila-cascahuin-blanco-750ml,tequila-cascahuin-plata-48-750ml,tequila-cazadores-blanco-175l,tequila-cincoro-reposado-750ml,tequila-4-copas-organic-reposado-750ml,tequila-cazadores-blanco-375ml,tequila-casa-azul-organico-anejo-750ml,tequila-cincoro-blanco-750ml,tequila-cazadores-reposado-375ml,tequila-clase-azul-reposado-750ml,rtd-artigiano-bellini-peach-750ml,rtd-artigiano-bellini-strawberry-750ml,rtd-bacardi-island-punch-175l,rtd-1800-ultimate-margarita-strawberry-175l,rtd-buzzballz-lemon-tea-200ml,rtd-1800-ultimate-margarita-blood-orange-175l,rtd-1800-ultimate-margarita-pineapple-175l,rtd-big-sipz-classic-lime-margarita-200ml,rtd-big-sipz-chocolate-martini-200ml,rtd-bartenders-hot-sex-cocktail-750ml,rtd-bartenders-strong-iced-tea,rtd-buzzballz-lime-rita-200ml,rtd-buzzballz-strawberry-rita-200ml,rtd-buzzballz-chili-mango-200ml,rtd-buzzballz-cookie-nookie-200ml,rtd-buzzballz-choc-tease-200ml,rtd-buzzballz-berry-cherry-limeade-200ml,rtd-big-sipz-purple-punch-200ml,rtd-big-sipz-strawberry-margarita-200ml,rtd-carpano-antica-formula-375ml,rtd-captain-morgan-long-island-iced-tea,rtd-captain-morgan-tropical-punch,rtd-chi-chis-orange-cream-175l,rtd-jose-cuervo-golden-strawberry-margarita-175l,rtd-carolans-peanut-butter,rtd-carolans-salted-caramel,rtd-chambord-black-raspberry-700ml,rtd-chinola-passion-fruit-750ml,rtd-cointreau-lunique-750ml,rtd-patron-citronge-orange-1l,rtd-cantera-negra-cafe-750ml,rtd-caravella-limoncello,rtd-caravella-orangecello,rtd-carolans-irish-cream-750ml,rtd-carolans-irish-cream-175l,beyond-berentzen-apple-liqueur-750ml,beyond-bitter-truth-apricot-liqueur-750ml,beyond-bitter-truth-elderflower-liqueur-750ml,beyond-campari-bitter-375ml,beyond-campari-bitter-750ml,beyond-bitter-truth-grapefruit-bitters-200ml,beyond-bitter-truth-orange-bitters-200ml,beyond-bitter-truth-aromatic-bitters-200ml,beyond-christian-brothers-honey-750ml,beyond-copper-and-kings-american-brandy-750ml,beyond-christian-brothers-vs-750ml,whiskey-crown-royal-vanilla-compact,whiskey-cumberland-falls-4yr-bourbon,whiskey-crown-royal-deluxe-200ml,whiskey-crown-royal-apple-traveler-flask,whiskey-crown-royal-deluxe-traveler-flask,whiskey-crown-royal-vanilla-375ml,whiskey-crown-royal-peach-whisky,whiskey-crown-royal-apple-hip-flask,whiskey-crown-royal-apple-175l,whiskey-crown-royal-vanilla-hip-flask,whiskey-crown-royal-apple-classic,whiskey-crown-royal-deluxe-375ml,whiskey-crown-royal-vanilla-whisky,whiskey-cedar-ridge-wheat-750ml,whiskey-chicken-cock-double-oak-750ml,whiskey-chicken-cock-bourbon-750ml,whiskey-chivas-regal-12yr-175l,whiskey-chivas-regal-15yr-xv-750ml,whiskey-clermont-steep-single-malt-750ml,whiskey-coppercraft-straight-rye-750ml,whiskey-candy-corn-flavored-750ml,whiskey-crown-royal-apple-compact,whiskey-castle-key-restoration-rye-750ml,whiskey-corner-creek-small-batch-bourbon,whiskey-cream-of-kentucky-cask-strength,whiskey-cream-of-kentucky-small-batch-750ml,whiskey-craigellachie-13yr-750ml,whiskey-crown-royal-deluxe-hip-flask,whiskey-crown-royal-black-whisky,whiskey-crown-royal-blackberry-whisky,whiskey-crown-royal-chocolate-750ml,whiskey-dewars-12yr-scotch,whiskey-dewars-white-label-50ml,whiskey-dewars-caribbean-smooth-8yr,whiskey-evan-williams-1783-175l,whiskey-dough-ball-cookie-dough-750ml,whiskey-early-times-kentucky-750ml,whiskey-doc-swinsons-alter-ego-rye-750ml,whiskey-duke-double-barrel-founders-reserve-rye,whiskey-deanston-12yr-single-malt-750ml,whiskey-doc-swinsons-blenders-cut-bourbon-750ml,whiskey-duke-small-batch-bourbon,whiskey-eight-and-sand-blended-bourbon-750ml,whiskey-dewars-white-label-175l,whiskey-elvis-the-king-straight-rye-750ml,whiskey-early-times-kentucky-175l,whiskey-evan-williams-black-label,whiskey-evan-williams-bottled-in-bond,whiskey-ezra-brooks-99-50ml,whiskey-evan-williams-hip-flask,whiskey-evan-williams-traveler-flask,whiskey-evan-williams-50ml,whiskey-ezra-brooks-99-port-cask,tequila-camarena-reposado-750ml,tequila-camarena-silver-175l,tequila-camarena-silver-750ml,tequila-herradura-double-barrel-reposado-750ml,tequila-centinela-eterno-anejo-cristalino-750ml,tequila-deleon-blanco,tequila-deleon-reposado,tequila-don-julio-anejo-375ml,tequila-don-julio-anejo-750ml,tequila-don-julio-blanco-750ml,tequila-don-julio-primavera-reposado-750ml,tequila-don-julio-rosado-reposado-750ml,tequila-don-neron-reposado-750ml,tequila-don-neron-silver-750ml,tequila-el-jimador-reposado-175l,tequila-el-jimador-silver-175l,tequila-el-jimador-blanco-750ml,tequila-elvelo-reposado-1l,tequila-el-jimador-reposado,tequila-el-patriarca-reposado-750ml,tequila-espolon-flor-de-oro-750ml,tequila-el-patriarca-blanco-750ml,tequila-espolon-blanco-175l,tequila-espolon-reposado-375ml,tequila-espolon-reposado-175l,tequila-espolon-reposado-750ml,tequila-el-mayor-anejo,tequila-excellia-anejo-750ml,tequila-excellia-blanco-750ml,tequila-excellia-reposado-750ml,tequila-exotico-reposado-750ml,tequila-camarena-reposado-175l,vodka-deep-eddy-lemon-175l,vodka-deep-eddy-lemon-50ml,vodka-deep-eddy-lime-175l,vodka-deep-eddy-ruby-red-175l,vodka-deep-eddy-sweet-tea-175l,rtd-delola-spritz-bella-berry-750ml,rtd-evan-williams-spiced-cider,rtd-dailys-blue-hawaiian-295ml,rtd-dailys-strawberry-daiquiri-295ml,beyond-dolin-dry-vermouth-750ml,beyond-dolin-rouge-vermouth-750ml,beyond-del-maguey-vida-clasico-750ml,beyond-dr-mcgillicuddys-butterscotch-750ml,beyond-dr-mcgillicuddys-cherry-750ml,beyond-dr-mcgillicuddys-mentholmint-750ml,beyond-dr-mcgillicuddys-root-beer-750ml,beyond-el-dorado-rum-cream-750ml,beyond-di-amore-amaretto,beyond-dusse-vsop-cognac,beyond-dekuyper-buttershots-375ml,beyond-dekuyper-creme-de-cocoa,beyond-dekuyper-triple-sec-1l,beyond-dekuyper-pucker-watermelon-750ml,beyond-dekuyper-triple-sec-375ml,beyond-ej-xo-brandy,beyond-ej-peach-brandy-750ml,beyond-dorda-double-chocolate-750ml,beyond-dusse-vsop-cognac-175l,beyond-ej-vs-brandy,beyond-ej-grand-blue-vsop-brandy,beyond-dr-mcgillicuddys-apple-pie-750ml,beyond-ej-vs-brandy-375ml,beyond-disaronno-originale-375ml,beyond-disaronno-originale-200ml,beyond-disaronno-originale-750ml,beyond-dekuyper-creme-de-menthe-750ml,beyond-dekuyper-hot-damn-750ml,beyond-dekuyper-peachtree-750ml,beyond-dekuyper-pucker-sour-apple-750ml,beyond-everclear-190-grain-alcohol,beyond-everclear-190-grain-alcohol-flask,beyond-fee-brothers-cherry-bitters-150ml,beyond-fee-brothers-cranberry-bitters-150ml,gin-empress-1908-cucumber-lemon-750ml,gin-empress-1908-elderflower-rose-750ml,gin-empress-1908-indigo-750ml,beyond-gallo-extra-dry-vermouth,beyond-gallo-sweet-vermouth,beyond-galliano-lautentico-750ml,beyond-goldschlager-cinnamon-schnapps-750ml,beyond-fernet-branca-750ml,beyond-frangelico-hazelnut-750ml,beyond-grand-marnier-750ml,beyond-hard-chaw-irish-cream-750ml,beyond-grand-marnier-375ml,beyond-hiram-walker-peppermint-90-200ml,beyond-hiram-walker-peppermint-50ml,beyond-hennessy-privilege-vsop,beyond-hiram-walker-apricot-brandy-750ml,beyond-hiram-walker-peach-brandy-750ml,beyond-hiram-walker-blackberry-brandy-750ml,beyond-hennessy-vsop-200ml,beyond-hennessy-vs-375ml,beyond-fee-brothers-grapefruit-bitters,beyond-fee-brothers-mint-bitters-150ml,beyond-fee-brothers-peach-bitters-150ml,beyond-fee-brothers-aromatic-bitters,beyond-fee-brothers-whiskey-barrel-aged-bitters-150ml,vodka-grey-goose-200ml,vodka-grey-goose-375ml,vodka-grey-goose-175l,vodka-grey-goose-50ml,gin-hendricks-175l,gin-fleischmanns-extra-dry,gin-gordons-london-dry,gin-hendricks-50ml,gin-glendalough-wild-botanical-750ml,tequila-hornitos-black-barrel-750ml,tequila-hornitos-cristalino-750ml,tequila-hornitos-plata-375ml,tequila-hornitos-plata-flask,tequila-hornitos-anejo-750ml,tequila-hornitos-reposado-750ml,tequila-flecha-azul-blanco-750ml,tequila-herradura-silver-750ml,tequila-g4-blanco-90-750ml,tequila-g4-blanco-80-750ml,tequila-g4-reposado-750ml,tequila-ghost-spicy-blanco-750ml,tequila-gran-centenario-anejo-750ml,tequila-gran-centenario-leyenda,tequila-gran-centenario-cristalino,tequila-hacienda-vieja-blanco-750ml,tequila-herradura-reposado-750ml,whiskey-horse-soldier-straight-bourbon-750ml,whiskey-stellum-fibonacci-rye-750ml,whiskey-glendronach-12yr-750ml,whiskey-glenlivet-12yr-375ml,whiskey-green-spot-irish-750ml,whiskey-gunnars-wheated-bourbon-750ml,whiskey-hand-barrel-bourbon-750ml,whiskey-hard-truth-high-road-rye,whiskey-hard-truth-sweet-mash-bourbon-750ml,whiskey-hard-truth-sweet-mash-rye-750ml,whiskey-hatozaki-finest-japanese-750ml,whiskey-heaven-hill-bib-7yr,whiskey-high-west-bourbon-750ml,whiskey-heavens-door-revelation-750ml,whiskey-heavens-door-refuge-rye-750ml,whiskey-high-n-wicked-bourbon-750ml,whiskey-heavens-door-ascension-750ml,whiskey-high-n-wicked-cask-strength-rye,whiskey-high-n-wicked-foursquare-irish-750ml,whiskey-high-west-campfire-750ml,whiskey-high-west-double-rye-750ml,whiskey-highland-park-12yr-750ml,whiskey-high-west-rendezvous-rye-750ml,whiskey-hm-the-king-scotch-750ml,whiskey-fireball-torchd-vanilla-200ml,whiskey-fireball-torchd-vanilla,whiskey-horse-soldier-signature-750ml,whiskey-four-roses-small-batch-select-750ml,whiskey-fireball-10pack-50ml,whiskey-gentlemans-cut-bourbon,whiskey-four-roses-small-batch-750ml,whiskey-four-roses-single-barrel-750ml,whiskey-george-dickel-15yr-single-barrel-750ml,whiskey-glenmorangie-quinta-ruban-14yr-750ml,whiskey-green-river-1885-bourbon-1l,whiskey-gilberts-bourbon-1l,whiskey-glenmorangie-lasanta-12yr-750ml,whiskey-glenglassaugh-12yr-700ml,whiskey-george-dickel-rye,whiskey-george-dickel-bib-13yr,whiskey-green-river-full-proof-750ml,whiskey-green-river-bourbon-750ml,whiskey-green-river-rye-750ml,whiskey-green-spot-chateau-montelena-750ml,whiskey-fireball-cinnamon-slim-flask,whiskey-fireball-blazin-apple,whiskey-fireball-cinnamon-pocket-flask,whiskey-fireball-blazin-apple-flask,whiskey-fireball-cinnamon-50ml,whiskey-fireball-cinnamon-flask,whiskey-few-chicago-smokeworks-750ml,whiskey-fireball-cinnamon-750ml,tequila-jose-cuervo-especial-gold-50ml,tequila-alma-del-jaguar-reposado-750ml,tequila-jose-cuervo-especial-silver-50ml,tequila-jose-cuervo-especial-silver-175l,tequila-insolito-blanco-750ml,tequila-insolito-anejo-750ml,tequila-jose-cuervo-especial-gold-100ml,tequila-jose-cuervo-especial-silver-100ml,tequila-insolito-reposado-750ml,wine-kamara-pure-retsina-500ml,gin-toms-town-botanical-gin-750ml,vodka-khor-platinum-gold-label,vodka-ketel-one-peach-orange-blossom-750ml,vodka-jorvik-triple-distilled-175l,vodka-jorvik-diamond-750ml,vodka-ketel-one-cucumber-mint-750ml,vodka-khor-platinum-750ml,vodka-ketel-one-tall,vodka-ketel-one-classic,vodka-ketel-one-175l,rtd-jack-daniels-winter-jack-spiced-apple-punch,beyond-kahlua-original-175l,beyond-kamora-dulce-de-leche-750ml,beyond-kahlua-original-375ml,beyond-izarra-jaune-700ml,beyond-hpnotiq-liqueur-750ml,beyond-izarra-verte-700ml,beyond-kahlua-chocolate-sips-750ml,beyond-jackson-morgan-banana-pudding-750ml,beyond-kahlua-white-chocolate-sips-750ml,beyond-jagermeister-175l,beyond-jagermeister-50ml,whiskey-kaiyo-mizunara-oak-750ml,whiskey-kentucky-owl-takumi-edition-750ml,whiskey-kentucky-deluxe-175l,whiskey-kings-family-bourbon-750ml,whiskey-john-l-sullivan-irish-750ml,whiskey-kentucky-gentleman-375ml,whiskey-kings-county-blended-bourbon-750ml,whiskey-jim-beam-bourbon-750ml,whiskey-jim-beam-peach-750ml,whiskey-jim-beam-vanilla-750ml,whiskey-kentucky-deluxe-375ml,whiskey-jim-beam-red-stag-750ml,whiskey-kentucky-vintage-bourbon-750ml,whiskey-john-barr-reserve-blend-750ml,whiskey-jim-beam-red-stag-175l,whiskey-johnnie-walker-blue-label-750ml,whiskey-johnnie-walker-green-label-15yr-750ml,whiskey-johnnie-walker-gold-label-reserve-750ml,whiskey-johnnie-walker-double-black-750ml,whiskey-johnnie-walker-high-rye-750ml,whiskey-johnnie-walker-red-label-750ml,whiskey-johnnie-walker-red-label-175l,whiskey-johnny-drum-private-stock-750ml,whiskey-jojo-cookie-dough-chocolate-chip-750ml,whiskey-journeyman-corsets-whips-750ml,whiskey-jura-12yr-scotch-750ml,whiskey-journeyman-featherbone-bourbon-750ml,whiskey-journeyman-last-feather-rye-750ml,whiskey-jb-rare-scotch-750ml,whiskey-jack-daniels-bonded-rye-1l,whiskey-islay-mist-8yr-scotch-750ml,whiskey-jb-rare-scotch-175l,whiskey-jw-kelly-old-milford-bourbon-750ml,whiskey-jack-daniels-bonded-700ml,whiskey-jack-daniels-old-no7-200ml,whiskey-jack-daniels-old-no7-175l,whiskey-jack-daniels-old-no7-375ml,whiskey-jack-daniels-old-no7-100ml,whiskey-jack-daniels-single-barrel-rye-750ml,whiskey-jack-daniels-single-barrel-proof-750ml,whiskey-jack-daniels-single-barrel-select-750ml,whiskey-jim-beam-apple-375ml,whiskey-jim-beam-bourbon-50ml,whiskey-jim-beam-black-375ml,whiskey-jim-beam-bourbon-375ml,whiskey-jeffersons-tropics-bourbon-750ml,whiskey-jim-beam-black-7yr-750ml,whiskey-jim-beam-kentucky-fire-750ml,whiskey-jeffersons-bourbon-750ml,whiskey-jesse-james-bourbon-750ml,whiskey-indri-trini-single-malt-750ml,whiskey-hand-barrel-white-marble-750ml,whiskey-hudson-bright-lights-bourbon-750ml,whiskey-james-buchanans-18yr-special-reserve-750ml,whiskey-jura-seven-wood-scotch-750ml,whiskey-jameson-orange-irish-750ml,whiskey-jameson-irish-50ml,whiskey-jack-daniels-triple-mash-700ml,whiskey-jack-daniels-tennessee-apple-750ml,whiskey-jameson-black-barrel-750ml,whiskey-jack-daniels-tennessee-fire-750ml,whiskey-jameson-irish-175l,whiskey-jeffersons-ocean-rye-voyage-26-750ml,whiskey-jameson-irish-375ml,whiskey-jeffersons-reserve-bourbon-750ml,whiskey-jameson-triple-triple-750ml,whiskey-jeffersons-ocean-voyage-32-wheated-750ml,whiskey-jeffersons-rye-750ml,cat-whiskey-lux";
let WB_OPT_PRODUCTS_SET = null;
function getWbOptProducts() {
  if (!WB_OPT_PRODUCTS_SET) WB_OPT_PRODUCTS_SET = new Set(WB_OPT_PRODUCTS_STR.split(","));
  return WB_OPT_PRODUCTS_SET;
}
const WB_OPT_DIMS = { "gin-reserve": [800, 800, 768], "cat-gin": [447, 800, 447], "cat-whiskey-lux": [800, 447, 768] };

function wbImgBase(url) {
  if (!url || typeof url !== "string" || /^(?:https?:)?\/\//i.test(url) || url.startsWith("assets/opt/")) return null;
  const clean = url.split("?")[0].replace(/^\.?\//, "");
  const m = clean.match(/^assets\/([^/]+)\.webp$/i);
  if (!m) return null;
  const base = m[1];
  return getWbOptProducts().has(base) ? base : null;
}

function wbImgDims(base) {
  return WB_OPT_DIMS[base] || [1024, 1024, 768];
}

function wbImgSrcset(url, ext) {
  const base = wbImgBase(url);
  if (!base) return "";
  const [, , w2] = wbImgDims(base);
  return `assets/opt/${base}-400.${ext} 400w, assets/opt/${base}-${w2}.${ext} ${w2}w`;
}

function wbEscAttr(val) {
  return String(val ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function wbResponsiveImg(url, cls, alt, sizes, extraAttrs = "") {
  const safeAlt = wbEscAttr(alt);
  const safeCls = wbEscAttr(cls);
  const base = wbImgBase(url);
  let attrs = extraAttrs ? ` ${extraAttrs}` : "";
  if (!base) {
    return `<img src="${wbEscAttr(url)}" alt="${safeAlt}" class="${safeCls}"${attrs}>`;
  }
  if (!/\bwidth=/.test(attrs)) {
    const [w, h] = wbImgDims(base);
    attrs += ` width="${w}" height="${h}"`;
  }
  const avif = wbImgSrcset(url, "avif");
  const webp = wbImgSrcset(url, "webp");
  return `<picture class="wb-pic"><source type="image/avif" srcset="${avif}" sizes="${sizes}"><source type="image/webp" srcset="${webp}" sizes="${sizes}"><img src="${wbEscAttr(url)}" alt="${safeAlt}" class="${safeCls}"${attrs}></picture>`;
}

// Helper: Custom Toast System
const toast = {
  success(message, submessage = "") {
    this.show(message, submessage, "border-ember text-ember shadow-ember/30");
  },
  error(message, submessage = "") {
    this.show(message, submessage, "border-destructive text-destructive shadow-destructive/20");
  },
  show(message, submessage, classes) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = "fixed top-6 left-1/2 -translate-x-1/2 z-[200] flex flex-col gap-2 pointer-events-none";
      document.body.appendChild(container);
    }
    const notification = document.createElement('div');
    notification.className = `bg-card border px-6 py-3 rounded-sm shadow-xl text-xs uppercase tracking-widest font-medium pointer-events-auto transition-all duration-300 opacity-0 translate-y-[-10px] ${classes}`;
    
    let html = `<div>${message}</div>`;
    if (submessage) {
      html += `<div class="text-[10px] text-muted-foreground mt-1 normal-case tracking-normal">${submessage}</div>`;
    }
    notification.innerHTML = html;
    container.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.classList.remove('opacity-0', 'translate-y-[-10px]');
    }, 10);
    
    // Animate out & remove
    setTimeout(() => {
      notification.classList.add('opacity-0', 'translate-y-[-10px]');
      setTimeout(() => notification.remove(), 300);
    }, 4000);
  }
};

// Formatting money helper
function formatMoney(amount, currencyCode) {
  const value = typeof amount === "string" ? parseFloat(amount) : amount;
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currencyCode,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${currencyCode} ${value.toFixed(2)}`;
  }
}

// Wishlist Core
const Wishlist = {
  items: [],
  handlesSet: new Set(),

  init() {
    this.load();
    this.setupEventListeners();
    this.render();
  },

  updateSet() {
    this.handlesSet = new Set(this.items.map((i) => i.product?.node?.handle || i.handle || (typeof i === "string" ? i : "")));
  },

  load() {
    try {
      const stored = localStorage.getItem("whiskey-barrel-wishlist") || localStorage.getItem("shopify-cart-vanilla");
      if (stored) {
        const parsed = JSON.parse(stored);
        this.items = parsed.items || [];
      }
    } catch (error) {
      console.error("Failed to load wishlist from localStorage", error);
    }
    this.updateSet();
  },

  save() {
    this.updateSet();
    try {
      localStorage.setItem("whiskey-barrel-wishlist", JSON.stringify({
        items: this.items
      }));
    } catch (error) {
      console.error("Failed to save wishlist to localStorage", error);
    }
  },

  isInWishlist(handle) {
    return this.handlesSet.has(handle);
  },

  toggleItem(handle, variantId) {
    const allProducts = typeof getAllStoreProductsList === "function" ? getAllStoreProductsList() : [];
    const found = allProducts.find(p => p.node.handle === handle);
    if (!found) return;

    const p = found.node;
    const existingIndex = this.items.findIndex(i => (i.product?.node?.handle === handle || i.handle === handle));

    if (existingIndex > -1) {
      // Remove from wishlist
      this.items.splice(existingIndex, 1);
      this.save();
      this.render();
      this.updateHeartButtons(handle, false);
      toast.info("Removed from Wishlist", `${p.title} removed from your wishlist.`);
    } else {
      // Add to wishlist
      const vId = variantId || p.variants.edges[0]?.node?.id;
      const selectedOptions = p.variants.edges[0]?.node?.selectedOptions || [];
      const price = p.priceRange?.minVariantPrice || { amount: "0.00", currencyCode: "USD" };

      this.items.push({
        handle: p.handle,
        product: found,
        variantId: vId,
        selectedOptions: selectedOptions,
        price: price,
        quantity: 1
      });
      this.save();
      this.render();
      this.updateHeartButtons(handle, true);
      toast.success("Saved to Wishlist", `${p.title} added to your wishlist.`);
    }
  },

  addItem(item) {
    const handle = item.product?.node?.handle || item.handle;
    if (!this.isInWishlist(handle)) {
      this.items.push({
        handle: handle,
        product: item.product,
        variantId: item.variantId || item.product?.node?.variants?.edges?.[0]?.node?.id,
        selectedOptions: item.selectedOptions || [],
        price: item.price || item.product?.node?.priceRange?.minVariantPrice || { amount: "0.00", currencyCode: "USD" },
        quantity: 1
      });
      this.save();
      this.render();
      this.updateHeartButtons(handle, true);
      toast.success("Saved to Wishlist", `${item.product?.node?.title || "Item"} saved to your wishlist.`);
    }
    this.openDrawer();
  },

  removeItem(handleOrVariantId) {
    const item = this.items.find(i => i.variantId === handleOrVariantId || i.handle === handleOrVariantId || i.product?.node?.handle === handleOrVariantId);
    const title = item?.product?.node?.title || "Item";
    const handle = item?.handle || item?.product?.node?.handle;

    this.items = this.items.filter(i => i.variantId !== handleOrVariantId && i.handle !== handleOrVariantId && i.product?.node?.handle !== handleOrVariantId);
    this.save();
    this.render();
    if (handle) {
      this.updateHeartButtons(handle, false);
    }
    toast.info("Removed from Wishlist", `${title} removed from your wishlist.`);
  },

  clearWishlist() {
    this.items = [];
    this.save();
    this.render();
    document.querySelectorAll(".product-card-heart-btn").forEach(btn => {
      btn.classList.remove("is-active");
      const svg = btn.querySelector("svg");
      if (svg) svg.setAttribute("fill", "none");
    });
  },

  updateHeartButtons(handle, isActive) {
    // Update all heart buttons for this handle on page
    document.querySelectorAll(`[data-heart-handle="${handle}"]`).forEach(btn => {
      if (isActive) {
        btn.classList.add("is-active");
        const svg = btn.querySelector("svg");
        if (svg) svg.setAttribute("fill", "currentColor");
        btn.setAttribute("title", "Remove from Wishlist");
        btn.setAttribute("aria-label", "Remove from Wishlist");
      } else {
        btn.classList.remove("is-active");
        const svg = btn.querySelector("svg");
        if (svg) svg.setAttribute("fill", "none");
        btn.setAttribute("title", "Save to Wishlist");
        btn.setAttribute("aria-label", "Save to Wishlist");
      }
    });

    // Update product page button if on product page
    const prodWishlistBtn = document.getElementById("product-wishlist-btn");
    const prodWishlistText = document.getElementById("product-wishlist-btn-text");
    if (prodWishlistBtn && prodWishlistText) {
      if (isActive) {
        prodWishlistBtn.classList.add("bg-ember", "text-[#14100c]");
        prodWishlistBtn.classList.remove("bg-ember/10", "text-ember");
        const svg = prodWishlistBtn.querySelector("svg");
        if (svg) svg.setAttribute("fill", "currentColor");
        prodWishlistText.textContent = "In Wishlist";
      } else {
        prodWishlistBtn.classList.remove("bg-ember", "text-[#14100c]");
        prodWishlistBtn.classList.add("bg-ember/10", "text-ember");
        const svg = prodWishlistBtn.querySelector("svg");
        if (svg) svg.setAttribute("fill", "none");
        prodWishlistText.textContent = "Add to Wishlist";
      }
    }
  },

  render() {
    const totalItems = this.items.length;
    const totalPrice = this.items.reduce(
      (sum, item) => sum + parseFloat(item.price?.amount || item.product?.node?.priceRange?.minVariantPrice?.amount || 0),
      0
    );
    const currency = this.items[0]?.price?.currencyCode ?? "USD";

    // Update badge
    const badge = document.getElementById("cart-badge");
    if (badge) {
      if (totalItems > 0) {
        badge.textContent = totalItems;
        badge.classList.remove("hidden");
      } else {
        badge.classList.add("hidden");
      }
    }

    // Update drawer description
    const desc = document.getElementById("cart-description");
    if (desc) {
      desc.textContent = totalItems === 0
        ? "Your wishlist is empty"
        : `${totalItems} bottle${totalItems !== 1 ? "s" : ""} saved in wishlist`;
    }

    // Update empty state vs items list
    const emptyState = document.getElementById("cart-empty-state");
    const itemsContainer = document.getElementById("cart-items-container");
    const footer = document.getElementById("cart-footer");

    if (totalItems === 0) {
      emptyState?.classList.remove("hidden");
      emptyState?.classList.add("flex");
      itemsContainer?.classList.add("hidden");
      footer?.classList.add("hidden");
    } else {
      emptyState?.classList.add("hidden");
      emptyState?.classList.remove("flex");
      itemsContainer?.classList.remove("hidden");
      footer?.classList.remove("hidden");

      // Update total price
      const totalPriceEl = document.getElementById("cart-total-price");
      if (totalPriceEl) {
        totalPriceEl.textContent = formatMoney(totalPrice, currency);
      }

      // Render items
      if (itemsContainer) {
        itemsContainer.innerHTML = this.items.map((item) => {
          const pNode = item.product?.node || item;
          const imgUrl = pNode.images?.edges?.[0]?.node?.url || "";
          const optionsStr = item.selectedOptions?.map((o) => o.value).join(" • ") || pNode.category || "Premium Spirit";
          const itemPriceFormatted = formatMoney(parseFloat(item.price?.amount || pNode.priceRange?.minVariantPrice?.amount || 0), item.price?.currencyCode || "USD");

          return `
            <div class="flex gap-4 rounded-sm border border-border/70 bg-card/80 p-3.5 transition-colors duration-300 hover:border-ember/50 items-center">
              <a href="product.html?handle=${pNode.handle}" class="h-16 w-16 flex-shrink-0 overflow-hidden rounded-sm bg-[#161310] border border-border/40 block">
                ${imgUrl ? wbResponsiveImg(imgUrl, "h-full w-full object-contain p-1", pNode.images?.edges?.[0]?.node?.altText || pNode.title, "64px", 'loading="lazy" decoding="async"') : ""}
              </a>
              <div class="min-w-0 flex-1">
                <a href="product.html?handle=${pNode.handle}" class="hover:text-ember transition-colors">
                  <h4 class="truncate font-medium text-sm text-foreground">${pNode.title}</h4>
                </a>
                <p class="text-[11px] text-muted-foreground mt-0.5">${optionsStr}</p>
                <p class="mt-1 font-semibold text-ember text-sm">${itemPriceFormatted}</p>
              </div>
              <div class="flex flex-shrink-0 flex-col items-end gap-2">
                <button type="button" aria-label="Remove from Wishlist" title="Remove" onclick="Wishlist.removeItem('${pNode.handle}')" class="text-muted-foreground transition-colors duration-300 hover:text-destructive p-1.5 rounded hover:bg-white/5">
                  <i data-lucide="trash-2" class="h-4 w-4"></i>
                </button>
                <a href="product.html?handle=${pNode.handle}" class="text-[10px] uppercase tracking-wider text-ember hover:underline font-semibold">
                  View &rarr;
                </a>
              </div>
            </div>
          `;
        }).join("");

        // Re-trigger lucide icons rendering inside wishlist items only
        if (window.lucide && itemsContainer) {
          window.lucide.createIcons({ root: itemsContainer });
        }
      }
    }
  },

  openDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-drawer-overlay");
    if (drawer && overlay) {
      drawer.classList.remove("translate-x-full");
      drawer.classList.add("translate-x-0");
      overlay.classList.remove("opacity-0", "pointer-events-none");
      overlay.classList.add("opacity-100", "pointer-events-auto");
    }
  },

  closeDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-drawer-overlay");
    if (drawer && overlay) {
      drawer.classList.remove("translate-x-0");
      drawer.classList.add("translate-x-full");
      overlay.classList.remove("opacity-100", "pointer-events-auto");
      overlay.classList.add("opacity-0", "pointer-events-none");
    }
  },

  setupEventListeners() {
    // Wishlist open
    const trigger = document.getElementById("cart-trigger-btn");
    if (trigger) {
      trigger.addEventListener("click", () => this.openDrawer());
    }

    // Wishlist close
    const closeBtn = document.getElementById("cart-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.closeDrawer());
    }

    // Overlay click close
    const overlay = document.getElementById("cart-drawer-overlay");
    if (overlay) {
      overlay.addEventListener("click", () => this.closeDrawer());
    }

    // Escape key close
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.closeDrawer();
      }
    });
  }
};

const Cart = Wishlist;
window.Wishlist = Wishlist;
window.Cart = Wishlist;
window.toast = toast;

// Global Wishlist Toggle Handler
window.handleWishlistToggle = function(handle, variantId) {
  Wishlist.toggleItem(handle, variantId);
};

// Page Specific Route Logics
function handleIndexPage() {
  try {
    // Delegated listener for Category Filter Tabs & Chamfer Cards
    const container = document.getElementById("expressions") || document;
    if (container.dataset.boundIndexCats === "true") return;
    if (container.dataset) container.dataset.boundIndexCats = "true";

    container.addEventListener("click", (e) => {
      const tab = e.target.closest(".category-tab");
      if (tab) {
        e.preventDefault();
        e.stopPropagation();
        const cat = tab.getAttribute("data-category");
        window.location.href = `category.html?category=${cat}`;
        return;
      }

      const card = e.target.closest(".category-card");
      if (card) {
        if (e.target.closest(".whiskey-card-action-btn, .whiskey-card-quick-actions, a, button")) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        const cat = card.getAttribute("data-category-card");
        window.location.href = `category.html?category=${cat}`;
      }
    });
  } catch (error) {
    console.error("Failed to bind category cards:", error);
  }
}

// About section expand/collapse toggle
function initAboutToggle() {
  const toggleBtn = document.getElementById("about-toggle-btn");
  const expandedContent = document.getElementById("about-expanded-content");
  
  if (toggleBtn && expandedContent) {
    toggleBtn.addEventListener("click", () => {
      const isHidden = expandedContent.classList.contains("hidden");
      if (isHidden) {
        expandedContent.classList.remove("hidden");
        toggleBtn.textContent = "Read Less";
      } else {
        expandedContent.classList.add("hidden");
        toggleBtn.textContent = "Read More";
      }
    });
  }
}

// Price Range filter dropdown toggle
function initPriceFilterDropdown() {
  const priceFilterBtn = document.getElementById("price-filter-btn");
  const priceDropdown = document.getElementById("price-dropdown");
  const priceChevron = document.getElementById("price-chevron");

  if (priceFilterBtn && priceDropdown) {
    if (priceFilterBtn.dataset.boundDropdown === "true") return;
    priceFilterBtn.dataset.boundDropdown = "true";

    priceFilterBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isHidden = priceDropdown.classList.contains("hidden");
      if (isHidden) {
        priceDropdown.classList.remove("hidden");
        if (priceChevron) {
          priceChevron.textContent = "▲";
        }
      } else {
        priceDropdown.classList.add("hidden");
        if (priceChevron) {
          priceChevron.textContent = "▼";
        }
      }
    });

    // Close the dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (!priceDropdown.classList.contains("hidden") && !priceDropdown.contains(e.target) && !priceFilterBtn.contains(e.target)) {
        priceDropdown.classList.add("hidden");
        if (priceChevron) {
          priceChevron.textContent = "▼";
        }
      }
    });
  }
}

// Binds redirect logic to filter bar options on index/home page
function initFilterRedirections() {
  const isCategoryPage = window.location.pathname.includes("category.html") || window.location.pathname.includes("/category");
  if (isCategoryPage) return; // category page manages its own interactive category products filtering

  const staffPickBtn = document.getElementById("filter-staff-pick");
  const newArrivalsBtn = document.getElementById("filter-new-arrivals");
  const onSaleBtn = document.getElementById("filter-on-sale");
  const priceDropdown = document.getElementById("price-dropdown");

  if (staffPickBtn) {
    staffPickBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "category.html?filter=staff-pick";
    });
  }

  if (newArrivalsBtn) {
    newArrivalsBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "category.html?filter=new-arrivals";
    });
  }

  if (onSaleBtn) {
    onSaleBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "category.html?filter=on-sale";
    });
  }

  if (priceDropdown) {
    priceDropdown.addEventListener("click", (e) => {
      const item = e.target.closest(".price-dropdown-item");
      if (!item) return;
      e.preventDefault();
      e.stopPropagation();
      const range = item.getAttribute("data-price-range") || "all";
      window.location.href = `category.html?price=${range}`;
    });
  }
}

// Ultra-Fast Scroll Reveal Animations with Generous Margin (350px) for Zero Perceived Lag
function initRevealAnimations() {
  const revealElements = document.querySelectorAll("[data-reveal]");
  if (!revealElements.length) return;

  const isReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (isReduced) {
    revealElements.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("is-revealed");
        obs.unobserve(el);
      }
    });
  }, {
    rootMargin: "350px 0px 350px 0px",
    threshold: 0.01
  });

  // Observe asynchronously via IntersectionObserver without synchronous getBoundingClientRect() forced reflow
  requestAnimationFrame(() => {
    revealElements.forEach((el) => observer.observe(el));
    document.documentElement.classList.add("reveal-init");
  });
}

// Mobile Menu Drawer Handler for Instant Tactile Navigation
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-menu-drawer");
  if (!toggleBtn || !drawer) return;

  const openIcon = toggleBtn.querySelector(".menu-open-icon");
  const closeIcon = toggleBtn.querySelector(".menu-close-icon");

  const toggle = (force) => {
    const shouldOpen = typeof force === "boolean" ? force : !drawer.classList.contains("is-open");
    drawer.classList.toggle("is-open", shouldOpen);
    toggleBtn.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
    if (openIcon && closeIcon) {
      openIcon.classList.toggle("hidden", shouldOpen);
      closeIcon.classList.toggle("hidden", !shouldOpen);
    }
  };

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggle();
  });

  // Close when clicking internal navigation links in drawer (delegated)
  drawer.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      toggle(false);
    }
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (drawer.classList.contains("is-open") && !drawer.contains(e.target) && !toggleBtn.contains(e.target)) {
      toggle(false);
    }
  });
}

// Instant Page Prefetcher for Blazing Fast Page-to-Page Navigation
function initInstantPagePrefetch() {
  const prefetchedUrls = new Set();
  const prefetchUrl = (url) => {
    if (!url || prefetchedUrls.has(url)) return;
    // Don't prefetch external links, anchors, tel/mailto
    if (url.startsWith("http") || url.startsWith("#") || url.startsWith("tel:") || url.startsWith("mailto:") || url.startsWith("javascript:")) return;
    
    prefetchedUrls.add(url);
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.href = url;
    link.as = "document";
    document.head.appendChild(link);
  };

  // Prefetch on hover or touchstart
  document.addEventListener("pointerover", (e) => {
    const anchor = e.target.closest("a");
    if (anchor && anchor.getAttribute("href")) {
      prefetchUrl(anchor.getAttribute("href"));
    }
  }, { passive: true });

  document.addEventListener("touchstart", (e) => {
    const anchor = e.target.closest("a");
    if (anchor && anchor.getAttribute("href")) {
      prefetchUrl(anchor.getAttribute("href"));
    }
  }, { passive: true });
}

// Hero Section Entrance & Ultra-Smooth Atmospheric Parallax Transitions
function initHeroTransitions() {
  const heroSection = document.getElementById("top");
  if (!heroSection || !heroSection.classList.contains("hero-section")) return;

  // 1. Trigger hero entrance transition immediately
  const triggerEntrance = () => {
    requestAnimationFrame(() => {
      heroSection.classList.add("hero-loaded");
    });
  };

  triggerEntrance();

  const heroBgWrapper = heroSection.querySelector(".hero-bg-wrapper");
  const heroTextBlock = heroSection.querySelector(".hero-text-block");
  const isReducedMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  // Cache dimensions on next frame to avoid forced reflow during startup
  let cachedHeroHeight = window.innerHeight;
  let cachedHeroLeft = 0;
  let cachedHeroTop = 0;
  let cachedHeroWidth = window.innerWidth;

  const updateHeroDimensions = () => {
    const rect = heroSection.getBoundingClientRect();
    cachedHeroHeight = heroSection.offsetHeight || window.innerHeight;
    cachedHeroLeft = rect.left + window.scrollX;
    cachedHeroTop = rect.top + window.scrollY;
    cachedHeroWidth = rect.width || window.innerWidth;
  };

  let heroDimsMeasured = false;
  const ensureHeroDimensions = () => {
    if (!heroDimsMeasured) { heroDimsMeasured = true; updateHeroDimensions(); }
  };
  heroSection.addEventListener("mouseenter", ensureHeroDimensions, { once: true, passive: true });
  window.addEventListener("scroll", ensureHeroDimensions, { once: true, passive: true });
  window.addEventListener("resize", updateHeroDimensions, { passive: true });

  // 2. Event-Driven Mouse Spotlight & 3D Depth (Only on Desktop with Fine Pointer)
  if (isFinePointer) {
    let mouseTargetX = window.innerWidth * 0.5;
    let mouseTargetY = window.innerHeight * 0.38;
    let currentMouseX = mouseTargetX;
    let currentMouseY = mouseTargetY;
    let isMouseInside = false;
    let isHeroVisible = true;
    let rafId = null;

    function updateHeroPhysics() {
      if (!isHeroVisible || isReducedMotion()) {
        rafId = null;
        return;
      }

      const dx = mouseTargetX - currentMouseX;
      const dy = mouseTargetY - currentMouseY;

      currentMouseX += dx * 0.14;
      currentMouseY += dy * 0.14;

      heroSection.style.setProperty("--hero-mouse-x", `${currentMouseX.toFixed(1)}px`);
      heroSection.style.setProperty("--hero-mouse-y", `${currentMouseY.toFixed(1)}px`);

      if (heroTextBlock && window.innerWidth >= 768) {
        const normX = ((currentMouseX) / cachedHeroWidth - 0.5) * 2;
        const normY = ((currentMouseY) / cachedHeroHeight - 0.5) * 2;
        if (isMouseInside && window.scrollY === 0) {
          heroTextBlock.style.transform = `translate3d(${(normX * -5).toFixed(2)}px, ${(normY * -3.5).toFixed(2)}px, 0)`;
        }
      }

      // Auto-sleep rAF loop when idle
      if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4 || isMouseInside) {
        rafId = requestAnimationFrame(updateHeroPhysics);
      } else {
        rafId = null;
      }
    }

    function startHeroPhysics() {
      if (!rafId && isHeroVisible) {
        rafId = requestAnimationFrame(updateHeroPhysics);
      }
    }

    heroSection.addEventListener("mouseenter", () => {
      isMouseInside = true;
      startHeroPhysics();
    }, { passive: true });

    heroSection.addEventListener("mousemove", (e) => {
      mouseTargetX = e.clientX;
      mouseTargetY = e.clientY;
      isMouseInside = true;
      startHeroPhysics();
    }, { passive: true });

    heroSection.addEventListener("mouseleave", () => {
      isMouseInside = false;
      mouseTargetX = cachedHeroWidth * 0.5;
      mouseTargetY = cachedHeroHeight * 0.38;
      if (heroTextBlock) {
        heroTextBlock.style.transform = "translate3d(0, 0, 0)";
      }
      startHeroPhysics();
    }, { passive: true });

    // Pause physics when hero is scrolled out of viewport
    const heroVisibilityObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isHeroVisible = entry.isIntersecting;
        if (isHeroVisible && isMouseInside) {
          startHeroPhysics();
        } else if (!isHeroVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      });
    }, { threshold: 0.05 });

    heroVisibilityObserver.observe(heroSection);
  }

  // 3. Scroll-driven Depth Parallax with Zero Layout Thrashing
  let scrollTicking = false;
  let isHeroVisible = true;

  const heroScrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { isHeroVisible = entry.isIntersecting; });
  }, { threshold: 0 });
  heroScrollObserver.observe(heroSection);

  window.addEventListener("scroll", () => {
    if (!scrollTicking && isHeroVisible && !isReducedMotion()) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        if (scrollY <= cachedHeroHeight + 80) {
          const ratio = Math.min(1, scrollY / cachedHeroHeight);
          if (heroBgWrapper) {
            heroBgWrapper.style.transform = `translate3d(0, ${(scrollY * 0.28).toFixed(1)}px, 0)`;
          }
          if (heroTextBlock && scrollY > 0) {
            heroTextBlock.style.opacity = Math.max(0, 1 - ratio * 1.35).toFixed(3);
            heroTextBlock.style.transform = `translate3d(0, ${(scrollY * 0.2).toFixed(1)}px, 0)`;
          } else if (heroTextBlock && scrollY === 0) {
            heroTextBlock.style.opacity = "1";
            heroTextBlock.style.transform = "translate3d(0, 0, 0)";
          }
        }
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });
}

// Collection Section Entrance & High-Performance Interactive Handlers
function initCollectionTransitions() {
  const collectionSection = document.getElementById("expressions");
  if (!collectionSection) return;

  const categoryCardsGrid = document.getElementById("category-cards-grid");
  const categoryCards = collectionSection.querySelectorAll(".category-card");
  const isFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  // 1. Intersection Observer for Section Header Entrance
  const headerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        collectionSection.classList.add("collection-in-view");
        headerObserver.unobserve(collectionSection);
      }
    });
  }, { threshold: 0.08, rootMargin: "50px" });

  headerObserver.observe(collectionSection);

  // 2. Staggered Sequential Entrance for Category Cards
  if (categoryCards.length > 0) {
    const isReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isReduced) {
      categoryCards.forEach((card) => {
        card.classList.add("card-in-view", "reveal-completed");
      });
    } else {
      let triggered = false;
      const triggerCascade = () => {
        if (triggered) return;
        triggered = true;

        categoryCards.forEach((card) => {
          card.classList.add("card-in-view");
        });

        const totalDuration = (categoryCards.length * 80) + 400;
        setTimeout(() => {
          categoryCards.forEach((card) => {
            card.classList.add("reveal-completed");
          });
        }, totalDuration);
      };

      const targetElement = categoryCardsGrid || collectionSection;
      const cascadeObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerCascade();
            obs.disconnect();
          }
        });
      }, {
        rootMargin: "60px 0px -4% 0px",
        threshold: 0.05
      });

      cascadeObserver.observe(targetElement);

      const isCollectionHash = window.location.hash === "#expressions" || window.location.hash === "#collection";
      if (isCollectionHash) {
        setTimeout(triggerCascade, 30);
      }
    }
  }

  // 3. Subtle Spotlight Tracking for Bento Cards (Only fine pointers)
  if (isFinePointer) {
    const featuredCards = collectionSection.querySelectorAll(".home-card-featured, .home-card-half");
    featuredCards.forEach((card) => {
      let cardRaf = null;
      let cardRect = null;

      card.addEventListener("mouseenter", () => {
        cardRect = card.getBoundingClientRect();
      }, { passive: true });

      card.addEventListener("mousemove", (e) => {
        if (cardRaf) return;
        cardRaf = requestAnimationFrame(() => {
          if (!cardRect) cardRect = card.getBoundingClientRect();
          const x = ((e.clientX - cardRect.left) / cardRect.width) * 100;
          const y = ((e.clientY - cardRect.top) / cardRect.height) * 100;
          card.style.setProperty("--card-mouse-x", `${x.toFixed(1)}%`);
          card.style.setProperty("--card-mouse-y", `${y.toFixed(1)}%`);
          cardRaf = null;
        });
      }, { passive: true });

      card.addEventListener("mouseleave", () => {
        if (cardRaf) { cancelAnimationFrame(cardRaf); cardRaf = null; }
        cardRect = null;
        card.style.setProperty("--card-mouse-x", "50%");
        card.style.setProperty("--card-mouse-y", "50%");
      }, { passive: true });
    });
  }
}

// Visit Section Smooth Hero-Grade Transitions & Atmospheric Depth
function initVisitTransitions() {
  const visitSection = document.getElementById("visit") || document.querySelector(".visit-section");
  if (!visitSection) return;

  const isReducedMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
  const banner = visitSection.querySelector(".visit-showcase-banner");
  const bannerBgWrapper = visitSection.querySelector(".visit-banner-bg-wrapper");
  const bannerContent = visitSection.querySelector(".visit-banner-content");
  const isVisitPage = window.location.pathname.includes("visit.html") || window.location.pathname.includes("/visit") || window.location.hash === "#visit";

  // 1. Entrance Activation
  const triggerVisitEntrance = () => {
    requestAnimationFrame(() => {
      visitSection.classList.add("visit-loaded", "visit-in-view");
    });
  };

  if (isVisitPage) {
    triggerVisitEntrance();
  } else {
    const visitObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          triggerVisitEntrance();
          observer.unobserve(visitSection);
        }
      });
    }, { threshold: 0.05, rootMargin: "180px 0px 0px 0px" });

    visitObserver.observe(visitSection);
  }

  // 2. High-Performance Event-Driven Mouse Spotlight & 3D Depth on Showcase Banner
  if (banner && isFinePointer) {
    let bannerRect = null;
    let mouseTargetX = 500;
    let mouseTargetY = 250;
    let currentMouseX = mouseTargetX;
    let currentMouseY = mouseTargetY;
    let isMouseInside = false;
    let isVisitVisible = true;
    let visitRafId = null;

    const updateBannerDimensions = () => {
      bannerRect = banner.getBoundingClientRect();
      if (!isMouseInside) {
        mouseTargetX = bannerRect.width * 0.5;
        mouseTargetY = bannerRect.height * 0.45;
      }
    };
    window.addEventListener("resize", updateBannerDimensions, { passive: true });

    function updateVisitPhysics() {
      if (!isVisitVisible || isReducedMotion()) {
        visitRafId = null;
        return;
      }

      const dx = mouseTargetX - currentMouseX;
      const dy = mouseTargetY - currentMouseY;

      currentMouseX += dx * 0.14;
      currentMouseY += dy * 0.14;

      banner.style.setProperty("--visit-mouse-x", `${currentMouseX.toFixed(1)}px`);
      banner.style.setProperty("--visit-mouse-y", `${currentMouseY.toFixed(1)}px`);

      if (bannerContent && window.innerWidth >= 768 && bannerRect) {
        const normX = ((currentMouseX) / bannerRect.width - 0.5) * 2;
        const normY = ((currentMouseY) / bannerRect.height - 0.5) * 2;
        if (isMouseInside) {
          bannerContent.style.transform = `translate3d(${(normX * -5).toFixed(2)}px, ${(normY * -3.5).toFixed(2)}px, 0)`;
        }
      }

      if (Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4 || isMouseInside) {
        visitRafId = requestAnimationFrame(updateVisitPhysics);
      } else {
        visitRafId = null;
      }
    }

    function startVisitPhysics() {
      if (!visitRafId && isVisitVisible) {
        visitRafId = requestAnimationFrame(updateVisitPhysics);
      }
    }

    banner.addEventListener("mouseenter", () => {
      updateBannerDimensions();
      isMouseInside = true;
      startVisitPhysics();
    }, { passive: true });

    banner.addEventListener("mousemove", (e) => {
      if (!bannerRect) updateBannerDimensions();
      mouseTargetX = e.clientX - bannerRect.left;
      mouseTargetY = e.clientY - bannerRect.top;
      isMouseInside = true;
      startVisitPhysics();
    }, { passive: true });

    banner.addEventListener("mouseleave", () => {
      isMouseInside = false;
      if (bannerRect) {
        mouseTargetX = bannerRect.width * 0.5;
        mouseTargetY = bannerRect.height * 0.45;
      }
      if (bannerContent) {
        bannerContent.style.transform = "translate3d(0, 0, 0)";
      }
      startVisitPhysics();
    }, { passive: true });

    const visitVisibilityObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isVisitVisible = entry.isIntersecting;
        if (isVisitVisible && isMouseInside) {
          startVisitPhysics();
        } else if (!isVisitVisible && visitRafId) {
          cancelAnimationFrame(visitRafId);
          visitRafId = null;
        }
      });
    }, { threshold: 0.05 });

    visitVisibilityObserver.observe(visitSection);
  }

  // 3. Subtle Spotlight Tracking on Info Cards with Cached Rects
  if (isFinePointer) {
    const infoCols = visitSection.querySelectorAll(".visit-info-col");
    infoCols.forEach((col) => {
      let colRaf = null;
      let colRect = null;

      col.addEventListener("mouseenter", () => {
        colRect = col.getBoundingClientRect();
      }, { passive: true });

      col.addEventListener("mousemove", (e) => {
        if (colRaf) return;
        colRaf = requestAnimationFrame(() => {
          if (!colRect) colRect = col.getBoundingClientRect();
          const x = ((e.clientX - colRect.left) / colRect.width) * 100;
          const y = ((e.clientY - colRect.top) / colRect.height) * 100;
          col.style.setProperty("--card-mouse-x", `${x.toFixed(1)}%`);
          col.style.setProperty("--card-mouse-y", `${y.toFixed(1)}%`);
          colRaf = null;
        });
      }, { passive: true });

      col.addEventListener("mouseleave", () => {
        if (colRaf) { cancelAnimationFrame(colRaf); colRaf = null; }
        colRect = null;
        col.style.setProperty("--card-mouse-x", "50%");
        col.style.setProperty("--card-mouse-y", "50%");
      }, { passive: true });
    });

    const mapCard = visitSection.querySelector(".visit-map-card");
    if (mapCard) {
      let mapRaf = null;
      let mapRect = null;

      mapCard.addEventListener("mouseenter", () => {
        mapRect = mapCard.getBoundingClientRect();
      }, { passive: true });

      mapCard.addEventListener("mousemove", (e) => {
        if (mapRaf) return;
        mapRaf = requestAnimationFrame(() => {
          if (!mapRect) mapRect = mapCard.getBoundingClientRect();
          const x = ((e.clientX - mapRect.left) / mapRect.width) * 100;
          const y = ((e.clientY - mapRect.top) / mapRect.height) * 100;
          mapCard.style.setProperty("--map-mouse-x", `${x.toFixed(1)}%`);
          mapCard.style.setProperty("--map-mouse-y", `${y.toFixed(1)}%`);
          mapRaf = null;
        });
      }, { passive: true });

      mapCard.addEventListener("mouseleave", () => {
        if (mapRaf) { cancelAnimationFrame(mapRaf); mapRaf = null; }
        mapRect = null;
        mapCard.style.setProperty("--map-mouse-x", "50%");
        mapCard.style.setProperty("--map-mouse-y", "50%");
      }, { passive: true });
    }
  }
}

// High-Performance Smooth Anchor Navigation
// Preserves silky smooth in-page transitions when clicking buttons or nav links,
// while allowing native wheel, trackpad, and touch scrolling to run at 100% full unconstrained speed.
function initSmoothAnchorNavigation() {
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || href === "#" || href === "#!") return;

    const targetEl = document.querySelector(href);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      if (history.pushState) {
        history.pushState(null, "", href);
      }
    }
  });
}

/**
 * Mandatory 21+ Age Verification Gate
 */
const IS_EXPERIENCE_PAGE = typeof window !== 'undefined' && window.location.pathname.includes('experience');
const AGE_GATE_STORAGE_KEY = IS_EXPERIENCE_PAGE ? 'wb_experience_age_verified' : 'wb_age_verified_v2';
const AGE_GATE_DATE_KEY = IS_EXPERIENCE_PAGE ? 'wb_experience_age_date' : 'wb_age_verified_date_v2';
const AGE_GATE_DENIED_KEY = IS_EXPERIENCE_PAGE ? 'wb_experience_age_denied' : 'wb_age_denied';
const AGE_GATE_EXPIRY_DAYS = 30;

function isAgeVerified() {
  try {
    const search = window.location.search || '';
    if (search.includes('verify=') || search.includes('agegate=') || search.includes('test_age=')) {
      return false;
    }
    if (sessionStorage.getItem(AGE_GATE_STORAGE_KEY) === 'true') {
      return true;
    }
    const verified = localStorage.getItem(AGE_GATE_STORAGE_KEY) === 'true';
    if (!verified) return false;

    const verifiedDate = parseInt(localStorage.getItem(AGE_GATE_DATE_KEY) || '0', 10);
    if (!verifiedDate) return true;

    const daysElapsed = (Date.now() - verifiedDate) / (1000 * 60 * 60 * 24);
    if (daysElapsed > AGE_GATE_EXPIRY_DAYS) {
      localStorage.removeItem(AGE_GATE_STORAGE_KEY);
      localStorage.removeItem(AGE_GATE_DATE_KEY);
      return false;
    }
    return true;
  } catch (e) {
    return false;
  }
}

function isAgeDenied() {
  try {
    return sessionStorage.getItem(AGE_GATE_DENIED_KEY) === 'true';
  } catch (e) {
    return false;
  }
}

function initAgeGate() {
  const modal = document.getElementById('ageGateModal');
  if (!modal) return;

  const viewQuestion = document.getElementById('ageGateViewQuestion');
  const viewDob = document.getElementById('ageGateViewDob');
  const viewDenied = document.getElementById('ageGateViewDenied');

  const btnYes = document.getElementById('btnAgeYes');
  const btnNo = document.getElementById('btnAgeNo');
  const btnBack = document.getElementById('btnAgeBackToQuestion');
  const dobForm = document.getElementById('ageGateDobForm');

  const monthInput = document.getElementById('ageGateMonth');
  const dayInput = document.getElementById('ageGateDay');
  const yearInput = document.getElementById('ageGateYear');
  const errorBox = document.getElementById('ageGateError');
  const rememberCheckbox = document.getElementById('ageGateRemember');
  const submitBtn = document.getElementById('btnAgeVerifySubmit');

  function switchView(targetView, animate = false) {
    [viewQuestion, viewDob, viewDenied].forEach((v) => {
      if (v) v.classList.remove('active', 'age-gate-animate');
    });
    if (targetView) {
      targetView.classList.add('active');
      if (animate) targetView.classList.add('age-gate-animate');
      const title = targetView.querySelector('.age-gate-title');
      if (title && title.id) {
        modal.setAttribute('aria-labelledby', title.id);
      }
    }
  }

  function showError(msg) {
    if (!errorBox) return;
    errorBox.textContent = msg;
    errorBox.classList.add('show');
  }

  function clearError() {
    if (!errorBox) return;
    errorBox.textContent = '';
    errorBox.classList.remove('show');
    [monthInput, dayInput, yearInput].forEach((inp) => {
      if (inp) inp.classList.remove('input-error');
    });
  }

  function grantAgeAccess() {
    try {
      if (!rememberCheckbox || rememberCheckbox.checked) {
        localStorage.setItem(AGE_GATE_STORAGE_KEY, 'true');
        localStorage.setItem(AGE_GATE_DATE_KEY, Date.now().toString());
      } else {
        localStorage.removeItem(AGE_GATE_STORAGE_KEY);
        localStorage.removeItem(AGE_GATE_DATE_KEY);
      }
      sessionStorage.setItem(AGE_GATE_STORAGE_KEY, 'true');
      sessionStorage.removeItem(AGE_GATE_DENIED_KEY);
    } catch (err) {}

    document.documentElement.classList.add('wb-age-verified');
    document.body.classList.remove('age-gate-locked');
    document.body.style.overflow = '';
    document.body.style.overflowY = '';
    document.documentElement.style.overflow = '';
    document.documentElement.style.overflowY = '';

    // Notify any embedded experience landing iframe
    const expFrame = document.querySelector('iframe.experience-landing-frame');
    if (expFrame && expFrame.contentWindow) {
      try {
        expFrame.contentWindow.postMessage({ type: 'wb_age_verified' }, '*');
      } catch (e) {}
    }

    if (modal) {
      modal.classList.add('closing');
      setTimeout(() => {
        modal.style.display = 'none';
        modal.classList.remove('closing');
        document.body.classList.remove('age-gate-locked');
        document.body.style.overflow = '';
        document.body.style.overflowY = '';
      }, 300);
    }
  }

  // Check if previously verified
  if (isAgeVerified()) {
    document.documentElement.classList.add('wb-age-verified');
    modal.style.display = 'none';
    document.body.classList.remove('age-gate-locked');
    document.body.style.overflow = '';
    document.body.style.overflowY = '';
    return;
  }

  // Check if previously denied
  if (isAgeDenied()) {
    document.body.classList.add('age-gate-locked');
    modal.style.display = 'flex';
    switchView(viewDenied);
  } else {
    // First visit / unverified: modal and initial view are visible by CSS default without forcing synchronous reflow
    if (!document.body.classList.contains('age-gate-locked')) {
      document.body.classList.add('age-gate-locked');
    }
  }

  // YES button clicked -> Require user to enter Date of Birth (2-step verification)
  if (btnYes) {
    btnYes.addEventListener('click', () => {
      clearError();
      switchView(viewDob, true);
      if (monthInput) {
        setTimeout(() => {
          monthInput.focus();
        }, 80);
      }
    });
  }

  // NO button clicked -> Display age restriction warning & block access
  if (btnNo) {
    btnNo.addEventListener('click', () => {
      try {
        sessionStorage.setItem(AGE_GATE_DENIED_KEY, 'true');
      } catch (e) {}
      document.body.classList.add('age-gate-locked');
      switchView(viewDenied, true);
    });
  }

  // Return to verification from Denied view
  const btnDeniedBack = document.getElementById('btnAgeDeniedBack');
  if (btnDeniedBack) {
    btnDeniedBack.addEventListener('click', () => {
      try {
        sessionStorage.removeItem(AGE_GATE_DENIED_KEY);
      } catch (e) {}
      switchView(viewQuestion, true);
    });
  }

  // Back button clicked -> Return to initial question
  if (btnBack) {
    btnBack.addEventListener('click', () => {
      clearError();
      switchView(viewQuestion, true);
    });
  }

  // Auto-advance and numeric filtering
  function setupDobInput(input, nextInput, prevInput, maxLen) {
    if (!input) return;

    input.addEventListener('input', () => {
      const cleanVal = input.value.replace(/[^0-9]/g, '');
      if (cleanVal !== input.value) {
        input.value = cleanVal;
      }
      clearError();

      if (input.value.length >= maxLen && nextInput) {
        nextInput.focus();
        nextInput.select();
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && input.value === '' && prevInput) {
        prevInput.focus();
      }
    });
  }

  setupDobInput(monthInput, dayInput, null, 2);
  setupDobInput(dayInput, yearInput, monthInput, 2);
  setupDobInput(yearInput, null, dayInput, 4);

  // Support pasting full date string into Month input
  if (monthInput) {
    monthInput.addEventListener('paste', (e) => {
      const pasteData = (e.clipboardData || window.clipboardData).getData('text');
      if (!pasteData) return;
      const parts = pasteData.trim().split(/[\/\-\.\s]+/);
      if (parts.length === 3 && parts[0].length <= 2 && parts[1].length <= 2 && parts[2].length === 4) {
        e.preventDefault();
        monthInput.value = parts[0].padStart(2, '0');
        if (dayInput) dayInput.value = parts[1].padStart(2, '0');
        if (yearInput) yearInput.value = parts[2];
        clearError();
        if (yearInput) yearInput.focus();
      }
    });
  }

  // Handle Date of Birth submission
  if (dobForm) {
    dobForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearError();

      const monthStr = monthInput ? monthInput.value.trim() : '';
      const dayStr = dayInput ? dayInput.value.trim() : '';
      const yearStr = yearInput ? yearInput.value.trim() : '';

      if (!monthStr || !dayStr || !yearStr) {
        showError('Please enter your complete date of birth (MM / DD / YYYY).');
        if (!monthStr && monthInput) monthInput.classList.add('input-error');
        if (!dayStr && dayInput) dayInput.classList.add('input-error');
        if (!yearStr && yearInput) yearInput.classList.add('input-error');
        return;
      }

      const m = parseInt(monthStr, 10);
      const d = parseInt(dayStr, 10);
      const y = parseInt(yearStr, 10);
      const currentYear = new Date().getFullYear();

      if (isNaN(m) || m < 1 || m > 12) {
        showError('Please enter a valid month (01 – 12).');
        if (monthInput) {
          monthInput.classList.add('input-error');
          monthInput.focus();
        }
        return;
      }

      function isLeap(year) {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
      }
      const daysInMonth = [31, (isLeap(y) ? 29 : 28), 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      const maxDays = daysInMonth[m - 1] || 31;

      if (isNaN(d) || d < 1 || d > maxDays) {
        showError('Please enter a valid day for the selected month.');
        if (dayInput) {
          dayInput.classList.add('input-error');
          dayInput.focus();
        }
        return;
      }

      if (isNaN(y) || y < 1900 || y > currentYear) {
        showError('Please enter a valid 4-digit birth year.');
        if (yearInput) {
          yearInput.classList.add('input-error');
          yearInput.focus();
        }
        return;
      }

      const birthDate = new Date(y, m - 1, d);
      if (
        birthDate.getFullYear() !== y ||
        birthDate.getMonth() !== m - 1 ||
        birthDate.getDate() !== d
      ) {
        showError('Please enter a valid date of birth.');
        return;
      }

      // Calculate age to exact day
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }

      if (age >= 21) {
        // AGE 21+ VERIFIED: Grant access
        if (submitBtn) {
          submitBtn.innerHTML = '<span>VERIFIED &bull; ENTERING...</span>';
          submitBtn.disabled = true;
        }
        grantAgeAccess();
      } else {
        // UNDER 21: Display restriction warning and prevent access
        try {
          sessionStorage.setItem(AGE_GATE_DENIED_KEY, 'true');
        } catch (err) {}
        switchView(viewDenied);
      }
    });
  }
}

// Cooperative main-thread yield helper to prevent long tasks (>50ms)
function yieldToMain() {
  if (typeof window !== "undefined" && window.scheduler && typeof window.scheduler.yield === "function") {
    return window.scheduler.yield();
  }
  return new Promise((resolve) => setTimeout(resolve, 0));
}

// Global initialization broken into small non-blocking tasks
window.addEventListener("DOMContentLoaded", async () => {
  // 0. Critical interaction & Hero entrance
  initAgeGate();
  initHeroTransitions();

  await yieldToMain();

  // 1. Navigation, Wishlist & UI controls
  initMobileMenu();
  Cart.init();
  initSmoothAnchorNavigation();
  initAboutToggle();
  initPriceFilterDropdown();
  initFilterRedirections();

  await yieldToMain();

  // 2. Page-specific route handlers & scroll/pointer transitions
  const pathName = window.location.pathname;
  const isCategoryPage = pathName.includes("category.html") || pathName.includes("/category");
  const isProductPage = pathName.includes("product.html") || pathName.includes("/product");
  const isVisitPage = pathName.includes("visit.html") || pathName.includes("/visit");

  if (isCategoryPage) {
    if (typeof window.handleCategoryPage === "function") window.handleCategoryPage();
  } else if (isProductPage) {
    if (typeof window.handleProductPage === "function") window.handleProductPage();
  } else if (!isVisitPage) {
    handleIndexPage();
  }

  initRevealAnimations();
  initCollectionTransitions();
  initVisitTransitions();

  // 3. Defer non-critical link prefetching until browser idle
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(() => initInstantPagePrefetch(), { timeout: 1500 });
  } else {
    setTimeout(initInstantPagePrefetch, 150);
  }
});
