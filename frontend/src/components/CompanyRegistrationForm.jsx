import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import {
  TextField,
  Button,
  Box,
  Grid,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  CircularProgress,
} from '@mui/material';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { createCompany, uploadCompanyLogo, uploadCompanyBanner } from '../store/companySlice';
import { toast } from 'react-toastify';
import ImageUploader from './ImageUploader';

const steps = ['Basic Information', 'Address Details', 'Additional Information'];

const CompanyRegistrationForm = ({ onSuccess }) => {
  const dispatch = useDispatch();
  const [activeStep, setActiveStep] = useState(0);
  const [logoFile, setLogoFile] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm();

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      let logoUrl = null;
      let bannerUrl = null;

      if (logoFile) {
        const logoResult = await dispatch(uploadCompanyLogo(logoFile)).unwrap();
        logoUrl = logoResult.logo_url;
      }

      if (bannerFile) {
        const bannerResult = await dispatch(uploadCompanyBanner(bannerFile)).unwrap();
        bannerUrl = bannerResult.banner_url;
      }

      const companyData = {
        ...data,
        logo_url: logoUrl,
        banner_url: bannerUrl,
        founded_date: data.founded_date ? data.founded_date.toISOString().split('T')[0] : null,
        social_links: data.social_links ? JSON.parse(data.social_links) : null,
      };

      await dispatch(createCompany(companyData)).unwrap();
      toast.success('Company profile created successfully!');
      onSuccess();
    } catch (error) {
      toast.error(error || 'Failed to create company profile');
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Company Name"
                {...register('company_name', { required: 'Company name is required' })}
                error={!!errors.company_name}
                helperText={errors.company_name?.message}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Industry"
                {...register('industry', { required: 'Industry is required' })}
                error={!!errors.industry}
                helperText={errors.industry?.message}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Website"
                type="url"
                {...register('website')}
                error={!!errors.website}
                helperText={errors.website?.message}
              />
            </Grid>
            <Grid item xs={12}>
              <DatePicker
                selected={watch('founded_date') ? new Date(watch('founded_date')) : null}
                onChange={(date) => setValue('founded_date', date)}
                dateFormat="yyyy-MM-dd"
                placeholderText="Founded Date"
                customInput={<TextField fullWidth label="Founded Date" />}
              />
            </Grid>
          </Grid>
        );
      case 1:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                multiline
                rows={3}
                {...register('address', { required: 'Address is required' })}
                error={!!errors.address}
                helperText={errors.address?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="City"
                {...register('city', { required: 'City is required' })}
                error={!!errors.city}
                helperText={errors.city?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="State"
                {...register('state', { required: 'State is required' })}
                error={!!errors.state}
                helperText={errors.state?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Country"
                {...register('country', { required: 'Country is required' })}
                error={!!errors.country}
                helperText={errors.country?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Postal Code"
                {...register('postal_code', { required: 'Postal code is required' })}
                error={!!errors.postal_code}
                helperText={errors.postal_code?.message}
              />
            </Grid>
          </Grid>
        );
      case 2:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={4}
                {...register('description')}
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Social Links (JSON)"
                placeholder='{"linkedin": "https://linkedin.com/...", "twitter": "https://twitter.com/..."}'
                {...register('social_links')}
                error={!!errors.social_links}
                helperText={errors.social_links?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <ImageUploader
                label="Logo"
                onUpload={setLogoFile}
                currentImage={null}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <ImageUploader
                label="Banner"
                onUpload={setBannerFile}
                currentImage={null}
              />
            </Grid>
          </Grid>
        );
      default:
        return null;
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 3 }}>
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box sx={{ mb: 3 }}>
        {renderStepContent(activeStep)}
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button disabled={activeStep === 0} onClick={handleBack}>
          Back
        </Button>
        {activeStep < steps.length - 1 ? (
          <Button variant="contained" onClick={handleNext}>
            Next
          </Button>
        ) : (
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={24} /> : 'Submit'}
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default CompanyRegistrationForm;

