/**
 * Test script to populate train data
 * Run this from backend folder: node utils/testTrains.js
 */

const API_URL = "https://final-year-project-mobile-app-backe.vercel.app/api/trains/update-location";

// Sample train data
const sampleTrains = [
  {
    trainId: "TR001",
    trainName: "Express North",
    latitude: 7.2906,
    longitude: 80.6337,
    status: "On Time",
    nextStop: "Kandy",
    currentStop: "Colombo",
    speed: 85,
    passengers: 150
  },
  {
    trainId: "TR002",
    trainName: "South Express",
    latitude: 6.0535,
    longitude: 80.2210,
    status: "On Time",
    nextStop: "Matara",
    currentStop: "Galle",
    speed: 75,
    passengers: 120
  },
  {
    trainId: "TR003",
    trainName: "Hill Country Express",
    latitude: 6.9497,
    longitude: 80.7891,
    status: "Delayed",
    nextStop: "Nuwara Eliya",
    currentStop: "Peradeniya",
    speed: 60,
    passengers: 95
  },
  {
    trainId: "TR004",
    trainName: "Coastal Express",
    latitude: 6.8406,
    longitude: 79.8711,
    status: "On Time",
    nextStop: "Mount Lavinia",
    currentStop: "Colombo Fort",
    speed: 65,
    passengers: 140
  },
  {
    trainId: "TR005",
    trainName: "Eastern Express",
    latitude: 7.9403,
    longitude: 81.0188,
    status: "On Time",
    nextStop: "Polonnaruwa",
    currentStop: "Habarana",
    speed: 70,
    passengers: 110
  }
];

async function postTrain(trainData) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(trainData)
    });

    if (!response.ok) {
       const errorText = await response.text();
       throw new Error(`HTTP error! status: ${response.status}, body: ${errorText}`);
    }

    const result = await response.json();
    console.log(`✓ ${trainData.trainName}: ${result.message}`);
    return result;
  } catch (error) {
    console.error(`✗ Error posting ${trainData.trainName}:`, error.message);
  }
}

async function populateTrains() {
  console.log("🚂 Populating sample train data to Vercel backend...\n");
  console.log(`🔗 API URL: ${API_URL}\n`);
  
  for (const train of sampleTrains) {
    await postTrain(train);
    // Small delay between API calls to not overwhelm the server log
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  console.log("\n✓ All trains populated successfully!");
}

// Run the population
populateTrains().catch(console.error);
