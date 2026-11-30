import z from "zod/v4";
import {
  CreateDto,
  DefaultMetadata,
  DetailDto,
  UpdateDto,
} from "@lapsi/shared/models/base/base-dtos";

//Create single object with the core fields of the entity
export const PhotoGalleryFields = z.object({
  title: z.string().min(1).max(200).meta({ label: "Title" }),
  tags: z.string().min(1).max(500).meta({ label: "Tags" }),
  address: z.string().min(1).max(300).meta({ label: "Address" }),
  coverImageGuid: z.string().uuid().meta({ label: "Cover Image", type: "file" }),
  galleryDate: z.coerce
    .date()
    .nullish()
    .meta({ label: "Gallery Date", type: "date" }),
});

//Export Zod objects for validations and parsings
export const PhotoGalleryDto = PhotoGalleryFields.extend(DetailDto.shape);

export const CreatePhotoGalleryDto = PhotoGalleryFields.extend(CreateDto.shape);
export const UpdatePhotoGalleryDto = PhotoGalleryFields.extend(UpdateDto.shape);

//Export types here to use for Generics<T>
export type PhotoGalleryDto = z.infer<typeof PhotoGalleryDto>;
export type ListPhotoGalleryDto = z.infer<typeof PhotoGalleryDto>;
export type CreatePhotoGalleryDto = z.infer<typeof CreatePhotoGalleryDto>;
export type UpdatePhotoGalleryDto = z.infer<typeof UpdatePhotoGalleryDto>;

export const DefaultPhotoGallery: PhotoGalleryDto = {
  title: "",
  tags: "",
  address: "",
  coverImageGuid: "",
  galleryDate: new Date(),
  ...DefaultMetadata,
};