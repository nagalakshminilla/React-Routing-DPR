// Authentication utility
export const auth = {
  // Check if user is logged in
  isLoggedIn: () => {
    try {
      return localStorage.getItem('isLoggedIn') === 'true';
    } catch (error) {
      console.error('Error accessing localStorage:', error);
      return false;
    }
  },

  // Login function
  login: (email, password) => {
    const validEmail = 'admin@gmail.com';
    const validPassword = 'admin@123';

    if (email === validEmail && password === validPassword) {
      try {
        localStorage.setItem('isLoggedIn', 'true');
        return { success: true };
      } catch (error) {
        console.error('Error saving to localStorage:', error);
        return { success: false, message: 'Storage error' };
      }
    }
    return { success: false, message: 'Invalid email or password' };
  },

  // Logout function
  logout: () => {
    try {
      localStorage.removeItem('isLoggedIn');
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
};