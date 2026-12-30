"use strict";
/* ---------- Language ---------- */
const LANG = (document.documentElement.lang || "en").slice(0, 2);
const FR = {
  // Tiles
  "Open pit": "Fosse à ciel ouvert",
  "Tailings": "Résidus miniers",
  "Bare ground": "Sol nu",
  "Stabilised soil": "Sol stabilisé",
  "Young bush": "Jeune brousse",
  "Bushveld": "Bushveld",
  "Protected park": "Parc protégé",
  "Wetland": "Zone humide",
  "River": "Rivière",
  "Village": "Village",
  "Cool village": "Village frais",
  "Local processing plant": "Usine de transformation locale",
  // Cards
  "Listen first": "D'abord écouter",
  "Hold a community meeting in a village.": "Tenir une réunion avec les habitants d'un village.",
  "Nature: a termite colony builds without a boss; each part responds to its neighbours. Ubuntu: I am because we are. Decisions about the land start with the people who live on it.":
    "Nature : une colonie de termites construit sans chef ; chacun répond à ses voisins. Ubuntu : je suis parce que nous sommes. Les décisions sur la terre commencent avec les personnes qui y vivent.",
  "Pioneer grasses": "Herbes pionnières",
  "Tailings or bare ground becomes stabilised soil.": "Des résidus ou un sol nu deviennent un sol stabilisé.",
  "Nature: after a disturbance, hardy pioneer plants arrive first. Their roots hold the soil and build it up, so that other species can follow.":
    "Nature : après une perturbation, des plantes pionnières robustes arrivent les premières. Leurs racines retiennent le sol et le construisent, pour que d'autres espèces puissent suivre.",
  "Nurse plants": "Plantes nourrices",
  "Stabilised soil becomes young bush.": "Le sol stabilisé devient une jeune brousse.",
  "Nature: in dry places, seedlings grow best in the shade of an older shrub, which keeps them cool and moist. Help comes before competition.":
    "Nature : dans les milieux secs, les jeunes plants poussent mieux à l'ombre d'un arbuste plus âgé, qui les garde au frais et à l'humidité. L'entraide passe avant la compétition.",
  "Fungal network": "Réseau de champignons",
  "Grow this square and its neighbours by one step.": "Fait avancer cette case et ses voisines d'une étape.",
  "Nature: underground fungal networks link roots and share water and nutrients between plants. No single owner, many connections.":
    "Nature : sous terre, les réseaux de champignons relient les racines et partagent l'eau et les nutriments entre les plantes. Aucun propriétaire, beaucoup de liens.",
  "Perches for birds": "Perchoirs à oiseaux",
  "Birds drop seeds here and nearby over the next seasons.": "Les oiseaux déposent des graines ici et autour pendant les saisons suivantes.",
  "Nature: birds carry seeds in their gut and drop them where they perch. A single perch can start an island of new plants.":
    "Nature : les oiseaux transportent des graines dans leur intestin et les déposent là où ils se perchent. Un seul perchoir peut lancer un îlot de nouvelles plantes.",
  "Wetland filter": "Filtre de zone humide",
  "A pit or river square becomes a wetland that cleans water.": "Une case de fosse ou de rivière devient une zone humide qui nettoie l'eau.",
  "Nature: wetland plants and microbes slow water down and trap metals and sediment. A flooded pit can become a filter instead of a scar.":
    "Nature : les plantes et les microbes des zones humides ralentissent l'eau et piègent les métaux et les sédiments. Une fosse inondée peut devenir un filtre plutôt qu'une cicatrice.",
  "Cool like a termite mound": "Frais comme une termitière",
  "Village homes keep cool with airflow, not machines.": "Les maisons du village restent fraîches grâce à la circulation de l'air, sans machines.",
  "Nature: termite mounds stay cool through air channels that use the wind and the sun's heat. Buildings in Africa have used the same idea.":
    "Nature : les termitières restent fraîches grâce à des conduits d'air qui utilisent le vent et la chaleur du soleil. Des bâtiments en Afrique ont repris la même idée.",
  "Open the archive": "Ouvrir les archives",
  "Record what works, openly, on the community's terms.": "Consigner ce qui marche, ouvertement, selon les règles de la communauté.",
  "Knowledge that is kept open and credited to the people who made it can be reused by the next village, the next country, the next generation.":
    "Un savoir conservé ouvertement et attribué à celles et ceux qui l'ont produit peut servir au prochain village, au prochain pays, à la prochaine génération.",
  "Local knowledge": "Savoirs locaux",
  "Elders' native species: two steps of growth at once.": "Les espèces locales des anciens : deux étapes de croissance d'un coup.",
  "People who have lived with this land for generations know which native plants hold the soil, feed people and heal. Restoration that ignores them is slower.":
    "Les personnes qui vivent avec cette terre depuis des générations savent quelles plantes locales retiennent le sol, nourrissent et soignent. Une restauration qui les ignore est plus lente.",
  "Export raw ore": "Exporter le minerai brut",
  "Sell the ore unprocessed: quick money.": "Vendre le minerai sans le transformer : de l'argent rapide.",
  "Raw ore earns once. Most of the jobs and skills of processing then grow somewhere else. In an ecosystem nothing leaves without feeding the next link first, and both ends of the chain are healthier for it.":
    "Le minerai brut ne rapporte qu'une fois. La plupart des emplois et des compétences de la transformation se développent alors ailleurs. Dans un écosystème, rien ne part sans nourrir d'abord le maillon suivant, et les deux bouts de la chaîne s'en portent mieux.",
  "Build local processing": "Transformer sur place",
  "Next to a village: turn raw materials into products here.": "À côté d'un village : transformer les matières premières en produits ici.",
  "In nature, energy passes through many local links of a food web before it leaves. Processing at home (copper, cement, food) keeps jobs, skills and value nearby.":
    "Dans la nature, l'énergie passe par de nombreux maillons locaux d'un réseau alimentaire avant de partir. Transformer sur place (cuivre, ciment, alimentation) garde les emplois, les compétences et la valeur à proximité.",
  "Community share": "Part communautaire",
  "The community owns part of the plant and has a say.": "La communauté possède une part de l'usine et a son mot à dire.",
  "Ubuntu in business: the people who live with a plant share its profits and decide with its owners how it runs. Investors gain a stable partner, so it lasts.":
    "Ubuntu dans les affaires : les personnes qui vivent à côté d'une usine partagent ses bénéfices et décident avec ses propriétaires de son fonctionnement. Les investisseurs y gagnent un partenaire stable, et cela dure.",
  "Trade across Africa": "Commercer à travers l'Afrique",
  "Sell local products across Africa and to the world.": "Vendre les produits locaux à travers l'Afrique et dans le monde.",
  "Like seed swapped between neighbouring farms, trade lets each place specialise and still share. Buyers near and far get a steady partner; the region keeps the skills.":
    "Comme les semences échangées entre fermes voisines, le commerce permet à chaque lieu de se spécialiser tout en partageant. Les acheteurs proches et lointains gagnent un partenaire fiable ; la région garde les compétences.",
  // Regions
  "Limpopo, South Africa": "Limpopo, Afrique du Sud",
  "The copper mine by the park": "La mine de cuivre près du parc",
  "A copper mine on the edge of a national park. Tailings, an open pit and a river that runs through it all. Inspired by the Palabora area, where the game's author oversaw mine environmental work from 1997 to 2002.":
    "Une mine de cuivre en bordure d'un parc national. Des résidus, une fosse à ciel ouvert et une rivière qui traverse le tout. Inspiré de la région de Palabora, où l'autrice du jeu a assuré le suivi environnemental minier de 1997 à 2002.",
  "Zambia and DR Congo": "Zambie et RD Congo",
  "The Copperbelt": "La Copperbelt",
  "Copper and cobalt for the world's batteries. Several pits, wide tailings and towns that grew around the mines. How can the people who live with the ground and the people who use the metal both benefit?":
    "Du cuivre et du cobalt pour les batteries du monde entier. Plusieurs fosses, de vastes résidus et des villes qui ont grandi autour des mines. Comment les habitants du territoire et ceux qui utilisent le métal peuvent-ils y gagner tous les deux ?",
  "Sahel": "Sahel",
  "Regreening the drylands": "Reverdir les terres sèches",
  "No mine here, but land worn bare by drought and overuse. Farmers across the Sahel have regreened land by protecting the trees that grow back on their own.":
    "Pas de mine ici, mais une terre mise à nu par la sécheresse et la surexploitation. Dans tout le Sahel, des agriculteurs ont reverdi leurs terres en protégeant les arbres qui repoussent d'eux-mêmes.",
  "Anywhere in the world": "N'importe où dans le monde",
  "Your place: the old quarry": "Chez vous : la vieille carrière",
  "An abandoned quarry next to a town, the kind found on every continent. Use what you learnt in Africa at home.":
    "Une carrière abandonnée à côté d'une ville, comme il en existe sur tous les continents. Appliquez chez vous ce que vous avez appris en Afrique.",
  // Seasons
  "Summer": "Été", "Autumn": "Automne", "Winter": "Hiver", "Spring": "Printemps",
  // Log messages
  "{name}: twelve seasons begin. Listen before you act.": "{name} : douze saisons commencent. Écoutez avant d'agir.",
  "You acted on the land without asking. Trust falls.": "Vous avez agi sur la terre sans demander. La confiance baisse.",
  "The village meets. People share what they know about the land.": "Le village se réunit. Chacun partage ce qu'il sait de la terre.",
  "Pioneer grasses take hold.": "Les herbes pionnières s'installent.",
  "Seedlings grow in the shade of nurse plants.": "Les jeunes plants poussent à l'ombre des plantes nourrices.",
  "A fungal network links the roots around this square.": "Un réseau de champignons relie les racines autour de cette case.",
  "Perches are up. Birds will bring seeds.": "Les perchoirs sont installés. Les oiseaux apporteront des graines.",
  "The pit fills and becomes a wetland.": "La fosse se remplit et devient une zone humide.",
  "A wetland now filters the river.": "Une zone humide filtre désormais la rivière.",
  "Homes stay cool with airflow, like a termite mound.": "Les maisons restent fraîches grâce à l'air, comme une termitière.",
  "What works is recorded openly, credited to the community.": "Ce qui marche est consigné ouvertement, au nom de la communauté.",
  "Elders' native species take root fast.": "Les espèces locales des anciens s'enracinent vite.",
  "Raw ore leaves on trucks. Quick money; the value is added elsewhere.": "Le minerai brut part en camion. De l'argent rapide ; la valeur est ajoutée ailleurs.",
  "A local processing plant opens. Jobs stay here.": "Une usine de transformation locale ouvre. Les emplois restent ici.",
  "The community now owns a share of the plant.": "La communauté possède désormais une part de l'usine.",
  "Local products sell across Africa.": "Les produits locaux se vendent à travers l'Afrique.",
  "No one has asked the villages for a long time. Trust falls.": "Personne n'a consulté les villages depuis longtemps. La confiance baisse.",
  // Events
  "Drought": "Sécheresse",
  "The rains fail this season.": "Les pluies manquent cette saison.",
  "Carry on": "Continuer",
  "Drought: {n} young bush squares die back. Fungal networks protect the others.": "Sécheresse : {n} cases de jeune brousse dépérissent. Les réseaux de champignons protègent les autres.",
  "Drought: the young bush holds on.": "Sécheresse : la jeune brousse tient bon.",
  "Heavy rain": "Fortes pluies",
  "A storm washes over the land.": "Un orage s'abat sur la terre.",
  "Heavy rain washes tailings into the river. A wetland would have caught it.": "Les fortes pluies emportent des résidus dans la rivière. Une zone humide les aurait retenus.",
  "Heavy rain: the land soaks it up.": "Fortes pluies : la terre les absorbe.",
  "A fast fix from a partner company": "Une solution rapide d'une entreprise partenaire",
  "An engineering company offers to cover the worst ground with concrete and gravel. It is fast and brings money for extra work, but no one here has been asked yet.":
    "Une entreprise d'ingénierie propose de couvrir les pires terrains de béton et de gravier. C'est rapide et cela finance du travail en plus, mais personne ici n'a encore été consulté.",
  "Accept the fast fix as it is": "Accepter la solution rapide telle quelle",
  "You accept. Two extra actions next season, but the community feels left out.": "Vous acceptez. Deux actions de plus la saison prochaine, mais la communauté se sent mise à l'écart.",
  "Plan it together with the community": "La planifier avec la communauté",
  "The company and the community plan it together: living land where people want it, a cap only on the worst tailings. One extra action next season, and trust grows.":
    "L'entreprise et la communauté la planifient ensemble : de la terre vivante là où les habitants la veulent, une couverture seulement sur les pires résidus. Une action de plus la saison prochaine, et la confiance grandit.",
  "Young volunteers": "Jeunes bénévoles",
  "Students from the local school want to help plant.": "Des élèves de l'école voisine veulent aider à planter.",
  "Welcome them": "Les accueillir",
  "The volunteers come back next season: one extra action.": "Les bénévoles reviennent la saison prochaine : une action de plus.",
  "Trust is too low: families keep the students at home.": "La confiance est trop faible : les familles gardent les élèves à la maison.",
  "A research partnership on seeds": "Un partenariat de recherche sur les semences",
  "A research laboratory in another country would like to work with the elders' knowledge of native seeds.": "Un laboratoire de recherche d'un autre pays aimerait travailler avec les savoirs des anciens sur les semences locales.",
  "Hand it over, with no agreement": "Tout transmettre, sans accord",
  "The knowledge leaves with no credit and no agreement. The elders feel used, and both sides lose a partner.": "Le savoir part sans attribution ni accord. Les anciens se sentent utilisés, et chaque partie perd un partenaire.",
  "Agree a partnership: consent, credit, shared benefits": "Conclure un partenariat : consentement, attribution, bénéfices partagés",
  "A fair agreement: the lab's research improves, the elders are credited and the community gets access to the results. Both sides gain.": "Un accord équitable : la recherche du laboratoire progresse, les anciens sont cités et la communauté a accès aux résultats. Les deux parties y gagnent.",
  "Metal prices rise": "Les prix des métaux montent",
  "A company wants to reopen part of the old pit.": "Une entreprise veut rouvrir une partie de l'ancienne fosse.",
  "Let them dig, no conditions": "La laisser creuser, sans conditions",
  "A restored square is dug up again. Some money, less land.": "Une case restaurée est de nouveau creusée. Un peu d'argent, moins de terre.",
  "Negotiate, with the community at the table": "Négocier, avec la communauté à la table",
  "A deal for both sides: the company mines a smaller area, puts restoration funds first and keeps away from the river.": "Un accord pour les deux parties : l'entreprise exploite une zone plus petite, provisionne d'abord la restauration et se tient à l'écart de la rivière.",
  "A long supply contract": "Un long contrat d'approvisionnement",
  "A buyer overseas needs a steady supply and offers to take all your raw ore for four seasons, at a fixed price, paid now. As offered, you could not build any processing at home while it runs.":
    "Un acheteur à l'étranger a besoin d'un approvisionnement régulier et propose de prendre tout votre minerai brut pendant quatre saisons, à prix fixe, payé tout de suite. Tel qu'il est proposé, ce contrat vous empêcherait de construire toute transformation sur place pendant sa durée.",
  "Sign as offered": "Signer tel quel",
  "Contract signed: money now, no local processing for four seasons.": "Contrat signé : de l'argent tout de suite, pas de transformation locale pendant quatre saisons.",
  "Negotiate: part raw, part processed here": "Négocier : une part brute, une part transformée ici",
  "A deal both sides can live with: the buyer gets a steady supply, the region keeps the right to process part of the ore at home.": "Un accord acceptable pour les deux parties : l'acheteur obtient un approvisionnement régulier, la région garde le droit de transformer une partie du minerai sur place.",
  // Locks
  "Unlocks at {n} shared knowledge.": "Débloqué à {n} de savoirs partagés.",
  "Needs a local processing plant first.": "Il faut d'abord une usine de transformation locale.",
  "Once a season.": "Une fois par saison.",
  "Blocked by the export contract until season {n}.": "Bloqué par le contrat d'export jusqu'à la saison {n}.",
  // Verdicts
  "Healed together, and richer. The land is alive, the water is clean, the value stays at home, and people trust what was done with them. This is Ubuntu at work.":
    "Guérie ensemble, et plus riche. La terre est vivante, l'eau est propre, la valeur reste sur place et les habitants ont confiance dans ce qui a été fait avec eux. C'est Ubuntu en action.",
  "Healed together. The land is alive and the people trust what was done with them. Next time, keep more of the value at home.":
    "Guérie ensemble. La terre est vivante et les habitants ont confiance dans ce qui a été fait avec eux. La prochaine fois, gardez davantage de valeur sur place.",
  "The river paid the price. Tailings and plants next to the water need wetlands to clean it. Land, people and money all depend on clean water.":
    "La rivière a payé le prix. Les résidus et les usines au bord de l'eau ont besoin de zones humides pour la nettoyer. La terre, les habitants et l'argent dépendent tous d'une eau propre.",
  "Green, but not shared. The land grew back, but people feel it was done to them, not with them. Will it last?":
    "Verte, mais pas partagée. La terre a repoussé, mais les habitants ont le sentiment que cela s'est fait sans eux. Est-ce que cela va durer ?",
  "Rich, but for whom? Money came in, but people were not part of the decisions. Try community shares and listening first.":
    "Riche, mais pour qui ? L'argent est arrivé, mais les habitants n'ont pas pris part aux décisions. Essayez les parts communautaires et l'écoute d'abord.",
  "A strong community, a land still healing. The trust you built is the base for the next twelve seasons.":
    "Une communauté solide, une terre encore en convalescence. La confiance que vous avez bâtie est la base des douze prochaines saisons.",
  "Still a wounded place. Try listening first, and let nature's strategies work together.":
    "Un lieu encore blessé. Essayez d'écouter d'abord, et laissez les stratégies de la nature agir ensemble.",
  // Report
  "Twelve seasons later: your report": "Douze saisons plus tard : votre bilan",
  "Play this landscape again": "Rejouer ce paysage",
  "Try another landscape": "Essayer un autre paysage",
  "Ground Truth report - {name} - {date}": "Bilan Ground Truth - {name} - {date}",
  "Copied": "Copié",
  "Select the text to copy it": "Sélectionnez le texte pour le copier",
  "Land health": "Santé de la terre",
  "Clean water": "Eau propre",
  "Community trust": "Confiance de la communauté",
  "Shared knowledge": "Savoirs partagés",
  "Local wealth": "Richesse locale",
  "Young bush and bushveld": "Jeune brousse et bushveld",
  "square": "case", "squares": "cases",
  "No strategies played.": "Aucune stratégie jouée.",
  "{a} of your {b} changes to the land had the community's consent.": "{a} de vos {b} changements sur la terre ont eu le consentement de la communauté.",
  "You made no changes to the land.": "Vous n'avez pas modifié la terre.",
  "Your choices": "Vos choix",
  "Season {n}, {title}: {label}": "Saison {n}, {title} : {label}",
  "Heal more land: pioneer grasses on tailings, then nurse plants, and a fungal network to spread growth.": "Soignez plus de terre : des herbes pionnières sur les résidus, puis des plantes nourrices, et un réseau de champignons pour étendre la croissance.",
  "Clean the water: turn a pit or river square into a wetland, early, before the rains.": "Nettoyez l'eau : transformez tôt une case de fosse ou de rivière en zone humide, avant les pluies.",
  "Listen first, and every other season: changes made with consent build trust, changes without it cost trust.": "Écoutez d'abord, et une saison sur deux : les changements faits avec consentement créent de la confiance, ceux faits sans en coûtent.",
  "Keep the value at home: build local processing next to a village, give the community a share, then trade across Africa.": "Gardez la valeur sur place : transformez à côté d'un village, donnez une part à la communauté, puis commercez à travers l'Afrique.",
  "Share knowledge: meetings and an open archive unlock the elders' local knowledge at 30.": "Partagez les savoirs : les réunions et des archives ouvertes débloquent les savoirs locaux des anciens à 30.",
  "Next time": "La prochaine fois",
  "You met every goal. Try another landscape and see if it still works there.": "Vous avez atteint tous les objectifs. Essayez un autre paysage et voyez si cela marche encore.",
  "Score: {n}": "Score : {n}",
  " out of 100, the average of the five measures (your best here: {b}).": " sur 100, la moyenne des cinq mesures (votre meilleur score ici : {b}).",
  "Where you started, and where you ended": "D'où vous êtes parti, et où vous êtes arrivé",
  "Start": "Départ", "End": "Arrivée", "Change": "Évolution", "Goal": "Objectif",
  "The land": "La terre",
  "What you did": "Ce que vous avez fait",
  "Ground Truth, a free game by Linda Angulo Lopez:": "Ground Truth, un jeu gratuit de Linda Angulo Lopez :",
  "Save as PDF": "Enregistrer en PDF",
  "Copy the report": "Copier le bilan",
  // Board
  "fungal network": "réseau de champignons",
  "bird perches": "perchoirs à oiseaux",
  "community-owned": "propriété communautaire",
  "Season {n} of {m} · {season}, year {y}": "Saison {n} sur {m} · {season}, année {y}",
  "Actions left this season: {n}": "Actions restantes cette saison : {n}",
  " · community consent: yes": " · consentement de la communauté : oui",
  " · community consent: not yet, listen first": " · consentement de la communauté : pas encore, écoutez d'abord",
  "action": "action", "actions": "actions",
  "Season {n}": "Saison {n}",
  "Now click a square outlined in gold.": "Cliquez maintenant sur une case entourée d'or.",
  "Pick a strategy first, then click a highlighted square.": "Choisissez d'abord une stratégie, puis cliquez sur une case mise en évidence.",
  "End the season": "Terminer la saison",
  "End the game and see my report": "Terminer la partie et voir mon bilan",
  "Your report so far: season {n} of {m}": "Votre bilan à ce stade : saison {n} sur {m}",
  "Back to the game": "Retour au jeu",
  "For the seasons left": "Pour les saisons qui restent",
  "After 12 seasons": "Après 12 saisons",
  "Now, season {n}": "Maintenant, saison {n}",
  " out of 100, the average of the five measures.": " sur 100, la moyenne des cinq mesures.",
  "Before and after": "Avant et après",
  "Before: season 1": "Avant : saison 1",
  "Now": "Maintenant",
  "Your best score: {n}": "Votre meilleur score : {n}",
  "See an example tender": "Voir un exemple d'appel d'offres",
  "From the game to real work: each link opens an invented tender in Tender Desk, a free app that helps you answer it. Your game stays open here.": "Du jeu au travail réel : chaque lien ouvre un appel d'offres inventé dans Tender Desk, une application gratuite qui vous aide à y répondre. Votre partie reste ouverte ici.",
  "A whole mine site in one tender": "Tout un site minier dans un seul appel d'offres",
  "The translations of these tenders were made with AI and nobody has checked them yet.": "Les traductions de ces appels d'offres ont été faites avec l'IA, et personne ne les a encore vérifiées.",
  "Can you help?": "Pouvez-vous aider ?",
  "All five measures at once:": "Les cinq mesures à la fois :",
  "Now try it for real: answer an example tender in Tender Desk.": "Passez à la pratique : répondez à un exemple d'appel d'offres dans Tender Desk."
};
function tr(s, vars) {
  let out = (LANG === "fr" && FR[s]) || (typeof GAME_TEXT !== "undefined" && GAME_TEXT[LANG] && GAME_TEXT[LANG][s]) || s;
  if (vars) for (const k in vars) out = out.split("{" + k + "}").join(vars[k]);
  return out;
}


