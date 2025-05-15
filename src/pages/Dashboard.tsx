
import React from 'react';
import { Users, UserPlus, User, PieChart } from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import { analyticsData } from '@/data/mockData';
import { Card } from '@/components/ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer,
  Cell,
  PieChart as RPieChart,
  Pie
} from 'recharts';

const Dashboard: React.FC = () => {
  // Generate colors for pie chart
  const COLORS = ['#064987', '#0a3d6f', '#062645', '#3386cd', '#66a5da', '#99c3e6', '#cce1f3'];
  
  // Get top 5 provinces for pie chart
  const topProvinces = analyticsData.provinceData.slice(0, 5);
  const otherProvinces = analyticsData.provinceData.slice(5);
  const otherCount = otherProvinces.reduce((sum, province) => sum + province.count, 0);
  
  const pieData = [
    ...topProvinces,
    { name: 'Other', count: otherCount }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Analytics Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={analyticsData.totalUsers}
          icon={<Users size={22} />}
        />
        <StatCard
          title="New Users (24h)"
          value={analyticsData.newUsersToday}
          icon={<UserPlus size={22} />}
          trend={{ value: 12, isPositive: true }}
          description="vs. previous 24h"
        />
        <StatCard
          title="New Users (Month)"
          value={analyticsData.newUsersThisMonth}
          icon={<UserPlus size={22} />}
          trend={{ value: 8, isPositive: true }}
          description="vs. previous month"
        />
        <StatCard
          title="Consultation Requests"
          value={analyticsData.consultationRequests}
          icon={<User size={22} />}
          description={`${analyticsData.totalConsultants} active consultants`}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Monthly User Growth</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={analyticsData.monthlyUserData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="users" fill="#064987" name="Users" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Users by Province</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RPieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="count"
                  nameKey="name"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} users`, 'Count']} />
                <Legend />
              </RPieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
