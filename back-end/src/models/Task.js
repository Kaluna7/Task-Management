import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        maxlenght: 100
    },

    description: String,

    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },

    status: {
        type: String,
        enum: ["Todo","InProgress","Done"],
        default: "Todo"
    },

    dueDate: Date,
    
    createAt: {
        type: Date,
        default: Date.now
    },

    updateAt: Date,

    isDeleted: {
        type: Boolean,
        default: false
    }
})

export default mongoose.model("Task", taskSchema);