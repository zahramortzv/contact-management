import { createSlice } from "@reduxjs/toolkit";
import contactData from "../../../data/contacts";

const initialState = {
    contacts: contactData,
};

const contactSlice = createSlice({
    name: "contacts",
    initialState,
    reducers: {
        addContact: (state, action) => {
            state.contacts.push(action.payload);
        },

        deleteContact: (state, action) => {
            state.contacts = state.contacts.filter(
                (contact) => contact.id !== action.payload,
            );
        },

        updateContact: (state, action) => {
            const index = state.contacts.findIndex(
                (contact) => contact.id === action.payload.id,
            );

            if (index !== -1) {
                state.contacts[index] = action.payload;
            }
        },

        toggleFavorite: (state, action) => {
            const contact = state.contacts.find(
                (contact) => contact.id === action.payload,
            );

            if (contact) {
                contact.isFavorite = !contact.isFavorite;
            }
        },
    },
});

export const { addContact, deleteContact, updateContact, toggleFavorite } =
    contactSlice.actions;
export default contactSlice.reducer;
