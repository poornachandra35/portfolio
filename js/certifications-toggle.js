$(function () {

    let certExpanded = false;

    $("#toggleCertificates").on("click", function () {

        certExpanded = !certExpanded;

        if (certExpanded) {

            $(".more-certification").slideDown(300);

            $(this).html(
                '<i class="fa fa-chevron-up"></i> Show Less'
            );

        } else {

            $(".more-certification").slideUp(300);

            $(this).html(
                '<i class="fa fa-chevron-down"></i> View More Certifications'
            );

        }

    });

});