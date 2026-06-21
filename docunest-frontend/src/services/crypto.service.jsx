/**
 * Crypto Service - For encryption/decryption operations
 */

export const cryptoService = {
  /**
   * Encrypt data using base64
   */
  encrypt: (data) => {
    return btoa(JSON.stringify(data));
  },

  /**
   * Decrypt data using base64
   */
  decrypt: (data) => {
    try {
      return JSON.parse(atob(data));
    } catch (error) {
      console.error('Decryption error:', error);
      return null;
    }
  },
};

export default cryptoService;
