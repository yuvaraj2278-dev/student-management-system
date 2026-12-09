const express = require("express");
const router = express.Router();

const {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent
} = require("../controllers/student.controller");

const { validateStudent } = require("../middlewares/validate_student.middleware");
const { validateStudentId } = require("../middlewares/validateStudentId.middleware");
//const upload = require("../middlewares/multer.middleware");
const upload = require("../middlewares/upload.middleware");
// GET All Students
router.get("/", getAllStudents);
router.get("/:id", validateStudentId, getStudentById);
// POST Create Student
router.post("/", upload.single("profileImage"), validateStudent, createStudent);

// PUT Update Student
router.put("/:id", validateStudentId, upload.single("profileImage"), validateStudent, updateStudent);

// PATCH Update Selected Details
router.patch("/:id", validateStudentId, upload.single("profileImage"), patchStudent);

// DELETE Student
router.delete("/:id", validateStudentId, deleteStudent);

module.exports = router;