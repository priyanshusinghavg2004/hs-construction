import { useState, useEffect } from 'react';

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

const defaultContent: WebsiteContent = {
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
};

export const useContent = () => {
  const [content, setContent] = useState<WebsiteContent>(defaultContent);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await fetch('/api/content');
        if (response.ok) {
          const data = await response.json();
          if (Object.keys(data).length > 0) {
            setContent(data);
          }
        }
      } catch (err) {
        console.error('Error fetching content:', err);
        setError('Failed to load content');
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  return { content, loading, error };
}; 