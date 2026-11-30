const STORAGE_KEY = 'lace_shop_cart_v1';

class ShoppingCart {
  constructor() {
    this.items = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
  }

  addItem(product, size) {
    const key = `${product.id}-${size}`;
    const existing = this.items.find((item) => item.key === key);

    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({
        key,
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size,
        quantity: 1
      });
    }
    this.save();
  }

  updateQuantity(key, delta) {
    const index = this.items.findIndex((item) => item.key === key);
    if (index === -1) return;

    this.items[index].quantity += delta;
    if (this.items[index].quantity <= 0) {
      this.items.splice(index, 1);
    }
    this.save();
  }

  removeItem(key) {
    this.items = this.items.filter((item) => item.key !== key);
    this.save();
  }

  clear() {
    this.items = [];
    this.save();
  }

  getTotalCount() {
    return this.items.reduce((acc, item) => acc + item.quantity, 0);
  }

  getSubtotal() {
    return this.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }

  getShipping() {
    const subtotal = this.getSubtotal();
    if (subtotal === 0) return 0;
    return subtotal >= 1299 ? 0 : 149;
  }

  getTotal() {
    return this.getSubtotal() + this.getShipping();
  }
}
