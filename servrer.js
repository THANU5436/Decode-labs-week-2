const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
    {
        id: 1,
        name: "Thanu",
        course: "Full Stack"
    }
];

app.get("/", (req, res) => {
    res.send("Backend API Running");
});

app.get("/students", (req, res) => {
    res.status(200).json(students);
});

app.post("/students", (req, res) => {

    const { id, name, course } = req.body;

    if (!id || !name || !course) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    students.push({
        id,
        name,
        course
    });

    res.status(201).json({
        message: "Student Added Successfully",
        student: req.body
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});