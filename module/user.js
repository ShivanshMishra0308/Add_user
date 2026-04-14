import mongoose from 'mongoose';
import { Schema } from 'mongoose';

const userSchema = new Schema({
  
  name: {
    type: String,
    required: true,
    lowercase: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    },
  age: {
    type: Number,
    min: 0,
  },

address:{
    type: String,
    trim: true,
    lowercase: true,
}
});

export const User = mongoose.model('User', userSchema);