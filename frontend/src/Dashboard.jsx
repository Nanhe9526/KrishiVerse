import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 500 },
  { name: 'Apr', value: 700 },
  { name: 'May', value: 600 },
  { name: 'Jun', value: 800 },
];

const Dashboard = () => {
  return (
    <div className="p-6">
      {/* <h2 className="text-2xl font-bold mb-4 text-gray-800">Dashboard</h2> */}
      
      <div className="bg-green-100 shadow-md rounded-2xl p-4">
        <h3 className="text-lg font-semibold mb-4 text-black">Monthly Data</h3>
        
        <div className="max-w-xl mx-auto w-full h-64 ">
    <ResponsiveContainer width="100%" height="100%">
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
    </LineChart>
  </ResponsiveContainer>
</div>

      </div>
    </div>
  );
};

export default Dashboard;
