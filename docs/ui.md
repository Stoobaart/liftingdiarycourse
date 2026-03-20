# UI Coding Standards

## Component Library

**Only shadcn/ui components are permitted in this project.**

- Do NOT create custom UI components
- Do NOT use raw HTML elements for UI (buttons, inputs, cards, dialogs, etc.)
- Do NOT use other component libraries (MUI, Chakra, Radix primitives directly, etc.)
- All UI must be built exclusively from [shadcn/ui](https://ui.shadcn.com/docs/components) components

When a needed component does not yet exist in the project, add it via the shadcn CLI:

```bash
npx shadcn@latest add <component-name>
```

## Date Formatting

All date formatting must use [date-fns](https://date-fns.org/).

Dates must be displayed in the following format:

```
1st Sep 2025
2nd Aug 2025
3rd Jan 2026
4th Jun 2024
```

Use the `do MMM yyyy` format string with `format` from `date-fns`:

```ts
import { format } from "date-fns";

format(date, "do MMM yyyy"); // "1st Sep 2025"
```
