import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const savedDonors = JSON.parse(localStorage.getItem('blood_bank_donors') || '[]');
    const savedRequests = JSON.parse(localStorage.getItem('blood_bank_requests') || '[]');
    
    if (savedDonors.length === 0) {
      const initialDonors = [
        { id: 1, name: 'Alice Smith', age: 28, email: 'alice@example.com', phone: '123-456-7890', bloodGroup: 'O+', ailments: 'None' },
        { id: 2, name: 'Bob Johnson', age: 34, email: 'bob@example.com', phone: '234-567-8901', bloodGroup: 'A-', ailments: 'None' },
        { id: 3, name: 'Charlie Brown', age: 22, email: 'charlie@example.com', phone: '345-678-9012', bloodGroup: 'B+', ailments: 'Seasonal Allergies' }
      ];
      setDonors(initialDonors);
      localStorage.setItem('blood_bank_donors', JSON.stringify(initialDonors));
    } else {
      setDonors(savedDonors);
    }
    
    setRequests(savedRequests);
  }, []);

  const addDonor = (donor) => {
    const newDonors = [...donors, { ...donor, id: Date.now() }];
    setDonors(newDonors);
    localStorage.setItem('blood_bank_donors', JSON.stringify(newDonors));
  };

  const updateDonor = (id, updatedDonor) => {
    const newDonors = donors.map(d => d.id === id ? { ...updatedDonor, id } : d);
    setDonors(newDonors);
    localStorage.setItem('blood_bank_donors', JSON.stringify(newDonors));
  };

  const deleteDonor = (id) => {
    const newDonors = donors.filter(d => d.id !== id);
    setDonors(newDonors);
    localStorage.setItem('blood_bank_donors', JSON.stringify(newDonors));
  };

  const addRequest = (request) => {
    const newRequests = [...requests, { ...request, id: Date.now(), status: 'pending', timestamp: new Date().toISOString() }];
    setRequests(newRequests);
    localStorage.setItem('blood_bank_requests', JSON.stringify(newRequests));
  };

  const updateRequestStatus = (id, status) => {
    const newRequests = requests.map(r => r.id === id ? { ...r, status } : r);
    setRequests(newRequests);
    localStorage.setItem('blood_bank_requests', JSON.stringify(newRequests));
  };

  return (
    <DataContext.Provider value={{ 
      donors, addDonor, updateDonor, deleteDonor,
      requests, addRequest, updateRequestStatus 
    }}>
      {children}
    </DataContext.Provider>
  );
};
