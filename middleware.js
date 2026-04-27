import jwt from "jsonwebtoken";

const SECRET = "secretKey";

export const authMiddleware = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.redirect("/users/login");
  }

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.log("JWT Error:", err.message);
    return res.redirect("/users/login");
  }
};

export const guestMiddleware = (req , res , next) =>{
    const token = req.cookies.token;

    if(token) return res.redirect("/users");

    next();
} 