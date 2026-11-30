//XX:WIP:NOT USED YET: REMOVE IF NOT USED
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

// Reaction types
export interface ReactionDto {
  id: number;
  newsId: string;
  userId?: string;
  sessionId?: string; // For anonymous users
  emoji: string;
  reactionType: string; // 'like', 'love', 'wow', 'sad', etc.
  createdAt: Date;
}

export interface ReactionSummaryDto {
  emoji: string;
  label: string;
  labelNepali: string;
  count: number;
  userReacted?: boolean; // Whether current user has this reaction
}

export interface NewsInteractionDto {
  newsId: string;
  userId?: string;
  sessionId?: string;
  isLiked: boolean;
  isSaved: boolean;
  reactions: ReactionDto[];
  createdAt: Date;
  updatedAt: Date;
}

// Reactions API Hook
export const useReactionsApi = () => {
  const queryClient = useQueryClient();

  // 1. Get reactions summary for a news item
  const getReactionsSummary = (newsId: string) =>
    useQuery({
      queryKey: ["reactions", "summary", newsId],
      queryFn: async (): Promise<ReactionSummaryDto[]> => {
        const response = await fetch(`/api/news/${newsId}/reactions/summary`);
        if (!response.ok) throw new Error("Failed to fetch reactions");
        return response.json();
      },
      enabled: !!newsId,
      staleTime: 30 * 1000, // 30 seconds - reactions change frequently
    });

  // 2. Get user's reactions for a news item
  const getUserReactions = (newsId: string) =>
    useQuery({
      queryKey: ["reactions", "user", newsId],
      queryFn: async (): Promise<ReactionDto[]> => {
        const response = await fetch(`/api/news/${newsId}/reactions/user`);
        if (!response.ok) throw new Error("Failed to fetch user reactions");
        return response.json();
      },
      enabled: !!newsId,
    });

  // 3. Add/Remove reaction
  const toggleReaction = useMutation({
    mutationFn: async ({
      newsId,
      emoji,
      reactionType,
    }: {
      newsId: string;
      emoji: string;
      reactionType: string;
    }) => {
      const response = await fetch(`/api/news/${newsId}/reactions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ emoji, reactionType }),
      });

      if (!response.ok) throw new Error("Failed to toggle reaction");
      return response.json();
    },
    onSuccess: (_, { newsId }) => {
      // Invalidate and refetch related queries
      queryClient.invalidateQueries({
        queryKey: ["reactions", "summary", newsId],
      });
      queryClient.invalidateQueries({
        queryKey: ["reactions", "user", newsId],
      });
      queryClient.invalidateQueries({ queryKey: ["news", "detail"] });
    },
  });

  // 4. Get news interaction (like, save status)
  const getNewsInteraction = (newsId: string) =>
    useQuery({
      queryKey: ["interactions", newsId],
      queryFn: async (): Promise<NewsInteractionDto> => {
        const response = await fetch(`/api/news/${newsId}/interaction`);
        if (!response.ok) throw new Error("Failed to fetch interaction");
        return response.json();
      },
      enabled: !!newsId,
    });

  // 5. Toggle like status
  const toggleLike = useMutation({
    mutationFn: async (newsId: string) => {
      const response = await fetch(`/api/news/${newsId}/like`, {
        method: "POST",
      });
      if (!response.ok) throw new Error("Failed to toggle like");
      return response.json();
    },
    onMutate: async (newsId) => {
      // Optimistic update
      await queryClient.cancelQueries({ queryKey: ["interactions", newsId] });

      const previousData = queryClient.getQueryData<NewsInteractionDto>([
        "interactions",
        newsId,
      ]);

      if (previousData) {
        queryClient.setQueryData(["interactions", newsId], {
          ...previousData,
          isLiked: !previousData.isLiked,
        });
      }

      return { previousData };
    },
    onError: (err, newsId, context) => {
      // Revert optimistic update on error
      if (context?.previousData) {
        queryClient.setQueryData(
          ["interactions", newsId],
          context.previousData
        );
      }
    },
    onSuccess: (_, newsId) => {
      queryClient.invalidateQueries({ queryKey: ["interactions", newsId] });
      queryClient.invalidateQueries({ queryKey: ["news", "detail"] });
    },
  });

  // 6. Toggle save status
  const toggleSave = useMutation({
    mutationFn: async (newsId: string) => {
      const response = await fetch(`/api/news/${newsId}/save`, {
        method: "POST",
      });
      if (!response.ok) throw new Error("Failed to toggle save");
      return response.json();
    },
    onMutate: async (newsId) => {
      // Optimistic update
      await queryClient.cancelQueries({ queryKey: ["interactions", newsId] });

      const previousData = queryClient.getQueryData<NewsInteractionDto>([
        "interactions",
        newsId,
      ]);

      if (previousData) {
        queryClient.setQueryData(["interactions", newsId], {
          ...previousData,
          isSaved: !previousData.isSaved,
        });
      }

      return { previousData };
    },
    onError: (err, newsId, context) => {
      // Revert optimistic update on error
      if (context?.previousData) {
        queryClient.setQueryData(
          ["interactions", newsId],
          context.previousData
        );
      }
    },
    onSuccess: (_, newsId) => {
      queryClient.invalidateQueries({ queryKey: ["interactions", newsId] });
      queryClient.invalidateQueries({ queryKey: ["user", "saved-news"] });
    },
  });

  // 7. Get user's saved news
  const getSavedNews = (page: number = 1, pageSize: number = 12) =>
    useQuery({
      queryKey: ["user", "saved-news", page, pageSize],
      queryFn: async () => {
        const response = await fetch(
          `/api/user/saved-news?page=${page}&pageSize=${pageSize}`
        );
        if (!response.ok) throw new Error("Failed to fetch saved news");
        return response.json();
      },
      staleTime: 2 * 60 * 1000, // 2 minutes
    });

  return {
    // Query hooks
    getReactionsSummary,
    getUserReactions,
    getNewsInteraction,
    getSavedNews,

    // Mutation hooks
    toggleReaction,
    toggleLike,
    toggleSave,
  };
};

// Hook for managing reaction state in components
export const useNewsReactions = (newsId: string) => {
  const { getReactionsSummary, getUserReactions, toggleReaction } =
    useReactionsApi();
  const [selectedReactions, setSelectedReactions] = useState<Set<string>>(
    new Set()
  );

  const summaryQuery = getReactionsSummary(newsId);
  const userReactionsQuery = getUserReactions(newsId);
  const reactionMutation = toggleReaction;

  // Update selected reactions when user reactions change
  useEffect(() => {
    if (userReactionsQuery.data) {
      const userReactionTypes = new Set(
        userReactionsQuery.data.map((r) => r.reactionType)
      );
      setSelectedReactions(userReactionTypes);
    }
  }, [userReactionsQuery.data]);

  const handleReactionClick = (emoji: string, reactionType: string) => {
    const isCurrentlySelected = selectedReactions.has(reactionType);

    // Optimistic update
    const newSelected = new Set(selectedReactions);
    if (isCurrentlySelected) {
      newSelected.delete(reactionType);
    } else {
      newSelected.add(reactionType);
    }
    setSelectedReactions(newSelected);

    // API call
    reactionMutation.mutate({ newsId, emoji, reactionType });
  };

  return {
    reactions: summaryQuery.data || [],
    selectedReactions,
    isLoading: summaryQuery.isLoading || userReactionsQuery.isLoading,
    error: summaryQuery.error || userReactionsQuery.error,
    handleReactionClick,
    isUpdating: reactionMutation.isPending,
  };
};

// Hook for news interaction (like, save)
export const useNewsInteraction = (newsId: string) => {
  const { getNewsInteraction, toggleLike, toggleSave } = useReactionsApi();

  const interactionQuery = getNewsInteraction(newsId);
  const likeMutation = toggleLike;
  const saveMutation = toggleSave;

  const handleLikeClick = () => {
    likeMutation.mutate(newsId);
  };

  const handleSaveClick = () => {
    saveMutation.mutate(newsId);
  };

  return {
    isLiked: interactionQuery.data?.isLiked || false,
    isSaved: interactionQuery.data?.isSaved || false,
    isLoading: interactionQuery.isLoading,
    error: interactionQuery.error,

    handleLikeClick,
    handleSaveClick,

    isLiking: likeMutation.isPending,
    isSaving: saveMutation.isPending,
  };
};
