import { Router } from "express";
import { getProducts, createProduct, deleteProduct } from "../controllers/products.controller.js";

/**
 * HTTP Methods:
 *  - GET: fetching, getting some resource
 *  - POST: creating a new resource
 *  - DELETE: deleting a resource
 *  - PUT/PATCH: updating (partial, whole updates)
 */

const router = Router();

router.get("/", getProducts);

router.post("/", createProduct);

router.delete("/{id}", deleteProduct);

export default router;
