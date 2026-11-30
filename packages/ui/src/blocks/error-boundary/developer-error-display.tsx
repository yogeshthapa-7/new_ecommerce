"use client";

import * as React from "react";
import {
  AlertTriangle,
  Copy,
  ChevronDown,
  ChevronUp,
  Bug,
  Code,
  Clock,
  FileText,
  RefreshCw,
  ExternalLink,
} from "lucide-react";
import { Button } from "@lapsi/ui/components/button";
import { Badge } from "@lapsi/ui/components/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@lapsi/ui/components/card";
import { ScrollArea } from "@lapsi/ui/components/scroll-area";
import { toast } from "sonner";

export interface ErrorInfo {
  componentStack: string;
  errorBoundary?: string;
  errorBoundaryStack?: string;
}

export interface DeveloperErrorDisplayProps {
  error: Error;
  errorInfo?: ErrorInfo;
  resetError?: () => void;
  showUserFallback?: () => void;
}

export function DeveloperErrorDisplay({
  error,
  errorInfo,
  resetError,
  showUserFallback,
}: Readonly<DeveloperErrorDisplayProps>) {
  const [expandedSections, setExpandedSections] = React.useState<Set<string>>(
    new Set(["error", "stack"])
  );
  const [copiedSection, setCopiedSection] = React.useState<string | null>(null);

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const copyToClipboard = async (text: string, section: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSection(section);
      toast.success(`${section} copied to clipboard`);
      setTimeout(() => setCopiedSection(null), 2000);
    } catch {
      toast.error("Failed to copy to clipboard");
    }
  };

  const getErrorSummary = () => {
    const errorName = error.name || "Error";
    const errorMessage = error.message || "Unknown error";
    const timestamp = new Date().toLocaleString();

    return {
      name: errorName,
      message: errorMessage,
      timestamp,
      userAgent:
        typeof window !== "undefined" ? navigator.userAgent : "Unknown",
      url: typeof window !== "undefined" ? window.location.href : "Unknown",
      stack: error.stack || "No stack trace available",
      componentStack:
        errorInfo?.componentStack || "No component stack available",
    };
  };

  const summary = getErrorSummary();

  const formatStackTrace = (stack: string) => {
    return stack.split("\n").map((line, index) => {
      const isRelevant =
        line.includes("src/") ||
        line.includes("app/") ||
        line.includes("components/");
      const isNodeModules = line.includes("node_modules");

      return (
        <div
          key={index}
          className={`text-sm font-mono ${
            isRelevant
              ? "text-red-600 font-semibold bg-red-50 px-2 py-1 rounded"
              : isNodeModules
              ? "text-gray-400"
              : "text-gray-600"
          }`}
        >
          {line}
        </div>
      );
    });
  };

  const generateBugReport = () => {
    const report = `
# Error Report

## Error Details
- **Error Type**: ${summary.name}
- **Message**: ${summary.message}
- **Timestamp**: ${summary.timestamp}
- **URL**: ${summary.url}
- **User Agent**: ${summary.userAgent}

## Stack Trace
\`\`\`
${summary.stack}
\`\`\`

## Component Stack
\`\`\`
${summary.componentStack}
\`\`\`

## Additional Info
- React Error Boundary captured this error
- Environment: ${process.env.NODE_ENV}
`.trim();

    return report;
  };

  const searchStackOverflow = () => {
    const query = encodeURIComponent(
      `${summary.name} ${summary.message.slice(0, 100)}`
    );
    window.open(`https://stackoverflow.com/search?q=${query}`, "_blank");
  };

  const searchGitHub = () => {
    const query = encodeURIComponent(
      `${summary.name} ${summary.message.slice(0, 100)}`
    );
    window.open(`https://github.com/search?q=${query}&type=issues`, "_blank");
  };

  return (
    <div className="min-h-screen bg-red-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <Card className="border-red-200 mb-4">
          <CardHeader className="bg-red-100">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500 rounded-lg">
                <Bug className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-red-800 text-xl flex items-center gap-2">
                  🚨 Development Error Detected
                  <Badge variant="destructive" className="text-xs">
                    DEV ONLY
                  </Badge>
                </CardTitle>
                <CardDescription className="text-red-600">
                  This detailed error view is only shown in development mode
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                <span className="text-sm font-medium">Error Type:</span>
                <Badge variant="outline">{summary.name}</Badge>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium">Time:</span>
                <span className="text-sm text-gray-600">
                  {summary.timestamp}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-500" />
                <span className="text-sm font-medium">Page:</span>
                <span className="text-sm text-blue-600 truncate">
                  {summary.url}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Error Details */}
          <div className="lg:col-span-2 space-y-4">
            {/* Error Message */}
            <Card>
              <CardHeader>
                <div
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleSection("error")}
                >
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Code className="h-5 w-5" />
                    Error Message
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(summary.message, "Error Message");
                      }}
                    >
                      <Copy className="h-4 w-4" />
                      {copiedSection === "Error Message" ? "Copied!" : "Copy"}
                    </Button>
                    {expandedSections.has("error") ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </div>
                </div>
              </CardHeader>
              {expandedSections.has("error") && (
                <CardContent>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-800 font-mono text-sm break-words">
                      {summary.message}
                    </p>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Stack Trace */}
            <Card>
              <CardHeader>
                <div
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleSection("stack")}
                >
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <FileText className="h-5 w-5" />
                    Stack Trace
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(summary.stack, "Stack Trace");
                      }}
                    >
                      <Copy className="h-4 w-4" />
                      {copiedSection === "Stack Trace" ? "Copied!" : "Copy"}
                    </Button>
                    {expandedSections.has("stack") ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </div>
                </div>
              </CardHeader>
              {expandedSections.has("stack") && (
                <CardContent>
                  <ScrollArea className="h-80 w-full border rounded-lg p-4 bg-gray-50">
                    <div className="space-y-1">
                      {formatStackTrace(summary.stack)}
                    </div>
                  </ScrollArea>
                </CardContent>
              )}
            </Card>

            {/* Component Stack */}
            {errorInfo?.componentStack && (
              <Card>
                <CardHeader>
                  <div
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => toggleSection("component")}
                  >
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Bug className="h-5 w-5" />
                      Component Stack
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          copyToClipboard(
                            summary.componentStack,
                            "Component Stack"
                          );
                        }}
                      >
                        <Copy className="h-4 w-4" />
                        {copiedSection === "Component Stack"
                          ? "Copied!"
                          : "Copy"}
                      </Button>
                      {expandedSections.has("component") ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </div>
                  </div>
                </CardHeader>
                {expandedSections.has("component") && (
                  <CardContent>
                    <ScrollArea className="h-40 w-full border rounded-lg p-4 bg-blue-50">
                      <pre className="text-sm text-blue-800 whitespace-pre-wrap">
                        {summary.componentStack}
                      </pre>
                    </ScrollArea>
                  </CardContent>
                )}
              </Card>
            )}
          </div>

          {/* Sidebar - Quick Actions */}
          <div className="space-y-4">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {resetError && (
                  <Button
                    onClick={resetError}
                    variant="outline"
                    className="w-full"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Try Again
                  </Button>
                )}

                {showUserFallback && (
                  <Button
                    onClick={showUserFallback}
                    variant="secondary"
                    className="w-full"
                  >
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Show User View
                  </Button>
                )}

                <Button
                  onClick={() =>
                    copyToClipboard(generateBugReport(), "Bug Report")
                  }
                  variant="outline"
                  className="w-full"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Copy Bug Report
                </Button>
              </CardContent>
            </Card>

            {/* Search for Solutions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Find Solutions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={searchStackOverflow}
                  variant="outline"
                  className="w-full"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Stack Overflow
                </Button>

                <Button
                  onClick={searchGitHub}
                  variant="outline"
                  className="w-full"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  GitHub Issues
                </Button>
              </CardContent>
            </Card>

            {/* Environment Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Environment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium">Mode:</span>
                    <Badge variant="outline" className="ml-2">
                      {process.env.NODE_ENV}
                    </Badge>
                  </div>
                  <div>
                    <span className="font-medium">React:</span>
                    <span className="ml-2 text-gray-600">{React.version}</span>
                  </div>
                  <div>
                    <span className="font-medium">Browser:</span>
                    <span className="ml-2 text-gray-600 text-xs">
                      {summary.userAgent.split(" ").slice(-2).join(" ")}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeveloperErrorDisplay;
