import jwt from "jsonwebtoken";

const SECRET = "secretKey";

export const authMiddleware = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.redirect("/auth/login");
  }

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.log("JWT Error:", err.message);
    return res.redirect("/auth/login");
  }
};

export const guestMiddleware = (req, res, next) => {
  const token = req.cookies.token;

  if (token) return res.redirect("/users");

  next();
};

export const authStatus = (req, res, next) => {
  const token = req.cookies.token;

  if (token) {
    try {
      const user = jwt.verify(token, "secretKey");
      res.locals.user = user;
    } catch (err) {
      res.locals.user = null;
    }
  } else {
    res.locals.user = null;
  }

  next();
};
