import { Router } from 'express';
import { getAttendance, saveAttendance } from '../store';

const router = Router();

// GET all attendance
router.get('/', async (req, res) => {
    try {
        const attendance = await getAttendance();
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching attendance' });
    }
});

// MARK attendance (check-in/check-out)
router.post('/mark', async (req, res) => {
    try {
        const { employeeId, type } = req.body;
        const today = new Date().toISOString().split('T')[0];
        const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

        const attendanceRecords = await getAttendance();
        const todaysRecord = attendanceRecords.find(a => a.employeeId === employeeId && a.date === today);

        if (type === 'checkIn') {
            if (todaysRecord) {
                return res.status(400).json({ message: 'Already checked in today' });
            }
            const newRecord = {
                id: `att-${Date.now()}`,
                employeeId,
                date: today,
                checkIn: now,
                checkOut: null,
                status: 'present',
                workingHours: null,
            };
            const saved = await saveAttendance(newRecord);
            res.status(201).json(saved);
        } else if (type === 'checkOut') {
            if (!todaysRecord) {
                return res.status(400).json({ message: 'No check-in record found for today' });
            }
            if (todaysRecord.checkOut) {
                return res.status(400).json({ message: 'Already checked out today' });
            }

            // Calculation logic
            const parseTime = (timeStr: string) => {
                const parts = timeStr.split(' ');
                const time = parts[0];
                const modifier = parts[1];
                let [hours, minutes] = time.split(':').map(Number);
                if (modifier === 'PM' && hours < 12) hours += 12;
                if (modifier === 'AM' && hours === 12) hours = 0;
                return { hours, minutes };
            };

            let hours = null;
            try {
                if (todaysRecord.checkIn?.includes(' ')) {
                    const start = parseTime(todaysRecord.checkIn);
                    const end = parseTime(now);
                    const startDate = new Date().setHours(start.hours, start.minutes, 0, 0);
                    const endDate = new Date().setHours(end.hours, end.minutes, 0, 0);
                    hours = (endDate - startDate) / (1000 * 60 * 60);
                } else {
                    const [h1, m1] = todaysRecord.checkIn!.split(':').map(Number);
                    const [h2, m2] = now.split(':').map(Number);
                    hours = ((h2 * 60 + m2) - (h1 * 60 + m1)) / 60;
                }
            } catch (e) {
                console.error("Error calculating hours", e);
            }

            if (hours !== null) hours = parseFloat(hours.toFixed(2));

            const updatedRecord = {
                ...(todaysRecord.toObject ? todaysRecord.toObject() : todaysRecord),
                checkOut: now,
                workingHours: hours
            };
            const saved = await saveAttendance(updatedRecord);
            res.json(saved);
        } else {
            res.status(400).json({ message: 'Invalid type' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error marking attendance' });
    }
});

export default router;
