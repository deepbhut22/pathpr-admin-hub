import React, { useMemo, useState } from 'react';
import { Users, UserPlus, User, PieChart } from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import { analyticsData } from '@/data/mockData';
import { Card } from '@/components/ui/card';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  LineChart,
  ResponsiveContainer,
  Cell,
  PieChart as RPieChart,
  Pie,
  Line
} from 'recharts';

import useDashboardDataStore from '@/store/dashboardDataStore';
import useDashboardData from '@/hooks/dashboardData';
import LoadingSpinner from '@/components/ui/LoadinSpinner';


const Dashboard: React.FC = () => {
  // Generate colors for pie chart
  const COLORS = ['#064987', '#0a3d6f', '#062645', '#3386cd', '#66a5da', '#99c3e6', '#cce1f3'];
  
  // Get top 5 provinces for pie chart
  const topProvinces = analyticsData.provinceData.slice(0, 5);
  const otherProvinces = analyticsData.provinceData.slice(5);
  const otherCount = otherProvinces.reduce((sum, province) => sum + province.count, 0);

  const [selectedGrowthType, setSelectedGrowthType] = useState<"monthly" | "weekly">("monthly");
  
  // const pieData = [
  //   ...topProvinces,
  //   { name: 'Other', count: otherCount }
  // ];

  const { data, isLoading } = useDashboardData();

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const rawGrowthData =
    selectedGrowthType === 'monthly'
      ? data?.monthlyUserGrowth   // [{ date, count }, …]
      : data?.userWeeklyGrowth;   // [{ week, users }, …]

  const formattedData = rawGrowthData?.map((item: any) => {
    if (selectedGrowthType === 'monthly') {
      const d = new Date(item.date);
      // e.g. "Jan", "Feb", …
      return {
        label: monthNames[d.getMonth()],
        users: item.count
      };
    } else {
      // already has a `week` string and `users` count
      return {
        label: item.week,
        users: item.users
      };
    }
  });

  const pieData = useMemo(() => {
    if (!data) return [];
    return data.userPerProvince.map((item: { name: string; count: number }) => ({
      name: item.name || "Unknown",  // fallback if name is null
      count: item.count
    }));
  }, [data]);


  if (isLoading) {
    return (
      <div className='flex justify-center items-center h-screen'>
        <LoadingSpinner size='large' message='Loading Dashboard Data'/>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Analytics Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={data?.totalUsers}
          icon={<Users size={22} />}
        />
        <StatCard
          title="New Users (24h)"
          value={data?.usersInLast24Hours}
          icon={<UserPlus size={22} />}
          // trend={{ value: 12, isPositive: true }}
          // description="vs. previous 24h"
        />
        <StatCard
          title="New Users (Month)"
          value={data?.usersInLast30Days}
          icon={<UserPlus size={22} />}
          // trend={{ value: 8, isPositive: true }}
          // description="vs. previous month"
        />
        <StatCard
          title="Consultation Requests"
          value={data?.consultancyPreBookings}
          icon={<User size={22} />}
          // description={`${data?.totalConsultants} active consultants`}
        />
      </div>



      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <Card className="p-6">
          <select 
            className='mb-4'
            value={selectedGrowthType}
            onChange={(e) => {
              setSelectedGrowthType(e.target.value as "monthly" | "weekly");
            }}
          >
            <option value="monthly">Monthly</option>
            <option value="weekly">Weekly</option>
          </select>
          <h2 className="text-lg font-semibold mb-4">
            {selectedGrowthType === 'monthly' ? 'Monthly' : 'Weekly'} User Growth
          </h2>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={formattedData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                {/* now use our unified “label” */}
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value} users`, 'Count']} />
                <Legend />
                <Line
                  dataKey="users"
                  type="monotone"
                  stroke="#064987"
                  strokeWidth={2}
                  name="Users"
                />
              </LineChart>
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
                <Tooltip
                  formatter={(value: number, name: string, props: any) => [`${value} users`, props.payload.name]}
                />
                {/* <Legend /> */}
              </RPieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
