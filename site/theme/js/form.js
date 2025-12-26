document.addEventListener('submit', e => {
    if (!e.target.classList.contains('_form')) return;
    e.preventDefault();


});

async function getCaptchaToken(SITEKEY){
    return new Promise((resolve) => {
        if (typeof grecaptcha != 'undefined') {
            grecaptcha.ready(function () {
                grecaptcha.execute(SITEKEY, {action: 'submit'}).then(function (token) {
                    resolve(token)
                });
            });
        }else{
            resolve(false);
        }
    });
}

document.addEventListener('submit', e => {
    if (!e.target.classList.contains('_form')) return;

    let $form = e.target;
    e.preventDefault();

    // if( $form.getAttribute('data-open-blank') ) var windowReference = window.open();
    

    async function sendForm($form) {

        let click_timeout = 1500;
        if ($form.getAttribute('data-timeout')) {
            click_timeout = +$form.getAttribute('data-timeout');
        }

        clearFormErrors($form);
        $form.querySelector('[type="submit"], .js-submit').style.pointerEvents = 'none';

        const loadingBtnClass = $form.getAttribute('data-btn-loading-class');
        const $btnSubmit = $form.querySelector('[type="submit"], .js-submit');

        if( loadingBtnClass ) $btnSubmit.classList.add(loadingBtnClass);

        var headers = {"X-Requested-With": "XMLHttpRequest"};
        if (document.querySelector('meta[name="csrf-token"]')) {
            headers['X-CSRF-Token'] = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
        }
        let afterSuccess = false;
        if ($form.getAttribute('data-after_success')) {
            afterSuccess = $form.getAttribute('data-after_success');
        }

        var formData = new FormData($form);

        if( typeof captchaSiteKey !== "undefined" ) {
            var captchaToken = await getCaptchaToken(captchaSiteKey);
            formData.append('g-recaptcha-response', captchaToken);
        }

        fetch(
            // test when dev locally
            // '/response.json',
            $form.getAttribute('action'), {
                // test when dev locally
                // method: 'GET',
                method: 'POST',
                // test when dev locally, comment line
                body: formData,
                headers: headers
            }
        ).then(
            response => response.json()
        ).then(
            response => {
                if (!response.result) {
                    if (response.errors) {
                        for (var key in response.errors) {

                            if ($form.querySelector('[name="' + key + '"]')) {
                                $form.querySelector('[name="' + key + '"]').classList.add('error');

                                if ($form.querySelector('._err[data-field="' + key + '"]')) {
                                    $form.querySelector('._err[data-field="' + key + '"]').innerHTML = response.errors[key];
                                } else {

                                    var spanError = document.createElement('span');
                                    spanError.classList.add('_err');
                                    spanError.setAttribute('data-field', key);
                                    spanError.innerHTML = response.errors[key];
                                    let $input = $form.querySelector('[name="' + key + '"]');
                                    $input.parentNode.insertBefore(spanError, $input);

                                }
                            }
                        }
                        // if(response.message){
                        //   showErrorMessage($form, response.message);
                        // }else{
                        //   showErrorMessage($form, Object.values(response.errors)[0]);
                        // }

                    } else if (response.message_html) {
                        if ($form.querySelector('._message')) {
                            $form.querySelector('._message').innerHTML = response.message;

                        } else {

                            showErrorMessage($form, response.message);
                        }

                    } else {
                        showErrorMessage($form, response.message);
                    }
                } else {

                    const reachGoal = $form.getAttribute('data-reach-goal');
                    if(reachGoal != undefined) {
                        ym(98548014,'reachGoal',reachGoal);
                    }
                    if (afterSuccess) {
                        window[afterSuccess]($form, response);
                    }

                    if (response.message_html) {
                        if ($form.querySelector('._message')) {
                            $form.querySelector('._message').innerHTML = response.message_html;
                        } else {
                            showErrorMessage($form, response.message);
                        }

                    }

                    showSuccessMessage($form, response);

                    setTimeout(function () {
                        if (response.refresh || $form.getAttribute('data-refresh') == 1) {
                            window.location.reload();
                            return;
                        }

                        if (response.href) {
                        	if(response.target){

                                window.open( response.href, response.target);

                        	}else{
                        		 window.location.href = response.href;
                        	}
                           
                            return;
                        }


                        if ($form.getAttribute('data-click')) {
                            document.querySelector($form.getAttribute('data-click')).click()

                        }

                        if($form.getAttribute('data-afterClose')) {
                            document.querySelector('.im-popup._visible .b-popup__close').click();
                        }
                    }, click_timeout);

                }
                $form.querySelector('[type="submit"], .js-submit').style.pointerEvents = '';
                if( loadingBtnClass ) $btnSubmit.classList.remove(loadingBtnClass);
            }
        ).catch((error) => {
            console.log(error);
            $form.querySelector('[type="submit"], .js-submit').style.pointerEvents = '';
            if( loadingBtnClass ) $btnSubmit.classList.remove(loadingBtnClass);
        });
    }

    sendForm($form);

});

function clearFormErrors($form) {
    let errs = $form.querySelectorAll('._err');
    errs.forEach(function (item, i) {
        item.innerHTML = "";
    });

    //убираем класс ошибки с полей
    let err_fields = $form.querySelectorAll('.error');
    err_fields.forEach(function (item, i) {
        item.classList.remove('error');
    });
    if($form.querySelector('._message')){
        $form.querySelector('._message').innerHTML = '';
    }

}

function showErrorMessage($form, message) {
    alertError.show(message);
}
window.showErrorMessage = showErrorMessage;

function showSuccessMessage($form, response) {
    alertSuccess.show(response.message);
}
window.showSuccessMessage = showSuccessMessage;