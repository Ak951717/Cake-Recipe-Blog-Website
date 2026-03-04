export interface Recipe {
  id: string;
  title: string;
  description: string;
  category: string;
  occasion: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  prepTime: string;
  cookTime: string;
  servings: number;
  rating: number;
  reviews: number;
  image: string;
  ingredients: string[];
  steps: string[];
  notes?: string;
  tags: string[];
  featured?: boolean;
}

export const recipes: Recipe[] = [
  {
    id: 'elegant-white-cake',
    title: 'The Signature White Velvet Cake',
    description: 'A luxurious, multi-tiered masterpiece with delicate Swiss meringue buttercream and edible floral decorations.',
    category: 'Cakes',
    occasion: 'Weddings',
    difficulty: 'Advanced',
    prepTime: '45 mins',
    cookTime: '35 mins',
    servings: 12,
    rating: 4.9,
    reviews: 128,
    image: '/images/hero-cake.png',
    ingredients: [
      '3 cups cake flour',
      '2 cups granulated sugar',
      '1 tbsp baking powder',
      '1/2 tsp salt',
      '1 cup unsalted butter, softened',
      '1 1/4 cups whole milk',
      '2 tsp vanilla bean paste',
      '6 large egg whites'
    ],
    steps: [
      'Preheat oven to 350°F (175°C) and grease three 8-inch cake pans.',
      'Sift together the cake flour, baking powder, and salt. Set aside.',
      'In a large bowl, cream the butter and sugar until light and fluffy.',
      'Gradually add the dry ingredients alternately with the milk, beginning and ending with the dry ingredients.',
      'In a separate bowl, whisk egg whites to soft peaks and gently fold into the batter.',
      'Divide batter evenly between pans and bake for 30-35 minutes.',
      'Let cool completely before frosting with Swiss meringue buttercream.'
    ],
    notes: 'For the best texture, ensure all ingredients are at room temperature before starting.',
    tags: ['Wedding', 'Vanilla', 'Elegant'],
    featured: true
  },
  {
    id: 'decadent-chocolate-raspberry',
    title: 'Midnight Chocolate Raspberry Cake',
    description: 'Rich dark chocolate layers with a luscious raspberry filling and deep cocoa ganache.',
    category: 'Cakes',
    occasion: 'Anniversary',
    difficulty: 'Medium',
    prepTime: '30 mins',
    cookTime: '40 mins',
    servings: 10,
    rating: 4.8,
    reviews: 85,
    image: '/images/chocolate-cake.png',
    ingredients: [
      '2 cups all-purpose flour',
      '2 cups sugar',
      '3/4 cup unsweetened cocoa powder',
      '2 tsp baking soda',
      '1 tsp espresso powder',
      '1 cup buttermilk',
      '1/2 cup vegetable oil',
      '2 eggs',
      '1 cup boiling water',
      '2 cups fresh raspberries'
    ],
    steps: [
      'Whisk dry ingredients including espresso powder in a large bowl.',
      'Add buttermilk, oil, and eggs; beat until smooth.',
      'Slowly stir in the boiling water. Batter will be thin.',
      'Pour into pans and bake at 350°F for 35-40 minutes.',
      'Fill layers with fresh raspberry reduction and frost with chocolate ganache.'
    ],
    tags: ['Chocolate', 'Fruity', 'Indulgent']
  },
  {
    id: 'lemon-lavender-tart',
    title: 'Lemon Lavender Dreams Tart',
    description: 'A zesty, refreshing lemon curd tart infused with organic culinary lavender on a buttery shortbread crust.',
    category: 'Tarts',
    occasion: 'Spring Brunch',
    difficulty: 'Easy',
    prepTime: '20 mins',
    cookTime: '25 mins',
    servings: 8,
    rating: 4.7,
    reviews: 52,
    image: '/images/lemon-tart.png',
    ingredients: [
      '1 1/2 cups all-purpose flour',
      '1/2 cup powdered sugar',
      '3/4 cup cold butter, cubed',
      '4 large lemons, juiced and zested',
      '1 cup granulated sugar',
      '4 large eggs',
      '1 tsp dried culinary lavender'
    ],
    steps: [
      'Pulse flour, powdered sugar, and butter in a food processor until it looks like crumbs.',
      'Press into a tart pan and bake at 350°F for 15 minutes.',
      'Whisk lemon juice, zest, granulated sugar, eggs, and lavender together.',
      'Pour into the crust and bake for another 10-15 minutes until set.',
      'Garnish with fresh lavender and lemon zest before serving.'
    ],
    tags: ['Zesty', 'Floral', 'Fresh']
  },
  {
    id: 'classic-vanilla-cupcakes',
    title: 'Nostalgic Vanilla Bean Cupcakes',
    description: 'Perfectly moist vanilla bean cupcakes topped with a cloud-like whipped vanilla buttercream.',
    category: 'Cupcakes',
    occasion: 'Birthdays',
    difficulty: 'Easy',
    prepTime: '15 mins',
    cookTime: '18 mins',
    servings: 12,
    rating: 4.9,
    reviews: 210,
    image: '/images/hero-cake.png', // Reusing hero image for now
    ingredients: [
      '1 1/2 cups cake flour',
      '1 cup sugar',
      '1 1/2 tsp baking powder',
      '1/2 cup butter, softened',
      '1/2 cup whole milk',
      '1 tbsp vanilla bean paste',
      '2 eggs'
    ],
    steps: [
      'Whisk dry ingredients in a bowl.',
      'Add butter, milk, and eggs; beat for 2 minutes.',
      'Fill cupcake liners 2/3 full.',
      'Bake at 350°F for 18 minutes.',
      'Frost with vanilla buttercream when cool.'
    ],
    tags: ['Classic', 'Sweet', 'Vanilla']
  },
  {
    id: 'strawberry-summer-cake',
    title: 'Summer Strawberry Cream Cake',
    description: 'Light sponge cake layered with fresh farm-picked strawberries and stabilized chantilly cream.',
    category: 'Cakes',
    occasion: 'Summer Parties',
    difficulty: 'Medium',
    prepTime: '40 mins',
    cookTime: '30 mins',
    servings: 8,
    rating: 4.8,
    reviews: 45,
    image: '/images/chocolate-cake.png', // Reusing chocolate image for now
    ingredients: [
      '2 cups all-purpose flour',
      '1 1/2 cups sugar',
      '1 tbsp baking powder',
      '1/2 cup butter, melted',
      '1 cup milk',
      '3 cups fresh strawberries, sliced',
      '2 cups heavy cream'
    ],
    steps: [
      'Bake two 8-inch sponges and cool.',
      'Whip heavy cream with powdered sugar until stiff peaks form.',
      'Layer strawberries and cream between sponges.',
      'Top with more cream and whole strawberries.',
      'Chill for 1 hour before serving.'
    ],
    tags: ['Fruity', 'Light', 'Summer']
  }
];
