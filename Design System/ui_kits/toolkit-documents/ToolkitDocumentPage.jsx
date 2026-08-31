const {SectionHeader,OverviewTable,CriterionCard,DocFooter,StatusBadge,Tag,Button}=window.SustainabilityReadinessToolkitDesignSystem_b1b0d4;

const THEMES=[
['1','Management','Policy, monitoring, and legal compliance'],
['2','Waste','Sewage, solid waste, grease, chemicals, hazardous materials'],
['3','Water','Conservation planning and monitoring'],
['4','Energy','Conservation planning and monitoring'],
['5','Staff','Equal opportunities, labour practices, environmental awareness'],
['6','Conservation','Zoning, wildlife, protected areas, natural and historic sites'],
['7','Community','Public access and community relations'],
['8','Guests','Heritage, protected areas, and responsible behaviour']
];

const CRITERIA=[
{number:'1.1',standard:'The company has a sustainable tourism policy appropriate to the size of the business, which includes a vision statement and identifies goals in at least three areas.',
 fields:[
  {label:'What this means',value:'Your property needs a written document that describes your commitment to sustainability. It must be visible to guests or available on request.'},
  {label:'Minimum actions',value:'Write a one-page policy with a vision statement and goals for at least three areas: waste, water, energy, staff, conservation, community, or guests. Display it at reception and brief staff.'},
  {label:'Low-cost ideas',value:'Use a free Word or Google Docs template. Post the policy on your website or social page to satisfy the "publicly available" requirement.'},
  {label:'Who should do it',value:'The owner or manager writes and signs the policy; a designated staff member displays it and briefs new staff.'},
  {label:'Records to keep',value:'A dated, signed copy; a photo of where it is displayed; a signed staff briefing record.'},
  {label:'Common challenges',value:'Most properties are already managing waste or water in some way — start by writing down what you already do.'}
 ]},
{number:'2.1',standard:'The enterprise measures its water consumption.',
 fields:[
  {label:'What this means',value:'You need a system for recording how much water your property uses, on a regular schedule.'},
  {label:'Minimum actions',value:'Read and log your water meter monthly. Keep the log on file for at least 12 months.'}
 ]}
];

function ReadinessRow({no,criterion,status,onCycle}){
  const order=['red','amber','green'];
  return (
    <tr style={{borderBottom:'1px solid var(--border-subtle)'}}>
      <td style={{padding:'10px 12px',fontWeight:'var(--weight-bold)',color:'var(--text-heading)',width:'40px'}}>{no}</td>
      <td style={{padding:'10px 12px',color:'var(--text-body)'}}>{criterion}</td>
      <td style={{padding:'10px 12px',width:'170px',cursor:'pointer'}} onClick={()=>onCycle(order[(order.indexOf(status)+1)%3])} title="Click to cycle status">
        <StatusBadge status={status} compact={false} />
      </td>
    </tr>
  );
}

function ReadinessPlan(){
  const [rows,setRows]=React.useState([
    {no:'1.1',criterion:'Sustainable tourism policy written and displayed',status:'green'},
    {no:'2.1',criterion:'Water consumption measured monthly',status:'amber'},
    {no:'2.2',criterion:'Energy consumption measured monthly',status:'red'},
    {no:'3.1',criterion:'Legal compliance and current tourism licence',status:'green'}
  ]);
  const met=rows.filter(r=>r.status==='green').length;
  return (
    <div>
      <SectionHeader>Certification Readiness Plan — Management</SectionHeader>
      <table style={{width:'100%',borderCollapse:'collapse',fontFamily:'var(--font-body)',fontSize:'var(--size-body)'}}>
        <tbody>
          {rows.map((r,i)=>(
            <ReadinessRow key={r.no} {...r} onCycle={(s)=>setRows(rows.map((x,j)=>j===i?{...x,status:s}:x))} />
          ))}
        </tbody>
      </table>
      <div style={{marginTop:'10px',fontSize:'var(--size-meta)',color:'var(--text-meta)'}}>{met} of {rows.length} criteria met — click a status to cycle it.</div>
    </div>
  );
}

function CoverBlock(){
  return (
    <div style={{textAlign:'center',padding:'40px 20px',borderBottom:'1px solid var(--border-subtle)',marginBottom:'32px'}}>
      <div style={{fontFamily:'var(--font-display)',fontWeight:'var(--weight-bold)',textTransform:'uppercase',color:'var(--text-heading)',fontSize:'var(--size-doc-title)',lineHeight:'var(--line-tight)'}}>Sustainability Readiness Toolkit</div>
      <div style={{fontFamily:'var(--font-display)',fontWeight:'var(--weight-bold)',color:'var(--text-heading)',fontSize:'var(--size-doc-subtitle)',marginTop:'10px'}}>Theme 1: Management</div>
      <div style={{fontFamily:'var(--font-body)',color:'var(--text-meta)',fontSize:'var(--size-tagline)',marginTop:'8px'}}>A practical implementation guide for Seychelles tourism establishments</div>
      <div style={{marginTop:'16px',display:'flex',justifyContent:'center'}}><Tag>Management</Tag></div>
    </div>
  );
}

function ToolkitDocumentPage(){
  const [tab,setTab]=React.useState('theme');
  return (
    <div style={{maxWidth:'var(--max-content-width)',margin:'0 auto',padding:'32px 20px',backgroundColor:'var(--surface-page)'}}>
      <div style={{display:'flex',gap:'8px',justifyContent:'center',marginBottom:'24px'}}>
        <Button variant={tab==='theme'?'primary':'ghost'} size="sm" onClick={()=>setTab('theme')}>Theme Document</Button>
        <Button variant={tab==='plan'?'primary':'ghost'} size="sm" onClick={()=>setTab('plan')}>Readiness Plan</Button>
      </div>
      {tab==='theme' ? (
        <div>
          <CoverBlock/>
          <SectionHeader>About This Theme</SectionHeader>
          <p style={{fontFamily:'var(--font-body)',fontSize:'var(--size-body)',color:'var(--text-body)',lineHeight:'var(--line-relaxed)',marginBottom:'28px'}}>
            The Management theme covers the foundational standards that underpin everything else in the certification. Before a property can credibly claim to be sustainable, it needs a written policy, basic monitoring systems for water and energy, and a clean compliance record.
          </p>
          <SectionHeader>Theme Overview</SectionHeader>
          <div style={{marginBottom:'32px'}}><OverviewTable columns={['No.','Theme','Criteria covered']} rows={THEMES}/></div>
          <SectionHeader>Section 1 — Policy</SectionHeader>
          {CRITERIA.map(c=><CriterionCard key={c.number} {...c} />)}
          <DocFooter theme="Theme 1: Management" page={3} total={12} />
        </div>
      ) : <ReadinessPlan/>}
    </div>
  );
}
window.ToolkitDocumentPage=ToolkitDocumentPage;
