"use client";

import { useState } from "react";
import { Button } from "@lapsi/ui/components/button";
import { Card } from "@lapsi/ui/components/card";
import { Badge } from "@lapsi/ui/components/badge";
import { Input } from "@lapsi/ui/components/input";
import { Label } from "@lapsi/ui/components/label";
import { Textarea } from "@lapsi/ui/components/textarea";
import { Switch } from "@lapsi/ui/components/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@lapsi/ui/components/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@lapsi/ui/components/select";
import { Separator } from "@lapsi/ui/components/separator";
import { Plus, Edit, Trash2, Truck, CheckCircle, XCircle } from "lucide-react";
import {
  useGetShippingMethods,
  useCreateShippingMethod,
  useUpdateShippingMethod,
  useDeleteShippingMethod,
} from "@lapsi/ecommerce-domain/hooks/use-vendor-settings-api";
import type {
  CreateVendorShippingMethodDto,
  UpdateVendorShippingMethodDto,
  VendorShippingMethodDto,
} from "@lapsi/ecommerce-domain/models/vendor-settings";

export default function ShippingMethodsTab() {
  const { data: methods, isLoading } = useGetShippingMethods();
  const createMethod = useCreateShippingMethod();
  const updateMethod = useUpdateShippingMethod();
  const deleteMethod = useDeleteShippingMethod();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingMethod, setEditingMethod] = useState<VendorShippingMethodDto | null>(null);

  const [createForm, setCreateForm] = useState<CreateVendorShippingMethodDto>({
    methodName: "",
    description: "",
    shippingCost: 0,
    freeShippingThreshold: undefined,
    estimatedDeliveryTime: "",
    isNationwide: true,
    coveredProvinces: [],
    coveredDistricts: [],
    isActive: true,
    displayOrder: undefined,
    maxWeightKg: undefined,
    maxDimensionCm: undefined,
  });

  const [updateForm, setUpdateForm] = useState<UpdateVendorShippingMethodDto>({
    methodName: "",
    description: "",
    shippingCost: 0,
    freeShippingThreshold: undefined,
    estimatedDeliveryTime: "",
    isNationwide: true,
    coveredProvinces: [],
    coveredDistricts: [],
    isActive: true,
    displayOrder: undefined,
    maxWeightKg: undefined,
    maxDimensionCm: undefined,
  });

  const handleCreate = async () => {
    await createMethod.mutateAsync(createForm);
    setShowCreateModal(false);
    resetCreateForm();
  };

  const handleUpdate = async () => {
    if (!editingMethod) return;
    await updateMethod.mutateAsync({
      id: editingMethod.id,
      data: updateForm,
    });
    setShowEditModal(false);
    setEditingMethod(null);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this shipping method?")) {
      await deleteMethod.mutateAsync(id);
    }
  };

  const openEditModal = (method: VendorShippingMethodDto) => {
    setEditingMethod(method);
    setUpdateForm({
      methodName: method.methodName,
      description: method.description,
      shippingCost: method.shippingCost,
      freeShippingThreshold: method.freeShippingThreshold,
      estimatedDeliveryTime: method.estimatedDeliveryTime,
      isNationwide: method.isNationwide,
      coveredProvinces: method.coveredProvinces || [],
      coveredDistricts: method.coveredDistricts || [],
      isActive: method.isActive,
      displayOrder: method.displayOrder,
      maxWeightKg: method.maxWeightKg,
      maxDimensionCm: method.maxDimensionCm,
    });
    setShowEditModal(true);
  };

  const resetCreateForm = () => {
    setCreateForm({
      methodName: "",
      description: "",
      shippingCost: 0,
      freeShippingThreshold: undefined,
      estimatedDeliveryTime: "",
      isNationwide: true,
      coveredProvinces: [],
      coveredDistricts: [],
      isActive: true,
      displayOrder: undefined,
      maxWeightKg: undefined,
      maxDimensionCm: undefined,
    });
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Shipping Methods</h3>
          <p className="text-sm text-muted-foreground">
            Configure shipping options for your products
          </p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Shipping Method
        </Button>
      </div>

      {/* Shipping Methods List */}
      {methods && methods.length === 0 ? (
        <Card className="p-12 text-center">
          <Truck className="h-12 w-12 mx-auto mb-4 opacity-20" />
          <p className="text-muted-foreground">No shipping methods configured</p>
          <p className="text-sm text-muted-foreground">Add a shipping method to start offering delivery</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {methods?.map((method: VendorShippingMethodDto) => (
            <Card key={method.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold">{method.methodName}</h4>
                    <Badge variant={method.isActive ? "default" : "secondary"}>
                      {method.isActive ? (
                        <>
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Active
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3 w-3 mr-1" />
                          Inactive
                        </>
                      )}
                    </Badge>
                    {method.freeShippingThreshold && (
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                        Free Shipping Available
                      </Badge>
                    )}
                  </div>

                  {method.description && (
                    <p className="text-sm text-muted-foreground mb-3">{method.description}</p>
                  )}

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div>
                      <span className="text-muted-foreground">Base Cost:</span>
                      <p className="font-medium">NPR {method.shippingCost.toFixed(2)}</p>
                    </div>
                    {method.estimatedDeliveryTime && (
                      <div>
                        <span className="text-muted-foreground">Delivery Time:</span>
                        <p className="font-medium">{method.estimatedDeliveryTime}</p>
                      </div>
                    )}
                    {method.freeShippingThreshold && (
                      <div>
                        <span className="text-muted-foreground">Free Above:</span>
                        <p className="font-medium">NPR {method.freeShippingThreshold}</p>
                      </div>
                    )}
                  </div>

                  {method.coveredProvinces && method.coveredProvinces.length > 0 && (
                    <div className="mt-3">
                      <span className="text-xs text-muted-foreground">Coverage:</span>
                      <p className="text-sm">
                        {method.coveredProvinces.join(", ")}
                        {method.coveredDistricts && method.coveredDistricts.length > 0 && (
                          <span className="text-muted-foreground">
                            {" "}
                            ({method.coveredDistricts.length} districts)
                          </span>
                        )}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => openEditModal(method)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(method.id)}
                    disabled={deleteMethod.isPending}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create Shipping Method Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add Shipping Method</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="create-name">Method Name *</Label>
                <Input
                  id="create-name"
                  value={createForm.methodName}
                  onChange={(e) => setCreateForm({ ...createForm, methodName: e.target.value })}
                  placeholder="e.g., Standard Delivery"
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="create-description">Description</Label>
                <Textarea
                  id="create-description"
                  value={createForm.description || ""}
                  onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })}
                  placeholder="Describe this shipping method"
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="create-baseCost">Base Cost (NPR) *</Label>
                <Input
                  id="create-baseCost"
                  type="number"
                  step="0.01"
                  value={createForm.shippingCost}
                  onChange={(e) => setCreateForm({ ...createForm, shippingCost:parseFloat(e.target.value) })}
                />
              </div>

              <div className="col-span-2 grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="create-deliveryTime">Estimated Delivery Time</Label>
                  <Input
                    id="create-deliveryTime"
                    type="text"
                    value={createForm.estimatedDeliveryTime || ""}
                    onChange={(e) =>
                      setCreateForm({ ...createForm, estimatedDeliveryTime: e.target.value })
                    }
                    placeholder="e.g., 3-5 days"
                  />
                </div>
              </div>

              <div className="col-span-2 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Active</Label>
                    <p className="text-xs text-muted-foreground">Make this method available to customers</p>
                  </div>
                  <Switch
                    checked={createForm.isActive}
                    onCheckedChange={(checked) => setCreateForm({ ...createForm, isActive: checked })}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Free Shipping Eligible</Label>
                    <p className="text-xs text-muted-foreground">Offer free shipping above threshold</p>
                  </div>
                  <Switch
                    checked={!!createForm.freeShippingThreshold}
                    onCheckedChange={(checked) =>
                      setCreateForm({ ...createForm, freeShippingThreshold: checked ? 0 : undefined })
                    }
                  />
                </div>

                {!!createForm.freeShippingThreshold && (
                  <div>
                    <Label htmlFor="create-freeThreshold">Free Shipping Threshold (NPR)</Label>
                    <Input
                      id="create-freeThreshold"
                      type="number"
                      step="0.01"
                      value={createForm.freeShippingThreshold || ""}
                      onChange={(e) =>
                        setCreateForm({ ...createForm, freeShippingThreshold: parseFloat(e.target.value) })
                      }
                      placeholder="Minimum order value for free shipping"
                    />
                  </div>
                )}

                <Separator />

                {/* Weight-Based Pricing - Temporarily disabled, not in schema
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Weight-Based Pricing</Label>
                    <p className="text-xs text-muted-foreground">Charge based on package weight</p>
                  </div>
                </div>
                */}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={createMethod.isPending}>
              {createMethod.isPending ? "Creating..." : "Create Method"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Shipping Method Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Shipping Method</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="edit-name">Method Name *</Label>
                <Input
                  id="edit-name"
                  value={updateForm.methodName}
                  onChange={(e) => setUpdateForm({ ...updateForm, methodName: e.target.value })}
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={updateForm.description || ""}
                  onChange={(e) => setUpdateForm({ ...updateForm, description: e.target.value })}
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="edit-baseCost">Base Cost (NPR) *</Label>
                <Input
                  id="edit-baseCost"
                  type="number"
                  step="0.01"
                  value={updateForm.shippingCost}
                  onChange={(e) => setUpdateForm({ ...updateForm, shippingCost:parseFloat(e.target.value) })}
                />
              </div>

              <div className="col-span-2 grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-deliveryTime">Estimated Delivery Time</Label>
                  <Input
                    id="edit-deliveryTime"
                    type="text"
                    value={updateForm.estimatedDeliveryTime || ""}
                    onChange={(e) =>
                      setUpdateForm({ ...updateForm, estimatedDeliveryTime: e.target.value })
                    }
                    placeholder="e.g., 3-5 days"
                  />
                </div>
              </div>

              <div className="col-span-2 space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Active</Label>
                  <Switch
                    checked={updateForm.isActive}
                    onCheckedChange={(checked) => setUpdateForm({ ...updateForm, isActive: checked })}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <Label>Free Shipping Eligible</Label>
                  <Switch
                    checked={!!updateForm.freeShippingThreshold}
                    onCheckedChange={(checked) =>
                      setUpdateForm({ ...updateForm, freeShippingThreshold: checked ? 0 : undefined })
                    }
                  />
                </div>

                {!!updateForm.freeShippingThreshold && (
                  <div>
                    <Label htmlFor="edit-freeThreshold">Free Shipping Threshold (NPR)</Label>
                    <Input
                      id="edit-freeThreshold"
                      type="number"
                      step="0.01"
                      value={updateForm.freeShippingThreshold || ""}
                      onChange={(e) =>
                        setUpdateForm({ ...updateForm, freeShippingThreshold: parseFloat(e.target.value) })
                      }
                    />
                  </div>
                )}

                {/* Weight-Based Pricing - Temporarily disabled, not in schema */}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={updateMethod.isPending}>
              {updateMethod.isPending ? "Updating..." : "Update Method"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
