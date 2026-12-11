import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI, partnerAPI } from '../../lib/api';
import Navbar from '../../components/Navbar';

function ViewLeads() {
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadLeads() {
      try {
        const user = await authAPI.getCurrentUser();
        if (!user) { navigate('/login'); return; }
        const profile = await authAPI.getProfile(user.id);
        if (profile?.role !== 'admin') { setError('Admin access required'); setLoading(false); return; }

        const data = await partnerAPI.getAll();
        setLeads(data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadLeads();
  }, [navigate]);

  async function updateStatus(id, newStatus) {
    try {
      await partnerAPI.updateStatus(id, newStatus);
      setLeads(leads.map(l => l.id === id ? { ...l, status: newStatus } : l));
    } catch (err) {
      alert('Error: ' + err.message);
    }
  }

  const statusColors = { new: 'bg-sky', contacted: 'bg-amber', closed: 'bg-gray-500' };

  if (loading) return <div className="min-h-screen bg-cream"><Navbar /><p className="text-center py-20 text-gray-400">Loading...</p></div>;
  if (error) return <div className="min-h-screen bg-cream"><Navbar /><div className="text-center py-20"><h2 className="text-2xl font-bold text-red-500 mb-2">{error}</h2><Link to="/admin" className="text-sky hover:underline">← Back</Link></div></div>;

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <Link to="/admin" className="text-charcoal/60 hover:text-sky text-sm mb-4 inline-block">← Back to Dashboard</Link>
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-navy">Institute Inquiries</h1>
          <p className="text-charcoal/60 mt-1">{leads.length} total inquiries received</p>
        </div>

        {leads.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl shadow-sm text-center"><div className="text-5xl mb-3">📭</div><p className="text-charcoal/60">No inquiries yet.</p></div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-charcoal/60 border-b border-gray-100 bg-cream">
                    <th className="px-6 py-4 font-medium">Contact Person</th>
                    <th className="px-6 py-4 font-medium">Organization</th>
                    <th className="px-6 py-4 font-medium">Contact Info</th>
                    <th className="px-6 py-4 font-medium">Remarks</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id} className="border-b border-gray-50 hover:bg-cream/50 transition">
                      <td className="px-6 py-4">
                        <div className="font-medium text-navy">{lead.contact_person}</div>
                        <div className="text-xs text-charcoal/50">{lead.designation}</div>
                      </td>
                      <td className="px-6 py-4 font-medium text-charcoal">{lead.organization_name}</td>
                      <td className="px-6 py-4">
                        <div className="text-charcoal">{lead.email}</div>
                        <div className="text-xs text-charcoal/50">📱 {lead.contact_number}</div>
                      </td>
                      <td className="px-6 py-4 text-xs text-charcoal/70 max-w-xs truncate">{lead.remarks || 'N/A'}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${statusColors[lead.status]}`}>{lead.status}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          {lead.status === 'new' && <button onClick={() => updateStatus(lead.id, 'contacted')} className="text-xs bg-amber/10 text-amber-700 px-3 py-1.5 rounded-lg hover:bg-amber/20">Mark Contacted</button>}
                          {lead.status === 'contacted' && <button onClick={() => updateStatus(lead.id, 'closed')} className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg hover:bg-gray-200">Close Lead</button>}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewLeads;