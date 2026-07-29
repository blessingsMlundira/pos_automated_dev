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
  Percent,
  Print,
  PointOfSale,
  CheckCircle,
  CancelOutlined,
} from "@mui/icons-material";

export default function PaymentSection({
  cart = [],
  total = 0,
  customer,
  clearCart,
  setSales,
  refreshProducts,
  printReceipt,
}) {
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [amountReceived, setAmountReceived] = useState("");
  const [processing, setProcessing] = useState(false);

  const change = useMemo(() => {
    const amount = Number(amountReceived) || 0;
    return Math.max(amount - total, 0);
  }, [amountReceived, total]);

  // Helper safely format currency values
  const formatCurrency = (val) => `K${(Number(val) || 0).toFixed(2)}`;

  // Helper to allow manually printing active draft cart before completing
  const printCurrentCart = () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    const draftSale = {
      invoice: "DRAFT-" + Date.now().toString().slice(-4),
      customer: customer === "walk-in" || !customer ? "Walk-in" : customer,
      payment_method: paymentMethod,
      paymentMethod: paymentMethod, // Provided both formats for safety
      amount_received: Number(amountReceived) || 0,
      amountReceived: Number(amountReceived) || 0,
      change,
      total,
      subtotal: total / 1.16,
      vat: total - (total / 1.16),
      items: cart.map((item) => ({
        name: item.name || item.title || "Item",
        qty: item.qty || item.quantity || 1,
        price: Number(item.price) || 0,
        total: Number(item.total || (item.price * item.qty)) || 0,
      })),
    };

    printReceipt(draftSale);
  };

  const canCompleteSale =
    cart.length > 0 && Number(amountReceived) >= total && !processing;

  async function completeSale() {
    if (!canCompleteSale) return;

    try {
      setProcessing(true);

      const payloadItems = cart.map((item) => ({
        product_id: item.product_id || item.id,
        name: item.name || item.title || "Item",
        qty: item.qty || item.quantity || 1,
        price: Number(item.price) || 0,
        total: Number(item.total || (item.price * item.qty)) || 0,
      }));

      const sale = {
        invoice: "INV-" + Date.now(),
        customer_id: customer === "walk-in" ? null : customer,
        customer: customer === "walk-in" || !customer ? "Walk-in" : customer,
        payment_method: paymentMethod,
        amount_received: Number(amountReceived),
        change,
        total,
        subtotal: total / 1.16,
        vat: total - (total / 1.16),
        items: payloadItems,
      };

      const response = await fetch("http://localhost:5000/api/sales", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sale),
      });

      if (!response.ok) {
        throw new Error("Sale could not be completed");
      }

      const savedSale = await response.json();

      // Fallback merge: if backend response doesn't include items or financial breakdowns, merge local data
      const finalReceiptData = {
        ...sale,
        ...savedSale,
        items: savedSale.items && savedSale.items.length > 0 ? savedSale.items : payloadItems,
      };

      if (setSales) {
        setSales((previous) => [...previous, finalReceiptData]);
      }

      // Auto-print receipt upon successful sale completion with guaranteed non-empty data
      printReceipt(finalReceiptData);

      clearCart();
      setAmountReceived("");

      if (refreshProducts) {
        await refreshProducts();
      }
    } catch (error) {
      console.error("Sale error:", error);
      alert("Failed to complete sale");
    } finally {
      setProcessing(false);
    }
  }

  function cancelSale() {
    if (window.confirm("Clear current sale?")) {
      clearCart();
      setAmountReceived("");
    }
  }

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
      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
        Payment
      </Typography>

      <Grid container spacing={2} alignItems="flex-end">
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
            <MenuItem value="Cash">💵 Cash</MenuItem>
            <MenuItem value="Card">💳 Card</MenuItem>
            <MenuItem value="Mobile">📱 Mobile Money</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} md={4}>
          <Typography
            variant="caption"
            sx={{ mb: 0.5, display: "block", fontWeight: 600 }}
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
                <InputAdornment position="start">K</InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <Typography
            variant="caption"
            sx={{ mb: 0.5, display: "block", fontWeight: 600 }}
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
            <Typography variant="h6" fontWeight={700} color="success.main">
              K{change.toFixed(2)}
            </Typography>

            {change > 0 && (
              <CheckCircle color="success" sx={{ fontSize: 20 }} />
            )}
          </Box>
        </Grid>
      </Grid>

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
          sx={{ textTransform: "none", borderRadius: 2, mt: 4 }}
        >
          Discount (F6)
        </Button>

        <Button
          size="small"
          variant="outlined"
          color="warning"
          sx={{ textTransform: "none", borderRadius: 2, mt: 4 }}
        >
          Hold Sale (F3)
        </Button>

        <Button
          size="small"
          variant="outlined"
          color="secondary"
          startIcon={<Print />}
          onClick={printCurrentCart}
          sx={{ textTransform: "none", borderRadius: 2, mt: 4 }}
        >
          Print Receipt (F7)
        </Button>

        <Button
          size="small"
          variant="outlined"
          color="info"
          startIcon={<PointOfSale />}
          sx={{ textTransform: "none", borderRadius: 2, mt: 4 }}
        >
          Open Drawer (F8)
        </Button>
      </Stack>

      <Stack direction="row" spacing={2} sx={{ mt: 4, width: "100%" }}>
        <Button
          fullWidth
          size="large"
          variant="outlined"
          color="error"
          startIcon={
            <CancelOutlined sx={{ fontSize: "1.75rem !important" }} />
          }
          onClick={cancelSale}
          sx={{
            py: 1.75,
            fontSize: "1.1rem",
            fontWeight: 700,
            borderRadius: 2,
            textTransform: "none",
            borderWidth: 2,
          }}
        >
          Cancel Sale
        </Button>

        <Button
          fullWidth
          size="large"
          variant="contained"
          color="success"
          id="complete-sale-button"
          disabled={!canCompleteSale}
          onClick={completeSale}
          startIcon={
            <CheckCircle sx={{ fontSize: "1.75rem !important" }} />
          }
          sx={{
            py: 1.75,
            fontSize: "1.1rem",
            fontWeight: 700,
            borderRadius: 2,
            textTransform: "none",
            boxShadow: 2,
          }}
        >
          {processing ? "Processing..." : "Complete Sale"}
        </Button>
      </Stack>
    </Paper>
  );
}