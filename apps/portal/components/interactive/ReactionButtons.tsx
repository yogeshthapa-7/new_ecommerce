"use client";

import { Button } from "@lapsi/ui/components/button";
import { cn } from "@lapsi/ui/lib/utils";
import { useState } from "react";
import { toast } from "sonner";

interface Reaction {
  emoji: string;
  label: string;
  labelNepali: string;
  count: number;
}

interface ReactionButtonsProps {
  newsId: number;
  reactions: Reaction[];
  userReaction?: string;
  className?: string;
  variant?: "compact" | "expanded";
}

const defaultReactions: Reaction[] = [
  { emoji: "👍", label: "Like", labelNepali: "मन पर्यो", count: 0 },
  { emoji: "❤️", label: "Love", labelNepali: "मायालु", count: 0 },
  { emoji: "😂", label: "Funny", labelNepali: "हाँसो", count: 0 },
  { emoji: "😮", label: "Wow", labelNepali: "वाह", count: 0 },
  { emoji: "😢", label: "Sad", labelNepali: "दुःख", count: 0 },
  { emoji: "😡", label: "Angry", labelNepali: "रिस", count: 0 },
];

export function ReactionButtons({
  newsId,
  reactions = defaultReactions,
  userReaction,
  className,
  variant = "compact",
}: ReactionButtonsProps) {
  const [currentReactions, setCurrentReactions] = useState(reactions);
  const [selectedReaction, setSelectedReaction] = useState<string | undefined>(
    userReaction
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleReaction = async (emoji: string) => {
    setIsLoading(true);

    try {
      // Here you would typically call your API
      // const response = await fetch(`/api/news/${newsId}/react`, {
      //   method: 'POST',
      //   body: JSON.stringify({ reaction: emoji }),
      // });

      // Simulate API call for now
      await new Promise((resolve) => setTimeout(resolve, 300));

      const newReactions = currentReactions.map((reaction) => {
        if (reaction.emoji === emoji) {
          // If this was the user's previous reaction, remove it
          if (selectedReaction === emoji) {
            return { ...reaction, count: Math.max(0, reaction.count - 1) };
          }
          // Otherwise, add reaction
          return { ...reaction, count: reaction.count + 1 };
        }
        // If user had a different reaction, remove it
        if (selectedReaction && reaction.emoji === selectedReaction) {
          return { ...reaction, count: Math.max(0, reaction.count - 1) };
        }
        return reaction;
      });

      setCurrentReactions(newReactions);

      // Toggle selection
      if (selectedReaction === emoji) {
        setSelectedReaction(undefined);
        toast.success("प्रतिक्रिया हटाइयो");
      } else {
        setSelectedReaction(emoji);
        const reactionData = defaultReactions.find((r) => r.emoji === emoji);
        toast.success(`${emoji} ${reactionData?.labelNepali} जनाइयो`);
      }
    } catch (error) {
      toast.error("त्रुटि भयो, पुनः प्रयास गर्नुहोस्");
    } finally {
      setIsLoading(false);
    }
  };

  const totalReactions = currentReactions.reduce(
    (sum, reaction) => sum + reaction.count,
    0
  );

  if (variant === "expanded") {
    return (
      <div className={cn("space-y-3", className)}>
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">
            प्रतिक्रियाहरू
          </h4>
          {totalReactions > 0 && (
            <span className="text-sm text-gray-500 dark:text-white">
              कुल {totalReactions} प्रतिक्रिया
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {currentReactions.map((reaction) => (
            <Button
              key={reaction.emoji}
              variant={
                selectedReaction === reaction.emoji ? "default" : "outline"
              }
              size="sm"
              onClick={() => handleReaction(reaction.emoji)}
              disabled={isLoading}
              className={cn(
                "flex flex-col gap-1 h-auto py-2 dark:text-white text-black",
                selectedReaction === reaction.emoji &&
                  "bg-blue-100 dark:bg-blue-900/20  border-blue-300 dark:border-blue-600 hover:text-white group dark:hover:bg-blue-950"
              )}
            >
              <span className="text-lg">{reaction.emoji}</span>
              <span className="text-xs">{reaction.labelNepali}</span>
              {reaction.count > 0 && (
                <span className="text-xs text-gray-500 dark:text-gray-100 group-hover:text-gray-300 dark:group-hover:text-gray-300 ">
                  {reaction.count}
                </span>
              )}
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {currentReactions.map((reaction) => (
        <Button
          key={reaction.emoji}
          variant="ghost"
          size="sm"
          onClick={() => handleReaction(reaction.emoji)}
          disabled={isLoading}
          className={cn(
            "h-8 px-2 text-sm transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700",
            selectedReaction === reaction.emoji &&
              "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30"
          )}
        >
          <span className="mr-1">{reaction.emoji}</span>
          {reaction.count > 0 && (
            <span className="tabular-nums">{reaction.count}</span>
          )}
        </Button>
      ))}
    </div>
  );
}
