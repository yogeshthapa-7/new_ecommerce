"use client";

import { useState } from "react";
import { useVendorFinancialApi } from "@lapsi/ecommerce-domain/hooks/use-vendor-financial-api";
import { useFileUpload } from "@lapsi/shared/hooks/use-file-upload-api";
import { Card } from "@lapsi/ui/components/card";
import { Button } from "@lapsi/ui/components/button";
import { Badge } from "@lapsi/ui/components/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@lapsi/ui/components/dialog";
import { Input } from "@lapsi/ui/components/input";
import { Label } from "@lapsi/ui/components/label";
import { Separator } from "@lapsi/ui/components/separator";
import { SkeletonCard } from "@lapsi/ui/components/skeleton";
import { Plus, Building2, CheckCircle2, Clock, XCircle, FileText, Upload, Trash2, Star, Loader2 } from "lucide-react";
import {
  type CreateVendorBankAccountDto,
  type UpdateVendorBankAccountDto,
  type UploadKycDocumentDto,
  KycDocumentTypeLabels,
  KycVerificationStatusColors,
  type KycDocumentType,
} from "@lapsi/ecommerce-domain/models/vendor-financial";
import { Alert, AlertDescription } from "@lapsi/ui/components/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@lapsi/ui/components/select";
import { toast } from "sonner";

