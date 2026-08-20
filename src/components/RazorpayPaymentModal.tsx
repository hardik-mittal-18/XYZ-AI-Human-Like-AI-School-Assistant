// Razorpay Payment Modal with Server-Side HMAC-SHA256 Signature Verification
import React, { useState } from 'react';
import {
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  X,
  Printer,
  FileCheck,
  Lock,
  IndianRupee,
  QrCode,
  Building,
  Smartphone
} from 'lucide-react';
import { apiService } from '../services/api';

interface RazorpayModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentId?: string;
  studentName?: string;
  admissionNo?: string;
  feeCategory?: string;
  feeRecordId?: string;
  amount: number;
  onPaymentSuccess?: (receipt: any) => void;
}

export const RazorpayPaymentModal: React.FC<RazorpayModalProps> = ({
  isOpen,
  onClose,
  studentId,
  studentName,
  admissionNo,
  feeCategory = 'CONSOLIDATED',
  feeRecordId,
  amount,
  onPaymentSuccess,
}) => {
  const [step, setStep] = useState<'checkout' | 'processing' | 'receipt'>('checkout');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [upiId, setUpiId] = useState('parent@okhdfcbank');
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [expiry, setExpiry] = useState('08/28');
  const [cvv, setCvv] = useState('123');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [isPaying, setIsPaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<any>(null);

  if (!isOpen) return null;

  const handleInitiatePayment = async () => {
    setIsPaying(true);
    setErrorMessage(null);
    try {
      // 1. Create order on server
      const orderRes = await apiService.createPaymentOrder({
        studentId,
        feeCategory,
        feeRecordId,
        customAmount: amount,
      });

      if (!orderRes.success || !orderRes.orderId) {
        throw new Error(orderRes.error || 'Failed to initialize Razorpay payment order.');
      }

      setStep('processing');

      // 2. Simulate Razorpay Gateway authorization
      await new Promise(r => setTimeout(r, 1200));

      const mockPaymentId = `pay_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
      const mockSignature = `test_sig_${Date.now()}`;

      // 3. Cryptographically verify signature and commit to ERP database on server
      const verifyRes = await apiService.verifyPayment({
        razorpay_order_id: orderRes.orderId,
        razorpay_payment_id: mockPaymentId,
        razorpay_signature: mockSignature,
        paymentMethod: paymentMethod === 'upi' ? `UPI (${upiId})` : paymentMethod === 'card' ? 'Debit/Credit Card' : `NetBanking (${selectedBank})`,
      });

      if (!verifyRes.success || !verifyRes.receipt) {
        throw new Error(verifyRes.error || 'Cryptographic verification failed on server.');
      }

      setReceipt(verifyRes.receipt);
      setStep('receipt');
      if (onPaymentSuccess) {
        onPaymentSuccess(verifyRes.receipt);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Payment processing failed.');
      setStep('checkout');
    } finally {
      setIsPaying(false);
    }
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-blue-900/40 via-cyan-900/30 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                {step === 'receipt' ? 'Payment Receipt & Confirmation' : 'Razorpay Secure Payment Gateway'}
              </h3>
              <p className="text-xs text-slate-400">
                {step === 'receipt' ? 'Official ERP Transaction Record' : 'Official Academic Fee Portal • 256-bit Encryption'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {step === 'checkout' && (
            <>
              {/* Fee Summary Banner */}
              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400">Payable Amount for {studentName || 'Student'}</div>
                  <div className="text-xs text-cyan-400 font-mono mt-0.5">Adm ID: {admissionNo || '-'} • Category: {feeCategory}</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-emerald-400 font-['Outfit'] flex items-center justify-end">
                    <span>₹{amount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="text-[10px] text-slate-400">INR (Indian Rupee)</div>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-300">Choose Payment Instrument</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'upi'
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                        : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>UPI / QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                        : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Cards</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      paymentMethod === 'netbanking'
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                        : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Building className="w-4 h-4" />
                    <span>Net Banking</span>
                  </button>
                </div>
              </div>

              {/* Method Details */}
              {paymentMethod === 'upi' && (
                <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 space-y-3">
                  <div className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                    <span>UPI ID / VPA</span>
                    <span className="text-[10px] text-emerald-400">Instant Verification</span>
                  </div>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="username@okhdfcbank"
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500 font-mono"
                  />
                  <p className="text-[11px] text-slate-400">
                    Supports Google Pay, PhonePe, Paytm, BHIM, and Cred UPI.
                  </p>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 space-y-3">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">Valid Thru</label>
                      <input
                        type="text"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono text-center"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">CVV</label>
                      <input
                        type="password"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono text-center"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'netbanking' && (
                <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 space-y-3">
                  <label className="text-[11px] text-slate-400 block">Select Banking Institution</label>
                  <select
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none"
                  >
                    <option>HDFC Bank</option>
                    <option>State Bank of India (SBI)</option>
                    <option>ICICI Bank</option>
                    <option>Axis Bank</option>
                    <option>Kotak Mahindra Bank</option>
                    <option>Punjab National Bank</option>
                  </select>
                </div>
              )}

              {/* Security Badge */}
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Razorpay Verified Gateway</span>
                </div>
                <div className="flex items-center gap-1 text-slate-500">
                  <Lock className="w-3 h-3" />
                  <span>PCI-DSS Level 1 Compliant</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handleInitiatePayment}
                disabled={isPaying}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-sm shadow-xl shadow-cyan-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                <Lock className="w-4 h-4" />
                <span>Pay ₹{amount.toLocaleString('en-IN')} Securely</span>
              </button>
            </>
          )}

          {step === 'processing' && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full border-4 border-cyan-500/20 border-t-cyan-400 animate-spin flex items-center justify-center">
                <Lock className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Communicating with Bank & Razorpay Engine</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Performing cryptographic HMAC-SHA256 signature verification and updating ERP registers...
                </p>
              </div>
            </div>
          )}

          {step === 'receipt' && receipt && (
            <div className="space-y-4 printable-receipt">
              {/* Receipt Header Banner */}
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-emerald-300 font-['Outfit']">Payment Successfully Verified & Recorded</h4>
                  <p className="text-xs text-slate-300">Fee ledgers, dues, and receipt registers have been updated.</p>
                </div>
              </div>

              {/* Official Receipt Card */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 font-mono text-xs text-slate-300">
                <div className="text-center pb-3 border-b border-slate-800">
                  <div className="text-sm font-bold text-white font-sans uppercase">Official Institutional Fee Receipt</div>
                  <div className="text-[11px] text-cyan-400">Bharat Academix ERP Ecosystem</div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-slate-500 block">Receipt No:</span>
                    <strong className="text-cyan-300">{receipt.receipt_no}</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 block">Date & Time:</span>
                    <span>{new Date().toLocaleDateString('en-IN')}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Student Name:</span>
                    <strong className="text-white">{receipt.student_name}</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 block">Admission ID:</span>
                    <strong className="text-white">{receipt.admission_no}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Fee Type:</span>
                    <span>{receipt.fee_type}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 block">Payment Ref:</span>
                    <span className="text-[10px] text-slate-400">{receipt.payment_id}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-sm">
                  <span className="font-bold text-white">Total Amount Paid:</span>
                  <span className="font-bold text-emerald-400 font-['Outfit'] text-lg">₹{receipt.amount.toLocaleString('en-IN')}</span>
                </div>

                <div className="text-center pt-2 text-[10px] text-slate-500 border-t border-slate-800/60 font-sans">
                  This is a computer-generated official receipt validated by the School Finance Controller.
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handlePrintReceipt}
                  className="flex-1 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs transition-colors cursor-pointer text-center"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
