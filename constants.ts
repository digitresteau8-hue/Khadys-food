
import { District, MenuItem, Review } from './types';

export const DELIVERY_TIME = "30 à 45 mn";
export const ADMIN_PASSWORD = "khadysfood";

export const LOGO_URL = "https://i.ibb.co/h1rgJJMb/1766933626062.jpg"; 
export const LOGO_VIDEO_URL = "https://v.ft-static.com/video/469c3a3809e5b7226252994c5026210b/downloads/default.mp4";

export const BILLO_LOGO_URL = "https://i.ibb.co/YFftbm2X/1765927283591.jpg";

export const BILLO_INFO = {
  name: "Billo Express",
  slogan: "Livraison éclair à Niamey",
  tarifs: {
    center: { day: 1000, night: 1500 },
    periphery: { day: 2000, night: 2500 }
  },
  fridayRule: "Jummua'h Mubarak : les livraisons s'arrêtent à 12h et reprennent à 15h pour la prière."
};

export const RESTAURANT_INFO = {
  name: "Khady's Food & Event",
  slogan: "Le goût de Niamey en un clic !",
  description: "Référence de la gastronomie africaine premium à Niamey.",
  phones: ["+227 74 44 16 21", "+227 70 03 25 52"],
  whatsapp: "+227 74 44 16 21",
  location: "Plateau, Niamey, Niger",
  socials: {
    facebook: "https://facebook.com/khadysfood",
    instagram: "https://instagram.com/khadys_food",
    tiktok: "https://tiktok.com/@khadys.food.event"
  }
};

