/** `deactivated` members keep their row but read back greyed. */
export type MemberStatus = 'active' | 'invited' | 'deactivated';

export type MemberRole = 'Admin' | 'Member' | 'Viewer';

export interface Member {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: MemberRole;
  status: MemberStatus;
  /** Relative time, e.g. "2 hours ago" or "Never". */
  lastActive: string;
}

export interface Permission {
  id: string;
  label: string;
}

export interface InviteValues {
  email: string;
  title: string;
  role: MemberRole;
  /** Ids of the granted `Permission`s. */
  permissions: string[];
}
