
import React, { useState, useContext, useEffect } from 'react';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { Employee } from '../../types';
import { Edit3 } from 'lucide-react';

const MyProfilePage: React.FC = () => {
  const dataContext = useContext(DataContext);
  const authContext = useContext(AuthContext);

  if (!dataContext || !authContext) return <div>Loading...</div>;

  const { user } = authContext;
  const { employees, updateEmployee } = dataContext;

  const currentEmployee = employees.find(e => e.email === user?.email);

  const [employee, setEmployee] = useState<Employee | undefined>(currentEmployee);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setEmployee(currentEmployee);
  }, [currentEmployee]);

  if (!employee) {
    return <div>Profile not found.</div>;
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEmployee(prev => prev ? ({ ...prev, [name]: value }) : undefined);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setEmployee(prev => prev ? ({ ...prev, profileImage: reader.result as string }) : undefined);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (employee) {
      updateEmployee(employee);
    }
    setIsEditing(false);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md transition-colors duration-300">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">My Profile</h2>
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-4 py-2 font-semibold text-white bg-primary rounded-lg hover:bg-blue-700 transition">
            <Edit3 className="w-4 h-4" />
            Edit Profile
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-1 md:col-span-2 flex items-center space-x-6">
            <div className="relative">
              <img className="h-24 w-24 rounded-full object-cover border-2 border-gray-100 dark:border-gray-700" src={employee.profileImage} alt="Profile" />
              {isEditing && (
                <label htmlFor="profile-upload" className="absolute bottom-0 right-0 p-2 bg-white dark:bg-gray-700 rounded-full shadow-lg border border-gray-200 dark:border-gray-600 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
                  <Edit3 className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                  <input
                    id="profile-upload"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </label>
              )}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{employee.firstName} {employee.lastName}</h3>
              <p className="text-gray-500 dark:text-gray-400">{employee.position}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">First Name</label>
            <input type="text" name="firstName" value={employee.firstName} onChange={handleInputChange} disabled={!isEditing} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary disabled:bg-gray-100 dark:disabled:bg-gray-800 dark:text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</label>
            <input type="text" name="lastName" value={employee.lastName} onChange={handleInputChange} disabled={!isEditing} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary disabled:bg-gray-100 dark:disabled:bg-gray-800 dark:text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
            <input type="email" name="email" value={employee.email} disabled className="mt-1 block w-full px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-gray-500 dark:text-gray-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
            <input type="text" name="phone" value={employee.phone} onChange={handleInputChange} disabled={!isEditing} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary disabled:bg-gray-100 dark:disabled:bg-gray-800 dark:text-white" />
          </div>
          <div className="col-span-1 md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Address</label>
            <input type="text" name="address" value={employee.address} onChange={handleInputChange} disabled={!isEditing} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary disabled:bg-gray-100 dark:disabled:bg-gray-800 dark:text-white" />
          </div>
        </div>

        {isEditing && (
          <div className="mt-6 flex justify-end gap-4">
            <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 font-semibold text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 font-semibold text-white bg-secondary rounded-lg hover:bg-green-700 transition">
              Save Changes
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default MyProfilePage;
