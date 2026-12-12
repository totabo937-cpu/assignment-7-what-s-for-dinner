const recipes = [
    {
        title: "Caprese Sandwich", desc: "Fresh Italian sandwich with mozzarella, tomato, and basil", cuisine: "Italian", difficulty: "Easy", rating: 4.5, reviews: 189, image: "./img/caprese sandwich.avif",
        ingredients: ["1 ciabatta bread", "200g fresh mozzarella, sliced", "2 large tomatoes, sliced", "Fresh basil leaves", "3 tablespoons pesto", "2 tablespoons balsamic glaze", "Olive oil", "Salt and pepper"],
        instructions: ["Slice ciabatta bread in half horizontally.", "Toast bread lightly until just crispy.", "Spread pesto on both sides of bread.", "Layer mozzarella slices, tomato slices, and fresh basil leaves. ", "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.  "],
        nutrition: { Calories: " 480Kcal", Protein: "22g", Carbohydrates: "48g", Fat: "22g", Fiber: "3g", Sodium: "680mg" },
        tips: ["Use ripe, in-season tomatoes for best flavor", "Buffalo mozzarella is traditional but harder to slice", "Toast bread lightly - not too crispy", "Add prosciutto or salami for a heartier sandwich"]
    },

    {
        title: "Chicken Shawarma Wrap", desc: "Juicy spiced chicken wrapped with garlic sauce and pickles", cuisine: "Middle Eastern", difficulty: "Medium", rating: 4.7, reviews: 312, image: "./img/Chicken Shawarma Wrap.webp",
        ingredients: ["500g chicken breast, thinly sliced", "4 pita or tortilla wraps", "3 tablespoons yogurt", "2 teaspoons shawarma spice mix", "3 garlic cloves, minced", "Juice of 1 lemon", "Pickled cucumbers", "Garlic sauce (toum)", "2 tablespoons olive oil", "Salt and pepper"],
        instructions: ["Mix chicken with yogurt, spices, garlic, lemon juice, olive oil, salt and pepper.", "Marinate in the fridge for at least 2 hours.", "Cook chicken in a hot pan for 6-8 minutes until golden and cooked through.", "Warm the wraps for 30 seconds on each side.", "Spread garlic sauce, add chicken and pickles, then roll tightly."],
        nutrition: { Calories: "520Kcal", Protein: "38g", Carbohydrates: "42g", Fat: "20g", Fiber: "3g", Sodium: "840mg" },
        tips: ["Marinate overnight for deeper flavor", "Slice chicken thinly so it cooks evenly", "Toast the wrap on a dry pan for a crispy finish", "Add fries inside for a Lebanese-style wrap"]
    },
    {
        title: "Spaghetti Carbonara", desc: "Classic Roman pasta with eggs, cheese, and crispy pancetta", cuisine: "Italian", difficulty: "Medium", rating: 4.8, reviews: 421, image: "./img/Spaghetti Carbonara.webp",
        ingredients: ["400g spaghetti", "150g pancetta or guanciale, diced", "4 egg yolks plus 1 whole egg", "80g Pecorino Romano, grated", "Freshly ground black pepper", "Salt for pasta water"],
        instructions: ["Boil spaghetti in salted water until al dente; save 1 cup of pasta water.", "Fry pancetta in a pan until crispy and the fat is rendered.", "Whisk eggs, yolks, cheese and plenty of black pepper in a bowl.", "Toss hot pasta with pancetta off the heat.", "Add egg mixture and a splash of pasta water, stirring quickly until creamy."],
        nutrition: { Calories: "640Kcal", Protein: "28g", Carbohydrates: "70g", Fat: "26g", Fiber: "3g", Sodium: "720mg" },
        tips: ["Remove the pan from heat before adding eggs to avoid scrambling", "Never add cream - the sauce comes from eggs and cheese", "Use pasta water to adjust the creaminess", "Serve immediately while hot"]
    },
    {
        title: "Beef Tacos", desc: "Crispy tacos filled with seasoned beef, fresh salsa, and cheese", cuisine: "Mexican", difficulty: "Easy", rating: 4.6, reviews: 276, image: "./img/beef tacos.avif",
        ingredients: ["500g ground beef", "8 taco shells", "1 tablespoon taco seasoning", "1 cup shredded lettuce", "2 tomatoes, diced", "1 cup shredded cheddar", "1/2 cup sour cream", "1 small onion, diced", "1 tablespoon oil"],
        instructions: ["Heat oil in a pan and cook onion until soft.", "Add ground beef and brown for 6-8 minutes, breaking it up.", "Stir in taco seasoning and a splash of water; simmer 3 minutes.", "Warm taco shells in the oven for 3 minutes.", "Fill shells with beef, lettuce, tomato, cheese and sour cream."],
        nutrition: { Calories: "430Kcal", Protein: "26g", Carbohydrates: "28g", Fat: "24g", Fiber: "4g", Sodium: "710mg" },
        tips: ["Drain excess fat from the beef for lighter tacos", "Add lime juice for freshness", "Use warm shells to prevent cracking", "Top with jalapenos for extra heat"]
    },
    {
        title: "Chicken Tikka Masala", desc: "Tender grilled chicken in a rich, creamy spiced tomato sauce", cuisine: "Indian", difficulty: "Medium", rating: 4.8, reviews: 534, image: "./img/Chicken Tikka Masala.webp",
        ingredients: ["600g chicken thighs, cubed", "1 cup yogurt", "2 tablespoons tikka masala spice", "1 large onion, chopped", "4 garlic cloves, minced", "1 tablespoon grated ginger", "400g crushed tomatoes", "1/2 cup heavy cream", "2 tablespoons butter", "Fresh cilantro"],
        instructions: ["Marinate chicken in yogurt and half of the spices for 1 hour.", "Pan-sear or grill chicken until lightly charred; set aside.", "Melt butter and cook onion, garlic and ginger until golden.", "Add remaining spices and tomatoes; simmer 15 minutes.", "Stir in cream and chicken; simmer 10 minutes and garnish with cilantro."],
        nutrition: { Calories: "560Kcal", Protein: "36g", Carbohydrates: "18g", Fat: "38g", Fiber: "3g", Sodium: "780mg" },
        tips: ["Use chicken thighs for juicier results", "Blend the sauce for a silky texture", "Serve with basmati rice or warm naan", "A pinch of sugar balances the tomato acidity"]
    },
    {
        title: "Sushi Rolls", desc: "Homemade maki rolls with fresh salmon, cucumber, and avocado", cuisine: "Japanese", difficulty: "Hard", rating: 4.5, reviews: 198, image: "./img/Sushi Rolls.webp",
        ingredients: ["2 cups sushi rice", "3 tablespoons rice vinegar", "1 tablespoon sugar", "4 nori sheets", "200g fresh sashimi-grade salmon", "1 cucumber, cut into strips", "1 avocado, sliced", "Soy sauce", "Wasabi and pickled ginger"],
        instructions: ["Cook rice, then mix with vinegar, sugar and a pinch of salt; let cool.", "Place a nori sheet on a bamboo mat and spread rice evenly, leaving a 2cm edge.", "Lay salmon, cucumber and avocado in a line across the center.", "Roll tightly using the mat and seal the edge with a little water.", "Slice with a wet sharp knife and serve with soy sauce, wasabi and ginger."],
        nutrition: { Calories: "350Kcal", Protein: "16g", Carbohydrates: "54g", Fat: "8g", Fiber: "4g", Sodium: "620mg" },
        tips: ["Use only sashimi-grade fish", "Wet your hands to keep rice from sticking", "Do not overfill the roll", "Wipe the knife between each cut"]
    },
    {
        title: "Greek Salad", desc: "Refreshing salad with feta, olives, cucumber, and tomatoes", cuisine: "Greek", difficulty: "Easy", rating: 4.4, reviews: 154, image: "./img/Greek Salad.jpg",
        ingredients: ["3 ripe tomatoes, cut in wedges", "1 cucumber, sliced", "1 red onion, thinly sliced", "1 green bell pepper, sliced", "150g feta cheese", "1/2 cup Kalamata olives", "3 tablespoons olive oil", "1 tablespoon red wine vinegar", "1 teaspoon dried oregano", "Salt"],
        instructions: ["Place tomatoes, cucumber, onion and pepper in a large bowl.", "Add olives and toss gently.", "Whisk olive oil, vinegar, oregano and salt together.", "Pour dressing over the vegetables and toss.", "Top with a block of feta and a sprinkle of oregano."],
        nutrition: { Calories: "290Kcal", Protein: "9g", Carbohydrates: "14g", Fat: "23g", Fiber: "4g", Sodium: "760mg" },
        tips: ["Use the freshest summer vegetables", "Serve the feta in a slab, not crumbled, for authenticity", "Add the dressing right before serving", "Serve with warm pita bread"]
    },
    {
        title: "Pad Thai", desc: "Stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce", cuisine: "Thai", difficulty: "Medium", rating: 4.6, reviews: 263, image: "./img/Pad Thai.jpg",
        ingredients: ["250g flat rice noodles", "250g shrimp, peeled", "2 eggs", "2 tablespoons tamarind paste", "2 tablespoons fish sauce", "1 tablespoon sugar", "1 cup bean sprouts", "3 spring onions, sliced", "1/4 cup crushed peanuts", "Lime wedges", "2 tablespoons oil"],
        instructions: ["Soak noodles in warm water for 20 minutes, then drain.", "Mix tamarind, fish sauce and sugar to make the sauce.", "Stir-fry shrimp in hot oil until pink; push to the side and scramble the eggs.", "Add noodles and sauce; toss for 2-3 minutes.", "Add sprouts and spring onions, then serve topped with peanuts and lime."],
        nutrition: { Calories: "510Kcal", Protein: "27g", Carbohydrates: "68g", Fat: "14g", Fiber: "3g", Sodium: "980mg" },
        tips: ["Do not over-soak the noodles or they will turn mushy", "Cook in small batches over high heat", "Squeeze lime just before eating", "Swap shrimp for tofu to make it vegetarian"]
    },
    {
        title: "Classic Cheeseburger", desc: "Juicy beef patty with melted cheddar, pickles, and special sauce", cuisine: "American", difficulty: "Easy", rating: 4.7, reviews: 389, image: "./img/classic cheeseburger.jpg",
        ingredients: ["500g ground beef (80/20)", "4 burger buns", "4 slices cheddar cheese", "1 tomato, sliced", "Lettuce leaves", "Pickle slices", "1 small red onion, sliced", "2 tablespoons mayonnaise", "1 tablespoon ketchup", "Salt and pepper"],
        instructions: ["Divide beef into 4 balls and flatten into patties; season with salt and pepper.", "Cook patties in a hot pan or grill for 3-4 minutes per side.", "Top with cheese in the last minute so it melts.", "Toast the buns lightly.", "Mix mayo and ketchup, then assemble the burgers with all toppings."],
        nutrition: { Calories: "620Kcal", Protein: "34g", Carbohydrates: "36g", Fat: "38g", Fiber: "2g", Sodium: "890mg" },
        tips: ["Do not press the patty while cooking", "Make a small dent in the center to prevent puffing", "Use cold meat for juicier patties", "Let the burger rest 2 minutes before eating"]
    },
    {
        title: "Falafel Plate", desc: "Crispy chickpea fritters served with tahini sauce and fresh salad", cuisine: "Egyptian", difficulty: "Medium", rating: 4.7, reviews: 342, image: "./img/falafel plate.jpg",
        ingredients: ["2 cups dried chickpeas, soaked overnight", "1 onion, roughly chopped", "5 garlic cloves", "1 cup fresh parsley", "1/2 cup fresh cilantro", "2 teaspoons cumin", "1 teaspoon coriander", "1 teaspoon baking soda", "Oil for frying", "Tahini sauce", "Tomato and cucumber salad"],
        instructions: ["Drain soaked chickpeas and blend with onion, garlic, herbs and spices until coarse.", "Rest the mixture in the fridge for 30 minutes.", "Stir in baking soda and shape into small patties or balls.", "Fry in hot oil at 180°C for 3-4 minutes until deep golden.", "Serve with tahini sauce, salad and warm bread."],
        nutrition: { Calories: "420Kcal", Protein: "17g", Carbohydrates: "48g", Fat: "18g", Fiber: "12g", Sodium: "540mg" },
        tips: ["Use soaked raw chickpeas, never canned", "Do not blend into a paste - keep it slightly grainy", "Keep the oil temperature steady", "Add sesame seeds for extra crunch"]
    },
    {
        title: "Chicken Caesar Salad", desc: "Crisp romaine with grilled chicken, parmesan, and creamy Caesar dressing", cuisine: "American", difficulty: "Easy", rating: 4.5, reviews: 217, image: "./img/chicken caesar salad.jpg",
        ingredients: ["2 chicken breasts", "1 large romaine lettuce, chopped", "1/2 cup parmesan, shaved", "1 cup croutons", "1/3 cup Caesar dressing", "1 tablespoon olive oil", "Juice of 1/2 lemon", "Salt and pepper"],
        instructions: ["Season chicken with salt and pepper and brush with olive oil.", "Grill or pan-sear for 5-6 minutes per side until cooked through.", "Rest the chicken 5 minutes, then slice.", "Toss romaine with Caesar dressing and lemon juice.", "Top with chicken, croutons and parmesan."],
        nutrition: { Calories: "450Kcal", Protein: "40g", Carbohydrates: "16g", Fat: "25g", Fiber: "3g", Sodium: "820mg" },
        tips: ["Dry the lettuce well so the dressing sticks", "Make homemade croutons for better crunch", "Add anchovies for a traditional taste", "Dress the salad just before serving"]
    },
    {
        title: "Mushroom Risotto", desc: "Creamy Italian rice slow-cooked with mushrooms and parmesan", cuisine: "Italian", difficulty: "Hard", rating: 4.6, reviews: 175, image: "./img/mushroom risotto.jpg",
        ingredients: ["1.5 cups arborio rice", "300g mushrooms, sliced", "1 onion, finely chopped", "3 garlic cloves, minced", "1/2 cup white wine", "5 cups warm vegetable or chicken stock", "1/2 cup parmesan, grated", "3 tablespoons butter", "2 tablespoons olive oil", "Fresh parsley"],
        instructions: ["Sauté mushrooms in olive oil until golden; set aside.", "Cook onion and garlic in butter until soft.", "Add rice and toast for 2 minutes, then pour in the wine and stir until absorbed.", "Add warm stock one ladle at a time, stirring until each is absorbed (about 18-20 minutes).", "Stir in mushrooms, parmesan and a knob of butter; garnish with parsley."],
        nutrition: { Calories: "540Kcal", Protein: "14g", Carbohydrates: "75g", Fat: "20g", Fiber: "3g", Sodium: "690mg" },
        tips: ["Keep the stock warm the whole time", "Stir often for a creamy texture", "Do not wash the rice - the starch makes it creamy", "Finish with a little extra butter for richness"]
    }
];

