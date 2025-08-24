import mongoose from 'mongoose';

const TodoSchema = mongoose.Schema({
    todo: {
        type: String,
        required: true
    },
    Completed: {
        type:Boolean,
        default:false
    }

}, { timestamps: true });

export const TODO = mongoose.model("TODO", TodoSchema)