/* ---------- Tiles ---------- */
const TILES = {
  P: { name: tr("Open pit"), icon: "⛏️", score: 0 },
  T: { name: tr("Tailings"), icon: "🟫", score: 0 },
  B: { name: tr("Bare ground"), icon: "🟤", score: 1 },
  S: { name: tr("Stabilised soil"), icon: "🌱", score: 2 },
  Y: { name: tr("Young bush"), icon: "🌿", score: 3 },
  F: { name: "Bushveld", icon: "🌳", score: 4 },
  K: { name: tr("Protected park"), icon: "🦒", score: 4 },
  W: { name: tr("Wetland"), icon: "🪷", score: 4 },
  R: { name: tr("River"), icon: "💧", score: null },
  V: { name: "Village", icon: "🏘️", score: null },
  C: { name: tr("Cool village"), icon: "🏡", score: null },
  L: { name: tr("Local processing plant"), icon: "🏭", score: null }
};

/* ---------- Strategies (each one a lesson from nature) ---------- */
const CARDS = [
  { id: "listen", name: tr("Listen first"), cost: 1, on: ["V", "C"],
    what: tr("Hold a community meeting in a village."),
    lesson: tr("Nature: a termite colony builds without a boss; each part responds to its neighbours. Ubuntu: I am because we are. Decisions about the land start with the people who live on it.") },
  { id: "pioneer", name: tr("Pioneer grasses"), cost: 1, on: ["T", "B"],
    what: tr("Tailings or bare ground becomes stabilised soil."),
    lesson: tr("Nature: after a disturbance, hardy pioneer plants arrive first. Their roots hold the soil and build it up, so that other species can follow.") },
  { id: "nurse", name: tr("Nurse plants"), cost: 1, on: ["S"],
    what: tr("Stabilised soil becomes young bush."),
    lesson: tr("Nature: in dry places, seedlings grow best in the shade of an older shrub, which keeps them cool and moist. Help comes before competition.") },
  { id: "fungi", name: tr("Fungal network"), cost: 2, on: ["S", "Y", "B"],
    what: tr("Grow this square and its neighbours by one step."),
    lesson: tr("Nature: underground fungal networks link roots and share water and nutrients between plants. No single owner, many connections.") },
  { id: "birds", name: tr("Perches for birds"), cost: 1, on: ["B", "S"],
    what: tr("Birds drop seeds here and nearby over the next seasons."),
    lesson: tr("Nature: birds carry seeds in their gut and drop them where they perch. A single perch can start an island of new plants.") },
  { id: "wetland", name: tr("Wetland filter"), cost: 2, on: ["P", "R"],
    what: tr("A pit or river square becomes a wetland that cleans water."),
    lesson: tr("Nature: wetland plants and microbes slow water down and trap metals and sediment. A flooded pit can become a filter instead of a scar.") },
  { id: "mound", name: tr("Cool like a termite mound"), cost: 2, on: ["V"],
    what: tr("Village homes keep cool with airflow, not machines."),
    lesson: tr("Nature: termite mounds stay cool through air channels that use the wind and the sun's heat. Buildings in Africa have used the same idea.") },
  { id: "archive", name: tr("Open the archive"), cost: 1, on: "any",
    what: tr("Record what works, openly, on the community's terms."),
    lesson: tr("Knowledge that is kept open and credited to the people who made it can be reused by the next village, the next country, the next generation.") },
  { id: "local", name: tr("Local knowledge"), cost: 1, on: ["T", "B", "S"], unlockKnow: 30,
    what: tr("Elders' native species: two steps of growth at once."),
    lesson: tr("People who have lived with this land for generations know which native plants hold the soil, feed people and heal. Restoration that ignores them is slower.") },
  { id: "export", name: tr("Export raw ore"), cost: 1, on: ["P"],
    what: tr("Sell the ore unprocessed: quick money."),
    lesson: tr("Raw ore earns once. Most of the jobs and skills of processing then grow somewhere else. In an ecosystem nothing leaves without feeding the next link first, and both ends of the chain are healthier for it.") },
  { id: "plant", name: tr("Build local processing"), cost: 2, on: ["B", "S"], nearVillage: true,
    what: tr("Next to a village: turn raw materials into products here."),
    lesson: tr("In nature, energy passes through many local links of a food web before it leaves. Processing at home (copper, cement, food) keeps jobs, skills and value nearby.") },
  { id: "stake", name: tr("Community share"), cost: 1, on: ["L"],
    what: tr("The community owns part of the plant and has a say."),
    lesson: tr("Ubuntu in business: the people who live with a plant share its profits and decide with its owners how it runs. Investors gain a stable partner, so it lasts.") },
  { id: "trade", name: tr("Trade across Africa"), cost: 1, on: "any", needsPlant: true,
    what: tr("Sell local products across Africa and to the world."),
    lesson: tr("Like seed swapped between neighbouring farms, trade lets each place specialise and still share. Buyers near and far get a steady partner; the region keeps the skills.") }
];

