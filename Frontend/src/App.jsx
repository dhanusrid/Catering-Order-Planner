import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { OrderProvider } from './context/OrderContext';
import AppRoutes from './routes/AppRoutes';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-cream-100 p-6 text-center">
          <h1 className="font-serif text-2xl font-bold text-forest-900">Something went wrong</h1>
          <p className="mt-2 text-sm text-gray-600">Please refresh the page to continue.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <OrderProvider>
          <ErrorBoundary><AppRoutes /></ErrorBoundary>
        </OrderProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
