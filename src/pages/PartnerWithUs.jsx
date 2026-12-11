import { useState } from 'react';
import { Link } from 'react-router-dom';
import { partnerAPI } from '../lib/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';

function PartnerWithUs() {
  // Strictly the 6 fields requested
  const [formData, setFormData] = useState({
    contact_person: '', designation: '', organization_name: '', contact_number: '', email: '', remarks: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await partnerAPI.submit(formData);
      setSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err.message || 'Failed to submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex flex-col bg-cream">
        <Navbar />
        <div className="flex-grow flex items-center justify-center px-4">
          <div className="bg-white p-10 rounded-3xl shadow-xl max-w-lg text-center border border-gray-100">
            <div className="text-6xl mb-4">🤝</div>
            <h1 className="text-3xl font-bold text-navy mb-2">Request Received!</h1>
            <p className="text-charcoal/70 mb-6">
              Thank you for reaching out. Our team will review your details and contact you within 24 hours.
            </p>
            <Link to="/" className="text-sky font-semibold hover:underline">← Back to Home</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      
      <div className="flex-grow w-full max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-navy mb-3">Get in Touch</h1>
          <p className="text-charcoal/60 max-w-2xl mx-auto">
            Is your institute looking to hire top talent? Partner with Douglas Educational Consultants. 
            Fill out the form below and our team will reach out to you.
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Contact Person Name *</label>
                <input type="text" name="contact_person" value={formData.contact_person} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-sky bg-gray-50" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Designation *</label>
                <input type="text" name="designation" value={formData.designation} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-sky bg-gray-50" placeholder="HR Manager / Principal" />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-charcoal mb-2">Organization / Institute Name *</label>
                <input type="text" name="organization_name" value={formData.organization_name} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-sky bg-gray-50" placeholder="Delhi Public School" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Contact Number *</label>
                <input type="tel" name="contact_number" value={formData.contact_number} onChange={handleChange} required pattern="[0-9]{10}" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-sky bg-gray-50" placeholder="9876543210" />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Email Address *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-sky bg-gray-50" placeholder="hr@school.com" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-charcoal mb-2">Remarks</label>
                <textarea name="remarks" value={formData.remarks} onChange={handleChange} rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-sky bg-gray-50 resize-none" placeholder="Tell us what you are looking for..." />
              </div>
            </div>

            {error && <p className="text-red-500 text-sm text-center bg-red-50 p-3 rounded-lg">{error}</p>}

            <Button type="submit" disabled={submitting} fullWidth={true} rounded="rounded-xl" className="py-4 mt-4 text-base">
              {submitting ? 'Submitting...' : 'Submit Inquiry →'}
            </Button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default PartnerWithUs;