import React from 'react';
export function OverviewTable({columns,rows}){
  return (
    <table style={{width:'100%',borderCollapse:'collapse',fontFamily:'var(--font-body)',fontSize:'var(--size-body)'}}>
      <thead>
        <tr>
          {columns.map((c,i)=>(
            <th key={i} style={{backgroundColor:'var(--surface-brand)',color:'var(--text-on-brand)',fontWeight:'var(--weight-bold)',textAlign:'left',padding:'10px 16px'}}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r,i)=>(
          <tr key={i} style={{backgroundColor:'var(--surface-tint)'}}>
            {r.map((cell,j)=>(
              <td key={j} style={{padding:'10px 16px',borderBottom:'1px solid var(--surface-page)',fontWeight:j===0?'var(--weight-bold)':'var(--weight-regular)',color:j===0?'var(--text-heading)':'var(--text-body)'}}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
