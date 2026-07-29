import { useEffect, useCallback } from "react";
import { Paper, Stack, Chip, Typography } from "@mui/material";

export default function FooterShortcuts({
  onSearch,
  onScan,
  onHold,
  onComplete,
  onDiscount,
  onReceipt,
  onCancel,
}) {
  // Map actions to their respective callback handlers
  const actionMap = {
    Search: onSearch,
    Scan: onScan,
    Hold: onHold,
    Complete: onComplete,
    Discount: onDiscount,
    Receipt: onReceipt,
    Cancel: onCancel,
  };

  const shortcuts = [
    ["F1", "Search"],
    ["F2", "Scan"],
    ["F3", "Hold"],
    ["F4", "Complete"],
    ["F6", "Discount"],
    ["F7", "Receipt"],
    ["ESC", "Cancel"],
  ];

  useEffect(() => {
    function handleKeyboard(event) {
      // Don't intercept shortcuts if user is typing inside an input or textarea
      const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(
        document.activeElement?.tagName
      );

      switch (event.key) {
        case "F1":
          event.preventDefault();
          onSearch?.();
          break;

        case "F2":
          event.preventDefault();
          onScan?.();
          break;

        case "F3":
          event.preventDefault();
          onHold?.();
          break;

        case "F4":
          event.preventDefault();
          onComplete?.();
          break;

        case "F6":
          event.preventDefault();
          onDiscount?.();
          break;

        case "F7":
          event.preventDefault();
          onReceipt?.();
          break;

        case "Escape":
          // Only cancel if not currently focused in a text field
          if (!isTyping) {
            event.preventDefault();
            onCancel?.();
          }
          break;

        default:
          break;
      }
    }

    window.addEventListener("keydown", handleKeyboard);
    return () => window.removeEventListener("keydown", handleKeyboard);
  }, [onSearch, onScan, onHold, onComplete, onDiscount, onReceipt, onCancel]);

  return (
    <Paper
      sx={{
        p: 2.5,
        borderRadius: 3,
        background: "rgba(255, 255, 255, 0.95)",
        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
      }}
    >
      <Typography variant="subtitle2" fontWeight={700} mb={1.5} color="text.secondary">
        QUICK KEYS
      </Typography>

      <Stack
        direction="row"
        flexWrap="wrap"
        gap={1.5} // Using gap for clean flex wrapping
      >
        {shortcuts.map(([key, label]) => {
          const handler = actionMap[label];
          const isComplete = key === "F4";
          const isCancel = key === "ESC";

          return (
            <Chip
              key={key}
              label={`${key} - ${label}`}
              onClick={handler} // Makes the chip physically clickable
              color={isComplete ? "primary" : isCancel ? "error" : "default"}
              variant={isComplete || isCancel ? "filled" : "outlined"}
              sx={{
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-1px)",
                },
              }}
            />
          );
        })}
      </Stack>
    </Paper>
  );
}