import { writeFileSync, mkdirSync } from 'fs';

// Task 3: Fridge Raid Breakfast Recipe
// FIXED: Cheese-on-pan logic for crispy crust, lid/plate option for students

mkdirSync('output', { recursive: true });

const recipe = `Crispy-Cheese Spinach Egg Toast (~38g protein | 9 min | 1 pan)

Ingredients (1 serving):
- 3 large eggs (~18g)
- 100g plain Greek yogurt (~10g)
- 30g shredded cheddar (~7g)
- 1 slice whole wheat bread (~3g)
- 1/2 cup frozen spinach
- 1 tsp butter, 1/4 tsp garlic powder, pinch chili flakes, salt & pepper

Steps:
1. Toast bread in dry pan over medium heat (2 min); plate it.
2. Mix yogurt with half the garlic powder and a pinch of salt; spread thick on toast.
3. Melt butter in same pan; cook frozen spinach 2 min until dry.
4. Spread spinach, scatter cheddar onto the hot pan, crack 3 eggs on top, season with salt, pepper, remaining garlic, and chili flakes.
5. Cover (lid or plate) 3 min until whites set, yolks stay jammy, and cheese forms a crispy golden crust.
6. Slide onto garlic-yogurt toast and eat hot.`;

writeFileSync('output/entry.txt', recipe, { encoding: 'utf8', flag: 'w' });

console.log(`Entry created: ${recipe.length} characters (safe margin: ${1000 - recipe.length} chars)`);
