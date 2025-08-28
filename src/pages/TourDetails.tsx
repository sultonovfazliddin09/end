import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Users, MapPin, Star, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookingForm } from "@/components/booking/BookingForm";
import { UZBEKISTAN_REGIONS } from "@/constants";

export function TourDetails() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const [showBooking, setShowBooking] = useState(false);

  const tour = UZBEKISTAN_REGIONS.find((t) => t.id === id);
  const currentLang = i18n.language as keyof (typeof tour)["title"];

  if (!tour) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Tour not found</h1>
          <Button asChild>
            <Link to="/tours">Back to Tours</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (showBooking) {
    return <BookingForm tour={tour} onBack={() => setShowBooking(false)} />;
  }

  return (
    <div className="min-h-screen pt-16">
      <div className="container mx-auto px-4 py-4">
        <Button variant="ghost" asChild className="mb-4">
          <Link to="/tours" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Tours</span>
          </Link>
        </Button>
      </div>
      <section className="relative h-96 overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title[currentLang]}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute bottom-8 left-0 right-0">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-white"
            >
              <Badge className="mb-4" variant="secondary">
                ${tour.price} per person
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                {tour.title[currentLang]}
              </h1>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>
                    {tour.duration} {t("common.days")}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>Max {tour.maxPeople} people</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{tour.location[currentLang]}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-2xl font-bold mb-4">About This Tour</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {tour.description[currentLang]}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-2xl font-bold mb-4">
                  {t("common.highlights")}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {tour.highlights[currentLang].map((highlight, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Star className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-sm">{highlight}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-2xl font-bold mb-4">
                  {t("common.included")}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {tour.included[currentLang].map((item, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>${tour.price}</span>
                      <span className="text-sm font-normal text-muted-foreground">
                        {t("common.price_per_person")}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          {t("common.duration")}
                        </span>
                        <span>
                          {tour.duration} {t("common.days")}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          {t("common.max_people")}
                        </span>
                        <span>{tour.maxPeople}</span>
                      </div>
                    </div>

                    <Button
                      className="w-full"
                      size="lg"
                      onClick={() => setShowBooking(true)}
                    >
                      {t("common.book_now")}
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      Free cancellation up to 24 hours before
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
