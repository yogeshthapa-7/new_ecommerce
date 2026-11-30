"use client";

import { zodResolver } from '@hookform/resolvers/zod';
import { Badge } from '@lapsi/ui/components/badge';
import { Button } from '@lapsi/ui/components/button';
import { Card, CardContent } from '@lapsi/ui/components/card';
import { Input } from '@lapsi/ui/components/input';
import { Label } from '@lapsi/ui/components/label';
import { RadioGroup, RadioGroupItem } from '@lapsi/ui/components/radio-group';
import { Banknote, CreditCard, Shield, Smartphone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const paymentSchema = z.object({
  method: z.enum(['esewa', 'khalti', 'cod']),
  // eSewa specific fields
  esewaId: z.string().optional(),
  // Khalti specific fields
  khaltiNumber: z.string().optional(),
  // COD confirmation
  codConfirmation: z.boolean().optional(),
});

type PaymentFormData = z.infer<typeof paymentSchema>;

interface PaymentFormProps {
  onSubmit: (data: PaymentFormData) => void;
  initialData?: PaymentFormData | null;
  total: number;
}

export function PaymentForm({ onSubmit, initialData, total }: PaymentFormProps) {
  const t = useTranslations('checkout.payment');
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
    defaultValues: initialData || {
      method: 'esewa',
    },
  });

  const selectedMethod = watch('method');

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-NP', {
      style: 'currency',
      currency: 'NPR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const paymentMethods = [
    {
      id: 'esewa',
      name: 'eSewa',
      description: 'Pay securely with eSewa digital wallet',
      icon: Smartphone,
      popular: true,
      fees: 0,
    },
    {
      id: 'khalti',
      name: 'Khalti',
      description: 'Pay with Khalti digital wallet',
      icon: CreditCard,
      popular: false,
      fees: 0,
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      description: 'Pay when your order is delivered',
      icon: Banknote,
      popular: false,
      fees: 50, // COD handling fee
    },
  ];

  const handleFormSubmit = (data: PaymentFormData) => {
    // Add method-specific validation
    if (data.method === 'esewa' && !data.esewaId) {
      alert('Please enter your eSewa ID');
      return;
    }
    if (data.method === 'khalti' && !data.khaltiNumber) {
      alert('Please enter your Khalti number');
      return;
    }
    if (data.method === 'cod' && !data.codConfirmation) {
      alert('Please confirm Cash on Delivery');
      return;
    }

    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Payment Methods */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">{t('selectMethod')}</h3>

        <RadioGroup
          value={selectedMethod}
          onValueChange={(value) => setValue('method', value as 'esewa' | 'khalti' | 'cod')}
        >
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            const isSelected = selectedMethod === method.id;

            return (
              <div key={method.id} className="relative">
                <div className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                  isSelected ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                }`}>
                  <RadioGroupItem value={method.id} id={method.id} />
                  <Icon className="h-6 w-6" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Label htmlFor={method.id} className="font-medium cursor-pointer">
                        {method.name}
                      </Label>
                      {method.popular && (
                        <Badge variant="secondary" className="text-xs">
                          {t('popular')}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{method.description}</p>
                    {method.fees > 0 && (
                      <p className="text-sm text-amber-600">
                        Additional fee: {formatPrice(method.fees)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Method-specific forms */}
                {isSelected && (
                  <Card className="mt-4 ml-8">
                    <CardContent className="pt-4">
                      {method.id === 'esewa' && (
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 mb-4">
                            <div className="h-8 w-8 bg-green-600 rounded flex items-center justify-center">
                              <span className="text-white font-bold text-sm">e</span>
                            </div>
                            <span className="font-semibold text-green-600">eSewa</span>
                          </div>
                          <div>
                            <Label htmlFor="esewaId">{t('esewaId')}</Label>
                            <Input
                              id="esewaId"
                              {...register('esewaId')}
                              placeholder="Your eSewa ID or mobile number"
                            />
                          </div>
                          <div className="text-sm text-muted-foreground flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            {t('securePayment')}
                          </div>
                        </div>
                      )}

                      {method.id === 'khalti' && (
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 mb-4">
                            <div className="h-8 w-8 bg-red-600 rounded flex items-center justify-center">
                              <span className="text-white font-bold text-sm">K</span>
                            </div>
                            <span className="font-semibold text-red-600">Khalti</span>
                          </div>
                          <div>
                            <Label htmlFor="khaltiNumber">{t('khaltiNumber')}</Label>
                            <Input
                              id="khaltiNumber"
                              {...register('khaltiNumber')}
                              placeholder="Your Khalti mobile number"
                            />
                          </div>
                          <div className="text-sm text-muted-foreground flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            {t('securePayment')}
                          </div>
                        </div>
                      )}

                      {method.id === 'cod' && (
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 mb-4">
                            <Banknote className="h-6 w-6 text-amber-600" />
                            <span className="font-semibold text-amber-600">Cash on Delivery</span>
                          </div>
                          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                            <p className="text-sm text-amber-800 mb-2">
                              {t('codNote')}
                            </p>
                            <p className="text-sm text-amber-700">
                              Total amount: {formatPrice(total + 50)} (including Rs. 50 COD fee)
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="codConfirmation"
                              {...register('codConfirmation')}
                              className="rounded"
                            />
                            <Label htmlFor="codConfirmation" className="text-sm">
                              {t('codConfirm')}
                            </Label>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            );
          })}
        </RadioGroup>
      </div>

      {/* Security Notice */}
      <div className="bg-muted p-4 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="h-5 w-5 text-green-600" />
          <span className="font-medium">{t('securityTitle')}</span>
        </div>
        <p className="text-sm text-muted-foreground">
          {t('securityMessage')}
        </p>
      </div>

      {/* Order Total */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold">{t('total')}</span>
          <span className="text-2xl font-bold text-primary">
            {formatPrice(total + (selectedMethod === 'cod' ? 50 : 0))}
          </span>
        </div>
        {selectedMethod === 'cod' && (
          <p className="text-sm text-muted-foreground mt-1">
            Includes Rs. 50 COD handling fee
          </p>
        )}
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