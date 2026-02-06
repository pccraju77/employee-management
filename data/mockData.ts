
import { Employee, LeaveRequest, Attendance, PerformanceReview } from '../types';

export const mockEmployees: Employee[] = [
  {
    id: 'emp-1',
    userId: 'user-2',
    firstName: 'Jane',
    lastName: 'Doe',
    employeeId: 'EMP001',
    department: 'Engineering',
    position: 'Frontend Developer',
    dateOfJoining: '2022-01-15',
    salary: 80000,
    phone: '123-456-7890',
    address: '123 Tech Street, Silicon Valley, CA',
    status: 'active',
    profileImage: 'https://picsum.photos/id/1005/200/200',
    email: 'jane.doe@example.com'
  },
  {
    id: 'emp-2',
    userId: 'user-3',
    firstName: 'John',
    lastName: 'Smith',
    employeeId: 'EMP002',
    department: 'Marketing',
    position: 'Marketing Manager',
    dateOfJoining: '2021-08-20',
    salary: 95000,
    phone: '234-567-8901',
    address: '456 Market Ave, New York, NY',
    status: 'active',
    profileImage: 'https://picsum.photos/id/1012/200/200',
    email: 'john.smith@example.com'
  },
  {
    id: 'emp-3',
    userId: 'user-4',
    firstName: 'Emily',
    lastName: 'Jones',
    employeeId: 'EMP003',
    department: 'HR',
    position: 'HR Specialist',
    dateOfJoining: '2023-03-10',
    salary: 65000,
    phone: '345-678-9012',
    address: '789 People Plaza, Chicago, IL',
    status: 'inactive',
    profileImage: 'https://picsum.photos/id/1027/200/200',
    email: 'emily.jones@example.com'
  }
];

export const mockLeaveRequests: LeaveRequest[] = [
  {
    id: 'leave-1',
    employeeId: 'emp-1',
    employeeName: 'Jane Doe',
    leaveType: 'vacation',
    startDate: '2024-08-01',
    endDate: '2024-08-05',
    reason: 'Family vacation.',
    status: 'pending'
  },
  {
    id: 'leave-2',
    employeeId: 'emp-2',
    employeeName: 'John Smith',
    leaveType: 'sick',
    startDate: '2024-07-20',
    endDate: '2024-07-21',
    reason: 'Feeling unwell.',
    status: 'approved'
  },
  {
    id: 'leave-3',
    employeeId: 'emp-1',
    employeeName: 'Jane Doe',
    leaveType: 'casual',
    startDate: '2024-07-25',
    endDate: '2024-07-25',
    reason: 'Personal appointment.',
    status: 'rejected',
    adminRemarks: 'Insufficient staffing on this day.'
  }
];

export const mockAttendance: Attendance[] = [
    { id: 'att-1', employeeId: 'emp-1', date: '2024-07-22', checkIn: '09:05', checkOut: '17:30', status: 'present', workingHours: 8.42 },
    { id: 'att-2', employeeId: 'emp-1', date: '2024-07-21', checkIn: null, checkOut: null, status: 'absent', workingHours: null },
    { id: 'att-3', employeeId: 'emp-1', date: '2024-07-20', checkIn: '09:00', checkOut: '17:00', status: 'present', workingHours: 8 },
];

export const mockPerformanceReviews: PerformanceReview[] = [
    { id: 'pr-1', employeeId: 'emp-1', reviewerId: 'user-1', reviewerName: 'Admin User', rating: 4, comments: 'Excellent performance this quarter. Consistently meets deadlines.', reviewDate: '2024-06-30' },
    { id: 'pr-2', employeeId: 'emp-1', reviewerId: 'user-1', reviewerName: 'Admin User', rating: 5, comments: 'Exceeded expectations. Great team player.', reviewDate: '2024-03-31' },
]
