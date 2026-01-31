# JanSeva Medical ERP System

A comprehensive healthcare management system built with modern web technologies, featuring role-based dashboards, patient management, clinic operations, and professional ID generation system.

## 🏥 Overview

JanSeva is a full-stack Medical ERP system designed to streamline healthcare operations across multiple roles including Super Admins, Clinic Admins, Doctors, Lab Staff, Receptionists, and Patients. The system provides role-specific dashboards with real data integration and professional ID management.

## 🚀 Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB Atlas** cloud database
- **Mongoose** ODM for MongoDB
- **JWT** authentication
- **Custom ID Generator** utility
- **CORS** enabled for cross-origin requests
- **Jest** for testing

### Frontend
- **Next.js 16** with App Router
- **React 19** with modern hooks
- **Tailwind CSS** for styling
- **Radix UI** components
- **Lucide React** icons
- **Real-time API integration**

## 🔐 Live Demo Credentials

### 🌐 **Access URL:** `http://localhost:3000`

### 👑 **Super Admin**
```
Email: superadmin@janseva.com
Password: super123
Role: System Administrator
Access: Full system control
```

### 🏥 **Clinic Admin**
```
Email: clinicadmin@janseva.com
Password: clinic123
Role: Dr. Rajesh Sharma
Access: Clinic management
```

### 👨‍⚕️ **Doctors (Choose any)**
```
1. Dr. Amit Kumar (General Medicine)
   Email: dr.kumar@janseva.com
   Password: doctor123
   Fee: ₹1,200

2. Dr. Priya Sharma (Cardiology)
   Email: dr.sharma@janseva.com
   Password: doctor123
   Fee: ₹2,000

3. Dr. Suresh Patel (Pediatrics)
   Email: dr.patel@janseva.com
   Password: doctor123
   Fee: ₹1,500

4. Dr. Kavita Singh (Gynecology)
   Email: dr.singh@janseva.com
   Password: doctor123
   Fee: ₹1,800

5. Dr. Rohit Gupta (Orthopedics)
   Email: dr.gupta@janseva.com
   Password: doctor123
   Fee: ₹2,200
```

### 📋 **Reception Staff**
```
1. Sunita Devi (Morning Shift)
   Email: reception1@janseva.com
   Password: reception123
   Experience: 5 years

2. Meera Joshi (Evening Shift)
   Email: reception2@janseva.com
   Password: reception123
   Experience: 3 years

3. Anjali Verma (Full Day)
   Email: reception3@janseva.com
   Password: reception123
   Experience: 7 years
```

### 🧪 **Lab Staff**
```
1. Ramesh Kumar (Clinical Pathology)
   Email: lab1@janseva.com
   Password: lab123
   Certification: DMLT, BMLT

2. Pooja Sharma (Microbiology)
   Email: lab2@janseva.com
   Password: lab123
   Certification: MSc Microbiology

3. Vikash Singh (Biochemistry)
   Email: lab3@janseva.com
   Password: lab123
   Certification: BSc MLT

4. Nisha Gupta (Hematology)
   Email: lab4@janseva.com
   Password: lab123
   Certification: DMLT, Advanced
```

## 🆔 Professional ID System

### Auto-Generated ID Formats
- **Patients:** `PAT202412001` (PAT + YYYYMM + sequence)
- **Doctors:** `DOCGEN001` (DOC + specialization + sequence)
- **Lab Staff:** `LABPAT001` (LAB + specialization + sequence)
- **Receptionists:** `RECMOR001` (REC + shift + sequence)
- **Bookings:** `BK202412150001` (BK + YYYYMMDD + sequence)
- **Prescriptions:** `PRX202412150001` (PRX + YYYYMMDD + sequence)
- **Tests:** `TSTBLD20241215001` (TST + type + YYYYMMDD + sequence)

### Features
- ✅ **Auto-Generation:** All IDs created automatically
- ✅ **Professional Format:** Structured, meaningful identifiers
- ✅ **Role-Based:** Different formats for different user types
- ✅ **Date Integration:** Creation date embedded in IDs
- ✅ **Validation:** Built-in format validation
- ✅ **Parsing:** Extract information from existing IDs

## 🛠️ Quick Start

### Prerequisites
- Node.js (v18+)
- npm or yarn
- MongoDB Atlas account

### 1. Clone & Install
```bash
git clone <repository-url>
cd Medical_ERP_System

# Backend
cd janseva-backend
npm install

# Frontend
cd ../janseva-frontend
npm install
```

### 2. Environment Setup

**Backend (.env):**
```env
PORT=4000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/janseva_medical_erp
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
```

**Frontend (.env.local):**
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1
```

### 3. Database Setup
```bash
cd janseva-backend
node seed_demo.js
```

### 4. Start Servers
```bash
# Backend (Terminal 1)
cd janseva-backend
npm start

