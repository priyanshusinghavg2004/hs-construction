'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Edit, Image, Building, MapPin, Calendar, Loader2, Star, DollarSign, Users } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  area: number;
  duration?: string;
  budget?: number;
  status: string;
  clientName?: string;
  imageUrls: string[];
  features: string[];
  challenges?: string;
  solutions?: string;
  clientTestimonial?: string;
  featured: boolean;
  createdAt: string;
  updatedAt?: string;
}

const ViewPortfolioItem = ({ params }: { params: { id: string } }) => {
  const router = useRouter();
  const [portfolio, setPortfolio] = useState<PortfolioItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await fetch(`/api/admin/portfolio/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setPortfolio({
            ...data,
            features: Array.isArray(data.features) ? data.features : [],
            imageUrls: Array.isArray(data.imageUrls) ? data.imageUrls : [],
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
          setError('Failed to fetch portfolio data');
        }
      } catch (error) {
        console.error('Error fetching portfolio:', error);
        setError('Error fetching portfolio data');
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [params.id]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Planning':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'residential':
        return 'bg-blue-100 text-blue-800';
      case 'commercial':
        return 'bg-green-100 text-green-800';
      case 'interior':
        return 'bg-purple-100 text-purple-800';
      case 'renovation':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-700">Loading portfolio data...</p>
        </div>
      </div>
    );
  }

  if (error || !portfolio) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error || 'Portfolio item not found'}
        </div>
        <div className="mt-4">
          <Link
            href="/admin/portfolio"
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <Link
            href="/admin/portfolio"
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-gray-900">Project Details</h1>
          <Link
            href={`/admin/portfolio/${params.id}/edit`}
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
          {/* Project Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                  <Building className="h-5 w-5 mr-2" />
                  {portfolio.title}
                </h2>
                <div className="flex items-center space-x-2 mb-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(portfolio.category)}`}>
                    {portfolio.category.charAt(0).toUpperCase() + portfolio.category.slice(1)}
                  </span>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(portfolio.status)}`}>
                    {portfolio.status}
                  </span>
                  {portfolio.featured && (
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      <Star className="h-3 w-3 mr-1" />
                      Featured
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-700 leading-relaxed">{portfolio.description}</p>
            </div>

            {/* Project Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-gray-700">
                  <span className="font-medium">Location:</span> {portfolio.location}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Building className="h-4 w-4 text-gray-400" />
                <span className="text-gray-700">
                  <span className="font-medium">Area:</span> {portfolio.area} sq ft
                </span>
              </div>
              {portfolio.duration && (
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-700">
                    <span className="font-medium">Duration:</span> {portfolio.duration}
                  </span>
                </div>
              )}
              {portfolio.budget && (
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-700">
                    <span className="font-medium">Budget:</span> ₹{portfolio.budget.toLocaleString()}
                  </span>
                </div>
              )}
              {portfolio.clientName && (
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-700">
                    <span className="font-medium">Client:</span> {portfolio.clientName}
                  </span>
                </div>
              )}
            </div>

            {/* Features */}
            {portfolio.features.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {portfolio.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Challenges & Solutions */}
            {(portfolio.challenges || portfolio.solutions) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {portfolio.challenges && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Challenges Faced</h3>
                    <p className="text-gray-700 leading-relaxed">{portfolio.challenges}</p>
                  </div>
                )}
                {portfolio.solutions && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Solutions Implemented</h3>
                    <p className="text-gray-700 leading-relaxed">{portfolio.solutions}</p>
                  </div>
                )}
              </div>
            )}

            {/* Client Testimonial */}
            {portfolio.clientTestimonial && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Client Testimonial</h3>
                <blockquote className="text-gray-700 italic">
                  "{portfolio.clientTestimonial}"
                </blockquote>
              </div>
            )}
          </div>

          {/* Images */}
          {portfolio.imageUrls.length > 0 && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Image className="h-5 w-5 mr-2" />
                Project Images
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {portfolio.imageUrls.map((url, index) => (
                  <div key={index} className="relative h-48 bg-gray-200 rounded-lg overflow-hidden">
                    <img
                      src={url}
                      alt={`${portfolio.title} - Image ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                  </div>
                ))}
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
                <span className="font-medium text-gray-900">
                  {portfolio.category.charAt(0).toUpperCase() + portfolio.category.slice(1)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className={`font-medium px-2 py-1 rounded text-xs ${getStatusColor(portfolio.status)}`}>
                  {portfolio.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Featured:</span>
                <span className="font-medium text-gray-900">
                  {portfolio.featured ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Features:</span>
                <span className="font-medium text-gray-900">{portfolio.features.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Images:</span>
                <span className="font-medium text-gray-900">{portfolio.imageUrls.length}</span>
              </div>
            </div>
          </div>

          {/* Project Stats */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Area:</span>
                <span className="font-medium text-gray-900">{portfolio.area} sq ft</span>
              </div>
              {portfolio.budget && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Budget:</span>
                  <span className="font-medium text-gray-900">₹{portfolio.budget.toLocaleString()}</span>
                </div>
              )}
              {portfolio.duration && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium text-gray-900">{portfolio.duration}</span>
                </div>
              )}
            </div>
          </div>

          {/* Timestamps */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Timestamps</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Created:</span>
                <span className="font-medium text-gray-900">{portfolio.createdAt}</span>
              </div>
              {portfolio.updatedAt && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Updated:</span>
                  <span className="font-medium text-gray-900">{portfolio.updatedAt}</span>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
            <div className="space-y-3">
              <Link
                href={`/admin/portfolio/${params.id}/edit`}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Edit className="h-4 w-4" />
                <span>Edit Project</span>
              </Link>
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to delete this portfolio item?')) {
                    // Handle delete
                    fetch(`/api/admin/portfolio/${params.id}`, {
                      method: 'DELETE'
                    }).then(response => {
                      if (response.ok) {
                        alert('Portfolio item deleted successfully!');
                        router.push('/admin/portfolio');
                      } else {
                        alert('Failed to delete portfolio item');
                      }
                    }).catch(error => {
                      console.error('Error deleting portfolio item:', error);
                      alert('Error deleting portfolio item');
                    });
                  }
                }}
                className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPortfolioItem; 