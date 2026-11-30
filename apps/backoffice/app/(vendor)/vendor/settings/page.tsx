"use client";

import { useState } from "react";
import { Card } from "@lapsi/ui/components/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@lapsi/ui/components/tabs";
import { SkeletonCard } from "@lapsi/ui/components/skeleton";
import { Store, FileText, Truck, Settings, Bell, Users } from "lucide-react";
import { useGetSettingsOverview } from "@lapsi/ecommerce-domain/hooks/use-vendor-settings-api";

// Tab components
import StoreProfileTab from "./_components/store-profile-tab";
import PoliciesTab from "./_components/policies-tab";
import ShippingMethodsTab from "./_components/shipping-methods-tab";
import OperationalSettingsTab from "./_components/operational-settings-tab";
import NotificationSettingsTab from "./_components/notification-settings-tab";
import TeamManagementTab from "./_components/team-management-tab";

export default function VendorSettingsPage() {
  const [activeTab, setActiveTab] = useState("store-profile");
  const { data: overview, isLoading } = useGetSettingsOverview();

  if (isLoading) {
    return (
      <div className="space-y-6 p-6">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Store Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your store profile, policies, shipping, and team members
          </p>
        </div>
      </div>

      {/* Settings Tabs */}
      <Card className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6 mb-6">
            <TabsTrigger value="store-profile" className="flex items-center gap-2">
              <Store className="h-4 w-4" />
              <span className="hidden sm:inline">Store Profile</span>
            </TabsTrigger>
            <TabsTrigger value="policies" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Policies</span>
            </TabsTrigger>
            <TabsTrigger value="shipping" className="flex items-center gap-2">
              <Truck className="h-4 w-4" />
              <span className="hidden sm:inline">Shipping</span>
            </TabsTrigger>
            <TabsTrigger value="operational" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Operational</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="team" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Team</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="store-profile">
            <StoreProfileTab />
          </TabsContent>

          <TabsContent value="policies">
            <PoliciesTab />
          </TabsContent>

          <TabsContent value="shipping">
            <ShippingMethodsTab />
          </TabsContent>

          <TabsContent value="operational">
            <OperationalSettingsTab />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationSettingsTab />
          </TabsContent>

          <TabsContent value="team">
            <TeamManagementTab />
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
