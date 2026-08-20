// Real ERP Academic Fee Tables & Consolidated Dues Module
import React, { useState, useEffect } from 'react';
import {
  IndianRupee,
  Receipt,
  AlertTriangle,
  CreditCard,
  Building,
  Bus,
  ShieldAlert,
  Layers,
  CheckCircle2,
  RefreshCw,
  Printer,
  ChevronRight,
  Info
} from 'lucide-react';
import { apiService } from '../services/api';
import { RazorpayPaymentModal } from './RazorpayPaymentModal';

interface FeeTablesViewProps {
  studentId?: string;
  role?: string;
}

export const FeeTablesView: React.FC<FeeTablesViewProps> = ({ studentId, role }) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedFeeForPayment, setSelectedFeeForPayment] = useState<{
    category: string;
    recordId?: string;
    amount: number;
  } | null>(null);

  const loadFeeData = async () => {
    setLoading(true);
    try {
      const res = await apiService.getMyFees();
      setData(res);
    } catch (err) {
      console.error('Error fetching fee ledgers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeeData();
  }, [studentId]);

  const student = data?.student;
  const semFees = data?.semesterFees || [];
  const hostelFees = data?.hostelFees || [];
  const transportFees = data?.transportFees || [];
  const fineFees = data?.fineFees || [];
  const consolidated = data?.consolidatedDues || {
    sem_fee_due: 0,
    hostel_fee_due: 0,
    transport_fee_due: 0,
    reregistration_fee_due: 0,
    betterment_fee_due: 0,
    certification_fee_due: 0,
    detained_fee_due: 0,
    fine_due: 0,
    total_consolidated_due: 0,
  };

  return (
    <div className="space-y-6">
      {/* Consolidated Dues Hero Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/20 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
            <Layers className="w-3.5 h-3.5" />
            <span>Consolidated Financial Ledger</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
            {student?.name ? `${student.name}'s Academic Accounts` : 'Student Fee Overview'}
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Admission ID: <span className="text-cyan-300 font-bold">{student?.admissionNo || '-'}</span> • Class: {student?.className || '-'}
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
          <div>
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Total Consolidated Due</div>
            <div className="text-3xl font-black text-amber-400 font-['Outfit'] flex items-center">
              <span>₹{consolidated.total_consolidated_due.toLocaleString('en-IN')}</span>
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">
              {consolidated.total_consolidated_due === 0 ? 'All institutional dues cleared' : 'Outstanding institutional dues'}
            </div>
          </div>

          {consolidated.total_consolidated_due > 0 && (
            <button
              onClick={() => setSelectedFeeForPayment({ category: 'CONSOLIDATED', amount: consolidated.total_consolidated_due })}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-xs shadow-lg shadow-cyan-600/30 flex items-center gap-2 transition-all cursor-pointer shrink-0"
            >
              <CreditCard className="w-4 h-4" />
              <span>Pay Full Dues</span>
            </button>
          )}
        </div>
      </div>

      {/* Mandatory ERP Notice Banner */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-amber-300 text-xs">
        <Info className="w-5 h-5 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="font-bold block text-amber-200">Official Accounts Notice:</strong>
          NOTE: All the calculations are done based upon the data available in ERP. If you find any huge values in 'TO Pay', don't get panic, you may approach accounts department.
        </div>
      </div>

      {/* 1. Consolidated Dues Summary Table */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 font-['Outfit']">
            <Layers className="w-4 h-4 text-cyan-400" />
            Consolidated Dues Breakdown Table
          </h3>
          <button
            onClick={loadFeeData}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Refresh Dues"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse font-mono">
            <thead>
              <tr className="bg-slate-800/80 text-slate-300 text-[11px] border-b border-slate-700">
                <th className="p-3">#</th>
                <th className="p-3">Sem Fee Due</th>
                <th className="p-3">Hostel Fee Due</th>
                <th className="p-3">Transport Due</th>
                <th className="p-3">Reregistration Due</th>
                <th className="p-3">Betterment Due</th>
                <th className="p-3">Certification Due</th>
                <th className="p-3">Detained Due</th>
                <th className="p-3">Fine Due</th>
                <th className="p-3 font-bold text-amber-400">Total Due</th>
                <th className="p-3 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              <tr className="hover:bg-slate-800/40 transition-colors">
                <td className="p-3 text-slate-500">1</td>
                <td className="p-3">₹{consolidated.sem_fee_due.toLocaleString('en-IN')}</td>
                <td className="p-3">₹{consolidated.hostel_fee_due.toLocaleString('en-IN')}</td>
                <td className="p-3">₹{consolidated.transport_fee_due.toLocaleString('en-IN')}</td>
                <td className="p-3">₹{consolidated.reregistration_fee_due.toLocaleString('en-IN')}</td>
                <td className="p-3">₹{consolidated.betterment_fee_due.toLocaleString('en-IN')}</td>
                <td className="p-3">₹{consolidated.certification_fee_due.toLocaleString('en-IN')}</td>
                <td className="p-3">₹{consolidated.detained_fee_due.toLocaleString('en-IN')}</td>
                <td className="p-3">₹{consolidated.fine_due.toLocaleString('en-IN')}</td>
                <td className="p-3 font-bold text-amber-400 text-sm">₹{consolidated.total_consolidated_due.toLocaleString('en-IN')}</td>
                <td className="p-3 text-right">
                  {consolidated.total_consolidated_due > 0 ? (
                    <button
                      onClick={() => setSelectedFeeForPayment({ category: 'CONSOLIDATED', amount: consolidated.total_consolidated_due })}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-[11px] transition-colors cursor-pointer"
                    >
                      Pay Now
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-emerald-400 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Cleared</span>
                    </span>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Semester Fee Table */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 font-['Outfit']">
          <Receipt className="w-4 h-4 text-emerald-400" />
          Academic & Tuition Semester Fees
        </h3>

        {semFees.length === 0 ? (
          <div className="py-6 text-center text-xs text-slate-500">No semester fee structures registered.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-800/80 text-slate-300 text-[11px] border-b border-slate-700">
                  <th className="p-3">#</th>
                  <th className="p-3">Academic Year</th>
                  <th className="p-3">Year Of Study</th>
                  <th className="p-3">Semester</th>
                  <th className="p-3">Amount (Without Concession)</th>
                  <th className="p-3">Total Concession</th>
                  <th className="p-3 font-semibold text-white">To Pay</th>
                  <th className="p-3 text-emerald-400">Paid</th>
                  <th className="p-3 font-bold text-amber-400">Due Payment</th>
                  <th className="p-3">Receipt Details</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300 font-mono">
                {semFees.map((fee: any, idx: number) => (
                  <tr key={fee.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 text-slate-500">{idx + 1}</td>
                    <td className="p-3 font-sans">{fee.academic_year}</td>
                    <td className="p-3">Year {fee.year_of_study}</td>
                    <td className="p-3">Sem {fee.semester}</td>
                    <td className="p-3">₹{fee.total_amount_without_concession.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-emerald-400">₹{fee.total_concession_amount.toLocaleString('en-IN')}</td>
                    <td className="p-3 font-bold text-white">₹{fee.to_pay.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-emerald-400">₹{fee.paid.toLocaleString('en-IN')}</td>
                    <td className="p-3 font-bold text-amber-400">₹{fee.due_payment.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-cyan-400 text-[11px]">{fee.receipt_details || '-'}</td>
                    <td className="p-3 text-right font-sans">
                      {fee.due_payment > 0 ? (
                        <button
                          onClick={() => setSelectedFeeForPayment({ category: 'SEMESTER_FEE', recordId: fee.id, amount: fee.due_payment })}
                          className="px-2.5 py-1 rounded bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-[11px] transition-colors cursor-pointer"
                        >
                          Pay Due
                        </button>
                      ) : (
                        <span className="text-emerald-400 font-bold text-[11px]">PAID</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 3. Hostel Fee Table */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 font-['Outfit']">
          <Building className="w-4 h-4 text-cyan-400" />
          Campus Accommodation & Hostel Fees
        </h3>

        {hostelFees.length === 0 ? (
          <div className="py-6 text-center text-xs text-slate-500">No hostel accommodation assigned or fees billed.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-800/80 text-slate-300 text-[11px] border-b border-slate-700">
                  <th className="p-3">#</th>
                  <th className="p-3">Academic Year</th>
                  <th className="p-3">Campus & Room</th>
                  <th className="p-3">Rent</th>
                  <th className="p-3">Registration Fee</th>
                  <th className="p-3">Electricity Deposit</th>
                  <th className="p-3">Mess Fee</th>
                  <th className="p-3 font-semibold text-white">To Pay</th>
                  <th className="p-3 text-emerald-400">Paid</th>
                  <th className="p-3 text-emerald-400">Fee Waiver</th>
                  <th className="p-3 font-bold text-amber-400">Due Payment</th>
                  <th className="p-3">Receipt Details</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300 font-mono">
                {hostelFees.map((fee: any, idx: number) => (
                  <tr key={fee.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 text-slate-500">{idx + 1}</td>
                    <td className="p-3 font-sans">{fee.academic_year}</td>
                    <td className="p-3 font-sans">{fee.campus_name} ({fee.room_type})</td>
                    <td className="p-3">₹{fee.room_rent.toLocaleString('en-IN')}</td>
                    <td className="p-3">₹{fee.room_registration_fee.toLocaleString('en-IN')}</td>
                    <td className="p-3">₹{fee.electricity_deposit.toLocaleString('en-IN')}</td>
                    <td className="p-3">₹{fee.mess_fee.toLocaleString('en-IN')}</td>
                    <td className="p-3 font-bold text-white">₹{fee.to_pay.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-emerald-400">₹{fee.paid.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-emerald-400">₹{fee.fee_waiver.toLocaleString('en-IN')}</td>
                    <td className="p-3 font-bold text-amber-400">₹{fee.due_payment.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-cyan-400 text-[11px]">{fee.receipt_details || '-'}</td>
                    <td className="p-3 text-right font-sans">
                      {fee.due_payment > 0 ? (
                        <button
                          onClick={() => setSelectedFeeForPayment({ category: 'HOSTEL_FEE', recordId: fee.id, amount: fee.due_payment })}
                          className="px-2.5 py-1 rounded bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-[11px] transition-colors cursor-pointer"
                        >
                          Pay Due
                        </button>
                      ) : (
                        <span className="text-emerald-400 font-bold text-[11px]">PAID</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 4. Transport & Fine Fee Tables in Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Transport Fees */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 font-['Outfit']">
            <Bus className="w-4 h-4 text-amber-400" />
            Institutional Bus & Transport Fees
          </h3>

          {transportFees.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500">No transport subscription registered.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-800/80 text-slate-300 text-[11px] border-b border-slate-700">
                    <th className="p-2">Route</th>
                    <th className="p-2">To Pay</th>
                    <th className="p-2 text-emerald-400">Paid</th>
                    <th className="p-2 font-bold text-amber-400">Due</th>
                    <th className="p-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300 font-mono">
                  {transportFees.map((fee: any) => (
                    <tr key={fee.id}>
                      <td className="p-2 font-sans">{fee.route_name || 'Standard Bus Route'}</td>
                      <td className="p-2 font-bold text-white">₹{fee.to_pay.toLocaleString('en-IN')}</td>
                      <td className="p-2 text-emerald-400">₹{fee.paid.toLocaleString('en-IN')}</td>
                      <td className="p-2 font-bold text-amber-400">₹{fee.due_payment.toLocaleString('en-IN')}</td>
                      <td className="p-2 text-right font-sans">
                        {fee.due_payment > 0 ? (
                          <button
                            onClick={() => setSelectedFeeForPayment({ category: 'TRANSPORT_FEE', recordId: fee.id, amount: fee.due_payment })}
                            className="px-2 py-1 rounded bg-cyan-600 text-white text-[10px] font-semibold"
                          >
                            Pay
                          </button>
                        ) : (
                          <span className="text-emerald-400 text-[10px] font-bold">PAID</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Fine Fees */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 font-['Outfit']">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            Institutional Fines & Disciplinary Levies
          </h3>

          {fineFees.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500">No disciplinary or late fine records. Clean disciplinary standing.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-800/80 text-slate-300 text-[11px] border-b border-slate-700">
                    <th className="p-2">Reason</th>
                    <th className="p-2">To Pay</th>
                    <th className="p-2 text-emerald-400">Paid</th>
                    <th className="p-2 font-bold text-amber-400">Due</th>
                    <th className="p-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300 font-mono">
                  {fineFees.map((fee: any) => (
                    <tr key={fee.id}>
                      <td className="p-2 font-sans">{fee.fine_reason}</td>
                      <td className="p-2 font-bold text-white">₹{fee.to_pay.toLocaleString('en-IN')}</td>
                      <td className="p-2 text-emerald-400">₹{fee.paid.toLocaleString('en-IN')}</td>
                      <td className="p-2 font-bold text-amber-400">₹{fee.due_payment.toLocaleString('en-IN')}</td>
                      <td className="p-2 text-right font-sans">
                        {fee.due_payment > 0 ? (
                          <button
                            onClick={() => setSelectedFeeForPayment({ category: 'FINE_FEE', recordId: fee.id, amount: fee.due_payment })}
                            className="px-2 py-1 rounded bg-cyan-600 text-white text-[10px] font-semibold"
                          >
                            Pay
                          </button>
                        ) : (
                          <span className="text-emerald-400 text-[10px] font-bold">PAID</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Razorpay Checkout Modal */}
      {selectedFeeForPayment && (
        <RazorpayPaymentModal
          isOpen={!!selectedFeeForPayment}
          onClose={() => setSelectedFeeForPayment(null)}
          studentId={student?.id}
          studentName={student?.name}
          admissionNo={student?.admissionNo}
          feeCategory={selectedFeeForPayment.category}
          feeRecordId={selectedFeeForPayment.recordId}
          amount={selectedFeeForPayment.amount}
          onPaymentSuccess={() => {
            loadFeeData();
          }}
        />
      )}
    </div>
  );
};
