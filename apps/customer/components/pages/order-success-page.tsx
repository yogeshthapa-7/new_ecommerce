"use client";

import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { Button } from '@lapsi/ui/components/button';
import { Card, CardContent, CardHeader, CardTitle } from '@lapsi/ui/components/card';
import { Badge } from '@lapsi/ui/components/badge';
import { Check, Package, Mail, Phone, Home } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function OrderSuccessPage() {
  const t = useTranslations();
  const router = useRouter();

  // Generate a mock order ID for demo purposes
  const orderId = `KL${Date.now().toString().slice(-6)}`;

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-4">
              <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h1 className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              {t('order.success.title')}
            </h1>
            <p className="text-muted-foreground text-lg">
              {t('order.success.message')}
            </p>
          </div>

          {/* Order Details Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                {t('order.details.title')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">{t('order.details.orderNumber')}</p>
                  <p className="font-mono font-semibold text-lg">{orderId}</p>
                </div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  {t('order.status.confirmed')}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">{t('order.details.orderDate')}</p>
                  <p className="font-medium">{new Date().toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t('order.details.estimatedDelivery')}</p>
                  <p className="font-medium">
                    {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>{t('order.nextSteps.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold">{t('order.nextSteps.confirmation')}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('order.nextSteps.confirmationDesc')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold">{t('order.nextSteps.processing')}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('order.nextSteps.processingDesc')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold">{t('order.nextSteps.delivery')}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('order.nextSteps.deliveryDesc')}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>{t('order.support.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">{t('order.support.email')}</p>
                    <p className="text-sm text-muted-foreground">support@kalankash.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">{t('order.support.phone')}</p>
                    <p className="text-sm text-muted-foreground">+977-1-4567890</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <Package className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">{t('order.support.track')}</p>
                    <p className="text-sm text-muted-foreground">{t('order.support.trackDesc')}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/products" className="flex-1">
              <Button variant="outline" size="lg" className="w-full">
                {t('order.actions.continueShopping')}
              </Button>
            </Link>

            <Link href={`/order/${orderId}`} className="flex-1">
              <Button size="lg" className="w-full">
                {t('order.actions.trackOrder')}
              </Button>
            </Link>

            <Link href="/" className="flex-1">
              <Button variant="outline" size="lg" className="w-full">
                <Home className="mr-2 h-4 w-4" />
                {t('order.actions.home')}
              </Button>
            </Link>
          </div>

          {/* Thank You Message */}
          <div className="text-center mt-8 p-6 bg-muted rounded-lg">
            <h2 className="text-xl font-semibold mb-2">{t('order.thankYou.title')}</h2>
            <p className="text-muted-foreground">
              {t('order.thankYou.message')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}