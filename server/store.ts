import Employee from './models/Employee';
import LeaveRequest from './models/LeaveRequest';
import Attendance from './models/Attendance';
import PerformanceReview from './models/PerformanceReview';
import Ticket from './models/Ticket';
import SystemSettings from './models/SystemSettings';
import { connectDB } from './db';

// Initialize Database Connection
connectDB();

// Active Data Accessors (Refactored for Async)
export const getEmployees = async () => await Employee.find({});
export const getLeaveRequests = async () => await LeaveRequest.find({});
export const getAttendance = async () => await Attendance.find({});
export const getPerformanceReviews = async () => await PerformanceReview.find({});
export const getTickets = async () => await Ticket.find({});
export const getSystemSettings = async () => {
    let settings = await SystemSettings.findOne({});
    if (!settings) {
        settings = await SystemSettings.create({});
    }
    return settings;
};

// Helper functions to modify data
export const saveEmployee = async (data: any) => await Employee.findOneAndUpdate({ id: data.id }, data, { upsert: true, new: true });
export const saveLeaveRequest = async (data: any) => await LeaveRequest.findOneAndUpdate({ id: data.id }, data, { upsert: true, new: true });
export const saveAttendance = async (data: any) => await Attendance.findOneAndUpdate({ id: data.id }, data, { upsert: true, new: true });
export const savePerformanceReview = async (data: any) => await PerformanceReview.findOneAndUpdate({ id: data.id }, data, { upsert: true, new: true });
export const saveTicket = async (data: any) => await Ticket.findOneAndUpdate({ id: data.id }, data, { upsert: true, new: true });
export const saveSystemSettings = async (data: any) => await SystemSettings.findOneAndUpdate({}, data, { upsert: true, new: true });

// Delete functions
export const deleteEmployee = async (id: string) => await Employee.findOneAndDelete({ id });
export const deleteLeaveRequest = async (id: string) => await LeaveRequest.findOneAndDelete({ id });
export const deletePerformanceReview = async (id: string) => await PerformanceReview.findOneAndDelete({ id });

// Placeholder logic for compatibility during refactor
export const employees: any[] = [];
export const leaveRequests: any[] = [];
export const attendance: any[] = [];
export const performanceReviews: any[] = [];
export const tickets: any[] = [];
export const saveData = () => { console.log('Store.saveData is now handled by Mongoose automatically.') };

