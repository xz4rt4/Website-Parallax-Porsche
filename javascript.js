// menu
var tombolMenu = $('.tombol-menu');
var menu = $('nav .menu ul');

function klikMenu() {
    tombolMenu.click(function () {
        menu.toggle();
    });
    menu.click(function () {
        menu.toggle();
    });
}

$(document).ready(function () {
    var width = $(window).width();
    if (width < 990) {
        klikMenu();
    }
});

// check lebar
$(window).resize(function () {
    var width = $(window).width();
    if (width > 989) {
        menu.css('display', 'block');
    } else {
        menu.css('display', 'none');
    }
    klikMenu();
});

// efek scroll
$(document).ready(function () {
    $(document).scroll(function () {
        var scroll_pos = $(this).scrollTop();

        // nav putih
        if (scroll_pos > 0) {
            $("nav").addClass("putih");
        } else {
            $("nav").removeClass("putih");
        }

        // ==== Tambahan: hilangkan tulisan PORSCHE di tengah video ====
        if (scroll_pos > 50) {
            $("header .intro").addClass("hide");
        } else {
            $("header .intro").removeClass("hide");
        }
        // =============================================================
    });
});
