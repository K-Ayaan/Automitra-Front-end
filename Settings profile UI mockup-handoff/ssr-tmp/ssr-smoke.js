import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { renderToStaticMarkup } from "react-dom/server";
import { useId, useEffect, createContext, useContext, useState, useRef, useCallback } from "react";
function cx(...values) {
  return values.filter(Boolean).join(" ");
}
const avatar = "_avatar_1nvfu_1";
const image = "_image_1nvfu_15";
const mark = "_mark_1nvfu_22";
const styles$B = {
  avatar,
  image,
  mark
};
function Avatar({
  initials,
  src,
  alt,
  size = 28,
  fontSize,
  shape = "circle",
  className
}) {
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: cx(styles$B.avatar, shape === "mark" && styles$B.mark, className),
      style: { width: size, height: size, fontSize: fontSize ?? Math.round(size * 0.4) },
      "aria-hidden": src ? void 0 : true,
      children: src ? /* @__PURE__ */ jsx("img", { className: styles$B.image, src, alt: alt ?? initials }) : initials
    }
  );
}
function Icon({ size = 17, children, ...rest }) {
  return /* @__PURE__ */ jsx(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.5,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false",
      ...rest,
      children
    }
  );
}
function createIcon(displayName, paths) {
  const Component = (props) => /* @__PURE__ */ jsx(Icon, { ...props, children: paths });
  Component.displayName = displayName;
  return Component;
}
createIcon(
  "PhoneIcon",
  /* @__PURE__ */ jsx("path", { d: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" })
);
createIcon(
  "UsersIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
    /* @__PURE__ */ jsx("circle", { cx: "9", cy: "7", r: "4" }),
    /* @__PURE__ */ jsx("path", { d: "M22 21v-2a4 4 0 0 0-3-3.9" })
  ] })
);
createIcon(
  "SyncIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M21 12a9 9 0 0 1-15.4 6.4L3 16" }),
    /* @__PURE__ */ jsx("path", { d: "M3 12a9 9 0 0 1 15.4-6.4L21 8" }),
    /* @__PURE__ */ jsx("path", { d: "M21 3v5h-5" }),
    /* @__PURE__ */ jsx("path", { d: "M3 21v-5h5" })
  ] })
);
createIcon(
  "ChartIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M3 3v18h18" }),
    /* @__PURE__ */ jsx("rect", { x: "7", y: "11", width: "3", height: "6" }),
    /* @__PURE__ */ jsx("rect", { x: "13", y: "7", width: "3", height: "10" })
  ] })
);
createIcon(
  "SettingsIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "3" }),
    /* @__PURE__ */ jsx("path", { d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.9.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.4-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" })
  ] })
);
createIcon(
  "UserIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "8", r: "4" }),
    /* @__PURE__ */ jsx("path", { d: "M20 21a8 8 0 0 0-16 0" })
  ] })
);
createIcon(
  "BuildingIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "4", y: "3", width: "16", height: "18", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4" })
  ] })
);
createIcon("HashIcon", /* @__PURE__ */ jsx("path", { d: "M4 9h16M4 15h16M10 3L8 21M16 3l-2 18" }));
const PlugIcon = createIcon(
  "PlugIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M9 2v6M15 2v6" }),
    /* @__PURE__ */ jsx("path", { d: "M6 8h12v4a6 6 0 0 1-12 0Z" }),
    /* @__PURE__ */ jsx("path", { d: "M12 18v4" })
  ] })
);
createIcon(
  "BlocksIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "3", y: "3", width: "8", height: "8", rx: "1.5" }),
    /* @__PURE__ */ jsx("rect", { x: "13", y: "13", width: "8", height: "8", rx: "1.5" }),
    /* @__PURE__ */ jsx("path", { d: "M13 7h4a4 4 0 0 1 0 0M7 13v4" })
  ] })
);
createIcon(
  "BellIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" }),
    /* @__PURE__ */ jsx("path", { d: "M10.3 21a1.94 1.94 0 0 0 3.4 0" })
  ] })
);
const SearchIcon = createIcon(
  "SearchIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "11", cy: "11", r: "7" }),
    /* @__PURE__ */ jsx("path", { d: "M20 20l-3.5-3.5" })
  ] })
);
const ChevronRightIcon = createIcon("ChevronRightIcon", /* @__PURE__ */ jsx("path", { d: "M9 18l6-6-6-6" }));
createIcon("ChevronLeftIcon", /* @__PURE__ */ jsx("path", { d: "M15 18l-6-6 6-6" }));
const ChevronDownIcon = createIcon("ChevronDownIcon", /* @__PURE__ */ jsx("path", { d: "m6 9 6 6 6-6" }));
const CheckIcon = createIcon("CheckIcon", /* @__PURE__ */ jsx("path", { d: "m5 12 5 5L20 7" }));
const CircleIcon = createIcon("CircleIcon", /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "8" }));
const XCircleIcon = createIcon(
  "XCircleIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "9" }),
    /* @__PURE__ */ jsx("path", { d: "m15 9-6 6M9 9l6 6" })
  ] })
);
const AlertTriangleIcon = createIcon(
  "AlertTriangleIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" }),
    /* @__PURE__ */ jsx("path", { d: "M12 9v4" }),
    /* @__PURE__ */ jsx("path", { d: "M12 17h.01" })
  ] })
);
const FileIcon = createIcon(
  "FileIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" }),
    /* @__PURE__ */ jsx("path", { d: "M14 2v6h6" })
  ] })
);
const ArrowUpIcon = createIcon(
  "ArrowUpIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M12 19V5" }),
    /* @__PURE__ */ jsx("path", { d: "m5 12 7-7 7 7" })
  ] })
);
const ExternalLinkIcon = createIcon(
  "ExternalLinkIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M15 3h6v6" }),
    /* @__PURE__ */ jsx("path", { d: "M10 14 21 3" }),
    /* @__PURE__ */ jsx("path", { d: "M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" })
  ] })
);
const XIcon = createIcon("XIcon", /* @__PURE__ */ jsx("path", { d: "M18 6 6 18M6 6l12 12" }));
const MinusIcon = createIcon("MinusIcon", /* @__PURE__ */ jsx("path", { d: "M5 12h14" }));
const MoreVerticalIcon = createIcon(
  "MoreVerticalIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "5", r: "1" }),
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "1" }),
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "19", r: "1" })
  ] })
);
const RefreshIcon = createIcon(
  "RefreshIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("path", { d: "M21 12a9 9 0 0 1-15.4 6.4L3 16" }),
    /* @__PURE__ */ jsx("path", { d: "M3 12a9 9 0 0 1 15.4-6.4L21 8" })
  ] })
);
const LockIcon = createIcon(
  "LockIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "4", y: "11", width: "16", height: "10", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" })
  ] })
);
const DeviceIcon = createIcon(
  "DeviceIcon",
  /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("rect", { x: "6", y: "2", width: "12", height: "20", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M11 18h2" })
  ] })
);
const DashedCircleIcon = (props) => /* @__PURE__ */ jsx(Icon, { strokeDasharray: "3 3", ...props, children: /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "9" }) });
DashedCircleIcon.displayName = "DashedCircleIcon";
const panel$1 = "_panel_ikanf_1";
const header$3 = "_header_ikanf_12";
const headerWithAction = "_headerWithAction_ikanf_20";
const action$2 = "_action_ikanf_28";
const title$6 = "_title_ikanf_32";
const description$4 = "_description_ikanf_40";
const bodyBase = "_bodyBase_ikanf_47";
const body$9 = "_body_ikanf_47";
const bodyStacked = "_bodyStacked_ikanf_58";
const footer$1 = "_footer_ikanf_64";
const styles$A = {
  panel: panel$1,
  header: header$3,
  headerWithAction,
  action: action$2,
  title: title$6,
  description: description$4,
  bodyBase,
  body: body$9,
  bodyStacked,
  footer: footer$1
};
function SettingsPanel({
  title: title2,
  description: description2,
  children,
  action: action2,
  footer: footer2,
  stacked = false,
  bodyRef,
  onBodyScroll,
  bodyVariant = "default",
  className,
  bodyClassName
}) {
  return /* @__PURE__ */ jsxs("section", { className: cx(styles$A.panel, className), children: [
    /* @__PURE__ */ jsxs("header", { className: cx(styles$A.header, action2 != null && styles$A.headerWithAction), children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: styles$A.title, children: title2 }),
        description2 != null ? /* @__PURE__ */ jsx("p", { className: styles$A.description, children: description2 }) : null
      ] }),
      action2 != null ? /* @__PURE__ */ jsx("div", { className: styles$A.action, children: action2 }) : null
    ] }),
    /* @__PURE__ */ jsx(
      "div",
      {
        ref: bodyRef,
        onScroll: onBodyScroll,
        className: cx(
          styles$A.bodyBase,
          bodyVariant === "default" && styles$A.body,
          stacked && styles$A.bodyStacked,
          bodyClassName
        ),
        children
      }
    ),
    footer2 != null ? /* @__PURE__ */ jsx("div", { className: styles$A.footer, children: footer2 }) : null
  ] });
}
const badge = "_badge_fjup3_1";
const muted$1 = "_muted_fjup3_17";
const styles$z = {
  badge,
  muted: muted$1
};
function Badge({ children, tone = "default", className }) {
  return /* @__PURE__ */ jsx("span", { className: cx(styles$z.badge, tone === "muted" && styles$z.muted, className), children });
}
const button$1 = "_button_foq89_1";
const primary = "_primary_foq89_24";
const secondary = "_secondary_foq89_34";
const ghost = "_ghost_foq89_44";
const sm = "_sm_foq89_56";
const md = "_md_foq89_61";
const lg = "_lg_foq89_66";
const fullWidth = "_fullWidth_foq89_71";
const styles$y = {
  button: button$1,
  primary,
  secondary,
  ghost,
  sm,
  md,
  lg,
  fullWidth
};
function Button({
  variant = "primary",
  size = "md",
  icon: icon2,
  iconPosition = "start",
  fullWidth: fullWidth2 = false,
  className,
  type = "button",
  children,
  ...rest
}) {
  return /* @__PURE__ */ jsxs(
    "button",
    {
      type,
      className: cx(
        styles$y.button,
        styles$y[variant],
        styles$y[size],
        fullWidth2 && styles$y.fullWidth,
        className
      ),
      ...rest,
      children: [
        icon2 && iconPosition === "start" ? icon2 : null,
        children,
        icon2 && iconPosition === "end" ? icon2 : null
      ]
    }
  );
}
const callout$1 = "_callout_1gedx_1";
const icon$3 = "_icon_1gedx_10";
const body$8 = "_body_1gedx_17";
const message = "_message_1gedx_21";
const title$5 = "_title_1gedx_28";
const meta = "_meta_1gedx_32";
const subtle = "_subtle_1gedx_39";
const styles$x = {
  callout: callout$1,
  icon: icon$3,
  body: body$8,
  message,
  title: title$5,
  meta,
  subtle
};
function Callout({
  icon: icon2,
  title: title2,
  children,
  meta: meta2,
  tone = "emphasis",
  className
}) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: cx(styles$x.callout, tone === "subtle" && styles$x.subtle, className),
      role: "status",
      children: [
        icon2 != null ? /* @__PURE__ */ jsx("span", { className: styles$x.icon, children: icon2 }) : null,
        /* @__PURE__ */ jsxs("div", { className: styles$x.body, children: [
          /* @__PURE__ */ jsxs("p", { className: styles$x.message, children: [
            title2 != null ? /* @__PURE__ */ jsx("span", { className: styles$x.title, children: title2 }) : null,
            title2 != null ? " — " : null,
            children
          ] }),
          meta2 != null ? /* @__PURE__ */ jsx("p", { className: styles$x.meta, children: meta2 }) : null
        ] })
      ]
    }
  );
}
const chip = "_chip_2guo5_1";
const selected = "_selected_2guo5_24";
const styles$w = {
  chip,
  selected
};
function Chip({ children, selected: selected2, onToggle, className }) {
  return /* @__PURE__ */ jsxs(
    "button",
    {
      type: "button",
      className: cx(styles$w.chip, selected2 && styles$w.selected, className),
      "aria-pressed": selected2,
      onClick: () => onToggle == null ? void 0 : onToggle(!selected2),
      children: [
        selected2 ? /* @__PURE__ */ jsx(CheckIcon, { size: 13, strokeWidth: 2 }) : null,
        children
      ]
    }
  );
}
const divider = "_divider_83l84_1";
const section = "_section_83l84_8";
const styles$v = {
  divider,
  section
};
function Divider({ spacing = "none", className }) {
  return /* @__PURE__ */ jsx("hr", { className: cx(styles$v.divider, spacing === "section" && styles$v.section, className) });
}
const row$3 = "_row_1gww7_1";
const emphasis = "_emphasis_1gww7_11";
const icon$2 = "_icon_1gww7_15";
const body$7 = "_body_1gww7_31";
const titleRow = "_titleRow_1gww7_36";
const title$4 = "_title_1gww7_36";
const description$3 = "_description_1gww7_48";
const withBadge = "_withBadge_1gww7_54";
const action$1 = "_action_1gww7_58";
const styles$u = {
  row: row$3,
  emphasis,
  icon: icon$2,
  body: body$7,
  titleRow,
  title: title$4,
  description: description$3,
  withBadge,
  action: action$1
};
function DocumentRow({
  title: title2,
  description: description2,
  badge: badge2,
  action: action2,
  icon: icon2,
  emphasis: emphasis2 = false,
  className
}) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: cx(
        styles$u.row,
        emphasis2 && styles$u.emphasis,
        badge2 != null && styles$u.withBadge,
        className
      ),
      children: [
        /* @__PURE__ */ jsx("span", { className: styles$u.icon, children: icon2 ?? /* @__PURE__ */ jsx(FileIcon, { size: 16 }) }),
        /* @__PURE__ */ jsxs("div", { className: styles$u.body, children: [
          /* @__PURE__ */ jsxs("div", { className: styles$u.titleRow, children: [
            /* @__PURE__ */ jsx("span", { className: styles$u.title, children: title2 }),
            badge2
          ] }),
          description2 != null ? /* @__PURE__ */ jsx("div", { className: styles$u.description, children: description2 }) : null
        ] }),
        action2 != null ? /* @__PURE__ */ jsx("div", { className: styles$u.action, children: action2 }) : null
      ]
    }
  );
}
const scrim$1 = "_scrim_hu7a1_1";
const panel = "_panel_hu7a1_10";
const header$2 = "_header_hu7a1_18";
const headerBody = "_headerBody_hu7a1_28";
const close$1 = "_close_hu7a1_32";
const body$6 = "_body_hu7a1_54";
const styles$t = {
  scrim: scrim$1,
  panel,
  header: header$2,
  headerBody,
  close: close$1,
  body: body$6
};
function Drawer({
  open,
  onClose,
  header: header2,
  label: label2,
  children,
  width = 420,
  className
}) {
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event2) => {
      if (event2.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);
  if (!open) return null;
  return /* @__PURE__ */ jsx("div", { className: styles$t.scrim, onClick: onClose, children: /* @__PURE__ */ jsxs(
    "aside",
    {
      className: cx(styles$t.panel, className),
      style: { width },
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": titleId,
      onClick: (event2) => event2.stopPropagation(),
      children: [
        /* @__PURE__ */ jsxs("header", { className: styles$t.header, children: [
          /* @__PURE__ */ jsx("div", { id: titleId, "aria-label": label2, className: styles$t.headerBody, children: header2 }),
          /* @__PURE__ */ jsx("button", { type: "button", className: styles$t.close, "aria-label": "Close", onClick: onClose, children: /* @__PURE__ */ jsx(XIcon, { size: 16 }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: styles$t.body, children })
      ]
    }
  ) });
}
const empty = "_empty_qsdda_1";
const icon$1 = "_icon_qsdda_12";
const title$3 = "_title_qsdda_23";
const description$2 = "_description_qsdda_29";
const styles$s = {
  empty,
  icon: icon$1,
  title: title$3,
  description: description$2
};
function EmptyState({ icon: icon2, title: title2, description: description2, action: action2, className }) {
  return /* @__PURE__ */ jsxs("div", { className: cx(styles$s.empty, className), children: [
    /* @__PURE__ */ jsx("span", { className: styles$s.icon, children: icon2 }),
    /* @__PURE__ */ jsx("p", { className: styles$s.title, children: title2 }),
    description2 != null ? /* @__PURE__ */ jsx("p", { className: styles$s.description, children: description2 }) : null,
    action2
  ] });
}
const field$1 = "_field_spnf1_1";
const labelRow = "_labelRow_spnf1_8";
const label$2 = "_label_spnf1_8";
const hint = "_hint_spnf1_20";
const styles$r = {
  field: field$1,
  labelRow,
  label: label$2,
  hint
};
const FieldContext = createContext(void 0);
function useFieldControlId(explicitId) {
  const contextId = useContext(FieldContext);
  return explicitId ?? contextId;
}
function Field({ label: label2, children, badge: badge2, hint: hint2, className }) {
  const id = useId();
  return /* @__PURE__ */ jsxs("div", { className: cx(styles$r.field, className), children: [
    /* @__PURE__ */ jsxs("div", { className: styles$r.labelRow, children: [
      /* @__PURE__ */ jsx("label", { className: styles$r.label, htmlFor: id, children: label2 }),
      badge2
    ] }),
    /* @__PURE__ */ jsx(FieldContext.Provider, { value: id, children }),
    hint2 != null ? /* @__PURE__ */ jsx("p", { className: styles$r.hint, children: hint2 }) : null
  ] });
}
const grid$1 = "_grid_6og7d_1";
const form = "_form_6og7d_7";
const readonly = "_readonly_6og7d_11";
const full = "_full_6og7d_15";
const styles$q = {
  grid: grid$1,
  form,
  readonly,
  full
};
function FieldGrid({ children, density = "form", className, style }) {
  return /* @__PURE__ */ jsx("div", { className: cx(styles$q.grid, styles$q[density], className), style, children });
}
function FieldGridSpan({ children, className }) {
  return /* @__PURE__ */ jsx("div", { className: cx(styles$q.full, className), children });
}
const note = "_note_1e880_1";
const icon = "_icon_1e880_12";
const styles$p = {
  note,
  icon
};
function InlineNote({ icon: icon2, children, className }) {
  return /* @__PURE__ */ jsxs("p", { className: cx(styles$p.note, className), children: [
    icon2 != null ? /* @__PURE__ */ jsx("span", { className: styles$p.icon, children: icon2 }) : null,
    children
  ] });
}
const scrim = "_scrim_gx9vf_1";
const dialog = "_dialog_gx9vf_12";
const header$1 = "_header_gx9vf_22";
const heading = "_heading_gx9vf_29";
const title$2 = "_title_gx9vf_36";
const close = "_close_gx9vf_43";
const body$5 = "_body_gx9vf_66";
const footer = "_footer_gx9vf_70";
const styles$o = {
  scrim,
  dialog,
  header: header$1,
  heading,
  title: title$2,
  close,
  body: body$5,
  footer
};
function Modal({
  open,
  onClose,
  title: title2,
  icon: icon2,
  children,
  footer: footer2,
  width = 480,
  className
}) {
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event2) => {
      if (event2.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);
  if (!open) return null;
  return /* @__PURE__ */ jsx("div", { className: styles$o.scrim, onClick: onClose, children: /* @__PURE__ */ jsxs(
    "div",
    {
      className: cx(styles$o.dialog, className),
      style: { width },
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": titleId,
      onClick: (event2) => event2.stopPropagation(),
      children: [
        /* @__PURE__ */ jsxs("div", { className: styles$o.header, children: [
          /* @__PURE__ */ jsxs("div", { className: styles$o.heading, children: [
            icon2,
            /* @__PURE__ */ jsx("h2", { id: titleId, className: styles$o.title, children: title2 })
          ] }),
          /* @__PURE__ */ jsx("button", { type: "button", className: styles$o.close, "aria-label": "Close", onClick: onClose, children: /* @__PURE__ */ jsx(XIcon, { size: 16 }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: styles$o.body, children }),
        footer2 != null ? /* @__PURE__ */ jsx("div", { className: styles$o.footer, children: footer2 }) : null
      ]
    }
  ) });
}
const field = "_field_17mih_1";
const label$1 = "_label_17mih_8";
const value = "_value_17mih_13";
const mono$1 = "_mono_17mih_22";
const styles$n = {
  field,
  label: label$1,
  value,
  mono: mono$1
};
function ReadOnlyField({ label: label2, value: value2, mono: mono2 = false, className }) {
  return /* @__PURE__ */ jsxs("div", { className: cx(styles$n.field, className), children: [
    /* @__PURE__ */ jsx("span", { className: styles$n.label, children: label2 }),
    /* @__PURE__ */ jsx("div", { className: cx(styles$n.value, mono2 && styles$n.mono), children: value2 })
  ] });
}
const container = "_container_112rb_1";
const trigger = "_trigger_112rb_7";
const triggerOpen = "_triggerOpen_112rb_24";
const menu = "_menu_112rb_29";
const menuUp = "_menuUp_112rb_44";
const item = "_item_112rb_49";
const itemStrong = "_itemStrong_112rb_64";
const styles$m = {
  container,
  trigger,
  triggerOpen,
  menu,
  menuUp,
  item,
  itemStrong
};
function RowMenu({ items, placement = "down", label: label2, className }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const menuId = useId();
  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event2) => {
      var _a;
      if (!((_a = containerRef.current) == null ? void 0 : _a.contains(event2.target))) setOpen(false);
    };
    const handleKeyDown = (event2) => {
      if (event2.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);
  return /* @__PURE__ */ jsxs("div", { className: cx(styles$m.container, className), ref: containerRef, children: [
    /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: cx(styles$m.trigger, open && styles$m.triggerOpen),
        "aria-label": label2,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-controls": open ? menuId : void 0,
        onClick: () => setOpen((previous) => !previous),
        children: /* @__PURE__ */ jsx(MoreVerticalIcon, { size: 16 })
      }
    ),
    open ? /* @__PURE__ */ jsx(
      "div",
      {
        id: menuId,
        className: cx(styles$m.menu, placement === "up" && styles$m.menuUp),
        role: "menu",
        children: items.map((item2) => /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            role: "menuitem",
            className: cx(styles$m.item, item2.strong && styles$m.itemStrong),
            onClick: () => {
              var _a;
              setOpen(false);
              (_a = item2.onSelect) == null ? void 0 : _a.call(item2);
            },
            children: item2.label
          },
          item2.id
        ))
      }
    ) : null
  ] });
}
const card = "_card_o80cg_1";
const roomy = "_roomy_o80cg_13";
const compact$1 = "_compact_o80cg_17";
const list$2 = "_list_o80cg_22";
const fill = "_fill_o80cg_26";
const header = "_header_o80cg_33";
const title$1 = "_title_o80cg_40";
const description$1 = "_description_o80cg_46";
const action = "_action_o80cg_52";
const styles$l = {
  card,
  "default": "_default_o80cg_9",
  roomy,
  compact: compact$1,
  list: list$2,
  fill,
  header,
  title: title$1,
  description: description$1,
  action
};
function SectionCard({
  title: title2,
  description: description2,
  action: action2,
  children,
  padding = "default",
  fill: fill2 = false,
  id,
  ref,
  className
}) {
  const hasHeader = title2 != null || description2 != null || action2 != null;
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id,
      ref,
      className: cx(styles$l.card, styles$l[padding], fill2 && styles$l.fill, className),
      children: [
        hasHeader ? /* @__PURE__ */ jsxs("header", { className: styles$l.header, children: [
          /* @__PURE__ */ jsxs("div", { children: [
            title2 != null ? /* @__PURE__ */ jsx("h2", { className: styles$l.title, children: title2 }) : null,
            description2 != null ? /* @__PURE__ */ jsx("p", { className: styles$l.description, children: description2 }) : null
          ] }),
          action2 != null ? /* @__PURE__ */ jsx("div", { className: styles$l.action, children: action2 }) : null
        ] }) : null,
        children
      ]
    }
  );
}
const label = "_label_8t6tv_1";
const styles$k = {
  label
};
function SectionLabel({ children, className, id }) {
  return /* @__PURE__ */ jsx("h3", { id, className: cx(styles$k.label, className), children });
}
const wrapper$1 = "_wrapper_l7jtj_1";
const select = "_select_l7jtj_8";
const placeholder = "_placeholder_l7jtj_32";
const chevron = "_chevron_l7jtj_36";
const styles$j = {
  wrapper: wrapper$1,
  select,
  placeholder,
  chevron
};
function Select({
  options,
  value: value2 = "",
  placeholder: placeholder2,
  className,
  id,
  ...rest
}) {
  const controlId = useFieldControlId(id);
  return /* @__PURE__ */ jsxs("span", { className: styles$j.wrapper, children: [
    /* @__PURE__ */ jsxs(
      "select",
      {
        id: controlId,
        className: cx(styles$j.select, value2 === "" && styles$j.placeholder, className),
        value: value2,
        ...rest,
        children: [
          placeholder2 != null ? /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: placeholder2 }) : null,
          options.map((option) => /* @__PURE__ */ jsx("option", { value: option.value, children: option.label }, option.value))
        ]
      }
    ),
    /* @__PURE__ */ jsx(ChevronDownIcon, { size: 16, className: styles$j.chevron })
  ] });
}
const wrapper = "_wrapper_1n50b_1";
const row$2 = "_row_1n50b_5";
const comfortable = "_comfortable_1n50b_12";
const compact = "_compact_1n50b_21";
const tight = "_tight_1n50b_26";
const dividerTop = "_dividerTop_1n50b_31";
const dividerBottom = "_dividerBottom_1n50b_35";
const body$4 = "_body_1n50b_39";
const title = "_title_1n50b_43";
const description = "_description_1n50b_53";
const control = "_control_1n50b_63";
const detail = "_detail_1n50b_68";
const styles$i = {
  wrapper,
  row: row$2,
  comfortable,
  "default": "_default_1n50b_17",
  compact,
  tight,
  dividerTop,
  dividerBottom,
  body: body$4,
  title,
  description,
  control,
  detail
};
function SettingRow({
  title: title2,
  description: description2,
  control: control2,
  density = "default",
  divider: divider2 = "none",
  children,
  className
}) {
  return /* @__PURE__ */ jsxs("div", { className: cx(styles$i.wrapper, className), children: [
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: cx(
          styles$i.row,
          styles$i[density],
          divider2 === "top" && styles$i.dividerTop,
          divider2 === "bottom" && styles$i.dividerBottom
        ),
        children: [
          /* @__PURE__ */ jsxs("div", { className: styles$i.body, children: [
            /* @__PURE__ */ jsx("div", { className: styles$i.title, children: title2 }),
            description2 != null ? /* @__PURE__ */ jsx("div", { className: styles$i.description, children: description2 }) : null
          ] }),
          control2 != null ? /* @__PURE__ */ jsx("div", { className: styles$i.control, children: control2 }) : null
        ]
      }
    ),
    children != null ? /* @__PURE__ */ jsx("div", { className: styles$i.detail, children }) : null
  ] });
}
const stack = "_stack_1mn8o_1";
const row$1 = "_row_1mn8o_7";
const styles$h = {
  stack,
  row: row$1
};
function Stack({
  children,
  gap = 10,
  direction = "column",
  marginTop,
  className,
  style
}) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: cx(styles$h.stack, direction === "row" && styles$h.row, className),
      style: { gap, marginTop, ...style },
      children
    }
  );
}
const status = "_status_1ewmj_1";
const dot = "_dot_1ewmj_10";
const on = "_on_1ewmj_18";
const pending = "_pending_1ewmj_22";
const off = "_off_1ewmj_26";
const failed = "_failed_1ewmj_31";
const styles$g = {
  status,
  dot,
  on,
  pending,
  off,
  failed
};
function StatusDot({ children, tone = "on", action: action2, className }) {
  return /* @__PURE__ */ jsxs("span", { className: cx(styles$g.status, styles$g[tone], className), children: [
    /* @__PURE__ */ jsx("span", { className: styles$g.dot, "aria-hidden": "true" }),
    children,
    action2
  ] });
}
const pill = "_pill_duo0n_1";
const neutral = "_neutral_duo0n_17";
const success = "_success_duo0n_23";
const error = "_error_duo0n_28";
const warning = "_warning_duo0n_33";
const styles$f = {
  pill,
  neutral,
  success,
  error,
  warning
};
function StatusPill({ children, icon: icon2, tone = "neutral", className }) {
  return /* @__PURE__ */ jsxs("span", { className: cx(styles$f.pill, styles$f[tone], className), children: [
    icon2,
    children
  ] });
}
const disabled = "_disabled_hqhh2_11";
const input$2 = "_input_hqhh2_17";
const track = "_track_hqhh2_26";
const thumb = "_thumb_hqhh2_49";
const styles$e = {
  "switch": "_switch_hqhh2_1",
  disabled,
  input: input$2,
  track,
  thumb
};
function Switch({
  checked,
  onChange,
  label: label2,
  "aria-label": ariaLabel,
  disabled: disabled2 = false,
  className
}) {
  return /* @__PURE__ */ jsxs("label", { className: cx(styles$e.switch, disabled2 && styles$e.disabled, className), children: [
    /* @__PURE__ */ jsx(
      "input",
      {
        className: styles$e.input,
        type: "checkbox",
        role: "switch",
        checked,
        disabled: disabled2,
        "aria-label": ariaLabel,
        onChange: (event2) => onChange == null ? void 0 : onChange(event2.target.checked)
      }
    ),
    /* @__PURE__ */ jsx("span", { className: styles$e.track, "aria-hidden": "true", children: /* @__PURE__ */ jsx("span", { className: styles$e.thumb }) }),
    label2
  ] });
}
const table = "_table_uihfn_1";
const head = "_head_uihfn_7";
const headEnd = "_headEnd_uihfn_20";
const row = "_row_uihfn_24";
const rowLast = "_rowLast_uihfn_38";
const cell = "_cell_uihfn_42";
const cellEnd = "_cellEnd_uihfn_48";
const caption = "_caption_uihfn_53";
const styles$d = {
  table,
  head,
  headEnd,
  row,
  rowLast,
  cell,
  cellEnd,
  caption
};
const ColumnsContext = createContext(void 0);
function Table({ columns, children, className }) {
  return /* @__PURE__ */ jsx(ColumnsContext.Provider, { value: columns, children: /* @__PURE__ */ jsx("div", { className: cx(styles$d.table, className), role: "table", children }) });
}
function TableHeader({ columns, className }) {
  const template = useContext(ColumnsContext);
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: cx(styles$d.head, className),
      style: { gridTemplateColumns: template },
      role: "row",
      children: columns.map((label2, index) => /* @__PURE__ */ jsx(
        "div",
        {
          className: cx(index === columns.length - 1 && styles$d.headEnd),
          role: "columnheader",
          children: label2
        },
        index
      ))
    }
  );
}
function TableRow({ children, last = false, className }) {
  const template = useContext(ColumnsContext);
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: cx(styles$d.row, last && styles$d.rowLast, className),
      style: { gridTemplateColumns: template },
      role: "row",
      children
    }
  );
}
function TableCell({ children, align = "start", className }) {
  return /* @__PURE__ */ jsx("div", { className: cx(styles$d.cell, align === "end" && styles$d.cellEnd, className), role: "cell", children });
}
function TableCaption({ children, className }) {
  return /* @__PURE__ */ jsx("p", { className: cx(styles$d.caption, className), children });
}
const tag = "_tag_1dddj_1";
const quiet = "_quiet_1dddj_19";
const outline = "_outline_1dddj_24";
const country = "_country_1dddj_32";
const styles$c = {
  tag,
  "default": "_default_1dddj_13",
  quiet,
  outline,
  country
};
function Tag({ children, icon: icon2, tone = "default", className }) {
  return /* @__PURE__ */ jsxs("span", { className: cx(styles$c.tag, styles$c[tone], className), children: [
    icon2,
    children
  ] });
}
function CountryTag({ children, className }) {
  return /* @__PURE__ */ jsx("span", { className: cx(styles$c.country, className), children });
}
const input$1 = "_input_7a7te_1";
const mono = "_mono_7a7te_28";
const styles$b = {
  input: input$1,
  mono
};
function TextInput({ mono: mono2 = false, className, id, ...rest }) {
  const controlId = useFieldControlId(id);
  return /* @__PURE__ */ jsx(
    "input",
    {
      id: controlId,
      className: cx(styles$b.input, mono2 && styles$b.mono, className),
      ...rest
    }
  );
}
const link = "_link_1qtzc_1";
const muted = "_muted_1qtzc_18";
const strong$1 = "_strong_1qtzc_26";
const styles$a = {
  link,
  muted,
  strong: strong$1
};
function TextLink({
  children,
  href,
  target,
  rel,
  onClick,
  tone = "default",
  strong: strong2 = false,
  className,
  "aria-label": ariaLabel
}) {
  const classes = cx(
    styles$a.link,
    tone === "muted" && styles$a.muted,
    strong2 && styles$a.strong,
    className
  );
  if (href !== void 0) {
    return /* @__PURE__ */ jsx(
      "a",
      {
        className: classes,
        href,
        target,
        rel: rel ?? (target === "_blank" ? "noreferrer" : void 0),
        onClick,
        "aria-label": ariaLabel,
        children
      }
    );
  }
  return /* @__PURE__ */ jsx("button", { type: "button", className: classes, onClick, "aria-label": ariaLabel, children });
}
const upload = "_upload_1m12g_1";
const strong = "_strong_1m12g_25";
const plain = "_plain_1m12g_38";
const input = "_input_1m12g_51";
const styles$9 = {
  upload,
  strong,
  plain,
  input
};
function UploadButton({
  onSelect,
  accept,
  tone = "default",
  children = "Upload",
  className
}) {
  const handleChange = (event2) => {
    var _a;
    const file = (_a = event2.target.files) == null ? void 0 : _a[0];
    if (file) onSelect == null ? void 0 : onSelect(file);
    event2.target.value = "";
  };
  return /* @__PURE__ */ jsxs(
    "label",
    {
      className: cx(
        styles$9.upload,
        tone === "strong" && styles$9.strong,
        tone === "plain" && styles$9.plain,
        className
      ),
      children: [
        tone === "plain" ? null : /* @__PURE__ */ jsx(ArrowUpIcon, { size: 14 }),
        children,
        /* @__PURE__ */ jsx("input", { className: styles$9.input, type: "file", accept, onChange: handleChange })
      ]
    }
  );
}
const body$3 = "_body_ti40q_1";
const grid = "_grid_ti40q_6";
const tile = "_tile_ti40q_12";
const button = "_button_ti40q_19";
const buttonConnected = "_buttonConnected_ti40q_42";
const logo = "_logo_ti40q_53";
const connectedMark = "_connectedMark_ti40q_66";
const tileName = "_tileName_ti40q_81";
const summary$1 = "_summary_ti40q_88";
const dialogLogo = "_dialogLogo_ti40q_99";
const dialogCopy = "_dialogCopy_ti40q_106";
const drawerHeader = "_drawerHeader_ti40q_115";
const drawerLogo = "_drawerLogo_ti40q_122";
const drawerTitleRow = "_drawerTitleRow_ti40q_129";
const drawerTitle = "_drawerTitle_ti40q_129";
const drawerDisconnect = "_drawerDisconnect_ti40q_141";
const drawerSection = "_drawerSection_ti40q_147";
const timeline = "_timeline_ti40q_155";
const event = "_event_ti40q_161";
const eventRail = "_eventRail_ti40q_166";
const eventDot = "_eventDot_ti40q_173";
const eventDotLatest = "_eventDotLatest_ti40q_182";
const eventDotRecent = "_eventDotRecent_ti40q_186";
const eventLine = "_eventLine_ti40q_190";
const eventBody = "_eventBody_ti40q_196";
const eventBodyLast = "_eventBodyLast_ti40q_200";
const eventText = "_eventText_ti40q_204";
const eventTime = "_eventTime_ti40q_209";
const styles$8 = {
  body: body$3,
  grid,
  tile,
  button,
  buttonConnected,
  logo,
  connectedMark,
  tileName,
  summary: summary$1,
  dialogLogo,
  dialogCopy,
  drawerHeader,
  drawerLogo,
  drawerTitleRow,
  drawerTitle,
  drawerDisconnect,
  drawerSection,
  timeline,
  event,
  eventRail,
  eventDot,
  eventDotLatest,
  eventDotRecent,
  eventLine,
  eventBody,
  eventBodyLast,
  eventText,
  eventTime
};
function ConnectorLogo({ logo: logo2, iconSize = 44, className }) {
  if (!logo2.initials) {
    return /* @__PURE__ */ jsx(PlugIcon, { size: iconSize, className });
  }
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: cx(styles$8.logo, className),
      style: {
        background: logo2.background,
        color: logo2.color,
        fontSize: logo2.fontSize
      },
      "aria-hidden": "true",
      children: logo2.initials
    }
  );
}
function ConnectorManageDrawer({
  connector,
  onClose,
  onDisconnect,
  onAccountChange,
  onAgentChange,
  onLeadFormToggle
}) {
  if (!connector) return null;
  const { account, assignedAgent, leadForms = [], activity = [] } = connector;
  return /* @__PURE__ */ jsxs(
    Drawer,
    {
      open: true,
      onClose,
      label: `Manage ${connector.name}`,
      header: /* @__PURE__ */ jsxs("div", { className: styles$8.drawerHeader, children: [
        /* @__PURE__ */ jsx(ConnectorLogo, { logo: connector.logo, iconSize: 20, className: styles$8.drawerLogo }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("div", { className: styles$8.drawerTitleRow, children: [
            /* @__PURE__ */ jsx("span", { className: styles$8.drawerTitle, children: connector.name }),
            /* @__PURE__ */ jsx(Tag, { children: "Connected" })
          ] }),
          /* @__PURE__ */ jsx(
            TextLink,
            {
              tone: "muted",
              className: styles$8.drawerDisconnect,
              onClick: () => onDisconnect == null ? void 0 : onDisconnect(connector),
              children: "Disconnect"
            }
          )
        ] })
      ] }),
      children: [
        account ? /* @__PURE__ */ jsx(Field, { label: "Ad Account", children: /* @__PURE__ */ jsx(
          Select,
          {
            options: [{ value: account, label: account }],
            value: account,
            onChange: (event2) => onAccountChange == null ? void 0 : onAccountChange(connector, event2.target.value)
          }
        ) }) : null,
        assignedAgent ? /* @__PURE__ */ jsx(Field, { label: "Assigned Agent", children: /* @__PURE__ */ jsx(
          Select,
          {
            options: [{ value: assignedAgent.name, label: assignedAgent.name }],
            value: assignedAgent.name,
            onChange: (event2) => onAgentChange == null ? void 0 : onAgentChange(connector, event2.target.value)
          }
        ) }) : null,
        leadForms.length > 0 ? /* @__PURE__ */ jsxs("div", { className: styles$8.drawerSection, children: [
          /* @__PURE__ */ jsx(SectionLabel, { children: "Lead Forms" }),
          leadForms.map((form2, index) => /* @__PURE__ */ jsx(
            SettingRow,
            {
              density: "compact",
              divider: index === leadForms.length - 1 ? "none" : "bottom",
              title: form2.name,
              description: `${form2.submissions} submissions`,
              control: /* @__PURE__ */ jsx(
                Switch,
                {
                  checked: form2.enabled,
                  "aria-label": form2.name,
                  onChange: (enabled) => onLeadFormToggle == null ? void 0 : onLeadFormToggle(connector, form2, enabled)
                }
              )
            },
            form2.id
          ))
        ] }) : null,
        activity.length > 0 ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(Divider, {}),
          /* @__PURE__ */ jsxs("div", { className: styles$8.drawerSection, children: [
            /* @__PURE__ */ jsx(SectionLabel, { children: "Sync Activity" }),
            /* @__PURE__ */ jsx("ol", { className: styles$8.timeline, children: activity.map((event2, index) => {
              const last = index === activity.length - 1;
              return /* @__PURE__ */ jsxs("li", { className: styles$8.event, children: [
                /* @__PURE__ */ jsxs("div", { className: styles$8.eventRail, "aria-hidden": "true", children: [
                  /* @__PURE__ */ jsx(
                    "span",
                    {
                      className: cx(
                        styles$8.eventDot,
                        event2.tone === "latest" && styles$8.eventDotLatest,
                        event2.tone === "recent" && styles$8.eventDotRecent
                      )
                    }
                  ),
                  last ? null : /* @__PURE__ */ jsx("span", { className: styles$8.eventLine })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: cx(styles$8.eventBody, last && styles$8.eventBodyLast), children: [
                  /* @__PURE__ */ jsx("div", { className: styles$8.eventText, children: event2.description }),
                  /* @__PURE__ */ jsx("div", { className: styles$8.eventTime, children: event2.timestamp })
                ] })
              ] }, event2.id);
            }) })
          ] })
        ] }) : null
      ]
    }
  );
}
const connectorFixtures = [
  {
    id: "facebook-lead-ads",
    name: "Facebook Lead Ads",
    connected: true,
    logo: { initials: "f", background: "#1877F2", color: "#FFFFFF", fontSize: 30 },
    scopeDescription: "Automitra will be able to read new leads and form submissions from your Facebook ad account.",
    account: "Automitra India — 4471 2298",
    assignedAgent: { name: "Arjun Shetty", initials: "AS" },
    leadForms: [
      { id: "demo-request", name: "Demo Request — Bengaluru", submissions: 342, enabled: true },
      { id: "pricing-enquiry", name: "Pricing Enquiry", submissions: 128, enabled: true },
      { id: "webinar-signup", name: "Webinar Signup — July", submissions: 57, enabled: false }
    ],
    activity: [
      { id: "a1", description: "12 new leads captured", timestamp: "12 minutes ago", tone: "latest" },
      { id: "a2", description: "Synced with Facebook", timestamp: "12 minutes ago", tone: "recent" },
      {
        id: "a3",
        description: 'Lead form "Webinar Signup — July" enabled',
        timestamp: "Yesterday, 4:20 pm",
        tone: "stale"
      }
    ]
  },
  {
    id: "hubspot",
    name: "HubSpot",
    connected: false,
    logo: { initials: "Hs", fontSize: 24 },
    scopeDescription: "Automitra will be able to read new leads and contact form submissions from your HubSpot account."
  },
  {
    id: "google-ads",
    name: "Google Ads",
    connected: false,
    logo: { initials: "Ad", fontSize: 26 },
    scopeDescription: "Automitra will be able to read lead form submissions from your Google Ads campaigns."
  },
  {
    id: "linkedin-ads",
    name: "LinkedIn Ads",
    connected: false,
    logo: { initials: "in", fontSize: 26 },
    scopeDescription: "Automitra will be able to read lead gen form submissions from your LinkedIn ad account."
  },
  {
    id: "custom-webhook",
    name: "Custom Webhook",
    connected: true,
    logo: {},
    scopeDescription: "Automitra will accept lead payloads posted to your webhook endpoint."
  }
];
const connectorSyncSummary = "last sync 12 minutes ago";
function ConnectorsPage({
  connectors,
  syncSummary = connectorSyncSummary,
  onConnect,
  onDisconnect,
  onLeadFormToggle
}) {
  const [connecting, setConnecting] = useState();
  const [managing, setManaging] = useState();
  const connectedCount = connectors.filter((connector) => connector.connected).length;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      SettingsPanel,
      {
        title: "Connectors",
        description: "Connect external platforms to automatically capture and call new leads.",
        bodyVariant: "bare",
        bodyClassName: styles$8.body,
        children: [
          /* @__PURE__ */ jsx("div", { className: styles$8.grid, children: connectors.map((connector) => /* @__PURE__ */ jsxs("div", { className: styles$8.tile, children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                className: cx(styles$8.button, connector.connected && styles$8.buttonConnected),
                onClick: () => connector.connected ? setManaging(connector) : setConnecting(connector),
                children: [
                  /* @__PURE__ */ jsx(ConnectorLogo, { logo: connector.logo }),
                  connector.connected ? /* @__PURE__ */ jsx("span", { className: styles$8.connectedMark, children: /* @__PURE__ */ jsx(RefreshIcon, { size: 12, strokeWidth: 2 }) }) : null
                ]
              }
            ),
            /* @__PURE__ */ jsx("span", { className: styles$8.tileName, children: connector.name })
          ] }, connector.id)) }),
          /* @__PURE__ */ jsx("p", { className: styles$8.summary, children: /* @__PURE__ */ jsxs(StatusDot, { tone: connectedCount > 0 ? "on" : "off", children: [
            connectedCount,
            " connected · ",
            syncSummary
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      Modal,
      {
        open: connecting !== void 0,
        onClose: () => setConnecting(void 0),
        width: 360,
        title: `Connect ${(connecting == null ? void 0 : connecting.name) ?? ""}`,
        icon: connecting ? /* @__PURE__ */ jsx(ConnectorLogo, { logo: connecting.logo, iconSize: 20, className: styles$8.dialogLogo }) : void 0,
        footer: /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(Button, { variant: "ghost", onClick: () => setConnecting(void 0), children: "Cancel" }),
          /* @__PURE__ */ jsxs(
            Button,
            {
              onClick: () => {
                if (connecting) onConnect == null ? void 0 : onConnect(connecting);
                setConnecting(void 0);
              },
              children: [
                "Continue to ",
                connecting == null ? void 0 : connecting.name
              ]
            }
          )
        ] }),
        children: /* @__PURE__ */ jsx("p", { className: styles$8.dialogCopy, children: connecting == null ? void 0 : connecting.scopeDescription })
      }
    ),
    /* @__PURE__ */ jsx(
      ConnectorManageDrawer,
      {
        connector: managing,
        onClose: () => setManaging(void 0),
        onDisconnect: (connector) => {
          setManaging(void 0);
          onDisconnect == null ? void 0 : onDisconnect(connector);
        },
        onLeadFormToggle
      }
    )
  ] });
}
const body$2 = "_body_5p07k_1";
const providerRow = "_providerRow_5p07k_11";
const providerName = "_providerName_5p07k_19";
const providerMeta = "_providerMeta_5p07k_25";
const providerKey = "_providerKey_5p07k_34";
const cardActions = "_cardActions_5p07k_40";
const numberList = "_numberList_5p07k_48";
const numberValue$1 = "_numberValue_5p07k_52";
const webhookNote = "_webhookNote_5p07k_60";
const webhookRow = "_webhookRow_5p07k_66";
const webhookInput = "_webhookInput_5p07k_72";
const webhookField = "_webhookField_5p07k_76";
const eventsLabel = "_eventsLabel_5p07k_80";
const events = "_events_5p07k_80";
const eventLabel = "_eventLabel_5p07k_92";
const deliveries = "_deliveries_5p07k_98";
const styles$7 = {
  body: body$2,
  providerRow,
  providerName,
  providerMeta,
  providerKey,
  cardActions,
  numberList,
  numberValue: numberValue$1,
  webhookNote,
  webhookRow,
  webhookInput,
  webhookField,
  eventsLabel,
  events,
  eventLabel,
  deliveries
};
const NUMBER_COLUMNS = "1.4fr 1.4fr 1fr";
const SYNC_LABEL$1 = {
  synced: "Synced",
  syncing: "Syncing…",
  failed: "Sync Failed"
};
const SYNC_TONE = {
  synced: "on",
  syncing: "pending",
  failed: "failed"
};
function IntegrationsPage({
  settings,
  onReconfigureProvider,
  onRevealApiKey,
  onRetrySync,
  onViewAllNumbers,
  onTestWebhook,
  onSaveWebhook,
  onViewDeliveries,
  apiKey
}) {
  const [webhookUrl, setWebhookUrl] = useState(settings.webhookUrl);
  const [events2, setEvents] = useState(settings.events);
  const { agentProvider, numbers } = settings;
  const toggleEvent = (id, enabled) => {
    setEvents(
      (current) => current.map((event2) => event2.id === id ? { ...event2, enabled } : event2)
    );
  };
  return /* @__PURE__ */ jsxs(
    SettingsPanel,
    {
      title: "Integrations",
      description: "Manage the technical providers powering your voice, numbers, and outbound events.",
      bodyVariant: "bare",
      bodyClassName: styles$7.body,
      children: [
        /* @__PURE__ */ jsxs(
          SectionCard,
          {
            padding: "compact",
            title: "Agent Provider",
            description: "Your voice AI platform configuration.",
            children: [
              /* @__PURE__ */ jsxs("div", { className: styles$7.providerRow, children: [
                /* @__PURE__ */ jsx("span", { className: styles$7.providerName, children: agentProvider.name }),
                /* @__PURE__ */ jsx(Tag, { children: agentProvider.status })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: styles$7.providerMeta, children: [
                /* @__PURE__ */ jsxs("div", { className: styles$7.providerKey, children: [
                  /* @__PURE__ */ jsxs("span", { children: [
                    "API Key: ",
                    apiKey ?? agentProvider.maskedApiKey
                  ] }),
                  apiKey === void 0 ? /* @__PURE__ */ jsx(TextLink, { onClick: onRevealApiKey, children: "Reveal" }) : null
                ] }),
                /* @__PURE__ */ jsxs("span", { children: [
                  "Connected since ",
                  agentProvider.connectedSince
                ] })
              ] }),
              /* @__PURE__ */ jsx("div", { className: styles$7.cardActions, children: /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", onClick: onReconfigureProvider, children: "Reconfigure" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          SectionCard,
          {
            padding: "compact",
            title: "Number Provider",
            description: "Numbers synced from your provider account.",
            children: [
              /* @__PURE__ */ jsxs(Table, { columns: NUMBER_COLUMNS, className: styles$7.numberList, children: [
                /* @__PURE__ */ jsx(TableHeader, { columns: ["Number", "Sync Status", "Last Synced"] }),
                numbers.map((number2, index) => /* @__PURE__ */ jsxs(TableRow, { last: index === numbers.length - 1, children: [
                  /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx("span", { className: styles$7.numberValue, children: number2.number }) }),
                  /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(
                    StatusDot,
                    {
                      tone: SYNC_TONE[number2.status],
                      action: number2.status === "failed" ? /* @__PURE__ */ jsx(TextLink, { strong: true, onClick: () => onRetrySync == null ? void 0 : onRetrySync(number2.id), children: "Retry" }) : void 0,
                      children: SYNC_LABEL$1[number2.status]
                    }
                  ) }),
                  /* @__PURE__ */ jsx(TableCell, { children: number2.lastSynced })
                ] }, number2.id))
              ] }),
              /* @__PURE__ */ jsx("div", { className: styles$7.cardActions, children: /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", onClick: onViewAllNumbers, children: "View All Numbers →" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          SectionCard,
          {
            padding: "compact",
            title: "Developer Webhooks",
            description: "Send real-time event data from Automitra to your own systems.",
            children: [
              /* @__PURE__ */ jsx("p", { className: styles$7.webhookNote, children: "For inbound lead capture from platforms like Facebook or HubSpot, use Connectors instead." }),
              /* @__PURE__ */ jsx(Field, { label: "Webhook URL", className: styles$7.webhookField, children: /* @__PURE__ */ jsxs("div", { className: styles$7.webhookRow, children: [
                /* @__PURE__ */ jsx(
                  TextInput,
                  {
                    type: "url",
                    className: styles$7.webhookInput,
                    placeholder: "https://yourapp.com/webhook",
                    value: webhookUrl,
                    onChange: (event2) => setWebhookUrl(event2.target.value)
                  }
                ),
                /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", onClick: () => onTestWebhook == null ? void 0 : onTestWebhook(webhookUrl), children: "Test" })
              ] }) }),
              /* @__PURE__ */ jsx(SectionLabel, { className: styles$7.eventsLabel, children: "Send events for:" }),
              /* @__PURE__ */ jsx("div", { className: styles$7.events, children: events2.map((event2, index) => /* @__PURE__ */ jsx(
                SettingRow,
                {
                  density: "tight",
                  divider: index < 2 ? "bottom" : "none",
                  title: /* @__PURE__ */ jsx("span", { className: styles$7.eventLabel, children: event2.label }),
                  control: /* @__PURE__ */ jsx(
                    Switch,
                    {
                      checked: event2.enabled,
                      "aria-label": event2.label,
                      onChange: (enabled) => toggleEvent(event2.id, enabled)
                    }
                  )
                },
                event2.id
              )) }),
              /* @__PURE__ */ jsx("div", { className: styles$7.cardActions, children: /* @__PURE__ */ jsx(Button, { onClick: () => onSaveWebhook == null ? void 0 : onSaveWebhook(webhookUrl, events2), children: "Save Webhook" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("button", { type: "button", className: styles$7.deliveries, onClick: onViewDeliveries, children: [
          /* @__PURE__ */ jsx(ChevronRightIcon, { size: 14 }),
          "Recent Deliveries (",
          settings.recentDeliveryCount,
          ")"
        ] })
      ]
    }
  );
}
const integrationFixture = {
  agentProvider: {
    name: "Retell AI",
    status: "Active",
    maskedApiKey: "•••• •••• 4f2a",
    connectedSince: "12 Mar 2026"
  },
  numbers: [
    {
      id: "in-80-4718-2200",
      number: "+91 80 4718 2200",
      status: "synced",
      lastSynced: "12 minutes ago"
    },
    { id: "in-98-4500-1182", number: "+91 98 4500 1182", status: "syncing", lastSynced: "Just now" },
    {
      id: "in-22-6109-7744",
      number: "+91 22 6109 7744",
      status: "failed",
      lastSynced: "3 hours ago"
    }
  ],
  webhookUrl: "",
  events: [
    { id: "call-completed", label: "Call Completed", enabled: true },
    { id: "new-lead", label: "New Lead Captured", enabled: true },
    { id: "whatsapp-received", label: "WhatsApp Message Received", enabled: false },
    { id: "agent-status", label: "Agent Status Changed", enabled: false }
  ],
  recentDeliveryCount: 12
};
const notificationFixture = {
  emailMissedCalls: true,
  emailNewLead: true,
  emailLowBalance: true,
  emailComplianceUpdates: false,
  inAppCallNotifications: true,
  smsMissedCalls: true,
  smsPhoneNumber: "",
  dailySummary: true,
  dailySummaryTime: "09:00"
};
const summaryTimeOptions = [
  { value: "07:00", label: "7:00 AM" },
  { value: "08:00", label: "8:00 AM" },
  { value: "09:00", label: "9:00 AM" },
  { value: "10:00", label: "10:00 AM" },
  { value: "18:00", label: "6:00 PM" }
];
const body$1 = "_body_1r9wc_1";
const rows = "_rows_1r9wc_9";
const smsField = "_smsField_1r9wc_15";
const timeRow = "_timeRow_1r9wc_20";
const timeLabel = "_timeLabel_1r9wc_26";
const timeSelect = "_timeSelect_1r9wc_32";
const timeSelectControl = "_timeSelectControl_1r9wc_36";
const styles$6 = {
  body: body$1,
  rows,
  smsField,
  timeRow,
  timeLabel,
  timeSelect,
  timeSelectControl
};
function NotificationsPage({
  preferences,
  timeOptions = summaryTimeOptions,
  onSave,
  onDiscard,
  saving = false
}) {
  const [values, setValues] = useState(preferences);
  const timeSelectId = useId();
  const set = (key, value2) => {
    setValues((current) => ({ ...current, [key]: value2 }));
  };
  const toggle = (key, label2) => /* @__PURE__ */ jsx(
    Switch,
    {
      checked: values[key],
      "aria-label": label2,
      onChange: (checked) => set(key, checked)
    }
  );
  return /* @__PURE__ */ jsxs(
    SettingsPanel,
    {
      title: "Notification Preferences",
      description: "Choose how and when you want to hear from us.",
      bodyVariant: "bare",
      bodyClassName: styles$6.body,
      footer: /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(
          Button,
          {
            variant: "ghost",
            onClick: () => {
              setValues(preferences);
              onDiscard == null ? void 0 : onDiscard();
            },
            children: "Discard"
          }
        ),
        /* @__PURE__ */ jsx(Button, { onClick: () => onSave == null ? void 0 : onSave(values), disabled: saving, children: saving ? "Saving…" : "Save Preferences" })
      ] }),
      children: [
        /* @__PURE__ */ jsx(
          SectionCard,
          {
            padding: "list",
            title: "Email Notifications",
            description: "Sent to your account email address.",
            children: /* @__PURE__ */ jsxs("div", { className: styles$6.rows, children: [
              /* @__PURE__ */ jsx(
                SettingRow,
                {
                  divider: "top",
                  title: "Missed Call Alerts",
                  description: "Get notified by email when a call goes unanswered.",
                  control: toggle("emailMissedCalls", "Missed call alerts")
                }
              ),
              /* @__PURE__ */ jsx(
                SettingRow,
                {
                  divider: "top",
                  title: "New Lead Captured",
                  description: "Get notified when a new lead comes in from any connector.",
                  control: toggle("emailNewLead", "New lead captured")
                }
              ),
              /* @__PURE__ */ jsx(
                SettingRow,
                {
                  divider: "top",
                  title: "Low Wallet Balance",
                  description: "Get notified when your account balance drops below a threshold.",
                  control: toggle("emailLowBalance", "Low wallet balance")
                }
              ),
              /* @__PURE__ */ jsx(
                SettingRow,
                {
                  divider: "top",
                  title: "Compliance Status Updates",
                  description: "Get notified when your compliance submission status changes.",
                  control: toggle("emailComplianceUpdates", "Compliance status updates")
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsx(SectionCard, { padding: "list", title: "Call Alerts", description: "Real-time alerts for call activity.", children: /* @__PURE__ */ jsxs("div", { className: styles$6.rows, children: [
          /* @__PURE__ */ jsx(
            SettingRow,
            {
              divider: "top",
              title: "In-App Call Notifications",
              description: "Show a notification banner when a call starts or ends.",
              control: toggle("inAppCallNotifications", "In-app call notifications")
            }
          ),
          /* @__PURE__ */ jsx(
            SettingRow,
            {
              divider: "top",
              title: "SMS Alerts for Missed Calls",
              description: "Send a text message to your phone for missed calls.",
              control: toggle("smsMissedCalls", "SMS alerts for missed calls"),
              children: values.smsMissedCalls ? /* @__PURE__ */ jsx(Field, { label: "Phone Number", children: /* @__PURE__ */ jsx(
                TextInput,
                {
                  type: "tel",
                  className: styles$6.smsField,
                  placeholder: "Confirm the number to receive SMS alerts",
                  value: values.smsPhoneNumber,
                  onChange: (event2) => set("smsPhoneNumber", event2.target.value)
                }
              ) }) : null
            }
          )
        ] }) }),
        /* @__PURE__ */ jsx(
          SectionCard,
          {
            padding: "list",
            title: "Daily Summary",
            description: "A digest of yesterday's activity, delivered once a day.",
            children: /* @__PURE__ */ jsx("div", { className: styles$6.rows, children: /* @__PURE__ */ jsx(
              SettingRow,
              {
                divider: "top",
                title: "Enable Daily Summary Email",
                description: "Includes calls handled, new leads, and wallet usage.",
                control: toggle("dailySummary", "Daily summary email"),
                children: values.dailySummary ? /* @__PURE__ */ jsxs("div", { className: styles$6.timeRow, children: [
                  /* @__PURE__ */ jsx("label", { className: styles$6.timeLabel, htmlFor: timeSelectId, children: "Send at" }),
                  /* @__PURE__ */ jsx("div", { className: styles$6.timeSelect, children: /* @__PURE__ */ jsx(
                    Select,
                    {
                      id: timeSelectId,
                      className: styles$6.timeSelectControl,
                      options: timeOptions,
                      value: values.dailySummaryTime,
                      onChange: (event2) => set("dailySummaryTime", event2.target.value)
                    }
                  ) })
                ] }) : null
              }
            ) })
          }
        )
      ]
    }
  );
}
const STATUS_LABELS = {
  not_submitted: "Not Submitted",
  rejected: "Rejected",
  approved: "Approved"
};
function StatusIcon({ status: status2 }) {
  switch (status2) {
    case "approved":
      return /* @__PURE__ */ jsx(CheckIcon, { size: 14 });
    case "rejected":
      return /* @__PURE__ */ jsx(XCircleIcon, { size: 14 });
    case "not_submitted":
      return /* @__PURE__ */ jsx(CircleIcon, { size: 14 });
  }
}
function ComplianceStatusPill({ status: status2 }) {
  return /* @__PURE__ */ jsx(StatusPill, { icon: /* @__PURE__ */ jsx(StatusIcon, { status: status2 }), children: STATUS_LABELS[status2] });
}
function ComplianceSummaryGrid({ submission, marginTop = 24 }) {
  const { signatory } = submission;
  return /* @__PURE__ */ jsxs(FieldGrid, { density: "readonly", style: { marginTop }, children: [
    /* @__PURE__ */ jsx(ReadOnlyField, { label: "Business Type", value: submission.businessType }),
    /* @__PURE__ */ jsx(ReadOnlyField, { label: "PAN Number", value: submission.panNumber, mono: true }),
    /* @__PURE__ */ jsx(ReadOnlyField, { label: "Registered Address", value: submission.registeredAddress }),
    /* @__PURE__ */ jsx(
      ReadOnlyField,
      {
        label: "Signatory Name",
        value: `${signatory.name} · ${signatory.designation}`
      }
    )
  ] });
}
const approvedOn = "_approvedOn_17ac7_1";
const documentsSummary = "_documentsSummary_17ac7_7";
const documentsCount = "_documentsCount_17ac7_16";
const actions$2 = "_actions_17ac7_21";
const styles$5 = {
  approvedOn,
  documentsSummary,
  documentsCount,
  actions: actions$2
};
function ComplianceApproved({
  submission,
  onViewDocuments,
  onViewSubmission
}) {
  const documentCount = submission.documents.length;
  return /* @__PURE__ */ jsxs(
    SectionCard,
    {
      title: "Compliance",
      description: "Required for Indian phone numbers before you can purchase or activate them.",
      action: /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(ComplianceStatusPill, { status: "approved" }),
        submission.approvedOn ? /* @__PURE__ */ jsxs("span", { className: styles$5.approvedOn, children: [
          "Approved on ",
          submission.approvedOn
        ] }) : null
      ] }),
      children: [
        /* @__PURE__ */ jsx(ComplianceSummaryGrid, { submission, marginTop: 20 }),
        /* @__PURE__ */ jsxs("div", { className: styles$5.documentsSummary, children: [
          /* @__PURE__ */ jsxs("span", { className: styles$5.documentsCount, children: [
            documentCount,
            " ",
            documentCount === 1 ? "document" : "documents",
            " submitted"
          ] }),
          /* @__PURE__ */ jsx(TextLink, { strong: true, onClick: onViewDocuments, children: "View All →" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: styles$5.actions, children: /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", onClick: onViewSubmission, children: "View Full Submission" }) })
      ]
    }
  );
}
function ComplianceDocumentList({
  documents: documents2,
  onUpload,
  className
}) {
  return /* @__PURE__ */ jsx(Stack, { className, gap: 10, children: documents2.map((document2) => {
    var _a, _b;
    const hasFile = document2.file != null;
    return /* @__PURE__ */ jsx(
      DocumentRow,
      {
        title: document2.name,
        badge: document2.state === "verified" ? /* @__PURE__ */ jsx(Badge, { tone: "muted", children: "Verified" }) : void 0,
        description: hasFile ? `${(_a = document2.file) == null ? void 0 : _a.name} · ${(_b = document2.file) == null ? void 0 : _b.size}` : document2.requirement,
        action: hasFile ? /* @__PURE__ */ jsx(TextLink, { tone: "muted", children: "Replace" }) : /* @__PURE__ */ jsx(
          UploadButton,
          {
            accept: "application/pdf,image/*",
            onSelect: (file) => onUpload == null ? void 0 : onUpload(document2.id, file)
          }
        )
      },
      document2.id
    );
  }) });
}
const fields = "_fields_4awc0_1";
const signatoryFields = "_signatoryFields_4awc0_5";
const documents$1 = "_documents_4awc0_6";
const templateNote = "_templateNote_4awc0_10";
const useCase = "_useCase_4awc0_16";
const actions$1 = "_actions_4awc0_20";
const styles$4 = {
  fields,
  signatoryFields,
  documents: documents$1,
  templateNote,
  useCase,
  actions: actions$1
};
function ComplianceForm({
  values,
  onChange,
  documents: documents2,
  onUpload,
  onSubmit,
  businessTypeOptions: businessTypeOptions2,
  useCaseOptions: useCaseOptions2,
  authorizationTemplateHref = "#",
  submitting = false
}) {
  const handleSubmit = (event2) => {
    event2.preventDefault();
    onSubmit == null ? void 0 : onSubmit(values);
  };
  return /* @__PURE__ */ jsx("form", { onSubmit: handleSubmit, noValidate: true, children: /* @__PURE__ */ jsxs(
    SectionCard,
    {
      title: "Compliance",
      description: "Required for Indian phone numbers before you can purchase or activate them.",
      action: /* @__PURE__ */ jsx(ComplianceStatusPill, { status: "not_submitted" }),
      children: [
        /* @__PURE__ */ jsxs(FieldGrid, { className: styles$4.fields, children: [
          /* @__PURE__ */ jsx(Field, { label: "Business Type", children: /* @__PURE__ */ jsx(
            Select,
            {
              placeholder: "Select business type",
              options: businessTypeOptions2,
              value: values.businessType,
              onChange: (event2) => onChange("businessType", event2.target.value)
            }
          ) }),
          /* @__PURE__ */ jsx(Field, { label: "PAN Number", children: /* @__PURE__ */ jsx(
            TextInput,
            {
              mono: true,
              placeholder: "ABCDE1234F",
              autoComplete: "off",
              spellCheck: false,
              maxLength: 10,
              value: values.panNumber,
              onChange: (event2) => onChange("panNumber", event2.target.value.toUpperCase())
            }
          ) }),
          /* @__PURE__ */ jsx(FieldGridSpan, { children: /* @__PURE__ */ jsx(Field, { label: "Registered Business Address", children: /* @__PURE__ */ jsx(
            TextInput,
            {
              placeholder: "Street, City, State, PIN Code",
              autoComplete: "street-address",
              value: values.registeredAddress,
              onChange: (event2) => onChange("registeredAddress", event2.target.value)
            }
          ) }) })
        ] }),
        /* @__PURE__ */ jsx(Divider, { spacing: "section" }),
        /* @__PURE__ */ jsx(SectionLabel, { children: "Authorized Signatory" }),
        /* @__PURE__ */ jsxs(FieldGrid, { className: styles$4.signatoryFields, children: [
          /* @__PURE__ */ jsx(Field, { label: "Signatory Name", children: /* @__PURE__ */ jsx(
            TextInput,
            {
              placeholder: "Full name as per PAN",
              autoComplete: "name",
              value: values.signatoryName,
              onChange: (event2) => onChange("signatoryName", event2.target.value)
            }
          ) }),
          /* @__PURE__ */ jsx(Field, { label: "Designation", children: /* @__PURE__ */ jsx(
            TextInput,
            {
              placeholder: "e.g. Director, Founder",
              value: values.designation,
              onChange: (event2) => onChange("designation", event2.target.value)
            }
          ) }),
          /* @__PURE__ */ jsx(Field, { label: "Signatory Email", children: /* @__PURE__ */ jsx(
            TextInput,
            {
              type: "email",
              placeholder: "signatory@company.com",
              autoComplete: "email",
              value: values.signatoryEmail,
              onChange: (event2) => onChange("signatoryEmail", event2.target.value)
            }
          ) }),
          /* @__PURE__ */ jsx(Field, { label: "Signatory Phone", children: /* @__PURE__ */ jsx(
            TextInput,
            {
              type: "tel",
              placeholder: "+91 00000 00000",
              autoComplete: "tel",
              value: values.signatoryPhone,
              onChange: (event2) => onChange("signatoryPhone", event2.target.value)
            }
          ) })
        ] }),
        /* @__PURE__ */ jsx(Divider, { spacing: "section" }),
        /* @__PURE__ */ jsx(SectionLabel, { children: "Documents" }),
        /* @__PURE__ */ jsx(
          ComplianceDocumentList,
          {
            className: styles$4.documents,
            documents: documents2,
            onUpload
          }
        ),
        /* @__PURE__ */ jsxs("p", { className: styles$4.templateNote, children: [
          "Download the",
          " ",
          /* @__PURE__ */ jsx(TextLink, { href: authorizationTemplateHref, children: "Letter of Authorization template" }),
          " to fill and sign."
        ] }),
        /* @__PURE__ */ jsx(Divider, { spacing: "section" }),
        /* @__PURE__ */ jsx(Field, { label: "Use Case", className: styles$4.useCase, children: /* @__PURE__ */ jsx(
          Select,
          {
            placeholder: "Select primary use case",
            options: useCaseOptions2,
            value: values.useCase,
            onChange: (event2) => onChange("useCase", event2.target.value)
          }
        ) }),
        /* @__PURE__ */ jsx("div", { className: styles$4.actions, children: /* @__PURE__ */ jsx(Button, { type: "submit", disabled: submitting, children: submitting ? "Submitting…" : "Submit for Review" }) })
      ]
    }
  ) });
}
const callout = "_callout_s82cx_1";
const documents = "_documents_s82cx_5";
const actions = "_actions_s82cx_9";
const styles$3 = {
  callout,
  documents,
  actions
};
function ComplianceRejected({
  submission,
  onUpload,
  onResubmit,
  submitting = false
}) {
  const blocking = submission.documents.filter(
    (document2) => document2.state === "needs_replacement" || document2.state === "missing"
  );
  const settledCount = submission.documents.length - blocking.length;
  return /* @__PURE__ */ jsxs(
    SectionCard,
    {
      title: "Compliance",
      description: "Required for Indian phone numbers before you can purchase or activate them.",
      action: /* @__PURE__ */ jsx(ComplianceStatusPill, { status: "rejected" }),
      children: [
        submission.rejection ? /* @__PURE__ */ jsx(
          Callout,
          {
            className: styles$3.callout,
            icon: /* @__PURE__ */ jsx(AlertTriangleIcon, { size: 18 }),
            title: "Submission rejected",
            meta: `Rejected on ${submission.rejection.decidedOn} · Reviewed by ${submission.rejection.reviewedBy}`,
            children: submission.rejection.reason
          }
        ) : null,
        /* @__PURE__ */ jsx(ComplianceSummaryGrid, { submission }),
        /* @__PURE__ */ jsx(Divider, { spacing: "section" }),
        /* @__PURE__ */ jsx(SectionLabel, { children: "Documents" }),
        /* @__PURE__ */ jsxs(Stack, { className: styles$3.documents, gap: 10, children: [
          blocking.map((document2) => /* @__PURE__ */ jsx(
            BlockingDocumentRow,
            {
              document: document2,
              onUpload: (file) => onUpload == null ? void 0 : onUpload(document2.id, file)
            },
            document2.id
          )),
          settledCount > 0 ? /* @__PURE__ */ jsxs(InlineNote, { icon: /* @__PURE__ */ jsx(CheckIcon, { size: 14 }), children: [
            settledCount,
            " other ",
            settledCount === 1 ? "document" : "documents",
            " already verified — no changes needed."
          ] }) : null
        ] }),
        /* @__PURE__ */ jsx("div", { className: styles$3.actions, children: /* @__PURE__ */ jsx(Button, { onClick: onResubmit, disabled: submitting, children: submitting ? "Submitting…" : "Resubmit for Review" }) })
      ]
    }
  );
}
function BlockingDocumentRow({
  document: document2,
  onUpload
}) {
  return /* @__PURE__ */ jsx(
    DocumentRow,
    {
      emphasis: true,
      title: document2.name,
      badge: /* @__PURE__ */ jsx(Badge, { children: document2.state === "needs_replacement" ? "Needs replacement" : "Required" }),
      description: document2.requirement,
      action: /* @__PURE__ */ jsx(UploadButton, { tone: "strong", accept: "application/pdf,image/*", onSelect: onUpload })
    }
  );
}
const emptyComplianceForm = {
  businessType: "",
  panNumber: "",
  registeredAddress: "",
  signatoryName: "",
  designation: "",
  signatoryEmail: "",
  signatoryPhone: "",
  useCase: ""
};
function useComplianceForm(initialValues = {}) {
  const initial = useRef({ ...emptyComplianceForm, ...initialValues });
  const [values, setValues] = useState(initial.current);
  const change = useCallback((key, value2) => {
    setValues((current) => ({ ...current, [key]: value2 }));
  }, []);
  const reset = useCallback(() => {
    setValues(initial.current);
  }, []);
  return { values, change, reset, setValues };
}
function CompliancePage({
  submission,
  businessTypeOptions: businessTypeOptions2,
  useCaseOptions: useCaseOptions2,
  onUpload,
  onSubmit,
  onResubmit,
  onViewDocuments,
  onViewSubmission,
  authorizationTemplateHref,
  submitting = false
}) {
  const form2 = useComplianceForm();
  return /* @__PURE__ */ jsx(
    SettingsPanel,
    {
      title: "Numbers",
      description: "Manage compliance and the phone numbers connected to your account.",
      children: submission.status === "approved" ? /* @__PURE__ */ jsx(
        ComplianceApproved,
        {
          submission,
          onViewDocuments,
          onViewSubmission
        }
      ) : submission.status === "rejected" ? /* @__PURE__ */ jsx(
        ComplianceRejected,
        {
          submission,
          onUpload,
          onResubmit,
          submitting
        }
      ) : /* @__PURE__ */ jsx(
        ComplianceForm,
        {
          values: form2.values,
          onChange: form2.change,
          documents: submission.documents,
          onUpload,
          onSubmit,
          businessTypeOptions: businessTypeOptions2,
          useCaseOptions: useCaseOptions2,
          authorizationTemplateHref,
          submitting
        }
      )
    }
  );
}
const businessTypeOptions = [
  { value: "private-limited", label: "Private Limited" },
  { value: "public-limited", label: "Public Limited" },
  { value: "llp", label: "Limited Liability Partnership" },
  { value: "partnership", label: "Partnership" },
  { value: "proprietorship", label: "Sole Proprietorship" }
];
const useCaseOptions = [
  { value: "sales-outreach", label: "Sales outreach" },
  { value: "customer-support", label: "Customer support" },
  { value: "appointment-reminders", label: "Appointment reminders" },
  { value: "collections", label: "Collections and renewals" }
];
const BLANK_DOCUMENTS = [
  {
    id: "incorporation-certificate",
    name: "Certificate of Incorporation",
    requirement: "PDF or image, max 10MB",
    state: "uploaded",
    file: { name: "incorporation-certificate.pdf", size: "1.2 MB" }
  },
  {
    id: "proof-of-address",
    name: "Proof of Address",
    requirement: "PDF or image, max 10MB",
    state: "missing"
  },
  {
    id: "signatory-id",
    name: "Signatory ID Proof (PAN/Aadhaar)",
    requirement: "PDF or image, max 10MB",
    state: "missing"
  },
  {
    id: "letter-of-authorization",
    name: "Letter of Authorization",
    requirement: "Signed and stamped, PDF or image, max 10MB",
    state: "missing"
  }
];
const SUBMITTED_DOCUMENTS = BLANK_DOCUMENTS.map((document2) => ({
  ...document2,
  state: "verified",
  file: document2.file ?? { name: `${document2.id}.pdf`, size: "1.0 MB" }
}));
const BASE_RECORD = {
  businessType: "Private Limited",
  panNumber: "AAJCA9012K",
  registeredAddress: "14th Floor, Prestige Tower, Bengaluru 560001",
  signatory: {
    name: "Rhea Menon",
    designation: "Director",
    email: "rhea.menon@automitra.ai",
    phone: "+91 80 4718 2200"
  }
};
const complianceFixtures = {
  not_submitted: {
    ...BASE_RECORD,
    status: "not_submitted",
    businessType: "",
    panNumber: "",
    registeredAddress: "",
    signatory: { name: "", designation: "", email: "", phone: "" },
    documents: BLANK_DOCUMENTS
  },
  rejected: {
    ...BASE_RECORD,
    status: "rejected",
    documents: SUBMITTED_DOCUMENTS.map(
      (document2) => document2.id === "proof-of-address" ? {
        ...document2,
        state: "needs_replacement",
        requirement: "Dated within the last 3 months · PDF or image, max 10MB",
        file: void 0
      } : document2
    ),
    rejection: {
      reason: "The uploaded Proof of Address does not match the registered business address on file. Please re-upload a document dated within the last 3 months.",
      decidedOn: "22 Jul 2026",
      reviewedBy: "Compliance Team"
    }
  },
  approved: {
    ...BASE_RECORD,
    status: "approved",
    documents: SUBMITTED_DOCUMENTS,
    approvedOn: "14 Jul 2026"
  }
};
const phoneNumberFixtures = [
  {
    id: "in-80-4718-2200",
    countryCode: "IN",
    number: "+91 80 4718 2200",
    capability: "voice-whatsapp",
    syncStatus: "synced",
    assignedTo: "Rhea Menon"
  },
  {
    id: "in-98-4500-1182",
    countryCode: "IN",
    number: "+91 98 4500 1182",
    capability: "voice-whatsapp",
    syncStatus: "syncing",
    assignedTo: "Arjun Shetty"
  },
  {
    id: "in-22-6109-7744",
    countryCode: "IN",
    number: "+91 22 6109 7744",
    capability: "voice",
    syncStatus: "synced"
  },
  {
    id: "us-415-555-0142",
    countryCode: "US",
    number: "+1 (415) 555-0142",
    capability: "voice",
    syncStatus: "synced",
    assignedTo: "Priya Nair"
  }
];
const complianceSummaryFixture = {
  documentCount: 4,
  approvedOn: "14 Jul 2026"
};
const availableNumberFixtures = [
  {
    id: "in-80-4718-5501",
    number: "+91 80 4718 5501",
    capability: "voice-whatsapp",
    price: "₹500/month"
  },
  { id: "in-80-4718-5620", number: "+91 80 4718 5620", capability: "voice", price: "₹350/month" },
  {
    id: "in-22-6109-8830",
    number: "+91 22 6109 8830",
    capability: "voice-whatsapp",
    price: "₹500/month"
  },
  { id: "in-44-4032-1177", number: "+91 44 4032 1177", capability: "voice", price: "₹350/month" }
];
const countryOptions = [
  { value: "IN", label: "India" },
  { value: "US", label: "United States" },
  { value: "GB", label: "United Kingdom" },
  { value: "AE", label: "United Arab Emirates" }
];
const body = "_body_s7nvp_6";
const summary = "_summary_s7nvp_15";
const summaryText = "_summaryText_s7nvp_22";
const list$1 = "_list_s7nvp_27";
const number = "_number_s7nvp_36";
const numberValue = "_numberValue_s7nvp_43";
const unassigned = "_unassigned_s7nvp_49";
const availableGroup = "_availableGroup_s7nvp_58";
const search = "_search_s7nvp_65";
const searchIcon = "_searchIcon_s7nvp_76";
const searchInput = "_searchInput_s7nvp_81";
const availableList = "_availableList_s7nvp_99";
const availableRow = "_availableRow_s7nvp_106";
const availableRowSelected = "_availableRowSelected_s7nvp_125";
const availableRowLast = "_availableRowLast_s7nvp_130";
const availableNumber = "_availableNumber_s7nvp_134";
const availablePrice = "_availablePrice_s7nvp_140";
const availableEmpty = "_availableEmpty_s7nvp_146";
const styles$2 = {
  body,
  summary,
  summaryText,
  list: list$1,
  number,
  numberValue,
  unassigned,
  availableGroup,
  search,
  searchIcon,
  searchInput,
  availableList,
  availableRow,
  availableRowSelected,
  availableRowLast,
  availableNumber,
  availablePrice,
  availableEmpty
};
function BuyNumberDialog({
  open,
  onClose,
  onBuy,
  available = availableNumberFixtures,
  countries = countryOptions,
  buying = false
}) {
  var _a, _b;
  const [country2, setCountry] = useState(((_a = countries[0]) == null ? void 0 : _a.value) ?? "");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState((_b = available[0]) == null ? void 0 : _b.id);
  const matches = available.filter(
    (number2) => number2.number.toLowerCase().includes(query.trim().toLowerCase())
  );
  const selected2 = available.find((number2) => number2.id === selectedId);
  return /* @__PURE__ */ jsxs(
    Modal,
    {
      open,
      onClose,
      title: "Buy a Phone Number",
      width: 500,
      footer: /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(Button, { variant: "ghost", onClick: onClose, children: "Cancel" }),
        /* @__PURE__ */ jsx(
          Button,
          {
            onClick: () => selected2 && (onBuy == null ? void 0 : onBuy(selected2)),
            disabled: buying || selected2 === void 0,
            children: buying ? "Buying…" : "Buy Number"
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ jsx(Field, { label: "Country", children: /* @__PURE__ */ jsx(
          Select,
          {
            options: countries,
            value: country2,
            onChange: (event2) => setCountry(event2.target.value)
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: styles$2.availableGroup, children: [
          /* @__PURE__ */ jsx(Field, { label: "Available numbers", children: /* @__PURE__ */ jsxs("div", { className: styles$2.search, children: [
            /* @__PURE__ */ jsx(SearchIcon, { size: 14, className: styles$2.searchIcon }),
            /* @__PURE__ */ jsx(
              "input",
              {
                className: styles$2.searchInput,
                type: "search",
                placeholder: "Search by city or prefix",
                value: query,
                onChange: (event2) => setQuery(event2.target.value)
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxs("div", { className: styles$2.availableList, role: "radiogroup", "aria-label": "Available numbers", children: [
            matches.map((number2, index) => /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": number2.id === selectedId,
                className: cx(
                  styles$2.availableRow,
                  number2.id === selectedId && styles$2.availableRowSelected,
                  index === matches.length - 1 && styles$2.availableRowLast
                ),
                onClick: () => setSelectedId(number2.id),
                children: [
                  /* @__PURE__ */ jsx("span", { className: styles$2.availableNumber, children: number2.number }),
                  /* @__PURE__ */ jsx(Tag, { tone: number2.id === selectedId ? "outline" : "default", children: number2.capability === "voice-whatsapp" ? "Voice + WhatsApp" : "Voice" }),
                  /* @__PURE__ */ jsx("span", { className: styles$2.availablePrice, children: number2.price })
                ]
              },
              number2.id
            )),
            matches.length === 0 ? /* @__PURE__ */ jsxs("p", { className: styles$2.availableEmpty, children: [
              "No numbers match “",
              query,
              "”."
            ] }) : null
          ] })
        ] })
      ]
    }
  );
}
const COLUMNS$1 = "1.5fr 1.1fr 1.2fr 1fr 1.1fr 56px";
const SYNC_LABEL = {
  synced: "Synced",
  syncing: "Syncing…",
  failed: "Sync Failed"
};
function PhoneNumbersPage({
  numbers,
  complianceApproved,
  complianceSummary,
  available,
  countries,
  onBuyNumber,
  onGoToCompliance,
  onViewSubmission,
  onReassign,
  onViewBilling,
  onReleaseNumber,
  buying = false
}) {
  const [buyOpen, setBuyOpen] = useState(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      SettingsPanel,
      {
        title: "Numbers",
        description: "Manage compliance and the phone numbers connected to your account.",
        bodyVariant: "bare",
        bodyClassName: styles$2.body,
        children: [
          complianceSummary ? /* @__PURE__ */ jsx(SectionCard, { children: /* @__PURE__ */ jsxs("div", { className: styles$2.summary, children: [
            /* @__PURE__ */ jsxs("span", { className: styles$2.summaryText, children: [
              complianceSummary.documentCount,
              " documents submitted · Approved on",
              " ",
              complianceSummary.approvedOn
            ] }),
            /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", onClick: onViewSubmission, children: "View Submission" })
          ] }) }) : null,
          /* @__PURE__ */ jsx(
            SectionCard,
            {
              fill: true,
              title: "Phone Numbers",
              description: "Numbers connected to your account.",
              action: /* @__PURE__ */ jsx(Button, { onClick: () => setBuyOpen(true), disabled: !complianceApproved, children: "+ Buy Number" }),
              children: !complianceApproved ? /* @__PURE__ */ jsx(
                EmptyState,
                {
                  icon: /* @__PURE__ */ jsx(LockIcon, { size: 20 }),
                  title: "Complete compliance to buy numbers",
                  description: "Indian phone numbers require an approved compliance submission before purchase.",
                  action: /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", onClick: onGoToCompliance, children: "Go to Compliance →" })
                }
              ) : numbers.length === 0 ? /* @__PURE__ */ jsx(
                EmptyState,
                {
                  icon: /* @__PURE__ */ jsx(DeviceIcon, { size: 20 }),
                  title: "No numbers yet",
                  description: "Buy your first number to start making and receiving calls.",
                  action: /* @__PURE__ */ jsx(Button, { onClick: () => setBuyOpen(true), children: "+ Buy Number" })
                }
              ) : /* @__PURE__ */ jsxs("div", { className: styles$2.list, children: [
                /* @__PURE__ */ jsxs(Table, { columns: COLUMNS$1, children: [
                  /* @__PURE__ */ jsx(
                    TableHeader,
                    {
                      columns: [
                        "Number",
                        "Type",
                        "WhatsApp Status",
                        "Provider Sync",
                        "Assigned To",
                        "Actions"
                      ]
                    }
                  ),
                  numbers.map((number2, index) => {
                    const whatsapp = number2.capability === "voice-whatsapp";
                    const last = index === numbers.length - 1;
                    return /* @__PURE__ */ jsxs(TableRow, { last, children: [
                      /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("div", { className: styles$2.number, children: [
                        /* @__PURE__ */ jsx(CountryTag, { children: number2.countryCode }),
                        /* @__PURE__ */ jsx("span", { className: styles$2.numberValue, children: number2.number })
                      ] }) }),
                      /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Tag, { children: whatsapp ? "Voice + WhatsApp" : "Voice" }) }),
                      /* @__PURE__ */ jsx(TableCell, { children: whatsapp ? /* @__PURE__ */ jsx(Tag, { icon: /* @__PURE__ */ jsx(CheckIcon, { size: 12 }), children: "WhatsApp Ready" }) : /* @__PURE__ */ jsx(Tag, { tone: "quiet", icon: /* @__PURE__ */ jsx(MinusIcon, { size: 12 }), children: "Voice Only" }) }),
                      /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(StatusDot, { tone: number2.syncStatus === "synced" ? "on" : "pending", children: SYNC_LABEL[number2.syncStatus] }) }),
                      /* @__PURE__ */ jsx(TableCell, { children: number2.assignedTo ?? /* @__PURE__ */ jsxs("span", { className: styles$2.unassigned, children: [
                        /* @__PURE__ */ jsx(DashedCircleIcon, { size: 14 }),
                        "Unassigned"
                      ] }) }),
                      /* @__PURE__ */ jsx(TableCell, { align: "end", children: /* @__PURE__ */ jsx(
                        RowMenu,
                        {
                          label: `Actions for ${number2.number}`,
                          placement: last ? "up" : "down",
                          items: [
                            {
                              id: "reassign",
                              label: "Reassign",
                              onSelect: () => onReassign == null ? void 0 : onReassign(number2)
                            },
                            {
                              id: "billing",
                              label: "View Billing",
                              onSelect: () => onViewBilling == null ? void 0 : onViewBilling(number2)
                            },
                            {
                              id: "release",
                              label: "Release Number",
                              strong: true,
                              onSelect: () => onReleaseNumber == null ? void 0 : onReleaseNumber(number2)
                            }
                          ]
                        }
                      ) })
                    ] }, number2.id);
                  })
                ] }),
                /* @__PURE__ */ jsxs(TableCaption, { children: [
                  numbers.length,
                  " ",
                  numbers.length === 1 ? "number" : "numbers"
                ] })
              ] })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      BuyNumberDialog,
      {
        open: buyOpen,
        onClose: () => setBuyOpen(false),
        onBuy: (number2) => {
          setBuyOpen(false);
          onBuyNumber == null ? void 0 : onBuyNumber(number2);
        },
        available,
        countries,
        buying
      }
    )
  ] });
}
const memberFixtures = [
  {
    id: "rhea-menon",
    name: "Rhea Menon",
    email: "rhea.menon@automitra.ai",
    initials: "RM",
    role: "Admin",
    status: "active",
    lastActive: "2 hours ago"
  },
  {
    id: "arjun-shetty",
    name: "Arjun Shetty",
    email: "arjun.shetty@automitra.ai",
    initials: "AS",
    role: "Member",
    status: "active",
    lastActive: "5 hours ago"
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    email: "priya.nair@automitra.ai",
    initials: "PN",
    role: "Member",
    status: "active",
    lastActive: "Yesterday"
  },
  {
    id: "daniel-okoye",
    name: "Daniel Okoye",
    email: "daniel.okoye@automitra.ai",
    initials: "DO",
    role: "Viewer",
    status: "invited",
    lastActive: "Never"
  },
  {
    id: "meera-iyer",
    name: "Meera Iyer",
    email: "meera.iyer@automitra.ai",
    initials: "MI",
    role: "Member",
    status: "invited",
    lastActive: "Never"
  },
  {
    id: "sam-whitfield",
    name: "Sam Whitfield",
    email: "sam.whitfield@automitra.ai",
    initials: "SW",
    role: "Viewer",
    status: "deactivated",
    lastActive: "3 weeks ago"
  }
];
const permissionOptions = [
  { id: "make-calls", label: "Make calls" },
  { id: "view-call-logs", label: "View call logs" },
  { id: "manage-numbers", label: "Manage numbers" },
  { id: "edit-crm-sync", label: "Edit CRM sync" },
  { id: "invite-members", label: "Invite members" },
  { id: "view-analytics", label: "View analytics" },
  { id: "view-billing", label: "View billing" },
  { id: "manage-billing", label: "Manage billing & plan" }
];
const roleOptions = [
  { value: "Admin", label: "Admin" },
  { value: "Member", label: "Member" },
  { value: "Viewer", label: "Viewer" }
];
const defaultInviteValues = {
  email: "",
  title: "",
  role: "Member",
  permissions: ["make-calls", "view-call-logs", "edit-crm-sync"]
};
const list = "_list_tmnaf_1";
const member = "_member_tmnaf_8";
const memberInvited = "_memberInvited_tmnaf_16";
const memberAvatar = "_memberAvatar_tmnaf_20";
const memberAvatarInvited = "_memberAvatarInvited_tmnaf_24";
const memberAvatarDeactivated = "_memberAvatarDeactivated_tmnaf_31";
const memberBody = "_memberBody_tmnaf_36";
const memberName = "_memberName_tmnaf_40";
const memberNameMuted = "_memberNameMuted_tmnaf_46";
const memberEmail = "_memberEmail_tmnaf_50";
const memberEmailMuted = "_memberEmailMuted_tmnaf_56";
const permissionGroup = "_permissionGroup_tmnaf_62";
const permissionLegend = "_permissionLegend_tmnaf_71";
const permissions = "_permissions_tmnaf_78";
const permissionHint = "_permissionHint_tmnaf_84";
const styles$1 = {
  list,
  member,
  memberInvited,
  memberAvatar,
  memberAvatarInvited,
  memberAvatarDeactivated,
  memberBody,
  memberName,
  memberNameMuted,
  memberEmail,
  memberEmailMuted,
  permissionGroup,
  permissionLegend,
  permissions,
  permissionHint
};
function InviteMemberDialog({
  open,
  onClose,
  onInvite,
  permissions: permissions2 = permissionOptions,
  roles = roleOptions,
  initialValues = defaultInviteValues,
  sending = false
}) {
  const [values, setValues] = useState(initialValues);
  const togglePermission = (id, granted) => {
    setValues((current) => ({
      ...current,
      permissions: granted ? [...current.permissions, id] : current.permissions.filter((permissionId) => permissionId !== id)
    }));
  };
  return /* @__PURE__ */ jsx(
    Modal,
    {
      open,
      onClose,
      title: "Invite a Team Member",
      footer: /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(Button, { variant: "ghost", onClick: onClose, children: "Cancel" }),
        /* @__PURE__ */ jsx(Button, { onClick: () => onInvite == null ? void 0 : onInvite(values), disabled: sending, children: sending ? "Sending…" : "Send Invite" })
      ] }),
      children: /* @__PURE__ */ jsxs(Stack, { gap: 18, children: [
        /* @__PURE__ */ jsx(Field, { label: "Email Address", children: /* @__PURE__ */ jsx(
          TextInput,
          {
            type: "email",
            placeholder: "colleague@company.com",
            value: values.email,
            onChange: (event2) => setValues((current) => ({ ...current, email: event2.target.value }))
          }
        ) }),
        /* @__PURE__ */ jsx(Field, { label: "Title", children: /* @__PURE__ */ jsx(
          TextInput,
          {
            placeholder: "Lead Manager",
            value: values.title,
            onChange: (event2) => setValues((current) => ({ ...current, title: event2.target.value }))
          }
        ) }),
        /* @__PURE__ */ jsx(Field, { label: "Role", hint: "They'll receive an email invite to join your organization.", children: /* @__PURE__ */ jsx(
          Select,
          {
            options: roles,
            value: values.role,
            onChange: (event2) => setValues((current) => ({ ...current, role: event2.target.value }))
          }
        ) }),
        /* @__PURE__ */ jsxs("fieldset", { className: styles$1.permissionGroup, children: [
          /* @__PURE__ */ jsx("legend", { className: styles$1.permissionLegend, children: "Permissions" }),
          /* @__PURE__ */ jsx("div", { className: styles$1.permissions, children: permissions2.map((permission) => /* @__PURE__ */ jsx(
            Chip,
            {
              selected: values.permissions.includes(permission.id),
              onToggle: (granted) => togglePermission(permission.id, granted),
              children: permission.label
            },
            permission.id
          )) }),
          /* @__PURE__ */ jsx("p", { className: styles$1.permissionHint, children: "Tap a capsule to grant or revoke. Permissions can be changed any time from the member's row." })
        ] })
      ] })
    }
  );
}
const STATUS_LABEL = {
  active: "Active",
  invited: "Invited",
  deactivated: "Deactivated"
};
const STATUS_TONE = {
  active: "on",
  invited: "pending",
  deactivated: "off"
};
function MemberRow({
  member: member2,
  last = false,
  onChangeRole,
  onResendInvite,
  onRemove
}) {
  const invited = member2.status === "invited";
  const deactivated = member2.status === "deactivated";
  return /* @__PURE__ */ jsxs(TableRow, { last, children: [
    /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("div", { className: cx(styles$1.member, invited && styles$1.memberInvited), children: [
      /* @__PURE__ */ jsx(
        Avatar,
        {
          initials: member2.initials,
          size: 34,
          fontSize: 12,
          className: cx(
            styles$1.memberAvatar,
            invited && styles$1.memberAvatarInvited,
            deactivated && styles$1.memberAvatarDeactivated
          )
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: styles$1.memberBody, children: [
        /* @__PURE__ */ jsx("div", { className: cx(styles$1.memberName, deactivated && styles$1.memberNameMuted), children: member2.name }),
        /* @__PURE__ */ jsx("div", { className: cx(styles$1.memberEmail, deactivated && styles$1.memberEmailMuted), children: member2.email })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Tag, { children: member2.role }) }),
    /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(StatusDot, { tone: STATUS_TONE[member2.status], children: STATUS_LABEL[member2.status] }) }),
    /* @__PURE__ */ jsx(TableCell, { children: member2.lastActive }),
    /* @__PURE__ */ jsx(TableCell, { align: "end", children: /* @__PURE__ */ jsx(
      RowMenu,
      {
        label: `Actions for ${member2.name}`,
        placement: last ? "up" : "down",
        items: [
          { id: "change-role", label: "Change Role", onSelect: () => onChangeRole == null ? void 0 : onChangeRole(member2) },
          ...invited ? [
            {
              id: "resend",
              label: "Resend Invite",
              onSelect: () => onResendInvite == null ? void 0 : onResendInvite(member2)
            }
          ] : [],
          {
            id: "remove",
            label: "Remove Member",
            strong: true,
            onSelect: () => onRemove == null ? void 0 : onRemove(member2)
          }
        ]
      }
    ) })
  ] });
}
const COLUMNS = "2.4fr 1fr 1fr 1fr 56px";
function OrganizationPage({
  members,
  onInvite,
  onChangeRole,
  onResendInvite,
  onRemoveMember,
  inviting = false
}) {
  const [inviteOpen, setInviteOpen] = useState(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      SettingsPanel,
      {
        title: "Organization",
        description: "Manage the people who have access to your Automitra account.",
        bodyVariant: "bare",
        bodyClassName: styles$1.list,
        action: /* @__PURE__ */ jsx(Button, { onClick: () => setInviteOpen(true), children: "+ Invite Member" }),
        children: [
          /* @__PURE__ */ jsxs(Table, { columns: COLUMNS, children: [
            /* @__PURE__ */ jsx(TableHeader, { columns: ["Member", "Role", "Status", "Last Active", "Actions"] }),
            members.map((member2, index) => /* @__PURE__ */ jsx(
              MemberRow,
              {
                member: member2,
                last: index === members.length - 1,
                onChangeRole,
                onResendInvite,
                onRemove: onRemoveMember
              },
              member2.id
            ))
          ] }),
          /* @__PURE__ */ jsxs(TableCaption, { children: [
            members.length,
            " ",
            members.length === 1 ? "member" : "members"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      InviteMemberDialog,
      {
        open: inviteOpen,
        onClose: () => setInviteOpen(false),
        onInvite: (values) => {
          setInviteOpen(false);
          onInvite == null ? void 0 : onInvite(values);
        },
        sending: inviting
      }
    )
  ] });
}
function toProfileFormValues(profile) {
  return {
    firstName: profile.personal.firstName,
    lastName: profile.personal.lastName,
    email: profile.personal.email,
    cin: profile.company.cin,
    gstNumber: profile.company.gstNumber,
    gstCertificateUrl: profile.company.gstCertificateUrl,
    companyName: profile.branding.companyName,
    whatsappSenderNumber: profile.branding.whatsappSenderNumber,
    brandColor: profile.branding.brandColor,
    twoFactorEnabled: profile.security.twoFactorEnabled
  };
}
function useProfileForm(profile) {
  const initial = useRef(toProfileFormValues(profile));
  const [values, setValues] = useState(initial.current);
  const change = useCallback(
    (key, value2) => {
      setValues((current) => ({ ...current, [key]: value2 }));
    },
    []
  );
  const reset = useCallback(() => {
    setValues(initial.current);
  }, []);
  return { values, change, reset, setValues };
}
function useSectionSpy({
  ids,
  activeId,
  onActiveChange
}) {
  const containerRef = useRef(null);
  const sectionRefs = useRef(/* @__PURE__ */ new Map());
  const reportedRef = useRef(activeId);
  const registerSection = useCallback(
    (id) => (node) => {
      if (node) sectionRefs.current.set(id, node);
      else sectionRefs.current.delete(id);
    },
    []
  );
  const handleScroll = useCallback(
    (event2) => {
      const container2 = event2.currentTarget;
      const threshold = container2.scrollTop + 32;
      let next = ids[0];
      ids.forEach((id) => {
        const node = sectionRefs.current.get(id);
        if (node && node.offsetTop - container2.offsetTop <= threshold) next = id;
      });
      if (container2.scrollTop >= container2.scrollHeight - container2.clientHeight - 4) {
        next = ids[ids.length - 1];
      }
      if (next !== reportedRef.current) {
        reportedRef.current = next;
        onActiveChange == null ? void 0 : onActiveChange(next);
      }
    },
    [ids, onActiveChange]
  );
  useEffect(() => {
    if (!activeId || activeId === reportedRef.current) return;
    const node = sectionRefs.current.get(activeId);
    const container2 = containerRef.current;
    if (!node || !container2) return;
    reportedRef.current = activeId;
    container2.scrollTo({ top: node.offsetTop - container2.offsetTop - 24, behavior: "smooth" });
  }, [activeId]);
  return { containerRef, registerSection, handleScroll };
}
const identity = "_identity_j6n5d_3";
const photo = "_photo_j6n5d_9";
const photoActions = "_photoActions_j6n5d_18";
const photoHint = "_photoHint_j6n5d_25";
const identityFields = "_identityFields_j6n5d_32";
const lockedField = "_lockedField_j6n5d_44";
const slotField = "_slotField_j6n5d_57";
const slotFieldTight = "_slotFieldTight_j6n5d_71";
const slotValue = "_slotValue_j6n5d_75";
const openLink = "_openLink_j6n5d_81";
const logoRow = "_logoRow_j6n5d_105";
const logoTile = "_logoTile_j6n5d_111";
const logoImage = "_logoImage_j6n5d_127";
const logoHint = "_logoHint_j6n5d_133";
const colorField = "_colorField_j6n5d_138";
const swatch = "_swatch_j6n5d_150";
const colorValue = "_colorValue_j6n5d_172";
const styles = {
  identity,
  photo,
  photoActions,
  photoHint,
  identityFields,
  lockedField,
  slotField,
  slotFieldTight,
  slotValue,
  openLink,
  logoRow,
  logoTile,
  logoImage,
  logoHint,
  colorField,
  swatch,
  colorValue
};
const SECTION_ORDER = [
  "personal-information",
  "security",
  "company-profile",
  "company-branding"
];
function ProfilePage({
  profile,
  activeSectionId,
  onActiveSectionChange,
  onChangePhoto,
  onRemovePhoto,
  onChangePassword,
  onUploadLogo,
  onSave,
  onDiscard,
  saving = false
}) {
  const form2 = useProfileForm(profile);
  const { containerRef, registerSection, handleScroll } = useSectionSpy({
    ids: SECTION_ORDER,
    activeId: activeSectionId,
    onActiveChange: onActiveSectionChange
  });
  const { personal, security, branding } = profile;
  return /* @__PURE__ */ jsxs(
    SettingsPanel,
    {
      title: "Profile",
      description: "Your personal, security and company details.",
      stacked: true,
      bodyRef: containerRef,
      onBodyScroll: handleScroll,
      footer: /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(
          Button,
          {
            variant: "ghost",
            onClick: () => {
              form2.reset();
              onDiscard == null ? void 0 : onDiscard();
            },
            children: "Discard"
          }
        ),
        /* @__PURE__ */ jsx(Button, { onClick: () => onSave == null ? void 0 : onSave(form2.values), disabled: saving, children: saving ? "Saving…" : "Save Changes" })
      ] }),
      children: [
        /* @__PURE__ */ jsx(
          SectionCard,
          {
            id: "personal-information",
            ref: registerSection("personal-information"),
            padding: "roomy",
            title: "Personal Information",
            description: "How you appear to teammates across Automitra.",
            children: /* @__PURE__ */ jsxs("div", { className: styles.identity, children: [
              /* @__PURE__ */ jsxs("div", { className: styles.photo, children: [
                /* @__PURE__ */ jsx(
                  Avatar,
                  {
                    initials: personal.initials,
                    src: personal.avatarUrl,
                    alt: `${personal.firstName} ${personal.lastName}`,
                    size: 120,
                    fontSize: 34
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: styles.photoActions, children: [
                  /* @__PURE__ */ jsx(UploadButton, { accept: "image/png,image/jpeg", onSelect: onChangePhoto, tone: "plain", children: "Change Photo" }),
                  /* @__PURE__ */ jsx(TextLink, { tone: "muted", onClick: onRemovePhoto, children: "Remove" })
                ] }),
                /* @__PURE__ */ jsx("p", { className: styles.photoHint, children: "JPG or PNG, at least 200×200px" })
              ] }),
              /* @__PURE__ */ jsxs(FieldGrid, { className: styles.identityFields, style: { gap: "28px 24px" }, children: [
                /* @__PURE__ */ jsx(Field, { label: "First Name", children: /* @__PURE__ */ jsx(
                  TextInput,
                  {
                    value: form2.values.firstName,
                    onChange: (event2) => form2.change("firstName", event2.target.value)
                  }
                ) }),
                /* @__PURE__ */ jsx(Field, { label: "Last Name", children: /* @__PURE__ */ jsx(
                  TextInput,
                  {
                    value: form2.values.lastName,
                    onChange: (event2) => form2.change("lastName", event2.target.value)
                  }
                ) }),
                /* @__PURE__ */ jsx(
                  Field,
                  {
                    label: "Email Address",
                    badge: personal.emailVerified ? /* @__PURE__ */ jsx(Badge, { tone: "muted", children: "Verified" }) : void 0,
                    children: /* @__PURE__ */ jsx(
                      TextInput,
                      {
                        type: "email",
                        value: form2.values.email,
                        onChange: (event2) => form2.change("email", event2.target.value)
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsx(Field, { label: "Role", children: /* @__PURE__ */ jsx("div", { className: styles.lockedField, children: /* @__PURE__ */ jsx(Badge, { tone: "muted", children: personal.role }) }) })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxs(
          SectionCard,
          {
            id: "security",
            ref: registerSection("security"),
            title: "Security",
            description: "Keep your account protected.",
            children: [
              /* @__PURE__ */ jsx(
                SettingRow,
                {
                  density: "comfortable",
                  title: "Password",
                  description: `Last changed ${security.passwordChangedAgo}`,
                  control: /* @__PURE__ */ jsx(Button, { variant: "secondary", size: "sm", onClick: onChangePassword, children: "Change Password" })
                }
              ),
              /* @__PURE__ */ jsx(Divider, {}),
              /* @__PURE__ */ jsx(
                SettingRow,
                {
                  density: "comfortable",
                  title: "Two-Factor Authentication",
                  description: "Add an extra layer of security to your account.",
                  control: /* @__PURE__ */ jsx(
                    Switch,
                    {
                      checked: form2.values.twoFactorEnabled,
                      onChange: (checked) => form2.change("twoFactorEnabled", checked),
                      "aria-label": "Two-factor authentication"
                    }
                  )
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsx(
          SectionCard,
          {
            id: "company-profile",
            ref: registerSection("company-profile"),
            title: "Company Profile",
            description: "Registration details used on invoices and compliance records.",
            children: /* @__PURE__ */ jsxs(FieldGrid, { style: { marginTop: 26, gap: "22px 24px" }, children: [
              /* @__PURE__ */ jsx(Field, { label: "CIN", children: /* @__PURE__ */ jsx(
                TextInput,
                {
                  value: form2.values.cin,
                  onChange: (event2) => form2.change("cin", event2.target.value)
                }
              ) }),
              /* @__PURE__ */ jsx(
                Field,
                {
                  label: "GST Number",
                  badge: profile.company.gstVerified ? /* @__PURE__ */ jsx(Badge, { tone: "muted", children: "Verified" }) : void 0,
                  children: /* @__PURE__ */ jsx(
                    TextInput,
                    {
                      value: form2.values.gstNumber,
                      onChange: (event2) => form2.change("gstNumber", event2.target.value)
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsx(FieldGridSpan, { children: /* @__PURE__ */ jsx(Field, { label: "GST Certificate URL", children: /* @__PURE__ */ jsxs("div", { className: `${styles.slotField} ${styles.slotFieldTight}`, children: [
                /* @__PURE__ */ jsx("span", { className: styles.slotValue, children: form2.values.gstCertificateUrl }),
                /* @__PURE__ */ jsxs(
                  "a",
                  {
                    className: styles.openLink,
                    href: form2.values.gstCertificateUrl,
                    target: "_blank",
                    rel: "noreferrer",
                    children: [
                      /* @__PURE__ */ jsx(ExternalLinkIcon, { size: 14 }),
                      "Open"
                    ]
                  }
                )
              ] }) }) })
            ] })
          }
        ),
        /* @__PURE__ */ jsx(
          SectionCard,
          {
            id: "company-branding",
            ref: registerSection("company-branding"),
            title: "Company Branding",
            description: "How your company appears to customers on calls and messages.",
            children: /* @__PURE__ */ jsxs(FieldGrid, { style: { marginTop: 26, gap: "22px 24px" }, children: [
              /* @__PURE__ */ jsx(Field, { label: "Company Name", children: /* @__PURE__ */ jsx(
                TextInput,
                {
                  value: form2.values.companyName,
                  onChange: (event2) => form2.change("companyName", event2.target.value)
                }
              ) }),
              /* @__PURE__ */ jsx(Field, { label: "Whatsapp Sender Number", children: /* @__PURE__ */ jsxs("div", { className: styles.slotField, children: [
                /* @__PURE__ */ jsx("span", { className: styles.slotValue, children: branding.whatsappSenderNumber }),
                /* @__PURE__ */ jsx(Badge, { tone: "muted", children: branding.whatsappStatus })
              ] }) }),
              /* @__PURE__ */ jsx(Field, { label: "Company Logo", children: /* @__PURE__ */ jsxs("div", { className: styles.logoRow, children: [
                /* @__PURE__ */ jsx("span", { className: styles.logoTile, children: branding.logoUrl ? /* @__PURE__ */ jsx("img", { className: styles.logoImage, src: branding.logoUrl, alt: "" }) : branding.logoInitial }),
                /* @__PURE__ */ jsx(UploadButton, { accept: "image/svg+xml,image/png", onSelect: onUploadLogo, tone: "plain", children: "Upload Logo" }),
                /* @__PURE__ */ jsx("span", { className: styles.logoHint, children: "SVG or PNG, max 1 MB" })
              ] }) }),
              /* @__PURE__ */ jsx(Field, { label: "Brand Color", children: /* @__PURE__ */ jsxs("div", { className: styles.colorField, children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    className: styles.swatch,
                    type: "color",
                    value: form2.values.brandColor,
                    "aria-label": "Brand colour",
                    onChange: (event2) => form2.change("brandColor", event2.target.value)
                  }
                ),
                /* @__PURE__ */ jsx("span", { className: styles.colorValue, children: form2.values.brandColor.toUpperCase() })
              ] }) })
            ] })
          }
        )
      ]
    }
  );
}
const profileFixture = {
  personal: {
    firstName: "Rhea",
    lastName: "Menon",
    email: "rhea.menon@automitra.ai",
    emailVerified: true,
    role: "Admin",
    initials: "RM"
  },
  security: {
    passwordChangedAgo: "3 months ago",
    twoFactorEnabled: true
  },
  company: {
    cin: "U72900KA2021PTC145872",
    gstNumber: "29AAJCA9012K1ZP",
    gstVerified: true,
    gstCertificateUrl: "https://files.automitra.ai/legal/gst-certificate.pdf"
  },
  branding: {
    companyName: "Automitra Technologies Pvt Ltd",
    whatsappSenderNumber: "+91 80 4718 2200",
    whatsappStatus: "Approved",
    logoInitial: "A",
    brandColor: "#171717"
  }
};
function SettingsRoutes({
  selection,
  onSelectionChange,
  complianceStatus
}) {
  switch (selection.id) {
    case "organization":
      return /* @__PURE__ */ jsx(
        OrganizationPage,
        {
          members: memberFixtures,
          onInvite: (values) => console.info("invite", values),
          onChangeRole: (member2) => console.info("change role", member2.id),
          onResendInvite: (member2) => console.info("resend invite", member2.id),
          onRemoveMember: (member2) => console.info("remove member", member2.id)
        }
      );
    case "numbers":
      return selection.childId === "phone-numbers" ? /* @__PURE__ */ jsx(
        PhoneNumbersPage,
        {
          numbers: complianceStatus === "approved" ? phoneNumberFixtures : [],
          complianceApproved: complianceStatus === "approved",
          complianceSummary: complianceStatus === "approved" ? complianceSummaryFixture : void 0,
          available: availableNumberFixtures,
          countries: countryOptions,
          onGoToCompliance: () => onSelectionChange({ id: "numbers", childId: "compliance" }),
          onBuyNumber: (number2) => console.info("buy number", number2.id),
          onViewSubmission: () => console.info("view submission"),
          onReassign: (number2) => console.info("reassign", number2.id),
          onViewBilling: (number2) => console.info("view billing", number2.id),
          onReleaseNumber: (number2) => console.info("release", number2.id)
        }
      ) : /* @__PURE__ */ jsx(
        CompliancePage,
        {
          submission: complianceFixtures[complianceStatus],
          businessTypeOptions,
          useCaseOptions,
          onUpload: (documentId) => console.info("upload", documentId),
          onSubmit: (values) => console.info("submit", values),
          onResubmit: () => console.info("resubmit"),
          onViewDocuments: () => console.info("view documents"),
          onViewSubmission: () => console.info("view submission")
        }
      );
    case "connectors":
      return /* @__PURE__ */ jsx(
        ConnectorsPage,
        {
          connectors: connectorFixtures,
          onConnect: (connector) => console.info("connect", connector.id),
          onDisconnect: (connector) => console.info("disconnect", connector.id),
          onLeadFormToggle: (connector, form2, enabled) => console.info("lead form", connector.id, form2.id, enabled)
        }
      );
    case "integrations":
      return /* @__PURE__ */ jsx(
        IntegrationsPage,
        {
          settings: integrationFixture,
          onReconfigureProvider: () => console.info("reconfigure provider"),
          onRevealApiKey: () => console.info("reveal api key"),
          onRetrySync: (numberId) => console.info("retry sync", numberId),
          onViewAllNumbers: () => onSelectionChange({ id: "numbers", childId: "phone-numbers" }),
          onTestWebhook: (url) => console.info("test webhook", url),
          onSaveWebhook: (url, events2) => console.info("save webhook", url, events2),
          onViewDeliveries: () => console.info("view deliveries")
        }
      );
    case "notifications":
      return /* @__PURE__ */ jsx(
        NotificationsPage,
        {
          preferences: notificationFixture,
          onSave: (preferences) => console.info("save preferences", preferences),
          onDiscard: () => console.info("discard preferences")
        }
      );
    case "profile":
    default:
      return /* @__PURE__ */ jsx(
        ProfilePage,
        {
          profile: profileFixture,
          activeSectionId: selection.childId ?? void 0,
          onActiveSectionChange: (childId) => onSelectionChange({ id: "profile", childId }),
          onChangePhoto: (file) => console.info("change photo", file.name),
          onRemovePhoto: () => console.info("remove photo"),
          onChangePassword: () => console.info("change password"),
          onUploadLogo: (file) => console.info("upload logo", file.name),
          onSave: (values) => console.info("save profile", values),
          onDiscard: () => console.info("discard profile")
        }
      );
  }
}
const TABS = [
  {
    name: "Profile",
    selection: { id: "profile", childId: "personal-information" },
    expect: ["Personal Information", "Two-Factor Authentication", "Brand Color", "Save Changes"]
  },
  {
    name: "Organization",
    selection: { id: "organization" },
    expect: ["Last Active", "Rhea Menon", "Deactivated", "6 members", "+ Invite Member"]
  },
  {
    name: "Numbers/Compliance",
    selection: { id: "numbers", childId: "compliance" },
    expect: ["Numbers"]
  },
  {
    name: "Numbers/Phone Numbers",
    selection: { id: "numbers", childId: "phone-numbers" },
    expect: ["WhatsApp Status", "+91 80 4718 2200", "Unassigned", "4 numbers"]
  },
  {
    name: "Connectors",
    selection: { id: "connectors" },
    expect: ["Facebook Lead Ads", "Custom Webhook", "2 connected"]
  },
  {
    name: "Integrations",
    selection: { id: "integrations" },
    expect: ["Agent Provider", "Retell AI", "Sync Failed", "Recent Deliveries (12)"]
  },
  {
    name: "Notifications",
    selection: { id: "notifications" },
    expect: ["Email Notifications", "Daily Summary", "Save Preferences"]
  }
];
let failures = 0;
for (const tab of TABS) {
  try {
    const html = renderToStaticMarkup(
      /* @__PURE__ */ jsx(
        SettingsRoutes,
        {
          selection: tab.selection,
          onSelectionChange: () => {
          },
          complianceStatus: "approved"
        }
      )
    );
    const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    const missing = tab.expect.filter((needle) => !text.includes(needle));
    if (missing.length > 0) {
      failures += 1;
      console.log(`FAIL ${tab.name} — missing: ${missing.join(", ")}`);
    } else {
      console.log(`OK   ${tab.name} (${html.length} bytes)`);
    }
  } catch (error2) {
    failures += 1;
    console.log(`FAIL ${tab.name} — threw: ${error2.message}`);
  }
}
console.log(failures === 0 ? "\nall tabs rendered" : `
${failures} tab(s) failed`);
process.exit(failures === 0 ? 0 : 1);
