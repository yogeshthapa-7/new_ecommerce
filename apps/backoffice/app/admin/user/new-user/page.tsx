"use client";
import { CreateCustomUserDto } from "@lapsi/ecommerce-domain/models/custom-user";
import { FormElement } from "@lapsi/ui/blocks/form/form-extended";

import { zodResolver } from "@hookform/resolvers/zod";
import { useApiService } from "@lapsi/shared/hooks/use-api";
import { Form } from "@lapsi/ui/blocks/form/form";
import { BreadcrumbSection } from "@lapsi/ui/blocks/navigation/breadcrumb-section";
import { Button } from "@lapsi/ui/components";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const UserRegistration = () => {
  const { useCreate, useGetItem } = useApiService("CustomUser");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(CreateCustomUserDto),
    defaultValues: {
      firstName: "",
      lastName: "",
      emailAddress: "",
      mobileNumber: "",
      userGroupId: 0,
      vendorId: 0,
    },
    mode: "onChange",
  });
  const process = useCreate<CreateCustomUserDto>({
    form: form as any,
    onSuccess: () => {
      setIsSubmitted(true);
    },
  });
  const {
    control,
    handleSubmit,
    formState: { errors },
    trigger,
    watch,
    setValue,
    getValues,
  } = form;
  const onSubmit = (data: CreateCustomUserDto) => {
    process.mutate(data);
  };
  if (isSubmitted) {
    router.push("/admin/user");
  }
  return (
    <div className="h-screen">
      <BreadcrumbSection />

      <Form {...form}>
        <div className="flex items-center justify-center w-full  ">
          <h3 className="text-3xl font-semibold ">User Information</h3>
        </div>
        <form className="w-full " onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-6 h-scree rounded-[14px] border-1 mt-10 shadow-2 w-[90%] p-2 block mx-auto ">
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <FormElement.Text
                    name="firstName"
                    label="First Name"
                    placeholder="Enter first name"
                    required
                    inputClassName="border-slate-300 focus:border-blue-500"
                  />
                  {errors.firstName && (
                    <p className="text-sm text-red-600 mt-1">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                <div>
                  <FormElement.Text
                    name="lastName"
                    label="Last Name"
                    placeholder="Enter Last Name"
                    inputClassName="border-slate-300 focus:border-blue-500"
                  />
                </div>

                <div>
                  <FormElement.Text
                    name="emailAddress"
                    label="Email Address"
                    placeholder="jhondoe@gmail.com"
                    inputClassName="border-slate-300 focus:border-blue-500"
                  />
                </div>

                <div>
                  <FormElement.Text
                    name="mobileNumber"
                    label="Mobile Number"
                    placeholder="98********"
                    inputClassName="border-slate-300 focus:border-blue-500"
                  />
                </div>

                <div>
                  <FormElement.ServerSearch
                    name="userGroupId"
                    label="User Group "
                    placeholder="Select User Group"
                    endpoint="CustomUser"
                    apiService={useApiService}
                    displayKey="user"
                    valueKey="id"
                    searchKey="name"
                    required
                    searchClassName="border-slate-300 focus:border-blue-500"
                    enableSearch={true}
                    searchPlaceholder="Search user groups..."
                  />
                </div>

                <div>
                  <FormElement.ServerSearch
                    name="vendorId"
                    label="Vendor"
                    placeholder="Select Vendor"
                    searchClassName="border-slate-300 focus:border-blue-500"
                    endpoint="Vendor"
                    apiService={useApiService}
                    displayKey="name"
                    valueKey="id"
                    searchKey="name"
                    enableSearch={true}
                    searchPlaceholder="Search vendors..."
                  />
                </div>
              </div>
              <div className="flex justify-end mt-4">
                <Button type="submit">Submit</Button>
              </div>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default UserRegistration;
