import React from 'react';
const base={fontFamily:'var(--font-body)',fontWeight:'var(--weight-bold)',fontSize:'15px',border:'none',borderRadius:'var(--radius-sm)',padding:'12px 24px',cursor:'pointer',display:'inline-flex',alignItems:'center',justifyContent:'center',gap:'8px',letterSpacing:'0.02em',transition:'background-color .15s ease, color .15s ease, border-color .15s ease'};
const variants={
primary:{backgroundColor:'var(--surface-brand)',color:'var(--text-on-brand)'},
secondary:{backgroundColor:'transparent',color:'var(--surface-brand)',border:'2px solid var(--surface-brand)'},
ghost:{backgroundColor:'transparent',color:'var(--surface-brand)',padding:'12px 8px'}
};
const hovers={
primary:'var(--surface-brand-strong)',
secondary:'var(--surface-tint)',
ghost:'var(--surface-tint)'
};
export function Button({variant='primary',size='md',disabled=false,children,onClick}){
  const [hover,setHover]=React.useState(false);
  const sizePad = size==='sm' ? '8px 16px' : size==='lg' ? '16px 32px' : '12px 24px';
  const style={...base,...variants[variant],padding:variants[variant].padding||sizePad,fontSize:size==='sm'?'13px':size==='lg'?'17px':'15px',opacity:disabled?0.45:1,cursor:disabled?'not-allowed':'pointer'};
  if(hover && !disabled){
    if(variant==='primary') style.backgroundColor=hovers.primary;
    else style.backgroundColor=hovers[variant];
  }
  return <button style={style} disabled={disabled} onClick={onClick} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}>{children}</button>;
}
