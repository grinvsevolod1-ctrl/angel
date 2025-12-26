if(typeof ymaps != 'undefined'){
    ymaps.ready(map_init);
} else {
    setTimeout( function (){
        if(typeof ymaps != 'undefined') ymaps.ready(map_init);
    }, 2000);
}
var maps = [];

function map_init() {
    document.querySelectorAll('.map').forEach(function(el, index){
        if(!el.getAttribute('id')) el.setAttribute('id', 'map-'+index);
    });
    document.querySelectorAll('.map').forEach(function(el, index){
        var $this = el;

        var lat = parseFloat($this.getAttribute('data-lat'));
        var lng = parseFloat($this.getAttribute('data-lng'));

        var map;

        var zoom_int = parseInt($this.getAttribute('data-zoom'));
        if (!zoom_int) zoom_int = 14;

        var map_id = $this.id;

        map = new ymaps.Map(map_id, {
            center: [53.892414, 27.522894],
            controls: ['largeMapDefaultSet'],
            zoom: zoom_int,
            controls: ['zoomControl'],
            // controls: [],
        });

        map.behaviors.disable('scrollZoom');
        // map.behaviors.disable('drag');

        var $points = document.querySelectorAll('[data-point="'+map_id+'"]');

        if($points.length){
            setMapPoints(map, $this, $points);
        }else {
            var pos = $this.getAttribute('data-pos');
            if(!pos) pos = 'center';

            if (lat && lng) {

                if (pos == 'right') {
                    map.setCenter([lat, lng - 0.1]);
                } else if (pos == 'left') {
                    map.setCenter([lat, lng + 0.1]);
                } else {
                    map.setCenter([lat, lng]);
                }
                var data = $this.dataset;
                var mark = getMapMark(lat, lng, $this, data);

                map.geoObjects.add(mark);
            }
        }
        maps[map_id] = map;
    });
}

function setMapPoints(map, $map, $points){
    var points_arr = [];
    var max_lat = max_lng = -1000;
    var min_lat = min_lng = 9999;
    $points.forEach(function(point, index){
        var $point = point;
        var lat = parseFloat($point.getAttribute('data-lat'));
        var lng = parseFloat($point.getAttribute('data-lng'));

        if(lat > max_lat) max_lat = lat;
        if(lng > max_lng) max_lng = lng;
        if(lat < min_lat) min_lat = lat;
        if(lng < min_lng) min_lng = lng;

        var data = $point.dataset;
        var mark = getMapMark(lat, lng, $map, data);

        map.geoObjects.add(mark);
        if($points.length == 1) {
            map.setCenter([lat, lng]);
        }
    });

    if($points.length > 1) {
        if(!$map.getAttribute('data-lat') || !$map.getAttribute('data-lng')){
            map.setBounds([[min_lat, min_lng],[max_lat, max_lng]]);
        }else{
            map.setCenter([lat, lng]);
        }
    }
}

function getMapMark(lat, lng, $map, data = false) {
    var image = $map.getAttribute('data-pointer');
    var pointer_size = [43, 43];

    baloon = setMapBaloon(data);
    var mark = new ymaps.Placemark([lat, lng], baloon, {
            iconLayout: 'default#image',
            iconCaption: 'Очень длиннный, но невероятно интересный текст'
            // iconImageHref: image,
            // iconImageSize: pointer_size,
            // iconImageOffset: [-17, -49]
        }
    );

    return mark;
}

function setMapBaloon(data) {
    var baloon = [];
    if (!data.body || !data.hint) return baloon;

    if (data.header) baloon['balloonContentHeader'] = data.header;

    if (data.body || data.href) baloon['balloonContentBody'] = '';
    if (data.body) baloon['balloonContentBody'] = data.body;
    if (data.href) baloon['balloonContentBody'] += '<a href="' + data.href + '">Перейти</a>';

    if (data.footer) baloon['balloonContentFooter'] = data.footer;
    if (data.hint) baloon['hintContent'] = data.hint;

    return baloon;
}

document.addEventListener('click', e => {
    if(e.target.closest('.js-change-map-point')){
        changeMapPoint(e.target.closest('.js-change-map-point'));
    }
});

function changeMapPoint($this) {
    var lat = parseFloat($this.getAttribute('data-lat'));
    var lng = parseFloat($this.getAttribute('data-lng'));
    var map_selector = $this.getAttribute('data-map-selector');
    var pos = 'center';
    if(document.querySelector('.map')){
        pos = document.querySelector('.map').getAttribute('data-pos');
    }


    var map = maps[map_selector];
    if(typeof map != 'undefined' && map){
        if(pos == 'right') {
            map.setCenter([lat, lng - 0.1]);
        }else if(pos == 'left'){
            map.setCenter([lat, lng + 0.1]);
        }else{
            map.setCenter([lat, lng]);
        }
    }
}