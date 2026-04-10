import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const schema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  category: String,
  stock: Number,
  status: Boolean,
  brand: String,
});

schema.plugin(mongoosePaginate);

export const ProductModel = mongoose.model("products", schema);
