/**
 * Auth Reducer - Handles authentication state
 */

const initialState = {
  user: null,
  token: null,
  isLoading: false,
  error: null,
};

export const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'AUTH_LOGIN_REQUEST':
      return { ...state, isLoading: true, error: null };

    case 'AUTH_LOGIN_SUCCESS':
      return {
        ...state,
        isLoading: false,
        user: action.payload.user,
        token: action.payload.token,
      };

    case 'AUTH_LOGIN_FAILURE':
      return { ...state, isLoading: false, error: action.payload };

    case 'AUTH_LOGOUT':
      return initialState;

    default:
      return state;
  }
};

export default authReducer;
