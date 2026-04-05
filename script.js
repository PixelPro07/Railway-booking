// Sample train data (in a real application, this would come from a backend API)
const trains = [
    { number: "12345", name: "Rajdhani Express", source: "Mumbai", destination: "Delhi", duration: "16 hrs" },
    { number: "67890", name: "Shatabdi Express", source: "Bangalore", destination: "Chennai", duration: "6 hrs" }
];

// Function to search trains
function searchTrains() {
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const date = document.getElementById('date').value;
    const travelClass = document.getElementById('class').value;

    if (!from || !to || !date) {
        alert('Please fill in all required fields');
        return;
    }

    // In a real application, this would make an API call to get train results
    alert(`Searching for trains from ${from} to ${to} on ${date} in ${travelClass}`);
}

// Function to check train schedule
function checkSchedule() {
    const trainNumber = document.getElementById('trainNumber').value;
    
    if (!trainNumber) {
        alert('Please enter a train number');
        return;
    }

    // In a real application, this would make an API call to get train schedule
    const train = trains.find(t => t.number === trainNumber);
    if (train) {
        alert(`Train ${train.name} (${train.number}) runs from ${train.source} to ${train.destination}. Duration: ${train.duration}`);
    } else {
        alert('Train not found');
    }
}

// Function to check PNR status
function checkPNR() {
    const pnrNumber = document.getElementById('pnrNumber').value;
    
    if (!pnrNumber) {
        alert('Please enter a PNR number');
        return;
    }

    // In a real application, this would make an API call to check PNR status
    alert(`Checking PNR status for ${pnrNumber}`);
}

// Add autocomplete functionality for station inputs (simplified version)
const stations = [
    "Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Hyderabad", 
    "Pune", "Ahmedabad", "Jaipur", "Lucknow"
];

function setupAutocomplete() {
    const fromInput = document.getElementById('from');
    const toInput = document.getElementById('to');

    [fromInput, toInput].forEach(input => {
        input.addEventListener('input', function() {
            const value = this.value.toLowerCase();
            const matches = stations.filter(station => 
                station.toLowerCase().includes(value)
            );
            
            // In a real application, you would show these matches in a dropdown
            console.log('Matching stations:', matches);
        });
    });
}

// Initialize autocomplete when page loads
document.addEventListener('DOMContentLoaded', setupAutocomplete);
