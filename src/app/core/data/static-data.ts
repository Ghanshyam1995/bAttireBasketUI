import { HeroSlide, SpecialDeal, Testimonial, DashboardConfig } from '../services/dashboard.service';
import { Product } from '../services/products.service';

export const STATIC_HERO_SLIDES: HeroSlide[] = [
  {
    id: '1',
    title: 'Discover Magical Kids Fashion',
    subtitle: 'Style Your Little Ones with Love',
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1200&h=600&fit=crop',
    link: '/products',
    buttonText: 'Shop Now'
  },
  {
    id: '2',
    title: 'New Arrivals - Spring Collection',
    subtitle: 'Fresh Styles for Every Adventure',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=600&fit=crop',
    link: '/products',
    buttonText: 'Explore Collection'
  },
  {
    id: '3',
    title: 'Special Discounts Up to 50%',
    subtitle: 'Limited Time Offer',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&h=600&fit=crop',
    link: '/products',
    buttonText: 'Shop Now'
  }
];

export const STATIC_SPECIAL_DEALS: SpecialDeal[] = [
  {
    id: '1',
    title: 'Flash Sale - 40% OFF',
    description: 'On all girls dresses',
    discount: 40,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=300&fit=crop',
    link: '/products?category=girls-dresses',
    validUntil: '2024-12-31'
  },
  {
    id: '2',
    title: 'Boys Collection - 30% OFF',
    description: 'Adventure-ready outfits',
    discount: 30,
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=300&fit=crop',
    link: '/products?category=boys',
    validUntil: '2024-12-31'
  },
  {
    id: '3',
    title: 'Buy 2 Get 1 Free',
    description: 'On selected items',
    discount: 33,
    image: 'https://images.unsplash.com/photo-1533450718592-29d45635f0a9?w=400&h=300&fit=crop',
    link: '/products',
    validUntil: '2024-12-31'
  }
];

export const STATIC_CATEGORIES = [
  { 
    id: 'boys', 
    name: 'Boys Collection', 
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=200&h=200&fit=crop',
    subcategories: [
      { id: 'boys-tshirts', name: 'T-Shirts' },
      { id: 'boys-pants', name: 'Pants' },
      { id: 'boys-hoodies', name: 'Hoodies' },
      { id: 'boys-shorts', name: 'Shorts' }
    ]
  },
  { 
    id: 'girls', 
    name: 'Girls Collection', 
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=200&fit=crop',
    subcategories: [
      { id: 'girls-dresses', name: 'Dresses' },
      { id: 'girls-skirts', name: 'Skirts' },
      { id: 'girls-tops', name: 'Tops' },
      { id: 'girls-leggings', name: 'Leggings' }
    ]
  },
  { id: 'boys-tshirts', name: 'Boys T-Shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop' },
  { id: 'girls-dresses', name: 'Girls Dresses', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200&h=200&fit=crop' },
  { id: 'boys-pants', name: 'Boys Pants', image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=200&h=200&fit=crop' },
  { id: 'girls-skirts', name: 'Girls Skirts', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=200&h=200&fit=crop' },
  { id: 'boys-hoodies', name: 'Boys Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a4?w=200&h=200&fit=crop' },
  { id: 'accessories', name: 'Accessories', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&h=200&fit=crop' }
];

export const STATIC_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Princess Crown Top',
    description: 'Comfortable and stylish t-shirt perfect for your little princess. Made with high-quality, breathable fabric.',
    price: 1899,
    originalPrice: 2499,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=800&fit=crop'
    ],
    category: 'Girls T-Shirts',
    categoryId: 'girls',
    brand: 'bAttire',
    size: ['XS', 'S', 'M', 'L', 'XL'],
    color: ['Pink', 'Blue', 'Purple', 'Yellow'],
    inStock: true,
    rating: 4.8,
    reviewCount: 127
  },
  {
    id: '2',
    name: 'Dinosaur Adventure Hoodie',
    description: 'Adventure-ready hoodie with vibrant blues and cool designs. Perfect for active boys.',
    price: 2899,
    originalPrice: 3499,
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a4?w=800&h=800&fit=crop'
    ],
    category: 'Boys Hoodies',
    categoryId: 'boys',
    brand: 'bAttire',
    size: ['S', 'M', 'L', 'XL'],
    color: ['Blue', 'Navy', 'Green'],
    inStock: true,
    rating: 4.6,
    reviewCount: 89
  },
  {
    id: '3',
    name: 'Space Explorer Pants',
    description: 'Durable pants perfect for space adventures. Comfortable fit with exciting patterns.',
    price: 2299,
    originalPrice: 2799,
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop'
    ],
    category: 'Boys Pants',
    categoryId: 'boys',
    brand: 'bAttire',
    size: ['S', 'M', 'L', 'XL'],
    color: ['Blue', 'Black', 'Grey'],
    inStock: true,
    rating: 4.7,
    reviewCount: 156
  },
  {
    id: '4',
    name: 'Floral Dream Dress',
    description: 'Beautiful floral pattern dress with elegant design. Perfect for special occasions.',
    price: 3299,
    originalPrice: 3999,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=800&fit=crop'
    ],
    category: 'Girls Dresses',
    categoryId: 'girls',
    brand: 'bAttire',
    size: ['XS', 'S', 'M', 'L'],
    color: ['Pink', 'Purple', 'Yellow'],
    inStock: true,
    rating: 4.9,
    reviewCount: 203
  },
  {
    id: '5',
    name: 'Superhero T-Shirt',
    description: 'Bold superhero designs on comfortable cotton fabric. Your little hero will love it!',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&h=800&fit=crop'
    ],
    category: 'Boys T-Shirts',
    categoryId: 'boys',
    brand: 'bAttire',
    size: ['S', 'M', 'L', 'XL'],
    color: ['Blue', 'Red', 'Black'],
    inStock: true,
    rating: 4.5,
    reviewCount: 94
  },
  {
    id: '6',
    name: 'Butterfly Magic Skirt',
    description: 'Playful skirt with butterfly patterns. Lightweight and comfortable for daily wear.',
    price: 1799,
    originalPrice: 2199,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=800&fit=crop'
    ],
    category: 'Girls Skirts',
    categoryId: 'girls',
    brand: 'bAttire',
    size: ['XS', 'S', 'M', 'L'],
    color: ['Pink', 'Purple', 'Yellow'],
    inStock: true,
    rating: 4.8,
    reviewCount: 118
  },
  {
    id: '7',
    name: 'Sporty Blue Hoodie',
    description: 'Cool blue hoodie with sporty design. Perfect for outdoor activities.',
    price: 2699,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a4?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a4?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&h=800&fit=crop'
    ],
    category: 'Boys Hoodies',
    categoryId: 'boys',
    brand: 'bAttire',
    size: ['S', 'M', 'L', 'XL'],
    color: ['Blue', 'Navy', 'Grey'],
    inStock: true,
    rating: 4.6,
    reviewCount: 87
  },
  {
    id: '8',
    name: 'Rainbow Unicorn Dress',
    description: 'Magical unicorn dress with rainbow colors. Made with soft, premium fabric.',
    price: 3599,
    originalPrice: 4299,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=800&fit=crop'
    ],
    category: 'Girls Dresses',
    categoryId: 'girls',
    brand: 'bAttire',
    size: ['XS', 'S', 'M', 'L'],
    color: ['Pink', 'Purple', 'Rainbow'],
    inStock: true,
    rating: 4.9,
    reviewCount: 245
  }
];

