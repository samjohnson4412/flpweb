/**
 * In-kind sponsors.
 *
 * Deliberately no dollar values: the 2025 auction realized 28% of stated
 * retail, and one item listed at $5,000 sold for $150.
 *
 * Logos live in src/assets/sponsors/<slug>.jpg; a sponsor without one shows its
 * name only.
 */
export interface Sponsor { slug: string; name: string; gift: string; url?: string }

export const SPONSORS: Sponsor[] = [
  { slug: '1905-family-of-restaurants', name: '1905 Family of Restaurants', gift: 'Donated a gift card', url: 'https://www.1905familyofrestaurants.com' },
  { slug: '4-rivers-smoke-house', name: '4 Rivers Smoke House', gift: 'Donated a gift card', url: 'https://www.4rsmokehouse.com' },
  { slug: 'abuelo-s-mexican', name: 'Abuelo’s Mexican', gift: 'Donated a free meal voucher', url: 'https://www.abuelos.com' },
  { slug: 'alessi-bakery', name: 'Alessi Bakery', gift: 'Donated gift cards', url: 'https://www.alessibakery.com' },
  { slug: 'barkbox', name: 'BarkBox', gift: 'Donated a BarkBox voucher', url: 'https://www.barkbox.com' },
  { slug: 'bradford-portraits', name: 'Bradford Portraits', gift: 'Donated a portrait session with a Miami hotel stay', url: 'https://www.bradfordportraits.com' },
  { slug: 'brew-bus-brewing', name: 'Brew Bus Brewing', gift: 'Donated tickets to the Local Loop', url: 'https://brewbususa.com' },
  { slug: 'butterfly-world', name: 'Butterfly World', gift: 'Donated admission tickets', url: 'https://butterflyworld.com' },
  { slug: 'cameron-mitchell-restaurants', name: 'Cameron Mitchell Restaurants', gift: 'Donated a gift card', url: 'https://cameronmitchell.com' },
  { slug: 'carson-s-photography', name: 'Cason Photography', gift: 'Donated three beach photo shoots' },
  { slug: 'central-rock-gym', name: 'Central Rock Gym', gift: 'Donated day passes', url: 'https://centralrockgym.com' },
  { slug: 'chipotle', name: 'Chipotle', gift: 'Donated gift cards', url: 'https://www.chipotle.com' },
  { slug: 'cookiegenie', name: 'CookinGenie', gift: 'Donated a private-chef gift card', url: 'https://cookingenie.com' },
  { slug: 'cooper-s-hawk-winery-restaurant', name: 'Cooper’s Hawk Winery & Restaurant', gift: 'Donated a Lux Wine Tasting for four', url: 'https://chwinery.com' },
  { slug: 'crayola-experience-orlando', name: 'Crayola Experience Orlando', gift: 'Donated admission tickets', url: 'https://www.crayolaexperience.com/orlando' },
  { slug: 'crossroads-technology', name: 'Crossroads Technology', gift: 'Donated an assortment of technology services', url: 'https://crossroadstechnology.co' },
  { slug: 'duffy-s-sports-grill', name: 'Duffy’s Sports Grill', gift: 'Donated a gift card', url: 'https://www.duffysmvp.com' },
  { slug: 'florida-everblades', name: 'Florida Everblades', gift: 'Donated four season passes', url: 'https://www.floridaeverblades.com' },
  { slug: 'glazer-children-s-museum', name: 'Glazer Children’s Museum', gift: 'Donated five tickets', url: 'https://glazermuseum.org' },
  { slug: 'gorjana-jewelry', name: 'Gorjana Jewelry', gift: 'Donated a gift card', url: 'https://www.gorjana.com' },
  { slug: 'jacksonville-icemen', name: 'Jacksonville Icemen', gift: 'Donated game tickets', url: 'https://jacksonvilleicemen.com' },
  { slug: 'keel-farms', name: 'Keel Farms', gift: 'Donated a gift basket', url: 'https://www.keelfarms.com' },
  { slug: 'kendrascott', name: 'Kendra Scott', gift: 'Donated a Small Faceted Alex Drop Earring Set', url: 'https://www.kendrascott.com' },
  { slug: 'let-s-roam', name: 'Let’s Roam', gift: 'Donated game vouchers', url: 'https://www.letsroam.com' },
  { slug: 'mayday-ice-cream', name: 'Mayday Ice Cream', gift: 'Donated a gift card', url: 'https://www.maydayicecream.com' },
  { slug: 'mcalister-s-deli', name: 'McAlister’s Deli', gift: 'Donated two meal vouchers', url: 'https://www.mcalistersdeli.com' },
  { slug: 'mosi', name: 'MOSI', gift: 'Donated a six-month membership for five', url: 'https://mosi.org' },
  { slug: 'oriental-trading', name: 'Oriental Trading', gift: 'Donated a gift card', url: 'https://www.orientaltrading.com' },
  { slug: 'orlando-family-stage', name: 'Orlando Family Stage', gift: 'Donated show tickets', url: 'https://orlandofamilystage.com' },
  { slug: 'orlando-science-center', name: 'Orlando Science Center', gift: 'Donated admission tickets', url: 'https://www.osc.org' },
  { slug: 'portillo-s', name: 'Portillo’s', gift: 'Donated a gift basket', url: 'https://www.portillos.com' },
  { slug: 'prp-wine', name: 'PRP Wine', gift: 'Donated a wine tasting', url: 'https://www.prpwine.com' },
  { slug: 'publix', name: 'Publix', gift: 'Donated a gift card', url: 'https://www.publix.com' },
  { slug: 'sun-king-brewery', name: 'Sun King Brewery', gift: 'Donated a flight experience for four and a gift basket', url: 'https://www.sunkingbrewing.com' },
  { slug: 'tampa-bay-lightning', name: 'Tampa Bay Lightning', gift: 'Donated a signed jersey', url: 'https://www.nhl.com/lightning/' },
  { slug: 'tampa-theatre', name: 'Tampa Theatre', gift: 'Donated two film passes', url: 'https://tampatheatre.org' },
  { slug: 'thedalimuseum', name: 'The Dalí Museum', gift: 'Donated two general admission tickets', url: 'https://thedali.org' },
  { slug: 'the-florida-aquarium', name: 'The Florida Aquarium', gift: 'Donated four general admission tickets', url: 'https://www.flaquarium.org' },
  { slug: 'the-florida-holocaust-museum', name: 'The Florida Holocaust Museum', gift: 'Donated admission tickets', url: 'https://www.thefhm.org' },
  { slug: 'topgolf', name: 'Topgolf', gift: 'Donated game play', url: 'https://topgolf.com' },
  { slug: 'total-wine-more', name: 'Total Wine & More', gift: 'Donated a private wine class for 20 people', url: 'https://www.totalwine.com' },
  { slug: 'wawwa', name: 'Wawa', gift: 'Donated a Wawa gift basket', url: 'https://www.wawa.com' },
  { slug: 'wonderworks', name: 'WonderWorks', gift: 'Donated two All Access tickets', url: 'https://www.wonderworksonline.com/orlando/' },
  { slug: 'xtreme-juice', name: 'Xtreme Juice', gift: 'Donated gift cards', url: 'https://xtremejuice.com' },
  { slug: 'yip-fitness', name: 'YIP Fitness', gift: 'Donated a one-month subscription', url: 'https://yipfitness.com' },
  { slug: 'zoo-tampa', name: 'Zoo Tampa', gift: 'Donated two general admission tickets', url: 'https://zootampa.org' },
];
