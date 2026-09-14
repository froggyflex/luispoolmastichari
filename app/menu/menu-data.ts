export type MenuLanguage = "en" | "it";

export type MenuItem = {
  name: string;
  price: string;
  description?: string;
};

export type MenuSection = {
  id: string;
  title: string;
  items: MenuItem[];
};

const sectionOrder = [
  "breakfast", "starters", "salads", "burgers", "children", "hotsandwiches",
  "sandwiches", "toast", "pizza", "greek", "italian", "desserts", "drinks",
];

const sectionTitles: Record<MenuLanguage, Record<string, string>> = {
  en: {
    breakfast: "Breakfast", starters: "Starters", salads: "Salads", burgers: "Burgers",
    children: "Children's meals", hotsandwiches: "Hot ciabattas", sandwiches: "Sandwiches",
    toast: "Toast", pizza: "Pizza", greek: "Greek dishes", italian: "Italian dishes",
    desserts: "Desserts & ice cream", drinks: "Drinks",
  },
  it: {
    breakfast: "Colazione", starters: "Antipasti", salads: "Insalate", burgers: "Hamburger",
    children: "Menu bambini", hotsandwiches: "Ciabatte calde", sandwiches: "Panini",
    toast: "Toast", pizza: "Pizza", greek: "Piatti greci", italian: "Piatti italiani",
    desserts: "Dolci e gelati", drinks: "Bevande",
  },
};

