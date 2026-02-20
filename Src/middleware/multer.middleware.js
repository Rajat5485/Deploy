import multer from "multer";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

export const upload = multer({
  storage,
});
//This Multer middleware configures how uploaded files are handled on the server. It uses multer.diskStorage
//  to define where files should be saved and what their names should be. The destination function tells Multer 
// to store uploaded files in the public/temp folder, while the filename function keeps the original file name.
//  Finally, the upload middleware is exported so it can be used in routes to handle file uploads before the controller logic runs.