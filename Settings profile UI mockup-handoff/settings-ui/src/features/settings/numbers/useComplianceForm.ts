import { useCallback, useRef, useState } from 'react';
import type { ComplianceFormValues } from './types';

export const emptyComplianceForm: ComplianceFormValues = {
  businessType: '',
  panNumber: '',
  registeredAddress: '',
  signatoryName: '',
  designation: '',
  signatoryEmail: '',
  signatoryPhone: '',
  useCase: '',
};

/** Local state for `<ComplianceForm>`; swap for your form library when wiring the API. */
export function useComplianceForm(initialValues: Partial<ComplianceFormValues> = {}) {
  // Snapshot the first values so `reset` stays stable across renders.
  const initial = useRef<ComplianceFormValues>({ ...emptyComplianceForm, ...initialValues });
  const [values, setValues] = useState<ComplianceFormValues>(initial.current);

  const change = useCallback(<K extends keyof ComplianceFormValues>(
    key: K,
    value: ComplianceFormValues[K],
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
  }, []);

  const reset = useCallback(() => {
    setValues(initial.current);
  }, []);

  return { values, change, reset, setValues };
}

export type ComplianceFormController = ReturnType<typeof useComplianceForm>;
