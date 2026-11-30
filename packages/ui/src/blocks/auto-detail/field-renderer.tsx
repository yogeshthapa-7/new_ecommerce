import { AnyType } from "@lapsi/shared/types/any-type";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import {
  Calendar,
  ExternalLink,
  Eye,
  EyeOff,
  Mail,
  Phone,
  User
} from "lucide-react";
import React from "react";

// Individual field renderers
type RenderProps = {
  label?: string;
  value?: AnyType;
  meta?: Record<string, AnyType>;
};

const HtmlRenderer = ({ htmlString }: { htmlString: string }) => {
  return <div dangerouslySetInnerHTML={{ __html: htmlString }} />;
};

export function RenderField(type: keyof typeof FieldRenderers) {
  return FieldRenderers[type];
}

// Password field component (must start with uppercase for hooks)
const PasswordField = ({ label, value, meta }: RenderProps) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className="space-y-1">
      <label className="text-sm font-medium  text-accent-foreground-700 flex items-center gap-1">
        {showPassword ? (
          <EyeOff className="w-4 h-4" />
        ) : (
          <Eye className="w-4 h-4" />
        )}
        {meta?.label || label}
      </label>
      <div className="flex items-center gap-2">
        <p className="text-sm  font-mono">
          {showPassword ? value : "••••••••"}
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
        </Button>
      </div>
    </div>
  );
};

export const FieldRenderers = {
  text: ({ label, value, meta }: RenderProps) => (
    <div className="space-y-1">
      <label className="text-sm font-medium text-accent-foreground-700">
        {meta?.label || label}
      </label>
      <p className="text-sm">{value || "N/A"}</p>
      {meta?.description && (
        <sub className="text-sm text-muted-foreground">{meta?.description}</sub>
      )}
    </div>
  ),
  richtext: ({ label, value, meta }: RenderProps) => (
    <div className="space-y-1">
      <label className="text-sm font-medium text-accent-foreground-700">
        {meta?.label || label}
      </label>
      <div className="text-sm">
        {value && <HtmlRenderer htmlString={value} />}
        {!value && "N/A"}
      </div>
      {meta?.description && (
        <sub className="text-sm text-muted-foreground">{meta?.description}</sub>
      )}
    </div>
  ),

  email: ({ label, value, meta }: RenderProps) => (
    <div className="space-y-1">
      <label className="text-sm font-medium  text-accent-foreground-700 flex items-center gap-1">
        <Mail className="w-4 h-4" />
        {meta?.label || label}
      </label>
      {value ? (
        <Button variant="link" className="p-0 h-auto text-sm" asChild>
          <a href={`mailto:${value}`}>{value}</a>
        </Button>
      ) : (
        <p className="text-sm">N/A</p>
      )}
    </div>
  ),

  phone: ({ label, value, meta }: RenderProps) => (
    <div className="space-y-1">
      <label className="text-sm font-medium  text-accent-foreground-700 flex items-center gap-1">
        <Phone className="w-4 h-4" />
        {meta?.label || label}
      </label>
      {value ? (
        <Button variant="link" className="p-0 h-auto text-sm" asChild>
          <a href={`tel:${value}`}>{value}</a>
        </Button>
      ) : (
        <p className="text-sm">N/A</p>
      )}
    </div>
  ),

  url: ({ label, value, meta }: RenderProps) => (
    <div className="space-y-1">
      <label className="text-sm font-medium  text-accent-foreground-700 flex items-center gap-1">
        <ExternalLink className="w-4 h-4" />
        {meta?.label || label}
      </label>
      {value ? (
        <Button variant="link" className="p-0 h-auto text-sm" asChild>
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1"
          >
            <span className="w-60 overflow-hidden text-ellipsis whitespace-nowrap break-all line-clamp-2">
              {value}
            </span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </Button>
      ) : (
        <p className="text-sm">N/A</p>
      )}
    </div>
  ),

  image: ({ label, value, meta }: RenderProps) => (
    <div className="space-y-2">
      <label className="text-sm font-medium  text-accent-foreground-700">
        {meta?.label || label}
      </label>
      {value ? (
        <div className="space-y-2">
          <Avatar className="w-24 h-24 rounded-lg">
            <AvatarImage src={value} alt={label} className="object-cover" />
            <AvatarFallback className="rounded-lg">
              <User className="w-8 h-8" />
            </AvatarFallback>
          </Avatar>
          <Button variant="outline" size="sm" asChild>
            <a href={value} target="_blank" rel="noopener noreferrer">
              View Full Image
            </a>
          </Button>
        </div>
      ) : (
        <p className="text-sm">No image</p>
      )}
    </div>
  ),

  number: ({ label, value, meta }: RenderProps) => (
    <div className="space-y-1">
      <label className="text-sm font-medium  text-accent-foreground-700 flex items-center gap-1">
        {/* <Hash className="w-4 h-4" /> */}
        {meta?.label || label}
      </label>
      <p className="text-sm ">
        {value !== null && value !== undefined ? value.toLocaleString() : "N/A"}
      </p>
    </div>
  ),

  boolean: ({ label, value, meta }: RenderProps) => (
    <div className="space-y-1">
      <label className="text-sm font-medium  text-accent-foreground-700">
        {meta?.label || label}
      </label>
      <Badge variant={value ? "default" : "secondary"}>
        {value ? "Yes" : "No"}
      </Badge>
    </div>
  ),

  datetime: ({ label, value, meta }: RenderProps) => (
    <div className="space-y-1">
      <label className="text-sm font-medium  text-accent-foreground-700 flex items-center gap-1">
        <Calendar className="w-4 h-4" />
        {meta?.label || label}
      </label>
      <p className="text-sm ">
        {value
          ? `${new Date(value).toLocaleDateString()} ${new Date(
              value
            ).toLocaleTimeString()}`
          : "N/A"}
      </p>
    </div>
  ),

  date: ({ label, value, meta }: RenderProps) => (
    <div className="space-y-1">
      <label className="text-sm font-medium  text-accent-foreground-700 flex items-center gap-1">
        <Calendar className="w-4 h-4" />
        {meta?.label || label}
      </label>
      <p className="text-sm ">
        {value ? new Date(value).toLocaleDateString() : "N/A"}
      </p>
    </div>
  ),

  array: ({ label, value, meta }: RenderProps) => (
    <div className="space-y-2">
      <label className="text-sm font-medium  text-accent-foreground-700">
        {meta?.label || label}
      </label>
      {value && value.length > 0 ? (
        <div className="flex flex-wrap gap-1">
          {value.map((item: AnyType, index: number) => (
            <Badge key={index} variant="outline">
              {typeof item === "object" ? JSON.stringify(item) : String(item)}
            </Badge>
          ))}
        </div>
      ) : (
        <p className="text-sm">No items</p>
      )}
    </div>
  ),

  enum: ({ label, value, meta }: RenderProps) => (
    <div className="space-y-1">
      <label className="text-sm font-medium  text-accent-foreground-700">
        {meta?.label || label}
      </label>
      <Badge variant="outline">{value || "N/A"}</Badge>
    </div>
  ),

  password: PasswordField,
};
