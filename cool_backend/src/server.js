// initalized our backend application (node app, with express framework)
import express from "express";
import ProductsRouter from "./routes/products.routes.js";
import { healthCheck } from "./controllers/general.controller.js";


const app = express();

// middlewhere that parses any json request to js object. else you'd have to use JSON.parse or req.body.json()
app.use(express.json());

app.use((req, res, next) => {
  console.log("Request coming in");
  next();
});

app.get("/", healthCheck);

app.use("/products", ProductsRouter);

app.listen(process.env.PORT, () => console.log(`Server starting on port: ${process.env.PORT}`));
