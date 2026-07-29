import { useState } from "react";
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
import { motion, AnimatePresence } from "framer-motion";

// Custom Apple-style physics curve for fluid motion
const appleSpring = {
  type: "spring",
  stiffness: 320,
  damping: 32,
  mass: 0.8,
};

export default function ProductList({
  products = [],
  onAddToCart,
  loading,
}) {
  const [showAll, setShowAll] = useState(false);

  if (loading) {
    return (
      <Paper sx={{ p: 2, borderRadius: 2 }}>
        <Typography>Loading products...</Typography>
      </Paper>
    );
  }

  const displayedProducts = showAll ? products : products.slice(0, 5);

  return (
    <Paper sx={{ p: 2, borderRadius: 3, overflow: "hidden" }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h6" fontWeight={700}>
          Product List
        </Typography>

        {products.length > 5 && (
          <Button
            size="small"
            onClick={() => setShowAll(!showAll)}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            {showAll ? "Show Less" : "View All"}
          </Button>
        )}
      </Box>

      <List disablePadding>
        {products.length === 0 ? (
          <Typography color="text.secondary">
            No products match your current search.
          </Typography>
        ) : (
          <AnimatePresence initial={false}>
            {displayedProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 15, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={appleSpring}
              >
                <ListItem
                  sx={{
                    p: 2,
                    mb: 1.5,
                    borderRadius: 3,
                    bgcolor: "rgba(79, 70, 229, 0.04)",
                  }}
                >
                  <ListItemAvatar>
                    <Avatar
                      sx={{
                        bgcolor: "#c7d2fe",
                        color: "#4338ca",
                      }}
                    >
                      {product.name?.charAt(0) || "P"}
                    </Avatar>
                  </ListItemAvatar>

                  <ListItemText
                    primary={product.name}
                    secondary={`Category: ${
                      product.category || "Uncategorized"
                    } • Stock: ${product.stock || 0}`}
                    sx={{ mr: 2 }}
                  />

                  <Box textAlign="right" sx={{ minWidth: 120 }}>
                    <Typography fontWeight={700}>
                      K{Number(product.price || 0).toFixed(2)}
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      each
                    </Typography>

                    <Button
                      variant="contained"
                      size="small"
                      sx={{ mt: 1, borderRadius: 2 }}
                      disabled={product.stock <= 0}
                      onClick={() => onAddToCart(product, 1)}
                    >
                      {product.stock <= 0 ? "Out of Stock" : "Add"}
                    </Button>
                  </Box>
                </ListItem>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </List>
    </Paper>
  );
}