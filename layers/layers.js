var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_parsel_tm_kessm_ornek_web_1 = new ol.format.GeoJSON();
var features_parsel_tm_kessm_ornek_web_1 = format_parsel_tm_kessm_ornek_web_1.readFeatures(json_parsel_tm_kessm_ornek_web_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_parsel_tm_kessm_ornek_web_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parsel_tm_kessm_ornek_web_1.addFeatures(features_parsel_tm_kessm_ornek_web_1);
var lyr_parsel_tm_kessm_ornek_web_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parsel_tm_kessm_ornek_web_1, 
                style: style_parsel_tm_kessm_ornek_web_1,
                popuplayertitle: 'parsel_tım_kesısım_ornek_web',
                interactive: true,
    title: 'parsel_tım_kesısım_ornek_web<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_0.png" /> A<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_1.png" /> AGC<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_2.png" /> B2<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_3.png" /> C<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_4.png" /> CK<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_5.png" /> CLL<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_6.png" /> DGR<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_7.png" /> DT<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_8.png" /> DTF<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_9.png" /> DTM<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_10.png" /> DVL<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_11.png" /> G<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_12.png" /> KMT<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_13.png" /> KOR<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_14.png" /> KOT<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_15.png" /> KTA<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_16.png" /> M<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_17.png" /> MEZ<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_18.png" /> MO<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_19.png" /> O<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_20.png" /> OT<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_21.png" /> SA<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_22.png" /> SDT<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_23.png" /> SK<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_24.png" /> SMT<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_25.png" /> SOT<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_26.png" /> STA<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_27.png" /> TD<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_28.png" /> TRM<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_29.png" /> Y<br />\
    <img src="styles/legend/parsel_tm_kessm_ornek_web_1_30.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_parsel_tm_kessm_ornek_web_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_parsel_tm_kessm_ornek_web_1];
lyr_parsel_tm_kessm_ornek_web_1.set('fieldAliases', {'mahalle': 'mahalle', 'tapucinsac': 'tapucinsac', 'tapualan': 'tapualan', 'TIM_SAK': 'TIM_SAK', 'ACIKLAMA': 'ACIKLAMA', 'ada/parsel': 'ada/parsel', });
lyr_parsel_tm_kessm_ornek_web_1.set('fieldImages', {'mahalle': 'TextEdit', 'tapucinsac': 'TextEdit', 'tapualan': 'TextEdit', 'TIM_SAK': 'TextEdit', 'ACIKLAMA': 'TextEdit', 'ada/parsel': 'TextEdit', });
lyr_parsel_tm_kessm_ornek_web_1.set('fieldLabels', {'mahalle': 'inline label - always visible', 'tapucinsac': 'inline label - always visible', 'tapualan': 'inline label - always visible', 'TIM_SAK': 'inline label - always visible', 'ACIKLAMA': 'inline label - always visible', 'ada/parsel': 'inline label - always visible', });
lyr_parsel_tm_kessm_ornek_web_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});