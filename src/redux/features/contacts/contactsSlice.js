import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    getContacts,
    addContactApi,
    updateContactApi,
    deleteContactApi,
} from "../../../services/contactService";

// Fetch contacts from API
export const fetchContacts = createAsyncThunk(
    "contacts/fetchContacts",
    async (_, thunkAPI) => {
        try {
            const users = await getContacts();

            return users.map((user) => ({
                id: user.id,
                name: `${user.firstName} ${user.lastName}`,
                email: user.email,
                phone: user.phone,
                company: user.company?.name || "",
                avatar: user.image,
                createdAt: user.birthDate,
                category: "Work",
                isFavorite: false,
            }));
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                    error.message ||
                    "Failed to fetch contacts",
            );
        }
    },
);

// Add contact
export const createContact = createAsyncThunk(
    "contacts/createContact",
    async (contact, thunkAPI) => {
        try {
            const response = await addContactApi(contact);

            return {
                ...contact,
                id: response.id,
                isFavorite: false,
            };
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                    error.message ||
                    "Failed to add contact",
            );
        }
    },
);

// Update contact
export const editContact = createAsyncThunk(
    "contacts/editContact",
    async (contact, thunkAPI) => {
        try {
            await updateContactApi(contact.id, contact);

            return contact;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                    error.message ||
                    "Failed to update contact",
            );
        }
    },
);

// Delete contact
export const removeContact = createAsyncThunk(
    "contacts/removeContact",
    async (id, thunkAPI) => {
        try {
            await deleteContactApi(id);
            return id;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                    error.message ||
                    "Failed to delete contact",
            );
        }
    },
);

const initialState = {
    contacts: [],
    loading: false,
    error: null,
    operationLoading: false,
    operationError: null,
};

const contactSlice = createSlice({
    name: "contacts",
    initialState,

    reducers: {
        toggleFavorite: (state, action) => {
            const contact = state.contacts.find(
                (contact) => contact.id === action.payload,
            );

            if (contact) {
                contact.isFavorite = !contact.isFavorite;
            }
        },
        clearOperationError: (state) => {
            state.operationError = null;
        },
    },

    extraReducers: (builder) => {
        builder
            // Fetch contacts
            .addCase(fetchContacts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchContacts.fulfilled, (state, action) => {
                state.loading = false;
                state.contacts = action.payload;
            })
            .addCase(fetchContacts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Create contact
            .addCase(createContact.pending, (state) => {
                state.operationLoading = true;
                state.operationError = null;
            })
            .addCase(createContact.fulfilled, (state, action) => {
                state.operationLoading = false;
                state.contacts.unshift(action.payload);
            })
            .addCase(createContact.rejected, (state, action) => {
                state.operationLoading = false;
                state.operationError = action.payload;
            })

            // Edit contact
            .addCase(editContact.pending, (state) => {
                state.operationLoading = true;
                state.operationError = null;
            })
            .addCase(editContact.fulfilled, (state, action) => {
                state.operationLoading = false;

                const index = state.contacts.findIndex(
                    (contact) => contact.id === action.payload.id,
                );

                if (index !== -1) {
                    state.contacts[index] = {
                        ...state.contacts[index],
                        ...action.payload,
                    };
                }
            })
            .addCase(editContact.rejected, (state, action) => {
                state.operationLoading = false;
                state.operationError = action.payload;
            })

            // Delete contact
            .addCase(removeContact.pending, (state) => {
                state.operationLoading = true;
                state.operationError = null;
            })
            .addCase(removeContact.fulfilled, (state, action) => {
                state.operationLoading = false;

                state.contacts = state.contacts.filter(
                    (contact) => contact.id !== action.payload,
                );
            })
            .addCase(removeContact.rejected, (state, action) => {
                state.operationLoading = false;
                state.operationError = action.payload;
            });
    },
});

export const { toggleFavorite, clearOperationError } = contactSlice.actions;

export default contactSlice.reducer;
