import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
  MenuItem,
  Grid,
} from '@mui/material';
import { register, verifyMobileAction } from '../store/authSlice';
import { toast } from 'react-toastify';
import { signInWithPhoneNumber } from 'firebase/auth';
import { auth } from '../config/firebase';

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const { register: registerForm, handleSubmit, formState: { errors }, watch } = useForm();
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [userId, setUserId] = useState(null);

  const onSubmit = async (data) => {
    try {
      // Validate phone number before submission
      if (!phoneNumber || phoneNumber.trim() === '') {
        toast.error('Please enter a valid mobile number');
        return;
      }

      // Ensure phone number has country code (react-phone-input-2 should handle this, but double-check)
      const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+${phoneNumber}`;
      
      const response = await dispatch(register({ ...data, mobile_no: formattedPhone })).unwrap();
      setUserId(response.data.user_id);
      toast.success('Registration successful! Please verify your mobile number.');
      
      // Setup reCAPTCHA and send OTP
      if (!window.recaptchaVerifier) {
        const { RecaptchaVerifier } = await import('firebase/auth');
        window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          size: 'invisible',
        });
      }
      const confirmation = await signInWithPhoneNumber(auth, phoneNumber, window.recaptchaVerifier);
      setConfirmationResult(confirmation);
      setStep(2);
    } catch (err) {
      toast.error(err || 'Registration failed');
    }
  };

  const verifyOTP = async () => {
    try {
      await confirmationResult.confirm(otp);
      if (userId) {
        await dispatch(verifyMobileAction({ userId, otp })).unwrap();
        toast.success('Mobile verified successfully!');
        navigate('/login');
      } else {
        toast.error('User ID not found. Please register again.');
      }
    } catch (err) {
      toast.error('Invalid OTP. Please try again.');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Register
        </Typography>
        {step === 1 ? (
          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 3 }}>
            <TextField
              fullWidth
              label="Full Name"
              margin="normal"
              {...registerForm('full_name', {
                required: 'Full name is required',
                minLength: { value: 2, message: 'Name must be at least 2 characters' },
              })}
              error={!!errors.full_name}
              helperText={errors.full_name?.message}
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              margin="normal"
              {...registerForm('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              margin="normal"
              {...registerForm('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Password must be at least 8 characters' },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
                  message: 'Password must contain uppercase, lowercase, number, and special character',
                },
              })}
              error={!!errors.password}
              helperText={errors.password?.message}
            />
            <Box sx={{ mt: 2, mb: 2 }}>
              <PhoneInput
                country={'in'}
                value={phoneNumber}
                onChange={(value) => {
                  setPhoneNumber(value);
                }}
                inputStyle={{ width: '100%', height: '56px' }}
                countryCodeEditable={false}
                specialLabel="Mobile Number"
                required
                isValid={(value, country) => {
                  if (value.match(/^[0-9]{10}$/)) {
                    return true;
                  } else if (value.length > 10) {
                    return true;
                  } else {
                    return false;
                  }
                }}
              />
              {!phoneNumber && (
                <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75 }}>
                  Mobile number is required
                </Typography>
              )}
            </Box>
            <TextField
              fullWidth
              select
              label="Gender"
              margin="normal"
              defaultValue=""
              {...registerForm('gender', {
                required: 'Gender is required',
              })}
              error={!!errors.gender}
              helperText={errors.gender?.message}
            >
              <MenuItem value="m">Male</MenuItem>
              <MenuItem value="f">Female</MenuItem>
              <MenuItem value="o">Other</MenuItem>
            </TextField>
            <input type="hidden" {...registerForm('signup_type')} value="e" />
            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {error}
              </Alert>
            )}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : 'Register'}
            </Button>
            <Typography align="center">
              Already have an account? <Link to="/login">Login</Link>
            </Typography>
          </Box>
        ) : (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Verify Mobile Number
            </Typography>
            <TextField
              fullWidth
              label="Enter OTP"
              margin="normal"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2 }}
              onClick={verifyOTP}
            >
              Verify OTP
            </Button>
          </Box>
        )}
        <div id="recaptcha-container"></div>
      </Paper>
    </Container>
  );
};

export default Register;

