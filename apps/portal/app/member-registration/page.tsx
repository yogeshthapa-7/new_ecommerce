"use client";

import { Button } from "@lapsi/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
// Enhanced FormElement handles all input types internally
import {
  EducationLevel,
  Gender,
} from "@lapsi/portal-domain/models/individual-member";
import { CreateMemberDto } from "@lapsi/portal-domain/models/member";
import { OrganizationType } from "@lapsi/portal-domain/models/organization-member";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { Form, FormElement } from "@lapsi/ui/blocks/form/form-extended";
import { Tabs, TabsList, TabsTrigger } from "@lapsi/ui/components/tabs";
import { Building2, User, Users } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

// Type definition for District
interface DistrictDto {
  id: number;
  districtName: string;
  nameLocalized?: string;
}

export default function MemberRegistrationPage() {
  const [memberType, setMemberType] = useState<"INDIVIDUAL" | "ORGANIZATION">(
    "INDIVIDUAL"
  );
  // Password visibility is handled internally by FormElement.Password
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [districts, setDistricts] = useState<DistrictDto[]>([]);

  // API hooks
  const { apiService: memberApiService } = useApiService(
    "public/organization/MemberRegistration"
  );
  const { apiService: districtApiService } = useApiService(
    "public/organization/GetDistrictList"
  );

  // Fetch districts on component mount
  useEffect(() => {
    const fetchDistricts = async () => {
      try {
        // Use GET request to fetch districts
        const response = await districtApiService.getPaginatedList<DistrictDto>(
          {
            page: 1,
            pageSize: 100, // Get all districts
          }
        );
        setDistricts(response.data || []);
      } catch (error) {
        console.error("Error fetching districts:", error);
        toast.error("जिल्लाहरू लोड गर्न सकिएन / Failed to load districts");
      }
    };

    fetchDistricts();
  }, []);

  const form = useForm<CreateMemberDto>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      districtId: 0,
      address: "",
      contactNumber: "",
      termsAccepted: false,
      newsLetterSubscription: false,
    } as CreateMemberDto,
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      // Prepare data for API submission
      // const memberData = {
      //   ...data,
      //   memberId:0,
      //   // Convert districtId to number if it's a string
      //   districtId: parseInt(data.districtId) || 9,
      //   // Ensure boolean values are properly set
      //   newsletterSubscription: data.newsletterSubscription || false,
      //   termsAccepted: data.termsAccepted || false,
      // };
      // Map flat form data to nested structure expected by API
      const memberData: CreateMemberDto = {
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
        districtId: data.districtId,
        address: data.address,
        contactNumber: data.contactNumber,
        termsAccepted: data.termsAccepted ?? false,
        newsLetterSubscription: data.newsLetterSubscription ?? false,
        individualMember:
          memberType === "INDIVIDUAL"
            ? {
                fullName: data.fullName,
                fullNameLocalized: data.fullNameLocalized,
                gender: data.gender,
                dateOfBirth: data.dateOfBirth,
                citizenshipNumber: data.citizenshipNumber,
                profession: data.profession,
                educationLevel: data.educationLevel,
                emergencyContact: data.emergencyContact,
                profilePicture: data.profilePicture,
              }
            : undefined,
        organizationMember:
          memberType === "ORGANIZATION"
            ? {
                organizationName: data.organizationName,
                organizationNameLocalized: data.organizationNameLocalized,
                organizationType: data.organizationType,
                registrationNumber: data.registrationNumber,
                panVatNumber: data.panVatNumber,
                establishmentDate: data.establishmentDate,
                websiteUrl: data.websiteUrl,
                organizationEmail: data.organizationEmail,
                contactPersonName: data.contactPersonName,
                contactPersonNameLocalized: data.contactPersonNameLocalized,
                contactPersonDesignation: data.contactPersonDesignation,
                landlineNumber: data.landlineNumber,
                organizationLogo: data.organizationLogo,
                licenseDocumentation: data.licenseDocumentation,
                organizationDescription: data.organizationDescription,
                organizationDescriptionLocalized:
                  data.organizationDescriptionLocalized,
              }
            : undefined,
      };
      // Call the Member API to create new member
      const response = await memberApiService.create(memberData);

      console.log("Registration successful:", response);

      toast.success(
        memberType === "INDIVIDUAL"
          ? "व्यक्तिगत सदस्यता सफलतापूर्वक दर्ता भयो! / Individual registration successful!"
          : "संस्थागत सदस्यता सफलतापूर्वक दर्ता भयो! / Organization registration successful!"
      );

      //Reset form after successful submission
      form.reset();
    } catch (error: any) {
      console.error("Registration error:", error);

      // Handle specific API errors
      if (error.response?.status === 400) {
        const errorData = error.response?.data;
        if (errorData?.errors) {
          // Handle validation errors
          Object.entries(errorData.errors).forEach(
            ([field, messages]: [string, any]) => {
              if (Array.isArray(messages) && messages.length > 0) {
                toast.error(`${field}: ${messages[0]}`);
              }
            }
          );
        } else if (errorData?.message) {
          toast.error(errorData.message);
        } else {
          toast.error(
            "दर्ता गर्दा समस्या भयो। कृपया सबै फिल्डहरू जाँच गर्नुहोस् / Registration failed. Please check all fields."
          );
        }
      } else if (error.response?.status === 409) {
        toast.error(
          "यो इमेल वा सम्पर्क नम्बर पहिले नै दर्ता छ / This email or contact number is already registered."
        );
      } else {
        toast.error(
          "दर्ता गर्दा समस्या भयो। कृपया फेरि प्रयास गर्नुहोस् / Registration failed. Please try again."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMemberTypeChange = (type: "INDIVIDUAL" | "ORGANIZATION") => {
    setMemberType(type);
    // Reset form when switching types to avoid validation conflicts
    form.reset();
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2 dark:text-gray-300">
          सदस्यता दर्ता
        </h1>
        <p className="text-xl text-gray-600  dark:text-gray-400">
          Member Registration
        </p>
        <p className="text-sm text-gray-500 mt-2  dark:text-gray-400">
          अभियान न्यूज पोर्टलमा तपाईँलाई स्वागत छ
        </p>
      </div>

      {/* Member Type Selection */}
      <Card className="mb-6 border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-red-600" />
            सदस्यता प्रकार चयन गर्नुहोस्
          </CardTitle>
          <CardDescription>Choose your membership type</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs
            value={memberType}
            onValueChange={handleMemberTypeChange as any}
          >
            <TabsList className="grid w-full grid-cols-2 h-12">
              <TabsTrigger
                value="INDIVIDUAL"
                className="flex items-center gap-2 "
              >
                <User className="h-4 w-4" />
                व्यक्तिगत सदस्य
              </TabsTrigger>
              <TabsTrigger
                value="ORGANIZATION"
                className="flex items-center gap-2 "
              >
                <Building2 className="h-4 w-4" />
                संस्थागत सदस्य
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      {/* Registration Form */}
      <Card className="border-2 pt-0">
        <CardHeader className="bg-gradient-to-r from-red-600 to-blue-600 text-white rounded-t-lg py-5">
          <CardTitle className="flex items-center gap-2">
            {memberType === "INDIVIDUAL" ? (
              <User className="h-5 w-5" />
            ) : (
              <Building2 className="h-5 w-5" />
            )}
            {memberType === "INDIVIDUAL"
              ? "व्यक्तिगत सदस्यता फारम"
              : "संस्थागत सदस्यता फारम"}
          </CardTitle>
          <CardDescription className="text-red-100">
            {memberType === "INDIVIDUAL"
              ? "Individual Registration Form"
              : "Organization Registration Form"}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {memberType === "INDIVIDUAL" ? (
                // Individual Form Fields
                <div className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-1 h-6 bg-gradient-to-b from-red-500 to-blue-500 rounded-full"></div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 leading-none  dark:text-gray-300 व्यक्तिगत ">
                          व्यक्तिगत विवरण
                        </h3>
                        <p className="text-sm text-gray-500 mt-0.5  dark:text-gray-400">
                          Personal Information
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormElement.Text
                        name="fullName"
                        label="पूरा नाम (English)"
                        placeholder="Enter your full name"
                        maxLength={100}
                        required
                      />

                      <FormElement.Text
                        name="fullNameLocalized"
                        label="पूरा नाम (नेपाली)"
                        placeholder="तपाईंको पूरा नाम लेख्नुहोस्"
                        maxLength={100}
                        required
                      />

                      <FormElement.Select
                        name="gender"
                        label="लिंग / Gender"
                        placeholder="Select gender"
                        options={[
                          { label: "पुरुष / Male", value: Gender.MALE },
                          { label: "महिला / Female", value: Gender.FEMALE },
                          { label: "अन्य / Other", value: Gender.OTHER },
                        ]}
                        required
                      />

                      <FormElement.Date
                        name="dateOfBirth"
                        label="जन्म मिति / Date of Birth"
                        required
                      />

                      <FormElement.Text
                        name="citizenshipNumber"
                        label="नागरिकता नम्बर / Citizenship Number"
                        placeholder="Enter citizenship number"
                        maxLength={20}
                        required
                      />

                      <FormElement.Text
                        name="profession"
                        label="पेशा / Profession"
                        placeholder="Enter your profession"
                        maxLength={100}
                        required
                      />

                      <FormElement.Select
                        name="educationLevel"
                        label="शिक्षाको स्तर / Education Level"
                        placeholder="Select education level"
                        options={[
                          {
                            label: "SLC भन्दा तल",
                            value: EducationLevel.BELOW_SLC,
                          },
                          { label: "SLC/SEE", value: EducationLevel.SLC_SEE },
                          { label: "+2", value: EducationLevel.PLUS_TWO },
                          { label: "स्नातक", value: EducationLevel.BACHELORS },
                          {
                            label: "स्नातकोत्तर",
                            value: EducationLevel.MASTERS,
                          },
                          {
                            label: "विद्यावारिधि",
                            value: EducationLevel.DOCTORATE,
                          },
                        ]}
                      />

                      <FormElement.Text
                        name="emergencyContact"
                        label="आपत्कालीन सम्पर्क / Emergency Contact"
                        placeholder="Emergency contact number"
                        maxLength={15}
                        required
                      />
                    </div>
                  </div>

                  {/* Profile Picture Upload */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-1 h-6 bg-gradient-to-b from-red-500 to-blue-500 rounded-full"></div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 leading-none dark:text-gray-300">
                          प्रोफाइल तस्विर
                        </h3>
                        <p className="text-sm text-gray-500 mt-0.5 dark:text-gray-400">
                          Profile Picture
                        </p>
                      </div>
                    </div>
                    {/* <ProfilePictureUpload
                      memberType="INDIVIDUAL"
                      name={"profilePicture"}
                      onImageUpload={(imageId) => {
                        // Handle profile picture upload
                        console.log("Profile picture uploaded:", imageId);
                      }}
                      currentImage={undefined}
                    /> */}
                    <FormElement.File
                      name="profilePicture"
                      label="Profile Picture"
                      accept="image/*"
                    />
                  </div>
                </div>
              ) : (
                // Organization Form Fields
                <div className="space-y-6">
                  {/* Organization Information */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-1 h-6 bg-gradient-to-b from-red-500 to-blue-500 rounded-full"></div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 leading-none dark:text-gray-300">
                          संस्था विवरण
                        </h3>
                        <p className="text-sm text-gray-500 mt-0.5 dark:text-gray-400">
                          Organization Information
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormElement.Text
                        name="organizationName"
                        label="संस्थाको नाम (English)"
                        placeholder="Enter organization name"
                        maxLength={200}
                        required
                      />

                      <FormElement.Text
                        name="organizationNameLocalized"
                        label="संस्थाको नाम (नेपाली)"
                        placeholder="संस्थाको नाम लेख्नुहोस्"
                        maxLength={200}
                        required
                      />

                      <FormElement.Select
                        name="organizationType"
                        label="संस्था प्रकार / Organization Type"
                        placeholder="Select organization type"
                        options={[
                          {
                            label: "मिडिया हाउस",
                            value: OrganizationType.MEDIA_HOUSE,
                          },
                          {
                            label: "गैर सरकारी संस्था",
                            value: OrganizationType.NGO,
                          },
                          {
                            label: "अन्तराष्ट्रिय गैर सरकारी संस्था",
                            value: OrganizationType.INGO,
                          },
                          {
                            label: "सरकारी",
                            value: OrganizationType.GOVERNMENT,
                          },
                          {
                            label: "कर्पोरेट",
                            value: OrganizationType.CORPORATE,
                          },
                          {
                            label: "शैक्षिक",
                            value: OrganizationType.EDUCATIONAL,
                          },
                          {
                            label: "धार्मिक",
                            value: OrganizationType.RELIGIOUS,
                          },
                          {
                            label: "सहकारी",
                            value: OrganizationType.COOPERATIVE,
                          },
                          { label: "अन्य", value: OrganizationType.OTHER },
                        ]}
                        required
                      />

                      <FormElement.Text
                        name="registrationNumber"
                        label="दर्ता नम्बर / Registration Number"
                        placeholder="Enter registration number"
                        maxLength={50}
                        required
                      />

                      <FormElement.Text
                        name="panVatNumber"
                        label="PAN/VAT नम्बर"
                        placeholder="Enter PAN/VAT number"
                        maxLength={20}
                        required
                      />

                      <FormElement.Date
                        name="establishmentDate"
                        label="स्थापना मिति / Establishment Date"
                        required
                      />

                      <FormElement.Text
                        name="websiteUrl"
                        label="वेबसाइट / Website"
                        placeholder="https://example.com"
                        type="url"
                        required
                      />

                      <FormElement.Text
                        name="organizationEmail"
                        label="संस्थाको इमेल / Organization Email"
                        placeholder="org@example.com"
                        type="email"
                        required
                      />

                      <FormElement.Text
                        name="landlineNumber"
                        label="ल्यान्डलाइन नम्बर / Landline Number"
                        placeholder="01-XXXXXXX"
                        maxLength={15}
                        required
                      />
                    </div>

                    {/* Contact Person Details */}
                    <div className="flex items-center gap-2 mt-6 mb-4">
                      <div className="w-0.5 h-5 bg-gray-300 rounded-full"></div>
                      <div>
                        <h4 className="text-md font-medium text-gray-800 leading-none dark:text-gray-300">
                          सम्पर्क व्यक्तिको विवरण
                        </h4>
                        <p className="text-xs text-gray-500 mt-0.5 dark:text-gray-300">
                          Contact Person Details
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormElement.Text
                        name="contactPersonName"
                        label="सम्पर्क व्यक्तिको नाम (English)"
                        placeholder="Contact person name"
                        maxLength={100}
                        required
                      />

                      <FormElement.Text
                        name="contactPersonNameLocalized"
                        label="सम्पर्क व्यक्तिको नाम (नेपाली)"
                        placeholder="सम्पर्क व्यक्तिको नाम"
                        maxLength={100}
                        required
                      />

                      <FormElement.Text
                        name="contactPersonDesignation"
                        label="पद / Designation"
                        placeholder="Enter designation"
                        maxLength={100}
                        required
                      />
                    </div>

                    {/* Organization Description */}
                    <div className="space-y-4">
                      <FormElement.Textarea
                        name="organizationDescription"
                        label="संस्थाको विवरण (English) / Organization Description"
                        placeholder="Brief description of your organization..."
                        rows={3}
                        maxLength={1000}
                        required
                      />

                      <FormElement.Textarea
                        name="organizationDescriptionLocalized"
                        label="संस्थाको विवरण (नेपाली)"
                        placeholder="तपाईंको संस्थाको संक्षिप्त विवरण..."
                        rows={3}
                        maxLength={1000}
                        required
                      />
                    </div>
                  </div>

                  {/* Organization Logo Upload */}
                  {/* <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-1 h-6 bg-gradient-to-b from-red-500 to-blue-500 rounded-full"></div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 leading-none dark:text-gray-300">
                          संस्थाको लोगो
                        </h3>
                        <p className="text-sm text-gray-500 mt-0.5 dark:text-gray-400">
                          Organization Logo
                        </p>
                      </div>
                    </div>
                    <ProfilePictureUpload
                      memberType="ORGANIZATION"
                      name={"profilePicture"}
                      onImageUpload={(imageId) => {
                        // Handle organization logo upload
                        console.log("Organization logo uploaded:", imageId);
                      }}
                      currentImage={undefined}
                    />
                  </div> */}
                  <FormElement.File
                    name="organizationLogo"
                    label="Organization Logo"
                    accept="image/*"
                  />

                  {/* <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-1 h-6 bg-gradient-to-b from-red-500 to-blue-500 rounded-full"></div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 leading-none dark:text-gray-300">
                          अनुमतिपत्रका कागजात
                        </h3>
                        <p className="text-sm text-gray-500 mt-0.5 dark:text-gray-400">
                          License Documents
                        </p>
                      </div>
                    </div>
                    <ProfilePictureUpload
                      memberType="ORGANIZATION"
                      name="licenseDocumentation"
                      onImageUpload={(imageId) => {
                        // Handle license documentation upload
                        console.log("License documentation uploaded:", imageId);
                      }}
                      currentImage={undefined}
                    />
                  </div> */}
                  <FormElement.File
                    name="licenseDocumentation"
                    label="License Documents"
                    accept="image/*"
                    required
                  />
                </div>
              )}

              {/* Common Fields for Both Types */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-6 bg-gradient-to-b from-red-500 to-blue-500 rounded-full"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 leading-none dark:text-gray-300">
                      सम्पर्क विवरण
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5 dark:text-gray-400">
                      Contact Information
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormElement.Text
                    name="email"
                    label="इमेल ठेगाना / Email Address"
                    placeholder="your@email.com"
                    type="email"
                    required
                  />

                  <FormElement.Text
                    name="contactNumber"
                    label="सम्पर्क नम्बर / Contact Number"
                    placeholder="98XXXXXXXX"
                    maxLength={15}
                    required
                  />

                  <FormElement.Select
                    name="districtId"
                    label="जिल्ला / District"
                    placeholder="Select district"
                    options={districts.map((district) => ({
                      label: district.nameLocalized
                        ? `${district.districtName} (${district.nameLocalized})`
                        : district.districtName,
                      value: district.id.toString(),
                    }))}
                    required
                  />

                  <FormElement.Select
                    name="preferredLanguage"
                    label="रुचिको भाषा / Preferred Language"
                    options={[
                      { label: "नेपाली", value: "NEPALI" },
                      { label: "English", value: "ENGLISH" },
                    ]}
                  />
                </div>

                <FormElement.Textarea
                  name="address"
                  label="पूरा ठेगाना / Full Address"
                  placeholder="Enter your complete address..."
                  rows={2}
                  maxLength={500}
                  required
                />
              </div>

              {/* Password Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-6 bg-gradient-to-b from-red-500 to-blue-500 rounded-full"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 leading-none dark:text-gray-300 ">
                      पासवर्ड सेटअप
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5 dark:text-gray-400">
                      Password Setup
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormElement.Password
                    name="password"
                    label="पासवर्ड / Password"
                    placeholder="Enter password (min 8 characters)"
                    required
                  />

                  <FormElement.Password
                    name="confirmPassword"
                    label="पासवर्ड पुष्टि / Confirm Password"
                    placeholder="Confirm your password"
                    required
                  />
                </div>
              </div>

              {/* Preferences & Agreements */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-6 bg-gradient-to-b from-red-500 to-blue-500 rounded-full"></div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 leading-none dark:text-gray-300">
                      प्राथमिकताहरू
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5 dark:text-gray-400">
                      Preferences & Agreements
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <FormElement.Checkbox
                    name="newsletterSubscription"
                    label="न्यूजलेटर सब्स्क्रिप्शन / Subscribe to newsletter"
                  />

                  <FormElement.Checkbox
                    name="termsAccepted"
                    label={
                      <>
                        मैले{" "}
                        <a href="#" className="text-red-600 hover:underline">
                          नियम र सर्तहरू
                        </a>{" "}
                        पढेको छु र स्वीकार गर्छु / I have read and agree to the{" "}
                        <a href="#" className="text-red-600 hover:underline">
                          Terms & Conditions
                        </a>
                      </>
                    }
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <Button
                  type="submit"
                  className="w-full h-12 text-lg bg-gradient-to-r from-red-600 to-blue-600 hover:from-red-700 hover:to-blue-700"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "दर्ता गर्दै..."
                    : memberType === "INDIVIDUAL"
                      ? "व्यक्तिगत सदस्यता दर्ता गर्नुहोस्"
                      : "संस्थागत सदस्यता दर्ता गर्नुहोस्"}
                </Button>
              </div>

              {/* Login Link */}
              <div className="text-center pt-4">
                <p className="text-sm text-gray-600">
                  पहिले नै खाता छ? / Already have an account?{" "}
                  <Link
                    href="/auth/login2"
                    className="text-red-600 hover:underline font-medium"
                  >
                    लगइन गर्नुहोस् / Login
                  </Link>
                </p>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
