document.addEventListener('change', e => {
    const $target = e.target.closest('[data-gtm-form-interact-field-id]');
    if( $target ) {
        const id = $target.getAttribute('data-gtm-form-interact-field-id');
        document.querySelectorAll('[data-charity-id]').forEach( el => {
            if( el.getAttribute('data-charity-id') == id ) {
                el.classList.remove('hidden');
            } else {
                el.classList.add('hidden');
            }
        });
    }
    if(e.target.closest('.js-donation-value-radio')){
    	let $this = e.target.closest('.js-donation-value-radio');
        const $inputVal = $this.closest('form').querySelector('.js-donation-value-input');
        $inputVal.value = $this.value;
        $inputVal.setAttribute('data-val', $this.value);
		$inputVal.trigger('change');
        // donateValue = $this.value;
		//
        // if( document.querySelector('[data-adding-sum]') ) {
        //     document.querySelectorAll('[data-adding-sum]').forEach( el => {
        //         el.innerText = $this.value;
        //     });
        // }

        if(document.querySelector('.charity-form__type_hide')) document.querySelector('.charity-form__type_hide').classList.remove('charity-form__type_hide');

        // countAddingDonation();
    }
    
    if(e.target.closest('.js-donation-value-input')){
    	var $this = e.target.closest('.js-donation-value-input');
    	
    	if( document.querySelector('[data-adding-sum]') ) {
            document.querySelectorAll('[data-adding-sum]').forEach( el => {
                el.innerText = $this.value;
            });
            
            countAddingDonation();
        }


    };
});

document.addEventListener('keyup', e => {

    if( !e.target.closest('.js-donation-value-input') ) return;

    if(document.querySelector('.charity-form__type_hide')) document.querySelector('.charity-form__type_hide').classList.remove('charity-form__type_hide');

});

let donateValue = 500;
document.addEventListener('change', e => {
   const $target = e.target.closest('.children-child-list__item-input');
   if( $target ) {
        countAddingDonation();
   }
});

document.addEventListener('click', e => {
    const $target = e.target.closest('[data-select-all-child]');
    if( $target ) {
        document.querySelector('.children-child-list').querySelectorAll('.children-child-list__item-input').forEach( input => {
            input.checked = true;
        });

        countAddingDonation();
    }

})

function countAddingDonation(){

    if( !document.querySelector('.children-child-list') ) return;

    const $listChild = document.querySelector('.children-child-list').querySelectorAll('.children-child-list__item-input');
    let countSelected = 0;
    $listChild.forEach( input => {
        if( input.checked ) countSelected++;
    });

    // if( countSelected ) {
    //     const donationAdding = donateValue * countSelected;
    //     $inputSum.value = +$inputSum.getAttribute('data-val') + donationAdding;
    // } else {
    //     $inputSum.value = $inputSum.getAttribute('data-val');
    // }
    
	var perChildValue = +$inputSum.getAttribute('data-val');
	var totalDonation = perChildValue;
    if( countSelected > 0 ) {
        totalDonation = perChildValue * (countSelected + 1); //основному + каждому допу
    }

    if( document.querySelector('[data-total-text]') ) {
        document.querySelectorAll('[data-total-text]').forEach( text => {
            text.innerText = totalDonation;
        });
    }

}

const $inputSum = document.querySelector('#sum');
$inputSum.addEventListener('input', e => {
    const $target = e.target;
    $target.setAttribute('data-val', $target.value);
});

const $carousel = document.querySelector('.js-slider');
if( $carousel ) {
    var slider = tns({
        container: '.js-slider',
        items: 1,
        autoplay: true,
        controls: false,
        nav: false,
        autoplayButtonOutput: false,
        mode: "gallery"
    });

    const $carouselPrevBtn = $carousel.closest('.last-charity').querySelector('[data-slider-prev]');
    const $carouselNextBtn = $carousel.closest('.last-charity').querySelector('[data-slider-next]');

    if( $carouselPrevBtn ) {
        $carouselPrevBtn.addEventListener('click', e => {
           e.preventDefault();
           slider.goTo('prev');
        });
    }

    if( $carouselNextBtn ) {
        $carouselNextBtn.addEventListener('click', e => {
           e.preventDefault();
           slider.goTo('next');
        });
    }
}

Fancybox.bind("[data-fancybox]", {
    // Your custom options
});

const $burgerBtn = document.querySelector('.mobile-menu');
const $burgerMenu = document.querySelector('.mobile-menu-list');

if( $burgerBtn && $burgerMenu ) {

    $burgerBtn.addEventListener('click', e => {
        $burgerBtn.classList.toggle('js-act');
        $burgerMenu.classList.toggle('js-act');
    });

    document.addEventListener('click', e => {
        if( !e.target.closest('.mobile-menu') && !e.target.closest('.mobile-menu-list') ) {
            $burgerBtn.classList.remove('js-act');
            $burgerMenu.classList.remove('js-act');
        }
    });

}

function getCookieCustom(name) {
    let matches = document.cookie.match(new RegExp(
        "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
    ));
    return matches ? decodeURIComponent(matches[1]) : undefined;
}

const $presentationBanner = document.querySelector('[data-cookies-popup]');
if( $presentationBanner && getCookieCustom('cookies_presentation') != 1) {
    let timeout = 10000;
    if( $presentationBanner.getAttribute('data-timeout') ) {
        timeout = +$presentationBanner.getAttribute('data-timeout') * 1000;
    }

    let bannerTimer = setTimeout( () => {
        $presentationBanner.classList.add('_visible');
    }, timeout);

    const handlerClick = (ev) => {
        const add = ev.target.closest('[data-cookies-add]')
        const close = ev.target.closest('[data-cookies-close]')

        if(add) {
            clearTimeout(bannerTimer);
            document.cookie = 'cookies_presentation=1;max-age=31536000';
            $presentationBanner.classList.remove('_visible')
            $presentationBanner.removeEventListener('click', handlerClick, { passive: true } )
            return
        }

        if(close) {
            $presentationBanner.classList.remove('_visible')
        }
    }

    $presentationBanner.addEventListener('click', handlerClick, { passive: true });
}


Element.prototype.trigger = function (type) {
	this.dispatchEvent(new Event(type, {
		bubbles: true,
		cancelable: true,
		view: window
	}));
}