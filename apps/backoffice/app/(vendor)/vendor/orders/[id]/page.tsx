"use client";

import {
  OrderDto,
  OrderItemDto,
  OrderStatusColors,
} from "@lapsi/ecommerce-domain/models/vendor-order";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { useVendorOrdersApi } from "@lapsi/shared/hooks/use-vendor-orders-api";
import { formatCurrency, formatDateTime } from "@lapsi/shared/utils/format";
import Error500 from "@lapsi/ui/blocks/error-pages/500";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@lapsi/ui/components/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@lapsi/ui/components/dialog";
import { Label } from "@lapsi/ui/components/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@lapsi/ui/components/select";
import { Separator } from "@lapsi/ui/components/separator";
import { SkeletonCard } from "@lapsi/ui/components/skeleton";
import { Textarea } from "@lapsi/ui/components/textarea";
import {
  CheckCircle,
  Clock,
  DollarSign,
  Mail,
  MapPin,
  Package,
  Phone,
  User,
  XCircle
} from "lucide-react";
import { use, useState } from "react";
import { toast } from "sonner";

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [rejectReason, setRejectReason] = useState("");
  const [note, setNote] = useState("");

  // Fetch order details
  const { useGetItem } = useApiService("vendor/orders");
  const { data: order, isLoading, isError } = useGetItem<OrderDto>(id);

  // Fetch order history and notes
  const { useGetStatusHistory, useGetNotes, useAcceptOrder, useRejectOrder, useUpdateStatus, useAddNote } =
    useVendorOrdersApi();
  const { data: history } = useGetStatusHistory(id);
  const { data: notes } = useGetNotes(id);

  // Mutations
  const acceptOrder = useAcceptOrder();
  const rejectOrder = useRejectOrder();
  const updateStatus = useUpdateStatus();
  const addNote = useAddNote();

  // Action handlers
  const handleAccept = () => {
    acceptOrder.mutate(id, {
      onSuccess: () => {
        toast.success("Order accepted successfully");
      },
    });
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      toast.error("Please provide a reason for rejection");
      return;
    }
    rejectOrder.mutate(
      { orderId: id, reason: rejectReason },
      {
        onSuccess: () => {
          setShowRejectModal(false);
          setRejectReason("");
        },
      }
    );
  };

  const handleUpdateStatus = () => {
    if (!selectedStatus) {
      toast.error("Please select a status");
      return;
    }
    updateStatus.mutate(
      { orderId: id, data: { status: selectedStatus } },
      {
        onSuccess: () => {
          setShowStatusModal(false);
          setSelectedStatus("");
        },
      }
    );
  };

  const handleAddNote = () => {
    if (!note.trim()) {
      toast.error("Please enter a note");
      return;
    }
    addNote.mutate(
      { orderId: id, data: { note, isInternalNote: true } },
      {
        onSuccess: () => {
          setShowNoteModal(false);
          setNote("");
        },
      }
    );
  };

  if (isLoading) {
    return <SkeletonCard />;
  }

  if (isError || !order) {
    return <Error500 />;
  }

  const status = order.vendorStatus || order.status;
  const statusColor = OrderStatusColors[status] || "bg-gray-100 text-gray-800";
  const isNew = status === "New";
  const canUpdateStatus = !["Cancelled", "Rejected", "Completed"].includes(status);

  return (
    <div className="space-y-6">
      <BreadcrumbSection />

      {/* Header Section */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Order {order.orderNumber}</h1>
          <p className="text-muted-foreground">
            Placed on {formatDateTime(order.orderDate)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className={`${statusColor} text-lg px-4 py-2`}>
            {status}
          </Badge>
          {isNew && (
            <>
              <Button onClick={handleAccept} variant="default" size="lg">
                <CheckCircle className="mr-2 h-4 w-4" />
                Accept Order
              </Button>
              <Button
                onClick={() => setShowRejectModal(true)}
                variant="destructive"
                size="lg"
              >
                <XCircle className="mr-2 h-4 w-4" />
                Reject Order
              </Button>
            </>
          )}
          {canUpdateStatus && !isNew && (
            <Button onClick={() => setShowStatusModal(true)} size="lg">
              Update Status
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Main Content - 2 columns */}
        <div className="md:col-span-2 space-y-6">
          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Package className="mr-2 h-5 w-5" />
                Order Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item: OrderItemDto, index: number) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b pb-4 last:border-0"
                  >
                    <div className="flex items-center space-x-4">
                      {item.productImageUrl && (
                        <img
                          src={item.productImageUrl}
                          alt={item.productName}
                          className="h-16 w-16 rounded object-cover"
                        />
                      )}
                      <div>
                        <h4 className="font-semibold">{item.productName}</h4>
                        {item.variantName && (
                          <p className="text-sm text-muted-foreground">
                            {item.variantName}
                          </p>
                        )}
                        <p className="text-sm text-muted-foreground">
                          Quantity: {item.quantity} × {formatCurrency(item.unitPrice)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(item.totalPrice)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              {/* Order Summary */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>{formatCurrency(order.totalAmount - (order.taxAmount || 0))}</span>
                </div>
                {order.discountAmount && order.discountAmount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span>
                    <span>-{formatCurrency(order.discountAmount)}</span>
                  </div>
                )}
                {order.taxAmount && order.taxAmount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span>Tax (13% VAT)</span>
                    <span>{formatCurrency(order.taxAmount)}</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{formatCurrency(order.totalAmount)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Platform Commission</span>
                  <span>-{formatCurrency(order.commissionAmount)}</span>
                </div>
                <div className="flex justify-between font-semibold text-green-600 text-lg">
                  <span>Your Earning</span>
                  <span>{formatCurrency(order.vendorAmount)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="mr-2 h-5 w-5" />
                Order Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {history && history.length > 0 ? (
                  history.map((event, index) => (
                    <div key={event.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                        </div>
                        {index < history.length - 1 && (
                          <div className="w-px flex-1 bg-border mt-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold">{event.status}</h4>
                          <span className="text-sm text-muted-foreground">
                            {formatDateTime(event.changedAt)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Changed by: {event.changedBy}
                        </p>
                        {event.notes && (
                          <p className="text-sm mt-1">{event.notes}</p>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-4">
                    No status changes yet
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Internal Notes */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Internal Notes</CardTitle>
                <Button onClick={() => setShowNoteModal(true)} size="sm">
                  Add Note
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {notes && notes.length > 0 ? (
                  notes.map((note) => (
                    <div key={note.id} className="border-l-2 border-primary/20 pl-4 py-2">
                      <p className="text-sm">{note.note}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {note.createdBy} • {formatDateTime(note.createdAt)}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-4">No notes yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - 1 column */}
        <div className="space-y-6">
          {/* Customer Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="mr-2 h-5 w-5" />
                Customer
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-semibold">{order.customerName}</p>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-1 text-muted-foreground" />
                <p className="text-sm">{order.customerEmail}</p>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-1 text-muted-foreground" />
                <p className="text-sm">{order.customerPhone}</p>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Address */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="mr-2 h-5 w-5" />
                Shipping Address
              </CardTitle>
            </CardHeader>
            <CardContent>
              <address className="text-sm not-italic space-y-1">
                <p className="font-semibold">{order.shippingAddress.fullName}</p>
                <p>{order.shippingAddress.addressLine1}</p>
                {order.shippingAddress.addressLine2 && (
                  <p>{order.shippingAddress.addressLine2}</p>
                )}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.province}
                </p>
                {order.shippingAddress.postalCode && (
                  <p>{order.shippingAddress.postalCode}</p>
                )}
                <p className="flex items-center gap-2 mt-2">
                  <Phone className="h-3 w-3" />
                  {order.shippingAddress.phone}
                </p>
              </address>
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <DollarSign className="mr-2 h-5 w-5" />
                Financial Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Order Total</span>
                <span className="font-semibold">{formatCurrency(order.totalAmount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Commission</span>
                <span className="text-red-600">-{formatCurrency(order.commissionAmount)}</span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="font-semibold">Your Earning</span>
                <span className="font-bold text-green-600">
                  {formatCurrency(order.vendorAmount)}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modals */}
      {/* Update Status Modal */}
      <Dialog open={showStatusModal} onOpenChange={setShowStatusModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Order Status</DialogTitle>
            <DialogDescription>
              Change the order status to reflect its current state
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>New Status</Label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Processing">Processing</SelectItem>
                  <SelectItem value="ReadyToShip">Ready to Ship</SelectItem>
                  <SelectItem value="Shipped">Shipped</SelectItem>
                  <SelectItem value="Delivered">Delivered</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowStatusModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateStatus} disabled={updateStatus.isPending}>
              {updateStatus.isPending ? "Updating..." : "Update Status"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Order Modal */}
      <Dialog open={showRejectModal} onOpenChange={setShowRejectModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Order</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this order
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Reason for Rejection</Label>
              <Textarea
                placeholder="Enter reason..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRejectModal(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleReject}
              disabled={rejectOrder.isPending}
            >
              {rejectOrder.isPending ? "Rejecting..." : "Reject Order"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Note Modal */}
      <Dialog open={showNoteModal} onOpenChange={setShowNoteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Internal Note</DialogTitle>
            <DialogDescription>
              Add a private note for your team (not visible to customer)
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Note</Label>
              <Textarea
                placeholder="Enter note..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNoteModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddNote} disabled={addNote.isPending}>
              {addNote.isPending ? "Adding..." : "Add Note"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
