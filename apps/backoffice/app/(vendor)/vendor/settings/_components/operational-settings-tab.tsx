"use client";

import { useState, useEffect } from "react";
import { Button } from "@lapsi/ui/components/button";
import { Input } from "@lapsi/ui/components/input";
import { Label } from "@lapsi/ui/components/label";
import { Switch } from "@lapsi/ui/components/switch";
import { Card } from "@lapsi/ui/components/card";
import { Separator } from "@lapsi/ui/components/separator";
import { Save, Settings } from "lucide-react";
import {
  useGetOperationalSettings,
  useUpdateOperationalSettings,
} from "@lapsi/ecommerce-domain/hooks/use-vendor-settings-api";
import type { UpdateVendorOperationalSettingsDto } from "@lapsi/ecommerce-domain/models/vendor-settings";

export default function OperationalSettingsTab() {
  const { data: settings, isLoading } = useGetOperationalSettings();
  const updateSettings = useUpdateOperationalSettings();

  const [formData, setFormData] = useState<UpdateVendorOperationalSettingsDto>({
    autoAcceptOrders: false,
    orderProcessingTimeHours: 24,
    maxDailyOrders: undefined,
    minimumOrderValue: undefined,
    maximumOrderValue: undefined,
    enableLowStockAlerts: true,
    lowStockThreshold: 10,
    allowBackorders: false,
    allowPreorders: false,
    autoMarkAsShipped: false,
    autoMarkAsDelivered: false,
    autoSendTrackingEmails: true,
    autoRestock: false,
    requireOrderNotes: false,
    allowCustomerPickup: false,
    pickupInstructions: undefined,
    pickupAddress: undefined,
    enableQualityCheck: false,
    requirePhotosBeforeShipping: false,
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        autoAcceptOrders: settings.autoAcceptOrders ?? false,
        orderProcessingTimeHours: settings.orderProcessingTimeHours || 24,
        maxDailyOrders: settings.maxDailyOrders,
        minimumOrderValue: settings.minimumOrderValue,
        maximumOrderValue: settings.maximumOrderValue,
        enableLowStockAlerts: settings.enableLowStockAlerts ?? true,
        lowStockThreshold: settings.lowStockThreshold || 10,
        allowBackorders: settings.allowBackorders ?? false,
        allowPreorders: settings.allowPreorders ?? false,
        autoMarkAsShipped: settings.autoMarkAsShipped ?? false,
        autoMarkAsDelivered: settings.autoMarkAsDelivered ?? false,
        autoSendTrackingEmails: settings.autoSendTrackingEmails ?? true,
        autoRestock: settings.autoRestock ?? false,
        requireOrderNotes: settings.requireOrderNotes ?? false,
        allowCustomerPickup: settings.allowCustomerPickup ?? false,
        pickupInstructions: settings.pickupInstructions,
        pickupAddress: settings.pickupAddress,
        enableQualityCheck: settings.enableQualityCheck ?? false,
        requirePhotosBeforeShipping: settings.requirePhotosBeforeShipping ?? false,
      });
    }
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings.mutateAsync(formData);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Order Processing */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Order Processing
        </h3>
        <Card className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="autoAcceptOrders" className="font-medium">
                Auto-Accept Orders
              </Label>
              <p className="text-sm text-muted-foreground">
                Automatically accept new orders without manual review
              </p>
            </div>
            <Switch
              id="autoAcceptOrders"
              checked={formData.autoAcceptOrders}
              onCheckedChange={(checked) => setFormData({ ...formData, autoAcceptOrders: checked })}
            />
          </div>

          <Separator />

          <div>
            <Label htmlFor="orderProcessingTimeHours">Order Processing Time (Hours)</Label>
            <Input
              id="orderProcessingTimeHours"
              type="number"
              min="1"
              value={formData.orderProcessingTimeHours || ""}
              onChange={(e) =>
                setFormData({ ...formData, orderProcessingTimeHours: e.target.value ? parseInt(e.target.value) : undefined })
              }
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Time required to process and prepare orders for shipment
            </p>
          </div>
        </Card>
      </div>

      {/* Order Limits */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Order Limits</h3>
        <Card className="p-4 space-y-4">
          <div>
            <Label htmlFor="maxDailyOrders">Maximum Daily Orders (Optional)</Label>
            <Input
              id="maxDailyOrders"
              type="number"
              min="1"
              value={formData.maxDailyOrders || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  maxDailyOrders: e.target.value ? parseInt(e.target.value) : undefined,
                })
              }
              placeholder="No limit"
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Maximum number of orders you can handle per day
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="minimumOrderValue">Minimum Order Value (NPR)</Label>
              <Input
                id="minimumOrderValue"
                type="number"
                step="0.01"
                min="0"
                value={formData.minimumOrderValue || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    minimumOrderValue: e.target.value ? parseFloat(e.target.value) : undefined,
                  })
                }
                placeholder="No minimum"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="maximumOrderValue">Maximum Order Value (NPR)</Label>
              <Input
                id="maximumOrderValue"
                type="number"
                step="0.01"
                min="0"
                value={formData.maximumOrderValue || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    maximumOrderValue: e.target.value ? parseFloat(e.target.value) : undefined,
                  })
                }
                placeholder="No maximum"
                className="mt-2"
              />
            </div>
          </div>
        </Card>
      </div>

      {/* Inventory Management */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Inventory Management</h3>
        <Card className="p-4 space-y-4">
          <div>
            <Label htmlFor="lowStockThreshold">Low Stock Alert Threshold</Label>
            <Input
              id="lowStockThreshold"
              type="number"
              min="0"
              value={formData.lowStockThreshold || ""}
              onChange={(e) =>
                setFormData({ ...formData, lowStockThreshold: e.target.value ? parseInt(e.target.value) : undefined })
              }
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Get notified when stock falls below this quantity
            </p>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="enableBackorders" className="font-medium">
                Enable Backorders
              </Label>
              <p className="text-sm text-muted-foreground">
                Allow customers to order out-of-stock items
              </p>
            </div>
            <Switch
              id="enableBackorders"
              checked={formData.allowBackorders}
              onCheckedChange={(checked) => setFormData({ ...formData, allowBackorders: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="enablePreorders" className="font-medium">
                Enable Preorders
              </Label>
              <p className="text-sm text-muted-foreground">
                Allow customers to preorder upcoming products
              </p>
            </div>
            <Switch
              id="enablePreorders"
              checked={formData.allowPreorders}
              onCheckedChange={(checked) => setFormData({ ...formData, allowPreorders: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="autoRestock" className="font-medium">
                Auto-Restock
              </Label>
              <p className="text-sm text-muted-foreground">
                Automatically reorder products when stock is low
              </p>
            </div>
            <Switch
              id="autoRestock"
              checked={formData.autoRestock}
              onCheckedChange={(checked) => setFormData({ ...formData, autoRestock: checked })}
            />
          </div>
        </Card>
      </div>

      {/* Automation Settings */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Automation</h3>
        <Card className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="autoShipOrders" className="font-medium">
                Auto-Ship Orders
              </Label>
              <p className="text-sm text-muted-foreground">
                Automatically mark orders as shipped after processing
              </p>
            </div>
            <Switch
              id="autoShipOrders"
              checked={formData.autoMarkAsShipped}
              onCheckedChange={(checked) => setFormData({ ...formData, autoMarkAsShipped: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="autoMarkDelivered" className="font-medium">
                Auto-Mark Delivered
              </Label>
              <p className="text-sm text-muted-foreground">
                Automatically mark orders as delivered after estimated delivery time
              </p>
            </div>
            <Switch
              id="autoMarkDelivered"
              checked={formData.autoMarkAsDelivered}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, autoMarkAsDelivered: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="sendTrackingEmails" className="font-medium">
                Send Tracking Emails
              </Label>
              <p className="text-sm text-muted-foreground">
                Automatically send tracking information to customers
              </p>
            </div>
            <Switch
              id="sendTrackingEmails"
              checked={formData.autoSendTrackingEmails}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, autoSendTrackingEmails: checked })
              }
            />
          </div>
        </Card>
      </div>

      {/* Customer Interaction */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Customer Interaction</h3>
        <Card className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="requireCustomerNotes" className="font-medium">
                Require Customer Notes
              </Label>
              <p className="text-sm text-muted-foreground">
                Make order notes mandatory for customers
              </p>
            </div>
            <Switch
              id="requireCustomerNotes"
              checked={formData.requireOrderNotes}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, requireOrderNotes: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="allowCustomerPickup" className="font-medium">
                Allow Customer Pickup
              </Label>
              <p className="text-sm text-muted-foreground">
                Let customers pick up orders from your location
              </p>
            </div>
            <Switch
              id="allowCustomerPickup"
              checked={formData.allowCustomerPickup}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, allowCustomerPickup: checked })
              }
            />
          </div>

          {formData.allowCustomerPickup && (
            <div className="space-y-4 mt-3">
              <div>
                <Label htmlFor="pickupAddress">Pickup Address</Label>
                <Input
                  id="pickupAddress"
                  value={formData.pickupAddress || ""}
                  onChange={(e) => setFormData({ ...formData, pickupAddress: e.target.value })}
                  placeholder="Enter your pickup address"
                  className="mt-2"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Address where customers can collect their orders
                </p>
              </div>
              <div>
                <Label htmlFor="pickupInstructions">Pickup Instructions</Label>
                <Input
                  id="pickupInstructions"
                  value={formData.pickupInstructions || ""}
                  onChange={(e) => setFormData({ ...formData, pickupInstructions: e.target.value })}
                  placeholder="e.g., Ring bell at entrance"
                  className="mt-2"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Special instructions for customers picking up orders
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Quality Control */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Quality Control</h3>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="requireQualityCheck" className="font-medium">
                Require Quality Check
              </Label>
              <p className="text-sm text-muted-foreground">
                Require manual quality inspection before shipping
              </p>
            </div>
            <Switch
              id="requireQualityCheck"
              checked={formData.enableQualityCheck}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, enableQualityCheck: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="requirePhotosBeforeShipping" className="font-medium">
                Require Photos Before Shipping
              </Label>
              <p className="text-sm text-muted-foreground">
                Require product photos to be uploaded before marking as shipped
              </p>
            </div>
            <Switch
              id="requirePhotosBeforeShipping"
              checked={formData.requirePhotosBeforeShipping}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, requirePhotosBeforeShipping: checked })
              }
            />
          </div>
        </Card>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" disabled={updateSettings.isPending}>
          Cancel
        </Button>
        <Button type="submit" disabled={updateSettings.isPending}>
          {updateSettings.isPending ? (
            <>
              <Save className="h-4 w-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
