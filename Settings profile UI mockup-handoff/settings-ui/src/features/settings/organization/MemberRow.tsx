import { Avatar, RowMenu, StatusDot, TableCell, TableRow, Tag } from '@/components/ui';
import type { StatusDotTone } from '@/components/ui';
import { cx } from '@/lib/cx';
import type { Member, MemberStatus } from './types';
import styles from './OrganizationPage.module.css';

const STATUS_LABEL: Record<MemberStatus, string> = {
  active: 'Active',
  invited: 'Invited',
  deactivated: 'Deactivated',
};

const STATUS_TONE: Record<MemberStatus, StatusDotTone> = {
  active: 'on',
  invited: 'pending',
  deactivated: 'off',
};

export interface MemberRowProps {
  member: Member;
  /** Last row drops its hairline and opens its menu upwards. */
  last?: boolean;
  onChangeRole?: (member: Member) => void;
  onResendInvite?: (member: Member) => void;
  onRemove?: (member: Member) => void;
}

export function MemberRow({
  member,
  last = false,
  onChangeRole,
  onResendInvite,
  onRemove,
}: MemberRowProps) {
  const invited = member.status === 'invited';
  const deactivated = member.status === 'deactivated';

  return (
    <TableRow last={last}>
      <TableCell>
        <div className={cx(styles.member, invited && styles.memberInvited)}>
          <Avatar
            initials={member.initials}
            size={34}
            fontSize={12}
            className={cx(
              styles.memberAvatar,
              invited && styles.memberAvatarInvited,
              deactivated && styles.memberAvatarDeactivated,
            )}
          />
          <div className={styles.memberBody}>
            <div className={cx(styles.memberName, deactivated && styles.memberNameMuted)}>
              {member.name}
            </div>
            <div className={cx(styles.memberEmail, deactivated && styles.memberEmailMuted)}>
              {member.email}
            </div>
          </div>
        </div>
      </TableCell>

      <TableCell>
        <Tag>{member.role}</Tag>
      </TableCell>

      <TableCell>
        <StatusDot tone={STATUS_TONE[member.status]}>{STATUS_LABEL[member.status]}</StatusDot>
      </TableCell>

      <TableCell>{member.lastActive}</TableCell>

      <TableCell align="end">
        <RowMenu
          label={`Actions for ${member.name}`}
          placement={last ? 'up' : 'down'}
          items={[
            { id: 'change-role', label: 'Change Role', onSelect: () => onChangeRole?.(member) },
            ...(invited
              ? [
                  {
                    id: 'resend',
                    label: 'Resend Invite',
                    onSelect: () => onResendInvite?.(member),
                  },
                ]
              : []),
            {
              id: 'remove',
              label: 'Remove Member',
              strong: true,
              onSelect: () => onRemove?.(member),
            },
          ]}
        />
      </TableCell>
    </TableRow>
  );
}
