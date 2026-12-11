import axios from 'axios';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/$/, '');

export const sendEmail = async (formData) => {
  try {
    const endpoint = `${API_URL}/api/send-email`;
    console.log('Sending email to:', endpoint);
    console.log('Form data:', formData);
    
    const response = await axios.post(endpoint, {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    console.log('Email response:', response.data);
    return {
      success: true,
      message: response.data.message
    };
  } catch (error) {
    console.error('Error sending email:', error);
    console.error('Error status:', error.response?.status);
    console.error('Error response data:', error.response?.data);
    console.error('Full error:', JSON.stringify(error.response?.data, null, 2));
    
    const errorMessage = error.response?.data?.message || error.message || 'Failed to send email';
    console.error('Final error message:', errorMessage);
    
    return {
      success: false,
      message: errorMessage
    };
  }
};
