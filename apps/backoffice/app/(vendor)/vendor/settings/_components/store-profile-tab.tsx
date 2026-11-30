"use client";

import type {
  BusinessHourDto,
  SetVacationModeDto,
  UpdateVendorStoreSettingsDto,
} from "@lapsi/ecommerce-domain/models/vendor-settings";
import {
  useGetStoreSettings,
  useSetVacationMode,
  useUpdateStoreSettings,
} from "@lapsi/ecommerce-domain/hooks/use-vendor-settings-api";
import { AnyType } from "@lapsi/shared/types/any-type";
import { Alert, AlertDescription } from "@lapsi/ui/components/alert";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Card } from "@lapsi/ui/components/card";
import { Input } from "@lapsi/ui/components/input";
import { Label } from "@lapsi/ui/components/label";
import { Separator } from "@lapsi/ui/components/separator";
import { Switch } from "@lapsi/ui/components/switch";
import { Textarea } from "@lapsi/ui/components/textarea";
import { AlertCircle, ImageIcon, Plus, Save, Upload, X } from "lucide-react";
import { useEffect, useState } from "react";

const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export default function StoreProfileTab() {
  const { data: settings, isLoading } = useGetStoreSettings();
  const updateSettings = useUpdateStoreSettings();
  const setVacationMode = useSetVacationMode();

  const [formData, setFormData] = useState<UpdateVendorStoreSettingsDto>({
    storeName: "",
    storeDescription: "",
    logoFileId: undefined,
    bannerFileId: undefined,
    // contactEmail: "",
    // contactPhone: "",
    businessHours: [],
    socialMediaLinks: {},
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",
  });

  const [vacationMode, setVacationModeState] = useState({
    enabled: false,
    message: "",
    returnDate: "",
  });

  const [businessHours, setBusinessHours] = useState<BusinessHourDto[]>([]);

  useEffect(() => {
    if (settings) {
      setFormData({
        storeName: settings.storeName || "",
        storeDescription: settings.storeDescription || "",
        logoFileId: settings.logoFileId,
        bannerFileId: settings.bannerFileId,
        // storeUrl:settings.storeUrl || "",
        // contactEmail: settings.contactEmail || "",
        // contactPhone: settings.contactPhone || "",
        businessHours: settings.businessHours || [],
        socialMediaLinks: settings.socialMediaLinks || {},
        metaTitle: settings.metaTitle || "",
        metaDescription: settings.metaDescription || "",
        metaKeywords: settings.metaKeywords || "",
      });

      setBusinessHours(settings.businessHours || []);
      setVacationModeState({
        enabled: settings.isVacationMode || false,
        message: settings.vacationMessage || "",
        returnDate: settings.vacationEndDate || "",
      });
    }
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings.mutateAsync({
      ...formData,
      businessHours,
    });
  };

  const handleVacationModeToggle = async () => {
    const dto: SetVacationModeDto = {
      isVacationMode: !vacationMode.enabled,
      vacationMessage: vacationMode.message || undefined,
      vacationStartDate: undefined, // Not captured in current form
      vacationEndDate: vacationMode.returnDate || undefined,
    };
    await setVacationMode.mutateAsync(dto);
    setVacationModeState({ ...vacationMode, enabled: !vacationMode.enabled });
  };

  const addBusinessHour = () => {
    setBusinessHours([
      ...businessHours,
      {
        dayOfWeek: 1, // Monday
        openTime: "09:00",
        closeTime: "18:00",
        isClosed: false,
      },
    ]);
  };

  const updateBusinessHour = (index: number, field: keyof BusinessHourDto, value: any) => {
    const updated = [...businessHours];
    updated[index] = { ...updated[index], [field]: value } as BusinessHourDto;
    setBusinessHours(updated);
  };

  const removeBusinessHour = (index: number) => {
    setBusinessHours(businessHours.filter((_, i) => i !== index));
  };

  const addSocialMedia = (platform: string, url: string) => {
    setFormData({
      ...formData,
      socialMediaLinks: {
        ...formData.socialMediaLinks,
        [platform]: url,
      },
    });
  };

  const removeSocialMedia = (platform: string) => {
    const { [platform]: _, ...rest } = formData.socialMediaLinks || {};
    setFormData({
      ...formData,
      socialMediaLinks: rest,
    });
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Label htmlFor="storeName">Store Name *</Label>
            <Input
              id="storeName"
              value={formData.storeName || ""}
              onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
              placeholder="Your store name"
              required
            />
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="storeDescription">Store Description</Label>
            <Textarea
              id="storeDescription"
              value={formData.storeDescription || ""}
              onChange={(e) => setFormData({ ...formData, storeDescription: e.target.value })}
              placeholder="Describe your store and products"
              rows={4}
            />
          </div>

          {/* Store URL Slug - Temporarily disabled, not in schema
          <div>
            <Label htmlFor="storeUrl">Store URL Slug</Label>
            <Input
              id="storeUrl"
              placeholder="your-store-name"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Your store will be accessible at: kalankash.com/stores/your-store
            </p>
          </div>
          */}

          {/* <div>
            <Label htmlFor="contactEmail">Contact Email *</Label>
            <Input
              id="contactEmail"
              type="email"
              value={formData.contactEmail || ""}
              onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
              placeholder="store@example.com"
              required
            />
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="contactPhone">Contact Phone</Label>
            <Input
              id="contactPhone"
              value={formData.contactPhone || ""}
              onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
              placeholder="+977 9812345678"
            />
          </div> */}
        </div>
      </div>

      <Separator />

      {/* Branding */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Branding</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label>Store Logo</Label>
            <div className="mt-2 flex items-center gap-4">
              {settings?.logoFileId ? (
                <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center border">
                  <ImageIcon className="h-8 w-8 text-gray-400" />
                </div>
              ) : (
                <div className="w-24 h-24 bg-gray-50 rounded-lg flex items-center justify-center border border-dashed">
                  <ImageIcon className="h-8 w-8 text-gray-300" />
                </div>
              )}
              <Button type="button" variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Upload Logo
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Recommended: 400x400px, PNG or JPG
            </p>
          </div>

          <div>
            <Label>Store Banner</Label>
            <div className="mt-2 flex items-center gap-4">
              {settings?.bannerFileId ? (
                <div className="w-32 h-24 bg-gray-100 rounded-lg flex items-center justify-center border">
                  <ImageIcon className="h-8 w-8 text-gray-400" />
                </div>
              ) : (
                <div className="w-32 h-24 bg-gray-50 rounded-lg flex items-center justify-center border border-dashed">
                  <ImageIcon className="h-8 w-8 text-gray-300" />
                </div>
              )}
              <Button type="button" variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Upload Banner
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Recommended: 1920x400px, PNG or JPG
            </p>
          </div>
        </div>
      </div>

      <Separator />

      {/* Business Hours */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Business Hours</h3>
          <Button type="button" onClick={addBusinessHour} variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Hours
          </Button>
        </div>

        {businessHours.length === 0 ? (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              No business hours set. Add your operating hours to let customers know when you're available.
            </AlertDescription>
          </Alert>
        ) : (
          <div className="space-y-3">
            {businessHours.map((hour, index) => (
              <Card key={index} className="p-4">
                <div className="grid grid-cols-12 gap-3 items-center">
                  <div className="col-span-3">
                    <Label className="text-xs">Day</Label>
                    <select
                      value={hour.dayOfWeek}
                      onChange={(e) =>
                        updateBusinessHour(index, "dayOfWeek", e.target.value as typeof DAYS_OF_WEEK[number])
                      }
                      className="w-full mt-1 px-3 py-2 border rounded-md text-sm"
                    >
                      {DAYS_OF_WEEK.map((day) => (
                        <option key={day} value={day}>
                          {day}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-3">
                    <Label className="text-xs">Open Time</Label>
                    <Input
                      type="time"
                      value={hour.openTime || ""}
                      onChange={(e) => updateBusinessHour(index, "openTime", e.target.value)}
                      disabled={hour.isClosed}
                      className="mt-1"
                    />
                  </div>

                  <div className="col-span-3">
                    <Label className="text-xs">Close Time</Label>
                    <Input
                      type="time"
                      value={hour.closeTime || ""}
                      onChange={(e) => updateBusinessHour(index, "closeTime", e.target.value)}
                      disabled={hour.isClosed}
                      className="mt-1"
                    />
                  </div>

                  <div className="col-span-2 flex items-end pb-2">
                    <div className="flex items-center space-x-2">
                      <Switch
                        id={`closed-${index}`}
                        checked={hour.isClosed}
                        onCheckedChange={(checked) => updateBusinessHour(index, "isClosed", checked)}
                      />
                      <Label htmlFor={`closed-${index}`} className="text-xs font-normal">
                        Closed
                      </Label>
                    </div>
                  </div>

                  <div className="col-span-1 flex items-end pb-2">
                    <Button
                      type="button"
                      onClick={() => removeBusinessHour(index)}
                      variant="ghost"
                      size="sm"
                    >
                      <X className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Separator />

      {/* Social Media Links */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Social Media</h3>
        <div className="space-y-3">
          {Object.entries(formData.socialMediaLinks || {}).map(([platform, url]: AnyType) => (
            <div key={platform} className="flex items-center gap-2">
              <Input
                value={platform}
                disabled
                className="w-32"
                placeholder="Platform"
              />
              <Input value={url} disabled placeholder="URL" className="flex-1" />
              <Button
                type="button"
                onClick={() => removeSocialMedia(platform)}
                variant="ghost"
                size="sm"
              >
                <X className="h-4 w-4 text-red-600" />
              </Button>
            </div>
          ))}
          <div className="flex items-center gap-2">
            <Input
              id="social-platform"
              placeholder="Platform (e.g., Facebook)"
              className="w-32"
            />
            <Input id="social-url" placeholder="URL" className="flex-1" />
            <Button
              type="button"
              onClick={() => {
                const platformInput = document.getElementById("social-platform") as HTMLInputElement;
                const urlInput = document.getElementById("social-url") as HTMLInputElement;
                if (platformInput.value && urlInput.value) {
                  addSocialMedia(platformInput.value, urlInput.value);
                  platformInput.value = "";
                  urlInput.value = "";
                }
              }}
              variant="outline"
              size="sm"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <Separator />

      {/* SEO Settings */}
      <div>
        <h3 className="text-lg font-semibold mb-4">SEO Settings</h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="metaTitle">Meta Title</Label>
            <Input
              id="metaTitle"
              value={formData.metaTitle || ""}
              onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
              placeholder="Store title for search engines"
              maxLength={60}
            />
            <p className="text-xs text-muted-foreground mt-1">
              {formData.metaTitle?.length || 0}/60 characters
            </p>
          </div>

          <div>
            <Label htmlFor="metaDescription">Meta Description</Label>
            <Textarea
              id="metaDescription"
              value={formData.metaDescription || ""}
              onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
              placeholder="Store description for search engines"
              rows={3}
              maxLength={160}
            />
            <p className="text-xs text-muted-foreground mt-1">
              {formData.metaDescription?.length || 0}/160 characters
            </p>
          </div>

          <div>
            <Label htmlFor="metaKeywords">Meta Keywords</Label>
            <Input
              id="metaKeywords"
              value={formData.metaKeywords || ""}
              onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
              placeholder="keyword1, keyword2, keyword3"
            />
          </div>
        </div>
      </div>

      <Separator />

      {/* Vacation Mode */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Vacation Mode</h3>
        <Card className={`p-4 ${vacationMode.enabled ? "border-yellow-300 bg-yellow-50" : ""}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Switch
                checked={vacationMode.enabled}
                onCheckedChange={handleVacationModeToggle}
                disabled={setVacationMode.isPending}
              />
              <div>
                <p className="font-medium">
                  {vacationMode.enabled ? "Vacation Mode Active" : "Vacation Mode Inactive"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {vacationMode.enabled
                    ? "Your store is currently in vacation mode"
                    : "Enable to temporarily pause new orders"}
                </p>
              </div>
            </div>
            {vacationMode.enabled && <Badge variant="secondary">Active</Badge>}
          </div>

          {vacationMode.enabled && (
            <div className="space-y-3">
              <div>
                <Label htmlFor="vacationMessage">Vacation Message</Label>
                <Textarea
                  id="vacationMessage"
                  value={vacationMode.message}
                  onChange={(e) => setVacationModeState({ ...vacationMode, message: e.target.value })}
                  placeholder="Let your customers know when you'll be back"
                  rows={2}
                />
              </div>
              <div>
                <Label htmlFor="returnDate">Expected Return Date</Label>
                <Input
                  id="returnDate"
                  type="date"
                  value={vacationMode.returnDate}
                  onChange={(e) => setVacationModeState({ ...vacationMode, returnDate: e.target.value })}
                />
              </div>
            </div>
          )}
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
              Save Changes
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
