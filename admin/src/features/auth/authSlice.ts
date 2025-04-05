import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import AuthService, {
  AuthPayload,
  LoginParams,
  RegisterParams,
} from './authService';
import { User, UserRole } from '../../models';
import ErrorResponse from '@/models/responses/ErrorResponse';
import ThunkError from '@/models/responses/ThunkError';
import AbstractState from '@/models/states/AbstractState';
import {
  handleFulfilledCase,
  handlePendingCase,
  handleRejectedCase,
} from '@/utils/handleBuilderCase';
import { ACCESS_TOKEN_KEY } from '@/utils/constant';
export const register = createAsyncThunk<
  AuthPayload,
  RegisterParams,
  ThunkError
>('auth/register', async (user: RegisterParams, thunkAPI) => {
  try {
    const resp = await AuthService.register(user);
    return resp;
  } catch (error: unknown) {
    return thunkAPI.rejectWithValue(error as ErrorResponse);
  }
});
export const login = createAsyncThunk<AuthPayload, LoginParams, ThunkError>(
  'auth/login',
  async (user: LoginParams, thunkAPI) => {
    try {
      const resp = await AuthService.login(user);
      return resp;
    } catch (error) {
      return thunkAPI.rejectWithValue(error as ErrorResponse);
    }
  }
);

export const logout = createAsyncThunk<AuthPayload, void, ThunkError>(
  'auth/logout',
  async (_, thunkAPI) => {
    try {
      const resp = await AuthService.logout();
      return resp;
    } catch (error) {
      return thunkAPI.rejectWithValue(error as ErrorResponse);
    }
  }
);

export const getProfile = createAsyncThunk<AuthPayload, void, ThunkError>(
  'auth/getProfile',
  async (_, thunkAPI) => {
    try {
      const resp = await AuthService.getProfile();
      return resp;
    } catch (error) {
      return thunkAPI.rejectWithValue(error as ErrorResponse);
    }
  }
);

export type InitStateAuthType = AbstractState & { me: User | null };
const initialState: InitStateAuthType = {
  me: null,
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: '',
};
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCurrentUser(state, action) {
      state.me = action.payload;
    },
    resetAuthState(state) {
      state.isError = false;
      state.isSuccess = false;
      state.isLoading = false;
      state.message = '';
    },
    setUserInfo: (state, action: PayloadAction<User>) => {
      state.me = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, handlePendingCase)
      .addCase(register.fulfilled, (state, action) => {
        handleFulfilledCase(state, action);
      })
      .addCase(register.rejected, handleRejectedCase)
      .addCase(login.pending, handlePendingCase)
      .addCase(login.fulfilled, (state, action) => {
        handleFulfilledCase(state, action);
        if (
          [
            UserRole.ADMIN,
            UserRole.POINT_AGENT,
            UserRole.SETTLEMENT_AGENT,
          ].includes(action.payload.data.role)
        ) {
          state.me = action.payload.data;
          localStorage.setItem(ACCESS_TOKEN_KEY, action.payload.accessToken);
        }
      })
      .addCase(login.rejected, handleRejectedCase)
      .addCase(logout.pending, handlePendingCase)
      .addCase(logout.rejected, handleRejectedCase)
      .addCase(logout.fulfilled, (state, action) => {
        handleFulfilledCase(state, action);
        localStorage.removeItem(ACCESS_TOKEN_KEY);
        state.me = null;
      })
      .addCase(getProfile.pending, handlePendingCase)
      .addCase(getProfile.fulfilled, (state, action) => {
        handleFulfilledCase(state, action);
        if (
          [
            UserRole.ADMIN,
            UserRole.POINT_AGENT,
            UserRole.SETTLEMENT_AGENT,
          ].includes(action.payload.data.role)
        )
          state.me = action.payload.data;
      })
      .addCase(getProfile.rejected, handleRejectedCase);
  },
});
export const { setCurrentUser, resetAuthState, setUserInfo } =
  authSlice.actions;
export default authSlice.reducer;
