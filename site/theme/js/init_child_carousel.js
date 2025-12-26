if( document.querySelector('#child_slider') ) {
    let childSlider = new Vue({
        el: '#child_slider',
        data: {
            slide: 1
        },

        methods: {
            setSlide(id) {
                this.slide = id;
            }
        },


    })
}

if( document.querySelector('#child_about') ) {
    let childAbout = new Vue({
        el: '#child_about',
        data: {
            story_len:              document.getElementById('story').textContent.length,
            story_limits:           0,
            slide:                  0,
        },
        methods: {
            openStory() {
                this.story_limits   = 1;
            },
            openSlide(id) {
                this.slide          = id;
            }
        }
    })
}

