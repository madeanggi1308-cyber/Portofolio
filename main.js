function toggleDetail(e) {
    const target= $(e.target)

    if($(target).hasClass("active")) {
        $(target).html("more info").removeclass("active")
    } else {
        $(target).html("Less info").addclass("active")
    }

    $(target).html("less info").addclass("active")

    const item=$(target).parents("abaut-exp-item")
    const detail=item.children(".about-exp-item-detail")

    $(detail).slideToggle()

    
}