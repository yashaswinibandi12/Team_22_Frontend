import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Suspense Loader
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
    <div className="relative w-12 h-12">
      <div className="absolute top-0 left-0 w-full h-full border-4 border-brand-500/20 rounded-full"></div>
      <div className="absolute top-0 left-0 w-full h-full border-4 border-brand-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  </div>
);

// Public Pages
const Landing = lazy(() => import('../pages/Landing'));
const Login = lazy(() => import('../pages/auth/Login'));
const Register = lazy(() => import('../pages/auth/Register'));
const Unauthorized = lazy(() => import('../pages/auth/Unauthorized'));
const NotFound = lazy(() => import('../pages/auth/NotFound'));

// Student Pages
const StudentDashboard = lazy(() => import('../pages/student/StudentDashboard'));
const StudentProfile = lazy(() => import('../pages/profile/StudentProfile'));
const StudentDrives = lazy(() => import('../pages/drives/StudentDrives'));
const StudentApplications = lazy(() => import('../pages/applications/StudentApplications'));
const StudentCompanies = lazy(() => import('../pages/company/StudentCompanies'));

import { 
  StudentInterviews, StudentAssessments, StudentSaved, StudentNotifications, StudentSettings,
  OfficerInterviews, OfficerReports, OfficerPipeline, OfficerNotifications, OfficerCalendar,
  OfficerTasks, OfficerSettings
} from '../pages/AuxiliaryPages';

// Admin Pages
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const AdminUsers = lazy(() => import('../pages/admin/AdminUsers'));

// Placement Officer Pages
const OfficerDashboard = lazy(() => import('../pages/placementOfficer/OfficerDashboard'));
const PendingDrives = lazy(() => import('../pages/placementOfficer/PendingDrives'));
const OfficerStudents = lazy(() => import('../pages/placementOfficer/OfficerStudents'));

// Company Pages
const CompanyDashboard = lazy(() => import('../pages/company/CompanyDashboard'));
const CompanyProfile = lazy(() => import('../pages/profile/CompanyProfile'));
const CreateDrive = lazy(() => import('../pages/drives/CreateDrive'));

// Layouts
const DashboardLayout = lazy(() => import('../components/layout/DashboardLayout'));

