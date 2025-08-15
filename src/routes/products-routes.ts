import { myMiddleware } from "../middleware/my-middleware.js";
import { Router } from "express";
import { ProductsController } from "../controller/products-controller.js";

const productsController = new ProductsController();

const productsRoutes = Router();

productsRoutes.get("/", productsController.index);

productsRoutes.post("/", myMiddleware, productsController.create);

export { productsRoutes };
