


let donorsData = [
	{
		"name": "Akash Tiwari \n RegNo. 001 \n Email: akashtiwari@gmail.com",
		"T":10,
		"bloodType": "A+",
		"organs": ["Heart", "Liver"]
	},
	{
		"name": "Aditya Shukla \n RegNo. 002 \n Email: adityashukla@gmail.com",
		"T":11,
		"bloodType": "B-",
		"organs": ["Kidney", "Lung"]
	},
	{
		"name": "Harsh Mishra \n RegNo. 003 \n Email: harshmishra@gmail.com",
		"T":12,
		"bloodType": "O+",
		"organs": ["Liver", "Kidney"]
	},
	{
		"name": "Ananya S \n RegNo. 004 \n Email: ananyas@gmail.com",
		"T":13,
		"bloodType": "A+",
		"organs": ["Heart","Kidney"]
	},
	{
		"name": "Aryan Chopra \n RegNo. 567 \n Email: aryanchopra81@yahoo.com",
		"T": 8,
		"bloodType": "AB+",
		"organs": ["Kidney", "Heart", "Lung"]
	},
	{
			"name": "Priya Saxena \n RegNo. 234 \n Email: priyasaxena45@outlook.com",
			"T": 13,
			"bloodType": "O-",
			"organs": ["Pancreas", "Liver"]
	},
	{
			"name": "Harsh Verma \n RegNo. 789 \n Email: harshverma88@hotmail.com",
			"T": 10,
			"bloodType": "B-",
			"organs": ["Kidney", "Liver", "Heart"]
	},
	{
				"name": "Riya Jain \n RegNo. 456 \n Email: riyajain29@gmail.com",
				"T": 5,
				"bloodType": "A+",
				"organs": ["Heart", "Lung", "Kidney", "Bone Marrow"]
	},
	{
				"name": "Aditya Goyal \n RegNo. 123 \n Email: adityagoyal72@gmail.com",
				"T": 17,
				"bloodType": "AB-",
				"organs": ["Liver", "Pancreas", "Bone Marrow"]
	}
];
// Function to simulate login process
function simulateLogin() {
	// Create a full-screen overlay
	const overlay = document.createElement('div');
	overlay.style.position = 'fixed';
	overlay.style.top = '0';
	overlay.style.left = '0';
	overlay.style.width = '100%';
	overlay.style.height = '100%';
	overlay.style.backgroundColor = 'rgba(0, 0, 0, 1)'; // Black with 80% opacity
	document.body.appendChild(overlay);

	// Display "Logging in" message
	const loginMessage = document.createElement('div');
	loginMessage.textContent = "";
	loginMessage.style.color = '#fff'; // White text color
	loginMessage.style.fontSize = '24px';
	loginMessage.style.position = 'absolute';
	loginMessage.style.top = '50%';
	loginMessage.style.left = '50%';
	loginMessage.style.transform = 'translate(-50%, -50%)';
	document.body.appendChild(loginMessage);

	// Show loading animation
	const loadingSpinner = document.createElement('div');
	loadingSpinner.classList.add('loading-spinner');
	document.body.appendChild(loadingSpinner);

	// After 3 seconds, remove the overlay and show the dashboard
	setTimeout(() => {
		// Remove the overlay, message, and loading animation
		overlay.remove();
		loginMessage.remove();
		loadingSpinner.remove();

		// Show the dashboard
		showDashboard();
	}, 2000);
}


// Function to find matching donors
function findMatchingDonors(bloodType, organsRequired) {
    return donorsData.filter(donor => {
        return donor.bloodType === bloodType &&
               organsRequired.every(requiredOrgan => donor.organs.includes(requiredOrgan.trim()));
    });
}

