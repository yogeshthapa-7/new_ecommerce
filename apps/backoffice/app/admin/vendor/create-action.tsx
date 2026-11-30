import { VendorType } from "@lapsi/ecommerce-domain/enum/vendor-type";
import { CreateVendorDto } from "@lapsi/ecommerce-domain/models/vendor";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { FormElement } from "@lapsi/ui/blocks/form/form-extended";
import { Building } from "lucide-react";
import { useState } from "react";

const apiName = "Vendor";

const businessTypes = [
  { label: "Sole Proprietorship", value: "SoleProprietorship" },
  { label: "Partnership", value: "Partnership" },
  { label: "LLC", value: "LLC" },
  { label: "Corporation", value: "Corporation" },
  { label: "Non-Profit", value: "NonProfit" },
];

export function CreateAction() {
  const { useCreate, useGetItem } = useApiService(apiName);
  const [form, setForm] = useState<any>();
  const defaultValue = {
    name: "",
    type: VendorType.SoleProprietorship,
    registrationNumber: "",
    vatPan: "",
    provinceId: null,
    districtId: null,
    municipalityId: null,
    wardNo: null,
    tole: null,
    streetName: null,

    // Contact Information
    contactName: null,
    contactEmail: "",
    contactPhone: "",
    websiteUrl: null,

    // Banking Information
    bankAccountInfo: null,

    // Business Details
    description: "",
    logoImage: null,
    socialMediaLinks: null,

    // Documents
    verificationDocuments: null,
    privacyAccepted: false,
    termsAccepted: false,
    commissionAccepted: false,

    // User reference
    userId: 0,
  };

  const process = useCreate<CreateVendorDto>({
    form: form!,
  });

  return (
    // <CreateFormDrawer<CreateVendorDto>
    //   apiName="Vendor"
    //   heading={"New Vendor"}
    //   schema={schemaProvider}
    //   trigger={<AddButton />}
    //   formId="createForm"
    //   mutationProcess={process}
    //   onFormInit={(form) => {
    //     setForm(form);
    //   }}
    //   onSubmit={(data, form) => {
    //     process.mutate(data);
    //   }}
    //   defaultValues={defaultValue}
    // ></CreateFormDrawer>
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <Building className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold">Business Information</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <FormElement.Text
            name="name"
            label="Business Name"
            placeholder="Enter business name"
            required
            inputClassName="border-slate-300 focus:border-blue-500"
          />
        </div>

        <div>
          <FormElement.Select
            name="type"
            options={businessTypes}
            placeholder="Select business type"
            label="Business Type"
            selectClassName="w-full"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <FormElement.Text
            name="registrationNumber"
            label="Business Registration"
            placeholder="Enter business registration number"
            inputClassName="border-slate-300 focus:border-blue-500"
          />
        </div>

        <div>
          <FormElement.Text
            name="vatPan"
            label="VAT/PAN"
            placeholder="Enter VAT/PAN number"
            inputClassName="border-slate-300 focus:border-blue-500"
          />
        </div>

        <div>
          {/* <Label htmlFor="address" className="pb-2">
                Business Address *
              </Label>
              <Controller
                name="address"
                control={control}
                rules={{ required: "Business address is required" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="address"
                    className={errors.address ? "border-red-500" : ""}
                  />
                )}
              />
              {errors.address && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.address.message}
                </p>
              )} */}
          <FormElement.Text
            name="address"
            label="Business Address"
            inputClassName="border-slate-300 focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="md:col-span-3">
            <FormElement.Text
              name="city"
              label="City"
              inputClassName="border-slate-300 focus:border-blue-500"
            />
          </div>

          <div className="md:col-span-3">
            <FormElement.ServerSearch
              apiService={useApiService}
              endpoint="Province"
              displayKey="provinceName"
              valueKey="id"
              searchKey="provinceName"
              name="provinceId"
              label="Province"
              enableSearch={false}
              searchClassName="focus:border-blue-500 w-full"
              placeholder="Select province"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          {/* <Label htmlFor="city" className="pb-2">
                City *
              </Label>
              <Controller
                name="city"
                control={control}
                rules={{ required: "City is required" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="city"
                    className={errors.city ? "border-red-500" : ""}
                  />
                )}
              />
              {errors.city && (
                <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
              )} */}
          {/* 
              <FormElement
                name="city"
                label="City"
                required
                rules={{ required: "City is required" }}
              >
                <Input type="text" />
              </FormElement> */}
        </div>

        <div>
          {/* <Label htmlFor="city" className="pb-2">
                Province *
              </Label>
    
              <Controller
                name="province"
                control={control}
                rules={{ required: "Province is required" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="province"
                    className={errors.province ? "border-red-500" : ""}
                  />
                )}
              />
              {errors.province && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.province.message}
                </p>
              )} */}

          {/* <FormElement
                name="province"
                label="Province"
                required
                rules={{ required: " Province is required" }}
              >
                <Input type="text" />
              </FormElement> */}
        </div>

        {/* 
            <div>
              <Label htmlFor="zipCode">ZIP Code *</Label>
              <Controller
                name="zipCode"
                control={control}
                rules={{ required: "ZIP code is required" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="zipCode"
                    className={errors.zipCode ? "border-red-500" : ""}
                  />
                )}
              />
              {errors.zipCode && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.zipCode.message}
                </p>
              )}
            </div> */}

        {/* <div>
              <Label htmlFor="country">Country *</Label>
              <Controller
                name="country"
                control={control}
                rules={{ required: "Country is required" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="country"
                    className={errors.country ? "border-red-500" : ""}
                  />
                )}
              />
              {errors.country && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.country.message}
                </p>
              )}
            </div> */}
      </div>
    </div>
  );
}
