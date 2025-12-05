import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { CreditCard, Smartphone, Wallet, Lock, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  ticketTier: {
    name: string;
    price: string;
    icon: any;
    color: string;
  };
}

export function PaymentModal({ open, onOpenChange, ticketTier }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [quantity, setQuantity] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const pricePerTicket = parseInt(ticketTier.price.replace("$", ""));
  const total = pricePerTicket * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
      
      // Reset after showing success
      setTimeout(() => {
        setIsComplete(false);
        onOpenChange(false);
        setQuantity(1);
      }, 3000);
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-slate-900 border-slate-800 text-white max-h-[90vh] overflow-y-auto">
        <AnimatePresence mode="wait">
          {!isComplete ? (
            <motion.div
              key="payment"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DialogHeader>
                <DialogTitle className="text-2xl flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${ticketTier.color} flex items-center justify-center`}>
                    <ticketTier.icon className="w-5 h-5 text-white" />
                  </div>
                  Purchase {ticketTier.name}
                </DialogTitle>
                <DialogDescription className="text-slate-400">
                  Complete your ticket purchase for NECS 2026
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-6 mt-6">
                {/* Ticket Summary */}
                <div className="bg-slate-800/50 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Ticket Type</span>
                    <span className={`bg-gradient-to-r ${ticketTier.color} bg-clip-text text-transparent`}>
                      {ticketTier.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Price per ticket</span>
                    <span className="text-white">{ticketTier.price}</span>
                  </div>
                  <Separator className="bg-slate-700" />
                  <div className="flex items-center justify-between">
                    <Label htmlFor="quantity" className="text-slate-300">Quantity</Label>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0 border-slate-700"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        -
                      </Button>
                      <span className="w-12 text-center">{quantity}</span>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0 border-slate-700"
                        onClick={() => setQuantity(Math.min(10, quantity + 1))}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                  <Separator className="bg-slate-700" />
                  <div className="flex items-center justify-between text-lg">
                    <span className="text-white">Total</span>
                    <span className={`bg-gradient-to-r ${ticketTier.color} bg-clip-text text-transparent`}>
                      ${total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Payment Method Selection */}
                <div className="space-y-4">
                  <Label className="text-white">Payment Method</Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="space-y-3">
                      <label
                        className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                          paymentMethod === "card"
                            ? "border-cyan-500 bg-cyan-500/10"
                            : "border-slate-700 bg-slate-800/50 hover:border-slate-600"
                        }`}
                      >
                        <RadioGroupItem value="card" id="card" />
                        <CreditCard className="w-5 h-5 text-cyan-400" />
                        <div className="flex-1">
                          <div className="text-white">Credit / Debit Card</div>
                          <div className="text-xs text-slate-400">Visa, Mastercard, Amex</div>
                        </div>
                      </label>

                      <label
                        className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                          paymentMethod === "paypal"
                            ? "border-cyan-500 bg-cyan-500/10"
                            : "border-slate-700 bg-slate-800/50 hover:border-slate-600"
                        }`}
                      >
                        <RadioGroupItem value="paypal" id="paypal" />
                        <Wallet className="w-5 h-5 text-blue-400" />
                        <div className="flex-1">
                          <div className="text-white">PayPal</div>
                          <div className="text-xs text-slate-400">Pay with your PayPal account</div>
                        </div>
                      </label>

                      <label
                        className={`flex items-center gap-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                          paymentMethod === "mobile"
                            ? "border-cyan-500 bg-cyan-500/10"
                            : "border-slate-700 bg-slate-800/50 hover:border-slate-600"
                        }`}
                      >
                        <RadioGroupItem value="mobile" id="mobile" />
                        <Smartphone className="w-5 h-5 text-purple-400" />
                        <div className="flex-1">
                          <div className="text-white">Mobile Payment</div>
                          <div className="text-xs text-slate-400">Apple Pay, Google Pay</div>
                        </div>
                      </label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Payment Details Form */}
                {paymentMethod === "card" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4"
                  >
                    <div>
                      <Label htmlFor="cardName" className="text-white">Cardholder Name</Label>
                      <Input
                        id="cardName"
                        placeholder="John Doe"
                        required
                        className="bg-slate-800 border-slate-700 text-white mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="cardNumber" className="text-white">Card Number</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        required
                        maxLength={19}
                        className="bg-slate-800 border-slate-700 text-white mt-2"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry" className="text-white">Expiry Date</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          required
                          maxLength={5}
                          className="bg-slate-800 border-slate-700 text-white mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv" className="text-white">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          required
                          maxLength={4}
                          className="bg-slate-800 border-slate-700 text-white mt-2"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Billing Information */}
                <div className="space-y-4">
                  <Label className="text-white">Billing Information</Label>
                  <div>
                    <Input
                      placeholder="Email Address"
                      type="email"
                      required
                      className="bg-slate-800 border-slate-700 text-white mb-3"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      placeholder="First Name"
                      required
                      className="bg-slate-800 border-slate-700 text-white"
                    />
                    <Input
                      placeholder="Last Name"
                      required
                      className="bg-slate-800 border-slate-700 text-white"
                    />
                  </div>
                </div>

                {/* Security Badge */}
                <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-800/50 p-3 rounded-lg">
                  <Lock className="w-4 h-4 text-green-500" />
                  <span>Secured by 256-bit SSL encryption</span>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  disabled={isProcessing}
                  className={`w-full bg-gradient-to-r ${ticketTier.color} hover:opacity-90 text-white`}
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </div>
                  ) : (
                    `Pay $${total.toLocaleString()}`
                  )}
                </Button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="py-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6"
              >
                <Check className="w-10 h-10 text-white" />
              </motion.div>
              <h3 className="text-3xl mb-3 text-white">Payment Successful!</h3>
              <p className="text-slate-400 mb-4">
                Your {ticketTier.name} ticket{quantity > 1 ? "s have" : " has"} been confirmed.
              </p>
              <Badge className={`bg-gradient-to-r ${ticketTier.color} text-white`}>
                Order Confirmation Sent
              </Badge>
              <p className="text-sm text-slate-500 mt-6">
                Check your email for ticket details and QR codes
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
