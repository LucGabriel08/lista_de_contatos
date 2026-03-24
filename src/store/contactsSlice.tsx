import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Contact = {
  id: number;
  nome: string;
  email: string;
  telefone: string;
};

const initialState: Contact[] = [];

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    adicionar: (state, action: PayloadAction<Omit<Contact, "id">>) => {
      state.push({
        id: new Date().getTime(),
        ...action.payload,
      });
    },

    remover: (state, action: PayloadAction<number>) => {
      return state.filter((contact) => contact.id !== action.payload);
    },

    editar: (state, action: PayloadAction<Contact>) => {
      const index = state.findIndex((c) => c.id === action.payload.id);
      if (index >= 0) {
        state[index] = action.payload;
      }
    },
  },
});

export const { adicionar, remover, editar } = contactsSlice.actions;
export default contactsSlice.reducer;
