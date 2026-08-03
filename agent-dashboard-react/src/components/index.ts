// Public surface of the component library.

// Primitives
export { Avatar, initialsFrom } from './primitives/Avatar';
export type { AvatarProps } from './primitives/Avatar';
export { Button } from './primitives/Button';
export type { ButtonProps, ButtonSize, ButtonVariant } from './primitives/Button';
export { Divider } from './primitives/Divider';
export type { DividerProps } from './primitives/Divider';
export { IconButton } from './primitives/IconButton';
export type { IconButtonProps, IconButtonVariant } from './primitives/IconButton';
export { Menu } from './primitives/Menu';
export type { MenuDividerDef, MenuEntry, MenuItemDef, MenuProps } from './primitives/Menu';
export { Modal } from './primitives/Modal';
export type { ModalProps } from './primitives/Modal';
export { SearchField } from './primitives/SearchField';
export type { SearchFieldProps } from './primitives/SearchField';
export { StatusDot, StatusPill } from './primitives/StatusIndicator';
export type { StatusDotProps, StatusPillProps, StatusTone } from './primitives/StatusIndicator';
export { TooltipChip } from './primitives/TooltipChip';
export type { TooltipChipProps } from './primitives/TooltipChip';

// Layout
export { AppShell } from './layout/AppShell';
export type { AppShellProps } from './layout/AppShell';
export { PageHeader } from './layout/PageHeader';
export type { PageHeaderProps } from './layout/PageHeader';
export { Sidebar } from './layout/Sidebar';
export type { NavItem, NavSection, SidebarProps, SidebarUser } from './layout/Sidebar';
export { Topbar } from './layout/Topbar';
export type { TopbarProps } from './layout/Topbar';

// Data display
export { DataTable } from './data/DataTable';
export type { DataTableColumn, DataTableProps } from './data/DataTable';
export { LineChart, defaultLineChartGeometry } from './data/LineChart';
export type { LineChartGeometry, LineChartPoint, LineChartProps } from './data/LineChart';
export { StatCard, StatGrid } from './data/StatCard';
export type { StatCardProps, StatGridProps } from './data/StatCard';

// Agent domain
export { AgentAnalyticsModal } from './agents/AgentAnalyticsModal';
export type { AgentAnalyticsModalProps } from './agents/AgentAnalyticsModal';
export { AgentCard } from './agents/AgentCard';
export type { AgentCardProps } from './agents/AgentCard';
export { AgentConfigPanel, DefinitionList } from './agents/AgentConfigPanel';
export type { AgentConfigPanelProps, DefinitionItem, DefinitionListProps } from './agents/AgentConfigPanel';
export { AgentGrid } from './agents/AgentGrid';
export type { AgentGridProps } from './agents/AgentGrid';

// Icons
export * from './icons';
