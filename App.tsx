import AppNavigation from './navigation/AppNavigation';
import { NavigationProvider, ThemeProvider, QuotaProvider, BenefitsProvider } from './contexts';

export default function App() {
  return (
    <ThemeProvider>
      <QuotaProvider>
        <BenefitsProvider>
          <NavigationProvider>
            <AppNavigation />
          </NavigationProvider>
        </BenefitsProvider>
      </QuotaProvider>
    </ThemeProvider>
  );
}

