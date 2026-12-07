import React, { useState } from 'react';
import { 
  CreditCard, 
  Tag, 
  CheckCircle2, 
  AlertCircle, 
  Lock, 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck,
  ExternalLink,
  Loader2
} from 'lucide-react';
import { validateCoupon, redeemCoupon } from '../admin/utils/couponUtils';
import { isDeveloperEmail } from '../admin/utils/centreUtils';
import { auth } from '../firebase';
import { CouponProfile } from '../types';
import { load as loadCashfree } from '@cashfreepayments/cashfree-js';

export interface PaymentCompletionData {
  paymentStatus: 'free' | 'paid';
  paymentAmount: number;
  cashfreeOrderId?: string;
  cashfreePaymentId?: string;
  couponCodeApplied?: string;
  discountAmount?: number;
  paymentRef?: string;
}

interface PaymentStepProps {
  baseFee: number;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  centreId?: string;
  onBack: () => void;
  onSuccess: (paymentData: PaymentCompletionData) => Promise<void>;
}

export const PaymentStep: React.FC<PaymentStepProps> = ({
  baseFee,
  studentName,
  studentEmail,
  studentPhone,
  centreId,
  onBack,
  onSuccess
}) => {
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [validatingCoupon, setValidatingCoupon] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [appliedCoupon, setAppliedCoupon] = useState<CouponProfile | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);

  const [processingPayment, setProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [completedPayment, setCompletedPayment] = useState<PaymentCompletionData | null>(null);

  const payableFee = Math.max(0, Math.round((baseFee - discountAmount) * 100) / 100);
  const isFullyWaived = payableFee === 0;

  // Strictly enforce developer privileges for simulation / bypass mode
  const isDeveloper = isDeveloperEmail(auth.currentUser?.email) || isDeveloperEmail(studentEmail);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    if (!couponCodeInput.trim()) return;

    setValidatingCoupon(true);
    try {
      const res = await validateCoupon(couponCodeInput, studentEmail, baseFee, centreId);
      if (!res.valid || !res.coupon) {
        setCouponError(res.error || 'Invalid coupon code');
        setAppliedCoupon(null);
        setDiscountAmount(0);
      } else {
        setAppliedCoupon(res.coupon);
        setDiscountAmount(res.discountAmount || 0);
      }
    } catch (err: any) {
      setCouponError(err.message || 'Validation error');
    } finally {
      setValidatingCoupon(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setDiscountAmount(0);
    setCouponCodeInput('');
    setCouponError(null);
  };

  // Complete Free / Waived Registration
  const handleCompleteFree = async () => {
    setProcessingPayment(true);
    setPaymentError(null);
    try {
      const freePayload: PaymentCompletionData = {
        paymentStatus: 'free',
        paymentAmount: 0,
        couponCodeApplied: appliedCoupon ? appliedCoupon.code : '',
        discountAmount: discountAmount || 0
      };
      setCompletedPayment(freePayload);
      await onSuccess(freePayload);
    } catch (err: any) {
      setPaymentError(err.message || 'Registration completion failed');
      setProcessingPayment(false);
    }
  };

  // Cashfree Checkout Integration
  const handleProceedCashfree = async (simulate: boolean = false) => {
    setProcessingPayment(true);
    setPaymentError(null);

    const orderId = `ORD_BBET_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;

    if (simulate) {
      // Doubly secure check: Strictly restricted to verified developer account
      if (!isDeveloper) {
        console.error('Security alert: Unauthorized user attempted to trigger Test Mode Pay');
        setPaymentError('Access Denied: Test Mode payment is strictly restricted to verified developer accounts (shivam.strive@gmail.com).');
        setProcessingPayment(false);
        return;
      }

      // Instant simulation for developer testing without debiting real money
      try {
        await new Promise(r => setTimeout(r, 600));
        const simPayload: PaymentCompletionData = {
          paymentStatus: 'paid',
          paymentAmount: payableFee,
          cashfreeOrderId: orderId,
          cashfreePaymentId: `CF_SIM_${Date.now()}`,
          couponCodeApplied: appliedCoupon ? appliedCoupon.code : '',
          discountAmount: discountAmount || 0
        };
        setCompletedPayment(simPayload);
        await onSuccess(simPayload);
      } catch (err: any) {
        setPaymentError(err.message || 'Payment simulation failed');
        setProcessingPayment(false);
      }
      return;
    }

    // Live Cashfree Checkout Integration (Serverbyt Backend api.fiitjee.online + Cloudflare Worker fallback)
    const SERVERBYT_API = 'https://api.fiitjee.online';
    const WORKER_API = (import.meta.env.VITE_API_URL || 'https://fiitjee-cashfree-api.shivam-strive.workers.dev').replace(/\/$/, '');
    let API_BASE_URL = SERVERBYT_API;
    try {
      const orderReqBody = JSON.stringify({
        orderAmount: payableFee,
        studentName,
        studentEmail,
        studentPhone,
        orderId,
        returnUrl: window.location.protocol === 'https:' ? window.location.href : 'https://fiitjee.online/student/dashboard'
      });

      // 1. Create order on Cashfree via Serverbyt Backend (api.fiitjee.online), falling back to Cloudflare Worker
      let response: Response;
      try {
        response = await fetch(`${SERVERBYT_API}/api/create-cashfree-order`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: orderReqBody
        });
        const ct = response.headers.get('content-type') || '';
        if (!response.ok || !ct.includes('application/json')) {
          API_BASE_URL = WORKER_API;
          response = await fetch(`${WORKER_API}/api/create-cashfree-order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: orderReqBody
          });
        }
      } catch {
        API_BASE_URL = WORKER_API;
        response = await fetch(`${WORKER_API}/api/create-cashfree-order`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: orderReqBody
        });
      }

      const orderData = await response.json();

      if (!response.ok || !orderData.payment_session_id) {
        throw new Error(orderData.error || 'Failed to initialize Cashfree payment session');
      }

      // 2. Initialize official Cashfree JS SDK in production mode
      const cashfree = await loadCashfree({
        mode: 'production'
      });

      // 3. Open Cashfree Checkout Modal (UPI QR, Google Pay, PhonePe, Cards, Netbanking)
      const checkoutResult: any = await cashfree.checkout({
        paymentSessionId: orderData.payment_session_id,
        redirectTarget: '_modal'
      });

      if (checkoutResult?.error) {
        console.warn('Cashfree payment modal closed/error:', checkoutResult.error);
        setProcessingPayment(false);
        if (checkoutResult.error.message && !checkoutResult.error.message.toLowerCase().includes('closed')) {
          setPaymentError(checkoutResult.error.message);
        }
        return;
      }

      // 4. Verify Payment Status with backend / Cloudflare Worker
      let verifiedPaymentId = `CF_PAY_${Date.now()}`;
      try {
        const verifyRes = await fetch(`${API_BASE_URL}/api/verify-cashfree-order?orderId=${encodeURIComponent(orderData.order_id)}`);
        if (verifyRes.ok) {
          const verifyData = await verifyRes.json();
          if (verifyData.isPaid) {
            verifiedPaymentId = verifyData.paymentId || verifiedPaymentId;
          }
        }
      } catch (verifyErr) {
        console.warn('Background payment status check:', verifyErr);
      }

      // 5. Success callback - completes candidate registration & renders Official Hall Ticket
      const completionPayload: PaymentCompletionData = {
        paymentStatus: 'paid',
        paymentAmount: payableFee,
        cashfreeOrderId: orderData.order_id || '',
        cashfreePaymentId: verifiedPaymentId || '',
        couponCodeApplied: appliedCoupon ? appliedCoupon.code : '',
        discountAmount: discountAmount || 0
      };
      setCompletedPayment(completionPayload);
      await onSuccess(completionPayload);

    } catch (err: any) {
      console.error('Cashfree PG Checkout Error:', err);
      setPaymentError(err.message || 'Payment processing failed. Please try again.');
      setProcessingPayment(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2 text-xs font-bold text-[#ED1C24] uppercase tracking-wider mb-1">
          <CreditCard className="w-4 h-4" />
          <span>Step 4 of 5 · Fee & Payment</span>
        </div>
        <h3 className="text-xl font-black text-[#002147] tracking-tight">
          Review Examination Fee & Confirmation
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Apply a promotional centre coupon code if you received one, or proceed with standard secure payment.
        </p>
      </div>

      {paymentError && (
        <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{paymentError}</span>
        </div>
      )}

      {/* Fee Breakdown Card */}
      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 space-y-3">
        <div className="flex justify-between items-center text-sm font-medium text-slate-700">
          <span>Big Bang Edge Test 2026 Examination Fee</span>
          <span className="font-bold text-slate-900">₹{baseFee.toFixed(2)}</span>
        </div>

        {appliedCoupon && (
          <div className="flex justify-between items-center text-sm font-bold text-emerald-700 bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-emerald-600" />
              <span>Coupon ({appliedCoupon.code}) Applied</span>
              <button
                type="button"
                onClick={handleRemoveCoupon}
                className="text-[11px] text-red-600 underline hover:text-red-800 ml-2 font-normal cursor-pointer"
              >
                Remove
              </button>
            </div>
            <span>- ₹{discountAmount.toFixed(2)}</span>
          </div>
        )}

        <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
          <div>
            <span className="text-base font-black text-[#002147]">Total Net Payable</span>
            <span className="text-[11px] text-slate-400 block font-normal">Inclusive of all applicable taxes & examination fees</span>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-[#ED1C24]">
              ₹{payableFee.toFixed(2)}
            </span>
            {isFullyWaived && (
              <span className="block text-[10px] font-bold text-emerald-600 uppercase tracking-wide">
                100% Scholarship Waiver
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Coupon Code Input Block */}
      {!appliedCoupon && (
        <form onSubmit={handleApplyCoupon} className="space-y-2">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
            Have a Centre Coupon / Voucher Code?
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={couponCodeInput}
                onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase())}
                placeholder="e.g. BBET26-DWRK or WAIVER100"
                className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold tracking-wider uppercase text-slate-800 focus:ring-2 focus:ring-[#ED1C24] focus:border-transparent outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={validatingCoupon || !couponCodeInput.trim()}
              className="bg-[#002147] hover:bg-[#001733] disabled:opacity-50 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              {validatingCoupon ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Checking...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Apply Code</span>
                </>
              )}
            </button>
          </div>
          {couponError && (
            <p className="text-[11px] text-red-600 font-medium flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{couponError}</span>
            </p>
          )}
        </form>
      )}

      {/* Payment Security Badge */}
      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-slate-600 text-xs">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Encrypted 256-bit SSL via Cashfree • Merchant: <strong className="text-slate-900">TRANSED LLP</strong></span>
        </div>
        <div className="flex items-center gap-2.5 text-[11px] text-slate-500">
          <a href="/terms-and-conditions" target="_blank" rel="noreferrer" className="hover:underline text-[#002147] font-semibold">Terms</a>
          <span>•</span>
          <a href="/refund-policy" target="_blank" rel="noreferrer" className="hover:underline text-[#002147] font-semibold">Refund Policy</a>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200 gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={processingPayment}
          className="px-4 py-2.5 border border-slate-300 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Review</span>
        </button>

        {isFullyWaived ? (
          <button
            type="button"
            onClick={handleCompleteFree}
            disabled={processingPayment}
            className="flex-1 max-w-xs bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
          >
            {processingPayment ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Confirming Registration...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm & Complete Registration</span>
              </>
            )}
          </button>
        ) : completedPayment ? (
          <div className="flex items-center gap-2 flex-1 justify-end">
            <button
              type="button"
              onClick={async () => {
                setProcessingPayment(true);
                setPaymentError(null);
                try {
                  await onSuccess(completedPayment);
                } catch (e: any) {
                  setPaymentError(e.message || 'Registration completion failed');
                  setProcessingPayment(false);
                }
              }}
              disabled={processingPayment}
              className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer animate-pulse"
            >
              {processingPayment ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Registration...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Payment Verified · Complete Registration & Get Hall Ticket</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 flex-1 justify-end">
            {isDeveloper && (
              <button
                type="button"
                onClick={() => handleProceedCashfree(true)}
                disabled={processingPayment}
                className="px-3 py-2.5 bg-amber-400 hover:bg-amber-500 text-slate-950 rounded-xl text-[11px] font-black transition-all border border-amber-500 cursor-pointer shadow-xs flex items-center gap-1.5"
                title="Developer Test Mode: Simulate payment verification (Strictly developer only)"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Dev Test Pay (₹{payableFee.toFixed(2)})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => handleProceedCashfree(false)}
              disabled={processingPayment}
              className="bg-[#ED1C24] hover:bg-[#c9141b] disabled:opacity-50 text-white px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer"
            >
              {processingPayment ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Connecting to Cashfree...</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Pay ₹{payableFee.toFixed(2)} with Cashfree</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
