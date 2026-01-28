
"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bot, ClipboardCheck, Stethoscope, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const aiData = [
  {
    value: "ai-support",
    title: "AI-Powered Support",
    features: [
      { icon: <Bot className="h-6 w-6 text-primary"/>, text: "Sangi AI Agent for daily mindfulness & stress relief." },
      { icon: <ClipboardCheck className="h-6 w-6 text-primary"/>, text: "Saarthi AI Agent for personalized health insights & symptom tracking." },
      { icon: <CheckCircle2 className="h-6 w-6 text-primary"/>, text: "AI-driven mentor and therapy matching for tailored support." },
    ]
  },
  {
    value: "professionals",
    title: "Licensed Professionals",
    features: [
      { icon: <Stethoscope className="h-6 w-6 text-primary"/>, text: "Certified counselors offering therapy for stress, anxiety, and trauma." },
      { icon: <CheckCircle2 className="h-6 w-6 text-primary"/>, text: "Verified psychologists providing guided interventions and wellness plans." },
    ]
  },
  {
    value: "platform",
    title: "Collaborative Platform",
    features: [
      { icon: <CheckCircle2 className="h-6 w-6 text-primary"/>, text: "Integrated medication and symptom tracking." },
      { icon: <CheckCircle2 className="h-6 w-6 text-primary"/>, text: "AI-driven insights to support your treatment journey." },
    ]
  }
];

export function AI() {
  const defaultValue = "ai-support";
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <section id="ai" className="py-20 sm:py-28  bg-white w-full">
      <div className="lg:px-28 sm:px-10 mx-auto px-4">
        <div className="text-center max-w-7xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Revolutionizing Wellness Through Human & AI Guidance
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Technology meets human expertise—ensuring structured, accessible, and meaningful mental health solutions.
          </p>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full max-w-screen  mx-auto">
          
          <TabsList className="hidden md:grid w-full grid-cols-3 pb-11">
            {aiData.map(tab => (
              <TabsTrigger key={tab.value} value={tab.value} className="text-base sm:text-lg">
                {tab.title}
              </TabsTrigger>
            ))}
          </TabsList>
          
          <div className="md:hidden">
            <Select value={activeTab} onValueChange={setActiveTab}>
              <SelectTrigger className="w-full h-12 text-base">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {aiData.map(tab => (
                  <SelectItem key={tab.value} value={tab.value} className="text-base">
                    {tab.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {aiData.map(tab => (
            <TabsContent key={tab.value} value={tab.value}>
              <div className="p-6 bg-slate-50 rounded-lg mt-4 border border-gray-200 shadow-sm">
                <ul className="space-y-4">
                  {tab.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-4 text-lg">
                      <div className="flex-shrink-0 mt-1">{feature.icon}</div>
                      <span className="text-muted-foreground">{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}