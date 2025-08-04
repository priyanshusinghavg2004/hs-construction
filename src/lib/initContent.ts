import { db } from './firebase';
import { doc, setDoc } from 'firebase/firestore';

const defaultContent = {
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

export const initializeContent = async () => {
  try {
    // Initialize hero content
    await setDoc(doc(db, 'websiteContent', 'hero'), {
      ...defaultContent.hero,
      updatedAt: new Date().toISOString()
    });

    // Initialize services content
    await setDoc(doc(db, 'websiteContent', 'services'), {
      ...defaultContent.services,
      updatedAt: new Date().toISOString()
    });

    console.log('✅ Website content initialized successfully!');
    return true;
  } catch (error) {
    console.error('❌ Error initializing content:', error);
    return false;
  }
}; 