const $ = id => document.getElementById(id);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };

let current = 0;
let saved = load("wfd-saved", []);
let history = load("wfd-history", []);
let settings = load("wfd-settings", { dark: false });

const gradients = ["#fcd9a8,#f4a261", "#fde68a,#f59e0b", "#fecaca,#f87171", "#bbf7d0,#4ade80"];
const diffClass = { Easy: "bg-success-subtle text-success-emphasis", Medium: "bg-warning-subtle text-warning-emphasis", Hard: "bg-danger-subtle text-danger-emphasis" };

function toast(msg) { $("toastBody").textContent = msg; bootstrap.Toast.getOrCreateInstance($("toast"), { delay: 2200 }).show(); }

function render() {
    const r = recipes[current];
    $("title").textContent = r.title;
    $("desc").textContent = r.desc;
    $("cuisine").textContent = r.cuisine;
    $("difficulty").textContent = r.difficulty;
    $("difficulty").className = "badge rounded-pill px-3 py-2 me-2 " + diffClass[r.difficulty];
    $("rating").textContent = r.rating;
    $("reviews").textContent = `(${r.reviews} reviews)`;

    $("recipeImg").style.backgroundImage = r.image ? `url("${r.image}")` : `linear-gradient(135deg, ${gradients[current % gradients.length]})`;
    $("ingredients").innerHTML = r.ingredients.map(i => `<li>${i}</li>`).join("");
    $("instructions").innerHTML = r.instructions.map(i => `<li>${i}</li>`).join("");
    $("nutrition").innerHTML = Object.entries(r.nutrition).map(([k, v]) => `<div class="col-6 col-md-3"><div class="stat"><strong>${v}</strong>${k}</div></div>`).join("");
    $("tips").innerHTML = r.tips.map(t => `<li class="mb-2">${t}</li>`).join("");
    updateSaveUI();
}


