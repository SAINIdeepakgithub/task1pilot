// frontend/src/pages/AuthPage.js
import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import styled, { keyframes, css } from 'styled-components';

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const AuthContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(-45deg, #667eea, #764ba2, #f093fb, #f5576c);
  background-size: 400% 400%;
  animation: ${gradientShift} 15s ease infinite;
  padding: 20px;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
    pointer-events: none;
  }
`;

const FloatingElement = styled.div`
  position: absolute;
  width: 100px;
  height: 100px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: ${float} 6s ease-in-out infinite;
  
  &:nth-child(1) {
    top: 10%;
    left: 10%;
    animation-delay: 0s;
  }
  
  &:nth-child(2) {
    top: 20%;
    right: 15%;
    animation-delay: 2s;
  }
  
  &:nth-child(3) {
    bottom: 20%;
    left: 20%;
    animation-delay: 4s;
  }
`;

const AuthCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  padding: 40px;
  width: 100%;
  max-width: 450px;
  position: relative;
  overflow: hidden;
  animation: ${fadeIn} 0.8s ease-out;
  border: 1px solid rgba(255, 255, 255, 0.2);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #667eea, #764ba2, #f093fb);
    background-size: 200% 200%;
    animation: ${gradientShift} 3s ease infinite;
  }
`;

const AuthHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;
  animation: ${fadeIn} 1s ease-out 0.2s both;
`;

const AuthTitle = styled.h1`
  color: #2d3748;
  margin-bottom: 10px;
  font-size: 32px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const AuthSubtitle = styled.p`
  color: #718096;
  font-size: 16px;
  font-weight: 400;
`;

const TabContainer = styled.div`
  display: flex;
  margin-bottom: 30px;
  border-radius: 12px;
  background: #f7fafc;
  padding: 6px;
  position: relative;
  animation: ${fadeIn} 1s ease-out 0.4s both;
`;

const Tab = styled.button`
  flex: 1;
  padding: 14px 20px;
  border: none;
  background: ${props => props.active ? 'white' : 'transparent'};
  color: ${props => props.active ? '#667eea' : '#718096'};
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 16px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  
  &:hover {
    background: ${props => props.active ? 'white' : 'rgba(102, 126, 234, 0.1)'};
    transform: ${props => props.active ? 'scale(1.02)' : 'scale(1.01)'};
  }
  
  ${props => props.active && css`
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  `}
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: ${fadeIn} 1s ease-out 0.6s both;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: relative;
`;

const Label = styled.label`
  font-weight: 600;
  color: #2d3748;
  font-size: 14px;
  margin-bottom: 4px;
`;

const Input = styled.input`
  padding: 16px 20px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: white;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    transform: translateY(-2px);
  }
  
  &::placeholder {
    color: #a0aec0;
  }
`;

const Select = styled.select`
  padding: 16px 20px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: white;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    transform: translateY(-2px);
  }
  
  option {
    padding: 8px;
    background: white;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  padding: 16px 24px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    background: #cbd5e0;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }

  &:hover::before {
    left: 100%;
  }
`;

const MessageContainer = styled.div`
  margin-bottom: 20px;
  animation: ${fadeIn} 0.5s ease-out;
`;

const ErrorMessage = styled.div`
  background: linear-gradient(135deg, #fed7d7, #feb2b2);
  color: #c53030;
  padding: 16px;
  border-radius: 12px;
  font-size: 14px;
  border: 1px solid #feb2b2;
  box-shadow: 0 4px 12px rgba(197, 48, 48, 0.1);
`;

const SuccessMessage = styled.div`
  background: linear-gradient(135deg, #c6f6d5, #9ae6b4);
  color: #22543d;
  padding: 16px;
  border-radius: 12px;
  font-size: 14px;
  border: 1px solid #9ae6b4;
  box-shadow: 0 4px 12px rgba(34, 84, 61, 0.1);
`;

