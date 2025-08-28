import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TourCard } from "@/card/tour-card";
import { UZBEKISTAN_REGIONS } from "@/constants";

export function Tours() {
  const { t, i18n } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [filterByDuration, setFilterByDuration] = useState("all");

  const currentLang =
    i18n.language as keyof (typeof UZBEKISTAN_REGIONS)[0]["title"];

  const filteredAndSortedTours = UZBEKISTAN_REGIONS.filter((tour) => {
    const matchesSearch =
      tour.title[currentLang]
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      tour.location[currentLang]
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesDuration =
      filterByDuration === "all" ||
      (filterByDuration === "1-2" && tour.duration <= 2) ||
      (filterByDuration === "3-4" &&
        tour.duration >= 3 &&
        tour.duration <= 4) ||
      (filterByDuration === "5+" && tour.duration >= 5);

    return matchesSearch && matchesDuration;
  }).sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "duration":
        return a.duration - b.duration;
      case "name":
      default:
        return a.title[currentLang].localeCompare(b.title[currentLang]);
    }
  });

  return (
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
              {t("tours.title")}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t("tours.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search tours..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full sm:w-64"
                />
              </div>

              <Select
                value={filterByDuration}
                onValueChange={setFilterByDuration}
              >
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Durations</SelectItem>
                  <SelectItem value="1-2">1-2 Days</SelectItem>
                  <SelectItem value="3-4">3-4 Days</SelectItem>
                  <SelectItem value="5+">5+ Days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name A-Z</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="duration">Duration</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredAndSortedTours.length === 0 ? (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h3 className="text-2xl font-semibold text-muted-foreground mb-2">
                No tours found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAndSortedTours.map((tour, index) => (
                <TourCard key={tour.id} tour={tour} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
