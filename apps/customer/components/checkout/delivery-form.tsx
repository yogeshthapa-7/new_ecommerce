"use client";

import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@lapsi/ui/components/button';
import { Checkbox } from '@lapsi/ui/components/checkbox';
import { Input } from '@lapsi/ui/components/input';
import { Label } from '@lapsi/ui/components/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@lapsi/ui/components/select';
import { Textarea } from '@lapsi/ui/components/textarea';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const deliverySchema = z.object({
  fullname: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  phoneno: z.string().min(10, 'Valid phone number is required'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  province: z.string().min(2, 'Province is required'),
  postalCode: z.string().optional(),
  //deliveryType: z.enum(['standard', 'express']),
  notes: z.string().optional(),
  saveAddress: z.boolean().optional(),
});

type DeliveryFormData = z.infer<typeof deliverySchema>;

interface DeliveryFormProps {
  onSubmit: (data: DeliveryFormData) => void;
  initialData?: DeliveryFormData | null;
}

const nepalProvinces = [
  'Province No. 1',
  'Madhesh Province',
  'Bagmati Province',
  'Gandaki Province',
  'Lumbini Province',
  'Karnali Province',
  'Sudurpashchim Province',
];

const majorCities = [
  'Kathmandu',
  'Lalitpur',
  'Bhaktapur',
  'Pokhara',
  'Biratnagar',
  'Birgunj',
  'Dharan',
  'Bharatpur',
  'Janakpur',
  'Hetauda',
  'Butwal',
  'Dhangadhi',
  'Mahendranagar',
];

export function DeliveryForm({ onSubmit, initialData }: DeliveryFormProps) {
  const t = useTranslations('checkout.delivery');
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<DeliveryFormData>({
    resolver: zodResolver(deliverySchema),
    // defaultValues: initialData || {
    //   deliveryType: 'standard',
    //   saveAddress: true,
    // },
  });

  //const deliveryType = watch('deliveryType');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Contact Information */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">{t('contact')}</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="fullName">{t('fullName')} *</Label>
            <Input
              id="fullname"
              {...register('fullname')}
              placeholder="Enter your full name"
            />
            {errors.fullname && (
              <p className="text-sm text-destructive mt-1">{errors.fullname.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="email">{t('email')} *</Label>
            <Input
              id="email"
              type="email"
              {...register('email')}
              placeholder="your@email.com"
            />
            {errors.email && (
              <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="phoneno">{t('phone')} *</Label>
          <Input
            id="phoneno"
            {...register('phoneno')}
            placeholder="+977 98xxxxxxxx"
          />
          {errors.phoneno && (
            <p className="text-sm text-destructive mt-1">{errors.phoneno.message}</p>
          )}
        </div>
      </div>

      {/* Delivery Address */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">{t('address')}</h3>

        <div>
          <Label htmlFor="address">{t('streetAddress')} *</Label>
          <Textarea
            id="address"
            {...register('address')}
            placeholder="House/Building number, Street name, Area"
            rows={3}
          />
          {errors.address && (
            <p className="text-sm text-destructive mt-1">{errors.address.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="city">{t('city')} *</Label>
            <Select onValueChange={(value) => setValue('city', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select city" />
              </SelectTrigger>
              <SelectContent>
                {majorCities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            {errors.city && (
              <p className="text-sm text-destructive mt-1">{errors.city.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="province">{t('province')} *</Label>
            <Select onValueChange={(value) => setValue('province', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select province" />
              </SelectTrigger>
              <SelectContent>
                {nepalProvinces.map((province) => (
                  <SelectItem key={province} value={province}>
                    {province}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.province && (
              <p className="text-sm text-destructive mt-1">{errors.province.message}</p>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="postalCode">{t('postalCode')}</Label>
          <Input
            id="postalCode"
            {...register('postalCode')}
            placeholder="Optional"
          />
        </div>
      </div>

      {/* Delivery Options */}
      {/* <div className="space-y-4">
        <h3 className="text-lg font-semibold">{t('deliveryOptions')}</h3>

        <RadioGroup
          value={deliveryType}
          onValueChange={(value) => setValue('deliveryType', value as 'standard' | 'express')}
        >
          <div className="flex items-center space-x-2 p-4 border rounded-lg">
            <RadioGroupItem value="standard" id="standard" />
            <Label htmlFor="standard" className="flex-1 cursor-pointer">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">{t('standardDelivery')}</p>
                  <p className="text-sm text-muted-foreground">
                    {t('standardDeliveryDesc')}
                  </p>
                </div>
                <span className="font-semibold text-green-600">Free</span>
              </div>
            </Label>
          </div>

          <div className="flex items-center space-x-2 p-4 border rounded-lg">
            <RadioGroupItem value="express" id="express" />
            <Label htmlFor="express" className="flex-1 cursor-pointer">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">{t('expressDelivery')}</p>
                  <p className="text-sm text-muted-foreground">
                    {t('expressDeliveryDesc')}
                  </p>
                </div>
                <span className="font-semibold">Rs. 200</span>
              </div>
            </Label>
          </div>
        </RadioGroup>
      </div> */}

      {/* Special Instructions */}
      <div>
        <Label htmlFor="notes">{t('specialInstructions')}</Label>
        <Textarea
          id="notes"
          {...register('notes')}
          placeholder="Any special delivery instructions..."
          rows={3}
        />
      </div>

      {/* Save Address */}
      <div className="flex items-center space-x-2">
        <Checkbox
          id="saveAddress"
          onCheckedChange={(checked) => setValue('saveAddress', checked as boolean)}
          defaultChecked={true}
        />
        <Label htmlFor="saveAddress" className="text-sm">
          {t('saveAddress')}
        </Label>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? t('processing') : t('continue')}
      </Button>
    </form>
  );
}