import { useState } from 'react';
import { submitContactForm } from '../services/api';

export const useContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: 'loading', message: 'Sending...' });

    const result = await submitContactForm(formData);

    if (result.success) {
      setSubmitStatus({ type: 'success', message: 'Message sent successfully!' });
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus({ type: '', message: '' }), 3000);
    } else {
      setSubmitStatus({ type: 'error', message: 'Failed to send message. Please try again.' });
    }
  };

  return { formData, submitStatus, handleChange, handleSubmit };
};