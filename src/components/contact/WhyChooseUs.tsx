"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Users, Shield, Award } from "lucide-react";

const WhyChooseUs = () => (
  <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl shadow-md border-0">
    <CardContent className="p-8 space-y-4">
      <h2 className="text-xl font-bold mb-4">Why Choose Us?</h2>
      {[
        { icon: Users, text: "500+ Satisfied Clients" },
        { icon: Shield, text: "98% Loan Approval Rate" },
        { icon: Award, text: "Certified Expert Team" },
      ].map((item, i) => (
        <div key={i} className="flex items-center gap-3 opacity-95 hover:opacity-100 transition">
          <item.icon className="w-5 h-5" /> {item.text}
        </div>
      ))}
    </CardContent>
  </Card>
);

export default WhyChooseUs;
