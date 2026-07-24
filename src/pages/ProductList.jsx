import {
  Avatar,
  Box,
  Button,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Paper,
  Typography,
} from "@mui/material";

export default function ProductList({ products = [], onAddToCart, loading }) {
  if (loading) {
    return null;
  }

  return (
    <Paper sx={{ p: 2, borderRadius: 2 }}>
      <Typography variant="h6" fontWeight={700} mb={2}>
        Product List
      </Typography>
      <List disablePadding>
        {products.length === 0 ? (
          <Typography color="text.secondary">No products match your current search.</Typography>
        ) : (
          products.map((product) => (
            <ListItem
              key={product.id}
              sx={{
                p: 2,
                mb: 1.5,
                borderRadius: 3,
                bgcolor: "rgba(79, 70, 229, 0.04)",
              }}
            >
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: "#c7d2fe", color: "#4338ca" }}>
                  {product.name?.charAt(0) || "P"}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={product.name}
                secondary={`Category: ${product.category || "Uncategorized"} • Stock: ${product.stock || 0}`}
                sx={{ mr: 2 }}
              />
              <Box textAlign="right" sx={{ minWidth: 120 }}>
                <Typography fontWeight={700}>K{Number(product.price || 0).toFixed(2)}</Typography>
                <Typography variant="caption" color="text.secondary">
                  each
                </Typography>
                <Button
                  variant="contained"
                  size="small"
                  sx={{ mt: 1 }}
                  onClick={() => onAddToCart(product, 1)}
                >
                  Add
                </Button>
              </Box>
            </ListItem>
          ))
        )}
      </List>
    </Paper>
  );
}