function show(i) {
    current = i;
    history = [recipes[i].title, ...history.filter(t => t !== recipes[i].title)].slice(0, 10);
    store("wfd-history", history);
    render();
}

function openDrawer(title, html) {
    $("drawerTitle").textContent = title;
    $("drawerBody").innerHTML = html;
    bootstrap.Offcanvas.getOrCreateInstance($("drawer")).show();
}

function recipeList(titles, empty) {
    if (!titles.length) return `<p class="text-secondary">${empty}</p>`;
    return `<div class="list-group">${titles.map(t => {
        const i = recipes.findIndex(r => r.title === t);
        return `<button class="list-group-item list-group-item-action" data-recipe="${i}">${recipes[i].img} ${t}</button>`;
    }).join("")}</div>`;
}


$("btnNext").onclick = () => {
    let n; do { n = Math.floor(Math.random() * recipes.length); } while (n === current && recipes.length > 1);
    show(n);
};


$("drawerBody").addEventListener("click", e => {
    const item = e.target.closest("[data-recipe]");
    if (item) { show(+item.dataset.recipe); bootstrap.Offcanvas.getInstance($("drawer")).hide(); }
    if (e.target.id === "clearHistory") { history = []; store("wfd-history", history); $("drawerBody").innerHTML = recipeList([], "No history yet."); }
});
$("drawerBody").addEventListener("change", e => {
    if (e.target.id === "darkSwitch") { settings.dark = e.target.checked; store("wfd-settings", settings); applyTheme(); }
});

function applyTheme() { document.body.classList.toggle("dark", settings.dark); }

applyTheme();
show(0);
