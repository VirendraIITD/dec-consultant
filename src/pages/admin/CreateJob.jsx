import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI, jobsAPI } from '../../lib/api';
import Navbar from '../../components/Navbar';

function CreateJob() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // 👁️ Switch between Form view and Preview view
  const [isPreview, setIsPreview] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    type: 'Academic',              // Academic / Non-Academic
    category: '',
    sub_category: '',
    employment_type: 'Full-Time',  // Full-Time, Part-Time, Contractual, Temporary, Internship
    duration: 'Permanent',         // Depends on employment_type
    location: '',
    deadline: '',
    description: '',
    requirements: '',
    status: 'active',
  });

  // 🧠 Smart duration options based on employment type
  const durationOptions = {
    'Full-Time': ['Permanent', '1 Year', '2 Years', '3 Years'],
    'Part-Time': ['Ongoing', '3 Months', '6 Months', '1 Year'],
    'Contractual': ['6 Months', '1 Year', '2 Years', 'Project Based'],
    'Temporary': ['1 Month', '3 Months', '6 Months', '1 Year'],
    'Internship': ['3 Months', '6 Months', '1 Year'],
  };

  // Check admin access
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

  // Update memory box when any input changes
  function handleChange(e) {
    const { name, value } = e.target;

    // If employment_type changes, automatically reset duration to the first valid option
    if (name === 'employment_type') {
      setFormData((prev) => ({
        ...prev,
        employment_type: value,
        duration: durationOptions[value][0],
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  }

  // Step 1: Validate and show Preview
  function handlePreview(e) {
    e.preventDefault();
    setError('');

    if (new Date(formData.deadline) <= new Date()) {
      setError('Deadline must be in the future');
      return;
    }

    setIsPreview(true);
  }

  // Step 2: Actually post the job to database
  async function handleConfirmPost() {
    setError('');
    setSubmitting(true);

    try {
      const newJob = await jobsAPI.create({
        title: formData.title,
        type: formData.type,
        category: formData.category,
        sub_category: formData.sub_category || null,
        employment_type: formData.employment_type,
        duration: formData.duration,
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

  // Shared professional button classes for consistent sizing
  const btnBase = "h-12 px-6 rounded-lg font-medium transition flex items-center justify-center gap-2 text-sm";

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-10">
        <Link to="/admin" className="text-charcoal/60 hover:text-sky text-sm mb-4 inline-block">← Back to Dashboard</Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">
            {isPreview ? 'Preview Job' : 'Create New Job'}
          </h1>
          <p className="text-charcoal/70">
            {isPreview ? 'Check below how candidates will see this job.' : 'Post a new position that will appear on the public job listings.'}
          </p>
        </div>

        {/* ================= FORM VIEW ================= */}
        {!isPreview ? (
          <form onSubmit={handlePreview} className="bg-white p-8 rounded-2xl shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold text-navy mb-4 pb-2 border-b border-gray-100">📋 Job Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-charcoal mb-1">Job Title *</label>
                  <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full h-11 px-4 border border-gray-200 rounded-lg focus:outline-none focus:border-sky" placeholder="e.g., Senior Software Engineer" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">Job Type *</label>
                  <select name="type" value={formData.type} onChange={handleChange} required className="w-full h-11 px-4 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-sky">
                    <option value="Academic">📚 Academic (Teaching/Faculty)</option>
                    <option value="Non-Academic">💼 Non-Academic (Admin/Support)</option>
                  </select>
                </div>

                {/* 🆕 EMPLOYMENT TYPE */}
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">Employment Type *</label>
                  <select name="employment_type" value={formData.employment_type} onChange={handleChange} required className="w-full h-11 px-4 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-sky">
                    <option value="Full-Time">⏰ Full-Time</option>
                    <option value="Part-Time">🕒 Part-Time</option>
                    <option value="Contractual">📄 Contractual</option>
                    <option value="Temporary">⏳ Temporary</option>
                    <option value="Internship">🎓 Internship</option>
                  </select>
                </div>

                {/* 🆕 DURATION (smart options based on employment type) */}
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">Duration / Tenure *</label>
                  <select name="duration" value={formData.duration} onChange={handleChange} required className="w-full h-11 px-4 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-sky">
                    {durationOptions[formData.employment_type].map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">Category *</label>
                  <select name="category" value={formData.category} onChange={handleChange} required className="w-full h-11 px-4 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-sky">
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
                  <input type="text" name="sub_category" value={formData.sub_category} onChange={handleChange} className="w-full h-11 px-4 border border-gray-200 rounded-lg focus:outline-none focus:border-sky" placeholder="e.g., Computer Science" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">Location *</label>
                  <input type="text" name="location" value={formData.location} onChange={handleChange} required className="w-full h-11 px-4 border border-gray-200 rounded-lg focus:outline-none focus:border-sky" placeholder="e.g., Bangalore" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">Application Deadline *</label>
                  <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} required min={today} className="w-full h-11 px-4 border border-gray-200 rounded-lg focus:outline-none focus:border-sky" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-navy mb-4 pb-2 border-b border-gray-100">📝 Job Details</h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">Job Description *</label>
                  <textarea name="description" value={formData.description} onChange={handleChange} required rows={5} className="w-full p-4 border border-gray-200 rounded-lg focus:outline-none focus:border-sky resize-none" placeholder="Describe the role..." />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-1">Requirements</label>
                  <textarea name="requirements" value={formData.requirements} onChange={handleChange} rows={4} className="w-full p-4 border border-gray-200 rounded-lg focus:outline-none focus:border-sky resize-none" placeholder="Qualifications..." />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-navy mb-4 pb-2 border-b border-gray-100">⚙️ Publishing Options</h3>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">Job Status</label>
                <select name="status" value={formData.status} onChange={handleChange} className="w-full h-11 px-4 border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-sky">
                  <option value="active">✅ Active (visible to candidates)</option>
                  <option value="draft">📝 Draft (save for later)</option>
                  <option value="closed">🔒 Closed (no new applications)</option>
                </select>
              </div>
            </div>

            {error && <p className="text-red-500 text-sm text-center bg-red-50 p-3 rounded-lg">{error}</p>}

            {/* PROFESSIONAL BUTTON ROW */}
            <div className="flex items-center gap-4 pt-2">
              <button type="submit" className={`flex-1 bg-navy text-white hover:bg-sky shadow-md ${btnBase}`}>
                👁️ Preview Job
              </button>
              <Link to="/admin" className={`flex-1 bg-white text-navy border border-gray-200 hover:border-sky ${btnBase}`}>
                Cancel
              </Link>
            </div>
          </form>
        ) : (
          /* ================= PREVIEW VIEW ================= */
          <div className="bg-white p-8 rounded-2xl shadow-sm space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <h2 className="text-2xl font-bold text-navy">{formData.title}</h2>
              <p className="text-charcoal/60 mt-1">📍 {formData.location}</p>

              {/* BADGES */}
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="text-xs bg-sky/10 text-sky font-medium px-3 py-1.5 rounded-full">{formData.type}</span>
                <span className="text-xs bg-navy/5 text-navy font-medium px-3 py-1.5 rounded-full">{formData.category}</span>
                {formData.sub_category && (
                  <span className="text-xs bg-gray-100 text-charcoal/70 font-medium px-3 py-1.5 rounded-full">{formData.sub_category}</span>
                )}
                <span className="text-xs bg-green-50 text-green-700 font-medium px-3 py-1.5 rounded-full">⏰ {formData.employment_type}</span>
                <span className="text-xs bg-blue-50 text-blue-700 font-medium px-3 py-1.5 rounded-full">📅 {formData.duration}</span>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-navy mb-2">📝 Job Description</h3>
              <p className="text-charcoal/80 whitespace-pre-line leading-relaxed">{formData.description}</p>
            </div>

            {formData.requirements && (
              <div>
                <h3 className="font-semibold text-navy mb-2">✅ Requirements</h3>
                <p className="text-charcoal/80 whitespace-pre-line leading-relaxed">{formData.requirements}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 text-sm bg-gray-50 p-4 rounded-xl">
              <div>
                <p className="text-charcoal/50">Application Deadline</p>
                <p className="font-medium text-charcoal">{formData.deadline}</p>
              </div>
              <div>
                <p className="text-charcoal/50">Status</p>
                <p className="font-medium text-charcoal capitalize">{formData.status}</p>
              </div>
            </div>

            {error && <p className="text-red-500 text-sm text-center bg-red-50 p-3 rounded-lg">{error}</p>}

            {/* PROFESSIONAL BUTTON ROW */}
            <div className="flex items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => setIsPreview(false)}
                className={`flex-1 bg-white text-navy border border-gray-200 hover:border-sky ${btnBase}`}
              >
                ← Back to Edit
              </button>
              <button
                type="button"
                onClick={handleConfirmPost}
                disabled={submitting}
                className={`flex-1 bg-navy text-white hover:bg-sky shadow-md disabled:opacity-50 ${btnBase}`}
              >
                {submitting ? 'Publishing...' : '✅ Confirm & Publish'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CreateJob;