export default function BankingSettingsPage() {
  const {
    useGetBankAccounts,
    useGetKycDocuments,
    useGetKycCompliance,
    useCreateBankAccount,
    useUpdateBankAccount,
    useDeleteBankAccount,
    useSetPrimaryAccount,
    useUploadKycDocument,
    useDeleteKycDocument,
  } = useVendorFinancialApi();

  const { data: bankAccounts, isLoading: loadingAccounts } = useGetBankAccounts();
  const { data: kycDocuments, isLoading: loadingKyc } = useGetKycDocuments();
  const { data: compliance } = useGetKycCompliance();

  const createAccount = useCreateBankAccount();
  const updateAccount = useUpdateBankAccount();
  const deleteAccount = useDeleteBankAccount();
  const setPrimary = useSetPrimaryAccount();
  const uploadKyc = useUploadKycDocument();
  const deleteKyc = useDeleteKycDocument();

  // File upload hook
  const { upload: uploadFile, isUploading, uploadProgress } = useFileUpload();

  // Modals state
  const [showAddAccountModal, setShowAddAccountModal] = useState(false);
  const [showEditAccountModal, setShowEditAccountModal] = useState(false);
  const [showUploadKycModal, setShowUploadKycModal] = useState(false);
  const [editingAccount, setEditingAccount] = useState<any>(null);

  // Form state
  const [bankForm, setBankForm] = useState<CreateVendorBankAccountDto>({
    bankName: "",
    accountHolderName: "",
    accountNumber: "",
    branch: "",
    swiftCode: "",
    ifscCode: "",
    accountType: "Savings",
    isPrimary: false,
  });

  const [kycForm, setKycForm] = useState<{
    documentType: KycDocumentType;
    documentName: string;
    documentNumber: string;
    fileId: string;
    expiryDate: string;
    selectedFile: File | null;
  }>({
    documentType: "PAN",
    documentName: "",
    documentNumber: "",
    fileId: "",
    expiryDate: "",
    selectedFile: null,
  });

  const handleAddAccount = async () => {
    await createAccount.mutateAsync(bankForm);
    setShowAddAccountModal(false);
    resetBankForm();
  };

  const handleUpdateAccount = async () => {
    if (!editingAccount) return;
    await updateAccount.mutateAsync({
      id: editingAccount.id,
      data: {
        bankName: bankForm.bankName,
        accountHolderName: bankForm.accountHolderName,
        branch: bankForm.branch,
        swiftCode: bankForm.swiftCode,
        ifscCode: bankForm.ifscCode,
        accountType: bankForm.accountType,
      },
    });
    setShowEditAccountModal(false);
    setEditingAccount(null);
    resetBankForm();
  };

  const handleDeleteAccount = async (accountId: number) => {
    if (confirm("Are you sure you want to delete this bank account?")) {
      await deleteAccount.mutateAsync(accountId);
    }
  };

  const handleSetPrimary = async (accountId: number) => {
    await setPrimary.mutateAsync(accountId);
  };

  const handleUploadKyc = async () => {
    try {
      // First, upload the file if one is selected
      if (!kycForm.selectedFile) {
        toast.error("Please select a file to upload");
        return;
      }

      // Upload file to get fileGuid
      toast.info("Uploading file...");
      const uploadResponse = await uploadFile({
        file: kycForm.selectedFile,
        description: `KYC Document: ${KycDocumentTypeLabels[kycForm.documentType]}`,
      });

      if (!uploadResponse.isSuccess || !uploadResponse.data) {
        toast.error("File upload failed. Please try again.");
        return;
      }

      // Now upload the KYC document with the file GUID
      toast.info("Saving KYC document...");
      await uploadKyc.mutateAsync({
        documentType: kycForm.documentType,
        documentName: kycForm.documentName || KycDocumentTypeLabels[kycForm.documentType],
        documentNumber: kycForm.documentNumber || undefined,
        fileId: uploadResponse.data.fileGuid,
        expiryDate: kycForm.expiryDate || undefined,
      });

      toast.success("KYC document uploaded successfully");
      setShowUploadKycModal(false);
      resetKycForm();
    } catch (error) {
      console.error("Error uploading KYC document:", error);
      toast.error("Failed to upload KYC document");
    }
  };

  const handleDeleteKyc = async (documentId: number) => {
    if (confirm("Are you sure you want to delete this KYC document?")) {
      await deleteKyc.mutateAsync(documentId);
    }
  };

  const openEditModal = (account: any) => {
    setEditingAccount(account);
    setBankForm({
      bankName: account.bankName,
      accountHolderName: account.accountHolderName,
      accountNumber: account.accountNumber,
      branch: account.branch || "",
      swiftCode: account.swiftCode || "",
      ifscCode: account.ifscCode || "",
      accountType: account.accountType || "Savings",
      isPrimary: account.isPrimary,
    });
    setShowEditAccountModal(true);
  };

  const resetBankForm = () => {
    setBankForm({
      bankName: "",
      accountHolderName: "",
      accountNumber: "",
      branch: "",
      swiftCode: "",
      ifscCode: "",
      accountType: "Savings",
      isPrimary: false,
    });
  };

  const resetKycForm = () => {
    setKycForm({
      documentType: "PAN",
      documentName: "",
      documentNumber: "",
      fileId: "",
      expiryDate: "",
      selectedFile: null,
    });
  };

  if (loadingAccounts || loadingKyc) {
    return (
      <div className="space-y-6">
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
          <h1 className="text-3xl font-bold">Banking & KYC Information</h1>
          <p className="text-muted-foreground mt-1">Manage your bank accounts and compliance documents</p>
        </div>
      </div>

      {/* KYC Compliance Status */}
      {compliance && !compliance.isCompliant && (
        <Alert variant="destructive">
          <AlertDescription>
            <strong>KYC Compliance Required:</strong> Please upload the following documents to enable payouts:
            {compliance.missingDocuments.length > 0 && (
              <ul className="list-disc list-inside mt-2">
                {compliance.missingDocuments.map((doc) => (
                  <li key={doc}>{KycDocumentTypeLabels[doc]}</li>
                ))}
              </ul>
            )}
          </AlertDescription>
        </Alert>
      )}

      {/* Bank Accounts Section */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Bank Accounts
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Add and manage your bank accounts for receiving payouts
            </p>
          </div>
          <Button onClick={() => setShowAddAccountModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Bank Account
          </Button>
        </div>

        <Separator className="my-4" />

        {bankAccounts && bankAccounts.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Building2 className="h-12 w-12 mx-auto mb-4 opacity-20" />
            <p>No bank accounts added yet</p>
            <p className="text-sm">Add a bank account to receive payouts</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bankAccounts?.map((account) => (
              <Card key={account.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold">{account.bankName}</h3>
                      {account.isPrimary && (
                        <Badge variant="default" className="bg-blue-100 text-blue-800 border-blue-300">
                          <Star className="h-3 w-3 mr-1" />
                          Primary
                        </Badge>
                      )}
                      <Badge
                        variant="outline"
                        className={
                          account.verificationStatus === "Verified"
                            ? "bg-green-100 text-green-800 border-green-300"
                            : account.verificationStatus === "Rejected"
                              ? "bg-red-100 text-red-800 border-red-300"
                              : "bg-yellow-100 text-yellow-800 border-yellow-300"
                        }
                      >
                        {account.verificationStatus === "Verified" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                        {account.verificationStatus === "Pending" && <Clock className="h-3 w-3 mr-1" />}
                        {account.verificationStatus === "Rejected" && <XCircle className="h-3 w-3 mr-1" />}
                        {account.verificationStatus}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>
                        <span className="font-medium">Account Holder:</span> {account.accountHolderName}
                      </p>
                      <p>
                        <span className="font-medium">Account Number:</span> {account.accountNumber}
                      </p>
                      {account.branch && (
                        <p>
                          <span className="font-medium">Branch:</span> {account.branch}
                        </p>
                      )}
                      {account.accountType && (
                        <p>
                          <span className="font-medium">Type:</span> {account.accountType}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!account.isPrimary && account.verificationStatus === "Verified" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSetPrimary(account.id)}
                        disabled={setPrimary.isPending}
                      >
                        Set as Primary
                      </Button>
                    )}
                    <Button variant="outline" size="sm" onClick={() => openEditModal(account)}>
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeleteAccount(account.id)}
                      disabled={deleteAccount.isPending}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Card>

      {/* KYC Documents Section */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <FileText className="h-5 w-5" />
              KYC Documents
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Upload compliance documents for verification</p>
          </div>
          <Button onClick={() => setShowUploadKycModal(true)}>
            <Upload className="h-4 w-4 mr-2" />
            Upload Document
          </Button>
        </div>

        <Separator className="my-4" />

        {kycDocuments && kycDocuments.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <FileText className="h-12 w-12 mx-auto mb-4 opacity-20" />
            <p>No KYC documents uploaded yet</p>
            <p className="text-sm">Upload your compliance documents to enable payouts</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {kycDocuments?.map((doc) => (
              <Card key={doc.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold">{KycDocumentTypeLabels[doc.documentType]}</h3>
                      <Badge variant="outline" className={KycVerificationStatusColors[doc.verificationStatus]}>
                        {doc.verificationStatus}
                      </Badge>
                    </div>
                    {doc.documentNumber && (
                      <p className="text-sm text-muted-foreground">Number: {doc.documentNumber}</p>
                    )}
                    {doc.expiryDate && (
                      <p className="text-sm text-muted-foreground">
                        Expires: {new Date(doc.expiryDate).toLocaleDateString()}
                      </p>
                    )}
                    {doc.fileName && (
                      <p className="text-sm text-muted-foreground truncate mt-2">File: {doc.fileName}</p>
                    )}
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteKyc(doc.id)}
                    disabled={deleteKyc.isPending}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Card>

      {/* Add Bank Account Modal */}
      <Dialog open={showAddAccountModal} onOpenChange={setShowAddAccountModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add Bank Account</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2">
              <Label htmlFor="bankName">Bank Name *</Label>
              <Input
                id="bankName"
                value={bankForm.bankName}
                onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
                placeholder="e.g., Nepal Bank Limited"
              />
            </div>
            <div className="col-span-2">
              <Label htmlFor="accountHolderName">Account Holder Name *</Label>
              <Input
                id="accountHolderName"
                value={bankForm.accountHolderName}
                onChange={(e) => setBankForm({ ...bankForm, accountHolderName: e.target.value })}
                placeholder="As per bank records"
              />
            </div>
            <div className="col-span-2">
              <Label htmlFor="accountNumber">Account Number *</Label>
              <Input
                id="accountNumber"
                value={bankForm.accountNumber}
                onChange={(e) => setBankForm({ ...bankForm, accountNumber: e.target.value })}
                placeholder="Enter account number"
              />
            </div>
            <div>
              <Label htmlFor="accountType">Account Type</Label>
              <Select
                value={bankForm.accountType}
                onValueChange={(value) => setBankForm({ ...bankForm, accountType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Savings">Savings</SelectItem>
                  <SelectItem value="Current">Current</SelectItem>
                  <SelectItem value="Business">Business</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="branch">Branch</Label>
              <Input
                id="branch"
                value={bankForm.branch}
                onChange={(e) => setBankForm({ ...bankForm, branch: e.target.value })}
                placeholder="Branch name or code"
              />
            </div>
            <div>
              <Label htmlFor="swiftCode">SWIFT Code</Label>
              <Input
                id="swiftCode"
                value={bankForm.swiftCode}
                onChange={(e) => setBankForm({ ...bankForm, swiftCode: e.target.value })}
                placeholder="For international transfers"
              />
            </div>
            <div>
              <Label htmlFor="ifscCode">IFSC Code</Label>
              <Input
                id="ifscCode"
                value={bankForm.ifscCode}
                onChange={(e) => setBankForm({ ...bankForm, ifscCode: e.target.value })}
                placeholder="For domestic transfers"
              />
            </div>
            <div className="col-span-2 flex items-center gap-2">
              <input
                type="checkbox"
                id="isPrimary"
                checked={bankForm.isPrimary}
                onChange={(e) => setBankForm({ ...bankForm, isPrimary: e.target.checked })}
                className="h-4 w-4"
              />
              <Label htmlFor="isPrimary" className="font-normal">
                Set as primary account for payouts
              </Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddAccountModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddAccount} disabled={createAccount.isPending}>
              {createAccount.isPending ? "Adding..." : "Add Account"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Bank Account Modal */}
      <Dialog open={showEditAccountModal} onOpenChange={setShowEditAccountModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Bank Account</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2">
              <Label htmlFor="edit-bankName">Bank Name *</Label>
              <Input
                id="edit-bankName"
                value={bankForm.bankName}
                onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
              />
            </div>
            <div className="col-span-2">
              <Label htmlFor="edit-accountHolderName">Account Holder Name *</Label>
              <Input
                id="edit-accountHolderName"
                value={bankForm.accountHolderName}
                onChange={(e) => setBankForm({ ...bankForm, accountHolderName: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="edit-accountType">Account Type</Label>
              <Select
                value={bankForm.accountType}
                onValueChange={(value) => setBankForm({ ...bankForm, accountType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Savings">Savings</SelectItem>
                  <SelectItem value="Current">Current</SelectItem>
                  <SelectItem value="Business">Business</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="edit-branch">Branch</Label>
              <Input
                id="edit-branch"
                value={bankForm.branch}
                onChange={(e) => setBankForm({ ...bankForm, branch: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="edit-swiftCode">SWIFT Code</Label>
              <Input
                id="edit-swiftCode"
                value={bankForm.swiftCode}
                onChange={(e) => setBankForm({ ...bankForm, swiftCode: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="edit-ifscCode">IFSC Code</Label>
              <Input
                id="edit-ifscCode"
                value={bankForm.ifscCode}
                onChange={(e) => setBankForm({ ...bankForm, ifscCode: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditAccountModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateAccount} disabled={updateAccount.isPending}>
              {updateAccount.isPending ? "Updating..." : "Update Account"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload KYC Document Modal */}
      <Dialog open={showUploadKycModal} onOpenChange={setShowUploadKycModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload KYC Document</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="documentType">Document Type *</Label>
              <Select
                value={kycForm.documentType}
                onValueChange={(value: KycDocumentType) => setKycForm({ ...kycForm, documentType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PAN">PAN Card</SelectItem>
                  <SelectItem value="VAT">VAT Certificate</SelectItem>
                  <SelectItem value="BusinessRegistration">Business Registration</SelectItem>
                  <SelectItem value="BankStatement">Bank Statement</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="documentNumber">Document Number</Label>
              <Input
                id="documentNumber"
                value={kycForm.documentNumber}
                onChange={(e) => setKycForm({ ...kycForm, documentNumber: e.target.value })}
                placeholder="Optional"
              />
            </div>
            <div>
              <Label htmlFor="expiryDate">Expiry Date</Label>
              <Input
                id="expiryDate"
                type="date"
                value={kycForm.expiryDate}
                onChange={(e) => setKycForm({ ...kycForm, expiryDate: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="fileUpload">Upload File *</Label>
              <Input
                id="fileUpload"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => {
                  const files = e.target.files;
                  if (files && files[0]) {
                    const file = files[0];
                    // Validate file size (10MB max)
                    if (file.size > 10 * 1024 * 1024) {
                      toast.error("File size must be less than 10MB");
                      e.target.value = "";
                      return;
                    }
                    setKycForm({ ...kycForm, selectedFile: file });
                  }
                }}
                disabled={isUploading}
              />
              {kycForm.selectedFile && (
                <p className="text-sm text-green-600 mt-1">
                  Selected: {kycForm.selectedFile.name} ({(kycForm.selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                </p>
              )}
              {isUploading && (
                <div className="mt-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Uploading... {uploadProgress.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${uploadProgress.percentage}%` }}
                    />
                  </div>
                </div>
              )}
              <p className="text-xs text-muted-foreground mt-1">Supported: PDF, JPG, PNG (Max 10MB)</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUploadKycModal(false)} disabled={isUploading}>
              Cancel
            </Button>
            <Button
              onClick={handleUploadKyc}
              disabled={!kycForm.selectedFile || isUploading || uploadKyc.isPending}
            >
              {isUploading || uploadKyc.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {isUploading ? "Uploading file..." : "Saving..."}
                </>
              ) : (
                "Upload Document"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
