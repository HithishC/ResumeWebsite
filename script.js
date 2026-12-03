
$(document).ready(function () {

    // Smooth scrolling for internal navigation links
    $("a[href^='#']").on("click", function (event) {

        let target = $(this).attr("href");

        if (target.length > 1 && $(target).length) {
            event.preventDefault();

            $("html, body").animate({
                scrollTop: $(target).offset().top - 75
            }, 600);
        }
    });


    // Highlight navigation links on hover
    $(".navbar nav a").hover(
        function () {
            $(this).css("transition", "0.3s");
        },
        function () {
            $(this).css("transition", "0.3s");
        }
    );


    // Project card hover animation
    $(".project-card").hover(
        function () {
            $(this).find(".project-number").stop().animate({
                opacity: 0.6
            }, 200);
        },
        function () {
            $(this).find(".project-number").stop().animate({
                opacity: 1
            }, 200);
        }
    );


    // Skill card hover effect
    $(".skill-card").hover(
        function () {
            $(this).find(".skill-icon").css("color", "#ffffff");
        },
        function () {
            $(this).find(".skill-icon").css("color", "#00d4ff");
        }
    );


    // Display a welcome message when the contact email is clicked
    $(".contact-card a[href^='mailto:']").on("click", function () {
        alert("Thank you for your interest! Opening your email application.");
    });


    // Back to top
    $(".footer a[href='#home']").on("click", function (event) {
        event.preventDefault();

        $("html, body").animate({
            scrollTop: 0
        }, 600);
    });

});
