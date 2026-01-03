const API_BASE_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

export async function fetchWordDefinition(word) {
  try {
    const response = await fetch(`${API_BASE_URL}/${word}`);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Word not found');
      }
      throw new Error('Failed to fetch definition');
    }

    const data = await response.json();
    return data[0]; // API returns array, we take first result
  } catch (error) {
    throw error;
  }
}