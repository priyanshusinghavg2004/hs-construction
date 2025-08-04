'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Edit, Building, DollarSign, CheckCircle, Loader2, Calendar, Star } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  category: string;
  features: string[];
  imageUrl?: string;
  duration?: string;
  warranty?: string;
  popular: boolean;
  status: string;
  createdAt: string;
  updatedAt?: string;
}

const ViewService = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await fetch(`/api/admin/services/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setService({
            ...data,
            features: Array.isArray(data.features) ? data.features : [],
            createdAt: data.createdAt ? 
              (typeof data.createdAt === 'object' && data.createdAt.seconds) ?
                new Date(data.createdAt.seconds * 1000).toLocaleDateString() :
                data.createdAt :
              'N/A',
            updatedAt: data.updatedAt ? 
              (typeof data.updatedAt === 'object' && data.updatedAt.seconds) ?
                new Date(data.updatedAt.seconds * 1000).toLocaleDateString() :
                data.updatedAt :
              undefined
          });
        } else {
          setError('Failed to fetch service data');
        }
      } catch (error) {
        console.error('Error fetching service:', error);
        setError('Error fetching service data');
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [params.id]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Inactive':
        return 'bg-red-100 text-red-800';
      case 'Draft':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Basic':
        return 'bg-blue-100 text-blue-800';
      case 'Standard':
        return 'bg-green-100 text-green-800';
      case 'Premium':
        return 'bg-purple-100 text-purple-800';
      case 'Luxury':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-700">Loading service data...</p>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error || 'Service not found'}
        </div>
        <div className="mt-4">
          <Link
            href="/admin/services"
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Services</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <Link
            href="/admin/services"
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Services</span>
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-gray-900">Service Details</h1>
          <Link
            href={`/admin/services/${params.id}/edit`}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Edit className="h-4 w-4" />
            <span>Edit</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Service Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                  <Building className="h-5 w-5 mr-2" />
                  {service.name}
                </h2>
                <div className="flex items-center space-x-2 mb-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(service.category)}`}>
                    {service.category}
                  </span>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(service.status)}`}>
                    {service.status}
                  </span>
                  {service.popular && (
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      <Star className="h-3 w-3 mr-1" />
                      Popular
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="text-3xl font-bold text-blue-600">
                ₹{service.price}
                <span className="text-sm font-normal text-gray-600 ml-1">{service.unit}</span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 leading-relaxed">{service.description}</p>
            </div>

            {/* Features */}
            {service.features.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Key Features
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.duration && (
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-700">
                    <span className="font-medium">Duration:</span> {service.duration}
                  </span>
                </div>
              )}
              {service.warranty && (
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-700">
                    <span className="font-medium">Warranty:</span> {service.warranty}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Image */}
          {service.imageUrl && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Image</h3>
              <div className="relative h-64 bg-gray-200 rounded-lg overflow-hidden">
                <img
                  src={service.imageUrl}
                  alt={service.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Info</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Category:</span>
                <span className="font-medium text-gray-900">{service.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className={`font-medium px-2 py-1 rounded text-xs ${getStatusColor(service.status)}`}>
                  {service.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Popular:</span>
                <span className="font-medium text-gray-900">
                  {service.popular ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Features:</span>
                <span className="font-medium text-gray-900">{service.features.length}</span>
              </div>
            </div>
          </div>

          {/* Timestamps */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Timestamps</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Created:</span>
                <span className="font-medium text-gray-900">{service.createdAt}</span>
              </div>
              {service.updatedAt && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Updated:</span>
                  <span className="font-medium text-gray-900">{service.updatedAt}</span>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
            <div className="space-y-3">
              <Link
                href={`/admin/services/${params.id}/edit`}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Edit className="h-4 w-4" />
                <span>Edit Service</span>
              </Link>
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to delete this service?')) {
                    // Handle delete
                    fetch(`/api/admin/services/${params.id}`, {
                      method: 'DELETE'
                    }).then(response => {
                      if (response.ok) {
                        alert('Service deleted successfully!');
                        router.push('/admin/services');
                      } else {
                        alert('Failed to delete service');
                      }
                    }).catch(error => {
                      console.error('Error deleting service:', error);
                      alert('Error deleting service');
                    });
                  }
                }}
                className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewService; 