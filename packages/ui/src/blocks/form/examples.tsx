"use client";

/**
 * FormElement Extensions - Usage Examples
 *
 * This file demonstrates various usage patterns and best practices
 * for the FormElement extension system.
 */

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form } from "@lapsi/ui/blocks/form/form";
import { FormElement } from "@lapsi/ui/blocks/form/form-extended";
import { Button } from "@lapsi/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { Separator } from "@lapsi/ui/components/separator";

// Example form schema
const ExampleFormSchema = z
  .object({
    // Text fields
    firstName: z.string().min(2, "First name must be at least 2 characters"),
    lastName: z.string().min(2, "Last name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    website: z.string().url("Invalid URL").optional(),

    // Number fields
    age: z
      .number()
      .min(18, "Must be at least 18")
      .max(100, "Must be under 100"),
    salary: z.number().min(0, "Salary cannot be negative"),
    experience: z.number().int("Must be a whole number").min(0),

    // Text area
    bio: z.string().max(500, "Bio must be under 500 characters").optional(),

    // Select fields
    country: z.string().min(1, "Please select a country"),
    jobTitle: z.string().min(1, "Please select a job title"),

    // Boolean fields
    isActive: z.boolean(),
    acceptsTerms: z
      .boolean()
      .refine((val) => val === true, "You must accept the terms"),
    newsletter: z.boolean(),

    // Date field
    birthDate: z.date().optional(),

    // File field
    resume: z.any().optional(),

    // Password field
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type ExampleFormData = z.infer<typeof ExampleFormSchema>;

// Example country options
const countryOptions = [
  { label: "United States", value: "us" },
  { label: "Canada", value: "ca" },
  { label: "United Kingdom", value: "uk" },
  { label: "Germany", value: "de" },
  { label: "France", value: "fr" },
  { label: "Japan", value: "jp" },
  { label: "Australia", value: "au" },
];

// Example job title options with groups
const jobTitleOptions = [
  { label: "Software Engineer", value: "swe", group: "Engineering" },
  {
    label: "Senior Software Engineer",
    value: "senior-swe",
    group: "Engineering",
  },
  { label: "Frontend Developer", value: "frontend", group: "Engineering" },
  { label: "Backend Developer", value: "backend", group: "Engineering" },
  { label: "Product Manager", value: "pm", group: "Product" },
  { label: "Senior Product Manager", value: "senior-pm", group: "Product" },
  { label: "UX Designer", value: "ux", group: "Design" },
  { label: "UI Designer", value: "ui", group: "Design" },
  { label: "Marketing Manager", value: "marketing", group: "Marketing" },
  { label: "Sales Representative", value: "sales", group: "Sales" },
];

/**
 * Basic Form Examples
 */
export function BasicFormExample() {
  const form = useForm<ExampleFormData>({
    resolver: zodResolver(ExampleFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      age: 25,
      country: "",
      isActive: true,
      acceptsTerms: false,
      newsletter: false,
    },
  });

  const onSubmit = (data: ExampleFormData) => {
    console.log("Form submitted:", data);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Employee Registration Form</CardTitle>
        <CardDescription>
          Comprehensive form example using FormElement extensions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Personal Information Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Personal Information</h3>
              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormElement.Text
                  name="firstName"
                  label="First Name"
                  placeholder="John"
                  maxLength={50}
                  required
                />

                <FormElement.Text
                  name="lastName"
                  label="Last Name"
                  placeholder="Doe"
                  maxLength={50}
                  required
                />
              </div>

              <FormElement.Text
                name="email"
                label="Email Address"
                type="email"
                placeholder="john.doe@company.com"
                required
              />

              <FormElement.Text
                name="website"
                label="Personal Website"
                type="url"
                placeholder="https://johndoe.com"
                helpText="Optional: Your personal or portfolio website"
              />

              <FormElement.Number
                name="age"
                label="Age"
                min={18}
                max={100}
                placeholder="25"
                helpText="Must be between 18 and 100"
                required
              />

              <FormElement.Date
                name="birthDate"
                label="Date of Birth"
                placeholder="Select your birth date"
                maxDate={new Date()}
                helpText="Used for age verification"
              />
            </div>

            {/* Professional Information Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">
                Professional Information
              </h3>
              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormElement.Select
                  name="jobTitle"
                  label="Job Title"
                  placeholder="Select your job title"
                  options={jobTitleOptions}
                  required
                />

                <FormElement.Number
                  name="experience"
                  label="Years of Experience"
                  min={0}
                  max={50}
                  step={1}
                  placeholder="3"
                  helpText="Total years of professional experience"
                />
              </div>

              <FormElement.Number
                name="salary"
                label="Expected Salary"
                min={0}
                max={500000}
                step="1000"
                placeholder="75000"
                helpText="Annual salary expectation in USD"
              />

              <FormElement.Textarea
                name="bio"
                label="Professional Bio"
                placeholder="Tell us about your professional background..."
                rows={4}
                maxLength={500}
                helpText="Brief description of your experience and skills (max 500 characters)"
              />

              <FormElement.File
                name="resume"
                label="Resume"
                accept=".pdf,.doc,.docx"
                helpText="Upload your resume (PDF, DOC, or DOCX, max 5MB)"
              />
            </div>

            {/* Location & Preferences Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Location & Preferences</h3>
              <Separator />

              <FormElement.Select
                name="country"
                label="Country"
                placeholder="Select your country"
                options={countryOptions}
                required
              />

              <div className="space-y-3">
                <FormElement.Switch
                  name="isActive"
                  label="Active Status"
                  description="Enable to make your profile visible to recruiters"
                />

                <FormElement.Checkbox
                  name="newsletter"
                  label="Email Newsletter"
                  description="Receive weekly updates about new opportunities"
                />

                <FormElement.Checkbox
                  name="acceptsTerms"
                  label="Terms & Conditions"
                  description="I accept the terms and conditions and privacy policy"
                />
              </div>
            </div>

            {/* Security Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Account Security</h3>
              <Separator />

              <FormElement.Password
                name="password"
                label="Password"
                placeholder="Create a secure password"
                helpText="Must be at least 8 characters long"
                required
              />

              <FormElement.Password
                name="confirmPassword"
                label="Confirm Password"
                placeholder="Repeat your password"
                required
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-6">
              <Button
                type="submit"
                className="min-w-[120px]"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? "Creating..." : "Create Account"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

/**
 * Server Search Example with API Integration
 */
export function ServerSearchExample() {
  // This would typically come from your API service
  const mockApiService = () => ({
    useSelectList: () => ({
      data: { data: [] },
      isLoading: false,
      error: null,
    }),
    useSearch: () => ({ data: { data: [] }, isLoading: false, error: null }),
    useGetItem: () => ({ data: null, isLoading: false, error: null }),
  });

  const form = useForm({
    defaultValues: {
      vendorId: "",
      categoryId: "",
      tags: [],
    },
  });

  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>Server Search Examples</CardTitle>
        <CardDescription>
          Demonstrating server-side search capabilities
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form className="space-y-6">
            <FormElement.ServerSearch
              name="vendorId"
              label="Vendor"
              endpoint="vendors"
              apiService={mockApiService}
              searchKey="name"
              displayKey="name"
              valueKey="id"
              placeholder="Search for a vendor..."
              helpText="Search and select from thousands of vendors"
            />

            <FormElement.ServerSearch
              name="categoryId"
              label="Category"
              endpoint="categories"
              apiService={mockApiService}
              searchKey="name"
              displayKey="name"
              valueKey="id"
              placeholder="Search for a category..."
              required
            />

            <FormElement.ServerSearch
              name="tags"
              label="Tags"
              endpoint="tags"
              apiService={mockApiService}
              searchKey="name"
              displayKey="name"
              valueKey="id"
              placeholder="Search for tags..."
              helpText="Select up to 5 tags"
            />
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

/**
 * Performance Comparison Example
 */
export function PerformanceExample() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Bundle Size Comparison</CardTitle>
          <CardDescription>
            Before and after FormElement extensions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold text-green-600">
                ✅ With Extensions (Optimized)
              </h4>
              <pre className="text-sm bg-green-50 p-3 rounded">
                {`// Only 3 imports needed
import { Form } from "@lapsi/ui/blocks/form/form";
import { FormElement } from "@lapsi/ui/blocks/form/form-extended";

// Clean, declarative syntax
<FormElement.Text name="name" label="Name" />
<FormElement.Number name="price" min={0} />
<FormElement.Select name="cat" options={opts} />

// Bundle size: ~15KB (core components)
// Advanced components lazy-loaded as needed`}
              </pre>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-red-600">
                ❌ Without Extensions (Verbose)
              </h4>
              <pre className="text-sm bg-red-50 p-3 rounded">
                {`// Many imports required
import { FormField, FormItem, FormLabel, 
         FormControl, FormMessage } from "@lapsi/ui/blocks/form/form";
import { Input } from "@lapsi/ui/components/input";
import { Select } from "@lapsi/ui/components/select";

// Verbose, repetitive code
<FormField render={({ field }) => (
  <FormItem>
    <FormLabel>Name</FormLabel>
    <FormControl>
      <Input {...field} />
    </FormControl>
    <FormMessage />
  </FormItem>
)} />

// Bundle size: ~45KB (all components loaded)`}
              </pre>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Export all examples
export default {
  BasicFormExample,
  ServerSearchExample,
  PerformanceExample,
};
