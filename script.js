// DOM elements
const loadingEl = document.getElementById('loading');
const profileEl = document.getElementById('profile');
const generateBtn = document.getElementById('generate-btn');
const userPhoto = document.getElementById('user-photo');
const userName = document.getElementById('user-name');
const userEmail = document.getElementById('user-email');
const userPhone = document.getElementById('user-phone');
const userLocation = document.getElementById('user-location');
const userAge = document.getElementById('user-age');

// API endpoint
const API_URL = 'https://randomuser.me/api/';

// Fetch random user function
async function fetchRandomUser() {
    try {
        // Show loading, hide profile, disable button
        loadingEl.style.display = 'block';
        profileEl.style.display = 'none';
        generateBtn.disabled = true;

        // Fetch data from API
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        const user = data.results[0]; // API returns array with one user

        // Update UI with user data
        displayUser(user);
        
    } catch (error) {
        console.error('Error fetching user:', error);
        alert('Failed to fetch user. Please try again.');
        
        // Show error state
        loadingEl.textContent = 'Error loading data. Click button to try again.';
    } finally {
        // Re-enable button
        generateBtn.disabled = false;
    }
}

// Display user data in UI
function displayUser(user) {
    // Hide loading, show profile
    loadingEl.style.display = 'none';
    profileEl.style.display = 'block';

    // Set user data
    userPhoto.src = user.picture.large;
    userName.textContent = `${user.name.first} ${user.name.last}`;
    userEmail.textContent = user.email;
    userPhone.textContent = user.phone;
    
    // Format location
    const location = `${user.location.city}, ${user.location.country}`;
    userLocation.textContent = location;
    
    // Calculate age from date of birth
    const age = user.dob.age;
    userAge.textContent = `${age} years`;
}

// Event listener for button
generateBtn.addEventListener('click', fetchRandomUser);

// Fetch first user when page loads
fetchRandomUser();