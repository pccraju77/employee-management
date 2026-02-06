
import React, { ElementType } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ElementType;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md flex items-center space-x-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className={`p-3 rounded-full ${color}`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <div>
        <p className="text-lg font-medium text-gray-900 dark:text-gray-100">{value}</p>
        <p className="text-gray-500 dark:text-gray-400">{title}</p>
      </div>
    </div>
  );
};

export default StatCard;
