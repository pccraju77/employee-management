
import mongoose, { Schema, Document } from 'mongoose';

export interface ILeaveRequest extends Document {
    id: string;
    employeeId: string;
    employeeName: string;
    leaveType: 'vacation' | 'sick' | 'casual';
    startDate: string;
    endDate: string;
    reason: string;
    status: 'pending' | 'approved' | 'rejected';
    adminRemarks?: string;
}

const LeaveRequestSchema: Schema = new Schema({
    id: { type: String, required: true, unique: true },
    employeeId: { type: String, required: true },
    employeeName: { type: String, required: true },
    leaveType: { type: String, enum: ['vacation', 'sick', 'casual'], required: true },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    adminRemarks: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model<ILeaveRequest>('LeaveRequest', LeaveRequestSchema);
