'use client';

import { useState, useEffect } from 'react';
import { 
  Building, 
  FileText, 
  TrendingUp, 
  Eye, 
  Phone, 
  Mail,
  Plus,
  DollarSign,
  Loader2
} from 'lucide-react';
import Link from 'next/link';

interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  area: number;
  status: string;
  createdAt: string;
}

interface Service {
  id: string;
  name: string;
  price: number;
  status: string;
}

const AdminDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('🔄 Fetching dashboard data...');
        
        // Check if user is authenticated
        const isLoggedIn = localStorage.getItem('isAdminLoggedIn');
        if (isLoggedIn !== 'true') {
          console.log('❌ User not authenticated, skipping data fetch');
          setLoading(false);
          return;
        }
        
        // Fetch enquiries
        const enquiriesResponse = await fetch('/api/admin/enquiries');
        console.log('📊 Enquiries response:', enquiriesResponse.status);
        
        // Fetch services
        const servicesResponse = await fetch('/api/admin/services');
        console.log('🔧 Services response:', servicesResponse.status);

        if (!enquiriesResponse.ok || !servicesResponse.ok) {
          throw new Error('Failed to fetch data');
        }

        const enquiriesData = await enquiriesResponse.json();
        const servicesData = await servicesResponse.json();
        
        console.log('✅ Data fetched successfully:', { 
          enquiries: enquiriesData.length, 
          services: servicesData.length 
        });
        
        setEnquiries(enquiriesData);
        setServices(servicesData);
      } catch (err) {
        console.log('❌ Error fetching data:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    {
      name: 'Total Enquiries',
      value: enquiries.length.toString(),
      change: '+12%',
      changeType: 'positive',
      icon: FileText,
    },
    {
      name: 'Active Services',
      value: services.filter(s => s.status === 'active').length.toString(),
      change: '+5%',
      changeType: 'positive',
      icon: Building,
    },
    {
      name: 'New Enquiries',
      value: enquiries.filter(e => e.status === 'new').length.toString(),
      change: '+18%',
      changeType: 'positive',
      icon: DollarSign,
    },
    {
      name: 'Total Services',
      value: services.length.toString(),
      change: '+8%',
      changeType: 'positive',
      icon: Eye,
    },
  ];

  const recentEnquiries = enquiries.slice(0, 5).map(enquiry => ({
    id: enquiry.id,
    name: enquiry.name,
    email: enquiry.email,
    phone: enquiry.phone,
    service: enquiry.service,
    area: `${enquiry.area} sqft`,
    date: enquiry.createdAt ? 
      (typeof enquiry.createdAt === 'object' && enquiry.createdAt.seconds) ?
        new Date(enquiry.createdAt.seconds * 1000).toLocaleDateString() :
        enquiry.createdAt :
      'N/A',
    status: enquiry.status,
  }));

  const quickActions = [
    {
      name: 'Add New Service',
      href: '/admin/services/new',
      icon: Plus,
      color: 'bg-blue-500',
    },
    {
      name: 'View Enquiries',
      href: '/admin/enquiries',
      icon: FileText,
      color: 'bg-green-500',
    },
    {
      name: 'Add Portfolio',
      href: '/admin/portfolio/new',
      icon: Building,
      color: 'bg-purple-500',
    },
    {
      name: 'Analytics',
      href: '/admin/analytics',
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  // Loading State
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-700">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-700">Welcome back! Here&apos;s what&apos;s happening with your business.</p>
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

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.changeType === 'positive' ? 'bg-green-100' : 'bg-red-100'}`}>
                <stat.icon className={`h-6 w-6 ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`} />
              </div>
            </div>
            <div className="mt-4">
              <span className={`text-sm font-medium ${
                stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </span>
              <span className="text-sm text-gray-600 ml-1">from last period</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Link
                key={action.name}
                href={action.href}
                className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className={`p-3 rounded-lg ${action.color} mb-3`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-900 text-center">{action.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Enquiries */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-900">Recent Enquiries</h2>
          <Link
            href="/admin/enquiries"
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Service
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Area
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentEnquiries.map((enquiry) => (
                <tr key={enquiry.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{enquiry.name}</div>
                      <div className="text-sm text-gray-500">{enquiry.email}</div>
                      <div className="text-sm text-gray-500">{enquiry.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {enquiry.service}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {enquiry.area}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {enquiry.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      enquiry.status === 'New' ? 'bg-yellow-100 text-yellow-800' :
                      enquiry.status === 'Contacted' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {enquiry.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Phone className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <Mail className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">New enquiry received from Rajesh Kumar</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">Project &quot;Luxury Villa&quot; completed</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">New service &quot;Swimming Pool&quot; added</p>
                <p className="text-xs text-gray-500">2 days ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">Website traffic increased by 25%</p>
                <p className="text-xs text-gray-500">3 days ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard; 