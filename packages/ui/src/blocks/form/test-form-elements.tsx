"use client";

/**
 * Test component to verify FormElement extensions compile correctly
 * This is a temporary component for testing purposes only
 */

import * as React from "react";
import { useForm } from "react-hook-form";
import { Form } from "@lapsi/ui/blocks/form/form";
import { FormElement } from "@lapsi/ui/blocks/form/form-extended";

interface TestFormData {
  name: string;
  email: string;
  age: number;
  description: string;
  category: string;
  isActive: boolean;
  password: string;
}

export function TestFormElements() {
  const form = useForm<TestFormData>({
    defaultValues: {
      name: "",
      email: "",
      age: 25,
      description: "",
      category: "",
      isActive: false,
      password: "",
    },
  });

  const onSubmit = (data: TestFormData) => {
    console.log("Form submitted:", data);
  };

  const categoryOptions = [
    { label: "Category 1", value: "cat1" },
    { label: "Category 2", value: "cat2" },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">FormElement Extensions Test</h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Test Text Extension */}
          <FormElement.Text
            name="name"
            label="Name"
            placeholder="Enter your name"
            maxLength={100}
            required
          />

          {/* Test Text Extension with Email Type */}
          <FormElement.Text
            name="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
            required
          />

          {/* Test Number Extension */}
          <FormElement.Number
            name="age"
            label="Age"
            min={18}
            max={100}
            step={1}
            required
          />

          {/* Test Textarea Extension */}
          <FormElement.Textarea
            name="description"
            label="Description"
            placeholder="Enter description"
            rows={4}
            maxLength={500}
          />

          {/* Test Select Extension */}
          <FormElement.Select
            name="category"
            label="Category"
            placeholder="Select a category"
            options={categoryOptions}
            required
          />

          {/* Test Checkbox Extension */}
          <FormElement.Checkbox
            name="isActive"
            label="Active Status"
            description="Enable to activate this item"
          />

          {/* Test Password Extension */}
          <FormElement.Password
            name="password"
            label="Password"
            placeholder="Enter password"
            showToggle={true}
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          >
            Test Submit
          </button>
        </form>
      </Form>
    </div>
  );
}
