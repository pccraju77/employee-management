
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface BarChartComponentProps {
    data: any[];
    barKey: string;
    xAxisKey: string;
    title?: string;
    fillColor?: string;
}

const BarChartComponent: React.FC<BarChartComponentProps> = ({ data, barKey, xAxisKey, title = "Analytics", fillColor = "#3B82F6" }) => {
    return (
        <div className="p-6 bg-white dark:bg-gray-800/50 dark:backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50 h-[450px] transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 border-l-4 border-primary pl-4">{title}</h3>
            <ResponsiveContainer width="100%" height="85%">
                <BarChart
                    data={data}
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                    <defs>
                        <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={fillColor} stopOpacity={0.8} />
                            <stop offset="100%" stopColor={fillColor} stopOpacity={0.3} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" className="dark:opacity-10" />
                    <XAxis
                        dataKey={xAxisKey}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 500 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6B7280', fontSize: 12 }}
                    />
                    <Tooltip
                        cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }}
                        contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.8)',
                            backdropFilter: 'blur(8px)',
                            border: '1px solid rgba(229, 231, 235, 0.5)',
                            borderRadius: '12px',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                            padding: '12px'
                        }}
                        itemStyle={{ color: '#1F2937', fontWeight: 600 }}
                        labelStyle={{ color: '#6B7280', marginBottom: '4px' }}
                    />
                    <Bar
                        dataKey={barKey}
                        fill="url(#barGradient)"
                        radius={[8, 8, 0, 0]}
                        barSize={40}
                        animationDuration={1500}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default BarChartComponent;
