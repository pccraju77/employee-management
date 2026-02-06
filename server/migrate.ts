
import * as fs from 'fs';
import * as path from 'path';
import mongoose from 'mongoose';
import Employee from './models/Employee';
import Attendance from './models/Attendance';
import LeaveRequest from './models/LeaveRequest';
import PerformanceReview from './models/PerformanceReview';
import Ticket from './models/Ticket';

const DB_FILE = path.join(__dirname, 'data', 'db.json');
const MONGODB_URI = 'mongodb://localhost:27017/teamtrack';

async function migrate() {
    try {
        console.log('Starting migration...');
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB.');

        if (!fs.existsSync(DB_FILE)) {
            console.error('db.json not found!');
            process.exit(1);
        }

        const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));

        // Clear existing data
        await Employee.deleteMany({});
        await Attendance.deleteMany({});
        await LeaveRequest.deleteMany({});
        await PerformanceReview.deleteMany({});
        await Ticket.deleteMany({});
        console.log('Existing collections cleared.');

        // Helper for chunked insertion
        const insertInChunks = async (model: any, data: any[], name: string) => {
            const CHUNK_SIZE = 50;
            console.log(`Inserting ${data.length} ${name}...`);
            for (let i = 0; i < data.length; i += CHUNK_SIZE) {
                const chunk = data.slice(i, i + CHUNK_SIZE);
                try {
                    await model.insertMany(chunk, { ordered: false });
                    console.log(`  Progress: ${Math.min(i + CHUNK_SIZE, data.length)}/${data.length}`);
                } catch (error: any) {
                    console.error(`  Error in chunk ${i}-${i + CHUNK_SIZE}:`, error.message);
                }
            }
        };

        // Insert Employees
        if (data.employees && data.employees.length > 0) {
            await insertInChunks(Employee, data.employees, 'employees');
        }

        // Insert Attendance
        if (data.attendance && data.attendance.length > 0) {
            await insertInChunks(Attendance, data.attendance, 'attendance');
        }

        // Insert Leaves
        if (data.leaveRequests && data.leaveRequests.length > 0) {
            await insertInChunks(LeaveRequest, data.leaveRequests, 'leave requests');
        }

        // Insert Performance Reviews
        if (data.performanceReviews && data.performanceReviews.length > 0) {
            await insertInChunks(PerformanceReview, data.performanceReviews, 'performance reviews');
        }

        // Insert Tickets
        if (data.tickets && data.tickets.length > 0) {
            await insertInChunks(Ticket, data.tickets, 'tickets');
        }

        console.log('Migration completed!');
        process.exit(0);
    } catch (error: any) {
        console.error('Migration failed critically:', error.message);
        process.exit(1);
    }
}

migrate();