/* ---------- Landscapes ---------- */
const REGIONS = [
  { id: "palabora", where: tr("Limpopo, South Africa"), name: tr("The copper mine by the park"),
    blurb: tr("A copper mine on the edge of a national park. Tailings, an open pit and a river that runs through it all. Inspired by the Palabora area, where the game's author oversaw mine environmental work from 1997 to 2002."),
    map: ["KKKKFBBBVV","KKKFBTTBBV","KKFBTPPTBB","RRRBTPPTBB","BBRRRBTBFB","VBBFBRRRRR","VVBBFBFBBF"],
    events: ["drought","rain","offer","youth","lab","price","contract"] },
  { id: "copperbelt", where: tr("Zambia and DR Congo"), name: tr("The Copperbelt"),
    blurb: tr("Copper and cobalt for the world's batteries. Several pits, wide tailings and towns that grew around the mines. How can the people who live with the ground and the people who use the metal both benefit?"),
    map: ["FBTTPBBVVB","BTTPPTBBVB","RRRTTTBRRR","BBRRRRRRBF","VBBTPPTBBF","VVBTTTBBFF","BBBBFBBFFF"],
    events: ["drought","rain","offer","youth","lab","price","contract"] },
  { id: "sahel", where: tr("Sahel"), name: tr("Regreening the drylands"),
    blurb: tr("No mine here, but land worn bare by drought and overuse. Farmers across the Sahel have regreened land by protecting the trees that grow back on their own."),
    map: ["BBBBVBBBBB","BBFBBBBSBB","BBBBRRRBBB","VBBRRBRRBV","BBSBBBBBFB","BBBBBBVBBB","BFBBBSBBBB"],
    events: ["drought","drought","offer","youth","lab","rain"] },
  { id: "world", where: tr("Anywhere in the world"), name: tr("Your place: the old quarry"),
    blurb: tr("An abandoned quarry next to a town, the kind found on every continent. Use what you learnt in Africa at home."),
    map: ["FFBBBBVVVV","FBBPPBBBVV","BBPPPPBBBB","RRBPPBBTTB","BRRRBBBTBB","BBBRRRRRRR","FFBBBFFBBV"],
    events: ["drought","rain","offer","youth","lab","price","contract"] }
];

