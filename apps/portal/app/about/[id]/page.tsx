"use client";

import { CentreDesignationAssignmentDto } from "@lapsi/portal-domain/models/centre-designation-assignment";
import { DepartmentDto } from "@lapsi/portal-domain/models/department";
import { OrganizationProfileDto } from "@lapsi/portal-domain/models/organization-profile";
import { PUBLIC_API_URL } from "@lapsi/shared/config";
import { Badge } from "@lapsi/ui/components/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@lapsi/ui/components/carousel";
import { Award, Building2, Globe, Heart, Target, Users } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const carouselImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1200&h=400&fit=crop",
    alt: "संगठनको मुख्य कार्यालय",
    title: "हाम्रो मुख्य कार्यालय",
    description: "काठमाडौंमा स्थित हाम्रो आधुनिक कार्यालय भवन",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&h=400&fit=crop",
    alt: "सामुदायिक सेवा कार्यक्रम",
    title: "सामुदायिक सेवा",
    description: "समुदायमा पुर्याइने हाम्रा विभिन्न सेवा कार्यक्रमहरू",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&h=400&fit=crop",
    alt: "टोली बैठक",
    title: "हाम्रो टोली",
    description: "समर्पित पेशेवरहरूको हाम्रो अनुभवी टोली",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=1200&h=400&fit=crop",
    alt: "पुरस्कार समारोह",
    title: "उपलब्धिहरू",
    description: "समुदायिक सेवामा हाम्रो योगदानका लागि प्राप्त पुरस्कारहरू",
  },
];
const organizationStructure = [
  {
    position: "अध्यक्ष",
    positionEnglish: "Chairperson",
    name: "श्री नारायण प्रसाद खड्का",
    nameEnglish: "Mr. Narayan Prasad Khadka",
    experience: "२० वर्षको अनुभव",
    experienceEnglish: "20 years experience",
  },
  {
    position: "उपाध्यक्ष",
    positionEnglish: "Vice Chairperson",
    name: "श्रीमती सरस्वती शर्मा",
    nameEnglish: "Mrs. Saraswati Sharma",
    experience: "१५ वर्षको अनुभव",
    experienceEnglish: "15 years experience",
  },
  {
    position: "कार्यकारी निर्देशक",
    positionEnglish: "Executive Director",
    name: "श्री बिष्णु प्रसाद तामाङ",
    nameEnglish: "Mr. Bishnu Prasad Tamang",
    experience: "१२ वर्षको अनुभव",
    experienceEnglish: "12 years experience",
  },
  {
    position: "सचिव",
    positionEnglish: "Secretary",
    name: "श्री कमल बहादुर थापा",
    nameEnglish: "Mr. Kamal Bahadur Thapa",
    experience: "१० वर्षको अनुभव",
    experienceEnglish: "10 years experience",
  },
  {
    position: "कोषाध्यक्ष",
    positionEnglish: "Treasurer",
    name: "श्रीमती लक्ष्मी देवी पन्त",
    nameEnglish: "Mrs. Laxmi Devi Pant",
    experience: "८ वर्षको अनुभव",
    experienceEnglish: "8 years experience",
  },
];

