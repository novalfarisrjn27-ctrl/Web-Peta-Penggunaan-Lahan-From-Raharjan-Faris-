var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_tutupanlahannvl_1 = new ol.format.GeoJSON();
var features_tutupanlahannvl_1 = format_tutupanlahannvl_1.readFeatures(json_tutupanlahannvl_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tutupanlahannvl_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tutupanlahannvl_1.addFeatures(features_tutupanlahannvl_1);
var lyr_tutupanlahannvl_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tutupanlahannvl_1, 
                style: style_tutupanlahannvl_1,
                popuplayertitle: 'tutupan lahan nvl',
                interactive: true,
    title: 'tutupan lahan nvl<br />\
    <img src="styles/legend/tutupanlahannvl_1_0.png" /> Hutan<br />\
    <img src="styles/legend/tutupanlahannvl_1_1.png" /> Kebun<br />\
    <img src="styles/legend/tutupanlahannvl_1_2.png" /> Ladang<br />\
    <img src="styles/legend/tutupanlahannvl_1_3.png" /> Pasir<br />\
    <img src="styles/legend/tutupanlahannvl_1_4.png" /> Permukiman<br />\
    <img src="styles/legend/tutupanlahannvl_1_5.png" /> Perrmukiman<br />\
    <img src="styles/legend/tutupanlahannvl_1_6.png" /> Sawah<br />\
    <img src="styles/legend/tutupanlahannvl_1_7.png" /> Sungai<br />\
    <img src="styles/legend/tutupanlahannvl_1_8.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_tutupanlahannvl_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_tutupanlahannvl_1];
lyr_tutupanlahannvl_1.set('fieldAliases', {'id': 'id', 'ttpn lhn': 'ttpn lhn', 'nilai cp': 'nilai cp', });
lyr_tutupanlahannvl_1.set('fieldImages', {'id': 'TextEdit', 'ttpn lhn': 'TextEdit', 'nilai cp': 'TextEdit', });
lyr_tutupanlahannvl_1.set('fieldLabels', {'id': 'no label', 'ttpn lhn': 'inline label - always visible', 'nilai cp': 'no label', });
lyr_tutupanlahannvl_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});