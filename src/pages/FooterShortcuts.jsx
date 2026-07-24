import { Paper, Stack, Chip, Typography } from "@mui/material";

const shortcuts = [
  ["F1", "Search"],
  ["F2", "Scan"],
  ["F3", "Hold"],
  ["F4", "Complete"],
  ["F6", "Discount"],
  ["F7", "Receipt"],
  ["ESC", "Cancel"],
];

export default function FooterShortcuts() {
  return (
    <Paper sx={{ p: 3, borderRadius: 4, background: "rgba(255,255,255,0.92)", mt: 3 }}>
      <Typography variant="subtitle1" fontWeight={700} mb={2}>
        Quick Keys
      </Typography>
      <Stack direction="row" flexWrap="wrap" spacing={1}>
        {shortcuts.map(([key, label]) => (
          <Chip
            key={key}
            label={`${key} ${label}`}
            color={key === "F4" ? "secondary" : "default"}
            variant={key === "F4" ? "filled" : "outlined"}
          />
        ))}
      </Stack>
    </Paper>
  );
}
