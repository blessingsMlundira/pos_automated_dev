import { Button, InputAdornment, Paper, Stack, TextField, Typography } from "@mui/material";

import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import SearchIcon from "@mui/icons-material/Search";

export default function ProductSearch({ searchTerm, onSearchChange }) {
  return (
    <Paper
      sx={{
        p: 3,
        mb: 1,
        borderRadius: 2,
        background: "linear-gradient(180deg, #ffffff 0%, #eef2ff 100%)",
      }}
    >
      <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
        Product Search
      </Typography>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
        <TextField
          fullWidth
          placeholder="Search by name, SKU, category or barcode"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="disabled" />
              </InputAdornment>
            ),
          }}
        />

        <Button
          variant="contained"
          color="secondary"
          startIcon={<QrCodeScannerIcon />}
          sx={{ minWidth: 160 }}
        >
          SCAN (F2)
        </Button>
      </Stack>
    </Paper>
  );
}
