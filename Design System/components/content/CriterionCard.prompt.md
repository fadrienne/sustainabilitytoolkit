The core unit of every theme document: a solid teal header bar with the criterion number + full standard wording in bold white, over a light-teal-tint body holding the seven-element field format (What this means, Minimum actions, Low-cost ideas, Who should do it, Records to keep, Common challenges).

```jsx
<CriterionCard number="1.1" standard="The company has a sustainable tourism policy…"
  fields={[{label:'What this means', value:'Your property needs a written document…'}]} />
```

Pass only the fields relevant to the criterion — not all seven are always shown together in a preview.
