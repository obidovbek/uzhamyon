import { useEffect, useState } from 'react';

// API_URL will be used when implementing API calls
// const API_URL = import.meta.env.VITE_API_URL || 'http://api.localhost';

// Telegram WebApp type declaration
interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  showAlert: (message: string) => void;
  close: () => void;
  [key: string]: any;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp;
    };
  }
}

function App() {
  const [webApp, setWebApp] = useState<TelegramWebApp | null>(null);
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize Telegram Web App
    const app = window.Telegram?.WebApp;
    if (app) {
      app.ready();
      app.expand();
      setWebApp(app);
    }

    // Fetch services from API
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      // TODO: Replace with actual API endpoint
      // const response = await fetch(`${API_URL}/api/services`);
      // const data = await response.json();
      // setServices(data);
      
      // Mock data for now
      setServices([
        { id: '1', name: 'Telegram Premium', price_uzs: 50000, description: '1 month subscription' },
        { id: '2', name: 'ChatGPT Plus', price_uzs: 150000, description: '1 month subscription' },
      ]);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = (_serviceId: string) => {
    // TODO: Implement payment flow using serviceId
    if (webApp) {
      webApp.showAlert('Payment functionality will be implemented soon!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Uzhamyon</h1>
        <p className="text-gray-600 mb-8">Pay for digital services with Uzcard/Humo</p>

        <div className="space-y-4">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {service.name}
              </h2>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-600">
                  {service.price_uzs.toLocaleString()} UZS
                </span>
                <button
                  onClick={() => handlePayment(service.id)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
                >
                  Pay Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {services.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No services available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
