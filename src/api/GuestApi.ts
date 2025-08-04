import axios from 'axios';
import { GuestModel } from '../model/GuestModel';

export const submitGuestsToBackend = async (guests: GuestModel[]) => {
  try {
    const response = await axios.post('http://localhost:8080/api/add', guests);
    return response.data;
  } catch (error: any) {
    console.error('Error submitting guests:', error);

    const message =
      error.response?.data?.message || error.message || 'Unknown error occurred';

    throw new Error(`Submission failed: ${message}`); 
  }
};