export default function AboutPage() {
  const [language, setLanguage] = useState<"nepali" | "english">("nepali");
  const { id } = useParams();
  const [organizationInfo, setOrganizationInfo] =
    useState<OrganizationProfileDto | null>(null);
  const [departmentInfo, setDepartmentInfo] = useState<DepartmentDto[]>([]);
  const [designationInfo, setDesignationInfo] = useState<
    CentreDesignationAssignmentDto[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrganizationData = async (endpoint: string) => {
    try {
      const response = await fetch(
        `${PUBLIC_API_URL}/api/v1/centre-public/GetCentreById?centreId=${id}`
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch ${endpoint}`);
      }
      return response.json();
    } catch (err) {
      console.error(`Error fetching ${endpoint}:`, err);
      return null;
    }
  };

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      setError(null);

      try {
        const [organizationData, departmentData, designationData] =
          await Promise.all([
            fetchOrganizationData("GetOrganizationProfile"),
            fetchOrganizationData("GetDepartments"),
            fetchOrganizationData("GetDesignationMappings"),
          ]);

        if (organizationData) setOrganizationInfo(organizationData);
        if (departmentData) setDepartmentInfo(departmentData);
        if (designationData) setDesignationInfo(designationData);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch news data"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#121828]">
      {/* Image Carousel Section */}
      <section className="bg-white dark:bg-[#121828]">
        <div className="container mx-auto px-4 py-8">
          <Carousel className="w-full max-w-5xl mx-auto">
            <CarouselContent>
              {carouselImages.map((image) => (
                <CarouselItem key={image.id}>
                  <div className="relative aspect-[3/1] rounded-lg overflow-hidden">
                    <img
                      src={image.url}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-end">
                      <div className="p-6 text-white">
                        <h3 className="text-2xl font-bold mb-2">
                          {image.title}
                        </h3>
                        <p className="text-lg opacity-90">
                          {image.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
      </section>

      {/* Organization Info Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex justify-center items-center space-x-4 mb-6">
              <div className="w-16 h-12 bg-gradient-to-br from-[#DC143C] to-[#DC143C] relative rounded">
                <div className="absolute inset-0 border-r-8 border-r-[#003893] border-transparent"></div>
                <div className="absolute top-2 left-2 w-3 h-3 border border-white rounded-full bg-white opacity-80"></div>
                <div className="absolute bottom-2 right-2 w-2 h-2 bg-white rounded-full opacity-60"></div>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-[#DC143C] mb-2">
                  {language === "nepali"
                    ? organizationInfo?.organizationNameLocalized
                    : organizationInfo?.organizationName}
                </h1>
                <Badge
                  variant="outline"
                  className="text-sm font-bold text-[#DC143C] mb-2"
                >
                  {language === "nepali"
                    ? `स्थापना: ${organizationInfo?.establishedYear}`
                    : `Founded: ${organizationInfo?.establishedYear}`}
                </Badge>
              </div>
            </div>

            <div className="flex justify-center mb-8">
              {/* <div className="flex space-x-2 bg-white rounded-lg p-1 shadow-sm border">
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

          <div
            className="grid md:grid-cols-2 gap-8 mb-12 scroll-mt-37"
            id="mission"
          >
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-[#DC143C]">
                  <Target className="h-6 w-6" />
                  <span>
                    {language === "nepali" ? "हाम्रो लक्ष्य" : "Our Mission"}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed dark:text-gray-400">
                  {language === "nepali"
                    ? organizationInfo?.missionStatementLocalized
                    : organizationInfo?.missionStatement}
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-[#003893]">
                  <Globe className="h-6 w-6" />
                  <span>
                    {language === "nepali" ? "हाम्रो दृष्टिकोण" : "Our Vision"}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed  dark:text-gray-400">
                  {language === "nepali"
                    ? organizationInfo?.vissionStatementLocalized
                    : organizationInfo?.vissionStatement}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-lg mb-12">
            <CardContent className="p-8">
              <div className="text-center">
                <p className="text-lg text-gray-600 mb-4  dark:text-gray-400">
                  {language === "nepali"
                    ? organizationInfo?.coreObjectivesLocalized
                    : organizationInfo?.coreObjectives}
                </p>
                <div className="flex justify-center space-x-8 text-center">
                  <div>
                    <Heart className="h-8 w-8 text-[#DC143C] mx-auto mb-2" />
                    <p className="text-2xl font-bold text-[#DC143C]  dark:text-gray-400">
                      ५०००+
                    </p>
                    <p className="text-sm text-gray-600  dark:text-gray-400">
                      {language === "nepali"
                        ? "सेवा प्राप्तकर्ता"
                        : "Beneficiaries"}
                    </p>
                  </div>
                  <div>
                    <Users className="h-8 w-8 text-[#003893] mx-auto mb-2" />
                    <p className="text-2xl font-bold text-[#003893]">२५+</p>
                    <p className="text-sm text-gray-600  dark:text-gray-400">
                      {language === "nepali" ? "कर्मचारी" : "Staff Members"}
                    </p>
                  </div>
                  <div>
                    <Award className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-orange-500  dark:text-gray-400">
                      १०+
                    </p>
                    <p className="text-sm text-gray-600  dark:text-gray-400">
                      {language === "nepali" ? "पुरस्कारहरू" : "Awards"}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Organization Structure Section */}
      <section
        className="py-12 bg-white scroll-mt-24 dark:bg-[#121828]"
        id="structure "
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#DC143C]">
            {language === "nepali" ? "संगठन संरचना" : "Organization Structure"}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 ">
            {designationInfo
              // ?.sort((a, b) => a.order - b.order)
              .map((member, index) => (
                <Card
                  key={index}
                  className="shadow-lg hover:shadow-xl transition-shadow"
                >
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#DC143C] to-[#003893] rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Building2 className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-lg text-[#DC143C] ">
                      {language === "nepali"
                        ? member.designationName
                        : member.designationName}
                    </CardTitle>
                    <CardDescription className="font-medium text-gray-800  dark:text-gray-400">
                      {language === "nepali"
                        ? member.memberName
                        : member.memberName}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Badge
                      variant="secondary"
                      className="text-xs  dark:text-gray-400"
                    >
                      {language === "nepali"
                        ? member.centreName
                        : member.centreName}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section
        className="py-12 bg-gray-50 scroll-mt-24 dark:bg-[#121828]"
        id="departments"
      >
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#DC143C]">
            {language === "nepali" ? "हाम्रा विभागहरू" : "Our Departments"}
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {departmentInfo.map((dept, index) => (
              <Card
                key={index}
                className="shadow-lg hover:shadow-xl transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    {/* <div className="text-3xl">{dept.icon}</div> */}
                    <div>
                      <CardTitle className="text-xl text-[#DC143C]">
                        {language === "nepali"
                          ? dept.departmentNameLocalized
                          : dept.departmentName}
                      </CardTitle>
                      <CardDescription className="text-gray-600  dark:text-gray-400">
                        {language === "nepali"
                          ? dept.descriptionLocalized
                          : dept.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm  dark:text-gray-400">
                      <span className="font-medium text-[#003893]">
                        {language === "nepali"
                          ? "विभाग प्रमुख: "
                          : "Department Head: "}
                      </span>
                      {language === "nepali"
                        ? dept.headPositionTitleLocalized
                        : dept.headPositionTitle}
                    </p>
                    <p className="text-sm ">
                      <span className="font-medium text-[#003893]">
                        {language === "nepali" ? "सम्पर्क: " : "Contact: "}
                      </span>
                      <a
                        href={`mailto:${dept.contactEmail}`}
                        className="text-[#DC143C] hover:underline"
                      >
                        {dept.contactPhone}
                      </a>
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
