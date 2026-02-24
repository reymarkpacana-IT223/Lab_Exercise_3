import { Component, signal } from '@angular/core';

interface Product {
  name: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'SHonlinE';

  cartCount = signal(0);

  products: Product[] = [
    { name: '(SNEAKERS) - NEWBalance', price: 3500, image: 'newbalance.jpg' },
    { name: "(LOAFERS) MEN's Loafers", price: 3799, image: 'loafers.jpg' },
    { name: '(BOOTS) Shorty Iv Boots Black', price: 7499, image: 'boots.jpg' },
    { name: '(OXFORDS) Singleton Oxford Shoes', price: 2500, image: 'oxfords.jpg' },
    { name: '(SANDALS) Danna Chunky Sandals', price: 1439, image: 'sandals.jpg' },
    { name: '(SLIPPERS) SCOTTIE SLIDERS', price: 1099, image: 'slippers.jpg' },
    { name: '(CASUAL) Shoes BLUE', price: 1099, image: 'casual.jpg' },
    { name: '(NIKE) 18 Womens Road Running Shoes', price: 4716, image: 'nike.jpg' },
    { name: '(PUMA) Speedcat OG', price: 7130, image: 'puma.jpg' },
    { name: '(ADIDAS) WMNS Samba LT Black White', price: 7300, image: 'adidas.jpg' },
  ];

  addToCart(product: Product) {
    this.cartCount.set(this.cartCount() + 1);
    alert(`${product.name} added to cart!`);
  }

  buyNow(product: Product) {
    alert(`Redirecting to purchase page for ${product.name}...`);
  }
}

