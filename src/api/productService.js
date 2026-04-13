import apiClient from './api';

export const getProductList = async () => {
  try {
    const response = await apiClient.get('task_api.php');

    return response.data;
  } catch (error) {
    console.log('Error fetching product list:', error?.response || error.message);
    throw error;
  }
};


export const getProductDetail = async (productId) => {
  try {

    const response = await apiClient.post(
      'task_api.php',
      `product_id=${productId}`,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          apikey: 'pixel',
        },
      }
    );

    return response.data;

  } catch (error) {
    console.log(
      'Error fetching product detail:',
      error?.response?.data || error.message
    );
    throw error;
  }
};