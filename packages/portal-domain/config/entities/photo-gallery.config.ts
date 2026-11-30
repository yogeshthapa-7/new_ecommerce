import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { AnyType } from "@lapsi/shared/types/any-type";
import { ExtendedColumnDef } from "@lapsi/shared/types/column-def";
import {
  CreatePhotoGalleryDto,
  DefaultPhotoGallery,
  ListPhotoGalleryDto,
  PhotoGalleryDto,
  UpdatePhotoGalleryDto,
} from "../../models/photo-gallery";

// PhotoGallery table columns
export const photoGalleryColumns: ExtendedColumnDef<ListPhotoGalleryDto>[] = [
  {
    id: "title",
    accessorKey: "title",
    title: "Title",
    placeholder: "Search Photo Galleries",
    type: "text",
    enableColumnFilter: true,
    enableSorting: true,
    enableHiding: true,
    linkUrl: "/photo-gallery/",
  },
  {
    id: "tags",
    accessorKey: "tags",
    title: "Tags",
    type: "text",
    enableColumnFilter: true,
    enableSorting: false,
    enableHiding: true,
  },
  {
    id: "address",
    accessorKey: "address",
    title: "Address",
    type: "text",
    enableColumnFilter: false,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "galleryDate",
    accessorKey: "galleryDate",
    title: "Gallery Date",
    type: "date",
    enableColumnFilter: false,
    enableSorting: true,
    enableHiding: true,
  },
  {
    id: "recordStatus",

    accessorKey: "recordStatus",
    title: "Status",
    type: "recordStatus",
    enableColumnFilter: true,
  },
];

// PhotoGallery entity configurations
export const photoGalleryConfig = {
  admin: {
    entityName: "photo-gallery",
    apiName: "photo-gallery",
    meta: {
      title: "Photo Galleries",
      titleSecondary: "Photo Gallery",
      subtitle: "Manage photo galleries and image collections",
    },
    schemas: {
      list: PhotoGalleryDto,
      create: CreatePhotoGalleryDto,
      update: UpdatePhotoGalleryDto,
      detail: PhotoGalleryDto,
    },
    permissions: {
      create: true,
      read: true,
      update: true,
      delete: true,
    },
    tableConfig: {
      columns: photoGalleryColumns,
      searchPlaceholder: "Search photo galleries...",
    },
    formConfig: {
      layout: "grid-2-col" as const,
      defaultValues: DefaultPhotoGallery,
    },
    customLogic: {
      beforeSubmit: (data: AnyType) => {
        // Validate required fields
        if (!data.coverImageGuid) {
          throw new Error("Cover image is required");
        }
        // Process tags (convert comma-separated to proper format)
        if (data.tags && typeof data.tags === "string") {
          data.tags = data.tags.trim();
        }
        return data;
      },
    },
  } as EntityConfig<ListPhotoGalleryDto>,
};
