"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@lapsi/ui/blocks/form/form";
import { FormElement } from "@lapsi/ui/blocks/form/form-extended";
import { Button } from "@lapsi/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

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

export const RichTextDemo = () => {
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
          <CardTitle>Create News Article - Rich Text Editor Demo</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Basic Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormElement.Text
                  name="title"
                  label="Article Title"
                  placeholder="Enter article title"
                  required
                  maxLength={200}
                />

                <FormElement.Select
                  name="category"
                  label="Category"
                  placeholder="Select category"
                  required
                  options={categoryOptions}
                />
              </div>

              {/* Excerpt */}
              <FormElement.Textarea
                name="excerpt"
                label="Article Excerpt"
                placeholder="Brief summary of the article"
                required
                maxLength={500}
                rows={3}
                helpText="Short description that appears in article previews"
              />

              {/* Rich Text Content */}
              <FormElement.Textarea
                name="content"
                label="Article Content"
                placeholder="Start writing your article..."
                required
                helpText="Use the toolbar to format your content with headings, images, links, and more"
              />

              {/* Status and Settings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormElement.Select
                  name="status"
                  label="Publication Status"
                  required
                  options={statusOptions}
                />

                <FormElement.Switch
                  name="featured"
                  label="Featured Article"
                  description="Mark as featured on homepage"
                />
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

export default RichTextDemo;
