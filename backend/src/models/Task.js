import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  status: {
    type: String,
    enum: ["active", "completed"],
    default: "active",
    },
    completeAt: {
        type: Date,
        default: null,
    },
},
{
    timestamps: true, //tự thêm createdAt và updatedAt
});

const Task = mongoose.model("Task", TaskSchema);

export default Task;