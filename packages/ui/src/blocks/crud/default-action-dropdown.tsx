import DeleteDialog from "@lapsi/ui/blocks/crud/delete-dialog";
import { Button } from "@lapsi/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@lapsi/ui/components/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";

type DefaultActionDropdownProps = {
  id: number;
  apiName: string;
  itemName: string;
  showDetail?: boolean;
  showDelete?: boolean;
  customActions?: React.ReactElement[];
  pathName: string;
  updateKey: string;
};

const DefaultActionDropdown = (props: DefaultActionDropdownProps) => {
  const {
    id,
    apiName,
    itemName,
    showDetail = true,
    showDelete = true,
    customActions,
    pathName,
    updateKey
  } = props;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {showDetail && (
          <Link href={`${pathName}/${id}`}>
            <DropdownMenuItem>Details</DropdownMenuItem>
          </Link>
        )}
        {showDelete && (
          <DropdownMenuItem variant="destructive" className="text-red-600">
            <DeleteDialog
              featureName={apiName}
              itemName={itemName}
              itemUpdateKey={String(updateKey)}
            >
              Delete
            </DeleteDialog>
          </DropdownMenuItem>
        )}
        {customActions}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DefaultActionDropdown;
