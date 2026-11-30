"use client";

import { useState, useEffect } from "react";
import { Button } from "@lapsi/ui/components/button";
import { Label } from "@lapsi/ui/components/label";
import { Input } from "@lapsi/ui/components/input";
import { Textarea } from "@lapsi/ui/components/textarea";
import { Switch } from "@lapsi/ui/components/switch";
import { Separator } from "@lapsi/ui/components/separator";
import { Save } from "lucide-react";
import {
  useGetPolicies,
  useUpdatePolicies,
} from "@lapsi/ecommerce-domain/hooks/use-vendor-settings-api";
import type { UpdateVendorPoliciesDto } from "@lapsi/ecommerce-domain/models/vendor-settings";

export default function PoliciesTab() {
  const { data: policies, isLoading } = useGetPolicies();
  const updatePolicies = useUpdatePolicies();

  const [formData, setFormData] = useState<UpdateVendorPoliciesDto>({
    allowReturns: true,
    shippingPolicy: "",
    returnPolicy: "",
    returnWindowDays: undefined,
    warrantyPolicy: "",
    warrantyPeriodMonths: undefined,
    privacyPolicy: "",
    termsAndConditions: "",
    customerServicePolicy: "",
  });

  useEffect(() => {
    if (policies) {
      setFormData({
        allowReturns: policies.allowReturns ?? true,
        shippingPolicy: policies.shippingPolicy || "",
        returnPolicy: policies.returnPolicy || "",
        returnWindowDays: policies.returnWindowDays,
        warrantyPolicy: policies.warrantyPolicy || "",
        warrantyPeriodMonths: policies.warrantyPeriodMonths,
        privacyPolicy: policies.privacyPolicy || "",
        termsAndConditions: policies.termsAndConditions || "",
        customerServicePolicy: policies.customerServicePolicy || "",
      });
    }
  }, [policies]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updatePolicies.mutateAsync(formData);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Shipping Policy */}
      <div>
        <Label htmlFor="shippingPolicy">Shipping Policy</Label>
        <Textarea
          id="shippingPolicy"
          value={formData.shippingPolicy || ""}
          onChange={(e) => setFormData({ ...formData, shippingPolicy: e.target.value })}
          placeholder="Describe your shipping policy, delivery times, and shipping costs..."
          rows={6}
          className="mt-2"
        />
        <p className="text-xs text-muted-foreground mt-1">
          Explain how you ship products, estimated delivery times, and any shipping fees.
        </p>
      </div>

      <Separator />

      {/* Return Policy */}
      <div>
        <Label htmlFor="returnPolicy">Return Policy *</Label>
        <Textarea
          id="returnPolicy"
          value={formData.returnPolicy || ""}
          onChange={(e) => setFormData({ ...formData, returnPolicy: e.target.value })}
          placeholder="Describe your return policy, time frames, and conditions..."
          rows={6}
          className="mt-2"
          required
        />
        <p className="text-xs text-muted-foreground mt-1">
          Specify the conditions and time frame for product returns.
        </p>
      </div>

      <Separator />

      {/* Allow Returns */}
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <Label htmlFor="allowReturns" className="font-medium">
            Allow Returns
          </Label>
          <p className="text-sm text-muted-foreground">
            Enable customers to return products
          </p>
        </div>
        <Switch
          id="allowReturns"
          checked={formData.allowReturns}
          onCheckedChange={(checked) => setFormData({ ...formData, allowReturns: checked })}
        />
      </div>

      {formData.allowReturns && (
        <div>
          <Label htmlFor="returnWindowDays">Return Window (Days)</Label>
          <Input
            id="returnWindowDays"
            type="number"
            min="0"
            max="365"
            value={formData.returnWindowDays || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                returnWindowDays: e.target.value ? parseInt(e.target.value) : undefined,
              })
            }
            placeholder="e.g., 30"
            className="mt-2"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Number of days customers have to return products
          </p>
        </div>
      )}

      <Separator />

      {/* Warranty Policy */}
      <div className="space-y-4">
        <div>
          <Label htmlFor="warrantyPolicy">Warranty Policy</Label>
          <Textarea
            id="warrantyPolicy"
            value={formData.warrantyPolicy || ""}
            onChange={(e) => setFormData({ ...formData, warrantyPolicy: e.target.value })}
            placeholder="Describe warranty coverage and terms..."
            rows={6}
            className="mt-2"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Detail what warranties you offer and what they cover.
          </p>
        </div>
        <div>
          <Label htmlFor="warrantyPeriodMonths">Warranty Period (Months)</Label>
          <Input
            id="warrantyPeriodMonths"
            type="number"
            min="0"
            max="120"
            value={formData.warrantyPeriodMonths || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                warrantyPeriodMonths: e.target.value ? parseInt(e.target.value) : undefined,
              })
            }
            placeholder="e.g., 12"
            className="mt-2"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Duration of warranty coverage in months
          </p>
        </div>
      </div>

      <Separator />

      {/* Privacy Policy */}
      <div>
        <Label htmlFor="privacyPolicy">Privacy Policy</Label>
        <Textarea
          id="privacyPolicy"
          value={formData.privacyPolicy || ""}
          onChange={(e) => setFormData({ ...formData, privacyPolicy: e.target.value })}
          placeholder="Describe how you handle customer data and privacy..."
          rows={6}
          className="mt-2"
        />
        <p className="text-xs text-muted-foreground mt-1">
          Explain how you collect, use, and protect customer information.
        </p>
      </div>

      <Separator />

      {/* Terms and Conditions */}
      <div>
        <Label htmlFor="termsAndConditions">Terms and Conditions</Label>
        <Textarea
          id="termsAndConditions"
          value={formData.termsAndConditions || ""}
          onChange={(e) => setFormData({ ...formData, termsAndConditions: e.target.value })}
          placeholder="Enter your terms and conditions..."
          rows={6}
          className="mt-2"
        />
        <p className="text-xs text-muted-foreground mt-1">
          General terms and conditions for using your store.
        </p>
      </div>

      <Separator />

      {/* Customer Service Policy */}
      <div>
        <Label htmlFor="customerServicePolicy">Customer Service Policy</Label>
        <Textarea
          id="customerServicePolicy"
          value={formData.customerServicePolicy || ""}
          onChange={(e) => setFormData({ ...formData, customerServicePolicy: e.target.value })}
          placeholder="Describe your customer service policy..."
          rows={6}
          className="mt-2"
        />
        <p className="text-xs text-muted-foreground mt-1">
          Explain how you handle customer inquiries and support.
        </p>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" disabled={updatePolicies.isPending}>
          Cancel
        </Button>
        <Button type="submit" disabled={updatePolicies.isPending}>
          {updatePolicies.isPending ? (
            <>
              <Save className="h-4 w-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Policies
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
