import React from 'react';
export function DocFooter({theme,page,total}){
  return (
    <div style={{textAlign:'center',fontFamily:'var(--font-body)',fontSize:'var(--size-meta)',color:'var(--text-meta)',borderTop:'1px solid var(--border-subtle)',paddingTop:'12px',marginTop:'40px'}}>
      Sustainability Readiness Toolkit{theme?` | ${theme}`:''} | SSTF{(page&&total)?` | Page ${page} of ${total}`:''}
    </div>
  );
}
