import React from 'react';
export function Tag({children}){
  return <span style={{display:'inline-block',fontFamily:'var(--font-body)',fontWeight:'var(--weight-bold)',fontSize:'12px',letterSpacing:'0.06em',textTransform:'uppercase',color:'var(--surface-brand)',backgroundColor:'var(--surface-tint)',border:'1px solid var(--border-subtle)',borderRadius:'var(--radius-sm)',padding:'4px 10px'}}>{children}</span>;
}
