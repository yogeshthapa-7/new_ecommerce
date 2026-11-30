"use client";

import type {
  InviteTeamMemberDto,
  UpdateTeamMemberDto,
  VendorTeamMemberDto,
} from "@lapsi/ecommerce-domain/models/vendor-settings";
import { TEAM_PERMISSIONS, TEAM_ROLES } from "@lapsi/ecommerce-domain/models/vendor-settings";
import {
  useGetTeamMembers,
  useInviteTeamMember,
  useRemoveTeamMember,
  useResendInvitation,
  useUpdateTeamMember,
} from "@lapsi/ecommerce-domain/hooks/use-vendor-settings-api";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Card } from "@lapsi/ui/components/card";
import { Checkbox } from "@lapsi/ui/components/checkbox";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@lapsi/ui/components/dialog";
import { Input } from "@lapsi/ui/components/input";
import { Label } from "@lapsi/ui/components/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@lapsi/ui/components/select";
import { Separator } from "@lapsi/ui/components/separator";
import {
  Clock,
  Edit,
  Mail,
  Plus,
  Send,
  Trash2,
  UserCheck,
  Users as UsersIcon,
  UserX,
} from "lucide-react";
import { useState } from "react";

const roleDescriptions = {
  owner: "Full access to all features and settings",
  manager: "Manage products, orders, and team members",
  staff: "Process orders and manage inventory",
  viewer: "View-only access to reports and data",
};

const permissionDescriptions = {
  manage_products: "Create, edit, and delete products",
  manage_orders: "View and process orders",
  manage_inventory: "Update stock levels and inventory",
  view_analytics: "Access sales reports and analytics",
  manage_settings: "Modify store settings and policies",
  manage_team: "Invite and manage team members",
};

