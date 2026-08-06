/**
 * Maps Service - Google Maps Integration
 * 
 * Uses the Google Maps API key from environment variables.
 * For server-side calculations, we use the distance calculation.
 * Actual map rendering and UI components will be on the frontend.
 */

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param {Array} coords1 - [longitude, latitude]
 * @param {Array} coords2 - [longitude, latitude]
 * @returns {number} Distance in kilometers
 */
const calculateDistance = (coords1, coords2) => {
  const [lng1, lat1] = coords1;
  const [lng2, lat2] = coords2;
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
};

/**
 * Calculate estimated travel time (simplified)
 * @param {number} distanceKm - Distance in kilometers
 * @param {string} mode - Travel mode (driving, walking, ambulance)
 * @returns {number} Estimated time in minutes
 */
const calculateETA = (distanceKm, mode = 'driving') => {
  const speeds = {
    driving: 40, // km/h average city speed
    ambulance: 50, // km/h (with lights)
    walking: 5, // km/h
    emergency: 60, // km/h emergency response
  };

  const speed = speeds[mode] || speeds.driving;
  const hours = distanceKm / speed;
  return Math.round(hours * 60);
};

/**
 * Format coordinates for Google Maps
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {Object} Formatted location object
 */
const formatLocation = (lat, lng) => {
  return {
    lat,
    lng,
    coordinates: [lng, lat], // GeoJSON format
  };
};

/**
 * Generate Google Maps embed URL
 * @param {Array} origin - [lat, lng]
 * @param {Array} destination - [lat, lng]
 * @returns {string} Google Maps embed URL
 */
const getMapsEmbedUrl = (origin, destination) => {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY || 'placeholder_key';
  return `https://www.google.com/maps/embed/v1/directions?key=${apiKey}&origin=${origin[0]},${origin[1]}&destination=${destination[0]},${destination[1]}&mode=driving`;
};

/**
 * Get Google Maps static map URL
 * @param {Array} center - [lat, lng]
 * @param {number} zoom - Zoom level (1-20)
 * @returns {string} Static map URL
 */
const getStaticMapUrl = (center, zoom = 14) => {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY || 'placeholder_key';
  return `https://maps.googleapis.com/maps/api/staticmap?center=${center[0]},${center[1]}&zoom=${zoom}&size=600x400&key=${apiKey}`;
};

/**
 * Find nearby entities within radius
 * @param {Array} center - [longitude, latitude]
 * @param {number} maxDistance - Max distance in meters
 * @param {string} collection - MongoDB collection name
 * @returns {Object} MongoDB geospatial query
 */
const getNearbyQuery = (center, maxDistance = 5000, collection = 'Hospital') => {
  return {
    location: {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: center,
        },
        $maxDistance: maxDistance,
      },
    },
  };
};

/**
 * Get Google Maps Directions URL for navigation
 */
const getNavigationUrl = (destinationLat, destinationLng, originLat = null, originLng = null) => {
  const origin = originLat && originLng ? `${originLat},${originLng}` : '';
  const dest = `${destinationLat},${destinationLng}`;
  return `https://www.google.com/maps/dir/${origin}/${dest}`;
};

module.exports = {
  calculateDistance,
  calculateETA,
  formatLocation,
  getMapsEmbedUrl,
  getStaticMapUrl,
  getNearbyQuery,
  getNavigationUrl,
};

