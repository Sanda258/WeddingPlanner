import Admin from '../models/Admin.js';
import HomepageContent from '../models/HomepageContent.js';

/**
 * Seed initial data for the application
 * Creates default admin user and homepage content
 */
export const seedDatabase = async () => {
  try {
    // Check if admin already exists
    const adminExists = await Admin.findOne({});
    
    if (!adminExists) {
      // Create default admin
      const admin = new Admin({
        email: process.env.ADMIN_EMAIL || 'admin@weddingplanner.com',
        password: process.env.ADMIN_PASSWORD || 'admin123',
        name: 'Admin'
      });
      
      await admin.save();
      console.log('✓ Default admin user created');
      console.log(`  Email: ${admin.email}`);
      console.log('  Password: (check .env file)');
    }

    // Seed default homepage content
    const defaultContent = [
      {
        section: 'hero',
        title: 'Creating Timeless Memories',
        content: 'Your dream wedding, perfectly planned with elegance and grace'
      },
      {
        section: 'vision',
        title: 'Our Vision',
        content: 'To create unforgettable wedding experiences that reflect the unique love story of each couple. We believe every detail matters in crafting the perfect celebration of your forever.'
      },
      {
        section: 'mission',
        title: 'Our Mission',
        content: 'We are dedicated to providing exceptional wedding planning services with personalized attention to detail. Our goal is to turn your dreams into reality while ensuring a stress-free and joyful planning journey.'
      },
      {
        section: 'contact',
        title: 'Get In Touch',
        content: 'Let\'s start planning your special day together',
        additionalData: {
          instagram: 'https://instagram.com/yourweddingplanner',
          facebook: 'https://facebook.com/yourweddingplanner',
          whatsapp: '+1234567890'
        }
      }
    ];

    for (const content of defaultContent) {
      const exists = await HomepageContent.findOne({ section: content.section });
      if (!exists) {
        await HomepageContent.create(content);
        console.log(`✓ Created ${content.section} content`);
      }
    }

  } catch (error) {
    console.error('Error seeding database:', error);
  }
};
