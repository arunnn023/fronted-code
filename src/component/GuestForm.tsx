import React from 'react';
import { GuestModel } from '../model/GuestModel';

interface Props {
  showModel: boolean;
  setShowModel: (show: boolean) => void;
  guestFields: GuestModel[];
  errors: string[];
  handleFieldChange: (index: number, field: keyof GuestModel, value: string) => void;
  addGuestField: () => void;
  removeGuestField: (index: number) => void;
  submitGuests: (closeModal: () => void) => void;
}

const GuestModal: React.FC<Props> = ({
  showModel,
  setShowModel,
  guestFields,
  errors,
  handleFieldChange,
  addGuestField,
  removeGuestField,
  submitGuests,
}) => {
  if (!showModel) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Add Guest Details</h2>

        {errors.length > 0 && (
          <div style={{ color: 'red' }}>
            {errors.map((err, i) => (
              <div key={i}>{err}</div>
            ))}
          </div>
        )}

        {guestFields.map((guest, index) => (
          <div key={index} style={{ marginBottom: '10px' }}>
            <input
              type="text"
              placeholder="Name"
              value={guest.name}
              onChange={(e) => handleFieldChange(index, 'name', e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Contact"
              value={guest.contactNumber || ''}
              onChange={(e) => handleFieldChange(index, 'contactNumber', e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              value={guest.email || ''}
              onChange={(e) => handleFieldChange(index, 'email', e.target.value)}
            />
            <button onClick={() => removeGuestField(index)}>Remove</button>
          </div>
        ))}

        <button onClick={addGuestField}>Add Another Guest</button>
        <br /><br />
        <button onClick={() => submitGuests(() => setShowModel(false))}>Submit</button>
        <button onClick={() => setShowModel(false)}>Cancel</button>
      </div>
    </div>
  );
};

export default GuestModal;