// Role Guard Component
const RoleGuard = ({ allowedRoles, children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Map officer requests to ADMIN role
  const resolvedRole = user.role === 'ADMIN' && allowedRoles.includes('PLACEMENT_OFFICER') ? 'PLACEMENT_OFFICER' : user.role;
  
  const isAllowed = allowedRoles.includes(user.role) || allowedRoles.includes(resolvedRole);

  if (!isAllowed) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Protected Dashboard Layout (Sidebar/Navbar) */}
        <Route element={<DashboardLayout />}>
          
          {/* STUDENT Routes */}
          <Route
            path="/student/dashboard"
            element={
              <RoleGuard allowedRoles={['STUDENT']}>
                <StudentDashboard />
              </RoleGuard>
            }
          />
          <Route
            path="/student/profile"
            element={
              <RoleGuard allowedRoles={['STUDENT']}>
                <StudentProfile />
              </RoleGuard>
            }
          />
          <Route
            path="/student/drives"
            element={
              <RoleGuard allowedRoles={['STUDENT']}>
                <StudentDrives />
              </RoleGuard>
            }
          />
          <Route
            path="/student/applications"
            element={
              <RoleGuard allowedRoles={['STUDENT']}>
                <StudentApplications />
              </RoleGuard>
            }
          />
          <Route
            path="/student/companies"
            element={
              <RoleGuard allowedRoles={['STUDENT']}>
                <StudentCompanies />
              </RoleGuard>
            }
          />
          <Route
            path="/student/interviews"
            element={
              <RoleGuard allowedRoles={['STUDENT']}>
                <StudentInterviews />
              </RoleGuard>
            }
          />
          <Route
            path="/student/assessments"
            element={
              <RoleGuard allowedRoles={['STUDENT']}>
                <StudentAssessments />
              </RoleGuard>
            }
          />
          <Route
            path="/student/saved"
            element={
              <RoleGuard allowedRoles={['STUDENT']}>
                <StudentSaved />
              </RoleGuard>
            }
          />
          <Route
            path="/student/notifications"
            element={
              <RoleGuard allowedRoles={['STUDENT']}>
                <StudentNotifications />
              </RoleGuard>
            }
          />
          <Route
            path="/student/settings"
            element={
              <RoleGuard allowedRoles={['STUDENT']}>
                <StudentSettings />
              </RoleGuard>
            }
          />

          {/* ADMIN Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <RoleGuard allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </RoleGuard>
            }
          />
          <Route
            path="/admin/users"
            element={
              <RoleGuard allowedRoles={['ADMIN']}>
                <AdminUsers />
              </RoleGuard>
            }
          />

          {/* PLACEMENT OFFICER Routes (restricted to ADMIN on backend) */}
          <Route
            path="/officer/dashboard"
            element={
              <RoleGuard allowedRoles={['PLACEMENT_OFFICER', 'ADMIN']}>
                <OfficerDashboard />
              </RoleGuard>
            }
          />
          <Route
            path="/officer/drives/pending"
            element={
              <RoleGuard allowedRoles={['PLACEMENT_OFFICER', 'ADMIN']}>
                <PendingDrives />
              </RoleGuard>
            }
          />
          <Route
            path="/officer/students"
            element={
              <RoleGuard allowedRoles={['PLACEMENT_OFFICER', 'ADMIN']}>
                <OfficerStudents />
              </RoleGuard>
            }
          />
          <Route
            path="/officer/interviews"
            element={
              <RoleGuard allowedRoles={['PLACEMENT_OFFICER', 'ADMIN']}>
                <OfficerInterviews />
              </RoleGuard>
            }
          />
          <Route
            path="/officer/reports"
            element={
              <RoleGuard allowedRoles={['PLACEMENT_OFFICER', 'ADMIN']}>
                <OfficerReports />
              </RoleGuard>
            }
          />
          <Route
            path="/officer/pipeline"
            element={
              <RoleGuard allowedRoles={['PLACEMENT_OFFICER', 'ADMIN']}>
                <OfficerPipeline />
              </RoleGuard>
            }
          />
          <Route
            path="/officer/notifications"
            element={
              <RoleGuard allowedRoles={['PLACEMENT_OFFICER', 'ADMIN']}>
                <OfficerNotifications />
              </RoleGuard>
            }
          />
          <Route
            path="/officer/calendar"
            element={
              <RoleGuard allowedRoles={['PLACEMENT_OFFICER', 'ADMIN']}>
                <OfficerCalendar />
              </RoleGuard>
            }
          />
          <Route
            path="/officer/tasks"
            element={
              <RoleGuard allowedRoles={['PLACEMENT_OFFICER', 'ADMIN']}>
                <OfficerTasks />
              </RoleGuard>
            }
          />
          <Route
            path="/officer/settings"
            element={
              <RoleGuard allowedRoles={['PLACEMENT_OFFICER', 'ADMIN']}>
                <OfficerSettings />
              </RoleGuard>
            }
          />

          {/* COMPANY Routes */}
          <Route
            path="/company/dashboard"
            element={
              <RoleGuard allowedRoles={['COMPANY']}>
                <CompanyDashboard />
              </RoleGuard>
            }
          />
          <Route
            path="/company/profile"
            element={
              <RoleGuard allowedRoles={['COMPANY']}>
                <CompanyProfile />
              </RoleGuard>
            }
          />
          <Route
            path="/company/drives/new"
            element={
              <RoleGuard allowedRoles={['COMPANY']}>
                <CreateDrive />
              </RoleGuard>
            }
          />

        </Route>

        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
