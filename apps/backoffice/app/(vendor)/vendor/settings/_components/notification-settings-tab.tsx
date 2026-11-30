"use client";

import { useState, useEffect } from "react";
import { Button } from "@lapsi/ui/components/button";
import { Label } from "@lapsi/ui/components/label";
import { Switch } from "@lapsi/ui/components/switch";
import { Card } from "@lapsi/ui/components/card";
import { Separator } from "@lapsi/ui/components/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@lapsi/ui/components/select";
import { Input } from "@lapsi/ui/components/input";
import { Save, Mail, MessageSquare, Bell } from "lucide-react";
import {
  useGetNotificationSettings,
  useUpdateNotificationSettings,
} from "@lapsi/ecommerce-domain/hooks/use-vendor-settings-api";
import type { UpdateVendorNotificationSettingsDto } from "@lapsi/ecommerce-domain/models/vendor-settings";

export default function NotificationSettingsTab() {
  const { data: settings, isLoading } = useGetNotificationSettings();
  const updateSettings = useUpdateNotificationSettings();

  const [formData, setFormData] = useState<UpdateVendorNotificationSettingsDto>({
    // Email notifications
    emailNewOrder: true,
    emailOrderCancelled: false,
    emailOrderReturned: false,
    emailLowStock: true,
    emailNewReview: true,
    emailNewMessage: true,
    emailPayoutProcessed: true,
    emailProductOutOfStock: true,
    emailDailySummary: false,
    emailWeeklySummary: false,
    emailMonthlySummary: false,
    // SMS notifications
    smsNewOrder: false,
    smsOrderCancelled: false,
    smsLowStock: false,
    smsPayoutProcessed: false,
    smsCriticalAlerts: false,
    // In-app notifications
    inAppNewOrder: true,
    inAppOrderCancelled: true,
    inAppOrderReturned: true,
    inAppLowStock: true,
    inAppNewReview: true,
    inAppNewMessage: true,
    inAppPayoutProcessed: true,
    inAppProductOutOfStock: true,
    // Digest settings
    emailDigestFrequency: "immediate",
    smsDigestFrequency: null,
    quietHours: null,
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        emailNewOrder: settings.emailNewOrder ?? true,
        emailOrderCancelled: settings.emailOrderCancelled ?? false,
        emailOrderReturned: settings.emailOrderReturned ?? false,
        emailLowStock: settings.emailLowStock ?? true,
        emailNewReview: settings.emailNewReview ?? true,
        emailNewMessage: settings.emailNewMessage ?? true,
        emailPayoutProcessed: settings.emailPayoutProcessed ?? true,
        emailProductOutOfStock: settings.emailProductOutOfStock ?? true,
        emailDailySummary: settings.emailDailySummary ?? false,
        emailWeeklySummary: settings.emailWeeklySummary ?? false,
        emailMonthlySummary: settings.emailMonthlySummary ?? false,
        smsNewOrder: settings.smsNewOrder ?? false,
        smsOrderCancelled: settings.smsOrderCancelled ?? false,
        smsLowStock: settings.smsLowStock ?? false,
        smsPayoutProcessed: settings.smsPayoutProcessed ?? false,
        smsCriticalAlerts: settings.smsCriticalAlerts ?? false,
        inAppNewOrder: settings.inAppNewOrder ?? true,
        inAppOrderCancelled: settings.inAppOrderCancelled ?? true,
        inAppOrderReturned: settings.inAppOrderReturned ?? true,
        inAppLowStock: settings.inAppLowStock ?? true,
        inAppNewReview: settings.inAppNewReview ?? true,
        inAppNewMessage: settings.inAppNewMessage ?? true,
        inAppPayoutProcessed: settings.inAppPayoutProcessed ?? true,
        inAppProductOutOfStock: settings.inAppProductOutOfStock ?? true,
        emailDigestFrequency: settings.emailDigestFrequency || "immediate",
        smsDigestFrequency: settings.smsDigestFrequency || null,
        quietHours: settings.quietHours || null,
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
      {/* Email Notifications */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Mail className="h-5 w-5" />
          Email Notifications
        </h3>
        <Card className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">New Orders</Label>
              <p className="text-sm text-muted-foreground">Get notified when you receive new orders</p>
            </div>
            <Switch
              checked={formData.emailNewOrder}
              onCheckedChange={(checked) => setFormData({ ...formData, emailNewOrder: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Order Cancelled</Label>
              <p className="text-sm text-muted-foreground">Get notified when orders are cancelled</p>
            </div>
            <Switch
              checked={formData.emailOrderCancelled}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, emailOrderCancelled: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Order Returned</Label>
              <p className="text-sm text-muted-foreground">Get notified when orders are returned</p>
            </div>
            <Switch
              checked={formData.emailOrderReturned}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, emailOrderReturned: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Low Stock Alerts</Label>
              <p className="text-sm text-muted-foreground">Get notified when products are low in stock</p>
            </div>
            <Switch
              checked={formData.emailLowStock}
              onCheckedChange={(checked) => setFormData({ ...formData, emailLowStock: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">New Reviews</Label>
              <p className="text-sm text-muted-foreground">Get notified when customers leave reviews</p>
            </div>
            <Switch
              checked={formData.emailNewReview}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, emailNewReview: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">New Messages</Label>
              <p className="text-sm text-muted-foreground">Get notified about new customer messages</p>
            </div>
            <Switch
              checked={formData.emailNewMessage}
              onCheckedChange={(checked) => setFormData({ ...formData, emailNewMessage: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Payout Processed</Label>
              <p className="text-sm text-muted-foreground">Get notified when payouts are processed</p>
            </div>
            <Switch
              checked={formData.emailPayoutProcessed}
              onCheckedChange={(checked) => setFormData({ ...formData, emailPayoutProcessed: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Product Out of Stock</Label>
              <p className="text-sm text-muted-foreground">Get notified when products are out of stock</p>
            </div>
            <Switch
              checked={formData.emailProductOutOfStock}
              onCheckedChange={(checked) => setFormData({ ...formData, emailProductOutOfStock: checked })}
            />
          </div>

          <Separator />

          <div className="bg-muted/50 rounded-lg p-3 space-y-3">
            <Label className="font-medium">Summary Reports</Label>

            <div className="flex items-center justify-between">
              <p className="text-sm">Daily Summary</p>
              <Switch
                checked={formData.emailDailySummary}
                onCheckedChange={(checked) => setFormData({ ...formData, emailDailySummary: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <p className="text-sm">Weekly Summary</p>
              <Switch
                checked={formData.emailWeeklySummary}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, emailWeeklySummary: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <p className="text-sm">Monthly Summary</p>
              <Switch
                checked={formData.emailMonthlySummary}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, emailMonthlySummary: checked })
                }
              />
            </div>
          </div>
        </Card>
      </div>

      {/* SMS Notifications */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          SMS Notifications
        </h3>
        <Card className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">New Orders</Label>
              <p className="text-sm text-muted-foreground">Critical: New order alerts via SMS</p>
            </div>
            <Switch
              checked={formData.smsNewOrder}
              onCheckedChange={(checked) => setFormData({ ...formData, smsNewOrder: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Order Cancelled</Label>
              <p className="text-sm text-muted-foreground">Order cancellation alerts via SMS</p>
            </div>
            <Switch
              checked={formData.smsOrderCancelled}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, smsOrderCancelled: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Low Stock Alerts</Label>
              <p className="text-sm text-muted-foreground">Urgent stock alerts via SMS</p>
            </div>
            <Switch
              checked={formData.smsLowStock}
              onCheckedChange={(checked) => setFormData({ ...formData, smsLowStock: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Payout Processed</Label>
              <p className="text-sm text-muted-foreground">Payout processing alerts via SMS</p>
            </div>
            <Switch
              checked={formData.smsPayoutProcessed}
              onCheckedChange={(checked) => setFormData({ ...formData, smsPayoutProcessed: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Critical Alerts</Label>
              <p className="text-sm text-muted-foreground">Critical system notifications via SMS</p>
            </div>
            <Switch
              checked={formData.smsCriticalAlerts}
              onCheckedChange={(checked) => setFormData({ ...formData, smsCriticalAlerts: checked })}
            />
          </div>
        </Card>
      </div>

      {/* In-App Notifications */}
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Bell className="h-5 w-5" />
          In-App Notifications
        </h3>
        <Card className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">New Orders</Label>
              <p className="text-sm text-muted-foreground">Dashboard notification for new orders</p>
            </div>
            <Switch
              checked={formData.inAppNewOrder}
              onCheckedChange={(checked) => setFormData({ ...formData, inAppNewOrder: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Order Cancelled</Label>
              <p className="text-sm text-muted-foreground">Dashboard notification for cancelled orders</p>
            </div>
            <Switch
              checked={formData.inAppOrderCancelled}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, inAppOrderCancelled: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Order Returned</Label>
              <p className="text-sm text-muted-foreground">Dashboard notification for returned orders</p>
            </div>
            <Switch
              checked={formData.inAppOrderReturned}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, inAppOrderReturned: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Low Stock Alerts</Label>
              <p className="text-sm text-muted-foreground">Dashboard notification for low stock</p>
            </div>
            <Switch
              checked={formData.inAppLowStock}
              onCheckedChange={(checked) => setFormData({ ...formData, inAppLowStock: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">New Reviews</Label>
              <p className="text-sm text-muted-foreground">Dashboard notification for new reviews</p>
            </div>
            <Switch
              checked={formData.inAppNewReview}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, inAppNewReview: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">New Messages</Label>
              <p className="text-sm text-muted-foreground">Dashboard notification for customer messages</p>
            </div>
            <Switch
              checked={formData.inAppNewMessage}
              onCheckedChange={(checked) => setFormData({ ...formData, inAppNewMessage: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Payout Processed</Label>
              <p className="text-sm text-muted-foreground">Dashboard notification for processed payouts</p>
            </div>
            <Switch
              checked={formData.inAppPayoutProcessed}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, inAppPayoutProcessed: checked })
              }
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Product Out of Stock</Label>
              <p className="text-sm text-muted-foreground">Dashboard notification for out of stock products</p>
            </div>
            <Switch
              checked={formData.inAppProductOutOfStock}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, inAppProductOutOfStock: checked })
              }
            />
          </div>
        </Card>
      </div>

      {/* Notification Preferences */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
        <Card className="p-4 space-y-4">
          <div>
            <Label htmlFor="digestFrequency">Email Digest Frequency</Label>
            <Select
              value={formData.emailDigestFrequency || "immediate"}
              onValueChange={(value) =>
                setFormData({ ...formData, emailDigestFrequency: value })
              }
            >
              <SelectTrigger id="digestFrequency" className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="immediate">Immediate (Real-time)</SelectItem>
                <SelectItem value="hourly">Hourly Digest</SelectItem>
                <SelectItem value="daily">Daily Digest</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground mt-1">
              How often you want to receive email notifications
            </p>
          </div>

          <Separator />

          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <Label className="font-medium">Quiet Hours</Label>
                <p className="text-sm text-muted-foreground">Disable notifications during specific hours</p>
              </div>
              <Switch
                checked={!!formData.quietHours}
                onCheckedChange={(checked) =>
                  setFormData({
                    ...formData,
                    quietHours: checked ? { startTime: "22:00", endTime: "08:00" } : null
                  })
                }
              />
            </div>

            {formData.quietHours && (
              <div className="grid grid-cols-2 gap-4 mt-3">
                <div>
                  <Label htmlFor="quietHoursStart">Start Time</Label>
                  <Input
                    id="quietHoursStart"
                    type="time"
                    value={formData.quietHours.startTime}
                    onChange={(e) => setFormData({
                      ...formData,
                      quietHours: { ...formData.quietHours!, startTime: e.target.value }
                    })}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="quietHoursEnd">End Time</Label>
                  <Input
                    id="quietHoursEnd"
                    type="time"
                    value={formData.quietHours.endTime}
                    onChange={(e) => setFormData({
                      ...formData,
                      quietHours: { ...formData.quietHours!, endTime: e.target.value }
                    })}
                    className="mt-2"
                  />
                </div>
              </div>
            )}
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
              Save Preferences
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
