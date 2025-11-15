import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Alert,
} from '@mui/material';
import { logout } from '../store/authSlice';
import { fetchCompanyProfile, createCompany } from '../store/companySlice';
import { toast } from 'react-toastify';
import CompanyRegistrationForm from '../components/CompanyRegistrationForm';
import ProfileCard from '../components/ProfileCard';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { profile, loading, error } = useSelector((state) => state.company);
  const [showRegistration, setShowRegistration] = useState(false);

  useEffect(() => {
    if (user) {
      dispatch(fetchCompanyProfile()).catch((err) => {
        if (err.includes('not found')) {
          setShowRegistration(true);
        }
      });
    }
  }, [dispatch, user]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  if (loading && !profile) {
    return (
      <Container>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Dashboard
        </Typography>
        <Box>
          <Button variant="outlined" sx={{ mr: 2 }} onClick={() => navigate('/settings')}>
            Settings
          </Button>
          <Button variant="outlined" onClick={handleLogout}>
            Logout
          </Button>
        </Box>
      </Box>

      {error && !error.includes('not found') && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {showRegistration || !profile ? (
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom>
            Complete Your Company Registration
          </Typography>
          <CompanyRegistrationForm
            onSuccess={() => {
              setShowRegistration(false);
              dispatch(fetchCompanyProfile());
            }}
          />
        </Paper>
      ) : (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <ProfileCard profile={profile} user={user} />
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Quick Actions
                </Typography>
                <Button
                  fullWidth
                  variant="contained"
                  sx={{ mt: 2 }}
                  onClick={() => navigate('/settings')}
                >
                  Edit Profile
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default Dashboard;