const SEASONS = ["Summer", "Autumn", "Winter", "Spring"];
const MAX_SEASON = 12;

/* ---------- State ---------- */
let S = null;
const $ = id => document.getElementById(id);
const rnd = () => Math.random();

function newGame(region) {
  const grid = region.map.map(row => row.split("").map(t => ({ t, birds: 0, fungi: false })));
  S = { region, grid, rows: grid.length, cols: grid[0].length, season: 1,
        water: 55, trust: 50, know: 10, wealth: 20, points: 3, bonusNext: 0, noBuildUntil: 0,
        lastListen: -99, villagesHeard: new Set(), selected: null, log: [] };
  S.water = clamp(S.water - 3 * countTailingsByRiver());
  S.played = {}; S.withConsent = 0; S.withoutConsent = 0; S.choices = [];
  S.start = { grid: grid.map(row => row.map(x => x.t)), land: landHealth(), water: S.water, trust: S.trust, know: S.know, wealth: S.wealth, tiles: tileCounts() };
  $("start").hidden = true; $("play").hidden = false;
  $("regionName").textContent = region.name;
  addLog(tr("{name}: twelve seasons begin. Listen before you act.", { name: region.name }));
  render();
}

function clamp(v) { return Math.max(0, Math.min(100, Math.round(v))); }
function tile(r, c) { return S.grid[r] && S.grid[r][c]; }
function neighbours(r, c) {
  const out = [];
  for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) { const n = tile(r+dr, c+dc); if (n) out.push([r+dr, c+dc, n]); }
  return out;
}
function tileCounts() {
  const n = {}; for (const row of S.grid) for (const x of row) n[x.t] = (n[x.t] || 0) + 1; return n;
}
function landHealth() {
  let sum = 0, max = 0;
  for (const row of S.grid) for (const x of row) { const sc = TILES[x.t].score; if (sc !== null) { sum += sc; max += 4; } }
  return clamp(100 * sum / max);
}
function countTailingsByRiver() {
  let n = 0;
  S.grid.forEach((row, r) => row.forEach((x, c) => { if (x.t === "T" && neighbours(r, c).some(([,,y]) => y.t === "R")) n++; }));
  return n;
}
function count(t) { let n = 0; for (const row of S.grid) for (const x of row) if (x.t === t) n++; return n; }
function grow(x, steps = 1) {
  const order = ["T", "B", "S", "Y", "F"];
  for (let i = 0; i < steps; i++) { const k = order.indexOf(x.t); if (k >= 0 && k < order.length - 1) x.t = order[k + 1]; }
}
function consented() { return S.season - S.lastListen <= 2; }
function cardUnlocked(card) {
  if (card.unlockKnow && S.know < card.unlockKnow) return false;
  if (card.needsPlant && count("L") === 0) return false;
  if (card.id === "plant" && S.season < S.noBuildUntil) return false;
  if (card.id === "trade" && S.traded === S.season) return false;
  if (card.id === "archive" && S.archived === S.season) return false;
  return true;
}
function lockReason(card) {
  if (card.unlockKnow && S.know < card.unlockKnow) return tr("Unlocks at {n} shared knowledge.", { n: card.unlockKnow });
  if (card.needsPlant && count("L") === 0) return tr("Needs a local processing plant first.");
  if (card.id === "trade" || card.id === "archive") return tr("Once a season.");
  return tr("Blocked by the export contract until season {n}.", { n: S.noBuildUntil });
}
function canApply(card, x, r, c) {
  if (card.on !== "any" && !card.on.includes(x.t)) return false;
  if (card.id === "stake" && x.stake) return false;
  if (card.nearVillage && !neighbours(r, c).some(([,,n]) => n.t === "V" || n.t === "C")) return false;
  return true;
}

