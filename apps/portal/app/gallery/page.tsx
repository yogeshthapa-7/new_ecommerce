"use client";

import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Card, CardContent } from "@lapsi/ui/components/card";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@lapsi/ui/components/dialog";
import { Input } from "@lapsi/ui/components/input";
import {
  Calendar,
  Camera,
  Filter,
  MapPin,
  Search,
  User,
  X,
  ZoomIn,
} from "lucide-react";
import { useEffect, useState } from "react";

interface Photo {
  id: number;
  title: string;
  titleNepali: string;
  src: string;
  alt: string;
  description: string;
  descriptionLocalized: string;
  photographer: string;
  photographerNepali: string;
  date: string;
  dateNepali: string;
  location: string;
  locationNepali: string;
  tags: string[];
  tagsNepali: string[];
  category: string;
  categoryNepali: string;
}

const photoData: Photo[] = [
  {
    id: 1,
    title: "Community Service Program",
    titleNepali: "सामुदायिक सेवा कार्यक्रम",
    src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop",
    alt: "Community service volunteers",
    description:
      "Volunteers working together in our community outreach program",
    descriptionLocalized:
      "हाम्रो सामुदायिक सेवा कार्यक्रममा सँगै काम गर्ने स्वयंसेवकहरू",
    photographer: "Ram Shrestha",
    photographerNepali: "राम श्रेष्ठ",
    date: "2024-01-15",
    dateNepali: "२०८० पुष ३१",
    location: "Kathmandu",
    locationNepali: "काठमाडौं",
    tags: ["community", "volunteers", "service"],
    tagsNepali: ["समुदाय", "स्वयंसेवक", "सेवा"],
    category: "Community",
    categoryNepali: "समुदाय",
  },
  {
    id: 2,
    title: "Educational Workshop",
    titleNepali: "शैक्षिक कार्यशाला",
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=600&fit=crop",
    alt: "Students in classroom",
    description: "Interactive learning session with local students",
    descriptionLocalized: "स्थानीय विद्यार्थीहरूसँग अन्तरक्रियात्मक सिकाइ सत्र",
    photographer: "Sita Poudel",
    photographerNepali: "सीता पौडेल",
    date: "2024-02-20",
    dateNepali: "२०८० फाल्गुण ८",
    location: "Pokhara",
    locationNepali: "पोखरा",
    tags: ["education", "students", "workshop"],
    tagsNepali: ["शिक्षा", "विद्यार्थी", "कार्यशाला"],
    category: "Education",
    categoryNepali: "शिक्षा",
  },
  {
    id: 3,
    title: "Health Camp",
    titleNepali: "स्वास्थ्य शिविर",
    src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop",
    alt: "Medical checkup",
    description: "Free health checkup camp in rural areas",
    descriptionLocalized: "ग्रामीण क्षेत्रमा निःशुल्क स्वास्थ्य जाँच शिविर",
    photographer: "Dr. Hari Tamang",
    photographerNepali: "डा. हरि तामाङ",
    date: "2024-03-10",
    dateNepali: "२०८० फाल्गुण २६",
    location: "Chitwan",
    locationNepali: "चितवन",
    tags: ["health", "medical", "rural"],
    tagsNepali: ["स्वास्थ्य", "चिकित्सा", "ग्रामीण"],
    category: "Health",
    categoryNepali: "स्वास्थ्य",
  },
  {
    id: 4,
    title: "Women Empowerment Seminar",
    titleNepali: "महिला सशक्तिकरण गोष्ठी",
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=600&fit=crop",
    alt: "Women's empowerment event",
    description: "Seminar on women's rights and empowerment",
    descriptionLocalized: "महिला अधिकार र सशक्तिकरणमा गोष्ठी",
    photographer: "Maya Gurung",
    photographerNepali: "माया गुरुङ",
    date: "2024-03-25",
    dateNepali: "२०८० चैत्र १२",
    location: "Lalitpur",
    locationNepali: "ललितपुर",
    tags: ["women", "empowerment", "rights"],
    tagsNepali: ["महिला", "सशक्तिकरण", "अधिकार"],
    category: "Social",
    categoryNepali: "सामाजिक",
  },
  {
    id: 5,
    title: "Tree Plantation Drive",
    titleNepali: "वृक्षारोपण अभियान",
    src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop",
    alt: "Tree plantation",
    description: "Environmental conservation through tree plantation",
    descriptionLocalized: "वृक्षारोपणमार्फत वातावरण संरक्षण",
    photographer: "Binod Thapa",
    photographerNepali: "विनोद थापा",
    date: "2024-04-05",
    dateNepali: "२०८० चैत्र २३",
    location: "Bhaktapur",
    locationNepali: "भक्तपुर",
    tags: ["environment", "trees", "conservation"],
    tagsNepali: ["वातावरण", "रुख", "संरक्षण"],
    category: "Environment",
    categoryNepali: "वातावरण",
  },
  {
    id: 6,
    title: "Cultural Festival",
    titleNepali: "सांस्कृतिक महोत्सव",
    src: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop",
    alt: "Cultural performance",
    description: "Traditional dance and music festival",
    descriptionLocalized: "परम्परागत नृत्य र संगीत महोत्सव",
    photographer: "Kiran Lama",
    photographerNepali: "किरण लामा",
    date: "2024-04-20",
    dateNepali: "२०८१ बैशाख ८",
    location: "Patan",
    locationNepali: "पाटन",
    tags: ["culture", "festival", "traditional"],
    tagsNepali: ["संस्कृति", "महोत्सव", "परम्परागत"],
    category: "Cultural",
    categoryNepali: "सांस्कृतिक",
  },
  {
    id: 7,
    title: "Youth Leadership Training",
    titleNepali: "युवा नेतृत्व प्रशिक्षण",
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
    alt: "Youth training session",
    description: "Leadership development program for young people",
    descriptionLocalized: "युवाहरूका लागि नेतृत्व विकास कार्यक्रम",
    photographer: "Anita Shah",
    photographerNepali: "अनिता शाह",
    date: "2024-05-10",
    dateNepali: "२०८१ बैशाख २७",
    location: "Biratnagar",
    locationNepali: "विराटनगर",
    tags: ["youth", "leadership", "training"],
    tagsNepali: ["युवा", "नेतृत्व", "प्रशिक्षण"],
    category: "Youth",
    categoryNepali: "युवा",
  },
  {
    id: 8,
    title: "Annual Conference",
    titleNepali: "वार्षिक सम्मेलन",
    src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&h=600&fit=crop",
    alt: "Conference hall",
    description: "Annual stakeholders conference and networking event",
    descriptionLocalized: "वार्षिक सरोकारवाला सम्मेलन र सञ्जाल कार्यक्रम",
    photographer: "Rajesh Maharjan",
    photographerNepali: "राजेश महर्जन",
    date: "2024-06-15",
    dateNepali: "२०८१ असार ३२",
    location: "Kathmandu",
    locationNepali: "काठमाडौं",
    tags: ["conference", "networking", "stakeholders"],
    tagsNepali: ["सम्मेलन", "सञ्जाल", "सरोकारवाला"],
    category: "Events",
    categoryNepali: "कार्यक्रम",
  },
];

