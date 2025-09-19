 
import { Schema, model } from 'mongoose';

const tokenSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, required: true, ref: 'User' },
  token: { type: String, required: true },
  type: { type: String, enum: ['passwordReset'], required: true },
  expiresAt: { type: Date, required: true }
}, { timestamps: true });

export default model('Token', tokenSchema);
