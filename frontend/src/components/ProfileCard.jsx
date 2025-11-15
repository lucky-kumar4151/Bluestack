import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  Chip,
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LanguageIcon from '@mui/icons-material/Language';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';

const ProfileCard = ({ profile, user }) => {
  return (
    <Card>
      {profile.banner_url && (
        <Box
          sx={{
            height: 200,
            backgroundImage: `url(${profile.banner_url})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}
      <CardContent>
        <Box display="flex" alignItems="center" mb={2}>
          {profile.logo_url && (
            <Box
              component="img"
              src={profile.logo_url}
              alt={profile.company_name}
              sx={{
                width: 80,
                height: 80,
                borderRadius: 2,
                mr: 2,
                objectFit: 'cover',
              }}
            />
          )}
          <Box>
            <Typography variant="h5" component="h2">
              {profile.company_name}
            </Typography>
            <Chip label={profile.industry} color="primary" size="small" sx={{ mt: 1 }} />
          </Box>
        </Box>

        {profile.description && (
          <Typography variant="body2" color="text.secondary" paragraph>
            {profile.description}
          </Typography>
        )}

        <Grid container spacing={2} sx={{ mt: 2 }}>
          <Grid item xs={12} sm={6}>
            <Box display="flex" alignItems="center" mb={1}>
              <LocationOnIcon sx={{ mr: 1, color: 'text.secondary' }} />
              <Typography variant="body2">
                {profile.address}, {profile.city}, {profile.state}, {profile.country} - {profile.postal_code}
              </Typography>
            </Box>
          </Grid>
          {profile.website && (
            <Grid item xs={12} sm={6}>
              <Box display="flex" alignItems="center" mb={1}>
                <LanguageIcon sx={{ mr: 1, color: 'text.secondary' }} />
                <Typography variant="body2" component="a" href={profile.website} target="_blank" rel="noopener">
                  {profile.website}
                </Typography>
              </Box>
            </Grid>
          )}
          {profile.founded_date && (
            <Grid item xs={12} sm={6}>
              <Box display="flex" alignItems="center">
                <CalendarTodayIcon sx={{ mr: 1, color: 'text.secondary' }} />
                <Typography variant="body2">
                  Founded: {new Date(profile.founded_date).getFullYear()}
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>

        {profile.social_links && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Social Links:
            </Typography>
            {Object.entries(profile.social_links).map(([platform, url]) => (
              <Chip
                key={platform}
                label={platform}
                component="a"
                href={url}
                target="_blank"
                rel="noopener"
                clickable
                sx={{ mr: 1, mb: 1 }}
              />
            ))}
          </Box>
        )}

        {user && (
          <Box sx={{ mt: 3, pt: 2, borderTop: 1, borderColor: 'divider' }}>
            <Typography variant="subtitle2" color="text.secondary">
              Owner: {user.full_name} ({user.email})
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default ProfileCard;

