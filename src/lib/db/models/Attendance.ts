import mongoose from 'mongoose'

const attendanceSchema = new mongoose.Schema(
  {
    memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
    checkInTime: { type: Date, default: Date.now },
    checkOutTime: Date,
    durationMinutes: Number,
    workoutType: String,
  },
  { timestamps: true }
)

const Attendance = mongoose.models.Attendance || mongoose.model('Attendance', attendanceSchema)

export default Attendance
