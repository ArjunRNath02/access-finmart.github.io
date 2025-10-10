"use client";

import { memo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
  { icon: Phone, title: "Phone", details: ["+91 9946764100", "+91 8606494100"] },
  { icon: Mail, title: "Email", details: ["sales@accessfinmart.com", "shyam@accessfinmart.com", "hari@accessfinmart.com"] },
  { icon: Clock, title: "Working Hours", details: ["Mon–Sat: 9 AM – 6 PM", "Sun: 10 AM – 4 PM"] },
];

const ContactInfo = memo(() => (
  <Card className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-md border-0">
    <CardContent className="p-8 space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Contact Information</h2>
      {contactInfo.map((info, i) => (
        <div key={i} className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
            <info.icon className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{info.title}</h4>
            {info.details.map((d, idx) => (
              <p key={idx} className="text-sm text-gray-600">{d}</p>
            ))}
          </div>
        </div>
      ))}
    </CardContent>
  </Card>
));

ContactInfo.displayName = "ContactInfo";
export default ContactInfo;
