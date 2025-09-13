function toggleDetail(e) {
    const target= $(e.Target)

    if($(target).hasClass("active")) {
        $(target).html("more info").removeClass("active")
    } else {
        $(target).html("Less info").addClass("active")
    }

    $(target).html("less info").addClass("active")

    const item=$(target).parents(".abaout-exp-item")
    const detail=item.children(".about-exp-item-detail")

    $(detail).slideToggle()

    
}