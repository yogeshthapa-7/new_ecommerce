"use client";

import {
  type CancelPayoutDto,
  type PayoutFrequency,
  PayoutFrequencyLabels,
  PayoutStatusColors,
  type RequestPayoutDto,
  TransactionTypeColors,
} from "@lapsi/ecommerce-domain/models/vendor-financial";
import { useVendorFinancialApi } from "@lapsi/ecommerce-domain/hooks/use-vendor-financial-api";
import { formatCurrency, formatDateTime } from "@lapsi/shared/utils/format";
import { Alert, AlertDescription } from "@lapsi/ui/components/alert";
import { Badge } from "@lapsi/ui/components/badge";
import { Button } from "@lapsi/ui/components/button";
import { Card } from "@lapsi/ui/components/card";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@lapsi/ui/components/dialog";
import { Input } from "@lapsi/ui/components/input";
import { Label } from "@lapsi/ui/components/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@lapsi/ui/components/select";
import { Separator } from "@lapsi/ui/components/separator";
import { SkeletonCard } from "@lapsi/ui/components/skeleton";
import { Textarea } from "@lapsi/ui/components/textarea";
import {
  AlertCircle,
  Calendar,
  CheckCircle,
  Clock,
  DollarSign,
  Download,
  TrendingUp,
  Wallet,
  XCircle
} from "lucide-react";
import { useState } from "react";

