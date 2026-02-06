
import mongoose from 'mongoose';
import Attendance from './models/Attendance';
import { connectDB } from './db';

async function fixAttendance() {
    try {
        console.log('Connecting to database...');
        await connectDB();

        const today = new Date().toISOString().split('T')[0];
        console.log(`Searching for attendance records on ${today}...`);

        const result = await Attendance.updateMany(
            { date: today, checkOut: { $ne: null } },
            { $set: { checkOut: null, workingHours: null } }
        );

        console.log(`Matched ${result.matchedCount} records, modified ${result.modifiedCount} records.`);
        console.log('Successfully cleared pre-populated checkouts for today.');
        process.exit(0);
    } catch (error) {
        console.error('Error fixing attendance:', error);
        process.exit(1);
    }
}

fixAttendance();
