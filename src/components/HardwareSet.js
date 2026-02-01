import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Grid } from '@mui/material';

const HardwareSet = ({ hardwareSet, isJoined }) => {
  const [quantity, setQuantity] = useState('');
  const [checkedOut, setCheckedOut] = useState(hardwareSet.checkedOut);

  const handleQuantityChange = (event) => {
    setQuantity(event.target.value);
  };

  const handleCheckOut = () => {
    const qty = parseInt(quantity);
    if (qty && qty > 0 && qty <= (hardwareSet.available - checkedOut)) {
      setCheckedOut(checkedOut + qty);
      setQuantity('');
    }
  };

  const handleCheckIn = () => {
    const qty = parseInt(quantity);
    if (qty && qty > 0 && qty <= checkedOut) {
      setCheckedOut(checkedOut - qty);
      setQuantity('');
    }
  };

  return (
    <Box sx={{ mb: 2, p: 2, border: '1px solid #ddd', borderRadius: 1 }}>
      <Typography variant="subtitle2" gutterBottom>
        {hardwareSet.name}: {checkedOut}/{hardwareSet.available}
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
              disabled={!quantity || checkedOut === 0}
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
              disabled={!quantity || checkedOut >= hardwareSet.available}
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