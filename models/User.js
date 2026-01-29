import mongoose from "mongoose";

const {Schema} = mongoose

const userSchema = new Schema({
    userId: String,
})
mongoose.model('users',userSchema)
