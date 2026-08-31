import React from 'react';
export function SectionHeader({children}){
  return (
    <div>
      <h3 style={{fontFamily:'var(--font-display)',fontWeight:'var(--weight-bold)',fontSize:'var(--size-section-header)',textTransform:'uppercase',letterSpacing:'var(--tracking-wide)',color:'var(--text-heading)',margin:'0 0 8px 0'}}>{children}</h3>
      <div style={{height:'var(--rule-width)',backgroundColor:'var(--border-rule)',width:'40px',marginBottom:'16px'}}></div>
    </div>
  );
}
