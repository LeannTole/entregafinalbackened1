import express from "express";
import { engine } from "express-handlebars";
import dotenv from "dotenv";

import session from "express-session";
import MongoStore from "connect-mongo";

import passport from "passport";

import { connectDB } from "./config/db.js";
import initializePassport from "./config/passport.config.js";

import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";
import viewsRouter from "./routes/views.router.js";
import sessionsRouter from "./routes/sessions.router.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.use(
  session({
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URL,
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  }),
);

initializePassport();

app.use(passport.initialize());
app.use(passport.session());

app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);
app.use("/api/sessions", sessionsRouter);

app.use("/", viewsRouter);

connectDB();

app.listen(process.env.PORT || 8080, () => {
  console.log("Servidor iniciado");
});
