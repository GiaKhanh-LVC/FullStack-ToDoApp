import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true, // delete blanks at the beginning and the ending
    },
    status: {
        type: String,
        enum: ["active", "complete"],
        default: "active"
    },
    completedAt: {
        type: Date,
        default: null,
    },
},
    {
        timestamps: true, // createAt and updateAt automaticly added
    }
);
const Task = mongoose.model("Task", taskSchema);
export default Task;