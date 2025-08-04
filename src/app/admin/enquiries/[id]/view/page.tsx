'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Edit, User, Mail, Phone, MessageSquare, Loader2, Calendar, Building, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  area: number;
  message: string;
  status: string;
  priority: string;
  createdAt: string;
  updatedAt?: string;
}

const ViewEnquiry = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEnquiry = async () => {
      try {
        const response = await fetch(`/api/admin/enquiries/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setEnquiry({
            ...data,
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
          setError('Failed to fetch enquiry data');
        }
      } catch (error) {
        console.error('Error fetching enquiry:', error);
        setError('Error fetching enquiry data');
      } finally {
        setLoading(false);
      }
    };

    fetchEnquiry();
  }, [params.id]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New':
        return 'bg-blue-100 text-blue-800';
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'Contacted':
        return 'bg-purple-100 text-purple-800';
      case 'Quoted':
        return 'bg-green-100 text-green-800';
      case 'Converted':
        return 'bg-emerald-100 text-emerald-800';
      case 'Lost':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Low':
        return 'bg-gray-100 text-gray-800';
      case 'Medium':
        return 'bg-blue-100 text-blue-800';
      case 'High':
        return 'bg-orange-100 text-orange-800';
      case 'Urgent':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-700">Loading enquiry data...</p>
        </div>
      </div>
    );
  }

  if (error || !enquiry) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error || 'Enquiry not found'}
        </div>
        <div className="mt-4">
          <Link
            href="/admin/enquiries"
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Enquiries</span>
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
            href="/admin/enquiries"
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Enquiries</span>
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-gray-900">Enquiry Details</h1>
          <Link
            href={`/admin/enquiries/${params.id}/edit`}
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
          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <User className="h-5 w-5 mr-2" />
              Contact Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center space-x-3">
                <User className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p className="font-medium text-gray-900">{enquiry.name}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium text-gray-900">{enquiry.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-medium text-gray-900">{enquiry.phone}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Building className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Service Required</p>
                  <p className="font-medium text-gray-900">{enquiry.service || 'Not specified'}</p>
                </div>
              </div>

              {enquiry.area && (
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Area</p>
                    <p className="font-medium text-gray-900">{enquiry.area} sq ft</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Message */}
          {enquiry.message && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <MessageSquare className="h-5 w-5 mr-2" />
                Enquiry Message
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{enquiry.message}</p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status & Priority */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Status & Priority</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">Status</p>
                <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(enquiry.status)}`}>
                  {enquiry.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Priority</p>
                <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getPriorityColor(enquiry.priority)}`}>
                  {enquiry.priority}
                </span>
              </div>
            </div>
          </div>

          {/* Timestamps */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Timestamps</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Created</p>
                  <p className="font-medium text-gray-900">{enquiry.createdAt}</p>
                </div>
              </div>
              {enquiry.updatedAt && (
                <div className="flex items-center space-x-3">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Last Updated</p>
                    <p className="font-medium text-gray-900">{enquiry.updatedAt}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                href={`/admin/enquiries/${params.id}/edit`}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Edit className="h-4 w-4" />
                <span>Edit Enquiry</span>
              </Link>
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to delete this enquiry?')) {
                    fetch(`/api/admin/enquiries/${params.id}`, {
                      method: 'DELETE'
                    }).then(response => {
                      if (response.ok) {
                        alert('Enquiry deleted successfully!');
                        router.push('/admin/enquiries');
                      } else {
                        alert('Failed to delete enquiry');
                      }
                    }).catch(error => {
                      console.error('Error deleting enquiry:', error);
                      alert('Error deleting enquiry');
                    });
                  }
                }}
                className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete Enquiry
              </button>
            </div>
          </div>

          {/* Contact Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Actions</h3>
            <div className="space-y-3">
              <a
                href={`mailto:${enquiry.email}`}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>
              <a
                href={`tel:${enquiry.phone}`}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Phone className="h-4 w-4" />
                <span>Call</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewEnquiry; 