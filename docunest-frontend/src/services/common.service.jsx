/**
 * Common Service - Utility functions for API calls and data manipulation
 */

export const commonService = {
  /**
   * Format error response
   */
  formatError: (error) => {
    if (error.response?.data?.message) {
      return error.response.data.message;
    }
    return error.message || 'An error occurred';
  },

  /**
   * Format success response
   */
  formatSuccess: (data) => {
    return {
      success: true,
      data,
    };
  },
};

export default commonService;
