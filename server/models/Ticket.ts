
import mongoose, { Schema, Document } from 'mongoose';

export interface ITicket extends Document {
    id: string;
    employeeId: string;
    employeeName: string;
    type: 'it' | 'hr' | 'complaint' | 'request';
    title: string;
    description: string;
    status: 'open' | 'closed';
    createdAt: string;
}

const TicketSchema: Schema = new Schema({
    id: { type: String, required: true, unique: true },
    employeeId: { type: String, required: true },
    employeeName: { type: String, required: true },
    type: { type: String, enum: ['it', 'hr', 'complaint', 'request'], required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ['open', 'closed'], default: 'open' },
    createdAt: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model<ITicket>('Ticket', TicketSchema);