function matchOrgans() {
	
	document.getElementById('InfoContainer').style.display = 'none';
    // Simulate login before matching organs
    simulateLogin();

    const bloodType = document.getElementById('bloodType').value.trim();
    const organsRequired = document.getElementById('organsRequired').value.trim().split(',');

    console.log('Blood Type:', bloodType);
    console.log('Organs Required:', organsRequired);

    const matchingDonors = findMatchingDonors(bloodType, organsRequired);

    console.log('Matching Donors:', matchingDonors);

    const sortedMatchingDonors = matchingDonors.sort((a, b) => b.T - a.T); // Sort donors by time left in descending order

    console.log('Sorted Matching Donors:', sortedMatchingDonors);

    const matchingDonorsList = document.getElementById('matchingDonorsList');
    matchingDonorsList.innerHTML = ''; // Clear previous results

    if (sortedMatchingDonors.length > 0) {document.getElementById('notfound').style.display = 'none';
        sortedMatchingDonors.forEach(donor => {
            // Create a container for each donor
            const donorContainer = document.createElement('div');
            donorContainer.classList.add('donor-container');

            // Create a box to display donor information
            const donorBox = document.createElement('div');
            donorBox.classList.add('donor-box');
            donorBox.innerHTML = donor.name.replace(/\n/g, '<br>') + ` (Organ Viable Duration: ${donor.T} Days)`;
            donorContainer.appendChild(donorBox);

            // Append a line break after each donor's name
            donorContainer.appendChild(document.createElement('br'));

            // Create a box to display information about the importance of acting fast
            const importanceBox = document.createElement('div');
            importanceBox.classList.add('importance-box');
            importanceBox.textContent = " ";
            donorContainer.appendChild(importanceBox);

            matchingDonorsList.appendChild(donorContainer);
        });
        document.getElementById('organDonationInfo').style.display = 'none';
		document.getElementById('InfoContainer').style.display = 'none';
        document.getElementById('matchingDonorsContainer').classList.remove('hidden');
    } else {
		document.getElementById('notfound').style.display = 'run-in';
		document.getElementById('notfound').classList.remove('hidden');
        alert('No matching donors found.');
    }
}




// Other functions like login(), showDashboard(), logout() remain unchanged

// Function to handle successful login
function login() {
	
	document.getElementById('InfoContainer').style.display = 'none';
	simulateLogin();
 // Show loading animation
	document.getElementById('loadingSpinner').style.display = 'block';

   // Simulating a 2-second delay for the login process
	const usernameInput = document.getElementById('username').value;
	const passwordInput = document.getElementById('password').value;
   

	// Simulated login (replace with actual login logic)
	if ((usernameInput === 'user' && passwordInput === 'pass')||(usernameInput === 'ystg' && passwordInput === '1234')||(usernameInput === 'ltce' && passwordInput === '1234')) {
   

		currentUser = usernameInput;
		document.getElementById('loggedInUser').innerText = currentUser;
		document.getElementById('loginContainer').classList.add('hidden');
		document.getElementById('dashboard').classList.remove('hidden');
	} else {
       
		alert('Invalid username or password');
	}

	readJSON();
	showDashboard();
}


// Function to show dashboard
function showDashboard() {
 setTimeout(() => {
	// Code to execute after 2 seconds
}, 2000);

	// Your existing code to show dashboard after successful login
}

function logout() {
	// Create a full-screen overlay
	const overlay = document.createElement('div');
	overlay.style.position = 'fixed';
	overlay.style.top = '0';
	overlay.style.left = '0';
	overlay.style.width = '100%';
	overlay.style.height = '100%';
	overlay.style.backgroundColor = 'rgba(0, 0, 0, 1)'; // Black with 80% opacity
	document.body.appendChild(overlay);

	// Display "Logging out" message
	const logoutMessage = document.createElement('div');
	logoutMessage.textContent = "";
	logoutMessage.style.color = '#fff'; // White text color
	logoutMessage.style.fontSize = '24px';
	logoutMessage.style.position = 'absolute';
	logoutMessage.style.top = '50%';
	logoutMessage.style.left = '50%';
	logoutMessage.style.transform = 'translate(-50%, -50%)';
	document.body.appendChild(logoutMessage);

	// Show loading animation
	const loadingSpinner = document.createElement('div');
	loadingSpinner.classList.add('loading-spinner');
	document.body.appendChild(loadingSpinner);

	// After 5 seconds, remove the overlay and close the window
	setTimeout(() => {
		// Remove the overlay, message, and loading animation
		overlay.remove();
		logoutMessage.remove();
		loadingSpinner.remove();

		// Close the window
		window.close();
	}, 5000);
}
function showSystemInfo() {
    // Show the system information container
    document.getElementById("systemInfoContainer").classList.remove("hidden");
}
