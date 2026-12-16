var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_kerawananbanjir3_1 = new ol.format.GeoJSON();
var features_kerawananbanjir3_1 = format_kerawananbanjir3_1.readFeatures(json_kerawananbanjir3_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kerawananbanjir3_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kerawananbanjir3_1.addFeatures(features_kerawananbanjir3_1);
var lyr_kerawananbanjir3_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kerawananbanjir3_1, 
                style: style_kerawananbanjir3_1,
                popuplayertitle: 'kerawanan banjir 3',
                interactive: true,
    title: 'kerawanan banjir 3<br />\
    <img src="styles/legend/kerawananbanjir3_1_0.png" /> Rendah<br />\
    <img src="styles/legend/kerawananbanjir3_1_1.png" /> Sedang<br />\
    <img src="styles/legend/kerawananbanjir3_1_2.png" /> Tinggi<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_kerawananbanjir3_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_kerawananbanjir3_1];
lyr_kerawananbanjir3_1.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', 'Keterangan': 'Keterangan', });
lyr_kerawananbanjir3_1.set('fieldImages', {'fid': 'TextEdit', 'DN': 'Range', 'Keterangan': 'TextEdit', });
lyr_kerawananbanjir3_1.set('fieldLabels', {'fid': 'no label', 'DN': 'no label', 'Keterangan': 'inline label - visible with data', });
lyr_kerawananbanjir3_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});