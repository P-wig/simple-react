import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Grid } from '@mui/material';
import { useHardware } from './HardwareContext';

const HardwareSet = ({ projectId, hardwareSet, isJoined }) => {
  const [quantity, setQuantity] = useState('');
  const { globalHardware, checkOut, checkIn, getProjectCheckout } = useHardware();
  
  const projectCheckedOut = getProjectCheckout(projectId, hardwareSet.name);
  const globalAvailable = globalHardware[hardwareSet.name].available;
  const globalTotal = globalHardware[hardwareSet.name].total;

  const handleQuantityChange = (event) => {
    setQuantity(event.target.value);
  };

  const handleCheckOut = () => {
    if (checkOut(projectId, hardwareSet.name, quantity)) {
      setQuantity('');
    }
  };

  const handleCheckIn = () => {
    if (checkIn(projectId, hardwareSet.name, quantity)) {
      setQuantity('');
    }
  };

  return (
    <Box sx={{ mb: 2, p: 2, border: '1px solid #ddd', borderRadius: 1 }}>
      <Typography variant="subtitle2" gutterBottom>
        {hardwareSet.name}: {projectCheckedOut}/{globalTotal} (Available: {globalAvailable})
      </Typography>
      
      {isJoined && (
        <Grid container spacing={1} alignItems="center">
          <Grid item xs={12}>
            <TextField
              fullWidth
              size="small"
              type="number"
              placeholder="Enter qty"
              value={quantity}
              onChange={handleQuantityChange}
              sx={{ mb: 1 }}
            />
          </Grid>
          <Grid item xs={6}>
            <Button
              variant="outlined"
              size="small"
              fullWidth
              onClick={handleCheckIn}
              disabled={!quantity || projectCheckedOut === 0}
            >
              Check In
            </Button>
          </Grid>
          <Grid item xs={6}>
            <Button
              variant="contained"
              size="small"
              fullWidth
              onClick={handleCheckOut}
              disabled={!quantity || parseInt(quantity) > globalAvailable}
            >
              Check Out
            </Button>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default HardwareSet;