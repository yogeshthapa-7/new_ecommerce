import { PlusIcon } from "lucide-react";
import { Button } from "@lapsi/ui/components/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@lapsi/ui/components/tooltip";

export type CreateButtonProps = React.ComponentProps<"button">;

const AddButton = ({ ...props }: CreateButtonProps) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full"
          {...props}
        >
          <PlusIcon />
          <span className="sr-only">Add new item</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent className="px-2 py-1 text-xs">
        Add new item
      </TooltipContent>
    </Tooltip>
  );
};

export default AddButton;
