/**
 * Mock cafe API - returns sample cafe data for demonstration.
 * In a real implementation, this would query Google Places API, Yelp API, etc.
 */

const mockCafes = [
  { name: 'The Rolling Bean', address: '123 Queen St W, Toronto, ON', distance: 0.8 },
  { name: "Philosopher's Stone", address: '456 Bay St, Toronto, ON', distance: 1.2 },
  { name: 'Kaffa', address: '789 Yonge St, Toronto, ON', distance: 2.1 },
  { name: 'Grey Matter', address: '101 Spadina Ave, Toronto, ON', distance: 1.5 },
  { name: 'On the Go', address: '555 College St, Toronto, ON', distance: 3.0 },
];

/**
 * Fetch cafes near the given location within the specified radius.
 * @param {string} location - City or area name (e.g., "Toronto, ON")
 * @param {number} radius - Search radius in meters
 * @returns {Array} Array of cafe objects with name, address, and distance
 */
function fetchCafes(location, radius) {
  // Filter mock data based on location keyword match
  const locationLower = location.toLowerCase();
  const filtered = mockCafes.filter((cafe) =>
    cafe.address.toLowerCase().includes(locationLower) || cafe.name.toLowerCase().includes(locationLower)
  );

  // If no matches, return all mock cafes (or could return empty)
  return filtered.length > 0 ? filtered : mockCafes;
}

module.exports = { fetchCafes };