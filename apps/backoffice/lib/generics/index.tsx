import { EntityConfig } from "@lapsi/shared/config/entity-config";
import { DetailDto, ListDto } from "@lapsi/shared/models/base/base-dtos";
import { RecordStatusOptions } from "@lapsi/shared/types/record-status-options";
import ApproveDialog from "@lapsi/ui/blocks/crud/approve-dialog";
import DeleteDialog from "@lapsi/ui/blocks/crud/delete-dialog";
import RejectDialog from "@lapsi/ui/blocks/crud/reject-dialog";
import DeleteButton from "@lapsi/ui/components/buttons/delete-button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@lapsi/ui/components/dropdown-menu";
import { Edit3, Link, MoreVertical } from "lucide-react";
import { ReactElement } from "react";

export const getDefaultDetailActions = <T extends DetailDto>(
  config: EntityConfig<ListDto>,
  item: T,
  itemDisplayName: string,
  featureName: string,
  currentPathname: string
) => {
  const actions: ReactElement[] = [];
  if (
    config.permissions.update &&
    [RecordStatusOptions.Pending, RecordStatusOptions.Active].includes(
      item.recordStatus
    )
  ) {
    actions.push(
      <Link href={`${currentPathname}/edit`} key="edit">
        <button className="p-2 rounded-lg hover:bg-secondary">
          <Edit3 className="w-5 h-5" />
        </button>
      </Link>
    );
  }
  // check approve permission
  if (
    config.permissions.delete &&
    item.recordStatus === RecordStatusOptions.Pending
  ) {
    actions.push(
      <ApproveDialog
        key={"approve"}
        featureDisplayName={config.meta.titleSecondary}
        featureName={config.entityName}
        itemUpdateKey={item.updateKey}
        itemName={itemDisplayName}
      ></ApproveDialog>
    );
    actions.push(
      <RejectDialog
        key={"reject"}
        featureDisplayName={config.meta.titleSecondary}
        featureName={config.entityName}
        itemUpdateKey={item.updateKey}
        itemName={itemDisplayName}
      >
        <DeleteButton
          className=" text-red-500  hover:text-red-600 dark:hover:text-blue-100 "
          size="sm"
          variant={"ghost"}
        ></DeleteButton>
      </RejectDialog>
    );
  }

  if (
    config.permissions.delete &&
    [
      RecordStatusOptions.Active,
      RecordStatusOptions.Pending,
      RecordStatusOptions.Draft,
    ].includes(item.recordStatus)
  ) {
    actions.push(
      <DropdownMenu key={"extra-actions"}>
        <DropdownMenuTrigger className="p-2 rounded-lg hover:bg-secondary">
          <MoreVertical className="w-5 h-5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" className="text-red-600">
            <DeleteDialog
              key={"delete"}
              featureDisplayName={config.meta.titleSecondary}
              featureName={config.entityName}
              itemUpdateKey={item.updateKey}
              itemName={itemDisplayName}
            >
              Delete
            </DeleteDialog>
          </DropdownMenuItem>
          <DropdownMenuItem disabled>Archive</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
  return actions;
};
