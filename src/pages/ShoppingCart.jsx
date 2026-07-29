import {
  Box,
  Button,
  ButtonGroup,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import DeleteSweepOutlinedIcon from "@mui/icons-material/DeleteSweepOutlined";
import PauseCircleIcon from "@mui/icons-material/PauseCircle";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

export default function ShoppingCart({ cart = [], onIncreaseQuantity, onDecreaseQuantity, onRemoveItem, onClearCart }) {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <Paper sx={{ p: 3, borderRadius: 2, mb: 2 }}>
      <Box display="flex" alignItems="center" justifyContent="space-between" flexWrap="wrap" mb={2} px={1}>
        <Box display="flex" alignItems="center" gap={1} flexWrap="wrap">
          <ShoppingCartOutlinedIcon color="primary" fontSize="small" />
          <Typography variant="subtitle1" fontWeight={700} component="span">
            Shopping Cart
          </Typography>
          <Typography
            component="span"
            variant="body2"
            color="text.secondary"
            sx={{ px: 1, py: 0.25, bgcolor: "grey.100", borderRadius: 5, fontWeight: 600 }}
          >
            {totalItems} items
          </Typography>
        </Box>

        <Stack direction="row" spacing={1} flexShrink={0}>
          <Button size="small" variant="outlined" color="warning" startIcon={<PauseCircleIcon fontSize="small" />} sx={{ textTransform: "none", borderRadius: 2 }}>
            Hold Sale
          </Button>
          <Button size="small" variant="outlined" color="error" startIcon={<DeleteSweepOutlinedIcon fontSize="small" />} sx={{ textTransform: "none", borderRadius: 2 }} onClick={onClearCart}>
            Clear Cart
          </Button>
        </Stack>
      </Box>

      {cart.length === 0 ? (
        <Typography color="text.secondary">Your cart is empty. Add products from the list to start a sale.</Typography>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: "#475569" }}>Product</TableCell>
              <TableCell sx={{ color: "#475569" }}>Qty</TableCell>
              <TableCell sx={{ color: "#475569" }}>Price</TableCell>
              <TableCell sx={{ color: "#475569" }}>Total</TableCell>
              <TableCell sx={{ color: "#475569" }}>Action</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>

          <TableBody>
            {cart.map((item) => (
              <TableRow key={item.product_id} sx={{ "&:last-child td": { border: 0 } }}>
                <TableCell>{item.name}</TableCell>
                <TableCell>
                  <ButtonGroup size="small" variant="outlined">
                    <Button onClick={() => onDecreaseQuantity(item.product_id)}>-</Button>
                    <Button>{item.qty}</Button>
                    <Button onClick={() => onIncreaseQuantity(item.product_id)}>+</Button>
                  </ButtonGroup>
                </TableCell>
                <TableCell>K{Number(item.price || 0).toFixed(2)}</TableCell>
                <TableCell>K{Number(item.total || 0).toFixed(2)}</TableCell>
                <TableCell>
                  <IconButton color="error" onClick={() => onRemoveItem(item.product_id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Paper>
  );
}
