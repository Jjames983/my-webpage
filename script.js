// Create an array containing the two photographs

const photos = [
     "images/James1.jpg",
     "images/James2.jpg",
];

// Keep track of the current photograph

let currentPhoto = 0;

// Function to change the photograph

function changePhoto() {

// Move to the next photograph

currentPhoto = (currentPhoto + 1) % photos.length;

// Display the new photograph

document.getElementById("profileImage").src =
photos[currentPhoto];

}