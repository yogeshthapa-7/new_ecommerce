import { AlertTriangle, Trash2 } from "lucide-react";
import React, { useState } from "react";

// import { useCartStore } from "@/lib/stores/cart-store";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@lapsi/ui/components/alert-dialog";
import DeleteButton from "@lapsi/ui/components/buttons/delete-button";
import { useRouter } from "next/navigation";

interface DeleteDialogProps {
  itemName?: string;
  itemUpdateKey: string;
  featureName: string;
  featureDisplayName?: string;
  onDelete?: () => void | Promise<void>;
  disabled?: boolean;
  triggerClassName?: string;
  children?: React.ReactNode;
}

export default function DeleteDialog({
  itemName = "this item",
  itemUpdateKey,
  featureName,
  featureDisplayName,
  onDelete,
  children,
}: DeleteDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  featureDisplayName = featureDisplayName || featureName;
  const { useDelete } = useApiService(featureName);

  const router = useRouter();
  const deleteProcess = useDelete({
    onSuccess() {
      if (onDelete) onDelete();
      else {
        router.back();
      }
      setIsOpen(false); // Close dialog after successful deletion
    },
  });

  const handleDelete = async () => {
    try {
      deleteProcess.mutate(itemUpdateKey);
      //   await onDelete();
    } catch (error) {
      console.error("Delete operation failed:", error);
    }
  };

  // Prevent event bubbling when clicking the trigger
  const handleTriggerClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsOpen(true);
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        {children ? (
          <div onClick={handleTriggerClick}>{children}</div>
        ) : (
          <DeleteButton onClick={handleTriggerClick} />
        )}
      </AlertDialogTrigger>

      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <AlertDialogTitle className="text-lg font-semibold text-gray-900 dark:text-gray-300">
                Delete {featureDisplayName}
              </AlertDialogTitle>
            </div>
          </div>

          <AlertDialogDescription className="text-gray-600 leading-relaxed dark:text-gray-400 w-[95%]">
            Are you sure you want to delete{" "}
            <span className="font-medium text-gray-900 dark:text-gray-300">
              &quot;{itemName}&quot;
            </span>
            ? This action cannot be undone and will permanently remove the{" "}
            {featureDisplayName} from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="flex gap-3 pt-4 w-fit ">
          <AlertDialogCancel
            disabled={deleteProcess.isPending}
            onClick={() => setIsOpen(false)}
            className="flex-1 bg-white border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500 dark:text-gray-500 dark:hover:text-gray-50"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={deleteProcess.isPending}
            className="flex-1 bg-red-600 hover:bg-red-700 focus:ring-red-500 text-white font-medium disabled:opacity-50 dark:hover:bg-red-900 "
          >
            {deleteProcess.isPending ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Deleting...
              </div>
            ) : (
              <>
                <Trash2 size={16} />
                <p className=" whitespace-nowrap overflow-hidden  text-ellipsis w-60 m-0 p-0 text-left">
                  Delete {itemName}
                </p>
              </>
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
