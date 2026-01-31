import { useState, useEffect } from 'react';
import { homepageAPI } from '../utils/api.js';
import { FaSave } from 'react-icons/fa';

interface ContentSection {
  title: string;
  content: string;
  additionalData?: {
    instagram?: string;
    facebook?: string;
    whatsapp?: string;
  };
}

const AdminContent = () => {
  const [hero, setHero] = useState<ContentSection>({ title: '', content: '' });
  const [vision, setVision] = useState<ContentSection>({ title: '', content: '' });
  const [mission, setMission] = useState<ContentSection>({ title: '', content: '' });
  const [contact, setContact] = useState<ContentSection>({
    title: '',
    content: '',
    additionalData: { instagram: '', facebook: '', whatsapp: '' },
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await homepageAPI.getAll();
      const content = response.data.content;

      if (content.hero) setHero(content.hero);
      if (content.vision) setVision(content.vision);
      if (content.mission) setMission(content.mission);
      if (content.contact) setContact(content.contact);
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (section: string, data: ContentSection) => {
    setSaving(section);
    try {
      await homepageAPI.updateSection(section, data);
      alert('Content updated successfully!');
    } catch (error) {
      console.error('Error updating content:', error);
      alert('Failed to update content');
    } finally {
      setSaving(null);
    }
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
      <h2 className="text-3xl font-display text-vintage-sage-700 mb-8">Homepage Content</h2>

      <div className="space-y-8">
        {/* Hero Section */}
        <div className="card">
          <h3 className="text-xl font-serif text-vintage-sage-700 mb-4">Hero Section</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={hero.title}
                onChange={(e) => setHero({ ...hero, title: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Tagline</label>
              <textarea
                value={hero.content}
                onChange={(e) => setHero({ ...hero, content: e.target.value })}
                className="input-field"
                rows={2}
              />
            </div>
            <button
              onClick={() => handleSave('hero', hero)}
              disabled={saving === 'hero'}
              className="btn-primary flex items-center gap-2"
            >
              <FaSave /> {saving === 'hero' ? 'Saving...' : 'Save Hero Section'}
            </button>
          </div>
        </div>

        {/* Vision Section */}
        <div className="card">
          <h3 className="text-xl font-serif text-vintage-sage-700 mb-4">Vision Section</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={vision.title}
                onChange={(e) => setVision({ ...vision, title: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
              <textarea
                value={vision.content}
                onChange={(e) => setVision({ ...vision, content: e.target.value })}
                className="input-field"
                rows={4}
              />
            </div>
            <button
              onClick={() => handleSave('vision', vision)}
              disabled={saving === 'vision'}
              className="btn-primary flex items-center gap-2"
            >
              <FaSave /> {saving === 'vision' ? 'Saving...' : 'Save Vision Section'}
            </button>
          </div>
        </div>

        {/* Mission Section */}
        <div className="card">
          <h3 className="text-xl font-serif text-vintage-sage-700 mb-4">Mission Section</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={mission.title}
                onChange={(e) => setMission({ ...mission, title: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
              <textarea
                value={mission.content}
                onChange={(e) => setMission({ ...mission, content: e.target.value })}
                className="input-field"
                rows={4}
              />
            </div>
            <button
              onClick={() => handleSave('mission', mission)}
              disabled={saving === 'mission'}
              className="btn-primary flex items-center gap-2"
            >
              <FaSave /> {saving === 'mission' ? 'Saving...' : 'Save Mission Section'}
            </button>
          </div>
        </div>

        {/* Contact Section */}
        <div className="card">
          <h3 className="text-xl font-serif text-vintage-sage-700 mb-4">Contact Section</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={contact.title}
                onChange={(e) => setContact({ ...contact, title: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={contact.content}
                onChange={(e) => setContact({ ...contact, content: e.target.value })}
                className="input-field"
                rows={2}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Instagram URL</label>
                <input
                  type="url"
                  value={contact.additionalData?.instagram || ''}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      additionalData: { ...contact.additionalData, instagram: e.target.value },
                    })
                  }
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Facebook URL</label>
                <input
                  type="url"
                  value={contact.additionalData?.facebook || ''}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      additionalData: { ...contact.additionalData, facebook: e.target.value },
                    })
                  }
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp Number</label>
                <input
                  type="text"
                  value={contact.additionalData?.whatsapp || ''}
                  onChange={(e) =>
                    setContact({
                      ...contact,
                      additionalData: { ...contact.additionalData, whatsapp: e.target.value },
                    })
                  }
                  className="input-field"
                  placeholder="+1234567890"
                />
              </div>
            </div>
            <button
              onClick={() => handleSave('contact', contact)}
              disabled={saving === 'contact'}
              className="btn-primary flex items-center gap-2"
            >
              <FaSave /> {saving === 'contact' ? 'Saving...' : 'Save Contact Section'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminContent;
