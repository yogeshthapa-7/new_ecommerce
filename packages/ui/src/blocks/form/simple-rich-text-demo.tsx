"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@lapsi/ui/components/card";

export const SimpleRichTextDemo = () => {
  return (
    <div className="container mx-auto py-8 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Simple Rich Text Demo</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is a simple test component to verify the page works without the complex RichTextEditor.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SimpleRichTextDemo;