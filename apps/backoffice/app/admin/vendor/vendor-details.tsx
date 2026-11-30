import { Separator } from "@lapsi/ui/components/separator";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";
import { Badge } from "@lapsi/ui/components/badge";
import { VendorDto } from "@lapsi/ecommerce-domain/models/vendor";
// import { RecordStatusOptions } from "@lapsi/ecommerce-domain/models/record-status";
import { RecordStatusOptions } from "@lapsi/shared/types/record-status-options";

export default function VendorDetails({
  vendor,
}: Readonly<{ vendor: VendorDto }>) {
  return (
    <div className="mt-6 space-y-6">
      {/* Status */}
      <div className="flex items-center gap-2">
        <Badge
          variant={
            vendor.recordStatus === RecordStatusOptions.Active
              ? "default"
              : "secondary"
          }
        >
          {vendor.recordStatus}
        </Badge>
      </div>

      <Separator />

      {/* Contact Information */}
      <div className="space-y-4">
        <h3 className="font-medium">Contact Information</h3>

        <div className="grid gap-3">
          {vendor.contactEmail && (
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <a
                href={`mailto:${vendor.contactEmail}`}
                className="text-sm hover:underline"
              >
                {vendor.contactEmail}
              </a>
            </div>
          )}

          {vendor.contactPhone && (
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <a
                href={`tel:${vendor.contactPhone}`}
                className="text-sm hover:underline"
              >
                {vendor.contactPhone}
              </a>
            </div>
          )}

          {vendor.description && (
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{vendor.description}</span>
            </div>
          )}
        </div>
      </div>

      <Separator />

      {/* Company Information */}
      <div className="space-y-4">
        <h3 className="font-medium">Company Information</h3>

        <div className="grid gap-3">
          {vendor.logoImage && (
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Logo Image
              </label>
              <p className="text-sm">
                <span className="text-gray-600">{vendor.logoImage}</span>
              </p>
            </div>
          )}

          {/* {vendor.industry && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Industry
                    </label>
                    <p className="text-sm">{vendor.industry}</p>
                  </div>
                )} */}

          {/* {vendor.description && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Description
                    </label>
                    <p className="text-sm">{vendor.description}</p>
                  </div>
                )} */}
        </div>
      </div>

      <Separator />

      {/* Metadata */}
      <div className="space-y-3">
        <h3 className="font-medium">Details</h3>

        <div className="grid gap-2">
          <div className="flex items-center gap-3">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">
              Created {new Date(vendor.createdAt).toLocaleDateString()}
            </span>
          </div>

          {vendor.createdAt && (
            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                Updated {new Date(vendor.createdAt).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
