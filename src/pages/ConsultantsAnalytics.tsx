
import React from 'react';
import { analyticsData } from '@/data/mockData';
import { Card } from '@/components/ui/card';
import StatCard from '@/components/ui/StatCard';
import { Users, MapPin, Building2, Star } from 'lucide-react';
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
  PieChart,
  Pie,
  LabelList
} from 'recharts';

const ConsultantsAnalytics: React.FC = () => {
  const pieColors = ['#064987', '#0a3d6f', '#062645', '#3386cd', '#66a5da', '#99c3e6'];
  
  // Prepare data for the category chart
  const categoryData = Object.entries(analyticsData.consultantsByCategory).map(([name, count]) => ({
    name,
    count
  }));
  
  // Prepare data for the province chart
  const provinceData = Object.entries(analyticsData.consultantsByProvince).map(([name, count]) => ({
    name,
    count
  }));
  
  // Prepare data for the city chart
  const cityData = Object.entries(analyticsData.consultantsByCity).map(([name, count]) => ({
    name,
    count
  }));

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Consultants"
          value={analyticsData.totalConsultants}
          icon={<Users size={22} />}
        />
        <StatCard
          title="Cities Covered"
          value={Object.keys(analyticsData.consultantsByCity).length}
          icon={<MapPin size={22} />}
        />
        <StatCard
          title="Provinces Covered"
          value={Object.keys(analyticsData.consultantsByProvince).length}
          icon={<MapPin size={22} />}
        />
        <StatCard
          title="Consultation Requests"
          value={analyticsData.consultationRequests}
          description="From website users"
          icon={<Building2 size={22} />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Consultants by Category</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="count"
                  nameKey="name"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} consultants`, 'Count']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Consultants by Province</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={provinceData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 50, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  tick={{ fontSize: 12 }}
                  width={100}
                />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#064987" name="Consultants">
                  <LabelList dataKey="count" position="right" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Consultants by City</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={cityData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#064987" name="Consultants">
                <LabelList dataKey="count" position="top" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};

export default ConsultantsAnalytics;
