import { CheckCircle } from "lucide-react";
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
import ApproveButton from "@lapsi/ui/components/buttons/approve-button";

interface ApproveDialogProps {
  itemName?: string;
  itemUpdateKey: string;
  featureDisplayName?: string;
  featureName: string;
  onApprove?: () => void | Promise<void>;
  disabled?: boolean;
  triggerClassName?: string;
  children?: React.ReactNode;
}

export default function ApproveDialog({
  itemName,
  itemUpdateKey,
  featureDisplayName,
  featureName,
  onApprove,
  children,
}: ApproveDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  const { useApprove } = useApiService(featureName);
  featureDisplayName = featureDisplayName || featureName;

  const approveProcess = useApprove({
    onSuccess() {
      if (onApprove) {
        onApprove();
      }
      setIsOpen(false); // Close dialog after successful deletion
    },
  });

  const handleApprove = async () => {
    try {
      approveProcess.mutate(itemUpdateKey);
    } catch (error) {
      console.error("Approve operation failed:", error);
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
          <ApproveButton
            className="color-green-500 hover:text-green-600"
            size="sm"
            variant={"ghost"}
          ></ApproveButton>
        )}
      </AlertDialogTrigger>

      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <AlertDialogTitle className="text-lg font-semibold text-gray-900">
                Approve {featureDisplayName}
              </AlertDialogTitle>
            </div>
          </div>

          <AlertDialogDescription className="text-gray-600 leading-relaxed">
            Are you sure you want to approve {featureDisplayName}{" "}
            <span className="font-medium text-gray-900">&quot;{itemName}&quot;</span>?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="flex gap-3 pt-4">
          <AlertDialogCancel
            disabled={approveProcess.isPending}
            onClick={() => setIsOpen(false)}
            className="flex-1 bg-white border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleApprove}
            disabled={approveProcess.isPending}
            className="flex-1 bg-green-600 hover:bg-green-700 focus:ring-green-500 text-white font-medium disabled:opacity-50"
          >
            {approveProcess.isPending ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Approving...
              </div>
            ) : (
              <>
                <CheckCircle size={16} />
                Approve {featureDisplayName}
              </>
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
