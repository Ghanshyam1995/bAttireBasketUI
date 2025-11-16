export interface ProductReview {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userImage?: string;
  rating: number;
  title: string;
  comment: string;
  verified: boolean;
  date: string;
  helpful: number;
  size?: string;
  color?: string;
}

export const STATIC_REVIEWS: ProductReview[] = [
  {
    id: '1',
    productId: '1',
    userId: '1',
    userName: 'Priya Sharma',
    userImage: 'https://i.pravatar.cc/150?img=47',
    rating: 5,
    title: 'Perfect for my daughter!',
    comment: 'Amazing quality and my 5-year-old daughter absolutely loves it. The fabric is soft and comfortable, perfect for daily wear.',
    verified: true,
    date: '2024-01-15',
    helpful: 12,
    size: 'M',
    color: 'Pink'
  },
  {
    id: '2',
    productId: '1',
    userId: '2',
    userName: 'Anita Reddy',
    userImage: 'https://i.pravatar.cc/150?img=20',
    rating: 5,
    title: 'Beautiful and comfortable',
    comment: 'The color is vibrant and the material is excellent. My daughter looks adorable in it!',
    verified: true,
    date: '2024-01-20',
    helpful: 8,
    size: 'L',
    color: 'Pink'
  },
  {
    id: '3',
    productId: '2',
    userId: '3',
    userName: 'Rajesh Kumar',
    userImage: 'https://i.pravatar.cc/150?img=12',
    rating: 4,
    title: 'Great value for money',
    comment: 'Good quality product at reasonable price. Fits well and looks exactly like the picture.',
    verified: true,
    date: '2024-01-10',
    helpful: 8,
    size: 'L',
    color: 'Blue'
  },
  {
    id: '4',
    productId: '2',
    userId: '4',
    userName: 'Suresh Patel',
    userImage: 'https://i.pravatar.cc/150?img=33',
    rating: 4,
    title: 'My son loves it',
    comment: 'My son loves his new hoodie. Durable fabric and vibrant colors. Highly recommended!',
    verified: true,
    date: '2024-01-18',
    helpful: 5,
    size: 'M',
    color: 'Blue'
  },
  {
    id: '5',
    productId: '4',
    userId: '5',
    userName: 'Meera Singh',
    userImage: 'https://i.pravatar.cc/150?img=68',
    rating: 5,
    title: 'Absolutely gorgeous!',
    comment: 'The dress is beautiful and well-made. Perfect for special occasions. Highly satisfied!',
    verified: true,
    date: '2024-01-22',
    helpful: 15,
    size: 'M',
    color: 'Pink'
  }
];

