import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.originalname + "-" + unique + path.extname(file.originalname),
    );
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /pdf/;
  const mimeType = allowedTypes.test(file.mimetype);
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase(),
  );

  if (mimeType && extname) {
    return cb(null, true);
  } else {
    cb(new Error("Only pdf files are allowed"));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 6 * 1024 * 1024 }, // 6mb
  fileFilter,
});

export default upload;
