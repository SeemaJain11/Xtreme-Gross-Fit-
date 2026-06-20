import mongoose from 'mongoose'

const memberSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    membershipType: { type: String, enum: ['monthly', 'quarterly', 'yearly'], default: 'monthly' },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
    qrCode: String,
    emergencyContact: String,
    notes: String,
  },
  { timestamps: true }
)

const Member = mongoose.models.Member || mongoose.model('Member', memberSchema)

export default Member
