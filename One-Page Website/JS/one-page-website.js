
// Get the lightbox elements
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");

// Get all pictures inside the Pictures section
const images = document.querySelectorAll("#pictures img");

// Open the lightbox when an image is clicked
images.forEach(function(image) {

    image.addEventListener("click", function() {

        // Get the large image
        const largeImage = image.getAttribute("data-large");

        // Display the large image
        lightboxImage.src = largeImage;
        lightboxImage.alt = image.alt;

        // Show the lightbox
        lightbox.style.display = "flex";

    });

});

// Close the lightbox when clicked
lightbox.addEventListener("click", function() {

    lightbox.style.display = "none";

    // Clear the image
    lightboxImage.src = "";

});
