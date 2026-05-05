const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Project = require('./models/Project');
const Task = require('./models/Task');
const connectDB = require('./config/db');

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    console.log('Clearing existing Projects and Tasks...');
    await Project.deleteMany();
    await Task.deleteMany();

    console.log('Finding an Admin user...');
    const adminUser = await User.findOne({ role: 'Admin' });

    if (!adminUser) {
      console.error('ERROR: No Admin user found! Please sign up as an Admin first.');
      process.exit(1);
    }

    // Create User Specified Diverse Projects
    const projects = [
      {
        title: 'Project Management System',
        description: 'A web app where teams can create projects, assign tasks, and track progress with role-based access. Demonstrates RBAC, REST APIs, and database relationships.',
        deadline: new Date('2026-11-15'),
        performanceStatus: 'On Track',
        createdBy: adminUser._id,
        members: [adminUser._id]
      },
      {
        title: 'Smart Study Planner',
        description: 'A productivity app for students to manage subjects, study schedules, and deadlines. Features daily study plans, tracking, and exam reminders.',
        deadline: new Date('2026-10-01'),
        performanceStatus: 'On Track',
        createdBy: adminUser._id,
        members: [adminUser._id]
      },
      {
        title: 'E-Commerce Web Application',
        description: 'A complete online shopping platform with product listings, cart, checkout, and admin panel for product management.',
        deadline: new Date('2026-12-01'),
        performanceStatus: 'At Risk',
        createdBy: adminUser._id,
        members: [adminUser._id]
      },
      {
        title: 'Real-Time Chat Application',
        description: 'A messaging app like WhatsApp with one-to-one chat, online status, and timestamps using Socket.IO.',
        deadline: new Date('2026-09-15'),
        performanceStatus: 'Delayed',
        createdBy: adminUser._id,
        members: [adminUser._id]
      },
      {
        title: 'Hospital Management System',
        description: 'Enterprise-level system to manage patients, doctors, and appointments. Features complex database design and role-based dashboards.',
        deadline: new Date('2027-02-28'),
        performanceStatus: 'On Track',
        createdBy: adminUser._id,
        members: [adminUser._id]
      },
      {
        title: 'Expense Tracker with Analytics',
        description: 'Track daily expenses and visualize spending with charts. Features category tracking and budget alerts using Recharts.',
        deadline: new Date('2026-08-20'),
        performanceStatus: 'On Track',
        createdBy: adminUser._id,
        members: [adminUser._id]
      },
      {
        title: 'Online Quiz / Exam System',
        description: 'Platform for conducting tests and quizzes. Features timer-based exams, auto evaluation, and admin controls for quiz creation.',
        deadline: new Date('2026-11-30'),
        performanceStatus: 'On Track',
        createdBy: adminUser._id,
        members: [adminUser._id]
      },
      {
        title: 'Job Portal System',
        description: 'Platform connecting job seekers and recruiters. Features job posting, resume upload, and application tracking.',
        deadline: new Date('2027-01-15'),
        performanceStatus: 'On Track',
        createdBy: adminUser._id,
        members: [adminUser._id]
      }
    ];

    const createdProjects = await Project.insertMany(projects);
    console.log(`Created ${createdProjects.length} reference projects.`);

    // Create some initial tasks for the first project
    const tasks = [
      {
        title: 'Implement RBAC Logic',
        overview: 'Develop the core middleware for Role-Based Access Control to secure admin routes.',
        projectId: createdProjects[0]._id,
        assignedTo: adminUser._id,
        status: 'In Progress',
        priority: 'High',
        category: 'Development',
        dueDate: new Date('2026-05-20')
      },
      {
        title: 'Design Dashboard UI',
        overview: 'Create a high-fidelity dashboard design using Tailwind CSS and React Icons.',
        projectId: createdProjects[0]._id,
        assignedTo: adminUser._id,
        status: 'Done',
        priority: 'Medium',
        category: 'Design',
        dueDate: new Date('2026-05-10')
      },
      {
        title: 'API Documentation',
        overview: 'Document all REST API endpoints for the project management system using Swagger/Markdown.',
        projectId: createdProjects[0]._id,
        assignedTo: adminUser._id,
        status: 'To Do',
        priority: 'Low',
        category: 'Other',
        dueDate: new Date('2026-06-01')
      }
    ];

    await Task.insertMany(tasks);
    console.log('Created initial reference tasks.');

    console.log('Final Database Seeding Completed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
