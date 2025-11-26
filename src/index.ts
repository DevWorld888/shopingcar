// src/index.ts
// Product class definition
class Product {
  constructor(public id: number, public name: string, public price: number) {
    console.log("Product created");
  }
  toStrng(): string {
    return `Product [id=${this.id}, name=${this.name}, price=${this.price}]`;
  }
}

// strategies/DiscountStrategy.ts
// DiscountStrategy interface definition

export interface DiscountStrategy {
  applyDiscount(price: number): number;
  getName(): string;
}

//Estrategias concretas

// without-discount.strategy.ts
// No discount strategy implementation\

class WithoutDiscount implements DiscountStrategy {
  applyDiscount(price: number): number {
    return price;
  }
  getName(): string {
    return "Without Discount";
  }
}

// discount percentual.strategy.ts
// Percentage discount strategy implementation

class PercentageDiscount implements DiscountStrategy {
  constructor(private percentage: number) {}
  applyDiscount(price: number): number {
    return price - (price * this.percentage) / 100;
  }
  getName(): string {
    return `Percentage Discount (${this.percentage}%)`;
  }
}

// fixed-amount-discount.strategy.ts
// Fixed amount discount strategy implementation
class FixedAmountDiscount implements DiscountStrategy {
  constructor(private amount: number) {}
  applyDiscount(price: number): number {
    return price - this.amount;
  }
  getName(): string {
    return `Fixed Amount Discount (${this.amount})`;
  }
}

// discount vip
// vip-discount.strategy.ts

class VIPDiscount implements DiscountStrategy {
  constructor(private percentage: number = 0.2) {}
  applyDiscount(price: number): number {
    const discount = price * this.percentage;
    return price - discount; // 20% discount for VIPs
  }
  getName(): string {
    return `VIP Discount (${this.percentage * 100}%)`;
  }
}

// shopping-cart.ts
// ShoppingCart class definition
class ShoppingCart {
  private products: Product[] = [];
  constructor(
    public owner: string,
    private discountStrategy: DiscountStrategy
  ) {}

  addProduct(product: Product): void {
    this.products.push(product);
  }

  getItems(): Product[] {
    return this.products;
  }

  getSubtotal(): number {
    return this.products.reduce((total, product) => total + product.price, 0);
  }

  getTotal(): number {
    const subtotal = this.getSubtotal();
    return this.discountStrategy.applyDiscount(subtotal);
  }

  printSummary(): void {
    console.log("====================================");
    console.log(`🧍 Owner: ${this.owner}`);
    console.log(`🎯 Discount Strategy: ${this.discountStrategy.getName()}`);
    console.log("🛒 Items:");
    
    if (this.products.length === 0) {
      console.log("  (no items)");
    } else {
      this.products.forEach((item, index) => {
        console.log(`  ${index + 1}. ${item.toString()}`);
      });
    }

    const subtotal = this.getSubtotal();
    const total = this.getTotal();
    const discountAmount = subtotal - total;

    console.log("------------------------------------");
    console.log(`Subtotal: $${subtotal.toFixed(2)}`);
    console.log(`Discount: -$${discountAmount.toFixed(2)}`);
    console.log(`Total:    $${total.toFixed(2)}`);
    console.log("====================================\n");
  }
}
