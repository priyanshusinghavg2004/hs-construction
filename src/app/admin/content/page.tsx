'use client';

import { useState, useEffect } from 'react';
import { 
  Save, 
  Eye, 
  Edit, 
  Globe,
  Home,
  DollarSign,
  Star,
  CheckCircle,
  Loader2,
  RefreshCw,
  ArrowRight,
  Building,
  Check,
  Crown
} from 'lucide-react';

interface WebsiteContent {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    features: string[];
    ctaPrimary: string;
    ctaSecondary: string;
    pricing: {
      structural: string;
      furnished: string;
      exclusive: string;
      presidential: string;
    };
    stats: {
      experience: string;
      projects: string;
    };
  };
  services: {
    title: string;
    subtitle: string;
    packages: Array<{
      name: string;
      price: string;
      unit: string;
      description: string;
      features: string[];
      popular: boolean;
    }>;
    whyChooseUs: {
      title: string;
      points: Array<{
        title: string;
        description: string;
      }>;
    };
  };
}

const ContentManagement = () => {
  const [content, setContent] = useState<WebsiteContent>({
    hero: {
      title: 'Building Your',
      subtitle: 'Dream Home',
      description: 'HS Construction delivers premium construction services with unmatched quality. From structural to presidential projects, we bring your vision to life.',
      features: ['Premium Quality Materials', 'Expert Team', 'Timely Delivery', '5+ Years Warranty'],
      ctaPrimary: 'Get Free Quote',
      ctaSecondary: 'View Our Work',
      pricing: {
        structural: '₹899/sqft',
        furnished: '₹1499/sqft',
        exclusive: '₹2099/sqft',
        presidential: '₹2599/sqft'
      },
      stats: {
        experience: '15+',
        projects: '500+'
      }
    },
    services: {
      title: 'Our Construction Packages',
      subtitle: 'Choose from our comprehensive construction packages designed to meet every budget and requirement',
      packages: [
        {
          name: 'Structural',
          price: '₹899',
          unit: 'per sqft',
          description: 'Basic structural construction with quality materials',
          features: ['RCC Structure', 'Brick Work', 'Plastering', 'Basic Electrical', 'Basic Plumbing', 'Flooring (Vitrified)', 'Painting (2 Coats)', 'Doors & Windows'],
          popular: false
        },
        {
          name: 'Furnished',
          price: '₹1499',
          unit: 'per sqft',
          description: 'Complete furnished construction with modern amenities',
          features: ['Everything in Structural', 'Modular Kitchen', 'Wardrobes', 'Bathroom Fittings', 'Lighting & Fans', 'Kitchen Appliances', 'Furniture Package', 'Interior Design'],
          popular: true
        },
        {
          name: 'Exclusive',
          price: '₹2099',
          unit: 'per sqft',
          description: 'Premium construction with luxury finishes and features',
          features: ['Everything in Furnished', 'Premium Materials', 'Custom Interiors', 'Smart Home Features', 'Landscaping', 'Premium Appliances', 'Designer Furniture', 'Project Management'],
          popular: false
        },
        {
          name: 'Presidential',
          price: '₹2599',
          unit: 'per sqft',
          description: 'Ultra-luxury construction with bespoke design and finishes',
          features: ['Everything in Exclusive', 'Bespoke Design', 'Luxury Materials', 'Home Automation', 'Swimming Pool', 'Garden Design', 'Premium Security', 'Concierge Service'],
          popular: false
        }
      ],
      whyChooseUs: {
        title: 'Why Choose HS Construction?',
        points: [
          {
            title: 'Premium Quality',
            description: 'We use only the finest materials and latest construction techniques'
          },
          {
            title: 'Expert Team',
            description: 'Our experienced professionals ensure flawless execution'
          },
          {
            title: 'Timely Delivery',
            description: 'We complete projects on schedule without compromising quality'
          }
        ]
      }
    }
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [previewMode, setPreviewMode] = useState(false);

  // Load content from API
  useEffect(() => {
    const loadContent = async () => {
      try {
        const response = await fetch('/api/content');
        if (response.ok) {
          const data = await response.json();
          if (Object.keys(data).length > 0) {
            setContent(data);
          }
        }
      } catch (error) {
        console.error('Error loading content:', error);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await fetch('/api/content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          section: activeSection,
          data: content[activeSection as keyof WebsiteContent]
        }),
      });

      if (response.ok) {
        alert('Content saved successfully!');
      } else {
        alert('Failed to save content');
      }
    } catch (error) {
      console.error('Error saving content:', error);
      alert('Error saving content');
    } finally {
      setSaving(false);
    }
  };

  const updateContent = (section: keyof WebsiteContent, field: string, value: any) => {
    setContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const updateNestedContent = (section: keyof WebsiteContent, parentField: string, field: string, value: any) => {
    setContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [parentField]: {
          ...(prev[section] as any)[parentField],
          [field]: value
        }
      }
    }));
  };

  const updateArrayItem = (section: keyof WebsiteContent, field: string, index: number, value: any) => {
    setContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: (prev[section] as any)[field].map((item: any, i: number) => 
          i === index ? value : item
        )
      }
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Content Management</h1>
          <p className="text-gray-600">Edit website content displayed on the home page</p>
        </div>
        <div className="flex items-center space-x-4">
                     <button
             onClick={() => setPreviewMode(!previewMode)}
             className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-medium"
           >
             <Eye className="h-4 w-4" />
             <span>{previewMode ? 'Hide Preview' : 'Show Preview'}</span>
           </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
                         <button
               onClick={() => setActiveSection('hero')}
               className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                 activeSection === 'hero'
                   ? 'border-blue-500 text-blue-600'
                   : 'border-transparent text-gray-700 hover:text-gray-900 hover:border-gray-300'
               }`}
             >
              <Home className="h-4 w-4" />
              <span>Hero Section</span>
            </button>
                         <button
               onClick={() => setActiveSection('services')}
               className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                 activeSection === 'services'
                   ? 'border-blue-500 text-blue-600'
                   : 'border-transparent text-gray-700 hover:text-gray-900 hover:border-gray-300'
               }`}
             >
              <DollarSign className="h-4 w-4" />
              <span>Services Section</span>
            </button>
          </nav>
        </div>

        <div className="p-6">
          {/* Hero Section Editor */}
          {activeSection === 'hero' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Main Title
                  </label>
                                     <input
                     type="text"
                     value={content.hero.title}
                     onChange={(e) => updateContent('hero', 'title', e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                     placeholder="Enter main title"
                   />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subtitle
                  </label>
                                     <input
                     type="text"
                     value={content.hero.subtitle}
                     onChange={(e) => updateContent('hero', 'subtitle', e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                     placeholder="Enter subtitle"
                   />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                                 <textarea
                   value={content.hero.description}
                   onChange={(e) => updateContent('hero', 'description', e.target.value)}
                   rows={3}
                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                   placeholder="Enter description"
                 />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Features
                </label>
                <div className="space-y-2">
                  {content.hero.features.map((feature, index) => (
                                         <input
                       key={index}
                       type="text"
                       value={feature}
                       onChange={(e) => updateArrayItem('hero', 'features', index, e.target.value)}
                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                       placeholder={`Enter feature ${index + 1}`}
                     />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary CTA Text
                  </label>
                                     <input
                     type="text"
                     value={content.hero.ctaPrimary}
                     onChange={(e) => updateContent('hero', 'ctaPrimary', e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                     placeholder="Enter primary CTA text"
                   />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Secondary CTA Text
                  </label>
                                     <input
                     type="text"
                     value={content.hero.ctaSecondary}
                     onChange={(e) => updateContent('hero', 'ctaSecondary', e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                     placeholder="Enter secondary CTA text"
                   />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Pricing</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(content.hero.pricing).map(([key, value]) => (
                    <div key={key}>
                      <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                        {key}
                      </label>
                                             <input
                         type="text"
                         value={value}
                         onChange={(e) => updateNestedContent('hero', 'pricing', key, e.target.value)}
                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                         placeholder={`Enter ${key} price`}
                       />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Statistics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Years Experience
                    </label>
                                         <input
                       type="text"
                       value={content.hero.stats.experience}
                       onChange={(e) => updateNestedContent('hero', 'stats', 'experience', e.target.value)}
                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                       placeholder="Enter years experience"
                     />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Projects Completed
                    </label>
                                         <input
                       type="text"
                       value={content.hero.stats.projects}
                       onChange={(e) => updateNestedContent('hero', 'stats', 'projects', e.target.value)}
                       className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                       placeholder="Enter projects completed"
                     />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Services Section Editor */}
          {activeSection === 'services' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Section Title
                  </label>
                                     <input
                     type="text"
                     value={content.services.title}
                     onChange={(e) => updateContent('services', 'title', e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                     placeholder="Enter section title"
                   />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Section Subtitle
                  </label>
                                     <input
                     type="text"
                     value={content.services.subtitle}
                     onChange={(e) => updateContent('services', 'subtitle', e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                     placeholder="Enter section subtitle"
                   />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Service Packages</h3>
                <div className="space-y-6">
                  {content.services.packages.map((pkg, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-medium text-gray-900">Package {index + 1}</h4>
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={pkg.popular}
                            onChange={(e) => updateArrayItem('services', 'packages', index, { ...pkg, popular: e.target.checked })}
                            className="rounded"
                          />
                          <span className="text-sm text-gray-600">Popular</span>
                        </label>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Package Name
                          </label>
                                                     <input
                             type="text"
                             value={pkg.name}
                             onChange={(e) => updateArrayItem('services', 'packages', index, { ...pkg, name: e.target.value })}
                             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                             placeholder="Enter package name"
                           />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Price
                          </label>
                                                     <input
                             type="text"
                             value={pkg.price}
                             onChange={(e) => updateArrayItem('services', 'packages', index, { ...pkg, price: e.target.value })}
                             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                             placeholder="Enter price"
                           />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Unit
                          </label>
                                                     <input
                             type="text"
                             value={pkg.unit}
                             onChange={(e) => updateArrayItem('services', 'packages', index, { ...pkg, unit: e.target.value })}
                             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                             placeholder="Enter unit (e.g., per sqft)"
                           />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                          </label>
                                                     <input
                             type="text"
                             value={pkg.description}
                             onChange={(e) => updateArrayItem('services', 'packages', index, { ...pkg, description: e.target.value })}
                             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                             placeholder="Enter package description"
                           />
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Features (one per line)
                        </label>
                                                 <textarea
                           value={pkg.features.join('\n')}
                           onChange={(e) => updateArrayItem('services', 'packages', index, { ...pkg, features: e.target.value.split('\n').filter(f => f.trim()) })}
                           rows={4}
                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                           placeholder="Enter features (one per line)"
                         />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Why Choose Us</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Section Title
                  </label>
                                     <input
                     type="text"
                     value={content.services.whyChooseUs.title}
                     onChange={(e) => updateContent('services', 'whyChooseUs', { ...content.services.whyChooseUs, title: e.target.value })}
                     className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                     placeholder="Enter section title"
                   />
                </div>
                
                <div className="mt-4 space-y-4">
                  {content.services.whyChooseUs.points.map((point, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Point Title
                          </label>
                                                     <input
                             type="text"
                             value={point.title}
                             onChange={(e) => {
                               const newPoints = [...content.services.whyChooseUs.points];
                               newPoints[index] = { ...point, title: e.target.value };
                               updateContent('services', 'whyChooseUs', { ...content.services.whyChooseUs, points: newPoints });
                             }}
                             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                             placeholder="Enter point title"
                           />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Point Description
                          </label>
                                                     <input
                             type="text"
                             value={point.description}
                             onChange={(e) => {
                               const newPoints = [...content.services.whyChooseUs.points];
                               newPoints[index] = { ...point, description: e.target.value };
                               updateContent('services', 'whyChooseUs', { ...content.services.whyChooseUs, points: newPoints });
                             }}
                             className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                             placeholder="Enter point description"
                           />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Preview Mode */}
      {previewMode && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Website Preview</h3>
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            {activeSection === 'hero' && (
              <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden min-h-screen">
                {/* Background Images */}
                <div className="absolute inset-0">
                  {/* Main background image */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
                    style={{
                      backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
                    }}
                  ></div>
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/80 to-blue-900/90"></div>
                </div>

                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
                </div>

                <div className="container mx-auto px-4 py-20 lg:py-32 relative z-10">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-8">
                      <div className="space-y-4">
                        <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                          {content.hero.title}
                          <span className="text-yellow-400 block">{content.hero.subtitle}</span>
                          With Excellence
                        </h1>
                        <p className="text-xl text-blue-100 leading-relaxed">
                          {content.hero.description}
                        </p>
                      </div>

                      {/* Features */}
                      <div className="grid grid-cols-2 gap-4">
                        {content.hero.features.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                            <span className="text-blue-100">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* CTA Buttons */}
                      <div className="flex flex-col sm:flex-row gap-4">
                        <button className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-300 transition-colors flex items-center justify-center space-x-2">
                          <span>{content.hero.ctaPrimary}</span>
                          <ArrowRight className="w-5 h-5" />
                        </button>
                        <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors text-center">
                          {content.hero.ctaSecondary}
                        </button>
                      </div>

                      {/* Pricing Preview */}
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-3">Starting Prices</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-yellow-400 font-semibold">{content.hero.pricing.structural}</span>
                            <p className="text-blue-100">Structural</p>
                          </div>
                          <div>
                            <span className="text-yellow-400 font-semibold">{content.hero.pricing.furnished}</span>
                            <p className="text-blue-100">Furnished</p>
                          </div>
                          <div>
                            <span className="text-yellow-400 font-semibold">{content.hero.pricing.exclusive}</span>
                            <p className="text-blue-100">Exclusive</p>
                          </div>
                          <div>
                            <span className="text-yellow-400 font-semibold">{content.hero.pricing.presidential}</span>
                            <p className="text-blue-100">Presidential</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Content - Image Gallery */}
                    <div className="relative">
                      {/* Main Image */}
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                        <img 
                          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                          alt="Luxury Home Construction"
                          className="w-full h-96 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                        <div className="absolute bottom-6 left-6 text-white">
                          <h3 className="text-xl font-semibold">Luxury Villa Project</h3>
                          <p className="text-blue-100">Presidential Package</p>
                        </div>
                      </div>
                      
                      {/* Floating Elements */}
                      <div className="absolute -top-4 -right-4 bg-yellow-400 text-blue-900 p-4 rounded-lg shadow-lg">
                        <div className="text-center">
                          <div className="text-2xl font-bold">{content.hero.stats.experience}</div>
                          <div className="text-sm">Years Experience</div>
                        </div>
                      </div>
                      
                      <div className="absolute -bottom-4 -left-4 bg-white text-blue-900 p-4 rounded-lg shadow-lg">
                        <div className="text-center">
                          <div className="text-2xl font-bold">{content.hero.stats.projects}</div>
                          <div className="text-sm">Projects Completed</div>
                        </div>
                      </div>

                      {/* Small Image Grid */}
                      <div className="grid grid-cols-2 gap-4 mt-6">
                        <div className="rounded-lg overflow-hidden shadow-lg">
                          <img 
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2053&q=80"
                            alt="Interior Design"
                            className="w-full h-32 object-cover"
                          />
                        </div>
                        <div className="rounded-lg overflow-hidden shadow-lg">
                          <img 
                            src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                            alt="Swimming Pool"
                            className="w-full h-32 object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}
            
            {activeSection === 'services' && (
              <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                  {/* Header */}
                  <div className="text-center mb-16">
                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                      {content.services.title}
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                      {content.services.subtitle}
                    </p>
                  </div>

                  {/* Services Grid */}
                  <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8 mb-16">
                    {content.services.packages.map((pkg, index) => {
                      const icons = [Building, Home, Crown, Star];
                      const images = [
                        'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2053&q=80',
                        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
                      ];
                      const Icon = icons[index] || Building;
                      
                      return (
                        <div
                          key={pkg.name}
                          className={`relative bg-white rounded-2xl shadow-lg overflow-hidden border-2 ${pkg.popular ? 'border-yellow-400 scale-105' : 'border-gray-200'} hover:shadow-xl transition-all duration-300`}
                        >
                          {/* Popular Badge */}
                          {pkg.popular && (
                            <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold z-10">
                              Most Popular
                            </div>
                          )}

                          {/* Service Image */}
                          <div className="relative h-48 overflow-hidden">
                            <img 
                              src={images[index] || images[0]}
                              alt={pkg.name}
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                            <div className="absolute bottom-4 left-4 text-white">
                              <Icon className="w-8 h-8 mb-2" />
                              <h3 className="text-xl font-bold">{pkg.name}</h3>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-6">
                            {/* Price */}
                            <div className="mb-4">
                              <div className="flex items-baseline">
                                <span className="text-3xl font-bold text-gray-900">{pkg.price}</span>
                                <span className="text-gray-600 ml-1">{pkg.unit}</span>
                              </div>
                              <p className="text-gray-600 mt-1">{pkg.description}</p>
                            </div>

                            {/* Features */}
                            <ul className="space-y-2 mb-6">
                              {pkg.features.slice(0, 4).map((feature, featureIndex) => (
                                <li key={featureIndex} className="flex items-start space-x-2">
                                  <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                  <span className="text-sm text-gray-700">{feature}</span>
                                </li>
                              ))}
                              {pkg.features.length > 4 && (
                                <li className="text-sm text-gray-500">+{pkg.features.length - 4} more features</li>
                              )}
                            </ul>

                            {/* CTA Button */}
                            <button
                              className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-colors ${
                                pkg.popular
                                  ? 'bg-yellow-400 text-yellow-900 hover:bg-yellow-300'
                                  : 'bg-blue-600 text-white hover:bg-blue-700'
                              }`}
                            >
                              Get Quote
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Why Choose Us Section */}
                  <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                      <div>
                        <h3 className="text-3xl font-bold text-gray-900 mb-6">
                          {content.services.whyChooseUs.title}
                        </h3>
                        <div className="space-y-4">
                          {content.services.whyChooseUs.points.map((point, index) => {
                            const icons = [Star, Check, Home];
                            const colors = ['blue', 'green', 'purple'];
                            const Icon = icons[index] || Star;
                            const color = colors[index] || 'blue';
                            
                            const bgColorClass = color === 'blue' ? 'bg-blue-100' : color === 'green' ? 'bg-green-100' : color === 'purple' ? 'bg-purple-100' : 'bg-blue-100';
                            const textColorClass = color === 'blue' ? 'text-blue-600' : color === 'green' ? 'text-green-600' : color === 'purple' ? 'text-purple-600' : 'text-blue-600';
                            
                            return (
                              <div key={index} className="flex items-start space-x-4">
                                <div className={`w-12 h-12 ${bgColorClass} rounded-lg flex items-center justify-center flex-shrink-0`}>
                                  <Icon className={`w-6 h-6 ${textColorClass}`} />
                                </div>
                                <div>
                                  <h4 className="font-semibold text-gray-900">{point.title}</h4>
                                  <p className="text-gray-600">{point.description}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      
                      <div className="relative">
                        <img 
                          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                          alt="Modern Construction"
                          className="w-full h-80 object-cover rounded-lg shadow-lg"
                        />
                        <div className="absolute -bottom-4 -right-4 bg-yellow-400 text-yellow-900 p-4 rounded-lg shadow-lg">
                          <div className="text-center">
                            <div className="text-2xl font-bold">15+</div>
                            <div className="text-sm">Years Experience</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentManagement; 