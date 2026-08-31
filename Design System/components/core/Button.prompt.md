A brand action button in solid teal (primary), teal-outlined (secondary), or text-only (ghost) form — for a CTA like "Request the Toolkit" or a document tool's "Export" action.

```jsx
<Button variant="primary" size="md" onClick={handleRequest}>Request the toolkit</Button>
```

Variants: `primary` (solid `--surface-brand` fill, white text), `secondary` (teal outline), `ghost` (text-only, teal). Sizes: `sm`, `md`, `lg`. `disabled` dims to 45% opacity. There is no destructive/danger variant in the source material — do not invent one.
