
import mongoose, { Schema, Document } from 'mongoose';

export interface ISalaryBreakdown {
    basic: number;
    hra: number;
    da: number;
    allowances: number;
    pf: number;
    tax: number;
}

export interface IEmployee extends Document {
    id: string;
    userId: string;
    firstName: string;
    lastName: string;
    employeeId: string;
    department: string;
    position: string;
    dateOfJoining: string;
    salary: number;
    phone: string;
    address: string;
    status: 'active' | 'inactive';
    profileImage: string;
    email: string;
    password?: string;
    salaryBreakdown?: ISalaryBreakdown;
    emergencyContact?: {
        name: string;
        phone: string;
        relationship: string;
    };
    homeAddress?: string;
    notificationPreferences?: {
        email: boolean;
        push: boolean;
        leaveUpdates: boolean;
        salaryUpdates: boolean;
    };
    privacySettings?: {
        showPhone: boolean;
        showEmail: boolean;
    };
}

const SalaryBreakdownSchema: Schema = new Schema({
    basic: { type: Number },
    hra: { type: Number },
    da: { type: Number },
    allowances: { type: Number },
    pf: { type: Number },
    tax: { type: Number }
}, { _id: false });

const EmployeeSchema: Schema = new Schema({
    id: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    employeeId: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    position: { type: String, required: true },
    dateOfJoining: { type: String, required: true },
    salary: { type: Number, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    profileImage: { type: String, default: '' },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    salaryBreakdown: { type: SalaryBreakdownSchema },
    emergencyContact: {
        name: { type: String, default: '' },
        phone: { type: String, default: '' },
        relationship: { type: String, default: '' }
    },
    homeAddress: { type: String, default: '' },
    notificationPreferences: {
        email: { type: Boolean, default: true },
        push: { type: Boolean, default: true },
        leaveUpdates: { type: Boolean, default: true },
        salaryUpdates: { type: Boolean, default: true }
    },
    privacySettings: {
        showPhone: { type: Boolean, default: true },
        showEmail: { type: Boolean, default: true }
    }
}, { timestamps: true });

export default mongoose.model<IEmployee>('Employee', EmployeeSchema);
