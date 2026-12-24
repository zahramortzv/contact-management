import api from "./api";

// Get all contacts
export const getContacts = async () => {
    const response = await api.get("/users?limit=30");
    return response.data.users;
};

// Add a new contact
export const addContactApi = async (contact) => {
    const response = await api.post("/users/add", contact);
    return response.data;
};

// Update an existing contact
export const updateContactApi = async (id, contact) => {
    const response = await api.put(`/users/${id}`, contact);
    return response.data;
};

// Delete a contact
export const deleteContactApi = async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
};
