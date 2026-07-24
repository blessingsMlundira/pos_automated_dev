import {
  Paper,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  CardActionArea,
} from "@mui/material";

import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";

const items = [
  ["Coke", "Refreshing soda", "#fde68a"],
  ["Water", "Pure bottled water", "#bfdbfe"],
  ["Bread", "Fresh bakery loaf", "#fed7aa"],
  ["Milk", "Full cream", "#fbcfe8"],
];

export default function PopularProducts() {
  return (
    <Paper sx={{ p: 3, borderRadius: 2, mt: 2, width: 400 }}>
      <Typography variant="h6" fontWeight={700} mb={2}>
        Popular Products
      </Typography>
      <Grid container spacing={1.5}>
  {items.map(([name, subtitle, bg]) => (
    <Grid item xs={6} key={name}>
      <Card
        sx={{
          borderRadius: 3,
          overflow: "hidden",
          border: "1px solid",
          borderColor: "divider",
          transition: "0.2s",
          "&:hover": {
            transform: "translateY(-3px)",
            boxShadow: 3,
          },
        }}
      >
        <CardActionArea>
          {/* Product Thumbnail */}
          <Box
            sx={{
              height: 75,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: bg,
            }}
          >
            <Box
              sx={{
                width: 55,
                height: 55,
                borderRadius: "50%",
                bgcolor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: 1,
              }}
            >
              <Inventory2OutlinedIcon
                fontSize="large"
                color="primary"
              />
            </Box>
          </Box>

          {/* Product Info */}
          <CardContent sx={{ p: 1.5 }}>
            <Typography
              variant="subtitle2"
              fontWeight={700}
              noWrap
            >
              {name}
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
              noWrap
            >
              {subtitle}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </Grid>
  ))}
</Grid>
    </Paper>
  );
}
