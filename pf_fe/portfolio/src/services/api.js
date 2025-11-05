import { API_BASE_URL, ENDPOINTS } from '../utils/constants';

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || 'Request failed');
  }
  return response.json();
};

// Changed from fetchGitHubRepos to fetchProjects
export const fetchProjects = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}${ENDPOINTS.PROJECTS}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return await handleResponse(response);
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
};

export const fetchBlogs = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}${ENDPOINTS.BLOG}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return await handleResponse(response);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return [];
  }
};

export const submitContactForm = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}${ENDPOINTS.CONTACT}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });
    
    await handleResponse(response);
    return { success: true };
  } catch (error) {
    console.error('Error submitting contact form:', error);
    return { success: false, error: error.message };
  }
};