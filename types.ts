
export interface Employee {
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
  salaryBreakdown?: {
    basic: number;
    hra: number;
    da: number;
    allowances: number;
    pf: number;
    tax: number;
  };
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

export interface SystemSettings {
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

export type LeaveStatus = 'pending' | 'approved' | 'rejected';
export type LeaveType = 'sick' | 'casual' | 'vacation';

export interface Ticket {
  id: string;
  employeeId: string;
  employeeName: string;
  type: 'complaint' | 'suggestion';
  title: string;
  description: string;
  image?: string; // Base64
  status: 'open' | 'in-progress' | 'closed';
  adminComments?: string;
  createdAt: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  adminRemarks?: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'leave';

export interface Attendance {
  id: string;
  employeeId: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  status: AttendanceStatus;
  workingHours: number | null;
}

export interface PerformanceReview {
  id: string;
  employeeId: string;
  reviewerId: string;
  reviewerName: string;
  rating: number; // 1-5
  comments: string;
  reviewDate: string;
}
