export const product = {
  name: 'Alienware Aurora 16',
  tagline: 'Next-gen performance gaming laptop',
  price: 2199,
  currency: 'USD',
  image: '/product.png',
  rating: 4.8,
  reviews: 1876,
  description:
    'Intel Core Ultra 9 and NVIDIA GeForce RTX 5080 drive a 16" QHD+ 240Hz display, cooled by Cryo-tech thermals with quad-fan airflow. Engineered to run every title maxed out without breaking a sweat.',
  specs: [
    { label: 'CPU', value: 'Core Ultra 9' },
    { label: 'GPU', value: 'RTX 5080' },
    { label: 'Display', value: '16" 240Hz' },
    { label: 'Memory', value: '32GB DDR5' },
  ],
}

export type Product = typeof product
