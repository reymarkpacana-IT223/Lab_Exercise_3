import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})

export class AppComponent {

  cartCount = signal(0);
  totalPrice = signal(0);

  selectedCategory = 'All';

  addToCart(price: number, name: string) {

    this.cartCount.set(this.cartCount() + 1);

    this.totalPrice.set(this.totalPrice() + price);

    alert(name + " added to cart!");
  }

  buyNow(name: string) {
    alert("Redirecting to purchase page for " + name);
  }

}
