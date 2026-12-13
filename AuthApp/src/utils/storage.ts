import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserData } from '../types/auth';

const USER_KEY = '@registered_user';
const LOGIN_STATUS_KEY = '@is_logged_in';

export const saveUser = async (userData: UserData): Promise<boolean> => {
  try {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(userData));
    return true;
  } catch (error) {
    console.log('Error saving user:', error);
    return false;
  }
};

export const getUser = async (): Promise<UserData | null> => {
  try {
    const jsonValue = await AsyncStorage.getItem(USER_KEY);
    return jsonValue != null ? (JSON.parse(jsonValue) as UserData) : null;
  } catch (error) {
    console.log('Error reading user:', error);
    return null;
  }
};

export const setLoginStatus = async (status: boolean): Promise<void> => {
  try {
    if (status) {
      await AsyncStorage.setItem(LOGIN_STATUS_KEY, 'true');
    } else {
      // ફાઇલની જરૂરિયાત મુજબ removeItem નો ઉપયોગ
      await AsyncStorage.removeItem(LOGIN_STATUS_KEY);
    }
  } catch (error) {
    console.log('Error updating login status:', error);
  }
};

export const getLoginStatus = async (): Promise<boolean> => {
  try {
    const status = await AsyncStorage.getItem(LOGIN_STATUS_KEY);
    return status === 'true';
  } catch (error) {
    console.log('Error reading login status:', error);
    return false;
  }
};
