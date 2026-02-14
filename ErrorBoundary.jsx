import React from 'react';
import { Result, Button } from 'antd';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Error caught by boundary:', error, errorInfo);
        // Log the error to an external service if needed
        // logErrorToService(error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center">
                    <Result
                        status="error"
                        title="Something went wrong"
                        subTitle={`Sorry, an unexpected error occurred: ${this.state.error.toString()}. Please try again later.`}
                        extra={[
                            <Button
                                type="primary"
                                key="reload"
                                onClick={() => window.location.reload()}
                            >
                                Reload Page
                            </Button>
                        ]}
                    />
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;