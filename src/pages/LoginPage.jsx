import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import LoginForm from '../components/forms/LoginForm';

function LoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary-50">
        <div className="animate-pulse text-secondary-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-secondary-50">
      {/* Left Side - Login Form */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-secondary-900 mb-2">
              Welcome back
            </h2>
          </div>

          {/* Login Form */}
          <LoginForm />
        </div>
      </div>

      {/* Right Side - Branding */}
      <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center bg-primary">
        <div className="text-start text-white  px-16 ">
          <h1 className="text-4xl font-bold mb-6">ticktock</h1>
          <p className="text-primary-100 leading-relaxed">
            Introducing ticktock, our cutting-edge timesheet web application designed 
            to revolutionize how you manage employee work hours. With ticktock, you 
            can effortlessly track and monitor employee attendance and productivity 
            from anywhere, anytime, using any internet-connected device.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
