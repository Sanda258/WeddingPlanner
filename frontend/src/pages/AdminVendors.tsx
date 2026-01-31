import { useState, useEffect } from 'react';
import { vendorsAPI } from '../utils/api.js';
import { FaPlus, FaEdit, FaTrash, FaSave, FaTimes } from 'react-icons/fa';

interface Vendor {
  _id?: string;
  name: string;
  category: string;
  phoneNumber: string;
  email: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    whatsapp?: string;
    website?: string;
  };
  notes: string;
  isActive: boolean;
}

const categories = [
  'Cameraman',
  'Makeup Artist',
  'Florist',
  'Decorator',
  'Caterer',
  'DJ',
  'Venue',
  'Photographer',
  'Videographer',
  'Wedding Planner',
  'Other',
];

const AdminVendors = () => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);
  const [showForm, setShowForm] = useState(false);

  const emptyVendor: Vendor = {
    name: '',
    category: categories[0],
    phoneNumber: '',
    email: '',
    socialLinks: {},
    notes: '',
    isActive: true,
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      const response = await vendorsAPI.getAllAdmin();
      setVendors(response.data.vendors);
    } catch (error) {
      console.error('Error fetching vendors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVendor) return;

    try {
      if (editingVendor._id) {
        await vendorsAPI.update(editingVendor._id, editingVendor);
      } else {
        await vendorsAPI.create(editingVendor);
      }
      await fetchVendors();
      setEditingVendor(null);
      setShowForm(false);
    } catch (error) {
      console.error('Error saving vendor:', error);
      alert('Failed to save vendor');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this vendor?')) return;

    try {
      await vendorsAPI.delete(id);
      await fetchVendors();
    } catch (error) {
      console.error('Error deleting vendor:', error);
      alert('Failed to delete vendor');
    }
  };

  const startEdit = (vendor: Vendor) => {
    setEditingVendor(vendor);
    setShowForm(true);
  };

  const startNew = () => {
    setEditingVendor(emptyVendor);
    setShowForm(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-vintage-pink-400"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-display text-vintage-sage-700">Vendor Management</h2>
        <button onClick={startNew} className="btn-primary flex items-center gap-2">
          <FaPlus /> Add Vendor
        </button>
      </div>

      {/* Form Modal */}
      {showForm && editingVendor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-serif text-vintage-sage-700">
                {editingVendor._id ? 'Edit Vendor' : 'Add New Vendor'}
              </h3>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingVendor(null);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes className="text-2xl" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                  <input
                    type="text"
                    value={editingVendor.name}
                    onChange={(e) => setEditingVendor({ ...editingVendor, name: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select
                    value={editingVendor.category}
                    onChange={(e) => setEditingVendor({ ...editingVendor, category: e.target.value })}
                    className="input-field"
                    required
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={editingVendor.phoneNumber}
                    onChange={(e) => setEditingVendor({ ...editingVendor, phoneNumber: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={editingVendor.email}
                    onChange={(e) => setEditingVendor({ ...editingVendor, email: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Instagram</label>
                <input
                  type="url"
                  value={editingVendor.socialLinks.instagram || ''}
                  onChange={(e) =>
                    setEditingVendor({
                      ...editingVendor,
                      socialLinks: { ...editingVendor.socialLinks, instagram: e.target.value },
                    })
                  }
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Facebook</label>
                <input
                  type="url"
                  value={editingVendor.socialLinks.facebook || ''}
                  onChange={(e) =>
                    setEditingVendor({
                      ...editingVendor,
                      socialLinks: { ...editingVendor.socialLinks, facebook: e.target.value },
                    })
                  }
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp</label>
                <input
                  type="text"
                  value={editingVendor.socialLinks.whatsapp || ''}
                  onChange={(e) =>
                    setEditingVendor({
                      ...editingVendor,
                      socialLinks: { ...editingVendor.socialLinks, whatsapp: e.target.value },
                    })
                  }
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                <input
                  type="url"
                  value={editingVendor.socialLinks.website || ''}
                  onChange={(e) =>
                    setEditingVendor({
                      ...editingVendor,
                      socialLinks: { ...editingVendor.socialLinks, website: e.target.value },
                    })
                  }
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                <textarea
                  value={editingVendor.notes}
                  onChange={(e) => setEditingVendor({ ...editingVendor, notes: e.target.value })}
                  className="input-field"
                  rows={3}
                  maxLength={500}
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={editingVendor.isActive}
                  onChange={(e) => setEditingVendor({ ...editingVendor, isActive: e.target.checked })}
                  className="mr-2"
                />
                <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
                  Active (visible on website)
                </label>
              </div>

              <div className="flex gap-4 pt-4">
                <button type="submit" className="btn-primary flex items-center gap-2 flex-1">
                  <FaSave /> Save Vendor
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingVendor(null);
                  }}
                  className="btn-outline flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Vendors List */}
      <div className="card">
        {vendors.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No vendors yet. Click "Add Vendor" to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-vintage-cream-200">
                  <th className="text-left py-3 px-4 font-semibold text-vintage-sage-700">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-vintage-sage-700">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-vintage-sage-700">Phone</th>
                  <th className="text-left py-3 px-4 font-semibold text-vintage-sage-700">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-vintage-sage-700">Status</th>
                  <th className="text-right py-3 px-4 font-semibold text-vintage-sage-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map((vendor) => (
                  <tr key={vendor._id} className="border-b border-vintage-cream-100 hover:bg-vintage-cream-50">
                    <td className="py-3 px-4">{vendor.name}</td>
                    <td className="py-3 px-4">{vendor.category}</td>
                    <td className="py-3 px-4">{vendor.phoneNumber}</td>
                    <td className="py-3 px-4">{vendor.email || '-'}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          vendor.isActive
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {vendor.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => startEdit(vendor)}
                        className="text-vintage-sage-600 hover:text-vintage-pink-500 mr-3"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(vendor._id!)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminVendors;
