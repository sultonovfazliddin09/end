import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useUser } from "@clerk/clerk-react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Banknote,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { useStore } from "@/store/useStore";
import type { Tour, Booking } from "@/types";
import { Progress } from "../ui/progress";

interface BookingFormProps {
  tour: Tour;
  onBack: () => void;
}

export function BookingForm({ tour, onBack }: BookingFormProps) {
  const { t, i18n } = useTranslation();
  const { user } = useUser();
  const { addBooking } = useStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentLang = i18n.language as keyof typeof tour.title;

  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.emailAddresses[0]?.emailAddress || "",
    phone: "",

    date: "",
    people: 1,
    specialRequests: "",

    paymentMethod: "card" as "card" | "cash" | "transfer",
  });

  const steps = [
    { number: 1, title: t("booking.step_1") },
    { number: 2, title: t("booking.step_2") },
    { number: 3, title: t("booking.step_3") },
    { number: 4, title: t("booking.step_4") },
  ];

  const totalAmount = tour.price * formData.people;
  const progress = (currentStep / 4) * 100;

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const sendToTelegram = async (booking: Booking) => {
    const botToken = "8181527285:AAHbwjuU715Wlp9KgM5Oe3phM3pwRl42FPY";
    const chatId = "8092169481";

    const message = `
🎉 New Tour Booking!

📍 Tour: ${tour.title[currentLang]}
👤 Customer: ${booking.customerInfo.firstName} ${booking.customerInfo.lastName}
📧 Email: ${booking.customerInfo.email}
📞 Phone: ${booking.customerInfo.phone}
📅 Date: ${booking.tourDetails.date}
👥 People: ${booking.tourDetails.people}
💰 Amount: $${booking.paymentInfo.amount}
💳 Payment: ${booking.paymentInfo.method}
🆔 Booking ID: ${booking.id}
${
  booking.tourDetails.specialRequests
    ? `📝 Special Requests: ${booking.tourDetails.specialRequests}`
    : ""
}
    `;

    try {
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
        }),
      });
    } catch (error) {
      console.error("Failed to send to Telegram:", error);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      const booking: Booking = {
        id: `booking-${Date.now()}`,
        tourId: tour.id,
        userId: user?.id || "guest",
        customerInfo: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
        },
        tourDetails: {
          date: formData.date,
          people: formData.people,
          specialRequests: formData.specialRequests,
        },
        paymentInfo: {
          method: formData.paymentMethod,
          amount: totalAmount,
        },
        status: "pending",
        createdAt: new Date().toISOString(),
      };

      addBooking(booking);

      await sendToTelegram(booking);

      setCurrentStep(4);

      toast.success(t("booking.booking_confirmed"));
    } catch (error) {
      toast.error("Booking failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.date && formData.people > 0;
      case 2:
        return (
          formData.firstName &&
          formData.lastName &&
          formData.email &&
          formData.phone
        );
      case 3:
        return formData.paymentMethod;
      default:
        return true;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="date">{t("booking.tour_date")}</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange("date", e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div>
              <Label htmlFor="people">{t("booking.number_of_people")}</Label>
              <Input
                id="people"
                type="number"
                min="1"
                max={tour.maxPeople}
                value={formData.people}
                onChange={(e) =>
                  handleInputChange("people", parseInt(e.target.value))
                }
              />
              <p className="text-sm text-muted-foreground mt-1">
                Maximum {tour.maxPeople} people
              </p>
            </div>

            <div>
              <Label htmlFor="requests">{t("booking.special_requests")}</Label>
              <Textarea
                id="requests"
                value={formData.specialRequests}
                onChange={(e) =>
                  handleInputChange("specialRequests", e.target.value)
                }
                placeholder="Any special requirements or dietary restrictions..."
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">{t("booking.first_name")}</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                />
              </div>
              <div>
                <Label htmlFor="lastName">{t("booking.last_name")}</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) =>
                    handleInputChange("lastName", e.target.value)
                  }
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">{t("booking.email")}</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="phone">{t("booking.phone")}</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="+998 90 123 45 67"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <Label>{t("booking.payment_method")}</Label>
              <RadioGroup
                value={formData.paymentMethod}
                onValueChange={(value: any) =>
                  handleInputChange("paymentMethod", value)
                }
                className="mt-2"
              >
                <div className="flex items-center space-x-2 p-4 border rounded-lg">
                  <RadioGroupItem value="card" id="card" />
                  <CreditCard className="h-4 w-4" />
                  <Label htmlFor="card">{t("booking.card")}</Label>
                </div>
                <div className="flex items-center space-x-2 p-4 border rounded-lg">
                  <RadioGroupItem value="cash" id="cash" />
                  <Banknote className="h-4 w-4" />
                  <Label htmlFor="cash">{t("booking.cash")}</Label>
                </div>
                <div className="flex items-center space-x-2 p-4 border rounded-lg">
                  <RadioGroupItem value="transfer" id="transfer" />
                  <Building2 className="h-4 w-4" />
                  <Label htmlFor="transfer">{t("booking.transfer")}</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="bg-muted/50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">
                {t("booking.total_amount")}
              </h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>
                    ${tour.price} × {formData.people} people
                  </span>
                  <span>${totalAmount}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg border-t pt-1">
                  <span>Total</span>
                  <span>${totalAmount}</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center space-y-6">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-green-600 mb-2">
                {t("booking.booking_confirmed")}
              </h2>
              <p className="text-muted-foreground">{t("booking.thank_you")}</p>
            </div>
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="font-semibold">{t("booking.booking_reference")}</p>
              <p className="text-lg font-mono">
                WOW-{Date.now().toString().slice(-6)}
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen pt-16 bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tour
          </Button>
          <h1 className="text-3xl font-bold mb-2">{t("booking.title")}</h1>
          <p className="text-muted-foreground">{tour.title[currentLang]}</p>
        </div>

        <div className="mb-8">
          <Progress value={progress} className="mb-4" />
          <div className="grid grid-cols-4 gap-2">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`text-center ${
                  currentStep >= step.number
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                <div className="text-sm font-medium">{step.title}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>
                  Step {currentStep}: {steps[currentStep - 1].title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderStepContent()}
                </motion.div>

                {currentStep < 4 && (
                  <div className="flex justify-between mt-8">
                    <Button
                      variant="outline"
                      onClick={() =>
                        setCurrentStep(Math.max(1, currentStep - 1))
                      }
                      disabled={currentStep === 1}
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Previous
                    </Button>

                    {currentStep === 3 ? (
                      <Button
                        onClick={handleSubmit}
                        disabled={!canProceed() || isSubmitting}
                      >
                        {isSubmitting
                          ? "Processing..."
                          : t("booking.confirm_booking")}
                      </Button>
                    ) : (
                      <Button
                        onClick={() => setCurrentStep(currentStep + 1)}
                        disabled={!canProceed()}
                      >
                        Next
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">
                  {tour.title[currentLang]}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video rounded-lg overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title[currentLang]}
                    className="w-full h-full object-cover"
                  />
                </div>

                {formData.date && (
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Date:</span>
                      <span>{formData.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>People:</span>
                      <span>{formData.people}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Price per person:</span>
                      <span>${tour.price}</span>
                    </div>
                    <div className="flex justify-between font-semibold border-t pt-2">
                      <span>Total:</span>
                      <span>${totalAmount}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
