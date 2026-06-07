import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as GithubStrategy } from "passport-github2";

import { UserModel } from "../models/User.js";
import { createHash, isValidPassword } from "../utils/bcrypt.js";

const initializePassport = () => {
  // REGISTER
  passport.use(
    "register",
    new LocalStrategy(
      {
        passReqToCallback: true,
        usernameField: "email",
      },
      async (req, email, password, done) => {
        try {
          const exists = await UserModel.findOne({ email });

          if (exists) {
            return done(null, false);
          }

          const user = await UserModel.create({
            first_name: req.body.first_name,
            last_name: req.body.last_name,
            age: req.body.age,
            email,
            password: createHash(password),
          });

          return done(null, user);
        } catch (error) {
          return done(error);
        }
      },
    ),
  );

  // LOGIN
  passport.use(
    "login",
    new LocalStrategy(
      {
        usernameField: "email",
      },
      async (email, password, done) => {
        try {
          const user = await UserModel.findOne({ email });

          if (!user) {
            return done(null, false);
          }

          if (!isValidPassword(user, password)) {
            return done(null, false);
          }

          return done(null, user);
        } catch (error) {
          return done(error);
        }
      },
    ),
  );

  // GITHUB (solo si existen las variables)
  if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
    passport.use(
      "github",
      new GithubStrategy(
        {
          clientID: process.env.GITHUB_CLIENT_ID,
          clientSecret: process.env.GITHUB_CLIENT_SECRET,
          callbackURL: process.env.GITHUB_CALLBACK_URL,
        },
        async (accessToken, refreshToken, profile, done) => {
          try {
            const email =
              profile.emails?.[0]?.value || `${profile.username}@github.com`;

            let user = await UserModel.findOne({ email });

            if (!user) {
              user = await UserModel.create({
                first_name: profile.displayName || profile.username,
                last_name: "GitHub",
                email,
                githubId: profile.id,
              });
            }

            return done(null, user);
          } catch (error) {
            return done(error);
          }
        },
      ),
    );
  }

  passport.serializeUser((user, done) => {
    done(null, user._id);
  });

  passport.deserializeUser(async (id, done) => {
    try {
      const user = await UserModel.findById(id);
      done(null, user);
    } catch (error) {
      done(error);
    }
  });
};

export default initializePassport;
