# JanSeva Medical ERP System

A comprehensive healthcare management system built with modern web technologies, featuring role-based dashboards, patient management, and clinic operations.

## 🏥 Overview

JanSeva is a full-stack Medical ERP system designed to streamline healthcare operations across multiple roles including Super Admins, Clinic Admins, Doctors, Lab Staff, Receptionists, and Patients. The system provides role-specific dashboards and functionalities to ensure efficient healthcare delivery.

## 🚀 Tech Stack

### Backend
- **Node.js** with Express.js
- **Supabase** for database and authentication
- **CORS** enabled for cross-origin requests
- **Jest** for testing

### Frontend
- **Next.js 16** with App Router
- **React 19** with modern hooks
- **Tailwind CSS** for styling
- **Radix UI** components
- **Lucide React** icons

## 📁 Project Structure

```
Medical_ERP_System/
├── janseva-backend/          # Node.js Express API
│   ├── src/
│   │   ├── config/           # Database configuration
│   │   ├── controllers/      # API controllers
│   │   ├── middleware/       # Authentication & authorization
│   │   ├── routes/           # API routes
│   │   └── utils/            # Utility functions
│   ├── tests/                # API tests
│   ├── seed.js               # Database seeding
│   └── seed_demo.js          # Demo data seeding
├── janseva-frontend/         # Next.js React application
│   ├── src/
│   │   ├── app/              # App router pages
│   │   ├── components/       # Reusable components
│   │   └── lib/              # Utility libraries
│   └── public/               # Static assets
└── docs/                     # Documentation files
```

## 🔐 Demo Credentials

| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| **Super Admin** | superadmin@janseva.com | super123 | Full system access |
| **Clinic Admin** | clinicadmin@janseva.com | clinic123 | Clinic management |
| **Doctor** | doctor@janseva.com | doctor123 | Patient care |
| **Lab Staff** | labstaff@janseva.com | lab123 | Lab operations |
| **Reception** | reception@janseva.com | reception123 | Front desk |
| **Patient** | patient@janseva.com | patient123 | Personal records |

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Supabase account

### 1. Clone Repository
```bash
git clone <repository-url>
cd Medical_ERP_System
```

### 2. Backend Setup
```bash
cd janseva-backend
npm install
```

Create `.env` file:
```env
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
PORT=5000
```

### 3. Frontend Setup
```bash
cd janseva-frontend
npm install
```

Create `.env.local` file:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Database Setup
```bash
cd janseva-backend
node seed_demo.js
```

### 5. Start Development Servers

**Backend:**
```bash
cd janseva-backend
npm run dev
# Server runs on http://localhost:5000
```

**Frontend:**
```bash
cd janseva-frontend
npm run dev
# Application runs on http://localhost:3001
```

## 🎯 Features by Role

### 🔧 Super Admin Dashboard
- System health monitoring
- Clinic management and registration
- User management across all clinics
- System configuration and security
- Analytics and reporting
- Backup and restore operations

### 🏥 Clinic Admin Dashboard
- Staff management and scheduling
- Patient oversight and statistics
- Clinic operations monitoring
- Financial reporting
- Inventory management

### 👨⚕️ Doctor Dashboard
- Today's appointment queue
- Patient medical records
- Prescription writing
- Lab test requests
- Follow-up scheduling
- Clinical notes and documentation

### 🧪 Lab Staff Dashboard
- Pending lab tests
- Sample tracking
- Results entry
- Quality control
- Equipment management

### 📋 Reception Dashboard
- Appointment scheduling
- Patient check-in/check-out
- Queue management
- Payment processing
- Insurance verification

### 👤 Patient Dashboard
- Personal health records
- Appointment history
- Prescription tracking
- Lab results viewing
- Medical document access

## 🔌 API Endpoints

### Core Endpoints
- `GET /health` - Health check
- `POST /api/v1/users` - User management
- `GET /api/v1/dashboard/role-dashboard` - Role-specific dashboard data

### Module Endpoints
- `/api/v1/patients` - Patient management
- `/api/v1/appointments` - Appointment scheduling
- `/api/v1/prescriptions` - Prescription management
- `/api/v1/labs` - Lab test management
- `/api/v1/clinics` - Clinic operations

## 🧪 Testing

### Backend Tests
```bash
cd janseva-backend
npm test
```

### Frontend Development
```bash
cd janseva-frontend
npm run lint
npm run build
```

## 🚀 Deployment

### Backend Deployment
```bash
cd janseva-backend
npm start
```

### Frontend Deployment
```bash
cd janseva-frontend
npm run build
npm start
```

## 🔒 Security Features

- **Role-based access control (RBAC)**
- **JWT authentication via Supabase**
- **API route protection**
- **Data encryption at rest**
- **CORS configuration**
- **Input validation and sanitization**

## 📊 Database Schema

The system uses Supabase PostgreSQL with the following main tables:
- `users` - User accounts and profiles
- `clinics` - Clinic information
- `patients` - Patient records
- `appointments` - Appointment scheduling
- `prescriptions` - Medical prescriptions
- `lab_tests` - Laboratory tests and results

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 📞 Support

For technical support or questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation in the `/docs` folder

## 🔄 Version History

- **v1.0.0** - Initial release with role-based dashboards
- Role-specific authentication and authorization
- Core medical ERP functionalities
- Demo data and user accounts

---

**Built with ❤️ by LinkingEra LLP**