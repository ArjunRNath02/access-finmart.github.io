"use client";

import { memo } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { User } from "lucide-react";

const teamInfo = [
  { name: "Shyam", mail: "shyam@accessfinmart.com", color: "bg-green-500" },
  { name: "Sajith", mail: "sajith@accessfinmart.com", color: "bg-blue-500" },
  { name: "Sangeetha", mail: "sangeetha@accessfinmart.com", color: "bg-yellow-500" },
];

const TeamSection = memo(() => (
  <Card className="shadow-md border-none bg-white rounded-2xl">
    <CardHeader>
      <CardTitle className="text-xl font-semibold text-blue-900">Meet Our Team</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="grid sm:grid-cols-3 gap-6">
        {teamInfo.map((member) => (
          <div
            key={member.name}
            className="flex flex-col items-center bg-blue-50 rounded-xl p-5 hover:shadow-lg transition-transform"
          >
            <div className={`w-14 h-14 rounded-full ${member.color} flex items-center justify-center mb-3 shadow`}>
              <User className="w-7 h-7 text-white" />
            </div>
            <h4 className="font-semibold text-gray-900">{member.name}</h4>
            <a href={`mailto:${member.mail}`} className="text-blue-600 text-sm hover:underline mt-1">
              {member.mail}
            </a>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
));

TeamSection.displayName = "TeamSection";
export default TeamSection;
