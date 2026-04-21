class ProductManager {
  constructor() {
    this.products = [
      { id: 1, title: "Producto 1", price: 1000 },
      { id: 2, title: "Producto 2", price: 2000 },
      { id: 3, title: "Producto 3", price: 3000 }
    ];
    this.nextId = 4;
  }

  getProducts() {
    return this.products;
  }

  getProductById(id) {
    return this.products.find(product => product.id === id);
  }

  addProduct(productData) {
    const newProduct = {
      id: this.nextId,
      ...productData
    };

    this.products.push(newProduct);
    this.nextId++;

    return newProduct;
  }

  updateProduct(id, updatedData) {
    const product = this.getProductById(id);

    if (!product) {
      return null;
    }

    if (updatedData.title !== undefined) {
      product.title = updatedData.title;
    }

    if (updatedData.price !== undefined) {
      product.price = updatedData.price;
    }

    return product;
  }

  deleteProductById(id) {
    const index = this.products.findIndex(product => product.id === id);

    if (index === -1) {
      return null;
    }

    const deletedProduct = this.products[index];
    this.products.splice(index, 1);

    return deletedProduct;
  }
}

module.exports = ProductManager;