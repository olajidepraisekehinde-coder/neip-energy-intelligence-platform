const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiRequest = async (endpoint) => {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`);

        if (!response.ok) {
            throw new Error(`Request failed with status: ${response.status}`);
        }

        const result = await response.json();

        return result;

    } catch (error) {
        console.error("API Request Error:", error);
        throw error;
    }
};

export default apiRequest;

// The code handles

// ends HTTP requests.
// Checks HTTP response status.
// Parses JSON.
// Logs errors and passes them back to the caller.