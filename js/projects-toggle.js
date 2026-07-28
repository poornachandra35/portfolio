$(function () {

    let expanded = false;

    $("#toggleProjects").on("click", function () {

        expanded = !expanded;
if (expanded) {
    $(".more-project").show();
    $(this).html('<i class="fa fa-chevron-up"></i> Show Less');
} else {
    $(".more-project").hide();
    $(this).html('<i class="fa fa-chevron-down"></i> View More Projects');
}

        setTimeout(function () {
            $(".portfolio-container")
                .isotope("reloadItems")
                .isotope("layout");
        }, 50);

    });

});