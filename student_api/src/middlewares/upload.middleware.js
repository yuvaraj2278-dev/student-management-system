
const multer = require('multer');
const path = require('path');

// Store files in memory
const storage = multer.memoryStorage();

// Allowed extensions
const allowed_extensions = ['.jpg', '.jpeg', '.png', '.webp'];

// File validation
const fileFilter = (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    const allowed_types = [
        'image/jpeg',
        'image/png',
        'image/webp'
    ];

    if (
        allowed_extensions.includes(extension) &&
        allowed_types.includes(file.mimetype)
    ) {
        cb(null, true);
    } else {
        cb(new Error('Only .jpg, .jpeg, .png, .webp type images are allowed'));
    }
};

// Multer configuration
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 2 * 1024 * 1024,
        files: 1
    },
    fileFilter: fileFilter
});

// Export upload
module.exports = upload;
