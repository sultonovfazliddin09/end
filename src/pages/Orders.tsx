import { useTranslation } from 'react-i18next';
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import { Calendar, Users, CreditCard, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/store/useStore';
import { UZBEKISTAN_REGIONS } from '@/constants';

export function Orders() {
  const { t, i18n } = useTranslation();
  const { bookings } = useStore();

  const currentLang = i18n.language as keyof (typeof UZBEKISTAN_REGIONS)[0]['title'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
      <SignedIn>
        <div className="min-h-screen pt-16">
          <section className="py-20 bg-gradient-to-b from-muted/50 to-background">
            <div className="container mx-auto px-4">
              <motion.div 
                className="text-center max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  {t('orders.title')}
                </h1>
                <p className="text-xl text-muted-foreground">
                  {t('orders.subtitle')}
                </p>
              </motion.div>
            </div>
          </section>

          <section className="py-12">
            <div className="container mx-auto px-4">
              {bookings.length === 0 ? (
                <motion.div 
                  className="text-center py-20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h3 className="text-2xl font-semibold text-muted-foreground mb-4">
                    {t('orders.no_orders')}
                  </h3>
                  <p className="text-muted-foreground mb-8">
                    You haven't made any bookings yet
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-6">
                  {bookings.map((booking, index) => {
                    const tour = UZBEKISTAN_REGIONS.find(t => t.id === booking.tourId);
                    if (!tour) return null;

                    return (
                      <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="hover:shadow-md transition-shadow">
                          <CardHeader className="pb-3">
                            <div className="flex items-start justify-between">
                              <div>
                                <CardTitle className="text-lg mb-2">
                                  {tour.title[currentLang]}
                                </CardTitle>
                                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                  <MapPin className="h-4 w-4" />
                                  <span>{tour.location[currentLang]}</span>
                                </div>
                              </div>
                              <Badge className={getStatusColor(booking.status)}>
                                {t(`orders.${booking.status}`)}
                              </Badge>
                            </div>
                          </CardHeader>
                          
                          <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                              <div className="flex items-center space-x-2">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                <div>
                                  <p className="font-medium">{t('orders.tour_date')}</p>
                                  <p className="text-muted-foreground">{booking.tourDetails.date}</p>
                                </div>
                              </div>
                              
                              <div className="flex items-center space-x-2">
                                <Users className="h-4 w-4 text-muted-foreground" />
                                <div>
                                  <p className="font-medium">{t('orders.people')}</p>
                                  <p className="text-muted-foreground">{booking.tourDetails.people}</p>
                                </div>
                              </div>
                              
                              <div className="flex items-center space-x-2">
                                <CreditCard className="h-4 w-4 text-muted-foreground" />
                                <div>
                                  <p className="font-medium">{t('orders.amount')}</p>
                                  <p className="text-muted-foreground">${booking.paymentInfo.amount}</p>
                                </div>
                              </div>
                              
                              <div>
                                <p className="font-medium">{t('orders.booked_on')}</p>
                                <p className="text-muted-foreground">
                                  {new Date(booking.createdAt).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            
                            {booking.tourDetails.specialRequests && (
                              <div className="mt-4 pt-4 border-t border-border">
                                <p className="text-sm font-medium mb-1">Special Requests:</p>
                                <p className="text-sm text-muted-foreground">
                                  {booking.tourDetails.specialRequests}
                                </p>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </div>
      </SignedIn>
    </>
  );
}