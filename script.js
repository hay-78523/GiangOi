let slideIndex = 0;
let slides = document.getElementsByClassName("slide");
let slideshowInterval;
const music = document.getElementById("music");
const slideshowToggleBtn = document.getElementById("slideshow-toggle-btn");
let userInteracted = false;

// --- Slideshow Logic ---
function showSlides() {
    // Ẩn tất cả các slide
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        // Nếu là video, dừng và đưa về đầu để sẵn sàng cho lần chiếu tiếp theo
        if (slides[i].tagName === "VIDEO") {
            slides[i].pause();
            slides[i].currentTime = 0;
        }
    }
    
    // Chuyển sang slide tiếp theo
    slideIndex++;
    if (slideIndex > slides.length) slideIndex = 1;

    // Hiển thị slide hiện tại
    const currentSlide = slides[slideIndex - 1];
    currentSlide.style.display = "block";
    
    // Nếu là video, phát
    if (currentSlide.tagName === "VIDEO") {
        currentSlide.play();
    }
}

function startSlideshow() {
    if (!slideshowInterval) {
        slideshowInterval = setInterval(showSlides, 5000); // Tự động chuyển sau 5 giây
        slideshowToggleBtn.innerHTML = '⏸️ Dừng tự động';
    }
}

// Khởi tạo (chạy slide đầu tiên và bắt đầu slideshow)
document.addEventListener('DOMContentLoaded', () => {
    if (slides.length > 0) {
         showSlides(); 
         startSlideshow();
    }
});

function nextSlide() {
    // Dừng interval cũ và khởi động lại
    if (slideshowInterval) clearInterval(slideshowInterval);
    showSlides();
    startSlideshow();
}

function prevSlide() {
    // Quay lại 2 bước để hiển thị slide trước đó (vì showSlides sẽ tăng index lên 1)
    if (slideshowInterval) clearInterval(slideshowInterval);
    slideIndex -= 2;
    if (slideIndex < 0) slideIndex = slides.length - 1;
    showSlides();
    startSlideshow();
}

function toggleSlideshow() {
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
        slideshowInterval = null;
        slideshowToggleBtn.innerHTML = '▶️ Chạy tự động';
    } else {
        startSlideshow();
    }
}

// --- Music Autoplay (Kích hoạt khi tương tác lần đầu) ---
document.body.addEventListener('click', function() {
    if (!userInteracted) {
        try {
           // Cố gắng phát nhạc khi có tương tác lần đầu
           music.play().catch(e => console.log("Không thể tự động phát nhạc (cần tương tác thêm): " + e));
        } catch(e) {
           console.log("Lỗi: Không tìm thấy phần tử nhạc (Audio ID: 'music').");
        }
        userInteracted = true;
    }
}, { once: true });


// --- Heart Effect ---
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Đặt vị trí, kích thước, và thời gian animation ngẫu nhiên
    heart.style.left = (Math.random() * 100) + 'vw';
    heart.style.width = heart.style.height = (20 + Math.random() * 20) + 'px';
    heart.style.animationDuration = (4 + Math.random() * 4) + 's'; 
    document.body.appendChild(heart);
    
    // Xóa trái tim sau khi bay xong
    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}
// Lệnh quan trọng tạo trái tim liên tục:
setInterval(createHeart, 300);