# Frontend (Terminal 2)
cd janseva-frontend
npm run dev
```

### 5. Access Application
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:4000

## 🎯 Role-Based Features

### 👑 Super Admin
- System health monitoring
- User management
- Clinic registration
- Security configuration
- Analytics & reporting
- Backup & restore

### 🏥 Clinic Admin
- Staff management
- Patient oversight
- Financial reporting
- Clinic operations
- Professional ID management

### 👨‍⚕️ Doctor
- Appointment queue
- Patient medical records
- Prescription writing
- Lab test requests
- Clinical documentation

### 📋 Reception
- **Appointment Booking:** Complete patient health records
- **Queue Management:** Live patient status tracking
- **Billing:** Automated fee calculation
- **Patient Registration:** Auto-generated professional IDs
- **Workflow Integration:** Lab and doctor coordination

### 🧪 Lab Staff
- Pending lab tests
- Sample tracking
- Results entry
- Quality control
- Test management

## 🔌 API Endpoints

### Authentication
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration
- `GET /api/v1/auth/me` - Get current user

### Appointments
- `GET /api/v1/appointments` - Get appointments
- `POST /api/v1/appointments` - Create appointment
- `PUT /api/v1/appointments/:id` - Update appointment
- `GET /api/v1/appointments/doctors` - Get doctors list

### Users & Patients
- `GET /api/v1/users` - User management
- `GET /api/v1/patients` - Patient management
- `POST /api/v1/patients` - Create patient

### Medical Records
- `GET /api/v1/prescriptions` - Prescription management
- `GET /api/v1/labs` - Lab test management
- `POST /api/v1/labs` - Create lab test

## 📊 Database Schema

### Collections
- **users** - User accounts with professional IDs
- **clinics** - Clinic information
- **patients** - Patient records with auto-generated IDs
- **appointments** - Appointment scheduling
- **doctors** - Doctor profiles with specializations
- **prescriptions** - Medical prescriptions
- **labtests** - Laboratory tests

## 🔒 Security Features

- **JWT Authentication** with MongoDB integration
- **Role-based Access Control (RBAC)**
- **API Route Protection**
- **Data Encryption** at rest and in transit
- **Input Validation** and sanitization
- **Professional ID Validation**
- **Audit Logging** for all operations

## 🧪 Testing

```bash
# Backend tests
cd janseva-backend
npm test

# Frontend linting
cd janseva-frontend
npm run lint
npm run build
```

## 🚀 Deployment

### Production Build
```bash
# Backend
cd janseva-backend
npm start

# Frontend
cd janseva-frontend
npm run build
npm start
```

## 📝 License

This project is licensed under the ISC License.

## 📞 Support

- Create an issue in the repository
- Contact the development team
- Check documentation in `/docs` folder

---

**Built with ❤️ by LinkingEra LLP** profiles with specialization-based IDs
- `prescriptions` - Medical prescriptions with auto-generated IDs
- `labtests` - Laboratory tests with test IDs

### Professional Features
- **Auto-Generated IDs:** All entities have professional structured IDs
- **Real Data Integration:** Comprehensive staff and patient profiles
- **Relationship Mapping:** Proper MongoDB references and population
- **Index Optimization:** Efficient querying and performance
- **Data Validation:** Schema-level validation and constraints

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

- **v2.0.0** - **MAJOR UPDATE**
 - ✅ **MongoDB Atlas Integration:** Migrated from Supabase to MongoDB
 - ✅ **Professional ID System:** Auto-generated structured IDs for all entities
 - ✅ **Real Data Integration:** Comprehensive staff profiles and real statistics
 - ✅ **Enhanced Dashboards:** Live data integration with professional workflows
 - ✅ **Complete Patient Records:** Full health information capture and storage
 - ✅ **Professional Workflow:** Reception → Lab → Doctor integration
 - ✅ **Custom ID Generator:** Utility library for professional ID management
 - ✅ **Enhanced Security:** Improved authentication and validation

- **v1.0.0** - Initial release with role-based dashboards
 - Role-specific authentication and authorization
 - Core medical ERP functionalities
 - Demo data and user accounts

## 🌟 New Features in v2.0.0

### 🆔 Professional ID Management
- Auto-generated structured IDs for all entities
- Role-based ID formats with meaningful prefixes
- Date integration for tracking and organization
- Built-in validation and parsing capabilities

### 📊 Real Data Integration
- 5 Professional doctors with specializations
- 3 Receptionists with different shifts
- 4 Lab staff with various specializations
- Complete patient health records
- Real-time statistics and analytics

### 🏥 Enhanced Workflows
- Comprehensive appointment booking with health details
- Real-time queue management with priority handling
- Professional billing with automated calculations
- Seamless lab integration and test tracking
- Complete patient journey from reception to doctor

---

**Built with ❤️ by LinkingEra LLP**