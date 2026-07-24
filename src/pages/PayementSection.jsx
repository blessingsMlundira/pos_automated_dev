import { useMemo, useState } from "react";
import {
  Paper,
  Grid,
  Typography,
  TextField,
  MenuItem,
  Button,
  Stack,
  Box,
  InputAdornment,
} from "@mui/material";

import {
  Payments,
  CreditCard,
  PhoneAndroid,
  Percent,
  
  Print,
  PointOfSale,
  CheckCircle,
  CancelOutlined,
} from "@mui/icons-material";


export default function PaymentSection() {
  const total = 1460.44;

  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [amountReceived, setAmountReceived] = useState("");

  const change = useMemo(() => {
    const amount = parseFloat(amountReceived) || 0;
    return Math.max(amount - total, 0);
  }, [amountReceived]);

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      {/* Header */}
      <Typography
        variant="subtitle1"
        fontWeight={700}
        sx={{ mb: 2 }}
      >
        Payment
      </Typography>

      {/* Inputs */}
      <Grid container spacing={2} alignItems="flex-end">
        {/* Payment Method */}
        <Grid item xs={12} md={4}>
          <Typography
            variant="caption"
            sx={{
              mb: 0.5,
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              fontWeight: 600,
            }}
          >
            <Payments sx={{ fontSize: 18 }} />
            Payment Method
          </Typography>

          <TextField
            fullWidth
            select
            size="small"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <MenuItem value="Cash">
              💵 Cash
            </MenuItem>

            <MenuItem value="Card">
              💳 Card
            </MenuItem>

            <MenuItem value="Mobile">
              📱 Mobile Money
            </MenuItem>
          </TextField>
        </Grid>

        {/* Amount Received */}
        <Grid item xs={12} md={4}>
          <Typography
            variant="caption"
            sx={{
              mb: 0.5,
              display: "block",
              fontWeight: 600,
            }}
          >
            Amount Received
          </Typography>

          <TextField
            fullWidth
            size="small"
            value={amountReceived}
            onChange={(e) => setAmountReceived(e.target.value)}
            placeholder="0.00"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  K
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        {/* Change */}
        <Grid item xs={12} md={4}>
          <Typography
            variant="caption"
            sx={{
              mb: 0.5,
              display: "block",
              fontWeight: 600,
            }}
          >
            Change
          </Typography>

          <Box
            sx={{
              height: 40,
              borderRadius: 1.5,
              border: "1px solid",
              borderColor: "success.light",
              bgcolor: "success.50",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: 2,
              mb: 4,
            }}
          >
            <Typography
              variant="h6"
              fontWeight={700}
              color="success.main"
            >
              K{change.toFixed(2)}
            </Typography>

            {change > 0 && (
              <CheckCircle
                color="success"
                sx={{ fontSize: 20 }}
              />
            )}
          </Box>
        </Grid>
      </Grid>

      {/* Buttons */}
      <Stack
  direction="row"
  spacing={1.5}
  mt={3}
  flexWrap="wrap"
  alignItems="center"
>
  <Button
    size="small"
    variant="outlined"
    startIcon={<Percent />}
    sx={{
      textTransform: "none",
      borderRadius: 2,
      mt: 4,
    }}
  >
    Discount (F6)
  </Button>

  <Button
    size="small"
    variant="outlined"
    color="warning"
    sx={{
      textTransform: "none",
      borderRadius: 2,
      mt: 4,
    }}
  >
    Hold Sale (F3)
  </Button>

  <Button
    size="small"
    variant="outlined"
    color="secondary"
    startIcon={<Print />}
    sx={{
      textTransform: "none",
      borderRadius: 2,
      mt: 4,
    }}
  >
    Print Receipt (F7)
  </Button>

  <Button
    size="small"
    variant="outlined"
    color="info"
    startIcon={<PointOfSale />}
    sx={{
      textTransform: "none",
      borderRadius: 2,
      mt: 4,
    }}
  >
    Open Drawer (F8)
  </Button>

 
  
</Stack>




<Stack
  direction="row"
  spacing={2}
  sx={{ mt: 4, width: '100%' }}
>
  {/* Cancel Sale Button */}
  <Button
    fullWidth
    size="large"
    variant="outlined"
    color="error"
    startIcon={<CancelOutlined sx={{ fontSize: '1.75rem !important' }} />}
    sx={{
      py: 1.75,
      fontSize: '1.1rem',
      fontWeight: 700,
      borderRadius: 2,
      textTransform: 'none',
      borderWidth: 2,
      '&:hover': {
        borderWidth: 2,
      },
    }}
  >
    Cancel Sale
  </Button>

  {/* Complete Sale Button */}
  <Button
    fullWidth
    size="large"
    variant="contained"
    color="success"
    startIcon={<CheckCircle sx={{ fontSize: '1.75rem !important' }} />}
    sx={{
      py: 1.75,
      fontSize: '1.1rem',
      fontWeight: 700,
      borderRadius: 2,
      textTransform: 'none',
      boxShadow: 2,
    }}
  >
    Complete Sale
  </Button>
</Stack>



    </Paper>
  );
}