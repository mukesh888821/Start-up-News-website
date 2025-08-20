document.addEventListener("DOMContentLoaded", function () {
    // ===== Social Share for News Cards =====
    const shareLinks = document.querySelectorAll(".social-share a");

    shareLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const platform = this.textContent.toLowerCase();
            const article = this.closest(".news-card");
            const title = article.querySelector("h2 a").textContent;
            const url = window.location.origin + "/" + article.querySelector("h2 a").getAttribute("href");

            let shareUrl = "";

            if (platform.includes("linkedin")) {
                shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
            } else if (platform.includes("twitter")) {
                shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
            }

            if (shareUrl) {
                window.open(shareUrl, "_blank", "width=600,height=400");
            }
        });
    });

    // ===== Back to Top Button =====
    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // ===== Contact Form Submission (Mock) =====
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Thank you! Your message has been submitted.");
            contactForm.reset();
        });
    }
});
