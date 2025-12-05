import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Bell, Mail, Phone, Check, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner@2.0.3";
import { getWelcomeEmailContent, getWelcomeSMSContent } from "./welcome-email-template";

const ADMIN_EMAIL = "nicholasfcooper@gmail.com";
const ADMIN_PHONE = "406-920-5326";

export function NotificationSignup() {
  const [contactType, setContactType] = useState("email");
  const [value, setValue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [subscriberContact, setSubscriberContact] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!value) {
      toast.error("Please enter your contact information");
      return;
    }

    // Basic validation
    if (contactType === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        toast.error("Please enter a valid email address");
        return;
      }
    } else {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(value)) {
        toast.error("Please enter a valid phone number");
        return;
      }
    }

    setIsSubmitting(true);

    // Get existing subscribers from localStorage
    const subscribers = JSON.parse(localStorage.getItem("necs-subscribers") || "[]");
    
    // Add new subscriber
    const newSubscriber = {
      type: contactType,
      value: value,
      timestamp: new Date().toISOString(),
    };
    
    subscribers.push(newSubscriber);
    localStorage.setItem("necs-subscribers", JSON.stringify(subscribers));

    setTimeout(() => {
      setIsSubmitting(false);
      setSubscriberContact(value);
      setValue("");
      setShowWelcome(true);
      
      // Send welcome message (simulated - in production this would use a backend service)
      if (contactType === "email") {
        const emailContent = getWelcomeEmailContent(value);
        // In production, this would send via email service (SendGrid, AWS SES, etc.)
        console.log("📧 Welcome Email Would Be Sent:");
        console.log("From:", emailContent.from);
        console.log("To:", emailContent.to);
        console.log("Subject:", emailContent.subject);
        console.log("---");
        
        // Optional: Open user's email client with pre-filled message
        // This simulates the automated email they would receive
        const subject = encodeURIComponent(emailContent.subject);
        const body = encodeURIComponent(emailContent.text);
        console.log(`You can preview the email at: mailto:${value}?subject=${subject}&body=${body}`);
      } else {
        const smsContent = getWelcomeSMSContent(value);
        // In production, this would send via SMS service (Twilio, AWS SNS, etc.)
        console.log("📱 Welcome SMS Would Be Sent:");
        console.log("From:", smsContent.from);
        console.log("To:", smsContent.to);
        console.log("Message:", smsContent.body);
        console.log("---");
        
        // Optional: Open user's messaging app
        const message = encodeURIComponent(smsContent.body);
        console.log(`You can preview the SMS at: sms:${value}?body=${message}`);
      }
      
      toast.success("You're signed up! A welcome message has been sent.", {
        description: `From: ${contactType === "email" ? ADMIN_EMAIL : ADMIN_PHONE}`,
      });
    }, 800);
  };

  return (
    <>
      <section className="py-20 px-4 relative overflow-hidden">
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-blue-950/20 to-slate-950" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto relative"
        >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 mb-4"
          >
            <Bell className="w-8 h-8 text-white" />
          </motion.div>
          
          <h2 className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-4">
            Stay Updated
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Get exclusive updates on tournament announcements, team reveals, ticket sales, and livestream schedules. Be the first to know!
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label className="text-slate-300 mb-3 block">
                How would you like to be notified?
              </Label>
              <RadioGroup
                value={contactType}
                onValueChange={setContactType}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2 flex-1">
                  <RadioGroupItem value="email" id="email" />
                  <Label
                    htmlFor="email"
                    className="flex items-center gap-2 cursor-pointer text-slate-300"
                  >
                    <Mail className="w-4 h-4 text-cyan-400" />
                    Email
                  </Label>
                </div>
                <div className="flex items-center space-x-2 flex-1">
                  <RadioGroupItem value="phone" id="phone" />
                  <Label
                    htmlFor="phone"
                    className="flex items-center gap-2 cursor-pointer text-slate-300"
                  >
                    <Phone className="w-4 h-4 text-purple-400" />
                    Phone
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="contact-input" className="text-slate-300 mb-2 block">
                {contactType === "email" ? "Email Address" : "Phone Number"}
              </Label>
              <Input
                id="contact-input"
                type={contactType === "email" ? "email" : "tel"}
                placeholder={
                  contactType === "email"
                    ? "your.email@example.com"
                    : "+1 (555) 123-4567"
                }
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="bg-slate-950 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:ring-cyan-500/20"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white border-0 shadow-lg shadow-cyan-500/25"
            >
              {isSubmitting ? "Signing Up..." : "Notify Me"}
            </Button>

            <p className="text-xs text-slate-500 text-center">
              We respect your privacy. Unsubscribe anytime. No spam, just tournament updates.
            </p>
          </form>
        </motion.div>
      </motion.div>
    </section>

    {/* Welcome Message Dialog */}
    <Dialog open={showWelcome} onOpenChange={setShowWelcome}>
      <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-2xl">
        <DialogHeader>
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 mx-auto mb-4">
            <Check className="w-8 h-8 text-white" />
          </div>
          <DialogTitle className="text-2xl text-center bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Welcome to NECS 2026!
          </DialogTitle>
          <DialogDescription className="text-slate-300 text-center pt-2">
            Thank you for signing up for tournament updates
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 mt-4">
          <div className="bg-slate-950/50 border border-slate-800 rounded-lg p-6">
            <h3 className="text-white mb-3 flex items-center gap-2">
              <Bell className="w-5 h-5 text-cyan-400" />
              You'll receive exclusive updates about:
            </h3>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                Tournament announcements and schedules
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                Team reveals and player updates
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                Ticket sales and special promotions
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                Livestream schedules and VOD releases
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-cyan-950/30 to-purple-950/30 border border-cyan-800/30 rounded-lg p-6">
            <h3 className="text-white mb-3">Event Details</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-400">Dates</p>
                <p className="text-white">May 6-10, 2026</p>
              </div>
              <div>
                <p className="text-slate-400">Location</p>
                <p className="text-white">Nashville, TN</p>
              </div>
              <div className="col-span-2">
                <p className="text-slate-400 mb-2">Featured Games</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-slate-800 rounded text-cyan-400 text-xs">Tactical Strike</span>
                  <span className="px-2 py-1 bg-slate-800 rounded text-purple-400 text-xs">Rocket Soccer</span>
                  <span className="px-2 py-1 bg-slate-800 rounded text-blue-400 text-xs">Smash Guys</span>
                  <span className="px-2 py-1 bg-slate-800 rounded text-pink-400 text-xs">Bash Royal</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-6">
            <h3 className="text-white mb-3 text-sm">Questions or need help?</h3>
            <div className="space-y-2">
              <a
                href={`mailto:${ADMIN_EMAIL}`}
                className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm group"
              >
                <Mail className="w-4 h-4" />
                {ADMIN_EMAIL}
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href={`tel:${ADMIN_PHONE}`}
                className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-sm group"
              >
                <Phone className="w-4 h-4" />
                {ADMIN_PHONE}
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>

          <Button
            onClick={() => setShowWelcome(false)}
            className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500"
          >
            Got it, thanks!
          </Button>
        </div>
      </DialogContent>
    </Dialog>
    </>
  );
}