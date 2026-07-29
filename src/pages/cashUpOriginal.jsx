import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Stack,
  TextField,
  Button,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Divider,
  Paper,
  Chip,
  Avatar,
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PrintIcon from "@mui/icons-material/Print";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import LockIcon from "@mui/icons-material/LockOpen";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";

const paymentSummary = {
  cash: 23450,
  card: 67300,
  mobile: 12450,
  bank: 1250,
  other: 250,
};

const denominations = [
  { label: "K200", value: 200, pieces: 10 },
  { label: "K100", value: 100, pieces: 8 },
  { label: "K50", value: 50, pieces: 5 },
  { label: "K20", value: 20, pieces: 6 },
  { label: "K10", value: 10, pieces: 10 },
  { label: "K5", value: 5, pieces: 4 },
  { label: "K2", value: 2, pieces: 2 },
  { label: "K1", value: 1, pieces: 5 },
  { label: "Coins", value: 1, pieces: 6 },
];

const format = (v) =>
  new Intl.NumberFormat("en-ZM", {
    minimumFractionDigits: 2,
  }).format(v);

export default function CashUpPage() {
  const [actual, setActual] = useState(() =>
    denominations.map((d) => d.pieces * d.value)
  );

  const openingFloat = 1500;

  const expectedCash = paymentSummary.cash + openingFloat;

  const actualCash = useMemo(
    () => actual.reduce((a, b) => a + b, 0),
    [actual]
  );

  const difference = actualCash - expectedCash;

  const totalSales =
    paymentSummary.cash +
    paymentSummary.card +
    paymentSummary.mobile +
    paymentSummary.bank +
    paymentSummary.other;

    const summary = [
  {
    title: "Today's Sales",
    value: `K${format(125420.8)}`,
    icon: <PaymentsOutlinedIcon />,
    color: "#2563eb",
    bg: "#eff6ff",
  },
  {
    title: "Transactions",
    value: "148",
    icon: <ReceiptLongOutlinedIcon />,
    color: "#7c3aed",
    bg: "#f5f3ff",
  },
  {
    title: "Items Sold",
    value: "673",
    icon: <Inventory2OutlinedIcon />,
    color: "#16a34a",
    bg: "#f0fdf4",
  },
  {
    title: "Average Sale",
    value: `K${format(847.44)}`,
    icon: <TrendingUpOutlinedIcon />,
    color: "#ea580c",
    bg: "#fff7ed",
  },
];

  return (
    <Box sx={{ bgcolor: "#f5f6fa", minHeight: "100vh", p: 3 }}>

      {/* HEADER */}

      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} md={8}>
          <Card
  elevation={0}
  sx={{
    borderRadius: 3,
    border: "1px solid",
    borderColor: "divider",
  }}
>
  <CardContent sx={{ p: 3 }}>
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      mb={3}
    >
      <Box>
        <Typography variant="h6" fontWeight={700}>
          Today's Summary
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Sales overview for the current shift
        </Typography>
      </Box>

      <Typography
        variant="caption"
        sx={{
          px: 1.5,
          py: 0.5,
          borderRadius: 5,
          bgcolor: "success.light",
          color: "success.dark",
          fontWeight: 600,
        }}
      >
        LIVE
      </Typography>
    </Stack>

    <Grid container spacing={2}>
      {summary.map((item) => (
        <Grid item xs={12} sm={6} md={3} key={item.title}>
          <Box
            sx={{
              p: 2.5,
              borderRadius: 3,
              bgcolor: "grey.50",
              border: "1px solid",
              borderColor: "grey.200",
              transition: "0.25s",
              "&:hover": {
                transform: "translateY(-3px)",
                boxShadow: 3,
              },
            }}
          >
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="flex-start"
            >
              <Box>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  mb={1}
                >
                  {item.title}
                </Typography>

                <Typography
                  variant="h5"
                  fontWeight={700}
                >
                  {item.value}
                </Typography>
              </Box>

              <Avatar
                sx={{
                  bgcolor: item.bg,
                  color: item.color,
                  width: 46,
                  height: 46,
                }}
              >
                {item.icon}
              </Avatar>
            </Stack>
          </Box>
        </Grid>
      ))}
    </Grid>
  </CardContent>
</Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Stack direction="row" spacing={1}>
                  <CalendarTodayIcon />
                  <Box>
                    <Typography fontWeight={600}>
                      02 May 2025
                    </Typography>
                    <Typography variant="body2">
                      Friday
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                  <Avatar>J</Avatar>
                  <Typography>John Cashier</Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* TITLE */}

      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        mb={3}
        spacing={2}
      >
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Cash Up
          </Typography>

          <Typography color="text.secondary">
            Close your till and reconcile cash transactions
          </Typography>
        </Box>

        <Stack direction="row" spacing={2}>
          <TextField
            select
            size="small"
            value="Till 01"
            sx={{ width: 220 }}
          >
            <MenuItem value="Till 01">Till 01 - Main Counter</MenuItem>
          </TextField>

          <TextField
            select
            size="small"
            value="John"
            sx={{ width: 180 }}
          >
            <MenuItem value="John">John Cashier</MenuItem>
          </TextField>

          <Button variant="contained" startIcon={<LockIcon />}>
            Open Drawer
          </Button>
        </Stack>
      </Stack>

      {/* STEPPER */}

      <Paper sx={{ p: 2, mb: 3 }}>
        <Stepper activeStep={0}>
          {[
            "Count Cash",
            "Payment Summary",
            "Review",
            "Complete",
          ].map((step) => (
            <Step key={step}>
              <StepLabel>{step}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      <Grid container spacing={3}>

        {/* LEFT */}

        <Grid item xs={12} lg={7.5}>
          <Card>
            <CardContent>

              <Typography variant="h6" mb={2}>
                Count Cash in Drawer
              </Typography>

              <Table>

                <TableHead>
                  <TableRow>
                    <TableCell>Denomination</TableCell>
                    <TableCell>Pieces</TableCell>
                    <TableCell>Expected</TableCell>
                    <TableCell>Actual</TableCell>
                    <TableCell align="right">Difference</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>

                  {denominations.map((d, index) => {
                    const expected = d.pieces * d.value;
                    const diff = actual[index] - expected;

                    return (
                      <TableRow key={d.label}>
                        <TableCell>{d.label}</TableCell>

                        <TableCell>{d.pieces}</TableCell>

                        <TableCell>
                          K{format(expected)}
                        </TableCell>

                        <TableCell width={170}>
                          <TextField
                            size="small"
                            fullWidth
                            value={actual[index]}
                            onChange={(e) => {
                              const copy = [...actual];
                              copy[index] =
                                Number(e.target.value) || 0;
                              setActual(copy);
                            }}
                          />
                        </TableCell>

                        <TableCell
                          align="right"
                          sx={{
                            color:
                              diff === 0
                                ? "green"
                                : diff > 0
                                ? "green"
                                : "error.main",
                          }}
                        >
                          {diff > 0 && "+"}
                          {format(diff)}
                        </TableCell>
                      </TableRow>
                    );
                  })}

                  <TableRow>
                    <TableCell colSpan={2}>
                      <strong>TOTAL CASH</strong>
                    </TableCell>

                    <TableCell>
                      <strong>K{format(expectedCash)}</strong>
                    </TableCell>

                    <TableCell>
                      <strong>K{format(actualCash)}</strong>
                    </TableCell>

                    <TableCell
                      align="right"
                      sx={{
                        color:
                          difference >= 0
                            ? "green"
                            : "error.main",
                      }}
                    >
                      <strong>
                        {difference > 0 && "+"}
                        {format(difference)}
                      </strong>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>

              <TextField
                label="Notes"
                multiline
                rows={4}
                fullWidth
                sx={{ mt: 3 }}
              />

            </CardContent>
          </Card>
        </Grid>

        {/* RIGHT */}

        <Grid item xs={12} lg={4.5}>

          <Stack spacing={2}>

            <Card>
              <CardContent>

                <Typography variant="h6" mb={2}>
                  Payment Summary
                </Typography>

                {Object.entries(paymentSummary).map(([k, v]) => (
                  <Stack
                    key={k}
                    direction="row"
                    justifyContent="space-between"
                    mb={1}
                  >
                    <Typography textTransform="capitalize">
                      {k}
                    </Typography>

                    <Typography>K{format(v)}</Typography>
                  </Stack>
                ))}

                <Divider sx={{ my: 2 }} />

                <Stack
                  direction="row"
                  justifyContent="space-between"
                >
                  <Typography fontWeight={700}>
                    Total Expected
                  </Typography>

                  <Typography fontWeight={700}>
                    K{format(totalSales)}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>

            <Card>
              <CardContent>

                <Typography variant="h6" mb={2}>
                  Other Counts
                </Typography>

                <Stack spacing={2}>
                  <TextField
                    label="Opening Float"
                    value={openingFloat}
                  />

                  <TextField
                    label="Closing Cash"
                    value={actualCash}
                  />

                  <Divider />

                  <Stack
                    direction="row"
                    justifyContent="space-between"
                  >
                    <Typography>Expected Cash</Typography>
                    <Typography>
                      K{format(expectedCash)}
                    </Typography>
                  </Stack>

                  <Stack
                    direction="row"
                    justifyContent="space-between"
                  >
                    <Typography>Difference</Typography>

                    <Typography
                      color={
                        difference >= 0
                          ? "success.main"
                          : "error.main"
                      }
                    >
                      {difference > 0 && "+"}
                      {format(difference)}
                    </Typography>
                  </Stack>

                </Stack>

              </CardContent>
            </Card>

            <Card>
              <CardContent>

                <Typography variant="h6" mb={2}>
                  Till Information
                </Typography>

                <Stack spacing={1}>
                  <Typography>Till 01 - Main Counter</Typography>
                  <Typography>Cashier: John Cashier</Typography>
                  <Typography>Shift: 08:00 AM</Typography>
                  <Typography>Cash Up: 06:45 PM</Typography>
                  <Typography>Duration: 10h 45m</Typography>
                  <Typography>Transactions: 148</Typography>
                </Stack>

              </CardContent>
            </Card>

            <Card>
              <CardContent>

                <Stack alignItems="center" spacing={2}>

                  <CheckCircleIcon
                    color="success"
                    sx={{ fontSize: 70 }}
                  />

                  <Typography variant="h4" color="success.main">
                    {difference > 0 && "+"}
                    K{format(difference)}
                  </Typography>

                  <Typography>
                    All amounts are balanced
                  </Typography>

                  <Chip
                    color="success"
                    label="BALANCED"
                  />

                </Stack>

              </CardContent>
            </Card>

            <Stack spacing={2}>

              <Button
                fullWidth
                size="large"
                variant="contained"
                color="success"
              >
                Complete Cash Up
              </Button>

              <Button
                startIcon={<PrintIcon />}
                variant="outlined"
              >
                Print Cash Up Report
              </Button>

              <Button
                startIcon={<SaveIcon />}
                variant="outlined"
              >
                Save & Close Later
              </Button>

              <Button
                color="error"
                startIcon={<CancelIcon />}
                variant="outlined"
              >
                Cancel Cash Up
              </Button>

            </Stack>

          </Stack>

        </Grid>

      </Grid>
    </Box>
  );
}