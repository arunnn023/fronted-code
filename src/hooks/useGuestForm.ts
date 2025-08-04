import { useState } from 'react';
import { GuestModel } from '../model/GuestModel';
import { submitGuestsToBackend } from '../api/GuestApi';


export const useGuests = () => {
  const [guestFields, setGuestFields] = useState<GuestModel[]>([
    { name: '', contactNumber: '', email: '' },
  ]);
  const [guests, setGuests] = useState<GuestModel[]>([]);
  const [errors, setErrors] = useState<string[]>([]);

  const handleFieldChange = (index: number, field: keyof GuestModel, value: string) => {
    const updated = [...guestFields];
    updated[index][field] = value;
    setGuestFields(updated);
  };

  const addGuestField = () => {
    setGuestFields([...guestFields, { name: '', contactNumber: '', email: '' }]);
  };

  const removeGuestField = (index: number) => {
    const updated = guestFields.filter((_, i) => i !== index);
    setGuestFields(updated);
  };

  const validateFields = (): boolean => {
    const validationErrors: string[] = [];
    guestFields.forEach((guest, index) => {
      if (!guest.name.trim()) {
        validationErrors.push(`Guest ${index + 1} name is required`);
      }
    });
    setErrors(validationErrors);
    return validationErrors.length === 0;
  };

  const submitGuests = async (closeModal: () => void) => {
    if (validateFields()) {
      await submitGuestsToBackend(guestFields); // send to backend
      setGuests(guestFields);
      setGuestFields([{ name: '', contactNumber: '', email: '' }]);
      setErrors([]);
      closeModal();
    }
  };

  return {
    guestFields,
    guests,
    errors,
    addGuestField,
    removeGuestField,
    handleFieldChange,
    submitGuests,
  };
};