const categories = [
  { value: "all", label: "सबै", labelEn: "All" },
  { value: "Community", label: "समुदाय", labelEn: "Community" },
  { value: "Education", label: "शिक्षा", labelEn: "Education" },
  { value: "Health", label: "स्वास्थ्य", labelEn: "Health" },
  { value: "Social", label: "सामाजिक", labelEn: "Social" },
  { value: "Environment", label: "वातावरण", labelEn: "Environment" },
  { value: "Cultural", label: "सांस्कृतिक", labelEn: "Cultural" },
  { value: "Youth", label: "युवा", labelEn: "Youth" },
  { value: "Events", label: "कार्यक्रम", labelEn: "Events" },
];

export default function GalleryPage() {
  const [language, setLanguage] = useState<"nepali" | "english">("nepali");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredPhotos, setFilteredPhotos] = useState<Photo[]>(photoData);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  useEffect(() => {
    let filtered = photoData;

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (photo) => photo.category === selectedCategory
      );
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (photo) =>
          photo.title.toLowerCase().includes(query) ||
          photo.titleNepali.includes(query) ||
          photo.tags.some((tag) => tag.toLowerCase().includes(query)) ||
          photo.tagsNepali.some((tag) => tag.includes(query)) ||
          photo.photographer.toLowerCase().includes(query) ||
          photo.photographerNepali.includes(query)
      );
    }

    setFilteredPhotos(filtered);
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#121827]">
      {/* Header Section */}
      <section className="bg-white border-b dark:bg-[#121827]">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <div className="flex justify-center items-center space-x-3 mb-4">
              <Camera className="h-8 w-8 text-[#DC143C]" />
              <h1 className="text-4xl font-bold text-[#DC143C]">
                {language === "nepali" ? "फोटो ग्यालेरी" : "Photo Gallery"}
              </h1>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === "nepali"
                ? "हाम्रा गतिविधिहरू र कार्यक्रमहरूका तस्बिरहरूको संग्रह"
                : "A collection of photos from our activities and programs"}
            </p>

            {/* Language Toggle */}
            <div className="flex justify-center mt-6">
              {/* <div className="flex space-x-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setLanguage("nepali")}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    language === "nepali"
                      ? "bg-[#DC143C] text-white"
                      : "text-gray-600 hover:text-[#DC143C]"
                  }`}
                >
                  नेपाली
                </button>
                <button
                  onClick={() => setLanguage("english")}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    language === "english"
                      ? "bg-[#DC143C] text-white"
                      : "text-gray-600 hover:text-[#DC143C]"
                  }`}
                >
                  English
                </button>
              </div> */}
            </div>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="search"
                  placeholder={
                    language === "nepali"
                      ? "तस्बिर खोज्नुहोस्..."
                      : "Search photos..."
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 h-12 border-gray-300 focus:border-[#DC143C] focus:ring-[#DC143C]"
                />
              </div>

              {/* Clear Search */}
              {searchQuery && (
                <Button
                  variant="outline"
                  onClick={() => setSearchQuery("")}
                  className="h-12 px-4"
                >
                  <X className="h-4 w-4 mr-2" />
                  {language === "nepali" ? "खाली गर्नुहोस्" : "Clear"}
                </Button>
              )}
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 mb-8">
              <Filter className="h-5 w-5 text-gray-600 mt-2 mr-2" />
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={
                    selectedCategory === category.value ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => setSelectedCategory(category.value)}
                  className={
                    selectedCategory === category.value
                      ? "bg-[#DC143C] hover:bg-[#DC143C]/90"
                      : "hover:border-[#DC143C] hover:text-[#DC143C]"
                  }
                >
                  {language === "nepali" ? category.label : category.labelEn}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {filteredPhotos.length === 0 ? (
            <div className="text-center py-12">
              <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                {language === "nepali"
                  ? "कुनै तस्बिर भेटिएन"
                  : "No photos found"}
              </h3>
              <p className="text-gray-500">
                {language === "nepali"
                  ? "फिल्टर परिवर्तन गर्नुहोस् वा फरक खोजी प्रयास गर्नुहोस्"
                  : "Try changing filters or search terms"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPhotos.map((photo) => (
                <Dialog key={photo.id}>
                  <DialogTrigger asChild>
                    <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <CardContent className="p-0">
                        <div className="relative aspect-square overflow-hidden rounded-t-lg">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                            <ZoomIn className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          </div>
                          <div className="absolute top-3 right-3">
                            <Badge variant="secondary" className="bg-white/90">
                              {language === "nepali"
                                ? photo.categoryNepali
                                : photo.category}
                            </Badge>
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                            {language === "nepali"
                              ? photo.titleNepali
                              : photo.title}
                          </h3>
                          <div className="flex items-center text-sm text-gray-500 mb-2">
                            <Calendar className="h-4 w-4 mr-1" />
                            {language === "nepali"
                              ? photo.dateNepali
                              : new Date(photo.date).toLocaleDateString()}
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {(language === "nepali"
                              ? photo.tagsNepali
                              : photo.tags
                            )
                              .slice(0, 3)
                              .map((tag, index) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {tag}
                                </Badge>
                              ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </DialogTrigger>

                  {/* Zoom Modal */}
                  <DialogContent className="max-w-5xl w-full p-0 bg-transparent border-0">
                    <div className="bg-white rounded-lg overflow-hidden">
                      <div className="relative">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="w-full h-auto max-h-[70vh] object-contain"
                        />
                      </div>
                      <div className="p-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h2 className="text-2xl font-bold text-[#DC143C] mb-3">
                              {language === "nepali"
                                ? photo.titleNepali
                                : photo.title}
                            </h2>
                            <p className="text-gray-700 mb-4">
                              {language === "nepali"
                                ? photo.descriptionLocalized
                                : photo.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {(language === "nepali"
                                ? photo.tagsNepali
                                : photo.tags
                              ).map((tag, index) => (
                                <Badge key={index} variant="outline">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center text-sm text-gray-600">
                              <User className="h-4 w-4 mr-2 text-[#DC143C]" />
                              <span className="font-medium">
                                {language === "nepali"
                                  ? "फोटोग्राफर: "
                                  : "Photographer: "}
                              </span>
                              {language === "nepali"
                                ? photo.photographerNepali
                                : photo.photographer}
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Calendar className="h-4 w-4 mr-2 text-[#DC143C]" />
                              <span className="font-medium">
                                {language === "nepali" ? "मिति: " : "Date: "}
                              </span>
                              {language === "nepali"
                                ? photo.dateNepali
                                : new Date(photo.date).toLocaleDateString()}
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <MapPin className="h-4 w-4 mr-2 text-[#DC143C]" />
                              <span className="font-medium">
                                {language === "nepali"
                                  ? "स्थान: "
                                  : "Location: "}
                              </span>
                              {language === "nepali"
                                ? photo.locationNepali
                                : photo.location}
                            </div>
                            <div className="pt-2">
                              <Badge className="bg-[#DC143C]">
                                {language === "nepali"
                                  ? photo.categoryNepali
                                  : photo.category}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