const english = `
breakfast|English Breakfast|€11.00|Coffee or tea, bacon, sausage, beans, mushrooms, tomato, jam, butter, sliced toast, orange juice.
breakfast|Mediterranean Breakfast|€9.00|Coffee or tea, orange juice, sliced toast, cake, Greek yogurt with honey & nuts, jam, butter, croissant.
breakfast|Continental Breakfast|€8.00|Coffee or tea, orange juice, sliced toast, jam or honey, butter, croissant.
breakfast|Scrambled Eggs on Toast|€7.00|
breakfast|Beans on Toast|€6.00|
breakfast|2 Eggs & Bacon|€8.50|
breakfast|Toast, Jam & Butter|€5.50|
breakfast|Breakfast Buffet|€17.00|
breakfast|Plain Omelette|€6.00|
breakfast|Luis Pool Special|€9.00|Eggs, feta cheese, tomato, village sausage, onions, peppers.
breakfast|Build Your Own Omelette|€1.00 each|Bacon, mushrooms, cheese, tomato, onions, sausages.
starters|Bread|€2.50|Portion
starters|Pita Bread|€2.50|Portion
starters|Garlic Bread|€6.00|Portion
starters|Feta Cheese|€6.00|
starters|Greek Bruschetta|€8.50|Tomato, garlic, olive oil, feta cheese.
starters|Tzatziki|€5.50|
starters|Eggplant Salad|€5.50|
starters|Fish Roe Salad|€5.50|
starters|Chips|€5.00|
salads|Greek Salad|€8.50|
salads|Tomato Salad|€8.00|
salads|Tuna Salad|€9.00|
salads|Chef Salad|€9.00|Tomato, cucumber, egg, cheese, ham, lettuce, cocktail sauce.
salads|Crete Salad|€9.50|Tomato, caper, onion, cucumber, olives, olive oil, feta cheese, traditional rusk bread.
salads|Caesar's Salad|€9.50|Lettuce, chicken fillet, capers, egg, parmesan cheese, grated nuts, balsamic vinegar, olive oil.
salads|Mediterranean Salad|€9.50|Lettuce, cherry tomatoes, egg, tuna, sweetcorn, olives, onions.
salads|Luis Pool Salad|€10.00|Tomato, cucumber, egg, lettuce, chicken fillet, sweetcorn, peppers.
burgers|Add chips to any burger|€1.50|
burgers|Plain|€8.50|Ketchup, lettuce, tomato.
burgers|Vegetarian Burger|€8.00|Vegetarian burger, lettuce, tomato, ketchup.
burgers|Cheese|€9.50|Cheese, ketchup, lettuce, tomato.
burgers|Special|€10.00|Cheese, bacon, fried onions, lettuce, tomato, cocktail sauce.
burgers|Luis Pool|€14.00|With chips.
burgers|Gyros Burger|€9.50|Gyros (pork or chicken), onion, tomato, tzatziki, chips.
children|Fish Fingers|€8.50|
children|Chicken Nuggets|€9.50|
children|Children's Pizza|€7.00|
hotsandwiches|Semplice|€7.00|Mozzarella, prosciutto, lettuce.
hotsandwiches|Caprese|€7.50|Mozzarella, tomato, mayonnaise, lettuce.
hotsandwiches|Classico|€7.50|Mozzarella, prosciutto, tomato.
hotsandwiches|Gustoso|€7.50|Tomato, tuna, onion, mayonnaise.
hotsandwiches|Bosco|€7.50|Mozzarella, mushrooms, prosciutto.
hotsandwiches|Ludro|€7.50|Tomato, mozzarella, mushrooms, tuna, mayonnaise.
hotsandwiches|Diavolo|€7.50|Mozzarella, spicy salami, mushrooms, red peppers.
hotsandwiches|Contadino|€7.50|Mozzarella, tuna, onions.
hotsandwiches|Luis Pool Ciabatta|€9.00|Turkey, cheese, onion, lettuce, tomato, cocktail sauce, chips.
sandwiches|Plain|€5.00|Ham, cheese, tomato.
sandwiches|Egg|€6.00|Egg, mayonnaise.
sandwiches|Tuna|€8.00|Tuna, onion, lettuce, tomato, cucumber, mayonnaise.
sandwiches|Bacon “B.L.T.”|€7.50|Bacon, mayonnaise, lettuce & tomato.
sandwiches|Greek|€7.00|Tomato, cucumber, onion, pepper, feta & oregano, olives.
sandwiches|Hot Dog|€7.00|Fried onion, cheese, ketchup & mustard.
sandwiches|Chicken|€8.00|Chicken, sweetcorn, mayonnaise & lettuce.
sandwiches|Chicken Nuggets|€8.00|Chicken nuggets, lettuce, tomato, mayonnaise.
sandwiches|Luis Pool|€9.00|Chicken, bacon, cheese, tomato, ham, mayonnaise, lettuce.
sandwiches|Chip Butty|€6.50|Butter, chips.
sandwiches|Club Sandwich|€10.00|Chicken, bacon, ham, cheese, tomato, lettuce, mayonnaise, fried chips.
toast|Ham, Cheese, Tomato|€5.00|
toast|Cheese & Onion|€5.00|
toast|Tuna|€5.50|
toast|Cheese & Tuna|€5.50|
toast|Bacon|€5.50|
pizza|Margherita|€9.00|
pizza|Bacon|€9.80|
pizza|Mushrooms|€9.80|
pizza|Onions|€9.80|
pizza|Green Peppers|€9.80|
pizza|Choose Your Own Ingredients|€1.00 each|
greek|Souvlaki|€10.00|With chips, pita bread & tzatziki.
greek|Pork Chop|€12.00|With chips.
greek|Gyros on the Plate|€10.00|Pork or chicken, pita bread, tzatziki, tomato, onion, chips, parsley.
greek|Calamares|€10.00|With chips.
greek|Saganaki Cheese|€8.50|With chips.
greek|Baked Feta Cheese|€9.00|Feta cheese, tomato, peppers, capers, olive oil, oregano, onions.
greek|Stuffed Vine Leaves|€7.50|With yogurt.
italian|Spaghetti Aglio, Olio, Peperoncino|€9.50|Garlic, olive oil, chilli pepper.
italian|White Pasta|€9.00|Pasta, butter, olive oil, parmesan cheese.
italian|Spaghetti alla Carbonara|€10.00|Bacon, eggs.
italian|Pasta al Ragù|€10.00|Bolognese sauce.
italian|Risotto ai Funghi Porcini|€12.00|Mushrooms.
italian|Risotto alla Marinara|€12.00|Seafood.
desserts|Plain|€5.00|3 scoops.
desserts|Plain with Fruits|€7.00|3 scoops, fruits, nuts, biscuits, syrup, whipped cream.
desserts|Luis Pool|€9.00|3 scoops, fruits, nuts, biscuits, syrup, whipped cream.
desserts|Baklava|€6.50|
desserts|Lemon Cake|€6.50|
desserts|Walnut Cake|€6.50|
drinks|Greek Coffee|€2.50|
drinks|Nescafé Coffee|€3.00|
drinks|Filter Coffee|€3.50|
drinks|Americano|€3.50|
drinks|Espresso|€2.00|
drinks|Cappuccino|€3.50|
drinks|Latte|€3.50|
drinks|Nescafé Frappè|€3.50|
drinks|Nescafé Frappè with Ice-Cream|€4.00|
drinks|Nescafé Frappè with Baileys|€4.50|
drinks|Hot Tea|€3.00|Various flavours.
drinks|Hot Chocolate|€3.00|
drinks|Slush Puppies|€4.00|Various flavours.
drinks|Milkshake|€5.50|Vanilla, chocolate, strawberry, pistachio, banana.
drinks|Soft Drinks|€3.00|Coca Cola, Coca Cola Zero, Coca Cola Light, Sprite, Orangeade, Lemonade, Soda Water, Tonic Water.
drinks|Ice Tea|€3.00|Lemon, peach, green.
drinks|Bottled Water 0.5L|€0.50|
drinks|Bottled Water 1L|€2.50|
drinks|Sparkling Water 0.33L|€1.00|
drinks|Sparkling Water 0.75L|€3.50|
drinks|Juices|€4.00|Orange, Apple, Pineapple, Cherry, Tropical.
drinks|Fresh Orange Juice|€5.50|
drinks|Alfa Draught 0.25L|€2.50|
drinks|Alfa Draught 0.4L|€4.00|
drinks|Alfa Bottle 0.33L|€2.80|
drinks|Fix Bottle 0.33L|€2.80|
drinks|Mythos Bottle 0.33L|€2.80|
drinks|Heineken Bottle 0.33L|€2.80|
drinks|Amstel Bottle 0.33L|€2.80|
drinks|Amstel Free Bottle 0.33L|€2.80|
drinks|Amstel Radler Bottle 0.33L|€3.50|
drinks|Corona Bottle 0.33L|€4.50|
drinks|Fischer 0.33L|€4.50|
drinks|Bud Bottle 0.33L|€4.50|
drinks|Milokleftis Cider|€4.50|Cherry / Apple.
drinks|Glass of Wine|€4.00|White, Red, Rosé.
drinks|Small Bottle of Wine (187cc)|€4.50|Dry, Demi Sweet. White, Red, Rosé.
drinks|Caraffe 0.25L|€5.50|
drinks|Caraffe 0.5L|€8.50|
drinks|Prosecco Glass|€5.00|
drinks|Bottled Italian Wines|€19.00|Sangiovese, Prosecco, Grigio Pinot, Pignoletto.
drinks|Ouzo Glass|€5.00|
drinks|Tsipouro Glass|€5.00|
drinks|Long Drinks|€8.00|Rum Cola, Campari Soda, Vodka Orange, Gin Tonic, Malibu Pineapple.
drinks|Cocktails on Request|€10.00|`;

