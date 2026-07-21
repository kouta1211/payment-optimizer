import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { Provider } from '@/components/ui/provider';
import App from './App';

describe('App', () => {
  it('renders without crashing', () => {
    const queryClient = new QueryClient();
    render(
      <Provider>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </QueryClientProvider>
      </Provider>
    );

    expect(
      screen.getByText(
        'Chakra UI と React Router のセットアップが完了しました。'
      )
    ).toBeInTheDocument();
  });
});