export default function TeamManagementTab() {
  const { data: members, isLoading } = useGetTeamMembers();
  const inviteMember = useInviteTeamMember();
  const updateMember = useUpdateTeamMember();
  const removeMember = useRemoveTeamMember();
  const resendInvitation = useResendInvitation();

  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingMember, setEditingMember] = useState<VendorTeamMemberDto | null>(null);

  const [inviteForm, setInviteForm] = useState<InviteTeamMemberDto>({
    email: "",
    fullName: "",
    role: "staff",
    permissions: [],
  });

  const [updateForm, setUpdateForm] = useState<UpdateTeamMemberDto>({
    fullName: "",
    role: "staff",
    permissions: [],
    isActive: true,
  });

  const handleInvite = async () => {
    await inviteMember.mutateAsync(inviteForm);
    setShowInviteModal(false);
    resetInviteForm();
  };

  const handleUpdate = async () => {
    if (!editingMember) return;
    await updateMember.mutateAsync({
      id: editingMember.id,
      data: updateForm,
    });
    setShowEditModal(false);
    setEditingMember(null);
  };

  const handleRemove = async (id: number) => {
    if (confirm("Are you sure you want to remove this team member?")) {
      await removeMember.mutateAsync(id);
    }
  };

  const handleResendInvitation = async (id: number) => {
    await resendInvitation.mutateAsync(id);
  };

  const openEditModal = (member: VendorTeamMemberDto) => {
    setEditingMember(member);
    setUpdateForm({
      fullName: member.fullName,
      role: member.role,
      permissions: member.permissions || [],
      isActive: member.isActive,
    });
    setShowEditModal(true);
  };

  const resetInviteForm = () => {
    setInviteForm({
      email: "",
      fullName: "",
      role: "staff",
      permissions: [],
    });
  };

  const toggleInvitePermission = (permission: string) => {
    const current = inviteForm.permissions || [];
    if (current.includes(permission)) {
      setInviteForm({ ...inviteForm, permissions: current.filter((p) => p !== permission) });
    } else {
      setInviteForm({ ...inviteForm, permissions: [...current, permission] });
    }
  };

  const toggleUpdatePermission = (permission: string) => {
    const current = updateForm.permissions || [];
    if (current.includes(permission)) {
      setUpdateForm({ ...updateForm, permissions: current.filter((p) => p !== permission) });
    } else {
      setUpdateForm({ ...updateForm, permissions: [...current, permission] });
    }
  };

  const getStatusBadge = (member: VendorTeamMemberDto) => {
    if (!member.isActive) {
      return (
        <Badge variant="secondary">
          <UserX className="h-3 w-3 mr-1" />
          Inactive
        </Badge>
      );
    }

    switch (member.invitationStatus) {
      case "pending":
        return (
          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        );
      case "accepted":
        return (
          <Badge variant="default">
            <UserCheck className="h-3 w-3 mr-1" />
            Active
          </Badge>
        );
      case "expired":
        return (
          <Badge variant="destructive">
            <UserX className="h-3 w-3 mr-1" />
            Expired
          </Badge>
        );
      default:
        return null;
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Team Members</h3>
          <p className="text-sm text-muted-foreground">
            Invite and manage your store team members
          </p>
        </div>
        <Button onClick={() => setShowInviteModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Invite Team Member
        </Button>
      </div>

      {/* Team Members List */}
      {members && members.length === 0 ? (
        <Card className="p-12 text-center">
          <UsersIcon className="h-12 w-12 mx-auto mb-4 opacity-20" />
          <p className="text-muted-foreground">No team members yet</p>
          <p className="text-sm text-muted-foreground">Invite team members to help manage your store</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {members?.map((member) => (
            <Card key={member.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold">{member.fullName}</h4>
                    {getStatusBadge(member)}
                    <Badge variant="outline">{member.role}</Badge>
                  </div>

                  <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      {member.email}
                    </div>

                    {member.permissions && member.permissions.length > 0 && (
                      <div className="mt-2">
                        <span className="text-xs text-muted-foreground">Permissions:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {member.permissions.map((perm) => (
                            <Badge key={perm} variant="secondary" className="text-xs">
                              {perm.replace(/_/g, " ")}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* {member.invitationStatus === "pending" && member.invitationExpiresAt && (
                      <p className="text-xs text-yellow-600 mt-2">
                        Invitation expires:{" "}
                        {new Date(member.invitationExpiresAt).toLocaleDateString()}
                      </p>
                    )}

                    {member.lastActiveAt && (
                      <p className="text-xs text-muted-foreground">
                        Last active: {new Date(member.lastActiveAt).toLocaleDateString()}
                      </p>
                    )} */}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {member.invitationStatus === "pending" && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleResendInvitation(member.id)}
                      disabled={resendInvitation.isPending}
                    >
                      <Send className="h-4 w-4 mr-1" />
                      Resend
                    </Button>
                  )}
                  <Button variant="outline" size="sm" onClick={() => openEditModal(member)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleRemove(member.id)}
                    disabled={removeMember.isPending}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Invite Team Member Modal */}
      <Dialog open={showInviteModal} onOpenChange={setShowInviteModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Invite Team Member</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="invite-name">Full Name *</Label>
              <Input
                id="invite-name"
                value={inviteForm.fullName}
                onChange={(e) => setInviteForm({ ...inviteForm, fullName: e.target.value })}
                placeholder="John Doe"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="invite-email">Email Address *</Label>
              <Input
                id="invite-email"
                type="email"
                value={inviteForm.email}
                onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                placeholder="john@example.com"
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-1">
                An invitation will be sent to this email address
              </p>
            </div>

            <div>
              <Label htmlFor="invite-role">Role *</Label>
              <Select
                value={inviteForm.role}
                onValueChange={(value) =>
                  setInviteForm({ ...inviteForm, role: value })
                }
              >
                <SelectTrigger id="invite-role" className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TEAM_ROLES.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      <div>
                        <p className="font-medium capitalize">{role.label}</p>
                        <p className="text-xs text-muted-foreground">
                          {roleDescriptions[role.value.toLocaleLowerCase() as keyof typeof roleDescriptions]}
                        </p>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div>
              <Label className="mb-3 block">Permissions</Label>
              <div className="space-y-3">
                {TEAM_PERMISSIONS.map((permission) => (
                  <div key={permission.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`invite-${permission.value}`}
                      checked={(inviteForm.permissions || []).includes(permission.value)}
                      onCheckedChange={() => toggleInvitePermission(permission.value)}
                    />
                    <div className="flex-1">
                      <Label
                        htmlFor={`invite-${permission.value}`}
                        className="text-sm font-medium cursor-pointer"
                      >
                        {permission.label}
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        {permissionDescriptions[permission.value as keyof typeof permissionDescriptions]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowInviteModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleInvite} disabled={inviteMember.isPending}>
              {inviteMember.isPending ? "Sending..." : "Send Invitation"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Team Member Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Team Member</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="update-name">Full Name *</Label>
              <Input
                id="update-name"
                value={updateForm.fullName}
                onChange={(e) => setUpdateForm({ ...updateForm, fullName: e.target.value })}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="update-role">Role *</Label>
              <Select
                value={updateForm.role}
                onValueChange={(value) =>
                  setUpdateForm({ ...updateForm, role: value })
                }
              >
                <SelectTrigger id="update-role" className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TEAM_ROLES.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      <div>
                        <p className="font-medium capitalize">{role.label}</p>
                        <p className="text-xs text-muted-foreground">
                          {roleDescriptions[role.value.toLocaleLowerCase() as keyof typeof roleDescriptions]}
                        </p>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div>
              <Label className="mb-3 block">Permissions</Label>
              <div className="space-y-3">
                {TEAM_PERMISSIONS.map((permission) => (
                  <div key={permission.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`update-${permission.value}`}
                      checked={(updateForm.permissions || []).includes(permission.value)}
                      onCheckedChange={() => toggleUpdatePermission(permission.value)}
                    />
                    <div className="flex-1">
                      <Label
                        htmlFor={`update-${permission.value}`}
                        className="text-sm font-medium cursor-pointer"
                      >
                        {permission.label}
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        {permissionDescriptions[permission.value as keyof typeof permissionDescriptions]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Active Status</Label>
                <p className="text-sm text-muted-foreground">Deactivate to temporarily suspend access</p>
              </div>
              <Checkbox
                checked={updateForm.isActive}
                onCheckedChange={(checked) =>
                  setUpdateForm({ ...updateForm, isActive: checked as boolean })
                }
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={updateMember.isPending}>
              {updateMember.isPending ? "Updating..." : "Update Member"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
