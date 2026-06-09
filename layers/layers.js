var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_JACARANDAS_1 = new ol.format.GeoJSON();
var features_JACARANDAS_1 = format_JACARANDAS_1.readFeatures(json_JACARANDAS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JACARANDAS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JACARANDAS_1.addFeatures(features_JACARANDAS_1);
var lyr_JACARANDAS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JACARANDAS_1, 
                style: style_JACARANDAS_1,
                popuplayertitle: 'JACARANDAS',
                interactive: true,
                title: '<img src="styles/legend/JACARANDAS_1.png" /> JACARANDAS'
            });
var format_PINOS_2 = new ol.format.GeoJSON();
var features_PINOS_2 = format_PINOS_2.readFeatures(json_PINOS_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PINOS_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PINOS_2.addFeatures(features_PINOS_2);
var lyr_PINOS_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PINOS_2, 
                style: style_PINOS_2,
                popuplayertitle: 'PINOS',
                interactive: true,
                title: '<img src="styles/legend/PINOS_2.png" /> PINOS'
            });
var format_CEDROS_3 = new ol.format.GeoJSON();
var features_CEDROS_3 = format_CEDROS_3.readFeatures(json_CEDROS_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CEDROS_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CEDROS_3.addFeatures(features_CEDROS_3);
var lyr_CEDROS_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CEDROS_3, 
                style: style_CEDROS_3,
                popuplayertitle: 'CEDROS',
                interactive: true,
                title: '<img src="styles/legend/CEDROS_3.png" /> CEDROS'
            });
var format_CASUARINAS_4 = new ol.format.GeoJSON();
var features_CASUARINAS_4 = format_CASUARINAS_4.readFeatures(json_CASUARINAS_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CASUARINAS_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CASUARINAS_4.addFeatures(features_CASUARINAS_4);
var lyr_CASUARINAS_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CASUARINAS_4, 
                style: style_CASUARINAS_4,
                popuplayertitle: 'CASUARINAS',
                interactive: true,
                title: '<img src="styles/legend/CASUARINAS_4.png" /> CASUARINAS'
            });
var format_FRESNOS_5 = new ol.format.GeoJSON();
var features_FRESNOS_5 = format_FRESNOS_5.readFeatures(json_FRESNOS_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FRESNOS_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FRESNOS_5.addFeatures(features_FRESNOS_5);
var lyr_FRESNOS_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FRESNOS_5, 
                style: style_FRESNOS_5,
                popuplayertitle: 'FRESNOS',
                interactive: true,
                title: '<img src="styles/legend/FRESNOS_5.png" /> FRESNOS'
            });
var format_COMBINADAS_6 = new ol.format.GeoJSON();
var features_COMBINADAS_6 = format_COMBINADAS_6.readFeatures(json_COMBINADAS_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_COMBINADAS_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_COMBINADAS_6.addFeatures(features_COMBINADAS_6);
var lyr_COMBINADAS_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_COMBINADAS_6, 
                style: style_COMBINADAS_6,
                popuplayertitle: 'COMBINADAS',
                interactive: true,
    title: 'COMBINADAS<br />\
    <img src="styles/legend/COMBINADAS_6_0.png" /> casuarinas<br />\
    <img src="styles/legend/COMBINADAS_6_1.png" /> Cupressus lusitanica<br />\
    <img src="styles/legend/COMBINADAS_6_2.png" /> Cupressus sempervirens<br />\
    <img src="styles/legend/COMBINADAS_6_3.png" /> Fresno<br />\
    <img src="styles/legend/COMBINADAS_6_4.png" /> Jacaranda<br />\
    <img src="styles/legend/COMBINADAS_6_5.png" /> <br />' });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_JACARANDAS_1.setVisible(true);lyr_PINOS_2.setVisible(true);lyr_CEDROS_3.setVisible(true);lyr_CASUARINAS_4.setVisible(true);lyr_FRESNOS_5.setVisible(true);lyr_COMBINADAS_6.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_JACARANDAS_1,lyr_PINOS_2,lyr_CEDROS_3,lyr_CASUARINAS_4,lyr_FRESNOS_5,lyr_COMBINADAS_6];
lyr_JACARANDAS_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'H': 'H', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'ESPECIE': 'ESPECIE', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', });
lyr_PINOS_2.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE ': 'ESPECIE ', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', });
lyr_CEDROS_3.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', });
lyr_CASUARINAS_4.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', });
lyr_FRESNOS_5.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', });
lyr_COMBINADAS_6.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', 'ESPECIE ': 'ESPECIE ', 'layer': 'layer', 'path': 'path', });
lyr_JACARANDAS_1.set('fieldImages', {'fid': '', 'ID': '', 'H': '', 'DN_cm': '', 'DB_cm': '', 'ESPECIE': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', });
lyr_PINOS_2.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE ': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', });
lyr_CEDROS_3.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', });
lyr_CASUARINAS_4.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', });
lyr_FRESNOS_5.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', });
lyr_COMBINADAS_6.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', 'ESPECIE ': '', 'layer': '', 'path': '', });
lyr_JACARANDAS_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'H': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'ESPECIE': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', });
lyr_PINOS_2.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE ': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', });
lyr_CEDROS_3.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', });
lyr_CASUARINAS_4.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', });
lyr_FRESNOS_5.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', });
lyr_COMBINADAS_6.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', 'ESPECIE ': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_COMBINADAS_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});