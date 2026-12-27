// Carte de la Contrée de Noël – généré automatiquement.
// Les commentaires // à la fin d'une ligne indiquent les noms à vérifier.
const lieux = [
  {
    nom: "Tempête de flocons",
    x: 14.2, y: 20.7,
    energie: "15", temps: "20 min",
    objets: [
      { nom: "Yakadlle", image: "images/items/yakadlle.webp" },
      { nom: "Candy Cane", image: "images/items/candy-cane.webp" },
      { nom: "Robe Feral Nomad", image: "images/items/feral-nomad-dress.webp" },
      { nom: "Veste Disco Ice Skater", image: "images/items/disco-ice-skater-jacket.webp" },
      { nom: "Bottes Matryoshka Princess", image: "images/items/matryoshka-princess-boots.webp" },  // déduit
      { nom: "Bottines Reindeer Keeper", image: "images/items/reindeer-keeper-boots.webp" },
      { nom: "Bracelets Yeti's Hunter", image: "images/items/yeti-s-hunter-bracelets.webp" },
      { nom: "Épée de glace", image: "images/items/ice-sword.webp" },  // probable
      { nom: "Fleur Winter Faerie", image: "images/items/winter-faerie-flower.webp" },
      { nom: "Gants Winter Warrior", image: "images/items/winter-warrior-gloves.webp" },
      { nom: "Boucles d'oreilles Magicold Girl", image: "images/items/magicold-girl-earrings.webp" },
      { nom: "Monocle Christmas Elf", image: "images/items/christmas-elf-monocle.webp" },
    ]
  },
  {
    nom: "Château de la reine des glaces",
    x: 25.8, y: 17.8,
    energie: "15", temps: "25 min",
    objets: [
      { nom: "Cristale", image: "images/items/cristale.webp" },
      { nom: "Janet", image: "images/items/janet.webp" },
      { nom: "Louison", image: "images/items/louison.webp" },
      { nom: "Robe Winter Faerie", image: "images/items/winter-faerie-dress.webp" },  // déduit
      { nom: "Manteau Gift Bringer", image: "images/items/gift-bringer-coat.webp" },
      { nom: "Manteau Snow Lady", image: "images/items/snow-lady-coat.webp" },
      { nom: "Guêtres Frozen Soldier", image: "images/items/frozen-soldier-warmers.webp" },
      { nom: "Bottes Frozen Soldier", image: "images/items/frozen-soldier-boots.webp" },  // déduit
      { nom: "Diadème Shiny Lady", image: "images/items/diademe-shiny-lady.webp" },
      { nom: "Capuche Winter Warrior", image: "images/items/winter-warrior-hood.webp" },
      { nom: "Perle Magicold Girl", image: "images/items/magicold-girl-pearl.webp" },
      { nom: "Armure hanche Frozen Soldier", image: "images/items/frozen-soldier-hip-armor.webp" },
      { nom: "Casque Valkyrie Spirit", image: "images/items/casque-valkyrie-spirit.webp" },
      { nom: "Écharpe Yeti's Hunter", image: "images/items/echarpe-yeti-hunter.webp" },
    ]
  },
  {
    nom: "Désert Boréal",
    x: 14.7, y: 37.0,
    energie: "10", temps: "15 min",
    objets: [
      { nom: "Perceed", image: "images/items/perceed.webp" },
      { nom: "Luge Glacée", image: "images/items/icy-sled.webp" },
      { nom: "Tilda", image: "images/items/tilda.webp" },
      { nom: "Peau gelée", image: "images/items/peau-gelee.webp" },
      { nom: "Body gelé", image: "images/items/frozen-body.webp" },
      { nom: "Chemise Matryoshka Princess", image: "images/items/matryoshka-princess-shirt.webp" },
      { nom: "Haut Reindeer Keeper", image: "images/items/reindeer-keeper-top.webp" },  // déduit
      { nom: "Haut Pinpipou Caretaker", image: "images/items/pinpipou-caretaker-top.webp" },  // déduit
      { nom: "Pantalon Frozen Soldier", image: "images/items/frozen-soldier-pants.webp" },  // déduit
      { nom: "Jupe Yeti's Hunter", image: "images/items/yeti-s-hunter-skirt.webp" },  // déduit
      { nom: "Jupe Candy Lady", image: "images/items/candy-lady-skirt.webp" },  // déduit
      { nom: "Jupon Snowball Lady", image: "images/items/snowball-lady-underskirt.webp" },
      { nom: "Chaussures Candy Lady", image: "images/items/candy-lady-shoes.webp" },
      { nom: "Chaussures Snow Queen", image: "images/items/snow-queen-shoes.webp" },  // déduit
      { nom: "Chapeau The Nutcracker", image: "images/items/the-nutcracker-hat.webp" },
      { nom: "Barrette étoilée", image: "images/items/star-barrette.webp" },
      { nom: "Chapeau Myre's Saint", image: "images/items/myre-s-saint-hat.webp" },
      { nom: "Yeux gelés", image: "images/items/frozen-eyes.webp" },
      { nom: "Ceinture Reindeer Keeper", image: "images/items/reindeer-keeper-belt.webp" },  // déduit
      { nom: "Écharpe North Savage", image: "images/items/echarpe-north-savage.webp" },
      { nom: "Short Pinpipou Caretaker", image: "images/items/short-pinpipou.webp" },
    ]
  },
  {
    nom: "Chalet de la famille Noël",
    x: 39.0, y: 29.0,
    energie: "10", temps: "15 min",
    objets: [
      { nom: "Tatouage à spirales", image: "images/items/spiral-tattoo.webp" },  // probable
      { nom: "Tatouage Yeti's Hunter", image: "images/items/yeti-s-hunter-tattoo.webp" },
      { nom: "Tsubaki", image: "images/items/tsubaki.webp" },
      { nom: "Taffyta", image: "images/items/taffyta.webp" },
      { nom: "Plastron Frozen Soldier", image: "images/items/frozen-soldier-breastplate.webp" },
      { nom: "Robe Glassy Light Queen", image: "images/items/glassy-light-queen-dress.webp" },  // déduit
      { nom: "Cape Matryoshka Princess", image: "images/items/matryoshka-princess-cape.webp" },
      { nom: "Manteau Winter Faerie", image: "images/items/winter-faerie-coat.webp" },  // déduit
      { nom: "Sandales Snow Lady", image: "images/items/snow-lady-sandals.webp" },
      { nom: "Bracelet Festive Pilgrim", image: "images/items/festive-pilgrim-bracelet.webp" },  // déduit
      { nom: "Bâton Reindeer Keeper", image: "images/items/reindeer-keeper-baton.webp" },
      { nom: "Manches Valkyrie Spirit", image: "images/items/valkyrie-spirit-sleeves.webp" },  // déduit
      { nom: "Panier Pinpipou Caretaker", image: "images/items/pinpipou-caretaker-basket.webp" },
      { nom: "Gants à pompons", image: "images/items/pompom-gloves.webp" },
      { nom: "Bonnet Cute Leprechaun", image: "images/items/cute-leprechaun-hat.webp" },
      { nom: "Bois", image: "images/items/antlers.webp" },
      { nom: "Bretelles de Noël", image: "images/items/christmas-suspenders.webp" },
      { nom: "Ceinture Valkyrie Spirit", image: "images/items/valkyrie-spirit-belt.webp" },  // déduit
      { nom: "Couronne Ice Master", image: "images/items/couronne-ice-master.webp" },
      { nom: "Confettis Disco Ice Skater", image: "images/items/confettis-disco-ice-skater.webp" },
    ]
  },
  {
    nom: "Forêt de sucre d’orge",
    x: 25.3, y: 50.9,
    energie: "10", temps: "15 min",
    objets: [
      { nom: "Noeud de Noël", image: "images/items/noeud-de-noel.webp" },
      { nom: "Feuille givrée", image: "images/items/feuille-givree.webp" },
      { nom: "Wendy", image: "images/items/wendy.webp" },
      { nom: "Matriona", image: "images/items/matriona.webp" },
      { nom: "Shiva", image: "images/items/shiva.webp" },
      { nom: "Laurine", image: "images/items/laurine.webp" },
      { nom: "Tablier Candy Lady", image: "images/items/candy-lady-apron.webp" },
      { nom: "Body Snow Lady", image: "images/items/snow-lady-body-blouse.webp" },  // déduit
      { nom: "Armure Dragon's Hunter", image: "images/items/dragon-hunter-armor.webp" },
      { nom: "Écharpe Snowball Lady", image: "images/items/snowball-lady-scarf.webp" },  // déduit
      { nom: "Pantalon The Nutcracker", image: "images/items/the-nutcracker-pants.webp" },
      { nom: "Ornements cuisses Yeti's Hunter", image: "images/items/yeti-s-hunter-thigh-garniture.webp" },
      { nom: "Entrelacs boisé", image: "images/items/wood-tracery.webp" },  // probable
      { nom: "Bras gelés", image: "images/items/frozen-arms.webp" },  // probable
      { nom: "Houx Star Angel", image: "images/items/star-angel-holly.webp" },
      { nom: "Boucles d'oreilles flocon", image: "images/items/snowflake-earrings.webp" },
      { nom: "Body Valkyrie Spirit", image: "images/items/valkyrie-spirit-body-armor.webp" },
    ]
  },
  {
    nom: "Arbre givré",
    x: 9.2, y: 62.1,
    energie: "10", temps: "15 min",
    objets: [
      { nom: "Bloobun", image: "images/items/bloobun.webp" },  // probable
      { nom: "Nepeta Gelées", image: "images/items/frozen-nepeta.webp" },  // probable
      { nom: "Maggy", image: "images/items/maggy.webp" },
      { nom: "Sous-vêtements Festive Pilgrim", image: "images/items/festive-pilgrim-lingerie.webp" },
      { nom: "Chemise Christmas Elf", image: "images/items/christmas-elf-top.webp" },  // probable
      { nom: "Robe Gift Bringer", image: "images/items/gift-bringer-dress.webp" },
      { nom: "Robe Festive Pilgrim", image: "images/items/festive-pilgrim-dress.webp" },
      { nom: "Cape Festive Pilgrim", image: "images/items/festive-pilgrim-cape.webp" },
      { nom: "Capeline à grelots", image: "images/items/wide-brimmed-bell-cape.webp" },  // probable
      { nom: "Casse-noisette The Nutcracker", image: "images/items/the-nutcracker-nutcracker.webp" },
      { nom: "Bracelets Disco Ice Skater", image: "images/items/disco-ice-skater-bracelets.webp" },
      { nom: "Cadeau", image: "images/items/gift.webp" },  // probable
      { nom: "Lance Yeti's Hunter", image: "images/items/yeti-s-hunter-spear.webp" },
      { nom: "Gants Frozen Soldier", image: "images/items/frozen-soldier-gloves.webp" },
      { nom: "Lunettes Myre's Saint", image: "images/items/myre-s-saint-glasses.webp" },
      { nom: "Gouttelettes Winter Faerie", image: "images/items/gouttelettes-winter-faerie.webp" },
      { nom: "Parc de la Fontaine", image: "images/items/fountain-park.webp" },  // probable
      { nom: "Winter Morning", image: "images/items/winter-morning.webp" },  // À VÉRIFIER : page FR uniquement
      { nom: "Fabrique de jouets", image: "images/items/toy-factory.webp" },  // À VÉRIFIER : page FR uniquement
    ]
  },
  {
    nom: "Mer des étoiles",
    x: 5.8, y: 75.4,
    energie: "15", temps: "25 min",
    objets: [
      { nom: "Aurorca", image: "images/items/aurorca.webp" },
      { nom: "Body Disco Ice Skater", image: "images/items/disco-ice-skater-body-blouse.webp" },  // déduit
      { nom: "Epaulières Ice Master", image: "images/items/ice-master-shoulder-pads.webp" },
      { nom: "Veste Magicold Girl", image: "images/items/magicold-girl-jacket.webp" },  // déduit
      { nom: "Collants Festive Pilgrim", image: "images/items/festive-pilgrim-tights.webp" },  // déduit
      { nom: "Bas Magicold Girl", image: "images/items/magicold-girl-stockings.webp" },  // déduit
      { nom: "Collants Cute Leprechaun", image: "images/items/cute-leprechaun-stockings.webp" },  // probable
      { nom: "Chaussures en fourrure", image: "images/items/furry-shoes.webp" },
      { nom: "Chausses Winter Faerie", image: "images/items/winter-faerie-chausses.webp" },
      { nom: "Bague Festive Pilgrim", image: "images/items/festive-pilgrim-ring.webp" },
      { nom: "Plume Myre's Saint", image: "images/items/myre-s-saint-feather.webp" },
      { nom: "Bracelets Night Owl", image: "images/items/night-owl-bracelets.webp" },  // déduit
      { nom: "Épée du chasseur", image: "images/items/hunter-sword.webp" },
      { nom: "Écharpe avec collier North Savage", image: "images/items/north-savage-scarf-and-necklace.webp" },  // probable
      { nom: "Visage gelé", image: "images/items/frozen-face.webp" },
      { nom: "Ceinture Myre's Saint", image: "images/items/myre-s-saint-belt.webp" },  // déduit
      { nom: "Auréole Snow Queen", image: "images/items/aureole-snow-queen.webp" },
    ]
  },
  {
    nom: "Hotte en préparation",
    x: 64.2, y: 8.9,
    energie: "15", temps: "20 min",
    objets: [
      { nom: "Carotte Ensorcelée", image: "images/items/carotte-ensorcelee.webp" },
      { nom: "Candy Cane", image: "images/items/candy-cane.webp" },
      { nom: "Artémis", image: "images/items/artemis.webp" },
      { nom: "Arégonde", image: "images/items/aregonde.webp" },
      { nom: "Peau Ice Master", image: "images/items/peau-ice-master.webp" },
      { nom: "Sous-vêtements festifs", image: "images/items/festive-lingerie.webp" },
      { nom: "Haut Magicold Girl", image: "images/items/magicold-girl-top.webp" },
      { nom: "Haut Frozen Soldier", image: "images/items/frozen-soldier-top.webp" },
      { nom: "Robe Star Angel", image: "images/items/star-angel-dress.webp" },
      { nom: "Robe Santa's Assistant", image: "images/items/santa-s-assistant-dress.webp" },  // déduit
      { nom: "Cape Frosted Whisper", image: "images/items/frosted-whisper-cape.webp" },
      { nom: "Jupe Matryoshka Princess", image: "images/items/matryoshka-princess-skirt.webp" },
      { nom: "Bottines Festive Pilgrim", image: "images/items/festive-pilgrim-boots.webp" },
      { nom: "Cristaux poitrine Snow Queen", image: "images/items/snow-queen-chest-crystals.webp" },
      { nom: "Auréole Star Angel", image: "images/items/star-angel-halo.webp" },
      { nom: "Makeup Disco Ice Skater", image: "images/items/disco-ice-skater-makeup.webp" },  // probable
      { nom: "Ceinture Frozen Soldier", image: "images/items/frozen-soldier-belt.webp" },
      { nom: "Nœud Candy Lady", image: "images/items/candy-lady-bow.webp" },
      { nom: "Boule de Noël enchantée", image: "images/items/enchanted-christmas-ornament.webp" },
      { nom: "Voile Glassy Light Queen", image: "images/items/voile-glassy-light-queen.webp" },
      { nom: "Collier Queen of the North", image: "images/items/collier-queen-of-the-north.webp" },
      { nom: "Allée des Arches", image: "images/items/alley-of-arches.webp" },  // À VÉRIFIER : page FR uniquement
    ]
  },
  {
    nom: "Pistes enneigées",
    x: 55.8, y: 27.2,
    energie: "15", temps: "20 min",
    objets: [
      { nom: "Akko", image: "images/items/akko.webp" },
      { nom: "Voile Frosted Whisper", image: "images/items/frosted-whisper-veil.webp" },
      { nom: "Cape Ice Master", image: "images/items/ice-master-cape.webp" },
      { nom: "Ailes Winter Faerie", image: "images/items/winter-faerie-wings.webp" },
      { nom: "Kimono Pinpipou Caretaker", image: "images/items/pinpipou-caretaker-kimono.webp" },
      { nom: "Bas Reindeer Keeper", image: "images/items/reindeer-keeper-stockings.webp" },
      { nom: "Bas Night Owl", image: "images/items/night-owl-stockings.webp" },
      { nom: "Chaussures Magicold Girl", image: "images/items/magicold-girl-shoes.webp" },
      { nom: "Chaussures Santa's Assistant", image: "images/items/santa-s-assistant-shoes.webp" },
      { nom: "Bottes Glassy Light Queen", image: "images/items/glassy-light-queen-boots.webp" },  // déduit
      { nom: "Toque Candy Lady", image: "images/items/candy-lady-cap.webp" },
      { nom: "Maquillage Feral Nomad", image: "images/items/feral-nomad-makeup.webp" },
      { nom: "Ceinture North Savage", image: "images/items/north-savage-belt.webp" },
      { nom: "Pluie de Confiseries", image: "images/items/shower-of-sweets.webp" },  // probable
      { nom: "Flocons", image: "images/items/flocons.webp" },
    ]
  },
  {
    nom: "Chaumière des lutins",
    x: 56.7, y: 39.1,
    energie: "10", temps: "15 min",
    objets: [
      { nom: "Collants Disco Ice Skater", image: "images/items/disco-ice-skater-tights.webp" },  // déduit
      { nom: "Bottes The Nutcracker", image: "images/items/the-nutcracker-boots.webp" },
      { nom: "Bottes Valkyrie Spirit", image: "images/items/valkyrie-spirit-boots.webp" },  // déduit
      { nom: "Bottes North Savage", image: "images/items/north-savage-boots.webp" },  // déduit
      { nom: "Bracelets Feral Nomad", image: "images/items/feral-nomad-bracelets.webp" },  // déduit
      { nom: "Collier Night Owl", image: "images/items/night-owl-necklace.webp" },
      { nom: "Collier gelé", image: "images/items/frozen-necklace.webp" },  // probable
      { nom: "Collier en fourrure", image: "images/items/furry-necklace.webp" },  // probable
      { nom: "Collier Snow Lady", image: "images/items/snow-lady-necklace.webp" },
    ]
  },
  {
    nom: "Grand sapin décoré",
    x: 44.7, y: 49.4,
    energie: "10", temps: "10 min",
    objets: [
      { nom: "Ocemas", image: "images/items/ocemas.webp" },
      { nom: "Fétiche d'oiseau", image: "images/items/fetiche-oiseau.webp" },
      { nom: "Robe Winter Warrior", image: "images/items/winter-warrior-dress.webp" },
      { nom: "Veste The Nutcracker", image: "images/items/the-nutcracker-jacket.webp" },
      { nom: "Jupe Snowball Lady", image: "images/items/snowball-lady-skirt.webp" },
      { nom: "Grelot Santa's Assistant", image: "images/items/santa-s-assistant-bell.webp" },
      { nom: "Bottines Gift Bringer", image: "images/items/gift-bringer-boots.webp" },
      { nom: "Bottes Christmas Elf", image: "images/items/christmas-elf-boots.webp" },
      { nom: "Bracelets Disco Ice Skater", image: "images/items/disco-ice-skater-bracelets.webp" },
      { nom: "Manches Yeti's Hunter", image: "images/items/yeti-s-hunter-sleeves.webp" },
      { nom: "Canne en sucre", image: "images/items/candy-cane-accessories.webp" },  // probable
      { nom: "Manches Winter Faerie", image: "images/items/winter-faerie-sleeves.webp" },
      { nom: "Écharpe à motifs", image: "images/items/patterned-scarf.webp" },  // probable
      { nom: "Gouttelettes collier Winter Faerie", image: "images/items/winter-faerie-drops-necklace.webp" },  // probable
      { nom: "Couronne Glassy Light Queen", image: "images/items/glassy-light-queen-crown.webp" },
      { nom: "Boucles d'oreilles à grelots", image: "images/items/bell-earrings.webp" },  // probable
    ]
  },
  {
    nom: "Maison de pain d'épices",
    x: 33.7, y: 64.5,
    energie: "10", temps: "10 min",
    objets: [
      { nom: "Yeux Festive Pilgrim", image: "images/items/festive-pilgrim.webp" },  // probable
      { nom: "Body Ice Master", image: "images/items/ice-master-body-blouse.webp" },
      { nom: "Robe Snow Lady", image: "images/items/snow-lady-gown.webp" },
      { nom: "Tunique en fourrure", image: "images/items/fur-lined-coat.webp" },
      { nom: "Épaulière Night Owl", image: "images/items/night-owl-shoulderpad.webp" },
      { nom: "Épaulière Night Owl", image: "images/items/night-owl-shoulderpad-body.webp" },
      { nom: "Survoile Snow Lady", image: "images/items/snow-lady-top-veil.webp" },
      { nom: "Bloomer Magicold Girl", image: "images/items/magicold-girl-bloomers.webp" },
      { nom: "Chaussettes Ice Master", image: "images/items/ice-master-sock.webp" },  // déduit
      { nom: "Jambes gelées", image: "images/items/frozen-legs.webp" },
      { nom: "Chaussures à grelots", image: "images/items/bell-flats.webp" },
      { nom: "Chaussures Snowball Lady", image: "images/items/snowball-lady-shoes.webp" },
      { nom: "Mains Ice Master", image: "images/items/ice-master-hands.webp" },
      { nom: "Sceptre Magicold Girl", image: "images/items/magicold-girl-scepter.webp" },
      { nom: "Boucles d'oreilles Queen of the North", image: "images/items/queen-of-the-north-earrings.webp" },
      { nom: "Ceinture Festive Pilgrim", image: "images/items/festive-pilgrim-belt.webp" },
      { nom: "Voile Snow Lady", image: "images/items/snow-lady-veil.webp" },  // déduit
    ]
  },
  {
    nom: "Bonhomme de neige",
    x: 24.2, y: 85.2,
    energie: "15", temps: "25 min",
    objets: [
      { nom: "Pinigin", image: "images/items/pinigin.webp" },
      { nom: "Pierre de lune", image: "images/items/moonstone.webp" },
      { nom: "Pudding glacé", image: "images/items/iced-pudding.webp" },
      { nom: "Haut Winter Warrior", image: "images/items/winter-warrior-top.webp" },
      { nom: "Robe Queen of the North", image: "images/items/queen-of-the-north-dress-back.webp" },
      { nom: "Robe Night Owl", image: "images/items/night-owl-dress.webp" },  // déduit
      { nom: "Cape Myre's Saint", image: "images/items/myre-s-saint-cape.webp" },
      { nom: "Pantalon Christmas Elf", image: "images/items/christmas-elf-pants.webp" },
      { nom: "Bottes Feral Nomad", image: "images/items/feral-nomad-boots.webp" },
      { nom: "Chaussures Cute Leprechaun", image: "images/items/cute-leprechaun-shoes.webp" },  // déduit
      { nom: "Gants Queen of the North", image: "images/items/queen-of-the-north-gloves.webp" },
      { nom: "Gants Dragon's Hunter", image: "images/items/dragon-hunter-gloves.webp" },  // déduit
      { nom: "Noeud à motifs", image: "images/items/patterned-bow.webp" },
      { nom: "Boucles d'oreilles Disco Ice Skater", image: "images/items/disco-ice-skater-earrings.webp" },  // déduit
      { nom: "Sac Pinpipou Caretaker", image: "images/items/sac-pinpipou-caretaker.webp" },
    ]
  },
  {
    nom: "Table du festin",
    x: 50.8, y: 65.1,
    energie: "20", temps: "15 min",
    objets: [
      { nom: "Pinpipou", image: "images/items/pinpipou.webp" },
      { nom: "Boule à neige", image: "images/items/snow-globe.webp" },  // probable
      { nom: "Yeux en diamant", image: "images/items/diamond-eyes.webp" },  // probable
      { nom: "Adina", image: "images/items/adina.webp" },
      { nom: "Louison enneigée", image: "images/items/snowy-louison.webp" },  // probable
      { nom: "Holda", image: "images/items/holda.webp" },
      { nom: "Robe Queen of the North", image: "images/items/queen-of-the-north-dress.webp" },
      { nom: "Robe Cute Leprechaun", image: "images/items/cute-leprechaun-dress.webp" },  // déduit
      { nom: "Robe Snow Queen", image: "images/items/snow-queen.webp" },
      { nom: "Bas Crylasm", image: "images/items/crylasm-thigh-high-stockings.webp" },
      { nom: "Liste Santa's Assistant", image: "images/items/santa-s-assistant-list.webp" },
      { nom: "Voile Gift Bringer", image: "images/items/gift-bringer-veil.webp" },
      { nom: "Barrette Snowball Lady", image: "images/items/snowball-lady-hairclip.webp" },
      { nom: "Capuche Snow Lady", image: "images/items/snow-lady-hood.webp" },
      { nom: "Bonnet Santa's Assistant", image: "images/items/santa-s-assistant-hat.webp" },
      { nom: "Casque Dragon's Hunter", image: "images/items/dragon-hunter-helmet.webp" },
      { nom: "Ceinture Magicold Girl", image: "images/items/magicold-girl-belt.webp" },
      { nom: "Tablier Santa's Assistant", image: "images/items/santa-s-assistant-apron.webp" },
      { nom: "Candy Cane Forest", image: "images/items/candy-cane-forest.webp" },  // À VÉRIFIER : page FR uniquement
    ]
  },
  {
    nom: "Forêt de guirlandes",
    x: 50.8, y: 87.3,
    energie: "10", temps: "10 min",
    objets: [
      { nom: "Sablé de Noël", image: "images/items/sable-de-noel.webp" },
      { nom: "Joueuse", image: "images/items/joueuse.webp" },
      { nom: "Belldandy", image: "images/items/belldandy.webp" },
      { nom: "Ygritte", image: "images/items/ygritte.webp" },
      { nom: "Top Candy Lady", image: "images/items/candy-lady-top.webp" },  // probable
      { nom: "Gilet Christmas Elf", image: "images/items/christmas-elf-sweater.webp" },  // probable
      { nom: "Cape gelée", image: "images/items/frozen-cape.webp" },
      { nom: "Lanterne Glassy Light Queen", image: "images/items/glassy-light-queen-lantern.webp" }, 
      { nom: "Gants Magicold Girl", image: "images/items/magicold-girl-gloves.webp" },
      { nom: "Gants Reindeer Keeper", image: "images/items/reindeer-keeper-gloves.webp" },
      { nom: "Collier Frosted Whisper", image: "images/items/frosted-whisper-necklace.webp" },
      { nom: "Écharpe de guirlande", image: "images/items/garland-scarf.webp" },  // probable
      { nom: "Couronne Queen of the North", image: "images/items/queen-of-the-north-crown.webp" },
      { nom: "Ceinture Gift Bringer", image: "images/items/gift-bringer-belt.webp" },
      { nom: "Boucles d'oreilles Glassy Light Queen", image: "images/items/boucles-oreilles-glassy-light-queen.webp" },
    ]
  },
  {
    nom: "Atelier de réparation des traîneaux",
    x: 70.0, y: 38.5,
    energie: "15", temps: "25 min",
    objets: [
      { nom: "Cristal Boréal", image: "images/items/cristal-boreal.webp" },
      { nom: "Clin d'œil", image: "images/items/wink.webp" },  // probable
      { nom: "Jupe Reindeer Keeper", image: "images/items/reindeer-keeper-skirt.webp" },
      { nom: "Spartiates Frosted Whisper", image: "images/items/frosted-whisper-sandals.webp" },
      { nom: "Patins Disco Ice Skater", image: "images/items/disco-ice-skater-skates.webp" },
      { nom: "Chaussures Yeti's Hunter", image: "images/items/yeti-s-hunter-shoes.webp" },  // déduit
      { nom: "Liste Myre's Saint", image: "images/items/myre-s-saint-list.webp" },
      { nom: "Aiguilles Santa's Assistant", image: "images/items/santa-s-assistant-pins.webp" },
      { nom: "Manches Santa's Assistant", image: "images/items/santa-s-assistant-sleeves.webp" },  // déduit
      { nom: "Bonnet Christmas Elf", image: "images/items/christmas-elf-bonnet.webp" },
      { nom: "Bonnet du Père Noël", image: "images/items/santa-claus-hat.webp" }, 
      { nom: "Ceinture Christmas Elf", image: "images/items/christmas-elf-belt.webp" },
      { nom: "Chaussures Shiny Lady", image: "images/items/chaussures-shiny-lady.webp" },
      { nom: "Fourrure Winter Warrior", image: "images/items/fourrure-winter-warrior.webp" },
    ]
  },
  {
    nom: "Fabrique de jouets",
    x: 85.5, y: 31.1,
    energie: "15", temps: "20 min",
    objets: [
      { nom: "Flocon Parfait", image: "images/items/flocon-parfait.webp" },
      { nom: "Marie", image: "images/items/marie.webp" },
      { nom: "Robe Myre's Saint", image: "images/items/myre-s-saint-dress.webp" },  // déduit
      { nom: "Robe Shiny Lady", image: "images/items/shiny-lady-dress.webp" },  // déduit
      { nom: "Robe sans manches Snow Lady", image: "images/items/snow-lady-sleeveless-gown.webp" },
      { nom: "Pantalon Winter Warrior", image: "images/items/winter-warrior-sarouel-pants.webp" },
      { nom: "Bas Feral Nomad", image: "images/items/feral-nomad-stockings.webp" },  // déduit
      { nom: "Chaussettes Snowball Lady", image: "images/items/snowball-lady-socks.webp" },  // déduit
      { nom: "Bas Santa's Assistant", image: "images/items/santa-s-assistant-stockings.webp" },
      { nom: "Chaussures Queen of the North", image: "images/items/queen-of-the-north-shoes.webp" },  // déduit
      { nom: "Bottines Myre's Saint", image: "images/items/myre-s-saint-boots.webp" },
      { nom: "Chaussures Night Owl", image: "images/items/night-owl-shoes.webp" },
      { nom: "Brassard Snow Lady", image: "images/items/snow-lady-armband.webp" },
      { nom: "Coiffe Feral Nomad", image: "images/items/feral-nomad-headdress.webp" },
      { nom: "Chapeau Crylasm", image: "images/items/crylasm-hat.webp" },
      { nom: "Collier Star Angel", image: "images/items/collier-star-angel.webp" },
      { nom: "Bijou de tête Frosted Whisper", image: "images/items/bijou-frosted-whisper.png" },
      { nom: "Bottes Winter Warrior", image: "images/items/bottes-winter-warrior.webp" },
      { nom: "Cristaux jambes Snow Queen", image: "images/items/cristaux-jambes-snow-queen.webp" },
      { nom: "Faucilles Frozen Soldier", image: "images/items/faucilles-frozen-soldier.webp" },
      { nom: "Épées Winter Warrior", image: "images/items/epees-winter-warrior.webp" },
      { nom: "Nœud papillon Christmas Elf", image: "images/items/noeud-pap-christmas-elf.webp" },
      { nom: "Écharpe Snow Queen", image: "images/items/echarpe-snow-queen.webp" },
    ]
  },
  {
    nom: "Lac gelé",
    x: 72.0, y: 57.1,
    energie: "10", temps: "15 min",
    objets: [
      { nom: "Mictfig", image: "images/items/mictfig.webp" },
      { nom: "Haut Yeti's Hunter", image: "images/items/yeti-s-hunter-top.webp" },  // déduit
      { nom: "Armure Yeti's Hunter", image: "images/items/yeti-s-hunter-armor.webp" },
      { nom: "Petite polaire Santa's Assistant", image: "images/items/santa-s-assistant-turtleneck.webp" },  // probable
      { nom: "Épaulière Frozen Soldier", image: "images/items/frozen-soldier-shoulder-pad.webp" },
      { nom: "Poncho chaud", image: "images/items/warm-poncho.webp" },  // probable
      { nom: "Pantalon North Savage", image: "images/items/north-savage-pants.webp" },
      { nom: "Chaussures Star Angel", image: "images/items/star-angel-shoes.webp" },
      { nom: "Chaussures Pinpipou Caretaker", image: "images/items/pinpipou-caretaker-shoes.webp" },
      { nom: "Bottes Dragon's Hunter", image: "images/items/dragon-hunter-botts.webp" },
      { nom: "Bracelets Snowball Lady", image: "images/items/snowball-lady-bracelets.webp" },
      { nom: "Verre de pétillant", image: "images/items/glass-of-bubbly.webp" },  // probable
      { nom: "Brosse Pinpipou Caretaker", image: "images/items/pinpipou-caretaker-brush.webp" },
      { nom: "Cristaux bras Snow Queen", image: "images/items/snow-queen-arm-crystals.webp" },
      { nom: "Gants North Savage", image: "images/items/north-savage-gloves.webp" },  // déduit
      { nom: "Couronne Gift Bringer", image: "images/items/gift-bringer-crown.webp" },
      { nom: "Barbe du Père Noël", image: "images/items/santa-claus-beard.webp" },  // probable
      { nom: "Veste Glassy Light Queen", image: "images/items/veste-glassy-light-queen.webp" },
      { nom: "Chapeau Pinpipou Caretaker", image: "images/items/chapeau-pinpipou-caretaker.webp" },
    ]
  },
  {
    nom: "Écurie des rennes",
    x: 85.5, y: 54.7,
    energie: "10", temps: "15 min",
    objets: [
      { nom: "Fourrure Queen of the North", image: "images/items/queen-of-the-north-fur.webp" },
      { nom: "Robe Courte Snowball Lady", image: "images/items/snowball-lady-dress.webp" },  // probable
      { nom: "Cape Feral Nomad", image: "images/items/feral-nomad-cape.webp" },
      { nom: "Bracelets de jambe Feral Nomad", image: "images/items/feral-nomad-leg-bands.webp" },
      { nom: "Encens Gift Bringer", image: "images/items/gift-bringer-incense.webp" },
      { nom: "Barrette Matryoshka Princess", image: "images/items/matryoshka-princess-barrette.webp" },
      { nom: "Lunettes Disco Ice Skater", image: "images/items/disco-ice-skater-glasses.webp" },
      { nom: "Joues roses", image: "images/items/red-cheeks.webp" },  // probable
      { nom: "Corset à motifs", image: "images/items/patterned-corset.webp" },  // probable
      { nom: "Bracelets Snowball Lady", image: "images/items/bracelets-snowball-lady.webp" },
    ]
  },
  {
    nom: "Île du Grunch",
    x: 85.5, y: 89.3,
    energie: "10", temps: "15 min",
    objets: [
      { nom: "Larmes de Snégourotchka", image: "images/items/larmes-de-sneg.webp" },
      { nom: "Sablé de Noël", image: "images/items/sable-de-noel.webp" },
      { nom: "Gwendoline", image: "images/items/gwendoline.webp" },
      { nom: "Cristaux Frosted Whisper", image: "images/items/frosted-whisper-crystals.webp" },
      { nom: "Haut Crylasm", image: "images/items/crylasm-sweater.webp" },  // probable
      { nom: "Haut North Savage", image: "images/items/north-savage-top.webp" },
      { nom: "Robe Frosted Whisper", image: "images/items/frosted-whisper-dress.webp" },
      { nom: "Robe Disco Ice Skater", image: "images/items/disco-ice-skater-dress.webp" },
      { nom: "Robe Matryoshka Princess", image: "images/items/matryoshka-princess-dress.webp" },  // déduit
      { nom: "Haut Queen of the North", image: "images/items/queen-of-the-north-top.webp" },  // déduit
      { nom: "Veste Matryoshka Princess", image: "images/items/matryoshka-princess-jacket.webp" },
      { nom: "Jupe Feral Nomad", image: "images/items/feral-nomad-skirt.webp" },
      { nom: "Collants Candy Lady", image: "images/items/candy-lady-tights.webp" },
      { nom: "Bâton de marche Festive Pilgrim", image: "images/items/festive-pilgrim-handstaff.webp" },
      { nom: "Bracelets Shiny Lady", image: "images/items/shiny-lady-bracelets.webp" },
      { nom: "Bracelets en fourrure", image: "images/items/furry-bracelets.webp" },  // probable
      { nom: "Chaussettes Pinpipou Caretaker", image: "images/items/chaussettes-pinpipou.webp" },
      { nom: "Devanture de la fabrique", image: "images/items/toy-factory-facade.webp" },  // À VÉRIFIER : page FR uniquement
    ]
  },
];
