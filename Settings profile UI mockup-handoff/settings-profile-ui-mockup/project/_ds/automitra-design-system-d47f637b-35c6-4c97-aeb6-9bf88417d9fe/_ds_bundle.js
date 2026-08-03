/* @ds-bundle: {"format":4,"namespace":"AutomitraDesignSystem_d47f63","components":[{"name":"Table","sourcePath":"components/data/Table.jsx"},{"name":"StatusPill","sourcePath":"components/feedback/StatusPill.jsx"},{"name":"Tag","sourcePath":"components/feedback/Tag.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Sidebar","sourcePath":"components/navigation/Sidebar.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"Dialog","sourcePath":"components/surfaces/Dialog.jsx"},{"name":"Tabs","sourcePath":"components/surfaces/Tabs.jsx"}],"sourceHashes":{"components/data/Table.jsx":"1b161d6232fa","components/feedback/StatusPill.jsx":"e2125bbc6756","components/feedback/Tag.jsx":"6e7857a46222","components/feedback/Toast.jsx":"56c1cc86d54a","components/feedback/Tooltip.jsx":"336a25521771","components/forms/Button.jsx":"50ad5faacc4a","components/forms/Checkbox.jsx":"7e8a1fd8758d","components/forms/Input.jsx":"22572decc437","components/forms/Select.jsx":"3be5647052c2","components/forms/Switch.jsx":"c34acc22ca0b","components/navigation/Sidebar.jsx":"f2a43a004324","components/surfaces/Card.jsx":"4b93450bb548","components/surfaces/Dialog.jsx":"dd0c82e3a53b","components/surfaces/Tabs.jsx":"de922a64ae5a","ui_kits/dashboard/CallDetailDialog.jsx":"3a6b5f3a1fc9","ui_kits/dashboard/CallsScreen.jsx":"9984b03d6069","ui_kits/dashboard/LoginScreen.jsx":"8cdac6497ab1","ui_kits/dashboard/SyncSettingsScreen.jsx":"23caf4a3fc94"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.AutomitraDesignSystem_d47f63 = window.AutomitraDesignSystem_d47f63 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/feedback/StatusPill.jsx
try { (() => {
const map = {
  success: {
    bg: 'var(--status-success-bg)',
    fg: 'var(--status-success)'
  },
  error: {
    bg: 'var(--status-error-bg)',
    fg: 'var(--status-error)'
  },
  warning: {
    bg: 'var(--status-warning-bg)',
    fg: 'var(--status-warning)'
  },
  neutral: {
    bg: 'var(--surface-active)',
    fg: 'var(--text-primary)'
  }
};
function StatusPill({
  children,
  status = 'neutral'
}) {
  const c = map[status] || map.neutral;
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      background: c.bg,
      color: c.fg,
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      fontWeight: 600,
      borderRadius: 'var(--radius-pill)',
      padding: '5px 12px'
    }
  }, children);
}
Object.assign(__ds_scope, { StatusPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/StatusPill.jsx", error: String((e && e.message) || e) }); }

// components/data/Table.jsx
try { (() => {
function Table({
  columns = [],
  rows = []
}) {
  return React.createElement('table', {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      color: 'var(--text-primary)'
    }
  }, React.createElement('thead', null, React.createElement('tr', null, columns.map(c => React.createElement('th', {
    key: c.key,
    style: {
      textAlign: 'left',
      padding: '10px 12px',
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--text-secondary)',
      textTransform: 'uppercase',
      letterSpacing: '0.04em',
      borderBottom: '1px solid var(--border-hairline)'
    }
  }, c.label)))), React.createElement('tbody', null, rows.map((r, i) => React.createElement('tr', {
    key: i,
    style: {
      borderBottom: '1px solid var(--border-hairline)'
    }
  }, columns.map(c => React.createElement('td', {
    key: c.key,
    style: {
      padding: '10px 12px'
    }
  }, c.key === 'status' ? React.createElement(__ds_scope.StatusPill, {
    status: r.statusKind || 'neutral'
  }, r[c.key]) : r[c.key]))))));
}
Object.assign(__ds_scope, { Table });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Table.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tag.jsx
try { (() => {
function Tag({
  children,
  onRemove = null
}) {
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      background: 'var(--surface-page)',
      border: '1px solid var(--border-hairline)',
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      borderRadius: 'var(--radius-pill)',
      padding: '4px 10px 4px 12px'
    }
  }, children, onRemove && React.createElement('span', {
    onClick: onRemove,
    style: {
      cursor: 'pointer',
      color: 'var(--text-secondary)',
      fontSize: 14,
      lineHeight: 1
    }
  }, '×'));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function Toast({
  children,
  status = 'neutral',
  onClose = null
}) {
  const border = status === 'error' ? 'var(--status-error)' : status === 'success' ? 'var(--status-success)' : status === 'warning' ? 'var(--status-warning)' : 'var(--border-hairline)';
  return React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: 'var(--surface-card)',
      border: '1px solid var(--border-hairline)',
      borderLeft: `3px solid ${border}`,
      borderRadius: 'var(--radius-control)',
      boxShadow: 'var(--shadow-lifted)',
      padding: '12px 16px',
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      color: 'var(--text-primary)',
      minWidth: 260
    }
  }, React.createElement('span', {
    style: {
      flex: 1
    }
  }, children), onClose && React.createElement('span', {
    onClick: onClose,
    style: {
      cursor: 'pointer',
      color: 'var(--text-secondary)'
    }
  }, '×'));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  children,
  label,
  side = 'top'
}) {
  const [open, setOpen] = React.useState(false);
  const pos = {
    top: {
      bottom: '125%',
      left: '50%',
      transform: 'translateX(-50%)'
    },
    bottom: {
      top: '125%',
      left: '50%',
      transform: 'translateX(-50%)'
    }
  }[side] || {};
  return React.createElement('span', {
    style: {
      position: 'relative',
      display: 'inline-block'
    },
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false)
  }, children, open && React.createElement('span', {
    style: {
      position: 'absolute',
      ...pos,
      background: 'var(--text-primary)',
      color: '#fff',
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      padding: '6px 10px',
      borderRadius: 6,
      whiteSpace: 'nowrap',
      boxShadow: 'var(--shadow-card)',
      zIndex: 10
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
const sizeStyles = {
  sm: {
    padding: '6px 12px',
    fontSize: 13
  },
  md: {
    padding: '10px 18px',
    fontSize: 14
  },
  lg: {
    padding: '12px 22px',
    fontSize: 15
  }
};
const variantStyles = {
  primary: {
    background: 'var(--fill-cta)',
    color: 'var(--fill-cta-text)',
    border: '1px solid var(--fill-cta)'
  },
  secondary: {
    background: 'var(--surface-card)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-hairline)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--text-primary)',
    border: '1px solid transparent'
  }
};
function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  icon = null,
  onClick
}) {
  const [hover, setHover] = React.useState(false);
  const v = variantStyles[variant] || variantStyles.primary;
  const s = sizeStyles[size] || sizeStyles.md;
  const style = {
    ...v,
    ...s,
    fontFamily: 'var(--font-sans)',
    fontWeight: 600,
    borderRadius: 'var(--radius-control)',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'background 120ms ease, filter 120ms ease',
    filter: hover && !disabled && variant === 'primary' ? 'brightness(1.15)' : hover && !disabled && variant !== 'primary' ? 'none' : 'none',
    background: hover && !disabled && variant === 'secondary' ? 'var(--surface-active)' : hover && !disabled && variant === 'ghost' ? 'var(--surface-active)' : v.background
  };
  return React.createElement('button', {
    style,
    disabled,
    onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, icon, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked = false,
  onChange,
  disabled = false
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      color: 'var(--text-primary)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, React.createElement('span', {
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 18,
      height: 18,
      borderRadius: 5,
      border: checked ? '1px solid var(--text-primary)' : '1px solid var(--border-hairline)',
      background: checked ? 'var(--fill-cta)' : 'var(--surface-card)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, checked && React.createElement('svg', {
    width: 12,
    height: 12,
    viewBox: '0 0 12 12',
    fill: 'none'
  }, React.createElement('path', {
    d: 'M2 6l3 3 5-6',
    stroke: '#fff',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round'
  }))), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function Input({
  label,
  placeholder,
  value,
  onChange,
  disabled = false,
  error = null
}) {
  const [focus, setFocus] = React.useState(false);
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-sans)'
    }
  }, label && React.createElement('label', {
    style: {
      fontSize: 13,
      fontWeight: 500,
      color: 'var(--text-primary)'
    }
  }, label), React.createElement('input', {
    value,
    placeholder,
    disabled,
    onChange: e => onChange && onChange(e.target.value),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      padding: '10px 12px',
      borderRadius: 'var(--radius-control)',
      border: `1px solid ${error ? 'var(--status-error)' : focus ? 'var(--text-secondary)' : 'var(--border-hairline)'}`,
      background: disabled ? 'var(--surface-page)' : 'var(--surface-card)',
      color: 'var(--text-primary)',
      outline: 'none'
    }
  }), error && React.createElement('span', {
    style: {
      fontSize: 12,
      color: 'var(--status-error)'
    }
  }, error));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  options = [],
  value,
  onChange,
  disabled = false
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-sans)'
    }
  }, label && React.createElement('label', {
    style: {
      fontSize: 13,
      fontWeight: 500,
      color: 'var(--text-primary)'
    }
  }, label), React.createElement('select', {
    value,
    disabled,
    onChange: e => onChange && onChange(e.target.value),
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      padding: '10px 12px',
      borderRadius: 'var(--radius-control)',
      border: '1px solid var(--border-hairline)',
      background: 'var(--surface-card)',
      color: 'var(--text-primary)',
      outline: 'none'
    }
  }, options.map(o => React.createElement('option', {
    key: o.value,
    value: o.value
  }, o.label))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  label,
  checked = false,
  onChange,
  disabled = false
}) {
  return React.createElement('label', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      fontFamily: 'var(--font-sans)',
      fontSize: 14,
      color: 'var(--text-primary)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1
    }
  }, React.createElement('span', {
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 36,
      height: 20,
      borderRadius: 999,
      padding: 2,
      background: checked ? 'var(--fill-cta)' : 'var(--border-hairline)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: checked ? 'flex-end' : 'flex-start',
      transition: 'background 150ms ease'
    }
  }, React.createElement('span', {
    style: {
      width: 16,
      height: 16,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-sm)'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Sidebar.jsx
try { (() => {
function Sidebar({
  brand = 'Automitra',
  items = [],
  activeKey,
  onSelect
}) {
  return React.createElement('div', {
    style: {
      width: 220,
      background: 'var(--surface-sidebar)',
      borderRight: '1px solid var(--border-hairline)',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      padding: 16,
      height: '100%',
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box'
    }
  }, React.createElement('div', {
    style: {
      fontWeight: 700,
      fontSize: 16,
      color: 'var(--text-primary)',
      padding: '4px 8px 16px'
    }
  }, brand), items.map(it => React.createElement('div', {
    key: it.key,
    onClick: () => onSelect && onSelect(it.key),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '9px 12px',
      borderRadius: 'var(--radius-control)',
      fontSize: 14,
      cursor: 'pointer',
      fontWeight: it.key === activeKey ? 600 : 400,
      background: it.key === activeKey ? 'var(--surface-active)' : 'transparent',
      color: 'var(--text-primary)'
    }
  }, it.icon, it.label)));
}
Object.assign(__ds_scope, { Sidebar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Sidebar.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function Card({
  children,
  padding = 20
}) {
  return React.createElement('div', {
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-card)',
      padding,
      fontFamily: 'var(--font-sans)'
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Dialog.jsx
try { (() => {
function Dialog({
  open,
  title,
  children,
  onClose,
  footer = null
}) {
  if (!open) return null;
  return React.createElement('div', {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(23,23,23,0.35)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      fontFamily: 'var(--font-sans)'
    },
    onClick: onClose
  }, React.createElement('div', {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-lifted)',
      minWidth: 340,
      maxWidth: 480,
      padding: 24
    },
    onClick: e => e.stopPropagation()
  }, title && React.createElement('h3', {
    style: {
      margin: '0 0 12px',
      fontSize: 18,
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, title), React.createElement('div', {
    style: {
      fontSize: 14,
      color: 'var(--text-primary)',
      lineHeight: 1.5
    }
  }, children), footer && React.createElement('div', {
    style: {
      marginTop: 20,
      display: 'flex',
      gap: 8,
      justifyContent: 'flex-end'
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Tabs.jsx
try { (() => {
function Tabs({
  tabs = [],
  value,
  onChange
}) {
  return React.createElement('div', {
    style: {
      display: 'inline-flex',
      gap: 4,
      background: 'var(--surface-page)',
      padding: 4,
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-sans)'
    }
  }, tabs.map(t => React.createElement('div', {
    key: t.value,
    onClick: () => onChange && onChange(t.value),
    style: {
      padding: '7px 16px',
      borderRadius: 'var(--radius-pill)',
      fontSize: 14,
      cursor: 'pointer',
      fontWeight: t.value === value ? 600 : 400,
      background: t.value === value ? 'var(--surface-card)' : 'transparent',
      color: 'var(--text-primary)',
      boxShadow: t.value === value ? 'var(--shadow-sm)' : 'none'
    }
  }, t.label)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/CallDetailDialog.jsx
try { (() => {
function CallDetailDialog({
  call,
  onClose
}) {
  const {
    Dialog,
    Button,
    StatusPill
  } = window.AutomitraDesignSystem_d47f63;
  if (!call) return null;
  return /*#__PURE__*/React.createElement(Dialog, {
    open: !!call,
    title: call.contact,
    onClose: onClose,
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      onClick: onClose
    }, "Close"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      onClick: onClose
    }, "View in CRM"))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(StatusPill, {
    status: call.statusKind
  }, call.status), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-secondary)',
      fontSize: 13
    }
  }, call.number)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-secondary)'
    }
  }, "Outcome: ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-primary)'
    }
  }, call.outcome), " \xB7 Duration: ", call.duration), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-page)',
      borderRadius: 'var(--radius-control)',
      padding: 12,
      fontSize: 13,
      lineHeight: 1.6,
      color: 'var(--text-primary)',
      maxHeight: 160,
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--text-secondary)',
      fontWeight: 600,
      marginBottom: 6
    }
  }, "Transcript"), "\"Hi, this is Automitra calling on behalf of Acme Corp regarding your renewal...\"")));
}
window.CallDetailDialog = CallDetailDialog;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/CallDetailDialog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/CallsScreen.jsx
try { (() => {
const CALLS = [{
  id: 1,
  contact: 'Jane Diaz',
  number: '+1 (415) 555-0142',
  outcome: 'Connected',
  duration: '4m 12s',
  status: 'Synced',
  statusKind: 'success'
}, {
  id: 2,
  contact: 'Marcus Lee',
  number: '+1 (212) 555-0193',
  outcome: 'No answer',
  duration: '—',
  status: 'Failed',
  statusKind: 'error'
}, {
  id: 3,
  contact: 'Priya Nair',
  number: '+1 (650) 555-0110',
  outcome: 'Voicemail',
  duration: '0m 34s',
  status: 'Pending',
  statusKind: 'warning'
}, {
  id: 4,
  contact: 'Sam Okafor',
  number: '+1 (312) 555-0177',
  outcome: 'Connected',
  duration: '2m 05s',
  status: 'Synced',
  statusKind: 'success'
}, {
  id: 5,
  contact: 'Elena Petrova',
  number: '+1 (206) 555-0164',
  outcome: 'Connected',
  duration: '6m 41s',
  status: 'Synced',
  statusKind: 'success'
}];
function CallsScreen({
  onSelectCall
}) {
  const {
    Card,
    Table,
    Button,
    Tabs,
    StatusPill
  } = window.AutomitraDesignSystem_d47f63;
  const [tab, setTab] = React.useState('all');
  const rows = tab === 'all' ? CALLS : CALLS.filter(c => c.statusKind === tab);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-h1)',
      fontWeight: 700,
      color: 'var(--text-primary)'
    }
  }, "Calls"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-secondary)',
      marginTop: 2
    }
  }, "42 calls today \xB7 38 synced to CRM")), /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Start calling")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16
    }
  }, [{
    label: 'Total calls',
    value: '42'
  }, {
    label: 'Connect rate',
    value: '68%'
  }, {
    label: 'Avg. duration',
    value: '3m 42s'
  }].map(s => /*#__PURE__*/React.createElement(Card, {
    key: s.label,
    padding: 16
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      textTransform: 'uppercase',
      letterSpacing: '0.04em',
      fontWeight: 600
    }
  }, s.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      color: 'var(--text-primary)',
      marginTop: 4
    }
  }, s.value)))), /*#__PURE__*/React.createElement(Card, {
    padding: 0
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      borderBottom: '1px solid var(--border-hairline)'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    tabs: [{
      label: 'All',
      value: 'all'
    }, {
      label: 'Synced',
      value: 'success'
    }, {
      label: 'Failed',
      value: 'error'
    }, {
      label: 'Pending',
      value: 'warning'
    }],
    value: tab,
    onChange: setTab
  })), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontFamily: 'var(--font-sans)',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, ['Contact', 'Number', 'Outcome', 'Duration', 'Status'].map(h => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      textAlign: 'left',
      padding: '10px 16px',
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--text-secondary)',
      textTransform: 'uppercase',
      letterSpacing: '0.04em',
      borderBottom: '1px solid var(--border-hairline)'
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, rows.map(r => /*#__PURE__*/React.createElement("tr", {
    key: r.id,
    onClick: () => onSelectCall(r),
    style: {
      cursor: 'pointer',
      borderBottom: '1px solid var(--border-hairline)'
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '12px 16px',
      color: 'var(--text-primary)',
      fontWeight: 500
    }
  }, r.contact), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '12px 16px',
      color: 'var(--text-secondary)'
    }
  }, r.number), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '12px 16px',
      color: 'var(--text-primary)'
    }
  }, r.outcome), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '12px 16px',
      color: 'var(--text-secondary)'
    }
  }, r.duration), /*#__PURE__*/React.createElement("td", {
    style: {
      padding: '12px 16px'
    }
  }, /*#__PURE__*/React.createElement(StatusPill, {
    status: r.statusKind
  }, r.status))))))));
}
window.CallsScreen = CallsScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/CallsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/LoginScreen.jsx
try { (() => {
function LoginScreen({
  onLogin
}) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const {
    Button,
    Input
  } = window.AutomitraDesignSystem_d47f63;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      background: 'var(--surface-page)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-card)',
      padding: 40,
      width: 360,
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 20,
      color: 'var(--text-primary)'
    }
  }, "Automitra"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--text-secondary)',
      marginTop: -12
    }
  }, "Sign in to your workspace"), /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    placeholder: "you@company.com",
    value: email,
    onChange: setEmail
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Password",
    placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
    value: password,
    onChange: setPassword
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: onLogin
  }, "Sign in")));
}
window.LoginScreen = LoginScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/LoginScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/SyncSettingsScreen.jsx
try { (() => {
const INTEGRATIONS = [{
  name: 'Salesforce',
  desc: 'Sync call outcomes and contacts',
  status: 'Synced',
  statusKind: 'success'
}, {
  name: 'HubSpot',
  desc: 'Sync call outcomes and contacts',
  status: 'Failed',
  statusKind: 'error'
}, {
  name: 'Slack',
  desc: 'Notify #sales on failed calls',
  status: 'Pending',
  statusKind: 'warning'
}];
function SyncSettingsScreen() {
  const {
    Card,
    StatusPill,
    Switch,
    Button
  } = window.AutomitraDesignSystem_d47f63;
  const [autoRetry, setAutoRetry] = React.useState(true);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-h1)',
      fontWeight: 700,
      color: 'var(--text-primary)'
    }
  }, "CRM sync"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-secondary)',
      marginTop: 2
    }
  }, "Manage where call data is sent")), /*#__PURE__*/React.createElement(Card, {
    padding: 0
  }, INTEGRATIONS.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it.name,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 16,
      borderBottom: i < INTEGRATIONS.length - 1 ? '1px solid var(--border-hairline)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--text-primary)'
    }
  }, it.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-secondary)'
    }
  }, it.desc)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(StatusPill, {
    status: it.statusKind
  }, it.status), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm"
  }, "Configure"))))), /*#__PURE__*/React.createElement(Card, {
    padding: 16
  }, /*#__PURE__*/React.createElement(Switch, {
    label: "Auto-retry failed syncs",
    checked: autoRetry,
    onChange: setAutoRetry
  })));
}
window.SyncSettingsScreen = SyncSettingsScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/SyncSettingsScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Table = __ds_scope.Table;

__ds_ns.StatusPill = __ds_scope.StatusPill;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Sidebar = __ds_scope.Sidebar;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
