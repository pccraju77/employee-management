
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { DataContext } from '../context/DataContext';
import { Users, Mail, Key, ShieldCheck } from 'lucide-react';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetStep, setResetStep] = useState(0); // 0: email, 1: OTP, 2: password
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const auth = useContext(AuthContext);
  const dataContext = useContext(DataContext);
  const navigate = useNavigate();

  const handleLoginSuccess = (userData: { id: string, email: string, role: 'admin' | 'employee' }, path: string) => {
    setIsLoading(true);
    setTimeout(() => {
      auth?.login(userData);
      navigate(path);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Admin Login
    if (email === 'admin@example.com' && password === 'admin123') {
      handleLoginSuccess({ id: 'user-1', email, role: 'admin' }, '/admin');
      return;
    }

    // Dynamic Employee Login
    if (dataContext) {
      const foundEmployee = dataContext.employees.find(emp => emp.email === email);
      if (foundEmployee) {
        const correctPassword = foundEmployee.password || '123456';

        if (password === correctPassword) {
          handleLoginSuccess({
            id: foundEmployee.userId || foundEmployee.id,
            email: foundEmployee.email,
            role: 'employee'
          }, '/employee');
          return;
        }
      }
    }

    // Fallback for hardcoded demo user
    if (email === 'jane.doe@example.com' && password === 'employee123') {
      handleLoginSuccess({ id: 'user-2', email, role: 'employee' }, '/employee');
      return;
    }

    setError('Invalid credentials. Please try again.');
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (resetStep === 0) {
      // Step 1: Verify Email & Send Code
      const found = dataContext?.employees.find(emp => emp.email === email) || email === 'admin@example.com';
      if (found) {
        // Generate a simple mock OTP
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedOtp(code);
        setResetStep(1);
        setMessage(`Verification code sent to ${email}. (Demo Code: ${code})`);
      } else {
        setError('Email not found in our system.');
      }
    } else if (resetStep === 1) {
      // Step 2: Verify OTP
      if (enteredOtp === generatedOtp) {
        setResetStep(2);
        setMessage('Code verified! Please set your new password.');
      } else {
        setError('Invalid verification code. Please try again.');
      }
    } else {
      // Step 3: Update Password
      const found = dataContext?.employees.find(emp => emp.email === email);
      if (found) {
        await dataContext?.changePassword(found.id, newPassword);
        setMessage('Password updated successfully! Redirecting to login...');
        setTimeout(() => {
          setIsForgotPassword(false);
          setResetStep(0);
          setMessage('');
          setPassword('');
          setGeneratedOtp('');
          setEnteredOtp('');
          setNewPassword('');
        }, 2000);
      } else if (email === 'admin@example.com') {
        setMessage('Admin password cannot be changed via this demo flow. Please use "admin123".');
        setTimeout(() => setIsForgotPassword(false), 3000);
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-md transition-all duration-500">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            <Users className="absolute inset-0 m-auto w-8 h-8 text-primary animate-pulse" />
          </div>
          <p className="mt-6 text-xl font-bold text-gray-800 dark:text-white animate-bounce">
            Securing your session...
          </p>
          <div className="mt-2 flex gap-1">
            <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></span>
            <span className="w-2 h-2 bg-primary rounded-full animate-bounce"></span>
          </div>
        </div>
      )}

      <div className={`w-full max-w-md p-8 space-y-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg transition-all duration-500 ${isLoading ? 'scale-95 opacity-0 blur-sm' : 'hover:shadow-2xl'}`}>
        <div className="text-center">
          <div className='inline-flex items-center justify-center gap-2 mb-4'>
            <Users className="w-12 h-12 text-primary" />
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white">TeamTrack</h1>
          </div>
          <h2 className="text-2xl font-semibold text-gray-600 dark:text-gray-300">
            {isForgotPassword ? 'Reset Password' : 'Welcome Back!'}
          </h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            {isForgotPassword ? 'Follow the steps to recover your account' : 'Sign in to continue'}
          </p>
        </div>

        {!isForgotPassword ? (
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            {error && <p className="text-sm text-center text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded">{error}</p>}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Mail className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="email"
                required
                className="w-full px-4 py-3 pl-10 text-gray-700 dark:text-white bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary placeholder-gray-500 dark:placeholder-gray-400"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Key className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="password"
                required
                className="w-full px-4 py-3 pl-10 text-gray-700 dark:text-white bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary placeholder-gray-500 dark:placeholder-gray-400"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => { setIsForgotPassword(true); setResetStep(0); setError(''); setMessage(''); }}
                className="text-sm font-medium text-primary hover:text-blue-700 transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <div>
              <button
                type="submit"
                className="w-full px-4 py-3 font-semibold text-white transition-all duration-300 bg-primary rounded-lg hover:bg-blue-700 hover:scale-[1.02] active:scale-95 shadow-md"
              >
                Sign in
              </button>
            </div>
          </form>
        ) : (
          <form className="mt-8 space-y-6" onSubmit={handleForgotPassword}>
            {error && <p className="text-sm text-center text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded">{error}</p>}
            {message && <p className="text-sm text-center text-green-600 bg-green-50 dark:bg-green-900/20 p-2 rounded">{message}</p>}

            {resetStep === 0 && (
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Mail className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 pl-10 text-gray-700 dark:text-white bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary placeholder-gray-500 dark:placeholder-gray-400"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            )}

            {resetStep === 1 && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Enter 6-digit Verification Code</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <ShieldCheck className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    className="w-full px-4 py-3 pl-10 text-center tracking-[1em] text-2xl font-bold text-primary bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="000000"
                    value={enteredOtp}
                    onChange={(e) => setEnteredOtp(e.target.value.replace(/\D/g, ''))}
                  />
                </div>
              </div>
            )}

            {resetStep === 2 && (
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Mail className="w-5 h-5 text-gray-400 opacity-50" />
                  </div>
                  <input
                    type="email"
                    disabled
                    className="w-full px-4 py-3 pl-10 text-gray-400 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg cursor-not-allowed"
                    value={email}
                  />
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Key className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="password"
                    required
                    className="w-full px-4 py-3 pl-10 text-gray-700 dark:text-white bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary placeholder-gray-500 dark:placeholder-gray-400"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className="space-y-4">
              <button
                type="submit"
                className="w-full px-4 py-3 font-semibold text-white transition-all duration-300 bg-primary rounded-lg hover:bg-blue-700 hover:scale-[1.02] active:scale-95 shadow-md"
              >
                {resetStep === 0 ? 'Send Verification Code' : resetStep === 1 ? 'Verify Code' : 'Update Password'}
              </button>
              <button
                type="button"
                onClick={() => { setIsForgotPassword(false); setResetStep(0); setError(''); setMessage(''); setEnteredOtp(''); }}
                className="w-full text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
              >
                Back to Login
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
