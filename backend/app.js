
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Complaint Schema
const Complaint = mongoose.model("Complaint", new mongoose.Schema({
    studentName: {type:String, required:true},
    rollNumber: {type:String, required:true},
    email: {type:String, required:true},
    category: {
        type:String,
        enum:["Classroom","Laboratory","Library","Washroom","Electricity","Internet","Other"],
        required:true
    },
    location: {type:String, required:true},
    description: {type:String, required:true},
    status: {
        type:String,
        enum:["Pending","In Progress","Resolved"],
        default:"Pending"
    }
}, {timestamps:true}));

// POST - Create Complaint
app.post("/api/complaints", async(req,res) => {
    try {
        const data = await Complaint.create(req.body);
        res.status(201).json(data);
    } catch(err) {
        res.status(400).json({error:err.message});
    }
});

// GET - All Complaints + Search + Filter
app.get("/api/complaints", async(req,res) => {
    try {
        const {rollNumber, category, status} = req.query;
        let filter = {};

        if(rollNumber) filter.rollNumber = {$regex:rollNumber, $options:"i"};
        if(category) filter.category = category;
        if(status) filter.status = status;

        const data = await Complaint.find(filter).sort({createdAt:-1});
        res.json(data);
    } catch(err) {
        res.status(500).json({error:err.message});
    }
});

// GET - Single Complaint
app.get("/api/complaints/:id", async(req,res) => {
    try {
        const data = await Complaint.findById(req.params.id);
        if(!data) return res.status(404).json({message:"Not found"});
        res.json(data);
    } catch(err) {
        res.status(400).json({error:err.message});
    }
});

// PUT - Update Complaint
app.put("/api/complaints/:id", async(req,res) => {
    try {
        const data = await Complaint.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true, runValidators:true}
        );
        if(!data) return res.status(404).json({message:"Not found"});
        res.json(data);
    } catch(err) {
        res.status(400).json({error:err.message});
    }
});

// DELETE - Complaint
app.delete("/api/complaints/:id", async(req,res) => {
    try {
        const data = await Complaint.findByIdAndDelete(req.params.id);
        if(!data) return res.status(404).json({message:"Not found"});
        res.json({message:"Deleted successfully"});
    } catch(err) {
        res.status(400).json({error:err.message});
    }
});

// Dashboard API
app.get("/api/dashboard", async(req,res) => {
    try {
        const total = await Complaint.countDocuments();
        const pending = await Complaint.countDocuments({status:"Pending"});
        const progress = await Complaint.countDocuments({status:"In Progress"});
        const resolved = await Complaint.countDocuments({status:"Resolved"});

        res.json({total,pending,progress,resolved});
    } catch(err) {
        res.status(500).json({error:err.message});
    }
});

app.get("/", (req,res) => {
    res.send("Campus Complaint API Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on " + PORT));