export default function FinanceDashboardPage() {
  const {
    useGetBalance,
    useGetTransactions,
    useGetPayouts,
    useCheckPayoutEligibility,
    useRequestPayout,
    useCancelPayout,
    useGetPayoutSchedule,
    useConfigurePayoutSchedule,
    useGetFinancialStats,
    useGetBankAccounts,
  } = useVendorFinancialApi();

  const { data: balance, isLoading: loadingBalance } = useGetBalance();
  const { data: transactions } = useGetTransactions({ pageNumber: 1, pageSize: 10 });
  const { data: payouts } = useGetPayouts({ pageNumber: 1, pageSize: 10 });
  const { data: eligibility } = useCheckPayoutEligibility();
  const { data: stats, isLoading: loadingStats } = useGetFinancialStats();
  const { data: schedule } = useGetPayoutSchedule();
  const { data: bankAccounts } = useGetBankAccounts();

  const requestPayout = useRequestPayout();
  const cancelPayout = useCancelPayout();
  const configureSchedule = useConfigurePayoutSchedule();

  // Modals
  const [showRequestPayoutModal, setShowRequestPayoutModal] = useState(false);
  const [showCancelPayoutModal, setShowCancelPayoutModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedPayout, setSelectedPayout] = useState<any>(null);

  // Forms
  const [payoutForm, setPayoutForm] = useState<RequestPayoutDto>({
    amount: 0,
    bankAccountId: 0,
    notes: "",
  });

  const [cancelForm, setCancelForm] = useState<CancelPayoutDto>({
    payoutId: 0,
    reason: "",
  });

  const [scheduleForm, setScheduleForm] = useState({
    isAutoPayoutEnabled: false,
    frequency: "Monthly" as PayoutFrequency,
    minimumAmount: 1000,
  });

  const handleRequestPayout = async () => {
    await requestPayout.mutateAsync(payoutForm);
    setShowRequestPayoutModal(false);
    resetPayoutForm();
  };

  const handleCancelPayout = async () => {
    await cancelPayout.mutateAsync(cancelForm);
    setShowCancelPayoutModal(false);
    setSelectedPayout(null);
    resetCancelForm();
  };

  const handleConfigureSchedule = async () => {
    await configureSchedule.mutateAsync(scheduleForm);
    setShowScheduleModal(false);
  };

  const openRequestPayoutModal = () => {
    if (!balance) return;
    setPayoutForm({
      amount: balance.availableBalance,
      bankAccountId: bankAccounts?.find((a) => a.isPrimary)?.id || 0,
      notes: "",
    });
    setShowRequestPayoutModal(true);
  };

  const openCancelModal = (payout: any) => {
    setSelectedPayout(payout);
    setCancelForm({
      payoutId: payout.id,
      reason: "",
    });
    setShowCancelPayoutModal(true);
  };

  const openScheduleModal = () => {
    if (schedule) {
      setScheduleForm({
        isAutoPayoutEnabled: schedule.isAutoPayoutEnabled,
        frequency: schedule.frequency || "Monthly",
        minimumAmount: schedule.minimumAmount,
      });
    }
    setShowScheduleModal(true);
  };

  const resetPayoutForm = () => {
    setPayoutForm({
      amount: 0,
      bankAccountId: 0,
      notes: "",
    });
  };

  const resetCancelForm = () => {
    setCancelForm({
      payoutId: 0,
      reason: "",
    });
  };

  if (loadingBalance || loadingStats) {
    return (
      <div className="space-y-6">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  const primaryAccount = bankAccounts?.find((a) => a.isPrimary);
  const canRequestPayout = eligibility?.isEligible && balance && balance.availableBalance > 0;

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Financial Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage your earnings and payouts</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={openScheduleModal}>
            <Calendar className="h-4 w-4 mr-2" />
            Payout Schedule
          </Button>
          <Button onClick={openRequestPayoutModal} disabled={!canRequestPayout}>
            <Download className="h-4 w-4 mr-2" />
            Request Payout
          </Button>
        </div>
      </div>

      {/* Eligibility Alerts */}
      {eligibility && !eligibility.isEligible && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>Payout not available:</strong>
            <ul className="list-disc list-inside mt-2">
              {eligibility.reasons.map((reason, idx) => (
                <li key={idx}>{reason}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {/* Balance Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-muted-foreground">Available Balance</p>
            <Wallet className="h-5 w-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-green-600">{formatCurrency(balance?.availableBalance || 0)}</p>
          <p className="text-xs text-muted-foreground mt-2">
            Min: {formatCurrency(balance?.minimumPayoutThreshold || 1000)}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-muted-foreground">Pending Balance</p>
            <Clock className="h-5 w-5 text-yellow-600" />
          </div>
          <p className="text-3xl font-bold text-yellow-600">{formatCurrency(balance?.pendingBalance || 0)}</p>
          <p className="text-xs text-muted-foreground mt-2">Settlement in progress</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-muted-foreground">Total Earnings</p>
            <TrendingUp className="h-5 w-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold">{formatCurrency(stats?.totalEarnings || 0)}</p>
          <p className="text-xs text-muted-foreground mt-2">Lifetime earnings</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-muted-foreground">Total Payouts</p>
            <DollarSign className="h-5 w-5 text-purple-600" />
          </div>
          <p className="text-3xl font-bold">{formatCurrency(stats?.totalPayouts || 0)}</p>
          <p className="text-xs text-muted-foreground mt-2">{stats?.completedPayouts || 0} completed</p>
        </Card>
      </div>

      {/* Period Earnings Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Today's Earnings</p>
          <p className="text-2xl font-semibold">{formatCurrency(stats?.todayEarnings || 0)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">This Week</p>
          <p className="text-2xl font-semibold">{formatCurrency(stats?.weekEarnings || 0)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">This Month</p>
          <p className="text-2xl font-semibold">{formatCurrency(stats?.monthEarnings || 0)}</p>
        </Card>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
          <Separator className="mb-4" />
          {transactions && transactions.items.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No transactions yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {transactions?.items.slice(0, 5).map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={TransactionTypeColors[transaction.transactionType]}>
                        {transaction.transactionType}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{transaction.transactionNumber}</span>
                    </div>
                    {transaction.description && (
                      <p className="text-sm text-muted-foreground mt-1">{transaction.description}</p>
                    )}
                    <p className="text-xs text-muted-foreground mt-1">{formatDateTime(transaction.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-semibold ${
                        transaction.transactionType === "Commission" || transaction.transactionType === "Payout"
                          ? "text-red-600"
                          : "text-green-600"
                      }`}
                    >
                      {transaction.transactionType === "Commission" || transaction.transactionType === "Payout"
                        ? "-"
                        : "+"}
                      {formatCurrency(transaction.amount)}
                    </p>
                    <p className="text-xs text-muted-foreground">Balance: {formatCurrency(transaction.runningBalance)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Payout History */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Payout History</h2>
          <Separator className="mb-4" />
          {payouts && payouts.items.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No payouts yet</p>
              <p className="text-sm">Request your first payout when balance is available</p>
            </div>
          ) : (
            <div className="space-y-3">
              {payouts?.items.slice(0, 5).map((payout) => (
                <div key={payout.id} className="p-3 rounded-lg border hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{payout.payoutNumber}</span>
                        <Badge variant="outline" className={PayoutStatusColors[payout.status]}>
                          {payout.status === "Completed" && <CheckCircle className="h-3 w-3 mr-1" />}
                          {payout.status === "Pending" && <Clock className="h-3 w-3 mr-1" />}
                          {payout.status === "Failed" && <XCircle className="h-3 w-3 mr-1" />}
                          {payout.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {payout.bankName} - {payout.bankAccountNumber}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{formatDateTime(payout.requestedAt)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-lg">{formatCurrency(payout.netAmount)}</p>
                      <p className="text-xs text-muted-foreground">Fee: {formatCurrency(payout.fee)}</p>
                    </div>
                  </div>
                  {payout.status === "Pending" && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-2"
                      onClick={() => openCancelModal(payout)}
                    >
                      Cancel Request
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Request Payout Modal */}
      <Dialog open={showRequestPayoutModal} onOpenChange={setShowRequestPayoutModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Payout</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Available Balance</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(balance?.availableBalance || 0)}</p>
            </div>

            <div>
              <Label htmlFor="amount">Payout Amount *</Label>
              <Input
                id="amount"
                type="number"
                value={payoutForm.amount}
                onChange={(e) => setPayoutForm({ ...payoutForm, amount: parseFloat(e.target.value) || 0 })}
                placeholder="Enter amount"
                max={balance?.availableBalance || 0}
              />
              <p className="text-xs text-muted-foreground mt-1">
                Minimum: {formatCurrency(balance?.minimumPayoutThreshold || 1000)}
              </p>
            </div>

            <div>
              <Label htmlFor="bankAccount">Bank Account *</Label>
              <Select
                value={payoutForm.bankAccountId.toString()}
                onValueChange={(value) => setPayoutForm({ ...payoutForm, bankAccountId: parseInt(value) })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select bank account" />
                </SelectTrigger>
                <SelectContent>
                  {bankAccounts?.map((account) => (
                    <SelectItem key={account.id} value={account.id.toString()}>
                      {account.bankName} - {account.accountNumber}
                      {account.isPrimary && " (Primary)"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={payoutForm.notes}
                onChange={(e) => setPayoutForm({ ...payoutForm, notes: e.target.value })}
                placeholder="Add any notes for this payout request"
                rows={3}
              />
            </div>

            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Processing Fee:</strong> 1% (Max Rs. 100)
              </p>
              <p className="text-sm text-blue-800 mt-1">
                <strong>Estimated Net Amount:</strong>{" "}
                {formatCurrency(payoutForm.amount - Math.min(payoutForm.amount * 0.01, 100))}
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRequestPayoutModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleRequestPayout}
              disabled={
                requestPayout.isPending ||
                payoutForm.amount <= 0 ||
                payoutForm.bankAccountId === 0 ||
                payoutForm.amount > (balance?.availableBalance || 0)
              }
            >
              {requestPayout.isPending ? "Requesting..." : "Request Payout"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Payout Modal */}
      <Dialog open={showCancelPayoutModal} onOpenChange={setShowCancelPayoutModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel Payout Request</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p>Are you sure you want to cancel this payout request?</p>
            {selectedPayout && (
              <div className="p-4 bg-muted rounded-lg">
                <p className="font-medium">{selectedPayout.payoutNumber}</p>
                <p className="text-2xl font-bold mt-1">{formatCurrency(selectedPayout.requestedAmount)}</p>
              </div>
            )}
            <div>
              <Label htmlFor="cancelReason">Reason for Cancellation *</Label>
              <Textarea
                id="cancelReason"
                value={cancelForm.reason}
                onChange={(e) => setCancelForm({ ...cancelForm, reason: e.target.value })}
                placeholder="Please provide a reason for cancellation"
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCancelPayoutModal(false)}>
              Keep Request
            </Button>
            <Button
              variant="destructive"
              onClick={handleCancelPayout}
              disabled={cancelPayout.isPending || !cancelForm.reason}
            >
              {cancelPayout.isPending ? "Cancelling..." : "Cancel Payout"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Configure Schedule Modal */}
      <Dialog open={showScheduleModal} onOpenChange={setShowScheduleModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Configure Payout Schedule</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="autoPayoutEnabled"
                checked={scheduleForm.isAutoPayoutEnabled}
                onChange={(e) => setScheduleForm({ ...scheduleForm, isAutoPayoutEnabled: e.target.checked })}
                className="h-4 w-4"
              />
              <Label htmlFor="autoPayoutEnabled" className="font-normal">
                Enable automatic payouts
              </Label>
            </div>

            {scheduleForm.isAutoPayoutEnabled && (
              <>
                <div>
                  <Label htmlFor="frequency">Payout Frequency</Label>
                  <Select
                    value={scheduleForm.frequency}
                    onValueChange={(value: PayoutFrequency) => setScheduleForm({ ...scheduleForm, frequency: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Weekly">{PayoutFrequencyLabels.Weekly}</SelectItem>
                      <SelectItem value="BiWeekly">{PayoutFrequencyLabels.BiWeekly}</SelectItem>
                      <SelectItem value="Monthly">{PayoutFrequencyLabels.Monthly}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="minimumAmount">Minimum Amount</Label>
                  <Input
                    id="minimumAmount"
                    type="number"
                    value={scheduleForm.minimumAmount}
                    onChange={(e) =>
                      setScheduleForm({ ...scheduleForm, minimumAmount: parseFloat(e.target.value) || 1000 })
                    }
                    placeholder="Minimum amount for auto-payout"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Auto-payout will only trigger if balance exceeds this amount</p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    Next scheduled payout: {schedule?.nextPayoutDate ? formatDateTime(schedule.nextPayoutDate) : "Not set"}
                  </p>
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowScheduleModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfigureSchedule} disabled={configureSchedule.isPending}>
              {configureSchedule.isPending ? "Saving..." : "Save Schedule"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
