import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  InputAdornment,
  MenuItem,
  Select,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import PersonOutlineIcon from "@mui/icons-material/Person";

const formatCurrency = (value) => `K${Number(value || 0).toFixed(2)}`;

export default function PosSummary({
  customers = [],
  selectedCustomer,
  onCustomerChange,
  discountValue,
  onDiscountValueChange,
  discountType,
  onDiscountTypeChange,
  subtotal,
  vat,
  total,
}) {
  const handleDiscountType = (event, newType) => {
    if (newType !== null) {
      onDiscountTypeChange(newType);
    }
  };

  return (
    <Box sx={{ maxWidth: 650, p: 1 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 3, boxShadow: "none", borderColor: "#e5e7eb", p: 2.5 }}>
            <CardContent sx={{ p: "0 !important" }}>
              <Box sx={{ display: "flex", alignItems: "center", mb: 1, gap: 0.5 }}>
                <PersonOutlineIcon sx={{ color: "#1976d2", fontSize: 20 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#111827" }}>
                  Customer
                </Typography>
              </Box>

              <Box sx={{ display: "flex", gap: 1, mb: 2.5 }}>
                <Select
                  value={selectedCustomer}
                  onChange={(event) => onCustomerChange(event.target.value)}
                  size="small"
                  fullWidth
                  startAdornment={
                    <InputAdornment position="start">
                      <PersonOutlineIcon sx={{ fontSize: 18, color: "#9ca3af" }} />
                    </InputAdornment>
                  }
                  sx={{ borderRadius: 2, fontSize: "0.875rem", backgroundColor: "#fff", "& .MuiSelect-select": { py: 1 } }}
                >
                  <MenuItem value="walk-in">Walk-in Customer</MenuItem>
                  {customers.map((customer) => (
                    <MenuItem key={customer.id} value={customer.id}>
                      {customer.name}
                    </MenuItem>
                  ))}
                </Select>

                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<AddIcon />}
                  sx={{ whiteSpace: "nowrap", borderRadius: 2, textTransform: "none", fontWeight: 600, fontSize: "10px", borderColor: "#90caf9", px: 2 }}
                >
                  New Customer
                </Button>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", mb: 1, gap: 0.5 }}>
                <LocalOfferOutlinedIcon sx={{ color: "#1976d2", fontSize: 18 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#111827" }}>
                  Discount
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center" }}>
                <TextField
                  value={discountValue}
                  onChange={(event) => onDiscountValueChange(event.target.value)}
                  size="small"
                  fullWidth
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderTopRightRadius: 0,
                      borderBottomRightRadius: 0,
                      backgroundColor: "#fff",
                    },
                    "& .MuiInputBase-input": {
                      py: 1,
                      fontSize: "0.9rem",
                    },
                  }}
                />
                <ToggleButtonGroup value={discountType} exclusive onChange={handleDiscountType} size="small" sx={{ height: 38, "& .MuiToggleButton-root": { borderRadius: 0, px: 1.5, fontWeight: 600, color: "#6b7280", borderColor: "#rgba(0, 0, 0, 0.23)", "&.Mui-selected": { color: "#1976d2", backgroundColor: "#f0f7ff" }, "&:last-of-type": { borderTopRightRadius: 8, borderBottomRightRadius: 8 } } }}>
                  <ToggleButton value="%">%</ToggleButton>
                  <ToggleButton value="K">K</ToggleButton>
                </ToggleButtonGroup>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ height: "100%", borderRadius: 3, boxShadow: "none", borderColor: "#e5e7eb", p: 2.5, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <CardContent sx={{ p: "0 !important" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
                <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500 }}>
                  Subtotal
                </Typography>
                <Typography variant="body2" sx={{ color: "#111827", fontWeight: 600 }}>
                  {formatCurrency(subtotal)}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
                <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500 }}>
                  VAT (16%)
                </Typography>
                <Typography variant="body2" sx={{ color: "#111827", fontWeight: 600 }}>
                  {formatCurrency(vat)}
                </Typography>
              </Box>

              <Divider sx={{ my: 1.5, borderColor: "#e5e7eb" }} />

              <Typography variant="h6" sx={{ fontWeight: 800, color: "#111827", mb: 0.5 }}>
                TOTAL
              </Typography>

              <Box sx={{ textAlign: "right", mt: 1 }}>
                <Typography variant="h3" sx={{ fontWeight: 700, color: "#0066cc", fontSize: { xs: "2rem", sm: "2.4rem" }, letterSpacing: "-0.5px" }}>
                  {formatCurrency(total)}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}