const t = (id, title, icon, items) => ({ id, title, icon, items: items.map(name => ({ name })) });

export const THEMES = [
  t('jeux-societe', 'Jeux de société', '🎲', [
    'Monopoly','Uno','Scrabble','Catan','Dixit','Azul','Codenames','7 Wonders','Pandemic','Carcassonne','Les Loups-Garous de Thiercelieux','Risk','Cluedo','Trivial Pursuit','Puissance 4','Échecs','Dames','Backgammon','Dominos','Mikado','Jenga','Qui est-ce ?','Bataille navale','Skyjo','Flip 7','The Crew','Hanabi','Splendor','Ticket to Ride','Kingdomino','Patchwork','Dobble'
  ]),
  t('musique', 'Musique', '🎵', [
    'Michael Jackson','Queen','The Beatles','Daft Punk','Eminem','Beyoncé','Johnny Hallyday','Jean-Jacques Goldman','Indochine','Stromae','Angèle','Aya Nakamura','Orelsan','Booba','Jul','Ninho','Taylor Swift','Ed Sheeran','Dua Lipa','Billie Eilish','Bruno Mars','Adele','Coldplay','Imagine Dragons','AC/DC','Metallica','Bob Marley','ABBA','Madonna','Elvis Presley','Céline Dion','Mylène Farmer'
  ]),
  t('bouffe', 'Bouffe', '🍽️', [
    'Pizza','Pâtes','Burger','Sushi','Tacos','Raclette','Fondue','Steak-frites','Poulet rôti','Lasagnes','Couscous','Paella','Bœuf bourguignon','Blanquette de veau','Quiche lorraine','Croque-monsieur','Salade César','Ramen','Curry','Chili con carne','Moules-frites','Galette bretonne','Tartiflette','Hachis parmentier','Gratin dauphinois','Risotto','Pad thaï','Kebab','Sandwich jambon-beurre','Soupe à l\'oignon','Ratatouille','Boulettes de viande'
  ]),
  t('boissons', 'Boissons', '🥤', [
    'Coca-Cola','Eau pétillante','Jus d\'orange','Café','Thé','Chocolat chaud','Limonade','Ice Tea','Fanta','Sprite','Orangina','Smoothie','Milkshake','Bière','Vin rouge','Vin blanc','Champagne','Mojito','Spritz','Sirop de grenadine','Lait','Jus de pomme','Red Bull','Monster','Perrier','Evian','Tisane','Cappuccino','Espresso','Bière sans alcool','Kombucha','Eau de coco'
  ]),
  t('fast-food', 'Fast-food', '🍔', [
    'McDonald\'s','Burger King','KFC','Subway','Domino\'s Pizza','Pizza Hut','Quick','Five Guys','Taco Bell','Starbucks','O\'Tacos','Big Fernand','Pitaya','Sushi Shop','Class\'Croute','Brioche Dorée','Paul','Exki','Hippopotamus','Buffalo Grill','Flunch','Popeyes','Wendy\'s','Shake Shack','Chipotle','Nando\'s','Dunkin\'','Tim Hortons','BCHEF','Chamas Tacos','La Mie Câline','Speed Burger'
  ]),
  t('films', 'Films', '🎬', [
    'Titanic','Avatar','Star Wars','Harry Potter','Le Seigneur des Anneaux','Le Roi Lion','Toy Story','Jurassic Park','Retour vers le futur','Matrix','Inception','Interstellar','Gladiator','Pulp Fiction','Le Parrain','The Dark Knight','Forrest Gump','Intouchables','Amélie Poulain','Les Bronzés','Astérix et Obélix : Mission Cléopâtre','Le Dîner de cons','Bienvenue chez les Ch\'tis','La Haine','Taxi','Léon','Le Cinquième Élément','Shrek','La Reine des neiges','Vaiana','Spider-Man','Avengers'
  ]),
  t('series', 'Séries', '📺', [
    'Game of Thrones','Breaking Bad','Stranger Things','La Casa de Papel','Friends','The Office','Kaamelott','Plus belle la vie','Scènes de ménages','H','Caméra Café','Malcolm','Les Simpson','South Park','Rick et Morty','The Walking Dead','Peaky Blinders','Squid Game','Mercredi','Lupin','Dix pour cent','Le Bureau des légendes','Vikings','The Witcher','House of the Dragon','The Last of Us','True Detective','Sherlock','Doctor Who','Grey\'s Anatomy','Desperate Housewives','Prison Break'
  ]),
  t('mangas', 'Mangas', '📚', [
    'One Piece','Naruto','Dragon Ball','Demon Slayer','Jujutsu Kaisen','Attack on Titan','Death Note','My Hero Academia','Bleach','Hunter x Hunter','One Punch Man','Chainsaw Man','Fairy Tail','Black Clover','JoJo\'s Bizarre Adventure','Fullmetal Alchemist','Tokyo Ghoul','Berserk','Vinland Saga','Slam Dunk','Akira','Monster','Spy x Family','Kaiju n°8','Solo Leveling','Blue Lock','Haikyuu','Frieren','Mob Psycho 100','Cowboy Bebop','Evangelion','Pokémon'
  ]),
  t('jeux-video', 'Jeux vidéo', '🎮', [
    'Minecraft','Fortnite','GTA V','Mario Kart','Super Mario Odyssey','Zelda : Breath of the Wild','Pokémon','FIFA / EA FC','Call of Duty','League of Legends','Valorant','Rocket League','Among Us','Roblox','Tetris','Pac-Man','Sonic','Street Fighter','Tekken','The Witcher 3','Skyrim','Red Dead Redemption 2','Elden Ring','Hades','Stardew Valley','Animal Crossing','Les Sims','Age of Empires','Civilization','Overwatch','Apex Legends','Fall Guys'
  ]),
  t('sports', 'Sports', '🏅', [
    'Football','Basketball','Tennis','Rugby','Handball','Volleyball','Natation','Athlétisme','Cyclisme','Boxe','Judo','Karaté','Ski','Snowboard','Surf','Escalade','Golf','Ping-pong','Badminton','Équitation','Gymnastique','Patinage artistique','Hockey sur glace','Baseball','Football américain','MMA','Formule 1','MotoGP','Pétanque','Bowling','Billard','Aviron'
  ]),
  t('animaux', 'Animaux', '🐾', [
    'Chien','Chat','Capybara','Panda','Koala','Lion','Tigre','Éléphant','Girafe','Zèbre','Cheval','Loup','Renard','Ours','Pingouin','Dauphin','Requin','Tortue','Lapin','Hamster','Perroquet','Hibou','Aigle','Kangourou','Paresseux','Loutre','Hérisson','Grenouille','Serpent','Crocodile','Licorne','Dragon'
  ]),
  t('desserts', 'Desserts', '🍰', [
    'Tiramisu','Fondant au chocolat','Cheesecake','Tarte au citron','Éclair au chocolat','Macaron','Crêpe au Nutella','Gaufre','Glace vanille','Sorbet citron','Mousse au chocolat','Crème brûlée','Paris-Brest','Mille-feuille','Brownie','Cookies','Donuts','Churros','Beignet','Pain au chocolat','Croissant','Brioche','Flan pâtissier','Riz au lait','Panna cotta','Charlotte aux fraises','Fraisier','Opéra','Saint-Honoré','Tarte Tatin','Profiteroles','Banana split'
  ]),
  t('collection', 'Ma collection de jeux de société', '🏺', [
    'Vampire pour une Nuit','The Vale of Eternity','Luz','Dune Imperium','Love Letter','Time Bomb','Traîtres à Bord !','Loup-Garou pour un Crépuscule','Eternal Decks','San','Trio','Mixmo','Take Time','7 Wonders Duel','Kanagawa','Paquet De Chips','Les Loups-Garous de Thiercelieux','Timeline','Hanabi','2 Pommes 3 Pains','Les Bâtisseurs','Cortex Challenge','Dictopia','Welcome to the Dungeon','Schotten Totten','Innovation','Salade 2 Points','Le Renard des Bois','50 missions','Concept','Akropolis','Isle of Skye','TTMC 2','Flip 7','Skyjo','Duck & Cover','Top Ten','Château Combo','The Gang','The Crew','Mindbug - Évolution Suprême','Mindbug','Pigeon Pigeon x Juduku','Once Upon A Draft','Verso','Skull King','Loup-Garou Pour Une Nuit','Pesca-Cartas / Filets Au Fish','The Mind','The Game','Les 5 Tours','Taco Chat Bouc Cheese Pizza','BraveRats','Odin','Bandido','Sea Salt & Paper','Niwashi','Revolver Noir','Mégalopolis','Splendor','Maudit Mot Dit','7 Wonders Architects'
  ])
];
