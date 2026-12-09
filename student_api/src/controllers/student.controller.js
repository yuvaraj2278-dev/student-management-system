
const mongoose = require("mongoose");
const Student = require("../models/Student.model");
const cloudinary = require("../config/cloudinary");

const isValidObjectId = (id) =>
    mongoose.Types.ObjectId.isValid(id);

// Upload image to Cloudinary
const upload_to_cloudinary = (file_buffer) => {
    return new Promise((resolve, reject) => {
        const upload_stream = cloudinary.uploader.upload_stream(
            {
                folder: "student_profiles",
                resource_type: "image"
            },
            (error, result) => {
                if (error) reject(error);
                else resolve(result);
            }
        );

        upload_stream.end(file_buffer);
    });
};

// Delete image from Cloudinary
const delete_from_cloudinary = async (public_id) => {
    if (public_id) {
        await cloudinary.uploader.destroy(public_id);
    }
};

// GET All Students
const getAllStudents = async (req, res, next) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });
    } catch (error) {
        next(error);
    }
};

// GET Student By ID
const getStudentById = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            data: student
        });
    } catch (error) {
        next(error);
    }
};

// POST Create Student
const createStudent = async (req, res, next) => {
    try {
        const { name, course, year } = req.body;
        let image_data = null;
        console.log(name, course, year)

        if (req.file) {
           image_data = await upload_to_cloudinary(req.file.buffer);
        }

        const newStudent = await Student.create({
            name,
            course,
            year,
            profile_image: image_data?.secure_url || "",
            image_public_id: image_data?.public_id || ""
        });
        console.log(newStudent)


        res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: newStudent
        });
    } catch (error) {
        next(error);
    }
};

// PUT Update Student
const updateStudent = async (req, res, next) => {
    try {
        const { name, course, year } = req.body;

        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        let image_data = null;

        if (req.file) {
            let image_data = await upload_to_cloudinary(req.file.buffer);

            await delete_from_cloudinary(student.image_public_id);

            student.profile_image = image_data.secure_url;
            student.image_public_id = image_data.public_id;
        }

        student.name = name;
        student.course = course;
        student.year = year;

        await student.save();

        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            data: student
        });
    } catch (error) {
        next(error);
    }
};

// PATCH Update Selected Details
const patchStudent = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        const allowedFields = ["name", "course", "year"];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                student[field] = req.body[field];
            }
        });

        if (req.file) {
            const image_data = await upload_to_cloudinary(req.file.buffer);

            await delete_from_cloudinary(student.image_public_id);

            student.profile_image = image_data.secure_url;
            student.image_public_id = image_data.public_id;
        }

        await student.save();

        res.status(200).json({
            success: true,
            message: "Student details updated successfully",
            data: student
        });
    } catch (error) {
        next(error);
    }
};

// DELETE Student
const deleteStudent = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        await delete_from_cloudinary(student.image_public_id);
        await student.deleteOne();

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    patchStudent,
    deleteStudent
};
