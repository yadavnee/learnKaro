require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('./models/Course');

const courses = [
  {
    title: 'Full-Stack Web Development with React & Node.js',
    description: 'This comprehensive bootcamp will take you from a complete beginner to a confident full-stack developer. You\'ll learn to build production-ready web applications using the MERN stack — MongoDB, Express.js, React, and Node.js.',
    shortDescription: 'Master the MERN stack and build production-ready web applications.',
    instructor: {
      name: 'Amit Kumar',
      bio: '8+ years of industry experience. Previously built scalable systems at Flipkart.',
      designation: 'Senior Full-Stack Developer • Ex-Flipkart',
    },
    category: 'webdev',
    level: 'Advanced',
    price: { current: 499, original: 4999 },
    thumbnail: '/images/course-webdev.png',
    duration: '38 Hours',
    lectures: 42,
    rating: { average: 4.9, count: 2847 },
    badge: 'Bestseller',
    enrolledStudents: 12500,
    features: ['42 HD Video Lectures', '38 Hours Content', 'Lifetime Access', 'Certificate', '24/7 Support', 'Source Code'],
    curriculum: [
      {
        moduleTitle: 'Module 1: Web Fundamentals',
        lessons: [
          { title: 'Introduction to Web Development', duration: '12:30', isFree: true },
          { title: 'HTML5 – Structure & Semantics', duration: '45:00' },
          { title: 'CSS3 – Styling & Layouts', duration: '55:00' },
          { title: 'Flexbox & CSS Grid Deep Dive', duration: '40:00' },
          { title: 'Responsive Design', duration: '35:00' },
        ],
      },
      {
        moduleTitle: 'Module 2: JavaScript Mastery',
        lessons: [
          { title: 'JavaScript Fundamentals', duration: '50:00' },
          { title: 'DOM Manipulation', duration: '45:00' },
          { title: 'ES6+ Features', duration: '40:00' },
          { title: 'Async JS – Promises & Async/Await', duration: '38:00' },
        ],
      },
      {
        moduleTitle: 'Module 3: React.js',
        lessons: [
          { title: 'React Basics & JSX', duration: '45:00' },
          { title: 'Components & Props', duration: '40:00' },
          { title: 'State & Lifecycle', duration: '50:00' },
          { title: 'React Hooks Deep Dive', duration: '55:00' },
          { title: 'React Router', duration: '35:00' },
        ],
      },
      {
        moduleTitle: 'Module 4: Node.js & Backend',
        lessons: [
          { title: 'Node.js Fundamentals', duration: '40:00' },
          { title: 'Express.js Framework', duration: '45:00' },
          { title: 'REST API Design', duration: '50:00' },
          { title: 'MongoDB & Mongoose', duration: '55:00' },
          { title: 'Authentication with JWT', duration: '45:00' },
        ],
      },
    ],
  },
  {
    title: 'Data Science & Machine Learning Complete Bootcamp',
    description: 'Learn Python, Pandas, NumPy, Matplotlib, Scikit-Learn, TensorFlow and more. Build real ML models for the Indian market.',
    shortDescription: 'Master Data Science with Python. Build real ML & AI projects.',
    instructor: {
      name: 'Priya Sharma',
      bio: 'Ex-Data Lead at Amazon India. M.Tech from IIT Bombay.',
      designation: 'Lead Data Scientist • Ex-Amazon',
    },
    category: 'datascience',
    level: 'Intermediate',
    price: { current: 599, original: 5999 },
    thumbnail: '/images/course-datascience.png',
    duration: '45 Hours',
    lectures: 56,
    rating: { average: 4.8, count: 1923 },
    badge: 'Popular',
    enrolledStudents: 8900,
    features: ['56 HD Video Lectures', '45 Hours Content', 'Lifetime Access', 'Certificate', 'Datasets Included'],
    curriculum: [
      {
        moduleTitle: 'Module 1: Python for Data Science',
        lessons: [
          { title: 'Python Basics', duration: '40:00', isFree: true },
          { title: 'NumPy & Pandas', duration: '55:00' },
          { title: 'Data Visualization', duration: '50:00' },
        ],
      },
      {
        moduleTitle: 'Module 2: Machine Learning',
        lessons: [
          { title: 'ML Fundamentals', duration: '45:00' },
          { title: 'Regression Models', duration: '50:00' },
          { title: 'Classification Models', duration: '55:00' },
          { title: 'Clustering & Dimensionality Reduction', duration: '40:00' },
        ],
      },
    ],
  },
  {
    title: 'UI/UX Design Masterclass – From Zero to Pro',
    description: 'Learn Figma, design thinking, user research, wireframing, prototyping and build a stunning design portfolio.',
    shortDescription: 'Master UI/UX Design with Figma. Build a pro portfolio.',
    instructor: {
      name: 'Rahul Verma',
      bio: 'Lead Designer at Swiggy. NID Ahmedabad alumnus.',
      designation: 'Lead Product Designer • Ex-Swiggy',
    },
    category: 'design',
    level: 'Beginner',
    price: { current: 399, original: 3999 },
    thumbnail: '/images/course-uiux.png',
    duration: '28 Hours',
    lectures: 34,
    rating: { average: 4.7, count: 1245 },
    badge: 'New',
    enrolledStudents: 5600,
    features: ['34 HD Video Lectures', '28 Hours Content', 'Figma Files', 'Certificate', 'Portfolio Projects'],
    curriculum: [
      {
        moduleTitle: 'Module 1: Design Foundations',
        lessons: [
          { title: 'What is UI/UX Design?', duration: '15:00', isFree: true },
          { title: 'Design Principles', duration: '40:00' },
          { title: 'Color Theory & Typography', duration: '50:00' },
        ],
      },
    ],
  },
  {
    title: 'Digital Marketing & SEO Mastery – Grow Any Business',
    description: 'Learn SEO, Google Ads, Facebook Ads, Content Marketing, Email Marketing and build real campaigns.',
    shortDescription: 'Master Digital Marketing & SEO. Grow businesses online.',
    instructor: {
      name: 'Sunita Kapoor',
      bio: 'Digital Marketing Consultant. Managed ₹10Cr+ in ad budgets.',
      designation: 'Marketing Director • Consultant',
    },
    category: 'marketing',
    level: 'Beginner',
    price: { current: 349, original: 3499 },
    thumbnail: '/images/course-marketing.png',
    duration: '30 Hours',
    lectures: 38,
    rating: { average: 4.8, count: 987 },
    badge: 'Trending',
    enrolledStudents: 4200,
    features: ['38 Video Lectures', '30 Hours Content', 'Templates Included', 'Certificate'],
    curriculum: [],
  },
  {
    title: 'Cloud Computing & DevOps with AWS – Complete Guide',
    description: 'Master AWS, Docker, Kubernetes, CI/CD pipelines, and Infrastructure as Code. Get cloud-certified.',
    shortDescription: 'Master AWS, Docker, Kubernetes and get cloud-certified.',
    instructor: {
      name: 'Vikram Rao',
      bio: 'AWS Solutions Architect. 12+ years in Infrastructure at PayTM.',
      designation: 'Cloud Architect • Ex-PayTM',
    },
    category: 'cloud',
    level: 'Advanced',
    price: { current: 699, original: 6999 },
    thumbnail: '/images/course-cloud.png',
    duration: '40 Hours',
    lectures: 48,
    rating: { average: 4.9, count: 756 },
    badge: 'Hot',
    enrolledStudents: 3800,
    features: ['48 Video Lectures', '40 Hours Content', 'AWS Free Tier Setup', 'Certificate'],
    curriculum: [],
  },
  {
    title: 'Mobile App Development with Flutter & Dart',
    description: 'Build beautiful cross-platform mobile apps for iOS & Android using Flutter. Includes 5 real-world projects.',
    shortDescription: 'Build cross-platform mobile apps with Flutter & Dart.',
    instructor: {
      name: 'Deepak Mehta',
      bio: 'Flutter GDE. Built apps with 1M+ downloads on Play Store.',
      designation: 'Flutter GDE • Mobile Lead',
    },
    category: 'mobile',
    level: 'Intermediate',
    price: { current: 449, original: 4499 },
    thumbnail: '/images/course-mobile.png',
    duration: '35 Hours',
    lectures: 40,
    rating: { average: 4.6, count: 654 },
    badge: 'Popular',
    enrolledStudents: 3100,
    features: ['40 Video Lectures', '35 Hours Content', 'Source Code', 'Certificate'],
    curriculum: [],
  },
];

async function seed() {
  try {
    console.log('🔌 Connecting to MongoDB for seeding...');
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅ Connected!\n');

    // Clear existing courses
    await Course.deleteMany({});
    console.log('🗑️  Cleared existing courses.');

    // Insert courses
    const created = await Course.insertMany(courses);
    console.log(`✅ Seeded ${created.length} courses successfully!\n`);

    created.forEach(c => {
      console.log(`  📚 ${c.title} (${c.slug})`);
    });

    console.log('\n🎉 Database seeded!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    console.log('💡 Note: Check your DNS/SRV resolution or provide a direct connection string.');
    process.exit(1);
  }
}

seed();
