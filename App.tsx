
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import EmployeeDashboard from './pages/employee/EmployeeDashboard';
import { AuthContext, User } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import AdminLayout from './components/layout/AdminLayout';
import EmployeeLayout from './components/layout/EmployeeLayout';
import { ThemeProvider } from './context/ThemeContext';
import ManageEmployeesPage from './pages/admin/ManageEmployeesPage';
import ManageLeavesPage from './pages/admin/ManageLeavesPage';
import MyProfilePage from './pages/employee/MyProfilePage';
import MyLeavesPage from './pages/employee/MyLeavesPage';
import MyAttendancePage from './pages/employee/MyAttendancePage';
import MySalaryPage from './pages/employee/MySalaryPage';
import MyTicketsPage from './pages/employee/MyTicketsPage';
import ChangePasswordPage from './pages/employee/ChangePasswordPage';
import SupportTicketsPage from './pages/admin/SupportTicketsPage';
import EmployeeSettingsPage from './pages/employee/EmployeeSettingsPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <ThemeProvider>
        <DataProvider>
          <HashRouter>
            <Routes>
              <Route path="/login" element={!user ? <LoginPage /> : <Navigate to={user.role === 'admin' ? '/admin' : '/employee'} />} />

              {/* Admin Routes */}
              <Route path="/admin" element={user?.role === 'admin' ? <AdminLayout><AdminDashboard /></AdminLayout> : <Navigate to="/login" />}>
              </Route>
              <Route path="/admin/employees" element={user?.role === 'admin' ? <AdminLayout><ManageEmployeesPage /></AdminLayout> : <Navigate to="/login" />} />
              <Route path="/admin/leaves" element={user?.role === 'admin' ? <AdminLayout><ManageLeavesPage /></AdminLayout> : <Navigate to="/login" />} />
              <Route path="/admin/tickets" element={user?.role === 'admin' ? <AdminLayout><SupportTicketsPage /></AdminLayout> : <Navigate to="/login" />} />
              <Route path="/admin/settings" element={user?.role === 'admin' ? <AdminLayout><AdminSettingsPage /></AdminLayout> : <Navigate to="/login" />} />

              {/* Employee Routes */}
              <Route path="/employee" element={user?.role === 'employee' ? <EmployeeLayout><EmployeeDashboard /></EmployeeLayout> : <Navigate to="/login" />}>
              </Route>
              <Route path="/employee/profile" element={user?.role === 'employee' ? <EmployeeLayout><MyProfilePage /></EmployeeLayout> : <Navigate to="/login" />} />
              <Route path="/employee/leaves" element={user?.role === 'employee' ? <EmployeeLayout><MyLeavesPage /></EmployeeLayout> : <Navigate to="/login" />} />
              <Route path="/employee/attendance" element={user?.role === 'employee' ? <EmployeeLayout><MyAttendancePage /></EmployeeLayout> : <Navigate to="/login" />} />
              <Route path="/employee/salary" element={user?.role === 'employee' ? <EmployeeLayout><MySalaryPage /></EmployeeLayout> : <Navigate to="/login" />} />
              <Route path="/employee/tickets" element={user?.role === 'employee' ? <EmployeeLayout><MyTicketsPage /></EmployeeLayout> : <Navigate to="/login" />} />
              <Route path="/employee/change-password" element={user?.role === 'employee' ? <EmployeeLayout><ChangePasswordPage /></EmployeeLayout> : <Navigate to="/login" />} />
              <Route path="/employee/settings" element={user?.role === 'employee' ? <EmployeeLayout><EmployeeSettingsPage /></EmployeeLayout> : <Navigate to="/login" />} />

              <Route path="*" element={<Navigate to={user ? (user.role === 'admin' ? '/admin' : '/employee') : '/login'} />} />
            </Routes>
          </HashRouter>
        </DataProvider>
      </ThemeProvider>
    </AuthContext.Provider>
  );
};

export default App;
