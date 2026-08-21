import React from 'react';

function LocationBtn({ onLocationFetch }) {
  const handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        onLocationFetch({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      });
    }
  };

  return (
    <button onClick={handleLocation}>Current Location</button>
  );
}

export default LocationBtn;