export const STATIC_TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    rating: 5,
    comment: 'Perfect for my daughter! Amazing quality and my 5-year-old absolutely loves it. The fabric is soft and comfortable.',
    image: 'https://i.pravatar.cc/150?img=47',
    productId: '1'
  },
  {
    id: '2',
    name: 'Rajesh Kumar',
    rating: 4,
    comment: 'Great value for money. Good quality product at reasonable price. Fits well and looks exactly like the picture.',
    image: 'https://i.pravatar.cc/150?img=12',
    productId: '2'
  },
  {
    id: '3',
    name: 'Anita Reddy',
    rating: 5,
    comment: 'Beautiful dress! My daughter received so many compliments. The quality is excellent and worth every rupee.',
    image: 'https://i.pravatar.cc/150?img=20',
    productId: '4'
  },
  {
    id: '4',
    name: 'Suresh Patel',
    rating: 4,
    comment: 'My son loves his new hoodie. Durable fabric and vibrant colors. Highly recommended!',
    image: 'https://i.pravatar.cc/150?img=33',
    productId: '2'
  }
];

// Get products with deals (have originalPrice)
export const getDealsProducts = (): Product[] => {
  return STATIC_PRODUCTS.filter(p => p.originalPrice && p.originalPrice > p.price);
};

export const STATIC_DASHBOARD_CONFIG: DashboardConfig = {
  heroSlider: STATIC_HERO_SLIDES,
  specialDeals: STATIC_SPECIAL_DEALS,
  featuredProducts: STATIC_PRODUCTS.slice(0, 4),
  recentlyViewed: STATIC_PRODUCTS.slice(2, 6),
  testimonials: STATIC_TESTIMONIALS,
  sections: {
    heroSlider: true,
    specialDeals: false, // Disable special deals section
    featuredProducts: true,
    recentlyViewed: true,
    testimonials: true
  },
  layout: {
    featuredProductsRows: 1,
    recentlyViewedRows: 1,
    testimonialsRows: 1
  }
};