/* ---------- Playing a card ---------- */
function applyCard(card, r, c) {
  const x = tile(r, c);
  if (S.points < card.cost || !canApply(card, x, r, c)) return;
  S.points -= card.cost;
  const landMove = !["listen", "archive", "mound", "export", "stake", "trade"].includes(card.id);
  S.played[card.id] = (S.played[card.id] || 0) + 1;
  if (landMove) { if (consented()) S.withConsent++; else S.withoutConsent++; }
  if (landMove) {
    if (consented()) { S.trust = clamp(S.trust + 1); }
    else { S.trust = clamp(S.trust - 5); addLog(tr("You acted on the land without asking. Trust falls.")); }
  }
  switch (card.id) {
    case "listen":
      if (S.lastListen === S.season) { S.trust = clamp(S.trust + 1); S.know = clamp(S.know + 1); }
      else { S.trust = clamp(S.trust + 5); S.know = clamp(S.know + 4); }
      S.lastListen = S.season;
      S.villagesHeard.add(r + "," + c);
      addLog(tr("The village meets. People share what they know about the land.")); break;
    case "pioneer": { const wasT = x.t === "T"; x.t = "S"; S.water = clamp(S.water + (wasT ? 2 : 1)); addLog(tr("Pioneer grasses take hold.")); break; }
    case "nurse": x.t = "Y"; addLog(tr("Seedlings grow in the shade of nurse plants.")); break;
    case "fungi":
      x.fungi = true; grow(x);
      for (const [,, n] of neighbours(r, c)) if (["B","S","Y"].includes(n.t)) { grow(n); n.fungi = true; }
      addLog(tr("A fungal network links the roots around this square.")); break;
    case "birds": x.birds = 3; addLog(tr("Perches are up. Birds will bring seeds.")); break;
    case "wetland": {
      const wasPit = x.t === "P"; x.t = "W"; S.water = clamp(S.water + (wasPit ? 10 : 6));
      addLog(wasPit ? tr("The pit fills and becomes a wetland.") : tr("A wetland now filters the river.")); break; }
    case "mound": x.t = "C"; S.trust = clamp(S.trust + 6); addLog(tr("Homes stay cool with airflow, like a termite mound.")); break;
    case "archive": S.archived = S.season; S.know = clamp(S.know + 8); S.trust = clamp(S.trust + 2); addLog(tr("What works is recorded openly, credited to the community.")); break;
    case "local": grow(x, 2); addLog(tr("Elders' native species take root fast.")); break;
    case "export": S.wealth = clamp(S.wealth + 4); S.trust = clamp(S.trust - 2); addLog(tr("Raw ore leaves on trucks. Quick money; the value is added elsewhere.")); break;
    case "plant": x.t = "L"; addLog(tr("A local processing plant opens. Jobs stay here.")); break;
    case "stake": x.stake = true; S.trust = clamp(S.trust + 6); addLog(tr("The community now owns a share of the plant.")); break;
    case "trade": S.traded = S.season; S.wealth = clamp(S.wealth + 5); S.know = clamp(S.know + 2); addLog(tr("Local products sell across Africa.")); break;
  }
  showLesson(card);
  S.selected = null;
  render();
}

