
import { AdminUser } from '../services/authService';

export type RootStackParamList = {
  Login: undefined;
  Dashboard: {
    user: AdminUser;
  };
};
