"use client";

import * as React from "react";
import { Button } from "@lapsi/ui/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@lapsi/ui/components/card";
import { Badge } from "@lapsi/ui/components/badge";
import { Separator } from "@lapsi/ui/components/separator";
import { 
  Bug, 
  AlertTriangle, 
  Zap, 
  Database, 
  Network,
  Timer,
  Code
} from "lucide-react";

export function ErrorTestComponent() {
  const throwError = (errorType: string) => {
    switch (errorType) {
      case 'render':
        throw new Error("Test render error: Component failed to render properly");
      
      case 'async':
        setTimeout(() => {
          throw new Error("Test async error: Delayed operation failed");
        }, 100);
        break;
      
      case 'network':
        throw new Error("Test network error: Failed to fetch data from API endpoint '/api/test'");
      
      case 'validation':
        throw new Error("Test validation error: Invalid input data received - expected string, got undefined");
      
      case 'runtime':
        // eslint-disable-next-line no-case-declarations
        const obj = null;
        // @ts-expect-error - Intentional runtime error
        return obj.someProperty.nestedProperty;

      case 'type':
        // @ts-expect-error - Intentional type error
        // eslint-disable-next-line no-case-declarations
        const num: number = "not a number";
        return num.toFixed(2);
      
      case 'chunk':
        throw new Error("ChunkLoadError: Loading chunk 'vendors~main' failed");
      
      case 'syntax':
        eval("invalid javascript syntax $$$ error");
        break;
      
      default:
        throw new Error("Unknown error type for testing");
    }
  };

  const errorTypes = [
    {
      id: 'render',
      name: 'Render Error',
      description: 'Simulates a component render failure',
      icon: Code,
      color: 'bg-red-500',
    },
    {
      id: 'runtime',
      name: 'Runtime Error',
      description: 'Null/undefined property access',
      icon: Bug,
      color: 'bg-orange-500',
    },
    {
      id: 'network',
      name: 'Network Error',
      description: 'API request failure simulation',
      icon: Network,
      color: 'bg-blue-500',
    },
    {
      id: 'validation',
      name: 'Validation Error',
      description: 'Data validation failure',
      icon: AlertTriangle,
      color: 'bg-yellow-500',
    },
    {
      id: 'type',
      name: 'Type Error',
      description: 'TypeScript type mismatch',
      icon: Zap,
      color: 'bg-purple-500',
    },
    {
      id: 'async',
      name: 'Async Error',
      description: 'Delayed asynchronous error',
      icon: Timer,
      color: 'bg-pink-500',
    },
    {
      id: 'chunk',
      name: 'Chunk Load Error',
      description: 'JavaScript chunk loading failure',
      icon: Database,
      color: 'bg-gray-500',
    },
    {
      id: 'syntax',
      name: 'Syntax Error',
      description: 'Invalid JavaScript syntax',
      icon: Code,
      color: 'bg-red-600',
    },
  ];

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <Card className="border-orange-200 bg-orange-50">
      <CardHeader className="bg-orange-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-orange-500 rounded-lg">
            <Bug className="h-5 w-5 text-white" />
          </div>
          <div>
            <CardTitle className="text-orange-800 flex items-center gap-2">
              Error Testing Component
              <Badge variant="secondary" className="text-xs">
                DEV ONLY
              </Badge>
            </CardTitle>
            <CardDescription className="text-orange-600">
              Test different error scenarios to see how the error boundary handles them
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {errorTypes.map((error) => {
            const IconComponent = error.icon;
            return (
              <Card key={error.id} className="border-gray-200 hover:border-gray-300 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${error.color}`}>
                      <IconComponent className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm text-gray-900 mb-1">
                        {error.name}
                      </h3>
                      <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                        {error.description}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-xs"
                        onClick={() => throwError(error.id)}
                      >
                        Trigger Error
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Separator className="my-6" />

        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">
            💡 <strong>Tip:</strong> Each error type will trigger the error boundary with different stack traces
          </p>
          <p className="text-xs text-gray-500">
            This component is automatically hidden in production builds
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default ErrorTestComponent;