import { useState } from 'react';
import {
  Button,
  Chip,
  Field,
  Modal,
  Select,
  Stack,
  TextInput,
  type SelectOption,
} from '@/components/ui';
import { defaultInviteValues, permissionOptions, roleOptions } from './organizationData';
import type { InviteValues, MemberRole, Permission } from './types';
import styles from './OrganizationPage.module.css';

export interface InviteMemberDialogProps {
  open: boolean;
  onClose: () => void;
  onInvite?: (values: InviteValues) => void;
  permissions?: Permission[];
  roles?: SelectOption[];
  initialValues?: InviteValues;
  sending?: boolean;
}

/** Invite dialog from the Organization prototype's second frame. */
export function InviteMemberDialog({
  open,
  onClose,
  onInvite,
  permissions = permissionOptions,
  roles = roleOptions,
  initialValues = defaultInviteValues,
  sending = false,
}: InviteMemberDialogProps) {
  const [values, setValues] = useState<InviteValues>(initialValues);

  const togglePermission = (id: string, granted: boolean) => {
    setValues((current) => ({
      ...current,
      permissions: granted
        ? [...current.permissions, id]
        : current.permissions.filter((permissionId) => permissionId !== id),
    }));
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Invite a Team Member"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={() => onInvite?.(values)} disabled={sending}>
            {sending ? 'Sending…' : 'Send Invite'}
          </Button>
        </>
      }
    >
      <Stack gap={18}>
        <Field label="Email Address">
          <TextInput
            type="email"
            placeholder="colleague@company.com"
            value={values.email}
            onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
          />
        </Field>

        <Field label="Title">
          <TextInput
            placeholder="Lead Manager"
            value={values.title}
            onChange={(event) => setValues((current) => ({ ...current, title: event.target.value }))}
          />
        </Field>

        <Field label="Role" hint="They'll receive an email invite to join your organization.">
          <Select
            options={roles}
            value={values.role}
            onChange={(event) =>
              setValues((current) => ({ ...current, role: event.target.value as MemberRole }))
            }
          />
        </Field>

        {/* A group of toggles, not one control, so it gets a fieldset rather
            than a `<Field>` whose label would have nothing to point at. */}
        <fieldset className={styles.permissionGroup}>
          <legend className={styles.permissionLegend}>Permissions</legend>
          <div className={styles.permissions}>
            {permissions.map((permission) => (
              <Chip
                key={permission.id}
                selected={values.permissions.includes(permission.id)}
                onToggle={(granted) => togglePermission(permission.id, granted)}
              >
                {permission.label}
              </Chip>
            ))}
          </div>
          <p className={styles.permissionHint}>
            Tap a capsule to grant or revoke. Permissions can be changed any time from the member's
            row.
          </p>
        </fieldset>
      </Stack>
    </Modal>
  );
}
