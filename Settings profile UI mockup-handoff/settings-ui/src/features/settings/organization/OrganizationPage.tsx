import { useState } from 'react';
import { SettingsPanel } from '@/components/layout';
import { Button, Table, TableCaption, TableHeader } from '@/components/ui';
import { InviteMemberDialog } from './InviteMemberDialog';
import { MemberRow } from './MemberRow';
import type { InviteValues, Member } from './types';
import styles from './OrganizationPage.module.css';

const COLUMNS = '2.4fr 1fr 1fr 1fr 56px';

export interface OrganizationPageProps {
  members: Member[];
  onInvite?: (values: InviteValues) => void;
  onChangeRole?: (member: Member) => void;
  onResendInvite?: (member: Member) => void;
  onRemoveMember?: (member: Member) => void;
  inviting?: boolean;
}

/** Settings → Organization. The member list plus its invite dialog. */
export function OrganizationPage({
  members,
  onInvite,
  onChangeRole,
  onResendInvite,
  onRemoveMember,
  inviting = false,
}: OrganizationPageProps) {
  const [inviteOpen, setInviteOpen] = useState(false);

  return (
    <>
      <SettingsPanel
        title="Organization"
        description="Manage the people who have access to your Automitra account."
        bodyVariant="bare"
        bodyClassName={styles.list}
        action={<Button onClick={() => setInviteOpen(true)}>+ Invite Member</Button>}
      >
        <Table columns={COLUMNS}>
          <TableHeader columns={['Member', 'Role', 'Status', 'Last Active', 'Actions']} />
          {members.map((member, index) => (
            <MemberRow
              key={member.id}
              member={member}
              last={index === members.length - 1}
              onChangeRole={onChangeRole}
              onResendInvite={onResendInvite}
              onRemove={onRemoveMember}
            />
          ))}
        </Table>
        <TableCaption>
          {members.length} {members.length === 1 ? 'member' : 'members'}
        </TableCaption>
      </SettingsPanel>

      <InviteMemberDialog
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        onInvite={(values) => {
          setInviteOpen(false);
          onInvite?.(values);
        }}
        sending={inviting}
      />
    </>
  );
}
