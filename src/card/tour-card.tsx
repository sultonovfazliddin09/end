import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Clock, Users, MapPin } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Tour } from '@/types';

interface TourCardProps {
  tour: Tour;
  index?: number;
}

export function TourCard({ tour, index = 0 }: TourCardProps) {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language as keyof typeof tour.title;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="h-full"
    >
      <Card className="h-full overflow-hidden group">
        <div className="relative overflow-hidden">
          <img
            src={tour.image}
            alt={tour.title[currentLang]}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute top-4 left-4">
            <Badge variant="secondary" className="font-medium">
              ${tour.price}
            </Badge>
          </div>
        </div>
        
        <CardContent className="p-6 space-y-4">
          <div>
            <h3 className="text-lg font-semibold line-clamp-2 mb-2">
              {tour.title[currentLang]}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-3">
              {tour.description[currentLang]}
            </p>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{tour.duration} {t('common.days')}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{tour.maxPeople}</span>
            </div>
          </div>

          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{tour.location[currentLang]}</span>
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0">
          <Button asChild className="w-full">
            <Link to={`/tours/${tour.id}`}>
              {t('common.book_now')}
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}