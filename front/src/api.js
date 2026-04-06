const API_URL = 'http://localhost:8080'; 


export const fetchUsers = async () => {
  try {
    const response = await fetch(`${API_URL}/users`, {headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }});
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error("Greška prilikom dobijanja korisnika:", error);
  }
};

export const fetchDoctors = async () => {
  try {
    const response = await fetch(`${API_URL}/users?role=DOCTOR`, {headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }});
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error("Greška prilikom dobijanja doktora:", error);
  }
};



export const fetchPrescriptions = async (userId) => {
  try {
    const response = await fetch(`${API_URL}/prescriptions?userId=${userId}`, {headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }});
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error("Greška prilikom dobijanja recepata:", error);
  }
};


export const fetchAppointments = async (userId) => {
  try {
    const response = await fetch(`${API_URL}/appointments?patientId=${userId}`, {headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }});
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error("Greška prilikom dobijanja pregleda:", error);
  }
};


export const addAppointment = async (appointment) => {
  try {
    const response = await fetch(`${API_URL}/appointments`, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + localStorage.getItem('token'),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(appointment),
    });
    return await response.json();
  } catch (error) {
    console.error("Greška prilikom dodavanja pregleda:", error);
  }
};


export const addPrescription = async (prescription) => {
  try {
    const response = await fetch(`${API_URL}/prescriptions`, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + localStorage.getItem('token'),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(prescription),
    });
    return await response.json();
  } catch (error) {
    console.error("Greška prilikom dodavanja recepta:", error);
  }
};