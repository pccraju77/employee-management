import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { Employee, LeaveRequest, Attendance, LeaveStatus, PerformanceReview, Ticket, SystemSettings } from '../types';

export interface DataContextType {
  employees: Employee[];
  leaveRequests: LeaveRequest[];
  attendance: Attendance[];
  performanceReviews: PerformanceReview[];
  tickets: Ticket[];
  systemSettings: SystemSettings | null;
  addEmployee: (employee: Omit<Employee, 'id' | 'userId'>) => Promise<void>;
  updateEmployee: (employee: Employee) => Promise<void>;
  deleteEmployee: (id: string) => Promise<void>;
  addLeaveRequest: (request: Omit<LeaveRequest, 'id'>) => Promise<void>;
  updateLeaveRequestStatus: (id: string, status: LeaveStatus) => Promise<void>;
  markAttendance: (employeeId: string, type: 'checkIn' | 'checkOut') => Promise<void>;
  addPerformanceReview: (review: Omit<PerformanceReview, 'id'>) => Promise<void>;
  addTicket: (ticket: Omit<Ticket, 'id' | 'status' | 'createdAt' | 'employeeName'>) => Promise<void>;
  updateTicketStatus: (id: string, status: string, adminComments?: string) => Promise<void>;
  changePassword: (id: string, password: string) => Promise<void>;
  fetchTickets: () => Promise<void>;
  updateSystemSettings: (settings: SystemSettings) => Promise<void>;
}

export const DataContext = createContext<DataContextType | null>(null);

const API_Base = 'http://localhost:5000/api';

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [performanceReviews, setPerformanceReviews] = useState<PerformanceReview[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [systemSettings, setSystemSettings] = useState<SystemSettings | null>(null);

  // Fetch initial data
  useEffect(() => {
    fetchEmployees();
    fetchLeaveRequests();
    fetchAttendance();
    fetchPerformanceReviews();
    fetchTickets();
    fetchSystemSettings();
  }, []);

  const fetchSystemSettings = async () => {
    try {
      const res = await fetch(`${API_Base}/settings`);
      const data = await res.json();
      setSystemSettings(data);
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await fetch(`${API_Base}/employees`);
      const data = await res.json();
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const fetchLeaveRequests = async () => {
    try {
      const res = await fetch(`${API_Base}/leaves`);
      const data = await res.json();
      setLeaveRequests(data);
    } catch (error) {
      console.error('Error fetching leave requests:', error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const res = await fetch(`${API_Base}/attendance`);
      const data = await res.json();
      setAttendance(data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  const fetchPerformanceReviews = async () => {
    try {
      const res = await fetch(`${API_Base}/performance`);
      const data = await res.json();
      setPerformanceReviews(data);
    } catch (error) {
      console.error('Error fetching performance reviews:', error);
    }
  };

  const fetchTickets = async () => {
    try {
      const response = await fetch(`${API_Base}/tickets`);
      const data = await response.json();
      setTickets(data);
    } catch (error) {
      console.error('Error fetching tickets:', error);
    }
  };

  const addEmployee = async (employeeData: Omit<Employee, 'id' | 'userId'>) => {
    try {
      const res = await fetch(`${API_Base}/employees`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employeeData),
      });
      if (res.ok) {
        fetchEmployees();
      }
    } catch (error) {
      console.error('Error adding employee:', error);
    }
  };

  const updateEmployee = async (updatedEmployee: Employee) => {
    try {
      const res = await fetch(`${API_Base}/employees/${updatedEmployee.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedEmployee),
      });
      if (res.ok) {
        fetchEmployees();
      }
    } catch (error) {
      console.error('Error updating employee:', error);
    }
  };

  const deleteEmployee = async (id: string) => {
    try {
      await fetch(`${API_Base}/employees/${id}`, { method: 'DELETE' });
      fetchEmployees();
    } catch (error) {
      console.error('Error deleting employee:', error);
    }
  };

  const updateLeaveRequestStatus = async (id: string, status: LeaveStatus, adminComments: string = '') => {
    try {
      const res = await fetch(`${API_Base}/leaves/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, adminComments }),
      });
      if (res.ok) {
        fetchLeaveRequests();
      }
    } catch (error) {
      console.error('Error updating leave:', error);
    }
  };

  const addLeaveRequest = async (requestData: Omit<LeaveRequest, 'id'>) => {
    try {
      const res = await fetch(`${API_Base}/leaves`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestData),
      });
      if (res.ok) {
        fetchLeaveRequests();
      }
    } catch (error) {
      console.error('Error adding leave:', error);
    }
  };

  const markAttendance = async (employeeId: string, type: 'checkIn' | 'checkOut') => {
    try {
      const res = await fetch(`${API_Base}/attendance/mark`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employeeId, type }),
      });
      if (res.ok) {
        fetchAttendance();
      }
    } catch (error) {
      console.error('Error marking attendance:', error);
    }
  };

  const addPerformanceReview = async (review: Omit<PerformanceReview, 'id'>) => {
    try {
      const response = await fetch(`${API_Base}/performance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(review),
      });
      if (response.ok) fetchPerformanceReviews();
    } catch (error) {
      console.error('Error adding performance review', error);
    }
  };

  const addTicket = async (ticket: Omit<Ticket, 'id' | 'status' | 'createdAt' | 'employeeName'>) => {
    try {
      const response = await fetch(`${API_Base}/tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ticket),
      });
      if (response.ok) fetchTickets();
    } catch (error) {
      console.error('Error adding ticket', error);
    }
  };

  const updateTicketStatus = async (id: string, status: string, adminComments?: string) => {
    try {
      const response = await fetch(`${API_Base}/tickets/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, adminComments }),
      });
      if (response.ok) fetchTickets();
    } catch (error) {
      console.error('Error updating ticket', error);
    }
  };

  const changePassword = async (id: string, password: string) => {
    try {
      const response = await fetch(`${API_Base}/employees/${id}/password`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (response.ok) fetchEmployees();
    } catch (error) {
      console.error('Error changing password', error);
    }
  };

  const updateSystemSettings = async (settings: SystemSettings) => {
    try {
      const res = await fetch(`${API_Base}/settings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        fetchSystemSettings();
      }
    } catch (error) {
      console.error('Error updating settings:', error);
    }
  };

  return (
    <DataContext.Provider value={{
      employees,
      leaveRequests,
      attendance,
      performanceReviews,
      tickets,
      systemSettings,
      addEmployee,
      updateEmployee,
      deleteEmployee,
      updateLeaveRequestStatus,
      addLeaveRequest,
      markAttendance,
      addPerformanceReview,
      addTicket,
      updateTicketStatus,
      changePassword,
      fetchTickets,
      updateSystemSettings
    }}>
      {children}
    </DataContext.Provider>
  );
};
