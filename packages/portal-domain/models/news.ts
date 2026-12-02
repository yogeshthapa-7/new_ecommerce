import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";
import z from "zod/v4";

//Create single object with the core fields of the entity
export const NewsFields = z.object({
  title: z.string().min(1).max(300).meta({ label: "Title" }),
  titleLocalized: z.string().optional().meta({ label: "Title (Localized)" }),
  slug: z
    .string()
    .min(1)
    .max(200)
    .meta({ label: "Slug" })
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "Slug can only contain letters, numbers, dashes, and underscores"
    ),
  excerpt: z.string().optional().meta({ label: "Excerpt", type: "textarea" }),
  excerptLocalized: z
    .string()
    .optional()
    .meta({ label: "Excerpt (Localized)", type: "textarea" }),
  content: z
    .string()
    .min(1)
    .optional()
    .meta({ label: "Content", type: "richtext" }),
  contentLocalized: z
    .string()
    .optional()
    .meta({ label: "Content (Localized)", type: "richtext" }),
  featuredImage: z
    .string()
    .optional()
    .meta({ label: "Featured Image", type: "file" }),
  // fileGuids: z.array(z.string()).meta({
  //   label: "Attachments",
  //   type: "file",
  //   maxFiles: 1,
  //   allowedExtensions: ".jpg,.jpeg,.png,.pdf,.doc,.docx",
  // }),
  featuredImageAlt: z
    .string()
    .optional()
    .meta({ label: "Featured Image Alt Text" }),
  newsCategoryId: z.coerce
    .number()
    .int()
    .min(1, "Please select a category")
    .meta({
      type: "foreignKey",
      table: "NewsCategory",
      label: "Category",
      endpoint: "NewsCategory",
      searchKey: "name",
      displayKey: "name",
      valueKey: "id",
    }),
  tags: z.string().optional().meta({ label: "Tags" }),
  isBreaking: z
    .boolean()
    .default(false)
    .meta({ label: "Breaking News", type: "checkbox" }),
  isFeatured: z
    .boolean()
    .default(false)
    .meta({ label: "Featured", type: "checkbox" }),
  publishedAt: z.coerce
    .date()
    .nullish()
    .meta({ label: "Published At", type: "datetime" }),
  authorName: z.string().optional().meta({ label: "Author Name" }),
  authorEmail: z
    .string()
    .optional()
    .meta({ label: "Author Email", type: "email" }),
  metaTitle: z.string().optional().meta({ label: "Meta Title" }),
  metaDescription: z
    .string()
    .optional()
    .meta({ label: "Meta Description", type: "textarea" }),
  viewCount: z.coerce.number().int().default(0).meta({ label: "View Count" }),
  likeCount: z.coerce.number().int().default(0).meta({ label: "Like Count" }),
  shareCount: z.coerce.number().int().default(0).meta({ label: "Share Count" }),
  readingTimeMinutes: z.coerce
    .number()
    .int()
    .nullish()
    .meta({ label: "Reading Time (Minutes)" }),

  source: z.string().optional().meta({ label: "Source" }),
  sourceUrl: z.string().optional().meta({ label: "Source URL", type: "url" }),
  location: z.string().optional().meta({ label: "Location" }),
  priority: z.coerce.number().int().default(0).meta({ label: "Priority" }),
});

export const DefaultNews: NewsDto = {
  title: "",
  slug: "",
  titleLocalized: "",
  excerpt: "",
  excerptLocalized: "",
  content: "",
  contentLocalized: "",
  featuredImage: "",
  // fileGuids: [],
  featuredImageAlt: "",
  publishedAt: new Date(),
  tags: "",
  isBreaking: false,
  isFeatured: false,
  authorName: "",
  authorEmail: "",
  metaTitle: "",
  metaDescription: "",
  viewCount: 0,
  likeCount: 0,
  shareCount: 0,
  source: "",
  sourceUrl: "",
  location: "",
  priority: 0,
  categoryName: "",
  newsCategoryId: 0,
  ...DefaultMetadata,
};

//Export Zod objects for validations and parsings
export const NewsDto = NewsFields.extend(DetailDto.shape).extend({
  // newsCategoryId: z.coerce.number().int().nullish().meta({
  //   type: "foreignKey",
  //   table: "NewsCategory",
  //   label: "Category",
  //   endpoint: "news-category",
  //   searchKey: "name",
  //   displayKey: "name",
  //   valueKey: "id",
  // }),
  categoryName: z.string().meta({ label: "Category Name" }),
});

export const NewsPublicDto = NewsDto;

export const CreateNewsDto = NewsFields.extend(CreateDto.shape).omit({
  viewCount: true,
  likeCount: true,
  shareCount: true,
});
export const UpdateNewsDto = NewsFields.extend(UpdateDto.shape).omit({
  viewCount: true,
  likeCount: true,
  shareCount: true,
});

//Export types here to use for Generics<T>
export type NewsDto = z.infer<typeof NewsDto>;
export type ListNewsDto = z.infer<typeof NewsDto>;
export type CreateNewsDto = z.infer<typeof CreateNewsDto>;
export type UpdateNewsDto = z.infer<typeof UpdateNewsDto>;

export type NewsPublicDto = z.infer<typeof NewsPublicDto>;
