const galleryImage = document.getElementById("gallery-image");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");


let currentIndex = 0;

function showImage(){
    galleryImage.src = galleryImages[currentIndex].src;
    galleryImage.alt = galleryImages[currentIndex].alt;
}

function showNext(){
    currentIndex++;
    if(currentIndex >= galleryImages.length){
        currentIndex = 0;
    }
    showImage();
}

function showPrev() {
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = galleryImages.length - 1;
    }
    showImage();
}

nextBtn.addEventListener("click", showNext);
prevBtn.addEventListener("click", showPrev);

document.addEventListener("keydown", function (event) {
    if(event.key === "ArrowRight") {
        showNext();
    }
    if (event.key === "ArrowLeft") {
        showPrev();
    }
}); 