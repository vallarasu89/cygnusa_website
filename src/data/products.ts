export interface ProductItem {
  slug: string;
  name: string;
  shortDescription: string;
  status: 'Coming Soon' | 'Available';
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'hyperstock',
    name: 'HYPERSTOCK',
    shortDescription: 'Details to be added',
    status: 'Coming Soon',
  },
  {
    slug: 'hyper4mance',
    name: 'HYPER4MANCE',
    shortDescription: 'Details to be added',
    status: 'Coming Soon',
  },
  {
    slug: 'hyper-lx',
    name: 'HYPER-LX',
    shortDescription: 'Details to be added',
    status: 'Coming Soon',
  },
  {
    slug: 'flipintro',
    name: 'Flipintro',
    shortDescription: 'Details to be added',
    status: 'Coming Soon',
  },
];
