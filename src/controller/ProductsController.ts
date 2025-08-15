import { Request, Response } from "express";
import { AppError } from "../utils/AppError.js";
import { z } from "zod";
class ProductsController {
  index(request: Request, response: Response) {
    const { page, limit } = request.query;

    response.send(`Pagina ${page} de ${limit}`);
  }

  create(request: Request, response: Response) {
    const bodySchema = z.object({
      name: z
        .string({ required_error: "Nome do produto é obrigatório" })
        .trim()
        .min(5, { message: "O nome deve ter no minimo 5 caracteres" }),
      price: z
        .number({ required_error: "Preço do produto é obrigatório" })
        .positive({ message: "O preço deve ser maior que 0" }),
    });

    const { name, price } = bodySchema.parse(request.body);
    // throw new AppError("Erro ao criar o produto");

    response.status(201).json({ name, price, user_id: request.user_id });
  }
}

export { ProductsController };
