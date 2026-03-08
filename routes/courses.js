import express from "express";
import { supabase } from "../supabaseClient.js";
import validateEnrollment from "../middleware/validateEnrollment.js";

const router = express.Router();

router.get("/courses", async (req, res) => {

    try {

        const { data, error } = await supabase
            .from("courses")
            .select("*");

        if (error) throw error;

        res.json(data);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

router.post("/enroll", validateEnrollment, async (req, res) => {

    try {

        const { student_name, course_id } = req.body;

        const { data, error } = await supabase
            .from("enrollments")
            .insert([{ student_name, course_id }])
            .select();

        if (error) throw error;

        res.status(201).json({
            message: "Student enrolled successfully",
            data
        });

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

router.get("/courses/:id/enrollments", async (req, res) => {

    try {

        const courseId = req.params.id;

        const { data, error } = await supabase
            .from("enrollments")
            .select("*")
            .eq("course_id", courseId);

        if (error) throw error;

        res.json(data);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

export default router;