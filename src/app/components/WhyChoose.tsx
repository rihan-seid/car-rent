"use client";
import React from "react";
import Image from "next/image";

interface CardProps {
  icon: string;
  title: string;
  description: string;
  hasAccent?: boolean;
}

const Card = ({ icon, title, description, hasAccent = false }: CardProps) => (
  <div className={`bg-white rounded-xl p-6 shadow-sm relative ${hasAccent ? 'border-l-4 border-[#FF5757]' : ''}`}>
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 flex-shrink-0">
        <Image 
          src={icon} 
          alt={title}
          width={24}
          height={24}
          className="w-6 h-6"
        />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-lg mb-3 text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  </div>
);

export default function WhyChoose() {
  const features = [
    {
      icon: "/Icon-2.png",
      title: "Quality & Variety",
      description: "Discover our diverse range of meticulously maintained vehicles, ensuring you always drive in style. From sleek sedans to rugged SUVs, our fleet offers the perfect ride for every occasion. We meticulously maintain each vehicle to the highest standards, ensuring not just style but also performance and reliability on your journey."
    },
    {
      icon: "/Icon.png",
      title: "Affordable Rates",
      description: "We believe that luxury travel should be accessible to all. We offer competitive prices without hidden fees, giving you the freedom to experience the comfort and style of our premium vehicles without breaking the bank. We're committed to providing affordable luxury for your travels.",
      hasAccent: true
    },
    {
      icon: "/Icon-3.png",
      title: "Easy Booking",
      description: "Reserving your dream car is a breeze with Go Rentz. Our user-friendly online platform and mobile app make the booking process straightforward and efficient. In just a few clicks, you can secure your choice of vehicle and hit the road, ensuring a seamless and hassle-free experience from start to finish."
    },
    {
      icon: "/Icon-4.png",
      title: "Customer Satisfaction", 
      description: "Our loyal customers trust Go Rentz for the excellence of our service and the exquisite selection in our fleet. From the moment you book to the final mile of your journey, we are dedicated to providing top-notch service. We pride ourselves on our responsive customer support, available 24/7 to assist you. Your satisfaction is our ultimate reward."
    }
  ];

  return (
    <section className="px-8 md:px-20 py-20 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              hasAccent={feature.hasAccent}
            />
          ))}
        </div>
      </div>
    </section>
  );
}