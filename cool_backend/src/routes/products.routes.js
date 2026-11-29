import { Router } from "express";
import { readProducts, createProduct, updateProduct, deleteProduct } from "../controllers/products.controller.js";

/**
 * HTTP Methods:
 *  - GET: fetching, getting some resource
 *  - POST: creating a new resource
 *  - DELETE: deleting a resource
 *  - PUT/PATCH: updating (partial, whole updates)
 */

const router = Router();

router.post("/", createProduct);

router.get("{/:id}", readProducts);

router.put("/:id", updateProduct);

router.delete("/:id", deleteProduct);

export default router;
