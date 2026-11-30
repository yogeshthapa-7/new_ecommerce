"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { VendorType } from "@lapsi/ecommerce-domain/enum/vendor-type";
import { VendorRegistrationDto } from "@lapsi/ecommerce-domain/models/vendor";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { ZodErrorBoundary } from "@lapsi/ui/blocks/crud/zod-error-boundary";
import { Form } from "@lapsi/ui/blocks/form/form";
import { FormElement } from "@lapsi/ui/blocks/form/form-extended";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import { Alert, AlertDescription } from "@lapsi/ui/components/alert";
import { Button } from "@lapsi/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import {
  AlertCircle,
  Building,
  CheckCircle,
  FileText,
  MapPin,
  Store,
  User,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

const VendorRegistration = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { useCreate } = useApiService("vendor");

  const businessTypes = [
    { label: "Sole Proprietorship", value: 1 },
    { label: "Partnership", value: 2 },
    { label: "LLC", value: 3 },
    { label: "Corporation", value: 4 },
    { label: "Non-Profit", value: 5 },
  ];

  const form = useForm({
    resolver: zodResolver(VendorRegistrationDto),
    defaultValues: {
      name: "",
      vendorType: VendorType.SoleProprietorship,
      contactEmail: "",
      contactPhone: "",
      description: "",
      provinceId: undefined,
      districtId: undefined,
      municipalityId: undefined,
      logoImage: undefined,
      privacyAccepted: false,
      termsAccepted: false,
      commissionAccepted: false,
      userId: 0,
    },
    mode: "onBlur",
  });

  const process = useCreate<VendorRegistrationDto>({
    form: form as any,
    onSuccess: () => {
      setIsSubmitted(true);
    },
  });

  const onSubmit = (data: VendorRegistrationDto) => {
    process.mutate(data);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <Card>
          <CardContent className="text-center py-12">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-600 mb-2">
              Application Submitted!
            </h2>
            <p className="text-gray-600 mb-4">
              Thank you for your interest in becoming a vendor. Your application
              has been received and is under review.
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Application ID: VND-{Date.now().toString().slice(-6)}
            </p>
            <Alert className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Your application will be reviewed within 3-5 business days.
                You&apos;ll receive an email confirmation once approved.
              </AlertDescription>
            </Alert>
            <div className="flex gap-4 justify-center mt-6">
              <Button
                variant="default"
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => (window.location.href = "/vendor")}
              >
                Go to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
      <BreadcrumbSection />
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Become a Vendor
          </h1>
          <p className="text-gray-600">
            Join our marketplace - complete your application in 3-5 minutes
          </p>
        </div>

        <Alert className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Fields marked with * are required. You can complete additional
            details later in your profile.
          </AlertDescription>
        </Alert>

        <ZodErrorBoundary
          onZodError={(error) => {
            console.error(
              "ZodErrorBoundary caught validation error:",
              error.issues
            );
          }}
          onError={(error, errorInfo) => {
            console.error(
              "Generic error caught by boundary:",
              error,
              errorInfo
            );
          }}
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Section 1: Business Information */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Building className="w-5 h-5 text-blue-600" />
                    <CardTitle>Business Information</CardTitle>
                  </div>
                  <CardDescription>Tell us about your business</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormElement.Text
                      name="name"
                      label="Business Name *"
                      placeholder="Enter your business name"
                      required
                    />
                    <FormElement.Select
                      name="vendorType"
                      label="Business Type *"
                      options={businessTypes}
                      required
                    />
                  </div>
                  <FormElement.Textarea
                    name="description"
                    label="Business Description (Optional)"
                    placeholder="Briefly describe your business, products, and services..."
                    rows={3}
                  />
                </CardContent>
              </Card>

              {/* Section 2: Contact Information */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-600" />
                    <CardTitle>Contact Information</CardTitle>
                  </div>
                  <CardDescription>How can we reach you?</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormElement.Text
                      name="contactEmail"
                      label="Email Address *"
                      type="email"
                      placeholder="vendor@example.com"
                      required
                    />
                    <FormElement.Text
                      name="contactPhone"
                      label="Phone Number *"
                      placeholder="98XXXXXXXX"
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Section 3: Location (Optional) */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <CardTitle>Location</CardTitle>
                  </div>
                  <CardDescription>
                    Optional - You can complete detailed address later
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormElement.ServerSearch
                      name="provinceId"
                      label="Province"
                      apiService={useApiService}
                      endpoint="Province"
                      displayKey="provinceName"
                      valueKey="id"
                      searchKey="provinceName"
                      placeholder="Select province"
                      enableSearch={false}
                    />
                    <FormElement.ServerSearch
                      name="districtId"
                      label="District"
                      apiService={useApiService}
                      endpoint="District"
                      displayKey="districtName"
                      valueKey="id"
                      searchKey="districtName"
                      placeholder="Select district"
                      enableSearch={false}
                    />
                    <FormElement.ServerSearch
                      name="municipalityId"
                      label="Municipality"
                      apiService={useApiService}
                      endpoint="Municipality"
                      displayKey="municipalityName"
                      valueKey="id"
                      searchKey="municipalityName"
                      placeholder="Select municipality"
                      enableSearch={false}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Section 4: Branding (Optional) */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Store className="w-5 h-5 text-blue-600" />
                    <CardTitle>Branding</CardTitle>
                  </div>
                  <CardDescription>
                    Optional - Add your logo to personalize your profile
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <FormElement.File
                    name="logoImage"
                    label="Business Logo"
                    accept="image/*"
                  />
                </CardContent>
              </Card>

              {/* Section 5: Terms & Conditions */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <CardTitle>Terms & Conditions</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormElement.Checkbox
                    name="termsAccepted"
                    label={
                      <span>
                        I agree to the{" "}
                        <a href="#" className="text-blue-600 hover:underline">
                          Terms and Conditions
                        </a>{" "}
                        *
                      </span>
                    }
                    required
                  />
                  <FormElement.Checkbox
                    name="privacyAccepted"
                    label={
                      <span>
                        I agree to the{" "}
                        <a href="#" className="text-blue-600 hover:underline">
                          Privacy Policy
                        </a>{" "}
                        *
                      </span>
                    }
                    required
                  />
                  <FormElement.Checkbox
                    name="commissionAccepted"
                    label={
                      <span>
                        I understand and accept the commission structure (5% per
                        transaction) *
                      </span>
                    }
                    required
                  />

                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Your application will be reviewed within 3-5 business days.
                      You&apos;ll receive an email once approved.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              {/* Submit Button */}
              <div className="flex justify-end">
                <Button
                  type="submit"
                  size="lg"
                  className="bg-green-600 hover:bg-green-700"
                  disabled={process.isPending}
                >
                  {process.isPending ? "Submitting..." : "Submit Application"}
                </Button>
              </div>
            </form>
          </Form>
        </ZodErrorBoundary>
      </div>
    </>
  );
};

export default VendorRegistration;
