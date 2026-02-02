'use client';

import { DeviceCategoryGroup } from '@panel/types';

import { createContext, useContext, useState } from 'react';

export type DeviceHistoryFormState = {
  reasons: number[];
  deviceIds: number[];
  categoryStatus: Record<number, boolean>;
  timeInterval: { start: Date | null; stop: Date | null };
  selectedCategory: DeviceCategoryGroup;
  isFormDirty: boolean;
};

type FormContextType = {
  formState: DeviceHistoryFormState | null;
  updateForm: (newData: DeviceHistoryFormState | null) => void;
};

const FormContext = createContext<FormContextType | undefined>(undefined);

export function DeviceHistoryFormProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [formState, setFormData] = useState<DeviceHistoryFormState | null>(
    null,
  );

  const updateForm = (newData: DeviceHistoryFormState | null) => {
    setFormData(() => newData);
  };

  return (
    <FormContext.Provider value={{ formState, updateForm }}>
      {children}
    </FormContext.Provider>
  );
}

export const useDeviceHistoryContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error(
      'useFormContext must be used within a DeviceHistoryFormProvider',
    );
  }
  return context;
};
