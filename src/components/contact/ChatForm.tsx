"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, Send } from "lucide-react";

const ChatForm = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const whatsappLink = useMemo(() => {
    const text = encodeURIComponent(`Hello, my name is ${name}. ${message}`);
    return `https://wa.me/918606494100?text=${text}`;
  }, [name, message]);

  return (
    <Card className="backdrop-blur-md bg-white/80 shadow-lg border-0 rounded-2xl">
      <CardContent className="p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-green-600" />
          Chat with Us on WhatsApp
        </h2>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none bg-white"
          />
          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none bg-white"
          />
          <Button asChild className="bg-green-600 hover:bg-green-700 text-white w-full sm:w-auto px-8 py-2 rounded-xl">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Send className="w-5 h-5 mr-2" /> Send via WhatsApp
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChatForm;
