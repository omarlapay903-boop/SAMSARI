"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { CreditCard, Wallet, Banknote, Loader2, CheckCircle } from "lucide-react";

type PaymentMethod = "card" | "paypal" | "on_site";

function PaymentContent() {
  const { bookingId } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [method, setMethod] = useState<PaymentMethod>("card");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [amount, setAmount] = useState(0);

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  const handlePayment = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/payments/create-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookingId, method }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Payment failed");
        return;
      }

      if (method === "on_site") {
        setSuccess(true);
      } else if (method === "card") {
        // In real implementation, use Stripe Elements here
        setSuccess(true);
      } else if (method === "paypal") {
        // In real implementation, redirect to PayPal
        setSuccess(true);
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-sand">
        <Header />
        <div className="max-w-md mx-auto px-4 py-20 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-playfair font-bold text-dark mb-2">
            Payment Initiated
          </h1>
          <p className="text-olive mb-6">
            {method === "on_site"
              ? "The artisan will confirm payment on-site."
              : "Your payment is being processed."}
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-terracotta hover:bg-terracotta/90 text-white px-6 py-2 rounded-md"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand">
      <Header />
      <div className="max-w-lg mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-2xl font-playfair font-bold text-dark mb-6">
            Choose Payment Method
          </h1>

          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-md mb-4 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-3 mb-8">
            <button
              onClick={() => setMethod("card")}
              className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-colors ${
                method === "card"
                  ? "border-terracotta bg-terracotta/5"
                  : "border-gray-200 hover:border-terracotta/50"
              }`}
            >
              <CreditCard className="w-6 h-6 text-terracotta" />
              <div className="text-left">
                <p className="font-medium text-dark">Credit Card</p>
                <p className="text-sm text-olive">Pay securely with Stripe</p>
              </div>
            </button>

            <button
              onClick={() => setMethod("paypal")}
              className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-colors ${
                method === "paypal"
                  ? "border-terracotta bg-terracotta/5"
                  : "border-gray-200 hover:border-terracotta/50"
              }`}
            >
              <Wallet className="w-6 h-6 text-deep-blue" />
              <div className="text-left">
                <p className="font-medium text-dark">PayPal</p>
                <p className="text-sm text-olive">Pay with your PayPal account</p>
              </div>
            </button>

            <button
              onClick={() => setMethod("on_site")}
              className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-colors ${
                method === "on_site"
                  ? "border-terracotta bg-terracotta/5"
                  : "border-gray-200 hover:border-terracotta/50"
              }`}
            >
              <Banknote className="w-6 h-6 text-gold" />
              <div className="text-left">
                <p className="font-medium text-dark">Pay On-Site</p>
                <p className="text-sm text-olive">Pay cash to the artisan</p>
              </div>
            </button>
          </div>

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-terracotta hover:bg-terracotta/90 text-white py-3 rounded-md font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              "Confirm Payment"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <AuthProvider>
      <PaymentContent />
    </AuthProvider>
  );
}

