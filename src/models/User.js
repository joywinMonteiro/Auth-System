import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    name: { type: String, trim: true },
    email: { type: String, unique: true, required: true, lowercase: true, trim: true },
    password: { type: String }, // hashed; nullable for social logins
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    googleId: { type: String },
    refreshTokens: [{ token: String, createdAt: Date }], // store refresh tokens
  },
  { timestamps: true }
);

export default model('User', userSchema);
 
