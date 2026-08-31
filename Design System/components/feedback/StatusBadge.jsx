import React from 'react';
const map={
red:{label:'Red — not met',color:'var(--status-red)',bg:'var(--status-red-bg)'},
amber:{label:'Amber — in progress',color:'var(--status-amber)',bg:'var(--status-amber-bg)'},
green:{label:'Green — met',color:'var(--status-green)',bg:'var(--status-green-bg)'}
};
export function StatusBadge({status='amber',compact=false}){
  const s=map[status]||map.amber;
  return (
    <span style={{display:'inline-flex',alignItems:'center',gap:'8px',fontFamily:'var(--font-body)',fontWeight:'var(--weight-bold)',fontSize:'13px',color:s.color,backgroundColor:s.bg,borderRadius:'999px',padding:compact?'4px 8px':'6px 14px'}}>
      <span style={{width:'9px',height:'9px',borderRadius:'50%',backgroundColor:s.color,flexShrink:0}}></span>
      {!compact && s.label}
    </span>
  );
}