/* ---------- End of season ---------- */
function endSeason() {
  // Nature works on its own
  const changes = [];
  S.grid.forEach((row, r) => row.forEach((x, c) => {
    if (x.birds > 0) {
      x.birds--;
      if (x.t === "B") x.t = "S";
      for (const [,, n] of neighbours(r, c)) if (n.t === "B" && rnd() < 0.5) n.t = "S";
    }
    if (x.t === "Y" && (x.fungi ? rnd() < 0.7 : rnd() < 0.35)) changes.push(x);
    if (x.t === "S" && neighbours(r, c).some(([,,n]) => n.t === "F" || n.t === "K") && rnd() < 0.25) changes.push(x);
  }));
  for (const x of changes) grow(x);

  // Water
  S.water = clamp(S.water - 2 * countTailingsByRiver() + 2 * count("W"));
  // Local value chain
  const hasOre = count("P") > 0;
  S.wealth = clamp(S.wealth - 3);
  S.grid.forEach((row, r) => row.forEach((x, c) => {
    if (x.t !== "L") return;
    const nb = neighbours(r, c);
    const green = nb.filter(([,,n]) => ["Y","F"].includes(n.t)).length;
    S.wealth = clamp(S.wealth + (hasOre ? 3 : 1 + green));
    if (nb.some(([,,n]) => n.t === "R") && !nb.some(([,,n]) => n.t === "W")) { S.water = clamp(S.water - 2); }
    if (x.stake) S.trust = clamp(S.trust + 1);
  }));
  // Villages not heard
  if (!consented() && S.season - S.lastListen > 3) { S.trust = clamp(S.trust - 4); addLog(tr("No one has asked the villages for a long time. Trust falls.")); }

  if (S.season >= MAX_SEASON) { render(); return finish(); }
  S.season++;
  S.points = 3 + (S.know >= 60 ? 1 : 0) + S.bonusNext; S.bonusNext = 0;
  render();
  if (rnd() < 0.75) setTimeout(randomEvent, 250);
}

/* ---------- Events ---------- */
const EVENTS = {
  drought: () => ({ title: tr("Drought"), body: tr("The rains fail this season."),
    choices: [{ label: tr("Carry on"), run: () => {
      S.water = clamp(S.water - 6);
      let lost = 0;
      for (const row of S.grid) for (const x of row) if (x.t === "Y" && !x.fungi && rnd() < 0.3) { x.t = "S"; lost++; }
      addLog(lost ? tr("Drought: {n} young bush squares die back. Fungal networks protect the others.", { n: lost }) : tr("Drought: the young bush holds on."));
    } }] }),
  rain: () => ({ title: tr("Heavy rain"), body: tr("A storm washes over the land."),
    choices: [{ label: tr("Carry on"), run: () => {
      if (count("T") > 0 && count("W") === 0) { S.water = clamp(S.water - 10); addLog(tr("Heavy rain washes tailings into the river. A wetland would have caught it.")); }
      else { S.water = clamp(S.water + 4); addLog(tr("Heavy rain: the land soaks it up.")); }
    } }] }),
  offer: () => ({ title: tr("A fast fix from a partner company"), body: tr("An engineering company offers to cover the worst ground with concrete and gravel. It is fast and brings money for extra work, but no one here has been asked yet."),
    choices: [
      { label: tr("Accept the fast fix as it is"), run: () => { S.bonusNext += 2; S.trust = clamp(S.trust - 12); addLog(tr("You accept. Two extra actions next season, but the community feels left out.")); } },
      { label: tr("Plan it together with the community"), run: () => { S.bonusNext += 1; S.trust = clamp(S.trust + 5); S.lastListen = S.season; addLog(tr("The company and the community plan it together: living land where people want it, a cap only on the worst tailings. One extra action next season, and trust grows.")); } }
    ] }),
  youth: () => ({ title: tr("Young volunteers"), body: tr("Students from the local school want to help plant."),
    choices: [{ label: tr("Welcome them"), run: () => {
      if (S.trust >= 50) { S.bonusNext += 1; addLog(tr("The volunteers come back next season: one extra action.")); }
      else { addLog(tr("Trust is too low: families keep the students at home.")); }
    } }] }),
  lab: () => ({ title: tr("A research partnership on seeds"), body: tr("A research laboratory in another country would like to work with the elders' knowledge of native seeds."),
    choices: [
      { label: tr("Hand it over, with no agreement"), run: () => { S.know = clamp(S.know - 8); S.trust = clamp(S.trust - 10); addLog(tr("The knowledge leaves with no credit and no agreement. The elders feel used, and both sides lose a partner.")); } },
      { label: tr("Agree a partnership: consent, credit, shared benefits"), run: () => { S.know = clamp(S.know + 8); S.trust = clamp(S.trust + 5); addLog(tr("A fair agreement: the lab's research improves, the elders are credited and the community gets access to the results. Both sides gain.")); } }
    ] }),
  price: () => ({ title: tr("Metal prices rise"), body: tr("A company wants to reopen part of the old pit."),
    choices: [
      { label: tr("Let them dig, no conditions"), run: () => { const sq = findTile(["S","Y","B"]); if (sq) sq.t = "P"; S.trust = clamp(S.trust - 8); S.wealth = clamp(S.wealth + 5); addLog(tr("A restored square is dug up again. Some money, less land.")); } },
      { label: tr("Negotiate, with the community at the table"), run: () => { S.trust = clamp(S.trust + 6); S.know = clamp(S.know + 3); S.wealth = clamp(S.wealth + 3); addLog(tr("A deal for both sides: the company mines a smaller area, puts restoration funds first and keeps away from the river.")); } }
    ] })
};
EVENTS.contract = () => ({ title: tr("A long supply contract"), body: tr("A buyer overseas needs a steady supply and offers to take all your raw ore for four seasons, at a fixed price, paid now. As offered, you could not build any processing at home while it runs."),
  choices: [
    { label: tr("Sign as offered"), run: () => { S.wealth = clamp(S.wealth + 10); S.trust = clamp(S.trust - 6); S.noBuildUntil = S.season + 4; addLog(tr("Contract signed: money now, no local processing for four seasons.")); } },
    { label: tr("Negotiate: part raw, part processed here"), run: () => { S.wealth = clamp(S.wealth + 5); S.trust = clamp(S.trust + 4); addLog(tr("A deal both sides can live with: the buyer gets a steady supply, the region keeps the right to process part of the ore at home.")); } }
  ] });
function findTile(types) {
  const list = []; for (const row of S.grid) for (const x of row) if (types.includes(x.t)) list.push(x);
  return list.length ? list[Math.floor(rnd() * list.length)] : null;
}
function randomEvent() {
  const key = S.region.events[Math.floor(rnd() * S.region.events.length)];
  const ev = EVENTS[key]();
  openDialog(ev.title, `<p>${ev.body}</p>`, ev.choices.map(ch => ({ label: ch.label, run: () => { S.choices.push({ season: S.season, title: ev.title, label: ch.label }); ch.run(); render(); } })));
}

/* ---------- End of game and report ---------- */
function verdictFor(land) {
  const healed = land >= 55 && S.water >= 40;
  if (healed && S.trust >= 60 && S.wealth >= 50) return tr("Healed together, and richer. The land is alive, the water is clean, the value stays at home, and people trust what was done with them. This is Ubuntu at work.");
  if (healed && S.trust >= 60) return tr("Healed together. The land is alive and the people trust what was done with them. Next time, keep more of the value at home.");
  if (S.water < 30) return tr("The river paid the price. Tailings and plants next to the water need wetlands to clean it. Land, people and money all depend on clean water.");
  if (land >= 60 && S.trust < 40) return tr("Green, but not shared. The land grew back, but people feel it was done to them, not with them. Will it last?");
  if (S.wealth >= 60 && S.trust < 40) return tr("Rich, but for whom? Money came in, but people were not part of the decisions. Try community shares and listening first.");
  if (S.trust >= 60) return tr("A strong community, a land still healing. The trust you built is the base for the next twelve seasons.");
  return tr("Still a wounded place. Try listening first, and let nature's strategies work together.");
}
function finish() { S.over = true; showReport(true); }
/* The report date in the game's language, with Latin digits as in the rest of the game. Browsers have no isiZulu dates
   (they would give their own language), so isiZulu is written out here */
