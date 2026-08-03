import { Badge, DocumentRow, Stack, TextLink, UploadButton } from '@/components/ui';
import type { ComplianceDocument } from './types';

export interface ComplianceDocumentListProps {
  documents: ComplianceDocument[];
  onUpload?: (documentId: string, file: File) => void;
  className?: string;
}

/** Checklist of required documents with upload / replace affordances. */
export function ComplianceDocumentList({
  documents,
  onUpload,
  className,
}: ComplianceDocumentListProps) {
  return (
    <Stack className={className} gap={10}>
      {documents.map((document) => {
        const hasFile = document.file != null;

        return (
          <DocumentRow
            key={document.id}
            title={document.name}
            badge={document.state === 'verified' ? <Badge tone="muted">Verified</Badge> : undefined}
            description={
              hasFile ? `${document.file?.name} · ${document.file?.size}` : document.requirement
            }
            action={
              hasFile ? (
                <TextLink tone="muted">Replace</TextLink>
              ) : (
                <UploadButton
                  accept="application/pdf,image/*"
                  onSelect={(file) => onUpload?.(document.id, file)}
                />
              )
            }
          />
        );
      })}
    </Stack>
  );
}
