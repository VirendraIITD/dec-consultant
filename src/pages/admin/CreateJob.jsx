import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI, jobsAPI } from '../../lib/api';
import Navbar from '../../components/Navbar';
import Button from '../../components/Button';

function CreateJob() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '', 
    type: 'Academic', // ⬅ NEW FIELD DEFAULT
    category: '', 
    sub_category: '', 
    location: '', 
    deadline: '', 
    description: '', 
    requirements: '', 
    status: 'active',
  });

  useEffect(() => {
    async function checkAdmin() {
      try {
        const user = await authAPI.getCurrentUser();
        if (!user) { navigate('/login'); return; }
        const profile = await authAPI.getProfile(user.id);
        if (profile?.role !== 'admin') setError('Admin access required');
      } catch (err) {
        setError('Authentication failed');
      } finally {
        setLoading(false);
      }
    }
    checkAdmin();
  }, [navigate]);

  function handleChange(e) { setFormData({ ...formData, [e.target.name]: e.target.value }); }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (new Date(formData.deadline) <= new Date()) {
        setError('Deadline must be in the future');
        setSubmitting(false);
        return;
      }

      const newJob = await jobsAPI.create({
        title: formData.title, 
        type: formData.type, // ⬅ SENDING NEW FIELD TO DB
        category: formData.category, 
        sub_category: formData.sub_category || null,
        location: formData.location, 
        deadline: formData.deadline, 
        description: formData.description,
        requirements: formData.requirements || null, 
        status: formData.status,
      });

      alert('Job posted successfully!');
      navigate(`/jobs/${newJob.id}`);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to create job.');
      setSubmitting(false);
    }
  }

  if (loading) return <div className="min-h-screen bg-cream"><Navbar /><p className="text-center py-20 text-gray-400">Loading...</p></div>;
  if (error && error === 'Admin access required') return <div className="min-h-screen bg-cream"><Navbar /><div className="text-center py-20"><h2 className="text-2xl font-bold text-red-500 mb-2">{error}</h2><Link to="/" className="text-sky hover:underline">← Back to home</Link></div></div>;

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-10">
        <Link to="/admin" className="text-charcoal/60 hover:text-sky text-sm mb-4 inline-block">← Back to Dashboard</Link>
        <div className="mb-8"><h1 className="text-3xl font-bold text-navy mb-2">Create New Job</h1><p className="text-charcoal/70">Post a new position that will appear on the public job listings.</p></div>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-bold text-navy mb-4 pb-2 border-b border-gray-100">📋 Job Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-charcoal mb-1">Job Title *</label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-sky" placeholder="e.g., Senior Software Engineer" />
              </div>

              {/* 🎯 NEW JOB TYPE DROPDOWN */}
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Job Type *</label>
                <select name="type" value={formData.type} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-sky">
                  <option value="Academic">📚 Academic (Teaching/Faculty)</option>
                  <option value="Non-Academic">💼 Non-Academic (Admin/Support)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Category *</label>
                <select name="category" value={formData.category} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-sky">
                  <option value="">Select Category</option>
                  <optgroup label="Academics">
                    <option value="Engineering">⚙️ Engineering</option>
                    <option value="Management">📊 Management</option>
                    <option value="Legal Studies">⚖️ Legal Studies</option>
                    <option value="Architecture">📐 Architecture</option>
                    <option value="Agriculture">🌾 Agriculture</option>
                    <option value="Nursing">🩺 Nursing</option>
                    <option value="Allied Science">🔬 Allied Science</option>
                    <option value="Education">🎓 Education</option>
                    <option value="Liberal Arts">📖 Liberal Arts</option>
                    <option value="Forensic Sciences">🔎 Forensic Sciences</option>
                  </optgroup>
                  <optgroup label="Non-Academics">
                    <option value="Computer Application">💻 Computer Application</option>
                    <option value="Hospitality">🏨 Hospitality</option>
                    <option value="Media & Mass Communication">📺 Media & Mass Communication</option>
                    <option value="Design">🎨 Design</option>
                    <option value="Others">📁 Others</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Sub-Category</label>
                <input type="text" name="sub_category" value={formData.sub_category} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-sky" placeholder="e.g., Computer Science" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Location *</label>
                <input type="text" name="location" value={formData.location} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-sky" placeholder="e.g., Bangalore" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Application Deadline *</label>
                <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} required min={today} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-sky" />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-navy mb-4 pb-2 border-b border-gray-100">📝 Job Details</h3>
            <div className="space-y-5">
              <div><label className="block text-sm font-medium text-charcoal mb-1">Job Description *</label><textarea name="description" value={formData.description} onChange={handleChange} required rows={5} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-sky resize-none" placeholder="Describe the role..."/></div>
              <div><label className="block text-sm font-medium text-charcoal mb-1">Requirements</label><textarea name="requirements" value={formData.requirements} onChange={handleChange} rows={4} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-sky resize-none" placeholder="Qualifications..."/></div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-navy mb-4 pb-2 border-b border-gray-100">⚙️ Publishing Options</h3>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1">Job Status</label>
              <select name="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-sky">
                <option value="active">✅ Active (visible to candidates)</option>
                <option value="draft">📝 Draft (save for later)</option>
                <option value="closed">🔒 Closed (no new applications)</option>
              </select>
            </div>
          </div>

          {error && <p className="text-red-500 text-sm text-center bg-red-50 p-3 rounded-lg">{error}</p>}

          <div className="flex gap-3">
            <Button type="submit" disabled={submitting} fullWidth={true} rounded="rounded-lg" className="py-3">
              {submitting ? 'Publishing...' : '🚀 Publish Job'}
            </Button>
            <Link to="/admin" className="px-6 py-3 bg-white text-navy border border-gray-200 rounded-lg font-medium hover:border-sky transition text-center">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateJob;