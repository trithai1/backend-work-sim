let products = [
  { id: 1, productName: "t.v.", price: 500, createdAt: Date.now() },
  { id: 2, productName: "shoe", price: 10000, createdAt: Date.now() },
  { id: 3, productName: "goldfish", price: 1, createdAt: Date.now() },
];

export function getProducts(req, res) {
  return res.status(200).send(products);
};

export function createProduct(req, res) {
  const newProduct = req.body;
  products.push({ id: Date.now(), ...newProduct, createdAt: Date.now() });
  return res.status(200).send({ success: true, data: products, error: null});
};

export function deleteProduct(req, res) {
  const { id } = req.params;

  const item = products.find(id);
  products = products.filter((product) => product.id !== id);
  return res.status(204).send({ success: true, data: item });
};
