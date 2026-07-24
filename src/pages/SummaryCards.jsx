import { Box, Grid, Paper, Typography } from "@mui/material";

const formatCurrency = (value) => `K${Number(value || 0).toFixed(2)}`;

export default function SummaryCards({ summary }) {
  const cards = [
    ["Today's Sales", formatCurrency(summary?.totalSales || 0)],
    ["Transactions", summary?.transactions?.toString() || "0"],
    ["Items Sold", summary?.itemsSold?.toString() || "0"],
    ["Average Sale", formatCurrency(summary?.averageSale || 0)],
  ];

  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      {cards.map((card, index) => (
        <Grid item xs={12} sm={6} md={3} key={card[0]}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 4,
              minHeight: 130,
              background: index % 2 === 0 ? "rgba(79, 70, 229, 0.08)" : "rgba(236, 72, 153, 0.08)",
              border: "1px solid rgba(79, 70, 229, 0.14)",
            }}
          >
            <Typography color="text.secondary" variant="body2" sx={{ mb: 1 }}>
              {card[0]}
            </Typography>
            <Box display="flex" alignItems="baseline" justifyContent="space-between">
              <Typography variant="h5" fontWeight={800} color="text.primary">
                {card[1]}
              </Typography>
            </Box>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}
