import Humanize from "@lapsi/shared/helpers/humanize";
import { FieldRenderers, RenderField } from "@lapsi/ui/blocks/auto-detail/field-renderer";
import { AnyType } from "@lapsi/shared/types/any-type";

type DetailFieldProps = {
  label: string;
  value?: AnyType;
  meta?: Record<string, AnyType>;
  type: keyof typeof FieldRenderers;
} & React.ComponentProps<"div">;

export const DetailField = ({
  type,
  className,
  label,
  value,
  meta,
  ...props
}: DetailFieldProps) => {
  const Renderer = RenderField(type) || FieldRenderers.text;
  return (
    <div className={`py-2 ${className}`} {...props}>
      <Renderer
        label={Humanize.TitleCase(Humanize.Word(label))}
        value={value}
        meta={meta}
      />
    </div>
  );
};
