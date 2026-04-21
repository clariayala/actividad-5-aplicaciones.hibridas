const express = require("express");
const ProductManager = require("./ProductManager");

const app = express();
const productManager = new ProductManager();
const PORT = 3000;

app.use(express.json());

// GET todos los productos
app.get("/api/products", (req, res) => {
  const products = productManager.getProducts();
  res.status(200).json(products);
});

// GET producto por id
app.get("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "ID inválido" });
  }

  const product = productManager.getProductById(id);

  if (!product) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  res.status(200).json(product);
});

// POST agregar producto
app.post("/api/products", (req, res) => {
  const { title, price } = req.body;

  if (!title || price === undefined) {
    return res.status(400).json({
      error: "Faltan datos obligatorios: title y price"
    });
  }

  const newProduct = productManager.addProduct({ title, price });
  res.status(201).json(newProduct);
});

// PUT actualizar producto
app.put("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "ID inválido" });
  }

  const { title, price } = req.body;

  const product = productManager.getProductById(id);

  if (!product) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  if (title === undefined && price === undefined) {
    return res.status(400).json({
      error: "Debes enviar al menos un dato para actualizar"
    });
  }

  const updatedProduct = productManager.updateProduct(id, { title, price });
  res.status(200).json(updatedProduct);
});

// DELETE eliminar producto
app.delete("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "ID inválido" });
  }

  const deletedProduct = productManager.deleteProductById(id);

  if (!deletedProduct) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  res.status(200).json({
    message: "Producto eliminado correctamente",
    product: deletedProduct
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});