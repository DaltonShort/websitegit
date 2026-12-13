import { createContext, useContext } from 'react';

export const AuthContext = createContext({ user: null, isAdmin: false, ready: false });

export const useAuth = () => useContext(AuthContext);
