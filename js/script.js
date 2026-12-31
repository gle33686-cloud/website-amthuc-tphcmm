
// 1. XỬ LÝ FORM LIÊN HỆ
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            alert("Cảm ơn bạn đã gửi liên hệ! Chúng tôi sẽ phản hồi sớm nhất.");

            contactForm.reset();
        });
    }

    // 2. HIỆU ỨNG CUỘN TRANG
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(function (link) {
        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId && targetId !== "#") {
                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // 3. TỰ ĐỘNG ĐÓNG MENU TRÊN ĐIỆN THOẠI
    const menu = document.getElementById("menu");

    if (menu) {
        const menuLinks = menu.querySelectorAll(".nav-link");

        menuLinks.forEach(function (link) {
            link.addEventListener("click", function () {

                if (window.innerWidth < 992) {
                    const bsCollapse =
                        bootstrap.Collapse.getInstance(menu);

                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                }

            });
        });
    }

});
