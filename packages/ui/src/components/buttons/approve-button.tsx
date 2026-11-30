import { Button } from "@lapsi/ui/components/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@lapsi/ui/components/tooltip";
import { VariantProps } from "class-variance-authority";
import { CheckIcon } from "lucide-react";

export type CreateButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof Button>;

const ApproveButton = ({ ...props }: CreateButtonProps) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full"
          {...props}
        >
          <CheckIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent className="px-2 py-1 text-xs">Approve</TooltipContent>
    </Tooltip>
  );
};

export default ApproveButton;
