

$('body').on('click', '.b-rate__star', function () {
	var rank = $(this).data('rank');
	$.ajax({
		type: "POST",
		data: { handler: 'Rating', command: 'change_rank', rank: rank},
		dataType: 'json',
		success: function(data) {
			if (!data.result) {
				$('#rate .b-rate__wrap').html('<span class="b-product-desc__title">'+ data.message +'</span>');
				setTimeout(function() { $('.b-popup .b-close').click() }, 2000)
			} else {
                $('.b-rate__item').replaceWith(data.html);
                $('#rate .b-rate__wrap').html('<span class="b-product-desc__title">'+ data.message +'</span>');
				setTimeout(function() { $('.b-popup .b-close').click() }, 2000)
			}
		}
	});
});


// $('.b-popup_rate .b-rate__stars a').click(function () {
//   $('#rank').val($(this).data('rank')),
//   $(this).removeClass('b-rate__star_prev .b-rate__star_next'),
//   $(this).siblings('a.b-rate__star').removeClass('b-rate__star_prev b-rate__star_next b-rate__star_active'),
//   $(this).addClass('b-rate__star_active'),
//   $(this).prevAll('a.b-rate__star').addClass('b-rate__star_prev'),
//   $(this).nextAll('a.b-rate__star').addClass('b-rate__star_next')
// });
// $('.b-popup_rate .b-rate__stars a').hover(function () {
//   $('#rank').val($(this).data('rank')),
//   $(this).removeClass('b-rate__star_prev .b-rate__star_next'),
//   $(this).siblings('a.b-rate__star').removeClass('b-rate__star_prev b-rate__star_next b-rate__star_active'),
//   $(this).addClass('b-rate__star_active'),
//   $(this).prevAll('a.b-rate__star').addClass('b-rate__star_prev'),
//   $(this).nextAll('a.b-rate__star').addClass('b-rate__star_next')
// });
