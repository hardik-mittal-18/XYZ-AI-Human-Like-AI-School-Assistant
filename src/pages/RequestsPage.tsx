// Support Tickets & Human Escalation Requests Page
import React, { useState, useEffect } from 'react';
import { PhoneCall, CheckCircle2, Clock, Plus, Filter, User, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { SupportRequest } from '../types';

export const RequestsPage: React.FC = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState<SupportRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // New Ticket Form State
  const [target, setTarget] = useState<'Teacher' | 'Principal' | 'School Management'>('Teacher');
  const [reason, setReason] = useState('');
  const [preferredTime, setPreferredTime] = useState('After School (03:30 PM - 04:30 PM)');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchRequests = async () => {
    try {
      const res = await apiService.getSupportRequests();
      if (res.success && res.requests) {
        setRequests(res.requests);
      }
    } catch (err) {
      console.error('Error fetching requests:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason) return;

    setIsSubmitting(true);
    try {
      const res = await apiService.createCallRequest({
        target,
        reason,
        preferredTime,
        studentName: user?.role === 'parent' ? 'Rahul Sharma' : user?.name,
        studentId: user?.identifierId,
        phone
      });

      if (res.success) {
        setShowModal(false);
        setReason('');
        await fetchRequests();
      }
    } catch (err) {
      console.error('Error creating ticket:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white font-['Outfit'] flex items-center gap-2.5">
            <PhoneCall className="w-6 h-6 text-amber-400" />
            <span>Human Escalation & Support Tickets</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Formal consultation requests dispatched to teachers, mentors, and school leadership
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-md self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Consultation Request</span>
        </button>
      </div>

      {/* Tickets List */}
      <div className="space-y-3.5">
        {requests.map((req) => (
          <div
            key={req.id}
            className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold text-sm text-amber-400 bg-amber-950/60 px-2.5 py-1 rounded-lg border border-amber-800/50">
                  {req.id}
                </span>
                <div>
                  <div className="text-sm font-bold text-white">Consultation with {req.target}</div>
                  <div className="text-[11px] text-slate-400">
                    Requested by <strong className="text-slate-200">{req.user_name}</strong> ({req.user_role})
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700/60 text-xs font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {req.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="sm:col-span-2">
                <div className="text-slate-400 font-semibold mb-1">Reason / Discussion Topic:</div>
                <p className="text-slate-200 leading-relaxed bg-slate-800/50 p-2.5 rounded-xl border border-slate-700/40">
                  {req.reason}
                </p>
              </div>

              <div className="space-y-1.5 bg-slate-800/30 p-2.5 rounded-xl border border-slate-800">
                <div className="text-slate-400">
                  Preferred Time: <strong className="text-slate-200">{req.preferred_time || 'Next available slot'}</strong>
                </div>
                <div className="text-slate-400">
                  Callback Phone: <strong className="text-slate-200">{req.phone}</strong>
                </div>
                <div className="text-[11px] text-slate-500">
                  Submitted: {new Date(req.created_at).toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl animate-fadeIn">
            <h3 className="text-base font-bold text-white mb-2">Request Consultation</h3>
            <p className="text-xs text-slate-400 mb-4">
              Submit a formal request to speak with a class teacher, mentor, or school administrator.
            </p>

            <form onSubmit={handleCreateTicket} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Consultation With</label>
                <select
                  value={target}
                  onChange={(e: any) => setTarget(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                >
                  <option value="Teacher">Class Teacher</option>
                  <option value="Principal">School Principal</option>
                  <option value="School Management">Academic Counselor</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Reason / Discussion Notes *</label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Describe your question or meeting request..."
                  rows={3}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Time Window</label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                >
                  <option value="Morning (08:00 AM - 09:00 AM)">Morning (08:00 AM - 09:00 AM)</option>
                  <option value="Lunch Break (12:30 PM - 01:15 PM)">Lunch Break (12:30 PM - 01:15 PM)</option>
                  <option value="After School (03:30 PM - 04:30 PM)">After School (03:30 PM - 04:30 PM)</option>
                  <option value="Next available slot">Next available slot</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Contact Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
