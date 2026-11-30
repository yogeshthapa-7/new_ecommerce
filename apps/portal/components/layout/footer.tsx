"use client";

import { Button } from "@lapsi/ui/components/button";
import { Input } from "@lapsi/ui/components/input";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const nepaliYear = currentYear + 56.7; // Approximate conversion to Nepali calendar

  const quickLinks = [
    { name: "हाम्रो बारेमा", nameEn: "About Us", href: "/about" },
    { name: "सम्पर्क", nameEn: "Contact", href: "/contact" },
    { name: "गोपनीयता नीति", nameEn: "Privacy Policy", href: "/privacy" },
    { name: "सर्तहरू", nameEn: "Terms", href: "/terms" },
    { name: "विज्ञापन", nameEn: "Advertisement", href: "/advertisement" },
    { name: "जागिर", nameEn: "Careers", href: "/careers" },
  ];

  const categories = [
    { name: "राजनीति", nameEn: "Politics", href: "/politics" },
    { name: "खेलकुद", nameEn: "Sports", href: "/sports" },
    { name: "मनोरञ्जन", nameEn: "Entertainment", href: "/entertainment" },
    { name: "प्रविधि", nameEn: "Technology", href: "/technology" },
    { name: "व्यापार", nameEn: "Business", href: "/business" },
    { name: "विकास", nameEn: "Business", href: "/business" },
    { name: "स्वास्थ्य", nameEn: "Health", href: "/health" },
  ];

  const regions = [
    { name: "काठमाडौं", nameEn: "Kathmandu", href: "/kathmandu" },
    { name: "पोखरा", nameEn: "Pokhara", href: "/pokhara" },
    { name: "चितवन", nameEn: "Chitwan", href: "/chitwan" },
    { name: "भैरहवा", nameEn: "Bhairahawa", href: "/bhairahawa" },
    { name: "धरान", nameEn: "Dharan", href: "/dharan" },
    { name: "नेपालगञ्ज", nameEn: "Nepalgunj", href: "/nepalgunj" },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#003893] to-[#001f5c] dark:from-gray-900 dark:to-gray-950 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-blue-600 dark:border-gray-700">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-xl font-bold mb-2">समाचार सूचना सेवा</h3>
            <p className="text-blue-200 dark:text-gray-300 mb-4">
              दैनिक समाचार र अपडेटको लागि सब्सक्राइब गर्नुहोस्
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="आफ्नो इमेल ठेगाना..."
                className="bg-white/10 dark:bg-gray-800/50 border-white/20 dark:border-gray-600 text-white placeholder:text-blue-200 dark:placeholder:text-gray-400"
              />
              <Button className="bg-[#DC143C] hover:bg-[#DC143C]/90 text-white px-6">
                सब्सक्राइब
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="w-8 h-6 bg-gradient-to-br from-[#DC143C] to-[#DC143C] relative">
                  <div className="absolute inset-0 border-r-6 border-r-white border-transparent"></div>
                  <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 border border-white rounded-full bg-white opacity-80"></div>
                </div>
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">अभियान</h2>
                <span className="text-xs text-blue-200 dark:text-gray-400">
                  ABHIYAN NEWS
                </span>
              </div>
            </div>
            <p className="text-blue-200 dark:text-gray-300 text-sm mb-4 leading-relaxed">
              नेपालको प्रमुख अनलाइन समाचार पोर्टल। निष्पक्ष, भरपर्दो र तत्काल
              समाचारको लागि हाम्रो साथमा रहनुहोस्।
            </p>
            <div className="flex space-x-3">
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="sm"
                  variant="outline"
                  className="border-gray-300 text-gray-800  hover:bg-white/10 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700/50"
                >
                  <Facebook className="h-4 w-4" />
                </Button>
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="sm"
                  variant="outline"
                  className="border-gray-300 text-gray-800  hover:bg-white/10 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700/50"
                >
                  <Twitter className="h-4 w-4" />
                </Button>
              </Link>
              <Link
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="sm"
                  variant="outline"
                  className="border-gray-300 text-gray-800  hover:bg-white/10 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700/50"
                >
                  <Youtube className="h-4 w-4" />
                </Button>
              </Link>
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="sm"
                  variant="outline"
                  className="border-gray-300 text-gray-800  hover:bg-white/10 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700/50"
                >
                  <Instagram className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">
              द्रुत लिङ्कहरू
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-blue-200 dark:text-gray-300 hover:text-white dark:hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">
              समाचार विभागहरू
            </h3>
            <ul className="space-y-2">
              {categories.map((category, index) => (
                <li key={index}>
                  <a
                    href={category.href}
                    className="text-blue-200 dark:text-gray-300 hover:text-white dark:hover:text-white text-sm transition-colors"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Regions */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">
              सम्पर्क जानकारी
            </h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-2 text-blue-200 dark:text-gray-300 text-sm">
                <MapPin className="h-4 w-4" />
                <span>काठमाडौं, नेपाल</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200 dark:text-gray-300 text-sm">
                <Phone className="h-4 w-4" />
                <span>+977-1-XXXXXXX</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200 dark:text-gray-300 text-sm">
                <Mail className="h-4 w-4" />
                <span>info@abhiyan.news</span>
              </div>
            </div>

            <h4 className="font-medium mb-2 text-white">
              क्षेत्रीय कार्यालयहरू
            </h4>
            <ul className="grid grid-cols-2 gap-1">
              {regions.slice(0, 4).map((region, index) => (
                <li key={index}>
                  <a
                    href={region.href}
                    className="text-blue-200 dark:text-gray-300 hover:text-white dark:hover:text-white text-xs transition-colors"
                  >
                    {region.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-blue-600 dark:border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-blue-200 dark:text-gray-300 text-sm">
                © {Math.floor(nepaliYear)} अभियान न्यूज | सबै अधिकार सुरक्षित
              </p>
              <p className="text-blue-300 dark:text-gray-400 text-xs mt-1">
                © {currentYear} Abhiyan News | All Rights Reserved
              </p>
            </div>

            <div className="flex items-center space-x-1 text-xs text-blue-200 dark:text-gray-400">
              <div>
                <p>
                  powered by{" "}
                  <Link
                    href="https://himalayankasturi.com.np"
                    className="hover:text-white dark:hover:text-white  hover:underline"
                  >
                    <span>Himalayan Kasturi</span>
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
