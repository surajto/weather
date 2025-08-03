import React from 'react';
import { Card, CardContent, Typography, Box, Grid } from '@mui/material';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import OpacityIcon from '@mui/icons-material/Opacity';
import AirIcon from '@mui/icons-material/Air';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export default function Temperature({ tempData }) {
  if (!tempData || !tempData.main || !tempData.weather || !tempData.sys) {
    return null;
  }

  return (
    <Card
      sx={{
        maxWidth: 500,
        margin: '2rem auto',
        background: 'linear-gradient(135deg, #e0f7fa, #ffffff)',
        boxShadow: 4,
        borderRadius: '16px',
        p: 2
      }}
    >
      <CardContent>
        <Typography variant="h5" component="div" gutterBottom>
          <LocationOnIcon fontSize="small" sx={{ mr: 1 }} />
          {tempData.name}, {tempData.sys.country}
        </Typography>

        <Typography variant="h3" color="text.primary" sx={{ mb: 2 }}>
          {Math.round(tempData.main.temp)}°C
        </Typography>

        <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
          {tempData.weather[0].description.charAt(0).toUpperCase() + tempData.weather[0].description.slice(1)}
        </Typography>

        <Grid container spacing={3.55}>
          <Grid item xs={6}>
            <Box display="flex" alignItems="center">
              <WbSunnyIcon sx={{ mr: 1 }} />
              <Typography>Feels like: {Math.round(tempData.main.feels_like)}°C</Typography>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box display="flex" alignItems="center">
              <OpacityIcon sx={{ mr: 1 }} />
              <Typography>Humidity: {tempData.main.humidity}%</Typography>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box display="flex" alignItems="center">
              <AirIcon sx={{ mr: 1 }} />
              <Typography>Wind: {tempData.wind.speed} m/s</Typography>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box display="flex" alignItems="center">
              <AccessTimeIcon sx={{ mr: 1 }} />
              <Typography>
                Sunrise: {new Date(tempData.sys.sunrise * 1000).toLocaleTimeString()}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box display="flex" alignItems="center">
              <AccessTimeIcon sx={{ mr: 1 }} />
              <Typography>
                Sunset: {new Date(tempData.sys.sunset * 1000).toLocaleTimeString()}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
