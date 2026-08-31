import React from 'react';
const Field=({label,children})=>(
  <div style={{marginBottom:'14px'}}>
    <div style={{fontFamily:'var(--font-body)',fontWeight:'var(--weight-bold)',fontSize:'var(--size-field-label)',color:'var(--text-heading)',marginBottom:'4px'}}>{label}</div>
    <div style={{fontFamily:'var(--font-body)',fontSize:'var(--size-body)',color:'var(--text-body)',lineHeight:'var(--line-relaxed)'}}>{children}</div>
  </div>
);
export function CriterionCard({number,standard,fields=[]}){
  return (
    <div style={{border:'1px solid var(--border-subtle)',borderRadius:'var(--radius-md)',overflow:'hidden',marginBottom:'var(--space-6)'}}>
      <div style={{backgroundColor:'var(--surface-brand)',color:'var(--text-on-brand)',padding:'14px 20px',display:'flex',gap:'12px',alignItems:'baseline'}}>
        <span style={{fontFamily:'var(--font-display)',fontWeight:'var(--weight-bold)',fontSize:'15px',flexShrink:0}}>{number}</span>
        <span style={{fontFamily:'var(--font-body)',fontWeight:'var(--weight-bold)',fontSize:'15px',lineHeight:'var(--line-normal)'}}>{standard}</span>
      </div>
      <div style={{backgroundColor:'var(--surface-tint)',padding:'20px'}}>
        {fields.map((f,i)=>(<Field key={i} label={f.label}>{f.value}</Field>))}
      </div>
    </div>
  );
}
