"use client";

import { Check } from 'lucide-react';
import { cn } from '@lapsi/ui/lib/utils';

interface Step {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  completed: boolean;
}

interface CheckoutStepsProps {
  steps: Step[];
  currentStep: string;
}

export function CheckoutSteps({ steps, currentStep }: CheckoutStepsProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.completed;
          const Icon = step.icon;

          return (
            <div key={step.id} className="flex items-center flex-1">
              {/* Step Circle */}
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-12 h-12 rounded-full border-2 flex items-center justify-center",
                    {
                      "bg-primary border-primary text-primary-foreground": isActive,
                      "bg-green-500 border-green-500 text-white": isCompleted,
                      "border-muted-foreground text-muted-foreground": !isActive && !isCompleted,
                    }
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </div>

                {/* Step Info */}
                <div className="mt-2 text-center">
                  <h3
                    className={cn(
                      "text-sm font-medium",
                      {
                        "text-foreground": isActive || isCompleted,
                        "text-muted-foreground": !isActive && !isCompleted,
                      }
                    )}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={cn(
                      "text-xs mt-1 max-w-24",
                      {
                        "text-muted-foreground": isActive || isCompleted,
                        "text-muted-foreground/60": !isActive && !isCompleted,
                      }
                    )}
                  >
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 mx-4">
                  <div
                    className={cn(
                      "h-0.5 w-full",
                      {
                        "bg-primary": steps[index + 1]?.completed || steps[index + 1]?.id === currentStep,
                        "bg-muted": !steps[index + 1]?.completed && steps[index + 1]?.id !== currentStep,
                      }
                    )}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}