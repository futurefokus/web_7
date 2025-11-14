$(document).ready(function () {
    console.log('jQuery is ready!');

    // Task 1: Selectors & CSS
    $('#change-text').on('click', function () {
        $('#by-id').text('Text changed with .text()');
        $('.by-class').text('Class text also changed');
    });

    $('#change-html').on('click', function () {
        $('#by-id').html('<strong>HTML changed with &lt;strong&gt; via .html()</strong>');
        $('.by-class').html('<em>HTML changed using .html()</em>');
    });

    $('#change-css').on('click', function () {
        $('#by-id').css({ color: '#b10', 'font-weight': '700' });
        $('.by-class').css({ 'background-color': '#ffefc5', padding: '6px' });
    });

    // Task 2: Visibility Methods
    $('#hide-btn').on('click', function () { $('#vis-par').hide(); });
    $('#show-btn').on('click', function () { $('#vis-par').show(); });
    $('#toggle-btn').on('click', function () { $('#vis-par').toggle(); });

    // Task 3: Fade Methods
    $('#fade-out').on('click', function () { $('#fade-img').fadeOut(600); });
    $('#fade-in').on('click', function () { $('#fade-img').fadeIn(600); });
    $('#fade-toggle').on('click', function () { $('#fade-img').fadeToggle(600); });

    // Task 4: Slide Methods
    $('#slide-toggle').on('click', function () { $('#panel').slideToggle(400); });

    // Task 5: Add & Remove Elements
    let counter = 3;
    $('#add-item').on('click', function () {
        $('#item-list').append('<li>Item ' + counter + '</li>');
        counter++;
    });
    $('#remove-item').on('click', function () {
        if ($('#item-list li').length > 0) {
            $('#item-list li:last').remove();
            if (counter > 3) counter--;
        }
    });

    // Task 6: Modifying Attributes
    let imgIsGray = false;
    const paths = {
        black: './black.jpg',
        gray: './gray.png'
    };

    $('#change-src').on('click', function () {
        imgIsGray = !imgIsGray;
        const src = imgIsGray ? paths.gray : paths.black;
        console.log('Switching image to:', src);
        $('#attr-img').attr('src', src + '?v=' + Date.now());
    });

    $('#attr-img').on('error', function () {
        console.warn('Image failed to load:', $(this).attr('src'));
        const current = imgIsGray ? paths.gray : paths.black;
        const fallback = imgIsGray ? paths.black : paths.gray;
        if ($(this).attr('src').indexOf(fallback) === -1) {
            $(this).attr('src', fallback + '?v=' + Date.now());
            imgIsGray = !imgIsGray;
            console.log('Fell back to:', fallback);
        }
    });

    // Toggle link between YouTube and GitHub
    let linkToggle = 0; // 0 = YouTube, 1 = GitHub
    $('#change-href').on('click', function () {
        if (linkToggle === 0) {
            $('#dynamic-link')
                .attr('href', 'https://github.com/')
                .text('GitHub');
            linkToggle = 1;
        } else {
            $('#dynamic-link')
                .attr('href', 'https://www.youtube.com')
                .text('YouTube');
            linkToggle = 0;
        }
    });

    // Task 7: Form Interaction
    $('#name').on('input', function () { $('#live-name').text($(this).val()); });
    $('#email').on('input', function () { $('#live-email').text($(this).val()); });

    // Task 8: Basic Animation
    $('#basic-animate').on('click', function () {
        $('#box').animate({ width: 160, height: 160, left: '200px' }, 600);
    });

    // Task 9: Sequential Animations
    $('#seq-animate').on('click', function () {
        $('#box').animate({ left: '200px' }, 400)
            .animate({ top: '80px' }, 400)
            .animate({ width: 40, height: 40 }, 400)
            .animate({ left: '0px', top: '0px', width: 80, height: 80 }, 400);
    });

    // Task 10: Combined Animation
    $('#combined-animate').on('click', function () {
        $('#box').animate({ opacity: 0.4, left: '150px', width: 120, height: 120 }, 700);
    });

    $('#reset-box').on('click', function () {
        $('#box').stop(true).css({ left: 0, top: 0 }).animate({ opacity: 1, width: 80, height: 80 }, 200);
    });

    // Task 11: Mini Project — Accordion Menu
    $('.acc-header').on('click', function () {
        var content = $(this).next('.acc-content');
        $('.acc-content').not(content).slideUp(250);
        content.slideToggle(250);
    });
});
