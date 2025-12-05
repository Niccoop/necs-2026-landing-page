import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Check, Ticket, Star, Crown, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import { useState } from "react";
import { PaymentModal } from "./payment-modal";

const ticketTiers = [
  {
    name: "General Admission",
    price: "$99",
    icon: Ticket,
    color: "from-slate-500 to-slate-600",
    borderColor: "border-slate-700",
    features: [
      "Access to all 5 days",
      "General seating",
      "Access to vendor hall",
      "Free event t-shirt",
      "Live tournament viewing"
    ],
    popular: false,
    availability: "90% Sold"
  },
  {
    name: "VIP Pass",
    price: "$299",
    icon: Star,
    color: "from-blue-500 to-purple-600",
    borderColor: "border-purple-500",
    features: [
      "Everything in General Admission",
      "Reserved VIP seating",
      "Meet & greet with players",
      "Exclusive VIP lounge access",
      "Premium event merchandise",
      "Priority entry to venues"
    ],
    popular: true,
    availability: "Limited Spots"
  },
  {
    name: "Championship Elite",
    price: "$599",
    icon: Crown,
    color: "from-yellow-500 to-orange-600",
    borderColor: "border-yellow-500",
    features: [
      "Everything in VIP Pass",
      "Front row tournament seating",
      "Backstage tour access",
      "Private player Q&A sessions",
      "Premium gift package",
      "Photo opportunities with pros",
      "Exclusive after-party access"
    ],
    popular: false,
    availability: "Almost Sold Out"
  }
];

export function TicketsSection() {
  const [selectedTier, setSelectedTier] = useState<typeof ticketTiers[0] | null>(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const handlePurchaseClick = (tier: typeof ticketTiers[0]) => {
    setSelectedTier(tier);
    setIsPaymentOpen(true);
  };

  return (
    <section id="tickets" className="py-24 px-4 bg-slate-900/30 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-10">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1558008322-9793c57cb73b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjB0b3VybmFtZW50JTIwY3Jvd2R8ZW58MXx8fHwxNzYzMTM4NDMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Tournament Crowd"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-6 py-2 mb-6">
            <Ticket className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400">Limited Availability</span>
          </div>
          <h2 className="text-5xl mb-4 text-white">Get Your Tickets</h2>
          <p className="text-slate-400 text-xl">Experience the championship live in Nashville</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {ticketTiers.map((tier, idx) => {
            const Icon = tier.icon;
            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -15 }}
              >
                <Card
                  className={`relative bg-slate-900/80 ${tier.borderColor} ${
                    tier.popular ? "border-2 scale-105" : "border"
                  } hover:scale-105 transition-all duration-300 overflow-hidden`}
                >
                  {tier.popular && (
                    <div className="absolute top-0 left-0 right-0">
                      <div
                        className={`bg-gradient-to-r ${tier.color} text-white text-center py-2 flex items-center justify-center gap-2`}
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Most Popular</span>
                      </div>
                    </div>
                  )}

                  <div className={`p-8 ${tier.popular ? "pt-16" : ""}`}>
                    {/* Icon */}
                    <motion.div
                      className={`w-16 h-16 rounded-xl bg-gradient-to-br ${tier.color} flex items-center justify-center mb-6`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>

                    {/* Tier Name & Price */}
                    <h3 className="text-2xl mb-2 text-white">{tier.name}</h3>
                    <div className="mb-6">
                      <motion.span
                        className={`text-4xl bg-gradient-to-r ${tier.color} bg-clip-text text-transparent`}
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {tier.price}
                      </motion.span>
                      <span className="text-slate-500">/person</span>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {tier.features.map((feature, featureIdx) => (
                        <motion.li
                          key={feature}
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: featureIdx * 0.05 }}
                        >
                          <Check
                            className={`w-5 h-5 flex-shrink-0 mt-0.5 bg-gradient-to-br ${tier.color} rounded-full p-1 text-white`}
                          />
                          <span className="text-slate-300">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        className={`w-full bg-gradient-to-r ${tier.color} hover:opacity-90 text-white`}
                        size="lg"
                        onClick={() => handlePurchaseClick(tier)}
                      >
                        Purchase Ticket
                      </Button>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border-slate-800 p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl text-white mb-4">Event Location</h3>
                <p className="text-slate-300 mb-2">Music City Center</p>
                <p className="text-slate-400">201 Rep. John Lewis Way S</p>
                <p className="text-slate-400 mb-4">Nashville, TN 37203</p>

                <div className="flex items-center gap-2 text-cyan-400 mb-6">
                  <Sparkles className="w-4 h-4" />
                  <span>Free parking for all ticket holders</span>
                </div>

                <Button
                  variant="outline"
                  className="border-cyan-400 text-cyan-400 hover:bg-cyan-400/10"
                >
                  View Venue Map
                </Button>
              </div>

              <div className="relative h-64 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1608258598684-3118606cfdaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNodmlsbGUlMjBjaXR5JTIwc2t5bGluZXxlbnwxfHx8fDE3NjMxMzg0MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Nashville Skyline"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Payment Modal */}
      {selectedTier && (
        <PaymentModal
          open={isPaymentOpen}
          onOpenChange={setIsPaymentOpen}
          ticketTier={selectedTier}
        />
      )}
    </section>
  );
}