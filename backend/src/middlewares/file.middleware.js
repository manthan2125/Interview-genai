const multer = require("multer")


const upload = multer({
    storage:  multer.memoryStorage(),  // ye file temporary store krne ke liye
    limits: {
        fileSize: 3 * 1024 * 1024   // 3MB
    }
});

module.exports = upload;
 