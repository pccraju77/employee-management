
import mongoose, { Schema, Document } from 'mongoose';

export interface ISystemSettings extends Document {
    companyName: string;
    companyLogo: string;
    officeLocation: string;
    shiftStart: string;
    shiftEnd: string;
    gracePeriodMinutes: number;
    leaveCredits: {
        sick: number;
        casual: number;
        earned: number;
    };
}

const SystemSettingsSchema: Schema = new Schema({
    companyName: { type: String, default: 'TeamTrack' },
    companyLogo: { type: String, default: 'https://images.unsplash.com/photo-1599305090598-fe179d501c27?q=80&w=200&h=200&auto=format&fit=crop' },
    officeLocation: { type: String, default: 'Mumbai, India' },
    shiftStart: { type: String, default: '09:00' },
    shiftEnd: { type: String, default: '18:00' },
    gracePeriodMinutes: { type: Number, default: 15 },
    leaveCredits: {
        sick: { type: Number, default: 12 },
        casual: { type: Number, default: 10 },
        earned: { type: Number, default: 15 }
    }
}, { timestamps: true });

export default mongoose.model<ISystemSettings>('SystemSettings', SystemSettingsSchema);
