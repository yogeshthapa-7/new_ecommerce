"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormElement } from "@lapsi/ui/blocks/form/form";
import { Button } from "@lapsi/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { Input } from "@lapsi/ui/components/input";
import { Label } from "@lapsi/ui/components/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@lapsi/ui/components/select";
import { Switch } from "@lapsi/ui/components/switch";
import { Textarea } from "@lapsi/ui/components/textarea";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

// Dynamically load the RichTextEditor with better error handling
const RichTextEditor = dynamic(
  () =>
    import("@lapsi/ui/blocks/form/rich-text-editor").then((mod) => ({
      default: mod.RichTextEditor,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="border border-border rounded-md bg-background">
        <div className="h-12 bg-muted/50 border-b animate-pulse" />
        <div className="h-48 p-4 animate-pulse bg-muted/20" />
      </div>
    ),
  }
);

// Schema for news article
const NewsArticleSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  excerpt: z
    .string()
    .min(1, "Excerpt is required")
    .max(500, "Excerpt too long"),
  content: z.string().min(1, "Content is required"),
  category: z.string().min(1, "Category is required"),
  status: z.enum(["draft", "published", "archived"]),
  featured: z.boolean(),
});

type NewsArticleData = z.infer<typeof NewsArticleSchema>;

export const FixedRichTextDemo = () => {
  const form = useForm<NewsArticleData>({
    resolver: zodResolver(NewsArticleSchema),
    defaultValues: {
      title: "",
      excerpt: "",
      content: "",
      category: "",
      status: "draft",
      featured: false,
    },
  });

  const onSubmit = (data: NewsArticleData) => {
    console.log("Form data:", data);
    toast.success("Article saved successfully!");
  };

  const categoryOptions = [
    { label: "Breaking News", value: "breaking" },
    { label: "Politics", value: "politics" },
    { label: "Sports", value: "sports" },
    { label: "Technology", value: "technology" },
    { label: "Entertainment", value: "entertainment" },
  ];

  const statusOptions = [
    { label: "Draft", value: "draft" },
    { label: "Published", value: "published" },
    { label: "Archived", value: "archived" },
  ];

  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>
            Create News Article - Fixed Rich Text Editor Demo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Basic Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormElement name="title" label="Article Title" required>
                  <Input placeholder="Enter article title" maxLength={200} />
                </FormElement>

                <FormElement name="category" label="Category" required>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categoryOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormElement>
              </div>

              {/* Excerpt */}
              <FormElement name="excerpt" label="Article Excerpt" required>
                <Textarea
                  placeholder="Brief summary of the article"
                  maxLength={500}
                  rows={3}
                />
              </FormElement>

              {/* Rich Text Content */}
              <FormElement name="content" label="Article Content" required>
                <Suspense
                  fallback={
                    <div className="border border-border rounded-md bg-background">
                      <div className="h-12 bg-muted/50 border-b animate-pulse" />
                      <div className="h-48 p-4 animate-pulse bg-muted/20" />
                    </div>
                  }
                >
                  <RichTextEditor
                    content={form.watch("content") || ""}
                    onChange={(content) => form.setValue("content", content)}
                    placeholder="Start writing your article..."
                    minHeight={300}
                  />
                </Suspense>
              </FormElement>

              {/* Status and Settings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormElement name="status" label="Publication Status" required>
                  <Select>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statusOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormElement>

                <FormElement name="featured" label="Featured Article">
                  <div className="flex items-center space-x-2">
                    <Switch />
                    <Label className="text-sm font-normal">
                      Mark as featured on homepage
                    </Label>
                  </div>
                </FormElement>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                  Save Article
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => form.reset()}
                  className="flex-1"
                >
                  Reset Form
                </Button>
              </div>

              {/* Preview Output */}
              {form.watch("content") && (
                <Card className="mt-8">
                  <CardHeader>
                    <CardTitle className="text-lg">Content Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      className="prose prose-sm max-w-none"
                      dangerouslySetInnerHTML={{
                        __html: form.watch("content"),
                      }}
                    />
                  </CardContent>
                </Card>
              )}
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};

export default FixedRichTextDemo;