const italian = `
breakfast|Colazione inglese|€11.00|Caffè o tè, bacon, salsiccia, fagioli, funghi, pomodoro, marmellata, burro, pane tostato a fette, succo d'arancia.
breakfast|Colazione mediterranea|€9.00|Caffè o tè, succo d'arancia, pane tostato a fette, torta, yogurt greco con miele e noci, marmellata, burro, croissant.
breakfast|Colazione continentale|€8.00|Caffè o tè, succo d'arancia, pane tostato a fette, marmellata o miele, burro, croissant.
breakfast|Uova strapazzate su toast|€7.00|
breakfast|Fagioli su toast|€6.00|
breakfast|2 uova e bacon|€8.50|
breakfast|Toast, marmellata e burro|€5.50|
breakfast|Buffet colazione|€17.00|
breakfast|Omelette semplice|€6.00|
breakfast|Speciale Luis Pool|€9.00|Uova, feta, pomodoro, salsiccia tradizionale, cipolle, peperoni.
breakfast|Crea la tua omelette|€1.00 cad.|Bacon, funghi, formaggio, pomodoro, cipolle, salsicce.
starters|Pane|€2.50|Porzione
starters|Pane pita|€2.50|Porzione
starters|Pane all'aglio|€6.00|Porzione
starters|Feta|€6.00|
starters|Bruschetta greca|€8.50|Pomodoro, aglio, olio d'oliva, feta.
starters|Tzatziki|€5.50|
starters|Insalata di melanzane|€5.50|
starters|Taramosalata|€5.50|
starters|Patatine fritte|€5.00|
salads|Insalata greca|€8.50|
salads|Insalata di pomodori|€8.00|
salads|Insalata di tonno|€9.00|
salads|Insalata dello chef|€9.00|Pomodoro, cetriolo, uovo, formaggio, prosciutto, lattuga, salsa cocktail.
salads|Insalata cretese|€9.50|Pomodoro, capperi, cipolla, cetriolo, olive, olio d'oliva, feta, pane croccante tradizionale.
salads|Insalata Caesar|€9.50|Lattuga, filetto di pollo, capperi, uovo, parmigiano, frutta secca grattugiata, aceto balsamico, olio d'oliva.
salads|Insalata mediterranea|€9.50|Lattuga, pomodorini, uovo, tonno, mais dolce, olive, cipolle.
salads|Insalata Luis Pool|€10.00|Pomodoro, cetriolo, uovo, lattuga, filetto di pollo, mais dolce, peperoni.
burgers|Aggiungi patatine a qualsiasi hamburger|€1.50|
burgers|Semplice|€8.50|Ketchup, lattuga, pomodoro.
burgers|Hamburger vegetariano|€8.00|Hamburger vegetariano, lattuga, pomodoro, ketchup.
burgers|Cheese|€9.50|Formaggio, ketchup, lattuga, pomodoro.
burgers|Speciale|€10.00|Formaggio, bacon, cipolle fritte, lattuga, pomodoro, salsa cocktail.
burgers|Luis Pool|€14.00|Con patatine fritte.
burgers|Gyros burger|€9.50|Gyros (maiale o pollo), cipolla, pomodoro, tzatziki, patatine fritte.
children|Bastoncini di pesce|€8.50|
children|Nuggets di pollo|€9.50|
children|Pizza per bambini|€7.00|
hotsandwiches|Semplice|€7.00|Mozzarella, prosciutto, lattuga.
hotsandwiches|Caprese|€7.50|Mozzarella, pomodoro, maionese, lattuga.
hotsandwiches|Classico|€7.50|Mozzarella, prosciutto, pomodoro.
hotsandwiches|Gustoso|€7.50|Pomodoro, tonno, cipolla, maionese.
hotsandwiches|Bosco|€7.50|Mozzarella, funghi, prosciutto.
hotsandwiches|Ludro|€7.50|Pomodoro, mozzarella, funghi, tonno, maionese.
hotsandwiches|Diavolo|€7.50|Mozzarella, salame piccante, funghi, peperoni rossi.
hotsandwiches|Contadino|€7.50|Mozzarella, tonno, cipolle.
hotsandwiches|Ciabatta Luis Pool|€9.00|Tacchino, formaggio, cipolla, lattuga, pomodoro, salsa cocktail, patatine fritte.
sandwiches|Semplice|€5.00|Prosciutto, formaggio, pomodoro.
sandwiches|Uovo|€6.00|Uovo, maionese.
sandwiches|Tonno|€8.00|Tonno, cipolla, lattuga, pomodoro, cetriolo, maionese.
sandwiches|Bacon “B.L.T.”|€7.50|Bacon, maionese, lattuga e pomodoro.
sandwiches|Greco|€7.00|Pomodoro, cetriolo, cipolla, peperone, feta e origano, olive.
sandwiches|Hot dog|€7.00|Cipolla fritta, formaggio, ketchup e senape.
sandwiches|Pollo|€8.00|Pollo, mais dolce, maionese e lattuga.
sandwiches|Nuggets di pollo|€8.00|Nuggets di pollo, lattuga, pomodoro, maionese.
sandwiches|Luis Pool|€9.00|Pollo, bacon, formaggio, pomodoro, prosciutto, maionese, lattuga.
sandwiches|Panino con patatine|€6.50|Burro, patatine fritte.
sandwiches|Club sandwich|€10.00|Pollo, bacon, prosciutto, formaggio, pomodoro, lattuga, maionese, patatine fritte.
toast|Prosciutto, formaggio, pomodoro|€5.00|
toast|Formaggio e cipolla|€5.00|
toast|Tonno|€5.50|
toast|Formaggio e tonno|€5.50|
toast|Bacon|€5.50|
pizza|Margherita|€9.00|
pizza|Bacon|€9.80|
pizza|Funghi|€9.80|
pizza|Cipolle|€9.80|
pizza|Peperoni verdi|€9.80|
pizza|Scegli i tuoi ingredienti|€1.00 cad.|
greek|Souvlaki|€10.00|Con patatine fritte, pane pita e tzatziki.
greek|Braciola di maiale|€12.00|Con patatine fritte.
greek|Gyros al piatto|€10.00|Maiale o pollo, pane pita, tzatziki, pomodoro, cipolla, patatine fritte, prezzemolo.
greek|Calamari|€10.00|Con patatine fritte.
greek|Saganaki di formaggio|€8.50|Con patatine fritte.
greek|Feta al forno|€9.00|Feta, pomodoro, peperoni, capperi, olio d'oliva, origano, cipolle.
greek|Foglie di vite ripiene|€7.50|Con yogurt.
italian|Spaghetti aglio, olio e peperoncino|€9.50|Aglio, olio d'oliva, peperoncino.
italian|Pasta in bianco|€9.00|Pasta, burro, olio d'oliva, parmigiano.
italian|Spaghetti alla carbonara|€10.00|Bacon, uova.
italian|Pasta al ragù|€10.00|Sugo alla bolognese.
italian|Risotto ai funghi porcini|€12.00|Funghi.
italian|Risotto alla marinara|€12.00|Frutti di mare.
desserts|Semplice|€5.00|3 palline.
desserts|Semplice con frutta|€7.00|3 palline, frutta, frutta secca, biscotti, sciroppo, panna montata.
desserts|Luis Pool|€9.00|3 palline, frutta, frutta secca, biscotti, sciroppo, panna montata.
desserts|Baklava|€6.50|
desserts|Torta al limone|€6.50|
desserts|Torta alle noci|€6.50|
drinks|Caffè greco|€2.50|
drinks|Caffè Nescafé|€3.00|
drinks|Caffè filtro|€3.50|
drinks|Americano|€3.50|
drinks|Espresso|€2.00|
drinks|Cappuccino|€3.50|
drinks|Latte macchiato|€3.50|
drinks|Nescafé frappè|€3.50|
drinks|Nescafé frappè con gelato|€4.00|
drinks|Nescafé frappè con Baileys|€4.50|
drinks|Tè caldo|€3.00|Vari gusti.
drinks|Cioccolata calda|€3.00|
drinks|Granite Slush Puppies|€4.00|Vari gusti.
drinks|Milkshake|€5.50|Vaniglia, cioccolato, fragola, pistacchio, banana.
drinks|Bibite|€3.00|Coca Cola, Coca Cola Zero, Coca Cola Light, Sprite, aranciata, limonata, soda, acqua tonica.
drinks|Tè freddo|€3.00|Limone, pesca, verde.
drinks|Acqua in bottiglia 0,5L|€0.50|
drinks|Acqua in bottiglia 1L|€2.50|
drinks|Acqua frizzante 0,33L|€1.00|
drinks|Acqua frizzante 0,75L|€3.50|
drinks|Succhi|€4.00|Arancia, mela, ananas, ciliegia, tropicale.
drinks|Spremuta d'arancia fresca|€5.50|
drinks|Alfa alla spina 0,25L|€2.50|
drinks|Alfa alla spina 0,4L|€4.00|
drinks|Alfa bottiglia 0,33L|€2.80|
drinks|Fix bottiglia 0,33L|€2.80|
drinks|Mythos bottiglia 0,33L|€2.80|
drinks|Heineken bottiglia 0,33L|€2.80|
drinks|Amstel bottiglia 0,33L|€2.80|
drinks|Amstel Free bottiglia 0,33L|€2.80|
drinks|Amstel Radler bottiglia 0,33L|€3.50|
drinks|Corona bottiglia 0,33L|€4.50|
drinks|Fischer 0,33L|€4.50|
drinks|Bud bottiglia 0,33L|€4.50|
drinks|Sidro Milokleftis|€4.50|Ciliegia o mela.
drinks|Calice di vino|€4.00|Bianco, rosso, rosé.
drinks|Bottiglietta di vino (187 cc)|€4.50|Secco o amabile; bianco, rosso o rosé.
drinks|Caraffa 0,25L|€5.50|
drinks|Caraffa 0,5L|€8.50|
drinks|Calice di prosecco|€5.00|
drinks|Vini italiani in bottiglia|€19.00|Sangiovese, Prosecco, Pinot Grigio, Pignoletto.
drinks|Bicchiere di ouzo|€5.00|
drinks|Bicchiere di tsipouro|€5.00|
drinks|Long drink|€8.00|Rum e cola, Campari soda, vodka orange, gin tonic, Malibu pineapple.
drinks|Cocktail su richiesta|€10.00|`;

function parseMenu(raw: string, language: MenuLanguage): MenuSection[] {
  const grouped = new Map<string, MenuItem[]>();

  for (const line of raw.trim().split("\n")) {
    const [section, name, price, description] = line.split("|");
    const items = grouped.get(section) ?? [];
    items.push({ name, price, ...(description ? { description } : {}) });
    grouped.set(section, items);
  }

  return sectionOrder.map((id) => ({ id, title: sectionTitles[language][id], items: grouped.get(id) ?? [] }));
}

export const menuByLanguage: Record<MenuLanguage, MenuSection[]> = {
  en: parseMenu(english, "en"),
  it: parseMenu(italian, "it"),
};
