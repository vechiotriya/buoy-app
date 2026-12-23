import { render, RenderOptions } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { ThemeProvider } from '@/src/hooks/ThemeContextProvider';
import { ReactElement } from 'react';
import { store } from "@/src/store/store";


function AllProviders({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <ThemeProvider>{children}</ThemeProvider>
    </Provider>
  );
}

export function renderWithProviders(ui: ReactElement, options?: RenderOptions) {
  return render(ui, { wrapper: AllProviders, ...options });
}

export * from '@testing-library/react-native';