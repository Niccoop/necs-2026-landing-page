import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Mail, Phone, X } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface WelcomePopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WelcomePopup({ isOpen, onClose }: WelcomePopupProps) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [contactMethod, setContactMethod] = useState<"email" | "phone">("email");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const value = contactMethod === "email" ? email : phone;
    
    if (!value.trim()) {
      toast.error(`Please enter your ${contactMethod}`);
      return;
    }

    // Validation
    if (contactMethod === "email" && !value.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (contactMethod === "phone" && !/^\d{10,}$/.test(value.replace(/[-\s()]/g, ""))) {
      toast.error("Please enter a valid phone number");
      return;
    }

    // Get existing subscribers from admin panel storage
    const subscribers = JSON.parse(localStorage.getItem("necs-subscribers") || "[]");
    
    // Check if already subscribed
    const alreadySubscribed = subscribers.some(
      (sub: any) => sub.value === value
    );

    if (alreadySubscribed) {
      toast.success("You're already subscribed to updates!");
      onClose();
      return;
    }

    // Add new subscriber with admin panel structure
    const newSubscriber = {
      type: contactMethod,
      value: value,
      timestamp: new Date().toISOString(),
    };

    subscribers.push(newSubscriber);
    localStorage.setItem("necs-subscribers", JSON.stringify(subscribers));

    toast.success(
      `Welcome! You'll receive tournament updates via ${contactMethod}.`,
      {
        description: `Admin contact: nicholasfcooper@gmail.com | 406-920-5326`,
        duration: 5000,
      }
    );

    // Mark that user has seen welcome popup
    localStorage.setItem("welcomePopupSeen", "true");
    
    // Clear form
    setEmail("");
    setPhone("");
    onClose();
  };

  const handleSkip = () => {
    localStorage.setItem("welcomePopupSeen", "true");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-slate-900 border-slate-800">
        <DialogHeader>
          <DialogTitle className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Welcome to NECS 2026!
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            Stay updated with tournament news, schedules, and exclusive announcements. Join our notification list!
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Contact Method Toggle */}
          <div className="flex gap-2">
            <Button
              type="button"
              variant={contactMethod === "email" ? "default" : "outline"}
              className={`flex-1 ${
                contactMethod === "email"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
                  : "border-slate-700 hover:border-cyan-400"
              }`}
              onClick={() => setContactMethod("email")}
            >
              <Mail className="w-4 h-4 mr-2" />
              Email
            </Button>
            <Button
              type="button"
              variant={contactMethod === "phone" ? "default" : "outline"}
              className={`flex-1 ${
                contactMethod === "phone"
                  ? "bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
                  : "border-slate-700 hover:border-purple-400"
              }`}
              onClick={() => setContactMethod("phone")}
            >
              <Phone className="w-4 h-4 mr-2" />
              Phone
            </Button>
          </div>

          {/* Input Field */}
          {contactMethod === "email" ? (
            <div className="space-y-2">
              <Label htmlFor="welcome-email" className="text-slate-300">
                Email Address
              </Label>
              <Input
                id="welcome-email"
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-400"
              />
            </div>
          ) : (
            <div className="space-y-2">
              <Label htmlFor="welcome-phone" className="text-slate-300">
                Phone Number
              </Label>
              <Input
                id="welcome-phone"
                type="tel"
                placeholder="(555) 123-4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-400"
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={handleSkip}
              className="flex-1 border border-slate-700 hover:border-slate-600 hover:bg-slate-800"
            >
              Skip for now
            </Button>
            <Button
              type="submit"
              className={`flex-1 ${
                contactMethod === "email"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700"
                  : "bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
              }`}
            >
              Subscribe
            </Button>
          </div>
        </form>

        <p className="text-xs text-slate-500 text-center mt-4">
          May 6-10, 2026 • Nashville Convention Center
        </p>
      </DialogContent>
    </Dialog>
  );
}

// Hook for managing welcome popup
export function useWelcomePopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user has seen the popup before
    const hasSeenPopup = localStorage.getItem("welcomePopupSeen");
    
    if (!hasSeenPopup) {
      // Show popup after a short delay
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setIsOpen(false);
  };

  return {
    isOpen,
    closePopup,
  };
}