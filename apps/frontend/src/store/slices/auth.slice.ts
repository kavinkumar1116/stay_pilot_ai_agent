import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AuthState {
  isAuthenticated: boolean;
  userId: string | null;
  tenantId: string | null;
  role: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  userId: null,
  tenantId: null,
  role: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<{ userId: string; tenantId: string; role: string }>) {
      state.isAuthenticated = true;
      state.userId = action.payload.userId;
      state.tenantId = action.payload.tenantId;
      state.role = action.payload.role;
    },
    clearSession(state) {
      state.isAuthenticated = false;
      state.userId = null;
      state.tenantId = null;
      state.role = null;
    },
  },
});

export const { setSession, clearSession } = authSlice.actions;
export default authSlice.reducer;
