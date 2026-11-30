import { ShieldX } from "lucide-react";
import React, { useState } from "react";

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
import { Button } from "@lapsi/ui/components/button";

interface RejectDialogProps {
  itemName?: string;
  itemUpdateKey: string;
  featureName: string;
  featureDisplayName?: string;
  onReject?: () => void | Promise<void>;
  disabled?: boolean;
  triggerClassName?: string;
  children?: React.ReactNode;
}

export default function RejectDialog({
  itemName = "this item",
  itemUpdateKey,
  featureName,
  featureDisplayName,
  onReject,
  disabled = false,
  triggerClassName = "",
  children,
}: RejectDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [remarks, setRemarks] = useState("");
  featureDisplayName = featureDisplayName || featureName;
  const { useReject } = useApiService(featureName);

  const rejectProcess = useReject({
    onSuccess() {
      if (onReject) {
        onReject();
      }
      setIsOpen(false); // Close dialog after successful deletion
      setRemarks("");
    },
  });

  const handleReject = async () => {
    try {
      rejectProcess.mutate({
        updateKey: itemUpdateKey,
        remarks,
      });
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
          <Button
            asChild
            size="sm"
            disabled={disabled}
            onClick={handleTriggerClick}
            className={`size="sm" inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-red-600 bg-white border border-red-200 rounded-lg hover:bg-red-50 hover:border-red-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${triggerClassName}`}
          >
            Delete
          </Button>
        )}
      </AlertDialogTrigger>

      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <ShieldX className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <AlertDialogTitle className="text-lg font-semibold text-gray-900">
                Reject {featureDisplayName}
              </AlertDialogTitle>
            </div>
          </div>

          <AlertDialogDescription className="text-gray-600 leading-relaxed">
            Are you sure you want to reject{" "}
            <span className="font-medium text-gray-900">
              &quot;{itemName}&quot;
            </span>
            ? The vendor record will be rejected and sent to the creater for
            modification.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="mt-2">
          <label
            htmlFor="remarks"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Reason for Rejection
          </label>
          <textarea
            id="remarks"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="Enter reason here..."
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm"
            rows={3}
          />
        </div>

        <AlertDialogFooter className="flex gap-3 pt-4">
          <AlertDialogCancel
            disabled={rejectProcess.isPending}
            onClick={() => setIsOpen(false)}
            className="flex-1 bg-white border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleReject}
            disabled={rejectProcess.isPending}
            className="flex-1 bg-red-600 hover:bg-red-700 focus:ring-red-500 text-white font-medium disabled:opacity-50"
          >
            {rejectProcess.isPending ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Deleting...
              </div>
            ) : (
              <>
                <ShieldX size={16} />
                Reject {featureDisplayName}
              </>
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
