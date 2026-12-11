import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import JobListings from './pages/JobListings';
import JobDetail from './pages/JobDetail';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ApplyForm from './pages/ApplyForm';
import ThankYou from './pages/ThankYou';
import TalentPool from './pages/TalentPool';
import Dashboard from './pages/admin/Dashboard';
import ViewApplications from './pages/admin/ViewApplications';
import ViewTalentPool from './pages/admin/ViewTalentPool';
import CreateJob from './pages/admin/CreateJob';
import ManageJobs from './pages/admin/ManageJobs';
import EditJob from './pages/admin/EditJob';
import ForgotPassword from './pages/ForgotPassword';
import UpdatePassword from './pages/UpdatePassword';
import PartnerWithUs from './pages/PartnerWithUs';
import ViewLeads from './pages/admin/ViewLeads';
import AboutUs from './pages/AboutUs';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/jobs" element={<JobListings />} />
      <Route path="/jobs/:id" element={<JobDetail />} />
      <Route path="/apply/:id" element={<ApplyForm />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/thank-you" element={<ThankYou />} />
      <Route path="/talent-pool" element={<TalentPool />} />
      <Route path="/admin" element={<Dashboard />} />
      <Route path="/admin/applications" element={<ViewApplications />} />
      <Route path="/admin/talent-pool" element={<ViewTalentPool />} />
      <Route path="/admin/create-job" element={<CreateJob />} />
      <Route path="/admin/manage-jobs" element={<ManageJobs />} />
      <Route path="/admin/edit-job/:id" element={<EditJob />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/update-password" element={<UpdatePassword />} />
      <Route path="/partner-with-us" element={<PartnerWithUs />} />
      <Route path="/admin/leads" element={<ViewLeads />} />
      <Route path="/about" element={<AboutUs />} />
    </Routes>
  );
}

export default App;