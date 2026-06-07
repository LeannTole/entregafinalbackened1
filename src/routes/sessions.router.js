import { Router } from "express";
import passport from "passport";

const router = Router();

router.post(
  "/register",
  passport.authenticate("register", {
    failureRedirect: "/register",
  }),
  async (req, res) => {
    res.redirect("/login");
  },
);

router.post(
  "/login",
  passport.authenticate("login", {
    failureRedirect: "/login",
  }),
  async (req, res) => {
    req.session.user = {
      name: req.user.first_name,
      email: req.user.email,
      role: req.user.role,
    };

    res.redirect("/profile");
  },
);

router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

router.get(
  "/github",
  passport.authenticate("github", {
    scope: ["user:email"],
  }),
);

router.get(
  "/githubcallback",
  passport.authenticate("github", {
    failureRedirect: "/login",
  }),
  (req, res) => {
    req.session.user = {
      name: req.user.first_name,
      email: req.user.email,
      role: req.user.role,
    };

    res.redirect("/profile");
  },
);

export default router;
