import { X } from "lucide-react";
import { VariantProps } from "class-variance-authority";
import { Button } from "@lapsi/ui/components/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@lapsi/ui/components/tooltip";

export type CreateButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof Button>;
const DeleteButton = ({ ...props }: CreateButtonProps) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="destructive"
          size="icon"
          className="rounded-full"
          {...props}
        >
          <X />
        </Button>
      </TooltipTrigger>
      <TooltipContent className="px-2 py-1 text-xs">Reject</TooltipContent>
    </Tooltip>
  );
};
export default DeleteButton;
