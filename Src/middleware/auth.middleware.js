import jwt from "jsonwebtoken";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/user.models.js";

export const verifyJWT = asyncHandler(async (req, res, next) => {
 try{
  // 1️⃣ Token cookies ya headers se lena
  const token =
    req.cookies?.accessToken ||
    req.header("Authorization")?.replace("Bearer ", "");

  // 2️⃣ Token nahi mila ❌
  if (!token) {
    throw new ApiError(401, "Unauthorized request");
  }

  // 3️⃣ Token verify karna
  const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

  // 4️⃣ User find karna (token se)
  const user = await User.findById(decodedToken?._id).select(
    "-password -refreshToken"
  );

  // 5️⃣ User nahi mila ❌
  if (!user) {
    throw new ApiError(401, "Invalid access token");
  }

  // 6️⃣ User ko req me attach karna
  req.user = user;

  // 7️⃣ Next middleware / controller call
  next();
}
catch(error)
{
    throw new ApiError(401,error?.message || "Invalid access token")
}
});
