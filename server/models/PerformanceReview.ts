
import mongoose, { Schema, Document } from 'mongoose';

export interface IPerformanceReview extends Document {
    id: string;
    employeeId: string;
    reviewerId: string;
    reviewerName: string;
    rating: number;
    comments: string;
    reviewDate: string;
}

const PerformanceReviewSchema: Schema = new Schema({
    id: { type: String, required: true, unique: true },
    employeeId: { type: String, required: true },
    reviewerId: { type: String, required: true },
    reviewerName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comments: { type: String, required: true },
    reviewDate: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model<IPerformanceReview>('PerformanceReview', PerformanceReviewSchema);
