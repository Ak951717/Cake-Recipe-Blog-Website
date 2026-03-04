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
  }
];
