
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface PieChartComponentProps {
    data: { name: string, value: number }[];
    title: string;
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

const PieChartComponent: React.FC<PieChartComponentProps> = ({ data, title }) => {
    return (
        <div className="p-6 bg-white dark:bg-gray-800/50 dark:backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50 h-[450px] transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 border-l-4 border-secondary pl-4">{title}</h3>
            <ResponsiveContainer width="100%" height="85%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        innerRadius={80}
                        outerRadius={120}
                        paddingAngle={5}
                        fill="#8884d8"
                        dataKey="value"
                        animationBegin={200}
                        animationDuration={1500}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={8} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.8)',
                            backdropFilter: 'blur(8px)',
                            border: '1px solid rgba(229, 231, 235, 0.5)',
                            borderRadius: '12px',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                            padding: '12px'
                        }}
                        itemStyle={{ color: '#1F2937', fontWeight: 600 }}
                    />
                    <Legend
                        verticalAlign="bottom"
                        height={36}
                        iconType="circle"
                        formatter={(value) => <span className="text-gray-600 dark:text-gray-400 font-medium">{value}</span>}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PieChartComponent;
