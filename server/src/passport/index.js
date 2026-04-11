import passport from "passport";
import { Strategy as GithubStrategy } from "passport-github2";
import { User } from "../models/user.models.js";
import { ApiError } from "../utils/ApiError.js";
import { userLoginType, userRolesEnum } from "../constant.js";

// ================= SERIALIZE =================
passport.serializeUser((user, next) => {
  next(null, user._id);
});

// ================= DESERIALIZE =================
passport.deserializeUser(async (id, next) => {
  try {
    const user = await User.findById(id);

    if (user) {
      next(null, user);
    } else {
      next(new ApiError(404, "User does not exist"), null);
    }
  } catch (error) {
    next(
      new ApiError(
        500,
        "Something went wrong while deserializing user: " + error
      ),
      null
    );
  }
});

// ================= GITHUB STRATEGY =================
passport.use(
  new GithubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID || "dummy",
      clientSecret: process.env.GITHUB_CLIENT_SECRET || "dummy",
      callbackURL:
        process.env.GITHUB_CALLBACK_URL ||
        "http://localhost:5000/auth/github/callback",
    },
    async (accessToken, refreshToken, profile, next) => {
      try {
        const email = profile._json.email;

        // ===== CHECK EXISTING USER =====
        const user = await User.findOne({ email });

        if (user) {
          if (user.loginType !== userLoginType.GITHUB) {
            return next(
              new ApiError(
                400,
                `You already registered using ${user.loginType}. Use that method.`
              ),
              null
            );
          }
          return next(null, user);
        }

        // ===== EMAIL NOT AVAILABLE =====
        if (!email) {
          return next(
            new ApiError(
              400,
              "No public email found in GitHub account"
            ),
            null
          );
        }

        // ===== CHECK USERNAME =====
        const userNameExist = await User.findOne({
          username: profile.username,
        });

        // ===== CREATE USER =====
        const createUser = await User.create({
          email: email,
          password: profile._json.node_id, // dummy password
          username: userNameExist
            ? email.split("@")[0]
            : profile.username,
          isEmailVerified: true,
          role: userRolesEnum.USER,
          avatar: profile._json.avatar_url,
          loginType: userLoginType.GITHUB,
        });

        if (!createUser) {
          return next(
            new ApiError(500, "Error while registering user"),
            null
          );
        }

        return next(null, createUser);
      } catch (error) {
        return next(
          new ApiError(500, "GitHub Auth Error: " + error),
          null
        );
      }
    }
  )
);