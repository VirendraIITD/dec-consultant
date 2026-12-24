import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { jobsAPI } from '../lib/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';

function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchJob() {
      try {
        const data = await jobsAPI.getById(id);
        setJob(data);
      } catch (err) {
        setError('Job not found');
      } finally {
        setLoading(false);
      }
    }
    fetchJob();
  }, [id]);

  async function handleApply() {
    const { data } = await supabase.auth.getUser();
    if (!data.user) {
      alert('Please login to apply for this job');
      navigate('/login');
      return;
    }
    navigate(`/apply/${id}`);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-cream">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <p className="text-gray-400">Loading job details...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen flex flex-col bg-cream">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center text-center py-20">
          <h2 className="text-2xl font-bold text-navy mb-2">Job Not Found</h2>
          <p className="text-gray-500 mb-6">This job may have been removed.</p>
          <Link to="/jobs" className="text-sky hover:underline">
            ← Back to all jobs
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />

      <div className="flex-grow w-full max-w-5xl mx-auto px-4 py-10">
        <Link to="/jobs" className="text-charcoal/60 hover:text-sky text-sm mb-4 inline-block">
          ← Back to all jobs
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT: Job Details */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm">
            {/* Category & Type Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-navy">
                {job.category}
              </span>
              {job.type && (
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-sky/10 text-sky">
                  {job.type}
                </span>
              )}
            </div>

            <h1 className="text-3xl font-bold text-navy mb-3">
              {job.title}
            </h1>

            {/* 🆕 Job Meta Info (Location, Sub-category, Employment Type, Duration, Deadline) */}
            <div className="flex flex-wrap gap-3 text-sm text-charcoal/70 mb-6">
              <span>📍 {job.location}</span>
              {job.sub_category && <span>🏷️ {job.sub_category}</span>}
              {job.employment_type && (
                <span className="bg-green-50 text-green-700 px-2.5 py-0.5 rounded-full font-medium">
                  ⏰ {job.employment_type}
                </span>
              )}
              {job.duration && (
                <span className="bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full font-medium">
                  📅 {job.duration}
                </span>
              )}
              <span>
                🗓️ Deadline: {new Date(job.deadline).toLocaleDateString('en-IN')}
              </span>
            </div>

            <hr className="my-6 border-gray-100" />

            <h2 className="text-xl font-bold text-navy mb-3">Job Description</h2>
            <p className="text-charcoal/80 leading-relaxed mb-6 whitespace-pre-line">
              {job.description || 'No description provided.'}
            </p>

            {job.requirements && (
              <>
                <h2 className="text-xl font-bold text-navy mb-3">Requirements</h2>
                <p className="text-charcoal/80 leading-relaxed whitespace-pre-line">
                  {job.requirements}
                </p>
              </>
            )}
          </div>

          {/* RIGHT: Apply Card */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm sticky top-24 border border-gray-100">
              <h3 className="text-lg font-bold text-navy mb-4">
                Interested in this role?
              </h3>

              <div className="space-y-3 text-sm text-charcoal/70 mb-6">
                {/* 🆕 Dynamic Employment Type instead of hardcoded "Full-time" */}
                <div className="flex justify-between">
                  <span>Employment Type</span>
                  <span className="font-medium text-navy">
                    {job.employment_type || 'Full-Time'}
                  </span>
                </div>

                {/* 🆕 Dynamic Duration */}
                {job.duration && (
                  <div className="flex justify-between">
                    <span>Duration</span>
                    <span className="font-medium text-navy">{job.duration}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Location</span>
                  <span className="font-medium text-navy">{job.location}</span>
                </div>
                <div className="flex justify-between">
                  <span>Category</span>
                  <span className="font-medium text-navy">{job.category}</span>
                </div>
                <div className="flex justify-between">
                  <span>Deadline</span>
                  <span className="font-medium text-navy">
                    {new Date(job.deadline).toLocaleDateString('en-IN')}
                  </span>
                </div>
              </div>

              <Button 
                onClick={handleApply} 
                fullWidth={true} 
                rounded="rounded-xl" 
                className="py-3"
              >
                Apply Now →
              </Button>

              <p className="text-xs text-center text-charcoal/50 mt-4">
                Login required to apply
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default JobDetail;