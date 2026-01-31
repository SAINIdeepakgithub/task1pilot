// frontend/src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import { TaskProvider } from './context/TaskContext';
import { ProjectProvider } from './context/ProjectContext'; 
import ErrorBoundary from './components/ErrorBoundary';
import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #ffffff;
  border-top: 4px solid transparent;
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

const LoadingText = styled.p`
  color: white;
  margin-top: 20px;
  font-size: 16px;
  font-weight: 500;
`;

// A wrapper to protect routes that require authentication
const PrivateRoute = ({ children }) => {
  const { token, loading } = React.useContext(AuthContext);
  if (loading) {
    return (
      <LoadingContainer>
        <div style={{ textAlign: 'center' }}>
          <LoadingSpinner />
          <LoadingText>Loading...</LoadingText>
        </div>
      </LoadingContainer>
    );
  }
  return token ? children : <Navigate to="/auth?message=Please%20login%20to%20access%20the%20dashboard" />;
};

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/login" element={<Navigate to="/auth" />} />
            <Route path="/register" element={<Navigate to="/auth" />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <ProjectProvider>
                   <TaskProvider> {/* Wrap DashboardPage */}
                     <DashboardPage />
                   </TaskProvider>
                  </ProjectProvider>
                </PrivateRoute>
              }
            />
            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}
export default App;