const ZU_MONTHS = ["Januwari", "Februwari", "Mashi", "Ephreli", "Meyi", "Juni", "Julayi", "Agasti", "Septhemba", "Okthoba", "Novemba", "Disemba"];
function reportDate(d) {
  if (LANG === "zu") return `${d.getDate()} ${ZU_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  return d.toLocaleDateString({ en: "en-GB", fr: "fr-FR", es: "es-ES", pt: "pt-PT", ar: "ar-u-nu-latn" }[LANG] || LANG, { day: "numeric", month: "long", year: "numeric" });
}
/* The best score of each landscape. A browser can block storage, for example in a page that embeds the game:
   the game then works as usual, and the score is not kept */
function readBest(id) {
  try { return Number(localStorage.getItem("groundtruth-best-" + id)) || 0; } catch { return 0; }
}
function saveBest(id, score) {
  try { localStorage.setItem("groundtruth-best-" + id, score); } catch { /* not kept */ }
}
function showReport(final) {
  const land = landHealth();
  const total = Math.round((land + S.water + S.trust + S.know + S.wealth) / 5);
  let best = readBest(S.region.id);
  if (final) { best = Math.max(total, best); saveBest(S.region.id, best); }
  const title = final ? tr("Twelve seasons later: your report") : tr("Your report so far: season {n} of {m}", { n: S.season, m: MAX_SEASON });
  const buttons = final
    ? [{ label: tr("Play this landscape again"), run: () => newGame(S.region) }, { label: tr("Try another landscape"), run: showStart }]
    : [{ label: tr("Back to the game"), run: () => {} }];
  openDialog(title, reportHtml(land, total, best, final), buttons);
  $("dialog").classList.add("report");
  $("dialog").scrollTop = 0; $("dTitle").scrollIntoView({ block: "start" });
  const pdf = $("pdfReport");
  if (pdf) pdf.onclick = () => {
    const old = document.title;
    document.title = tr("Ground Truth report - {name} - {date}", { name: tr(S.region.name), date: new Date().toISOString().slice(0, 10) });
    document.body.classList.add("printing-report");
    window.print();
    document.body.classList.remove("printing-report");
    document.title = old;
  };
  const copy = $("copyReport");
  if (copy) copy.onclick = () => {
    const text = $("dBody").innerText;
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(
      () => { copy.textContent = tr("Copied"); }, () => { copy.textContent = tr("Select the text to copy it"); });
  };
}

function miniMap(types) {
  const cols = types[0].length;
  return `<div class="minimap" style="grid-template-columns: repeat(${cols}, 1fr)">` +
    types.map(row => row.map(t => `<span class="t-${t}" title="${tr(TILES[t].name)}">${TILES[t].icon}</span>`).join("")).join("") + "</div>";
}

function reportHtml(land, total, best, final) {
  const st = S.start, end = tileCounts();
  const rows = [
    [tr("Land health"), st.land, land, 55], [tr("Clean water"), st.water, S.water, 40],
    [tr("Community trust"), st.trust, S.trust, 60], [tr("Shared knowledge"), st.know, S.know, null],
    [tr("Local wealth"), st.wealth, S.wealth, 50]];
  const table = rows.map(([name, a, b, goal]) => {
    const diff = b - a, sign = diff > 0 ? "+" : "";
    const mark = goal === null ? "" : (b >= goal ? `<span class="ok">✓ ${goal}</span>` : `<span class="miss">✗ ${goal}</span>`);
    return `<tr><th scope="row">${tr(name)}</th><td>${a}</td><td><strong>${b}</strong></td><td>${sign}${diff}</td><td>${mark}</td></tr>`;
  }).join("");
  const landRows = ["P", "T", "B", "S", "W", "L"].map(t => [tr(TILES[t].name), st.tiles[t] || 0, end[t] || 0])
    .concat([[tr("Young bush and bushveld"), (st.tiles.Y || 0) + (st.tiles.F || 0), (end.Y || 0) + (end.F || 0)]])
    .filter(([, a, b]) => a || b)
    .map(([name, a, b]) => `<li>${name} : ${a} → <strong>${b}</strong> ${tr(b === 1 ? "square" : "squares")}</li>`.replace(" :", LANG === "fr" ? " :" : ":")).join("");
  const plays = CARDS.filter(k => S.played[k.id]).sort((a, b) => S.played[b.id] - S.played[a.id])
    .map(k => `<li>${k.name} ×${S.played[k.id]}</li>`).join("") || `<li>${tr("No strategies played.")}</li>`;
  const moves = S.withConsent + S.withoutConsent;
  const consent = moves ? tr("{a} of your {b} changes to the land had the community's consent.", { a: S.withConsent, b: moves }) : tr("You made no changes to the land.");
  const choices = S.choices.length ? `<h3>${tr("Your choices")}</h3><ul>${S.choices.map(c => `<li>${tr("Season {n}, {title}: {label}", { n: c.season, title: c.title, label: c.label })}</li>`).join("")}</ul>` : "";
  const tips = [];
  if (land < 55) tips.push(tr("Heal more land: pioneer grasses on tailings, then nurse plants, and a fungal network to spread growth.") + tenderLink("land"));
  if (S.water < 40) tips.push(tr("Clean the water: turn a pit or river square into a wetland, early, before the rains.") + tenderLink("water"));
  if (S.trust < 60) tips.push(tr("Listen first, and every other season: changes made with consent build trust, changes without it cost trust.") + tenderLink("trust"));
  if (S.wealth < 50) tips.push(tr("Keep the value at home: build local processing next to a village, give the community a share, then trade across Africa.") + tenderLink("wealth"));
  if (S.know < 30) tips.push(tr("Share knowledge: meetings and an open archive unlock the elders' local knowledge at 30.") + tenderLink("knowledge"));
  const nextTitle = final ? tr("Next time") : tr("For the seasons left");
  const next = tips.length ? `<h3>${nextTitle}</h3><ul>${tips.map(t => `<li>${t}</li>`).join("")}</ul>` : `<h3>${nextTitle}</h3><p>${tr("You met every goal. Try another landscape and see if it still works there.")}</p><p><a class="tender-link" href="${tenderUrl()}" target="_blank" rel="noopener">${tr("Now try it for real: answer an example tender in Tender Desk.")}</a></p>`;
  const today = reportDate(new Date());
  const afterLabel = final ? tr("After 12 seasons") : tr("Now, season {n}", { n: S.season });
  const verdict = final ? `<p class="verdict">${verdictFor(land)}</p>` : "";
  const bestTxt = final || best ? tr(" out of 100, the average of the five measures (your best here: {b}).", { b: Math.max(best, final ? total : 0) || "–" }) : tr(" out of 100, the average of the five measures.");
  return `<p class="report-meta">${tr(S.region.name)} · ${tr(S.region.where)} · ${today}</p>
    ${verdict}
    <p><strong>${tr("Score: {n}", { n: total })}</strong>${bestTxt}</p>
    <h3>${tr("Before and after")}</h3>
    <div class="beforeafter">
      <figure><figcaption>${tr("Before: season 1")}</figcaption>${miniMap(st.grid)}</figure>
      <figure><figcaption>${afterLabel}</figcaption>${miniMap(S.grid.map(row => row.map(x => x.t)))}</figure>
    </div>
    <h3>${tr("Where you started, and where you ended")}</h3>
    <table class="rtable"><thead><tr><th></th><th>${tr("Start")}</th><th>${final ? tr("End") : tr("Now")}</th><th>${tr("Change")}</th><th>${tr("Goal")}</th></tr></thead><tbody>${table}</tbody></table>
    <h3>${tr("The land")}</h3><ul>${landRows}</ul>
    <h3>${tr("What you did")}</h3><p>${consent}</p><ul class="cols">${plays}</ul>
    ${choices}${next}
    <p>${tr("All five measures at once:")} <a class="tender-link" href="${tenderUrl("site")}" target="_blank" rel="noopener">${tr("A whole mine site in one tender")} ↗</a></p>
    ${LANG === "en" ? "" : `<p class="small">${tr("The translations of these tenders were made with AI and nobody has checked them yet.")} <a href="${supportUrl()}" target="_blank" rel="noopener">${tr("Can you help?")} ↗</a></p>`}
    <p class="print-only small">${tr("Ground Truth, a free game by Linda Angulo Lopez:")} https://lindangulopez.github.io/what-nature-teaches/${LANG === "en" ? "game/" : LANG === "fr" ? "fr/jeu/" : LANG + "/game/"}</p>
    <p class="report-tools"><button type="button" class="btn" id="pdfReport">${tr("Save as PDF")}</button> <button type="button" class="btn secondary" id="copyReport">${tr("Copy the report")}</button></p>`;
}

/* ---------- Rendering ---------- */
function render() {
  const map = $("map");
  map.style.gridTemplateColumns = `repeat(${S.cols}, 1fr)`;
  map.innerHTML = "";
  const card = S.selected ? CARDS.find(k => k.id === S.selected) : null;
  S.grid.forEach((row, r) => row.forEach((x, c) => {
    const b = document.createElement("button");
    const info = TILES[x.t];
    b.className = "tile t-" + x.t;
    b.textContent = info.icon;
    let label = tr(info.name);
    if (x.fungi) label += ", " + tr("fungal network");
    if (x.birds) label += ", " + tr("bird perches");
    if (x.stake) label += ", " + tr("community-owned");
    b.setAttribute("aria-label", label);
    b.title = label;
    if (x.fungi || x.birds || x.stake) { const d = document.createElement("span"); d.className = "dot"; d.textContent = x.stake ? "🤝" : x.birds ? "🐦" : "🍄"; b.appendChild(d); }
    if (card) {
      if (canApply(card, x, r, c) && S.points >= card.cost) b.classList.add("target"); else b.classList.add("dim");
    }
    b.onclick = () => {
      if (!card) { showTile(x); return; }
      if (canApply(card, x, r, c) && S.points >= card.cost) applyCard(card, r, c);
    };
    map.appendChild(b);
  }));

  $("legend").innerHTML = Object.values(TILES).map(t => `<span>${t.icon} ${tr(t.name)}</span>`).join("") + `<span>🍄 ${tr("fungal network")}</span><span>🐦 ${tr("bird perches")}</span><span>🤝 ${tr("community-owned")}</span>`;
  const year = Math.ceil(S.season / 4);
  $("seasonLabel").textContent = tr("Season {n} of {m} · {season}, year {y}", { n: S.season, m: MAX_SEASON, season: tr(SEASONS[(S.season - 1) % 4]), y: year });
  $("endSeason").textContent = S.season >= MAX_SEASON ? tr("End the game and see my report") : tr("End the season");
  setMeter("Land", landHealth()); setMeter("Water", S.water); setMeter("Trust", S.trust); setMeter("Know", S.know); setMeter("Wealth", S.wealth);
  $("points").textContent = tr("Actions left this season: {n}", { n: S.points }) + (consented() ? tr(" · community consent: yes") : tr(" · community consent: not yet, listen first"));

  const cards = $("cards"); cards.innerHTML = "";
  for (const k of CARDS) {
    const b = document.createElement("button");
    b.className = "card" + (S.selected === k.id ? " selected" : "");
    const locked = !cardUnlocked(k);
    b.disabled = locked || S.points < k.cost;
    b.innerHTML = `<span class="cost">${k.cost} ${tr(k.cost > 1 ? "actions" : "action")}</span><span class="name">${k.name}</span><div class="what">${locked ? lockReason(k) : k.what}</div>`;
    b.onclick = () => {
      if (k.on === "any") { applyCard(k, 0, 0); return; }
      S.selected = S.selected === k.id ? null : k.id; showLesson(k, S.selected === k.id); render();
    };
    cards.appendChild(b);
  }
  const merged = [];
  for (const l of S.log) {
    const last = merged[merged.length - 1];
    if (last && last.season === l.season && last.text === l.text) last.n++;
    else merged.push({ ...l, n: 1 });
  }
  $("log").innerHTML = merged.reverse().map(l => `<p><span class="when">${tr("Season {n}", { n: l.season })}</span> ${l.text}${l.n > 1 ? ` <span class="times">×${l.n}</span>` : ""}</p>`).join("");
}
function setMeter(k, v) { $("v" + k).textContent = v; $("b" + k).style.width = v + "%"; }
function showLesson(k, picking) { $("lesson").innerHTML = `<strong>${k.name}</strong>${picking ? `<span class="next">${tr("Now click a square outlined in gold.")}</span> ` : ""}${k.lesson}`; }
function showTile(x) { $("lesson").innerHTML = `<strong>${tr(TILES[x.t].name)}</strong>${tr("Pick a strategy first, then click a highlighted square.")}`; }
function addLog(text) { S.log.push({ season: S.season, text }); }

/* ---------- Dialog ---------- */
function openDialog(title, html, choices) {
  const d = $("dialog");
  d.classList.remove("report");
  $("dTitle").textContent = title; $("dBody").innerHTML = html;
  const box = $("dChoices"); box.innerHTML = "";
  choices.forEach((ch, i) => {
    const b = document.createElement("button");
    b.className = "btn secondary"; b.textContent = ch.label;
    b.onclick = () => { d.close(); ch.run(); };
    box.appendChild(b);
  });
  d.showModal();
}

/* ---------- Tender Desk: an example tender for each measure ---------- */
/* The volunteers section of the support page, in the game's language */
function supportUrl() { return (LANG === "en" ? "../" : "../../") + ({ en: "support/", fr: "fr/soutenir/" }[LANG] || LANG + "/support/") + "#validators"; }
function tenderUrl(id) {
  const q = [LANG !== "en" && "lang=" + LANG, id && "example=" + id].filter(Boolean).join("&");
  return (LANG === "en" ? "../" : "../../") + "tender-desk/" + (q ? "?" + q : "");
}
function tenderLink(id, measure) {
  const text = tr("See an example tender");
  return ` <a class="tender-link" href="${tenderUrl(id)}" target="_blank" rel="noopener"${measure ? ` aria-label="${text}: ${tr(measure)}"` : ""}>${text} ↗</a>`;
}
for (const [k, id, name] of [["Land", "land", "Land health"], ["Water", "water", "Clean water"], ["Trust", "trust", "Community trust"], ["Know", "knowledge", "Shared knowledge"], ["Wealth", "wealth", "Local wealth"]])
  $("v" + k).closest(".meter").insertAdjacentHTML("beforeend", tenderLink(id, name));
document.querySelector(".meters").insertAdjacentHTML("beforeend", `<p class="tender-note">${tr("From the game to real work: each link opens an invented tender in Tender Desk, a free app that helps you answer it. Your game stays open here.")}</p>` + `<p class="tender-note"><a class="tender-link" href="${tenderUrl("site")}" target="_blank" rel="noopener">${tr("A whole mine site in one tender")} ↗</a></p>` + (LANG === "en" ? "" : `<p class="tender-note">${tr("The translations of these tenders were made with AI and nobody has checked them yet.")} <a href="${supportUrl()}" target="_blank" rel="noopener">${tr("Can you help?")} ↗</a></p>`));

/* ---------- Start screen ---------- */
function showStart() {
  $("play").hidden = true; $("start").hidden = false;
  const box = $("regions"); box.innerHTML = "";
  for (const r of REGIONS) {
    const b = document.createElement("button");
    b.className = "region";
    const best = readBest(r.id);
    b.innerHTML = `<div class="where">${r.where}</div><h3>${r.name}</h3><div>${r.blurb}</div>${best ? `<div class="best">${tr("Your best score: {n}", { n: best })}</div>` : ""}`;
    b.onclick = () => newGame(r);
    box.appendChild(b);
  }
}

$("endSeason").onclick = () => { if (S && S.over) showReport(true); else endSeason(); };
$("seeReport").onclick = () => { if (S) showReport(!!S.over); };
$("quit").onclick = showStart;
showStart();
