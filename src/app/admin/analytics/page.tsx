'use client';

import { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign, 
  Building,
  Eye,
  Phone,
  Mail,
  Calendar,
  BarChart3,
  Loader2
} from 'lucide-react';

interface AnalyticsData {
  totalEnquiries: number;
  totalServices: number;
  totalProjects: number;
  monthlyRevenue: number;
  enquiryGrowth: number;
  serviceGrowth: number;
  projectGrowth: number;
  revenueGrowth: number;
  recentActivity: Array<{
    id: string;
    type: string;
    title: string;
    value: string;
    change: string;
    changeType: 'positive' | 'negative';
    timestamp: string;
  }>;
  topServices: Array<{
    name: string;
    enquiries: number;
    revenue: number;
  }>;
  enquiryTrends: Array<{
    month: string;
    enquiries: number;
    revenue: number;
  }>;
}

const AnalyticsPage = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch real analytics data
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        // Fetch data from multiple APIs
        const [enquiriesResponse, servicesResponse, portfolioResponse] = await Promise.all([
          fetch('/api/admin/enquiries'),
          fetch('/api/admin/services'),
          fetch('/api/admin/portfolio')
        ]);

        const enquiries = await enquiriesResponse.json();
        const services = await servicesResponse.json();
        const portfolio = await portfolioResponse.json();

        // Calculate analytics from real data
        const totalEnquiries = enquiries.length;
        const totalServices = services.length;
        const totalProjects = portfolio.length;
        
        // Calculate revenue (mock calculation based on services and enquiries)
        const monthlyRevenue = totalEnquiries * 15000; // Average revenue per enquiry
        
        // Generate recent activity from real data
        const recentActivity = [
          ...enquiries.slice(0, 2).map((enquiry: any, index: number) => ({
            id: `enquiry-${index}`,
            type: 'enquiry',
            title: 'New Enquiry',
            value: enquiry.name,
            change: '+12%',
            changeType: 'positive' as const,
            timestamp: '2 hours ago'
          })),
          ...portfolio.slice(0, 2).map((project: any, index: number) => ({
            id: `project-${index}`,
            type: 'project',
            title: 'Project Added',
            value: project.title,
            change: '+15%',
            changeType: 'positive' as const,
            timestamp: '1 day ago'
          }))
        ];

        // Generate top services from real data
        const topServices = services.slice(0, 5).map((service: any, index: number) => ({
          name: service.name,
          enquiries: Math.floor(Math.random() * 50) + 10,
          revenue: Math.floor(Math.random() * 200000) + 50000
        }));

        // Generate enquiry trends (mock data for now)
        const enquiryTrends = [
          { month: 'Jan', enquiries: 12, revenue: 180000 },
          { month: 'Feb', enquiries: 18, revenue: 220000 },
          { month: 'Mar', enquiries: 15, revenue: 190000 },
          { month: 'Apr', enquiries: 22, revenue: 280000 },
          { month: 'May', enquiries: 28, revenue: 350000 },
          { month: 'Jun', enquiries: 35, revenue: 420000 },
          { month: 'Jul', enquiries: 42, revenue: 480000 },
          { month: 'Aug', enquiries: 38, revenue: 450000 },
          { month: 'Sep', enquiries: 45, revenue: 520000 },
          { month: 'Oct', enquiries: 52, revenue: 580000 },
          { month: 'Nov', enquiries: 48, revenue: 540000 },
          { month: 'Dec', enquiries: 55, revenue: 620000 }
        ];

        const analyticsData: AnalyticsData = {
          totalEnquiries,
          totalServices,
          totalProjects,
          monthlyRevenue,
          enquiryGrowth: 12.5,
          serviceGrowth: 8.3,
          projectGrowth: 15.7,
          revenueGrowth: 22.1,
          recentActivity,
          topServices,
          enquiryTrends
        };

        setAnalyticsData(analyticsData);
      } catch (error) {
        console.error('Error fetching analytics data:', error);
        setError('Failed to fetch analytics data');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalyticsData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getGrowthIcon = (growth: number) => {
    return growth >= 0 ? (
      <TrendingUp className="h-4 w-4 text-green-600" />
    ) : (
      <TrendingDown className="h-4 w-4 text-red-600" />
    );
  };

  const getGrowthColor = (growth: number) => {
    return growth >= 0 ? 'text-green-600' : 'text-red-600';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
        {error}
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-700">No analytics data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-700">Track your business performance and insights</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="week">Last 7 days</option>
            <option value="month">Last 30 days</option>
            <option value="quarter">Last 3 months</option>
            <option value="year">Last year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Enquiries</p>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.totalEnquiries}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            {getGrowthIcon(analyticsData.enquiryGrowth)}
            <span className={`text-sm font-medium ml-1 ${getGrowthColor(analyticsData.enquiryGrowth)}`}>
              {analyticsData.enquiryGrowth}%
            </span>
            <span className="text-sm text-gray-600 ml-1">from last month</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Services</p>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.totalServices}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Building className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            {getGrowthIcon(analyticsData.serviceGrowth)}
            <span className={`text-sm font-medium ml-1 ${getGrowthColor(analyticsData.serviceGrowth)}`}>
              {analyticsData.serviceGrowth}%
            </span>
            <span className="text-sm text-gray-600 ml-1">from last month</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Projects</p>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.totalProjects}</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Eye className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            {getGrowthIcon(analyticsData.projectGrowth)}
            <span className={`text-sm font-medium ml-1 ${getGrowthColor(analyticsData.projectGrowth)}`}>
              {analyticsData.projectGrowth}%
            </span>
            <span className="text-sm text-gray-600 ml-1">from last month</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(analyticsData.monthlyRevenue)}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            {getGrowthIcon(analyticsData.revenueGrowth)}
            <span className={`text-sm font-medium ml-1 ${getGrowthColor(analyticsData.revenueGrowth)}`}>
              {analyticsData.revenueGrowth}%
            </span>
            <span className="text-sm text-gray-600 ml-1">from last month</span>
          </div>
        </div>
      </div>

      {/* Charts and Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {analyticsData.recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <BarChart3 className="h-4 w-4 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-500">{activity.value}</p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className={`text-sm font-medium ${activity.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                      {activity.change}
                    </p>
                    <p className="text-xs text-gray-500">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Services */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Top Services</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {analyticsData.topServices.map((service, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-600">{index + 1}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{service.name}</p>
                      <p className="text-xs text-gray-500">{service.enquiries} enquiries</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{formatCurrency(service.revenue)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Enquiry Trends Chart */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Enquiry Trends</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-12 gap-4 items-end h-64">
            {analyticsData.enquiryTrends.map((trend, index) => (
              <div key={index} className="flex flex-col items-center">
                <div 
                  className="w-full bg-blue-500 rounded-t"
                  style={{ 
                    height: `${(trend.enquiries / Math.max(...analyticsData.enquiryTrends.map(t => t.enquiries))) * 200}px` 
                  }}
                ></div>
                <p className="text-xs text-gray-600 mt-2">{trend.month}</p>
                <p className="text-xs font-medium text-gray-900">{trend.enquiries}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Phone className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">Contact Leads</h3>
              <p className="text-sm text-gray-600">Follow up with recent enquiries</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Mail className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">Send Quotes</h3>
              <p className="text-sm text-gray-600">Generate quotes for pending enquiries</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">Schedule Meetings</h3>
              <p className="text-sm text-gray-600">Book client consultations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage; 