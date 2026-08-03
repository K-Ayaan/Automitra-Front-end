import type { FormEvent } from 'react';
import {
  Button,
  Divider,
  Field,
  FieldGrid,
  FieldGridSpan,
  SectionCard,
  SectionLabel,
  Select,
  TextInput,
  TextLink,
  type SelectOption,
} from '@/components/ui';
import { ComplianceDocumentList } from './ComplianceDocumentList';
import { ComplianceStatusPill } from './ComplianceStatusPill';
import type { ComplianceDocument, ComplianceFormValues } from './types';
import styles from './ComplianceForm.module.css';

export interface ComplianceFormProps {
  values: ComplianceFormValues;
  onChange: <K extends keyof ComplianceFormValues>(
    key: K,
    value: ComplianceFormValues[K],
  ) => void;
  documents: ComplianceDocument[];
  onUpload?: (documentId: string, file: File) => void;
  onSubmit?: (values: ComplianceFormValues) => void;
  businessTypeOptions: SelectOption[];
  useCaseOptions: SelectOption[];
  /** URL of the Letter of Authorization template. */
  authorizationTemplateHref?: string;
  submitting?: boolean;
}

/** First-time compliance submission. */
export function ComplianceForm({
  values,
  onChange,
  documents,
  onUpload,
  onSubmit,
  businessTypeOptions,
  useCaseOptions,
  authorizationTemplateHref = '#',
  submitting = false,
}: ComplianceFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(values);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <SectionCard
        title="Compliance"
        description="Required for Indian phone numbers before you can purchase or activate them."
        action={<ComplianceStatusPill status="not_submitted" />}
      >
        <FieldGrid className={styles.fields}>
          <Field label="Business Type">
            <Select
              placeholder="Select business type"
              options={businessTypeOptions}
              value={values.businessType}
              onChange={(event) => onChange('businessType', event.target.value)}
            />
          </Field>

          <Field label="PAN Number">
            <TextInput
              mono
              placeholder="ABCDE1234F"
              autoComplete="off"
              spellCheck={false}
              maxLength={10}
              value={values.panNumber}
              onChange={(event) => onChange('panNumber', event.target.value.toUpperCase())}
            />
          </Field>

          <FieldGridSpan>
            <Field label="Registered Business Address">
              <TextInput
                placeholder="Street, City, State, PIN Code"
                autoComplete="street-address"
                value={values.registeredAddress}
                onChange={(event) => onChange('registeredAddress', event.target.value)}
              />
            </Field>
          </FieldGridSpan>
        </FieldGrid>

        <Divider spacing="section" />
        <SectionLabel>Authorized Signatory</SectionLabel>

        <FieldGrid className={styles.signatoryFields}>
          <Field label="Signatory Name">
            <TextInput
              placeholder="Full name as per PAN"
              autoComplete="name"
              value={values.signatoryName}
              onChange={(event) => onChange('signatoryName', event.target.value)}
            />
          </Field>

          <Field label="Designation">
            <TextInput
              placeholder="e.g. Director, Founder"
              value={values.designation}
              onChange={(event) => onChange('designation', event.target.value)}
            />
          </Field>

          <Field label="Signatory Email">
            <TextInput
              type="email"
              placeholder="signatory@company.com"
              autoComplete="email"
              value={values.signatoryEmail}
              onChange={(event) => onChange('signatoryEmail', event.target.value)}
            />
          </Field>

          <Field label="Signatory Phone">
            <TextInput
              type="tel"
              placeholder="+91 00000 00000"
              autoComplete="tel"
              value={values.signatoryPhone}
              onChange={(event) => onChange('signatoryPhone', event.target.value)}
            />
          </Field>
        </FieldGrid>

        <Divider spacing="section" />
        <SectionLabel>Documents</SectionLabel>

        <ComplianceDocumentList
          className={styles.documents}
          documents={documents}
          onUpload={onUpload}
        />

        <p className={styles.templateNote}>
          Download the{' '}
          <TextLink href={authorizationTemplateHref}>Letter of Authorization template</TextLink> to
          fill and sign.
        </p>

        <Divider spacing="section" />

        <Field label="Use Case" className={styles.useCase}>
          <Select
            placeholder="Select primary use case"
            options={useCaseOptions}
            value={values.useCase}
            onChange={(event) => onChange('useCase', event.target.value)}
          />
        </Field>

        <div className={styles.actions}>
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Submitting…' : 'Submit for Review'}
          </Button>
        </div>
      </SectionCard>
    </form>
  );
}
