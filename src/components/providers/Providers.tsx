import { ClerkProvider } from '@clerk/clerk-react';
import { ThemeProvider } from 'next-themes';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import i18n from '@/i18n';

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key");
}

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const { language } = useStore();

  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language]);

  return (
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <ThemeProvider 
        attribute="class" 
        defaultTheme="light" 
        enableSystem={false}
        themes={['light', 'dark']}
      >
        <BrowserRouter>
          {children}
          <Toaster richColors closeButton />
        </BrowserRouter>
      </ThemeProvider>
    </ClerkProvider>
  );
}