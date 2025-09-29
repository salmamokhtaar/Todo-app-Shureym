import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title Is Required"]
    },
    description: {
        type: String,
        default: "",
        maxlength: [2000, "Description is too long"]
    },
    priority: {
        type: String,
        enum: ["low", "high", "medium"],
        default: "medium"
    },
    completed: {
        type: Boolean,
        default: false
    },
     dueDate: 
     { 
        type: Date,
         default: null 
        }

},
    { timestamps: true }

)

export default mongoose.model("Todo", TodoSchema);