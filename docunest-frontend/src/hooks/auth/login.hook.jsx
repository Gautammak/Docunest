import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { doFetchLogin } from '../../actions/auth/auth.action';
import { useAuth } from '../../context/AuthContext';
import { validateLoginForm as validateLoginFields } from '../../validations/auth.validation';

export function useLoginHook() {
  const navigate = useNavigate();
  const { setAuthenticatedSession } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [isViewPassword, setIsViewPassword] = useState(false);
  const [validateMessages, setValidateMessages] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
    setValidateMessages((prev) => ({ ...prev, [name]: '' }));
  };

  const handleIsViewPassword = () => setIsViewPassword((prev) => !prev);

  const validateLoginForm = () => {
    return validateLoginFields(loginData.email, loginData.password);
  };

  const handleLoginSubmit = async () => {
    const validation = validateLoginForm();
    if (!validation.valid) {
      setValidateMessages(validation.errors);
      return;
    }

    setIsLoading(true);
    try {
      const response = await doFetchLogin(loginData);

      if (response?.status === 200 || response?.data?.success) {
        const token = response?.data?.token;
        const user = response?.data?.user;
        if (token && user) {
          const userData = {
            id: user.id,
            email: user.email,
            name: user.name,
          };

          setAuthenticatedSession(token, userData);
          toast.success('Login successful');
          navigate('/dashboard', { replace: true });
        } else {
          const errorMsg = response?.data?.message || 'Login failed';
          setValidateMessages({ form: errorMsg });
          toast.error(errorMsg);
        }
      } else {
        const errorMsg = response?.data?.message || 'Login failed';
        setValidateMessages({ form: errorMsg });
        toast.error(errorMsg);
      }
    } catch (error) {
      const errorMsg = error?.message || 'Login failed';
      setValidateMessages({ form: errorMsg });
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    loginData,
    isViewPassword,
    validateMessages,
    handleInputChange,
    handleLoginSubmit,
    handleIsViewPassword,
  };
}

export default useLoginHook;
