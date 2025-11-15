import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import {
  TextField,
  Button,
  Box,
  Grid,
  CircularProgress,
} from '@mui/material';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { updateCompany, uploadCompanyLogo, uploadCompanyBanner } from '../store/companySlice';
import { toast } from 'react-toastify';
import ImageUploader from './ImageUploader';

const CompanyEditForm = ({ profile }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    defaultValues: {
      company_name: profile?.company_name || '',
      address: profile?.address || '',
      city: profile?.city || '',
      state: profile?.state || '',
      country: profile?.country || '',
      postal_code: profile?.postal_code || '',
      website: profile?.website || '',
      industry: profile?.industry || '',
      description: profile?.description || '',
      social_links: profile?.social_links ? JSON.stringify(profile.social_links) : '',
    },
  });

  useEffect(() => {
    if (profile?.founded_date) {
      setValue('founded_date', new Date(profile.founded_date));
    }
  }, [profile, setValue]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const companyData = {
        ...data,
        founded_date: data.founded_date ? data.founded_date.toISOString().split('T')[0] : null,
        social_links: data.social_links ? JSON.parse(data.social_links) : null,
      };

      await dispatch(updateCompany(companyData)).unwrap();
      toast.success('Company profile updated successfully!');
    } catch (error) {
      toast.error(error || 'Failed to update company profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogoUpload = async (file) => {
    try {
      await dispatch(uploadCompanyLogo(file)).unwrap();
      toast.success('Logo uploaded successfully!');
    } catch (error) {
      toast.error(error || 'Failed to upload logo');
    }
  };

  const handleBannerUpload = async (file) => {
    try {
      await dispatch(uploadCompanyBanner(file)).unwrap();
      toast.success('Banner uploaded successfully!');
    } catch (error) {
      toast.error(error || 'Failed to upload banner');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Company Name"
            {...register('company_name', { required: 'Company name is required' })}
            error={!!errors.company_name}
            helperText={errors.company_name?.message}
          />
        </Grid>
        <Grid item xs={12} md={6}>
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
            label="Address"
            multiline
            rows={3}
            {...register('address', { required: 'Address is required' })}
            error={!!errors.address}
            helperText={errors.address?.message}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="City"
            {...register('city', { required: 'City is required' })}
            error={!!errors.city}
            helperText={errors.city?.message}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="State"
            {...register('state', { required: 'State is required' })}
            error={!!errors.state}
            helperText={errors.state?.message}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="Country"
            {...register('country', { required: 'Country is required' })}
            error={!!errors.country}
            helperText={errors.country?.message}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="Postal Code"
            {...register('postal_code', { required: 'Postal code is required' })}
            error={!!errors.postal_code}
            helperText={errors.postal_code?.message}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Website"
            type="url"
            {...register('website')}
            error={!!errors.website}
            helperText={errors.website?.message}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <DatePicker
            selected={watch('founded_date') ? new Date(watch('founded_date')) : null}
            onChange={(date) => setValue('founded_date', date)}
            dateFormat="yyyy-MM-dd"
            placeholderText="Founded Date"
            customInput={<TextField fullWidth label="Founded Date" />}
          />
        </Grid>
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
        <Grid item xs={12} md={6}>
          <ImageUploader
            label="Logo"
            onUpload={handleLogoUpload}
            currentImage={profile?.logo_url}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <ImageUploader
            label="Banner"
            onUpload={handleBannerUpload}
            currentImage={profile?.banner_url}
          />
        </Grid>
        <Grid item xs={12}>
          <Button type="submit" variant="contained" disabled={loading} size="large">
            {loading ? <CircularProgress size={24} /> : 'Update Profile'}
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CompanyEditForm;

