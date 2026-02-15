import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";
import { user } from "../models/user.js";

const authBook = async (req, res,next) => {
  const { authorization } = req.headers;
  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  const token = authorization.split(" ")[1];

  try {
    const {_id} = jwt.verify(token,process.env.JWT_SECRET);
    req.user = await user.findOne({_id}).select("_id");
    next();
  } catch (error) {
    res.status(403).json({ message: "Invalid token" });
  }
};

export default authBook;
