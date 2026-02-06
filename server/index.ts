import express from 'express';
import cors from 'cors';
import employeeRoutes from './routes/employees';
import leaveRoutes from './routes/leaves';
import attendanceRoutes from './routes/attendance';
import performanceRoutes from './routes/performance';
import ticketRoutes from './routes/tickets';
import settingsRoutes from './routes/settings';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use('/api/employees', employeeRoutes);
app.use('/api/leaves', leaveRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/performance', performanceRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/settings', settingsRoutes);

app.get('/api', (req, res) => {
    res.json({
        message: 'Employee Management System API',
        endpoints: [
            '/api/employees',
            '/api/leaves',
            '/api/attendance',
            '/api/performance',
            '/api/tickets',
            '/api/settings'
        ]
    });
});

app.get('/', (req, res) => {
    res.json({
        status: "Online",
        message: "Employee Management System Backend",
        data_preview: {
            employees: "http://localhost:5000/api/employees",
            attendance: "http://localhost:5000/api/attendance",
            leaves: "http://localhost:5000/api/leaves",
            performance: "http://localhost:5000/api/performance",
            tickets: "http://localhost:5000/api/tickets",
            settings: "http://localhost:5000/api/settings"
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
