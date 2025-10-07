document.addEventListener('DOMContentLoaded', () => {
    const messageElement = document.getElementById('message');
    const birthdayMessage = "HAPPY BIRTHDAY TO YOU"; // এই লেখাটিই ম্যাট্রিক্স ইফেক্টে আসবে
    let countdown = 3;

    function showCountdown() {
        messageElement.style.opacity = 1;
        messageElement.innerHTML = `<span class="matrix-effect">${countdown}</span>`;

        const countdownInterval = setInterval(() => {
            countdown--;
            if (countdown > 0) {
                messageElement.innerHTML = `<span class="matrix-effect">${countdown}</span>`;
            } else {
                clearInterval(countdownInterval);
                typeWriterEffect(birthdayMessage, 0); 
            }
        }, 1000); 
    }

    function typeWriterEffect(text, i) {
        if (i < text.length) {
            // কোড ইফেক্ট তৈরির জন্য প্রতিটি অক্ষর দেরিতে দেখাবে
            messageElement.innerHTML = text.substring(0, i + 1).replace(/./g, '<span class="matrix-effect">$&</span>') + '_';
            setTimeout(() => typeWriterEffect(text, i + 1), 70); // টাইপিং গতি
        } else {
            messageElement.innerHTML = text.replace(/./g, '<span class="matrix-effect">$&</span>');
        }
    }

    showCountdown();
});