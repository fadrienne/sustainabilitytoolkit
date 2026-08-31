/* @ds-bundle: {"format":4,"namespace":"SustainabilityReadinessToolkitDesignSystem_b1b0d4","components":[{"name":"CriterionCard","sourcePath":"components/content/CriterionCard.jsx"},{"name":"DocFooter","sourcePath":"components/content/DocFooter.jsx"},{"name":"OverviewTable","sourcePath":"components/content/OverviewTable.jsx"},{"name":"SectionHeader","sourcePath":"components/content/SectionHeader.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"StatusBadge","sourcePath":"components/feedback/StatusBadge.jsx"}],"sourceHashes":{"components/content/CriterionCard.jsx":"186f303945f9","components/content/DocFooter.jsx":"f1e3ac1fb759","components/content/OverviewTable.jsx":"12836897b52a","components/content/SectionHeader.jsx":"320d90752502","components/core/Button.jsx":"a42f863d88b7","components/core/Tag.jsx":"13823010f233","components/feedback/StatusBadge.jsx":"dc671ab6d9d5","ui_kits/toolkit-documents/ToolkitDocumentPage.jsx":"6b520903a77f"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SustainabilityReadinessToolkitDesignSystem_b1b0d4 = window.SustainabilityReadinessToolkitDesignSystem_b1b0d4 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/CriterionCard.jsx
try { (() => {
const Field = ({
  label,
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    marginBottom: '14px'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'var(--font-body)',
    fontWeight: 'var(--weight-bold)',
    fontSize: 'var(--size-field-label)',
    color: 'var(--text-heading)',
    marginBottom: '4px'
  }
}, label), /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--size-body)',
    color: 'var(--text-body)',
    lineHeight: 'var(--line-relaxed)'
  }
}, children));
function CriterionCard({
  number,
  standard,
  fields = []
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundColor: 'var(--surface-brand)',
      color: 'var(--text-on-brand)',
      padding: '14px 20px',
      display: 'flex',
      gap: '12px',
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-bold)',
      fontSize: '15px',
      flexShrink: 0
    }
  }, number), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--weight-bold)',
      fontSize: '15px',
      lineHeight: 'var(--line-normal)'
    }
  }, standard)), /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundColor: 'var(--surface-tint)',
      padding: '20px'
    }
  }, fields.map((f, i) => /*#__PURE__*/React.createElement(Field, {
    key: i,
    label: f.label
  }, f.value))));
}
Object.assign(__ds_scope, { CriterionCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/CriterionCard.jsx", error: String((e && e.message) || e) }); }

// components/content/DocFooter.jsx
try { (() => {
function DocFooter({
  theme,
  page,
  total
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--size-meta)',
      color: 'var(--text-meta)',
      borderTop: '1px solid var(--border-subtle)',
      paddingTop: '12px',
      marginTop: '40px'
    }
  }, "Sustainability Readiness Toolkit", theme ? ` | ${theme}` : '', " | SSTF", page && total ? ` | Page ${page} of ${total}` : '');
}
Object.assign(__ds_scope, { DocFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/DocFooter.jsx", error: String((e && e.message) || e) }); }

// components/content/OverviewTable.jsx
try { (() => {
function OverviewTable({
  columns,
  rows
}) {
  return /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--size-body)'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map((c, i) => /*#__PURE__*/React.createElement("th", {
    key: i,
    style: {
      backgroundColor: 'var(--surface-brand)',
      color: 'var(--text-on-brand)',
      fontWeight: 'var(--weight-bold)',
      textAlign: 'left',
      padding: '10px 16px'
    }
  }, c)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      backgroundColor: 'var(--surface-tint)'
    }
  }, r.map((cell, j) => /*#__PURE__*/React.createElement("td", {
    key: j,
    style: {
      padding: '10px 16px',
      borderBottom: '1px solid var(--surface-page)',
      fontWeight: j === 0 ? 'var(--weight-bold)' : 'var(--weight-regular)',
      color: j === 0 ? 'var(--text-heading)' : 'var(--text-body)'
    }
  }, cell))))));
}
Object.assign(__ds_scope, { OverviewTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/OverviewTable.jsx", error: String((e && e.message) || e) }); }

// components/content/SectionHeader.jsx
try { (() => {
function SectionHeader({
  children
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-bold)',
      fontSize: 'var(--size-section-header)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-wide)',
      color: 'var(--text-heading)',
      margin: '0 0 8px 0'
    }
  }, children), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 'var(--rule-width)',
      backgroundColor: 'var(--border-rule)',
      width: '40px',
      marginBottom: '16px'
    }
  }));
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
const base = {
  fontFamily: 'var(--font-body)',
  fontWeight: 'var(--weight-bold)',
  fontSize: '15px',
  border: 'none',
  borderRadius: 'var(--radius-sm)',
  padding: '12px 24px',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  letterSpacing: '0.02em',
  transition: 'background-color .15s ease, color .15s ease, border-color .15s ease'
};
const variants = {
  primary: {
    backgroundColor: 'var(--surface-brand)',
    color: 'var(--text-on-brand)'
  },
  secondary: {
    backgroundColor: 'transparent',
    color: 'var(--surface-brand)',
    border: '2px solid var(--surface-brand)'
  },
  ghost: {
    backgroundColor: 'transparent',
    color: 'var(--surface-brand)',
    padding: '12px 8px'
  }
};
const hovers = {
  primary: 'var(--surface-brand-strong)',
  secondary: 'var(--surface-tint)',
  ghost: 'var(--surface-tint)'
};
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  children,
  onClick
}) {
  const [hover, setHover] = React.useState(false);
  const sizePad = size === 'sm' ? '8px 16px' : size === 'lg' ? '16px 32px' : '12px 24px';
  const style = {
    ...base,
    ...variants[variant],
    padding: variants[variant].padding || sizePad,
    fontSize: size === 'sm' ? '13px' : size === 'lg' ? '17px' : '15px',
    opacity: disabled ? 0.45 : 1,
    cursor: disabled ? 'not-allowed' : 'pointer'
  };
  if (hover && !disabled) {
    if (variant === 'primary') style.backgroundColor = hovers.primary;else style.backgroundColor = hovers[variant];
  }
  return /*#__PURE__*/React.createElement("button", {
    style: style,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Tag({
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--weight-bold)',
      fontSize: '12px',
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'var(--surface-brand)',
      backgroundColor: 'var(--surface-tint)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-sm)',
      padding: '4px 10px'
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/StatusBadge.jsx
try { (() => {
const map = {
  red: {
    label: 'Red — not met',
    color: 'var(--status-red)',
    bg: 'var(--status-red-bg)'
  },
  amber: {
    label: 'Amber — in progress',
    color: 'var(--status-amber)',
    bg: 'var(--status-amber-bg)'
  },
  green: {
    label: 'Green — met',
    color: 'var(--status-green)',
    bg: 'var(--status-green-bg)'
  }
};
function StatusBadge({
  status = 'amber',
  compact = false
}) {
  const s = map[status] || map.amber;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      fontFamily: 'var(--font-body)',
      fontWeight: 'var(--weight-bold)',
      fontSize: '13px',
      color: s.color,
      backgroundColor: s.bg,
      borderRadius: '999px',
      padding: compact ? '4px 8px' : '6px 14px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '9px',
      height: '9px',
      borderRadius: '50%',
      backgroundColor: s.color,
      flexShrink: 0
    }
  }), !compact && s.label);
}
Object.assign(__ds_scope, { StatusBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/StatusBadge.jsx", error: String((e && e.message) || e) }); }

// ui_kits/toolkit-documents/ToolkitDocumentPage.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  SectionHeader,
  OverviewTable,
  CriterionCard,
  DocFooter,
  StatusBadge,
  Tag,
  Button
} = window.SustainabilityReadinessToolkitDesignSystem_b1b0d4;
const THEMES = [['1', 'Management', 'Policy, monitoring, and legal compliance'], ['2', 'Waste', 'Sewage, solid waste, grease, chemicals, hazardous materials'], ['3', 'Water', 'Conservation planning and monitoring'], ['4', 'Energy', 'Conservation planning and monitoring'], ['5', 'Staff', 'Equal opportunities, labour practices, environmental awareness'], ['6', 'Conservation', 'Zoning, wildlife, protected areas, natural and historic sites'], ['7', 'Community', 'Public access and community relations'], ['8', 'Guests', 'Heritage, protected areas, and responsible behaviour']];
const CRITERIA = [{
  number: '1.1',
  standard: 'The company has a sustainable tourism policy appropriate to the size of the business, which includes a vision statement and identifies goals in at least three areas.',
  fields: [{
    label: 'What this means',
    value: 'Your property needs a written document that describes your commitment to sustainability. It must be visible to guests or available on request.'
  }, {
    label: 'Minimum actions',
    value: 'Write a one-page policy with a vision statement and goals for at least three areas: waste, water, energy, staff, conservation, community, or guests. Display it at reception and brief staff.'
  }, {
    label: 'Low-cost ideas',
    value: 'Use a free Word or Google Docs template. Post the policy on your website or social page to satisfy the "publicly available" requirement.'
  }, {
    label: 'Who should do it',
    value: 'The owner or manager writes and signs the policy; a designated staff member displays it and briefs new staff.'
  }, {
    label: 'Records to keep',
    value: 'A dated, signed copy; a photo of where it is displayed; a signed staff briefing record.'
  }, {
    label: 'Common challenges',
    value: 'Most properties are already managing waste or water in some way — start by writing down what you already do.'
  }]
}, {
  number: '2.1',
  standard: 'The enterprise measures its water consumption.',
  fields: [{
    label: 'What this means',
    value: 'You need a system for recording how much water your property uses, on a regular schedule.'
  }, {
    label: 'Minimum actions',
    value: 'Read and log your water meter monthly. Keep the log on file for at least 12 months.'
  }]
}];
function ReadinessRow({
  no,
  criterion,
  status,
  onCycle
}) {
  const order = ['red', 'amber', 'green'];
  return /*#__PURE__*/React.createElement("tr", {
    style: {
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '10px 12px',
      fontWeight: 'var(--weight-bold)',
      color: 'var(--text-heading)',
      width: '40px'
    }
  }, no), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '10px 12px',
      color: 'var(--text-body)'
    }
  }, criterion), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '10px 12px',
      width: '170px',
      cursor: 'pointer'
    },
    onClick: () => onCycle(order[(order.indexOf(status) + 1) % 3]),
    title: "Click to cycle status"
  }, /*#__PURE__*/React.createElement(StatusBadge, {
    status: status,
    compact: false
  })));
}
function ReadinessPlan() {
  const [rows, setRows] = React.useState([{
    no: '1.1',
    criterion: 'Sustainable tourism policy written and displayed',
    status: 'green'
  }, {
    no: '2.1',
    criterion: 'Water consumption measured monthly',
    status: 'amber'
  }, {
    no: '2.2',
    criterion: 'Energy consumption measured monthly',
    status: 'red'
  }, {
    no: '3.1',
    criterion: 'Legal compliance and current tourism licence',
    status: 'green'
  }]);
  const met = rows.filter(r => r.status === 'green').length;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHeader, null, "Certification Readiness Plan \u2014 Management"), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--size-body)'
    }
  }, /*#__PURE__*/React.createElement("tbody", null, rows.map((r, i) => /*#__PURE__*/React.createElement(ReadinessRow, _extends({
    key: r.no
  }, r, {
    onCycle: s => setRows(rows.map((x, j) => j === i ? {
      ...x,
      status: s
    } : x))
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '10px',
      fontSize: 'var(--size-meta)',
      color: 'var(--text-meta)'
    }
  }, met, " of ", rows.length, " criteria met \u2014 click a status to cycle it."));
}
function CoverBlock() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '40px 20px',
      borderBottom: '1px solid var(--border-subtle)',
      marginBottom: '32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-bold)',
      textTransform: 'uppercase',
      color: 'var(--text-heading)',
      fontSize: 'var(--size-doc-title)',
      lineHeight: 'var(--line-tight)'
    }
  }, "Sustainability Readiness Toolkit"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-bold)',
      color: 'var(--text-heading)',
      fontSize: 'var(--size-doc-subtitle)',
      marginTop: '10px'
    }
  }, "Theme 1: Management"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      color: 'var(--text-meta)',
      fontSize: 'var(--size-tagline)',
      marginTop: '8px'
    }
  }, "A practical implementation guide for Seychelles tourism establishments"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '16px',
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Tag, null, "Management")));
}
function ToolkitDocumentPage() {
  const [tab, setTab] = React.useState('theme');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--max-content-width)',
      margin: '0 auto',
      padding: '32px 20px',
      backgroundColor: 'var(--surface-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px',
      justifyContent: 'center',
      marginBottom: '24px'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: tab === 'theme' ? 'primary' : 'ghost',
    size: "sm",
    onClick: () => setTab('theme')
  }, "Theme Document"), /*#__PURE__*/React.createElement(Button, {
    variant: tab === 'plan' ? 'primary' : 'ghost',
    size: "sm",
    onClick: () => setTab('plan')
  }, "Readiness Plan")), tab === 'theme' ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CoverBlock, null), /*#__PURE__*/React.createElement(SectionHeader, null, "About This Theme"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--size-body)',
      color: 'var(--text-body)',
      lineHeight: 'var(--line-relaxed)',
      marginBottom: '28px'
    }
  }, "The Management theme covers the foundational standards that underpin everything else in the certification. Before a property can credibly claim to be sustainable, it needs a written policy, basic monitoring systems for water and energy, and a clean compliance record."), /*#__PURE__*/React.createElement(SectionHeader, null, "Theme Overview"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: '32px'
    }
  }, /*#__PURE__*/React.createElement(OverviewTable, {
    columns: ['No.', 'Theme', 'Criteria covered'],
    rows: THEMES
  })), /*#__PURE__*/React.createElement(SectionHeader, null, "Section 1 \u2014 Policy"), CRITERIA.map(c => /*#__PURE__*/React.createElement(CriterionCard, _extends({
    key: c.number
  }, c))), /*#__PURE__*/React.createElement(DocFooter, {
    theme: "Theme 1: Management",
    page: 3,
    total: 12
  })) : /*#__PURE__*/React.createElement(ReadinessPlan, null));
}
window.ToolkitDocumentPage = ToolkitDocumentPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/toolkit-documents/ToolkitDocumentPage.jsx", error: String((e && e.message) || e) }); }

__ds_ns.CriterionCard = __ds_scope.CriterionCard;

__ds_ns.DocFooter = __ds_scope.DocFooter;

__ds_ns.OverviewTable = __ds_scope.OverviewTable;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.StatusBadge = __ds_scope.StatusBadge;

})();
