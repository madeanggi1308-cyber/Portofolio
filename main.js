function toggleDetail(e) {
    const target = $(e.target)

    if($(target).hasClass("active")) {
        $(target).html("More Info").removeClass("active")
    } else {
        $(target).html("Less Info").addClass("active")
    }

    const item = $(target).parents(".about-exp-item")
    const detail = $(item).children(".about-exp-item-detail")
    $(detail).slideToggle()
}

function onFormSubmit(e){
    e.preventDefault()
    const email = $("#inp_email")
    const subject = $("#inp_subject")
    const message = $("#inp_message")

    if(!$(email).val()){
        alert("Email is required")
    }
    else if(!$(subject).val()){
        alert("Subject is required")
    }
    else if(!$(message).val()){
        alert("Message is required")
    }
    else{
        alert("Form Submitted")
        $email.val("")
        $subject.val("")
        $message.val("")
    }

}

$(document).ready(function() {
    // Load preferensi
    if (localStorage.getItem("darkMode") === "true") {
        $("body").addClass("dark");
        $(".toggle-btn").text("☀️");
    }

    // Event handler
    $(".toggle-btn").on("click", function() {
        $("body").toggleClass("dark");
        localStorage.setItem("darkMode", $("body").hasClass("dark"));
        $(this).text($("body").hasClass("dark") ? "☀️" : "🌙");
    });
});
