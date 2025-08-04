import React, { useState } from 'react';
import GuestModal from './component/GuestForm';
import { useGuests } from './hooks/useGuestForm';

const App: React.FC = () => {
  const [showModel, setShowModel] = useState(false);
  const {
    guestFields,
    guests,
    errors,
    addGuestField,
    removeGuestField,
    handleFieldChange,
    submitGuests,
  } = useGuests();

  return (
    <div>
      <h1>Guest Management</h1>
      <button onClick={() => setShowModel(true)}>Add Guests</button>

      <GuestModal
        showModel={showModel}
        setShowModel={setShowModel}
        guestFields={guestFields}
        errors={errors}
        handleFieldChange={handleFieldChange}
        addGuestField={addGuestField}
        removeGuestField={removeGuestField}
        submitGuests={submitGuests}
      />

      <h2>Guest List</h2>
      <ul>
        {guests.map((guest, index) => (
          <li key={index}>
            {guest.name} - {guest.contactNumber} - {guest.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
