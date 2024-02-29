const mongoliaMapData = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        id: 'MN-1',
        properties: {
          name: 'Province 1',
          value: 1000000 // Population or any other value you want to represent
        },
        geometry: {
          type: 'Polygon',
          coordinates: [
            [
              [88.125, 47.849], // Example coordinate 1
              [88.321, 47.899], // Example coordinate 2
              [88.268, 47.717], // Example coordinate 3
              [88.125, 47.849]  // Closing coordinate (same as the first)
            ]
          ]
        }
      },
      // Add more features for other provinces as needed
    ]
  };
  
  export default mongoliaMapData;
  