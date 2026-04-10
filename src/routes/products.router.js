import { Router } from "express";
import { ProductModel } from "../models/Product.js";

const router = Router();

router.get("/", async (req, res) => {
  let { limit = 10, page = 1, sort, query } = req.query;

  const filter = {};

  if (query) {
    if (query === "true" || query === "false") {
      filter.status = query === "true";
    } else {
      filter.category = query;
    }
  }

  const sortOption = {};
  if (sort === "asc") sortOption.price = 1;
  if (sort === "desc") sortOption.price = -1;

  const result = await ProductModel.paginate(filter, {
    limit,
    page,
    sort: sortOption,
    lean: true,
  });

  const baseUrl = `${req.protocol}://${req.get("host")}${req.baseUrl}`;

  res.json({
    status: "success",
    payload: result.docs,
    totalPages: result.totalPages,
    prevPage: result.prevPage,
    nextPage: result.nextPage,
    page: result.page,
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
    prevLink: result.hasPrevPage ? `${baseUrl}?page=${result.prevPage}` : null,
    nextLink: result.hasNextPage ? `${baseUrl}?page=${result.nextPage}` : null,
  });
});

export default router;