export const REVIEWS: Review[] = [
  { 
    id: '1', 
    name: 'Ousmane M.', 
    comment: 'Le meilleur doukounou de Niamey ! Le service Billo est impeccable.', 
    rating: 5, 
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200', 
    date: 'Aujourd\'hui',
    adminReply: 'Barka Ousmane ! Nous mettons tout notre cœur dans la préparation du Doukounou pour vous satisfaire !'
  },
  { 
    id: '2', 
    name: 'Hadiza S.', 
    comment: 'Les Box Sauces ont sauvé mon dîner de famille. Merci Khady !', 
    rating: 5, 
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200', 
    date: 'Hier',
    adminReply: 'C\'est le but de nos Box ! On est ravis que votre famille ait aimé. ✨'
  },
  {
    id: '3',
    name: 'Moussa B.',
    comment: 'Une expérience premium au cœur du Plateau. Je recommande à 100%.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    date: 'Il y a 2 jours'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // PLATS AFRICAINS (15)
  { id: 'af1', name: 'Tiep Bou Dien Rouge', description: 'Riz au poisson sénégalais premium, légumes frais et riz rouge savoureux.', price: 3500, image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=800', category: 'Plat Africain', rating: 5, isAvailable: true, isPlatDuJour: true, isSpécialitéMaison: true },
  { id: 'af2', name: 'Doukounou & Poisson Frit', description: 'Bouillie de maïs fermenté, poisson frit croustillant et sauce pimentée.', price: 3000, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800', category: 'Plat Africain', rating: 4.8, isAvailable: true, isSpécialitéMaison: true, isSpicy: true },
  { id: 'af3', name: 'Mafé de Bœuf', description: 'Sauce onctueuse à la pâte d\'arachide, bœuf tendre et riz blanc.', price: 3500, image: 'https://images.unsplash.com/photo-1541518763531-4a949439a3f8?w=800', category: 'Plat Africain', rating: 4.7, isAvailable: true },
  { id: 'af4', name: 'Poulet Yassa', description: 'Poulet mariné au citron et oignons caramélisés, servi avec riz.', price: 4000, image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=800', category: 'Plat Africain', rating: 4.9, isAvailable: true },
  { id: 'af5', name: 'Garba Royal', description: 'Attiéké ivoirien avec thon frit, oignons, piment et cubes d\'arôme.', price: 2500, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800', category: 'Plat Africain', rating: 4.5, isAvailable: true, isSpicy: true },
  { id: 'af6', name: 'Sauce Feuille (Dambou)', description: 'Couscous de mil ou riz avec feuilles de moringa et arachide pilée.', price: 1500, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800', category: 'Plat Africain', rating: 4.6, isAvailable: true, isVegetarian: true },
  { id: 'af7', name: 'Aloko & Poulet Braisé', description: 'Bananes plantains frites accompagnées de poulet braisé aux épices.', price: 4500, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=800', category: 'Plat Africain', rating: 4.9, isAvailable: true },
  { id: 'af8', name: 'Attiéké Poisson Braisé', description: 'Semoule de manioc fermentée avec poisson capitaine braisé.', price: 5500, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800', category: 'Plat Africain', rating: 5, isAvailable: true, isSpécialitéMaison: true },
  { id: 'af9', name: 'Riz Gras au Bœuf', description: 'Riz mijoté dans une sauce tomate riche avec morceaux de bœuf.', price: 2500, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800', category: 'Plat Africain', rating: 4.4, isAvailable: true },
  { id: 'af10', name: 'Sauce Kopé (Gombo)', description: 'Sauce gombo riche avec crabes, crevettes et viande de bœuf.', price: 6000, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800', category: 'Plat Africain', rating: 4.8, isAvailable: true, isSpicy: true },
  { id: 'af11', name: 'Pépé Soup de Poisson', description: 'Soupe de poisson très épicée aux herbes médicinales africaines.', price: 3000, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800', category: 'Plat Africain', rating: 4.7, isAvailable: true, isSpicy: true },
  { id: 'af12', name: 'Efo Riro', description: 'Ragoût d\'épinards nigérian avec tripes et poisson fumé.', price: 4500, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800', category: 'Plat Africain', rating: 4.6, isAvailable: true, isSpicy: true },
  { id: 'af13', name: 'Kilichi Sauté', description: 'Viande de bœuf séchée et épicée, sautée aux oignons et poivrons.', price: 3000, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800', category: 'Plat Africain', rating: 4.9, isAvailable: true, isSpécialitéMaison: true, isSpicy: true },
  { id: 'af14', name: 'Kédjénou de Poulet', description: 'Ragoût de poulet cuit à l\'étouffée avec légumes frais.', price: 5000, image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=800', category: 'Plat Africain', rating: 4.8, isAvailable: true },
  { id: 'af15', name: 'Riz Sauce Arachide', description: 'Riz blanc servi avec une sauce arachide veloutée au bœuf.', price: 3000, image: 'https://images.unsplash.com/photo-1541518763531-4a949439a3f8?w=800', category: 'Plat Africain', rating: 4.5, isAvailable: true },

  // ENTRÉES (8)
  { id: 'en1', name: 'Samosas Bœuf (4pcs)', description: 'Feuilletés croustillants garnis de viande hachée épicée.', price: 1000, image: 'https://images.unsplash.com/photo-1601050638917-3f80bc61a4bb?w=800', category: 'Entree', rating: 4.5, isAvailable: true, isSpicy: true },
  { id: 'en2', name: 'Pastels au Poisson (6pcs)', description: 'Petits chaussons frits garnis de thon, sauce tomate pimentée.', price: 1500, image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800', category: 'Entree', rating: 4.6, isAvailable: true },
  { id: 'en3', name: 'Accras de Morue', description: 'Beignets de morue antillais, légers et parfumés.', price: 2000, image: 'https://images.unsplash.com/photo-1601050638917-3f80bc61a4bb?w=800', category: 'Entree', rating: 4.4, isAvailable: true },
  { id: 'en4', name: 'Salade Khady\'s', description: 'Mélange de crudités, maïs, avocat et vinaigrette maison.', price: 1200, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800', category: 'Entree', rating: 4.2, isAvailable: true, isVegetarian: true },
  { id: 'en5', name: 'Nems au Poulet (3pcs)', description: 'Nems croustillants servis avec feuilles de menthe.', price: 1500, image: 'https://images.unsplash.com/photo-1601050638917-3f80bc61a4bb?w=800', category: 'Entree', rating: 4.3, isAvailable: true },
  { id: 'en6', name: 'Brochettes de Crevettes', description: 'Crevettes grillées à l\'ail et au persil (2 brochettes).', price: 2500, image: 'https://images.unsplash.com/photo-1534604973900-c41ab46d133e?w=800', category: 'Entree', rating: 4.7, isAvailable: true },
  { id: 'en7', name: 'Alloco Solo', description: 'Portion généreuse de bananes plantains frites.', price: 1000, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=800', category: 'Entree', rating: 4.8, isAvailable: true, isVegetarian: true },
  { id: 'en8', name: 'Mini-Kilichi Croustillant', description: 'Dégustation de Kilichi fin, idéal pour l\'apéritif.', price: 1500, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800', category: 'Entree', rating: 4.9, isAvailable: true, isSpicy: true },

  // PLATS EUROPÉENS (10)
  { id: 'eu1', name: 'Steak Frites Premium', description: 'Faux-filet de bœuf, sauce poivre vert et frites maison.', price: 6500, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800', category: 'Plat Européen', rating: 4.8, isAvailable: true },
  { id: 'eu2', name: 'Spaghetti Bolognaise', description: 'Pâtes italiennes, sauce tomate riche et viande hachée.', price: 3500, image: 'https://images.unsplash.com/photo-1598866539627-9a694d41c97c?w=800', category: 'Plat Européen', rating: 4.5, isAvailable: true },
  { id: 'eu3', name: 'Poulet Rôti au Thym', description: 'Demi-poulet rôti, écrasé de pommes de terre.', price: 5500, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800', category: 'Plat Européen', rating: 4.7, isAvailable: true },
  { id: 'eu4', name: 'Pizza Margherita', description: 'Tomate, mozzarella basilic et huile d\'olive.', price: 4000, image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad50?w=800', category: 'Plat Européen', rating: 4.6, isAvailable: true, isVegetarian: true },
  { id: 'eu5', name: 'Saumon Grillé', description: 'Pavé de saumon, légumes vapeur et riz basmati.', price: 8500, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800', category: 'Plat Européen', rating: 4.9, isAvailable: true },
  { id: 'eu6', name: 'Burger Khady Gourmet', description: 'Bœuf 150g, cheddar, oignons confits, frites.', price: 4500, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800', category: 'Plat Européen', rating: 4.7, isAvailable: true },
  { id: 'eu7', name: 'Pâtes Carbonara', description: 'Lardons, crème fraîche et parmesan.', price: 3500, image: 'https://images.unsplash.com/photo-1612450800052-759c550dd14e?w=800', category: 'Plat Européen', rating: 4.4, isAvailable: true },
  { id: 'eu8', name: 'Escalope de Poulet', description: 'Poulet pané, sauce champignon et riz.', price: 4000, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=800', category: 'Plat Européen', rating: 4.5, isAvailable: true },
  { id: 'eu9', name: 'Lasagnes de Bœuf', description: 'Lasagnes maison gratinées au four.', price: 4500, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800', category: 'Plat Européen', rating: 4.6, isAvailable: true },
  { id: 'eu10', name: 'Salade César', description: 'Poulet grillé, croûtons, parmesan et sauce césar.', price: 3500, image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800', category: 'Plat Européen', rating: 4.3, isAvailable: true },

  // BOISSONS (10)
  { id: 'bo1', name: 'Bissap Rouge Glacé', description: 'Infusion hibiscus maison, menthe fraîche.', price: 500, image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?w=800', category: 'Boisson', rating: 4.9, isAvailable: true, isVegetarian: true },
  { id: 'bo2', name: 'Jus de Gingembre', description: 'Puissant et rafraîchissant, pressé à froid.', price: 1000, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800', category: 'Boisson', rating: 4.8, isAvailable: true, isVegetarian: true, isSpicy: true },
  { id: 'bo3', name: 'Jus de Baobab (Bouye)', description: 'Jus lacté et sucré au fruit du baobab.', price: 1000, image: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=800', category: 'Boisson', rating: 4.7, isAvailable: true, isVegetarian: true },
  { id: 'bo4', name: 'Cocktail Niamey', description: 'Mélange de fruits exotiques de saison.', price: 1500, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800', category: 'Boisson', rating: 4.6, isAvailable: true, isVegetarian: true },
  { id: 'bo5', name: 'Eau Minérale (1.5L)', description: 'Eau fraîche purifiée.', price: 500, image: 'https://images.unsplash.com/photo-1548964856-ac522549497b?w=800', category: 'Boisson', rating: 5, isAvailable: true, isVegetarian: true },
  { id: 'bo6', name: 'Soda Coca-Cola', description: 'Canette 33cl.', price: 800, image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=800', category: 'Boisson', rating: 4.2, isAvailable: true },
  { id: 'bo7', name: 'Thé à la Menthe', description: 'Thé vert chaud traditionnel.', price: 500, image: 'https://images.unsplash.com/photo-1544787210-2211d43015cc?w=800', category: 'Boisson', rating: 4.9, isAvailable: true, isVegetarian: true },
  { id: 'bo8', name: 'Jus d\'Orange Frais', description: 'Oranges pressées à la commande.', price: 1500, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800', category: 'Boisson', rating: 4.7, isAvailable: true, isVegetarian: true },
  { id: 'bo9', name: 'Bissap Blanc', description: 'Variante douce du Bissap traditionnel.', price: 500, image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?w=800', category: 'Boisson', rating: 4.5, isAvailable: true, isVegetarian: true },
  { id: 'bo10', name: 'Limonade Maison', description: 'Citron pressé, menthe et miel.', price: 1200, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800', category: 'Boisson', rating: 4.8, isAvailable: true, isVegetarian: true },

  // DESSERTS (7)
  { id: 'de1', name: 'Dégué au Lait', description: 'Yaourt crémeux au petit mil.', price: 1000, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800', category: 'Dessert', rating: 4.9, isAvailable: true, isVegetarian: true },
  { id: 'de2', name: 'Salade de Fruits Exotiques', description: 'Mangue, papaye, ananas et menthe.', price: 1500, image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=800', category: 'Dessert', rating: 4.6, isAvailable: true, isVegetarian: true },
  { id: 'de3', name: 'Moelleux au Chocolat', description: 'Servi avec une boule de glace vanille.', price: 2500, image: 'https://images.unsplash.com/photo-1563805042-7684c849a135?w=800', category: 'Dessert', rating: 4.8, isAvailable: true },
  { id: 'de4', name: 'Beignets Coco (4pcs)', description: 'Beignets traditionnels parfumés à la noix de coco.', price: 1000, image: 'https://images.unsplash.com/photo-1554522213-d3a3399e6931?w=800', category: 'Dessert', rating: 4.7, isAvailable: true, isVegetarian: true },
  { id: 'de5', name: 'Glace Artisanale', description: 'Vanille, Chocolat ou Fraise (2 boules).', price: 1500, image: 'https://images.unsplash.com/photo-1563805042-7684c849a135?w=800', category: 'Dessert', rating: 4.4, isAvailable: true },
  { id: 'de6', name: 'Crêpe au Chocolat', description: 'Crêpe généreuse nappée de Nutella.', price: 2000, image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=800', category: 'Dessert', rating: 4.5, isAvailable: true },
  { id: 'de7', name: 'Tarte au Citron', description: 'Tartelette acidulée pour finir en légèreté.', price: 1500, image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=800', category: 'Dessert', rating: 4.3, isAvailable: true },

  // BOX SAUCES & PACKS (OFFRES SPÉCIALES - 5)
  { id: 'bx1', name: 'Box Sauce Gombo Familiale', description: 'Format familial riche pour 4-6 personnes.', price: 5000, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800', category: 'Box Sauce', rating: 5, isAvailable: true, isSpécialitéMaison: true, isSpicy: true },
  { id: 'bx2', name: 'Box Sauce Arachide', description: 'Sauce prête à déguster pour toute la famille.', price: 4500, image: 'https://images.unsplash.com/photo-1541518763531-4a949439a3f8?w=800', category: 'Box Sauce', rating: 4.8, isAvailable: true },
  { id: 'pb1', name: 'Pack-Buffet Royal Niamey', description: 'Buffet complet pré-rempli pour 20 personnes.', price: 85000, image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800', category: 'Pack-Buffet', rating: 5, isAvailable: true, includes: ['Tiep Poisson', 'Brochettes Bœuf', 'Alloco', 'Bissap'], minPeople: 20 },
  { id: 'pb2', name: 'Pack Cocktail Entreprise', description: 'Mini-pastels, samosas et jus pour 10 personnes.', price: 25000, image: 'https://images.unsplash.com/photo-1601050638917-3f80bc61a4bb?w=800', category: 'Pack-Buffet', rating: 4.9, isAvailable: true, includes: ['Samosas', 'Pastels', 'Accras', 'Cocktail Niamey'], minPeople: 10 },
  { id: 'pb3', name: 'Buffet Mariage Prestige', description: 'Le nec plus ultra de la réception pour 50 pers.', price: 250000, image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800', category: 'Pack-Buffet', rating: 5, isAvailable: true, isSpécialitéMaison: true, minPeople: 50 }
];

export const DISTRICTS: District[] = [
  { name: 'Plateau', zone: 'center' },
  { name: 'Cité Fayçal', zone: 'center' },
  { name: 'Goudel', zone: 'periphery' },
  { name: 'Yantala', zone: 'center' },
  { name: 'Niamey 2000', zone: 'periphery' },
  { name: 'Kouara Kano', zone: 'center' },
  { name: 'Lazaret', zone: 'periphery' }
];

export const TRAITEUR_CONDITIONS = [
  { title: "Grands Événements", detail: "Précommande 3 semaines à 1 mois d'avance." },
  { title: "Confirmation", detail: "2 à 3 semaines avant avec 75% d'acompte." },
  { title: "Box & Buffets", detail: "Délai de 1 à 2 semaines pour validation." },
  { title: "Livraison", detail: "Paiement des 25% restants à la réception." }
];
