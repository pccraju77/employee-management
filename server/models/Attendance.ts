
import mongoose, { Schema, Document } from 'mongoose';

export interface IAttendance extends Document {
    id: string;
    employeeId: string;
    date: string;
    checkIn: string | null;
    checkOut: string | null;
    status: 'present' | 'absent' | 'on-leave';
    workingHours: number | null;
}

const AttendanceSchema: Schema = new Schema({
    id: { type: String, required: true, unique: true },
    employeeId: { type: String, required: true },
    date: { type: String, required: true },
    checkIn: { type: String, default: null },
    checkOut: { type: String, default: null },
    status: { type: String, enum: ['present', 'absent', 'on-leave'], default: 'present' },
    workingHours: { type: Number, default: null }
}, { timestamps: true });

export default mongoose.model<IAttendance>('Attendance', AttendanceSchema);
