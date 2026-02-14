import { Button, ConfigProvider, Result } from 'antd';
import React, { Suspense } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import ErrorBoundary from './components/common/ErrorBoundary';
import LoadingSpinner from './components/common/LoadingSpinner';
import MainLayout from './components/layout/MainLayout';
import SinglePage from './components/layout/SinglePage';

// Lazy load pages for better performance
const Home = React.lazy(() => import('./pages/Home'));
const Events = React.lazy(() => import('./pages/Events'));
const About = React.lazy(() => import('./pages/About'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Registration = React.lazy(() => import('./pages/Registration'));
const Sponsors = React.lazy(() => import('./pages/Sponsors'));
const Donation = React.lazy(() => import('./pages/Donation'));
const Logout = React.lazy(() => import('./pages/Logout'));

// Ant Design theme customization
const theme = {
  token: {
    colorPrimary: '#1890ff',
    borderRadius: 6,
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  components: {
    Button: {
      borderRadius: 6,
      fontWeight: 500,
    },
    Card: {
      borderRadius: 12,
    },
    Input: {
      borderRadius: 6,
    },
  },
};

const App = () => {
  return (
    <ConfigProvider theme={theme}>
      <ErrorBoundary>
        <Router>
          <MainLayout>
            <Suspense fallback={<LoadingSpinner fullScreen />}>
              <Routes>
                <Route path="/" element={<SinglePage />} />
                <Route
                  path="/registration"
                  element={
                    <ErrorBoundary>
                      <Registration />
                    </ErrorBoundary>
                  }
                />
                <Route
                  path="/sponsors"
                  element={
                    <ErrorBoundary>
                      <Sponsors />
                    </ErrorBoundary>
                  }
                />


                <Route
                  path="*"
                  element={
                    <div className="min-h-screen flex items-center justify-center">
                      <Result
                        status="404"
                        title="404"
                        subTitle="Sorry, the page you visited does not exist."
                        extra={
                          <Button type="primary">
                            Back Home
                          </Button>
                        }
                      />
                    </div>
                  }
                />
              </Routes>
            </Suspense>
          </MainLayout>
        </Router>


      </ErrorBoundary>
    </ConfigProvider>
  );
};

export default App;