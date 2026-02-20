import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    
    if (!localFilePath) return null;
    console.log(localFilePath)

    const fixedPath = localFilePath.replace(/\\/g, "/");
    console.log("📤 Uploading file:", fixedPath);

    const response = await cloudinary.uploader.upload(fixedPath, {
      resource_type: "auto",
    });

   // console.log("✅ Uploaded:", response.secure_url);

    if (fs.existsSync(localFilePath)) { 
      fs.unlinkSync(localFilePath);
    }

    return response;
  } catch (error) {
    console.log("❌ CLOUDINARY ERROR FULL:", error); // 🔥 IMPORTANT

    if (localFilePath && fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }

    return null;
  }
};

export { uploadOnCloudinary };
//Ye code local file ko Cloudinary par upload karta hai aur upload ke baad local file delete kar deta hai.