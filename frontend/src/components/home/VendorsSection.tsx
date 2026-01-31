import { useState, useEffect } from 'react';
import { vendorsAPI } from '../../utils/api.js';

interface Vendor {
  _id: string;
  name: string;
  category: string;
}

const VendorsSection = () => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const response = await vendorsAPI.getAll();
        setVendors(response.data.vendors);
      } catch (error) {
        console.error('Error fetching vendors:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVendors();
  }, []);

  // Group vendors by category
  const vendorsByCategory = vendors.reduce((acc, vendor) => {
    if (!acc[vendor.category]) {
      acc[vendor.category] = [];
    }
    acc[vendor.category].push(vendor);
    return acc;
  }, {} as Record<string, Vendor[]>);

  if (loading) {
    return (
      <section id="vendors" className="py-20 bg-vintage-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-vintage-pink-400 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  if (vendors.length === 0) {
    return null;
  }

  return (
    <section id="vendors" className="py-20 bg-vintage-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Trusted Vendors</h2>
          <p className="section-subtitle">
            Our carefully selected network of professional service providers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(vendorsByCategory).map(([category, categoryVendors], index) => (
            <div
              key={category}
              className="card animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-xl font-serif text-vintage-pink-500 mb-4 border-b border-vintage-cream-200 pb-2">
                {category}
              </h3>
              <ul className="space-y-2">
                {categoryVendors.map((vendor) => (
                  <li
                    key={vendor._id}
                    className="text-gray-700 flex items-center"
                  >
                    <span className="w-2 h-2 bg-vintage-sage-400 rounded-full mr-3"></span>
                    {vendor.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VendorsSection;