const InfoMessage = styled.div`
  background: linear-gradient(135deg, #bee3f8, #90cdf4);
  color: #2a4365;
  padding: 16px;
  border-radius: 12px;
  font-size: 14px;
  border: 1px solid #90cdf4;
  box-shadow: 0 4px 12px rgba(42, 67, 101, 0.1);
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const Spinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid white;
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [info, setInfo] = useState('');
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register form state
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerRole, setRegisterRole] = useState('team_member');
  
  const { login, register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Check for URL parameters on component mount
  useEffect(() => {
    const message = searchParams.get('message');
    if (message) {
      setInfo(decodeURIComponent(message));
    }
  }, [searchParams]);

  const clearMessages = () => {
    setError('');
    setSuccess('');
    setInfo('');
  };

  const handleTabChange = (newTab) => {
    setIsLogin(newTab);
    clearMessages();
    // Clear form data when switching tabs
    if (newTab) {
      setRegisterName('');
      setRegisterEmail('');
      setRegisterPassword('');
    } else {
      setLoginEmail('');
      setLoginPassword('');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    clearMessages();
    
    try {
      await login(loginEmail, loginPassword);
      setSuccess('Login successful! Redirecting...');
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to log in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    clearMessages();
    
    try {
      await register(registerName, registerEmail, registerPassword, registerRole);
      setSuccess('Registration successful! Redirecting...');
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to register. The email might already be in use.');
      // If registration fails, switch to login tab as the user might want to login instead
      if (error.response?.data?.message?.includes('already exists')) {
        setTimeout(() => {
          setIsLogin(true);
          setError('User already exists. Please login instead.');
        }, 1000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContainer>
      <FloatingElement />
      <FloatingElement />
      <FloatingElement />
      
      <AuthCard>
        <AuthHeader>
          <AuthTitle>TaskPilot</AuthTitle>
          <AuthSubtitle>Manage your tasks efficiently</AuthSubtitle>
        </AuthHeader>

        <TabContainer>
          <Tab 
            active={isLogin} 
            onClick={() => handleTabChange(true)}
          >
            Login
          </Tab>
          <Tab 
            active={!isLogin} 
            onClick={() => handleTabChange(false)}
          >
            Register
          </Tab>
        </TabContainer>

        <MessageContainer>
          {error && <ErrorMessage>{error}</ErrorMessage>}
          {success && <SuccessMessage>{success}</SuccessMessage>}
          {info && <InfoMessage>{info}</InfoMessage>}
        </MessageContainer>

        {isLogin ? (
          <Form onSubmit={handleLogin}>
            <FormGroup>
              <Label>Email</Label>
              <Input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Password</Label>
              <Input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </FormGroup>
            <SubmitButton type="submit" disabled={loading}>
              {loading && <Spinner />}
              {loading ? 'Logging in...' : 'Login'}
            </SubmitButton>
          </Form>
        ) : (
          <Form onSubmit={handleRegister}>
            <FormGroup>
              <Label>Full Name</Label>
              <Input
                type="text"
                value={registerName}
                onChange={(e) => setRegisterName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Email</Label>
              <Input
                type="email"
                value={registerEmail}
                onChange={(e) => setRegisterEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Password</Label>
              <Input
                type="password"
                value={registerPassword}
                onChange={(e) => setRegisterPassword(e.target.value)}
                placeholder="Create a password"
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Role</Label>
              <Select
                value={registerRole}
                onChange={(e) => setRegisterRole(e.target.value)}
                required
              >
                <option value="team_member">Team Member</option>
                <option value="project_manager">Project Manager</option>
                <option value="admin">Admin</option>
                <option value="viewer">Viewer</option>
              </Select>
            </FormGroup>
            <SubmitButton type="submit" disabled={loading}>
              {loading && <Spinner />}
              {loading ? 'Creating account...' : 'Create Account'}
            </SubmitButton>
          </Form>
        )}
      </AuthCard>
    </AuthContainer>
  );
};

export default AuthPage; 