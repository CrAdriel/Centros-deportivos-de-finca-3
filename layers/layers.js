var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_fincas_ucr_1 = new ol.format.GeoJSON();
var features_fincas_ucr_1 = format_fincas_ucr_1.readFeatures(json_fincas_ucr_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_fincas_ucr_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_fincas_ucr_1.addFeatures(features_fincas_ucr_1);
var lyr_fincas_ucr_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_fincas_ucr_1, 
                style: style_fincas_ucr_1,
                popuplayertitle: 'fincas_ucr',
                interactive: true,
                title: '<img src="styles/legend/fincas_ucr_1.png" /> fincas_ucr'
            });
var format_recorrido_2 = new ol.format.GeoJSON();
var features_recorrido_2 = format_recorrido_2.readFeatures(json_recorrido_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_recorrido_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_recorrido_2.addFeatures(features_recorrido_2);
var lyr_recorrido_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_recorrido_2, 
                style: style_recorrido_2,
                popuplayertitle: 'recorrido',
                interactive: true,
                title: '<img src="styles/legend/recorrido_2.png" /> recorrido'
            });
var format_usos_3 = new ol.format.GeoJSON();
var features_usos_3 = format_usos_3.readFeatures(json_usos_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_usos_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_usos_3.addFeatures(features_usos_3);
cluster_usos_3 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_usos_3
});
var lyr_usos_3 = new ol.layer.Vector({
                declutter: false,
                source:cluster_usos_3, 
                style: style_usos_3,
                popuplayertitle: 'usos',
                interactive: true,
    title: 'usos<br />\
    <img src="styles/legend/usos_3_0.png" /> ARCO<br />\
    <img src="styles/legend/usos_3_1.png" /> BASQUETBOL<br />\
    <img src="styles/legend/usos_3_2.png" /> BEISBOL<br />\
    <img src="styles/legend/usos_3_3.png" /> FUTBOL<br />\
    <img src="styles/legend/usos_3_4.png" /> PISCINA<br />\
    <img src="styles/legend/usos_3_5.png" /> TENIS<br />\
    <img src="styles/legend/usos_3_6.png" /> VOLEIBOL<br />\
    <img src="styles/legend/usos_3_7.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_fincas_ucr_1.setVisible(true);lyr_recorrido_2.setVisible(true);lyr_usos_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_fincas_ucr_1,lyr_recorrido_2,lyr_usos_3];
lyr_fincas_ucr_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'NOMBRE_PRO': 'NOMBRE_PRO', 'UBICACION': 'UBICACION', 'AREA': 'AREA', 'PERIMETRO': 'PERIMETRO', 'CODIGO_REC': 'CODIGO_REC', 'CODIGO_SED': 'CODIGO_SED', 'ID_PROVINC': 'ID_PROVINC', 'ID_CANTON': 'ID_CANTON', 'ID_DISTRIT': 'ID_DISTRIT', 'LOCK_ID': 'LOCK_ID', 'ES_CON_USO': 'ES_CON_USO', 'CANTIDAD_C': 'CANTIDAD_C', 'IMAGEN': 'IMAGEN', 'ID_PROPIED': 'ID_PROPIED', 'EXISTE': 'EXISTE', 'FECHA_ULT_': 'FECHA_ULT_', 'NOMBRE_DIS': 'NOMBRE_DIS', 'NOMBRE_CAN': 'NOMBRE_CAN', 'NOMBRE_PR1': 'NOMBRE_PR1', 'FECHA_ACTU': 'FECHA_ACTU', });
lyr_recorrido_2.set('fieldAliases', {'fid': 'fid', 'recorrido': 'recorrido', });
lyr_usos_3.set('fieldAliases', {'fid': 'fid', 'uso': 'uso', });
lyr_fincas_ucr_1.set('fieldImages', {'fid': '', 'ID': 'TextEdit', 'NOMBRE_PRO': 'TextEdit', 'UBICACION': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETRO': 'TextEdit', 'CODIGO_REC': 'TextEdit', 'CODIGO_SED': 'TextEdit', 'ID_PROVINC': 'TextEdit', 'ID_CANTON': 'TextEdit', 'ID_DISTRIT': 'TextEdit', 'LOCK_ID': 'TextEdit', 'ES_CON_USO': 'CheckBox', 'CANTIDAD_C': 'TextEdit', 'IMAGEN': 'TextEdit', 'ID_PROPIED': 'TextEdit', 'EXISTE': 'CheckBox', 'FECHA_ULT_': 'DateTime', 'NOMBRE_DIS': 'TextEdit', 'NOMBRE_CAN': 'TextEdit', 'NOMBRE_PR1': 'TextEdit', 'FECHA_ACTU': 'TextEdit', });
lyr_recorrido_2.set('fieldImages', {'fid': 'TextEdit', 'recorrido': 'TextEdit', });
lyr_usos_3.set('fieldImages', {'fid': 'TextEdit', 'uso': 'ValueMap', });
lyr_fincas_ucr_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'NOMBRE_PRO': 'no label', 'UBICACION': 'no label', 'AREA': 'no label', 'PERIMETRO': 'no label', 'CODIGO_REC': 'no label', 'CODIGO_SED': 'no label', 'ID_PROVINC': 'no label', 'ID_CANTON': 'no label', 'ID_DISTRIT': 'no label', 'LOCK_ID': 'no label', 'ES_CON_USO': 'no label', 'CANTIDAD_C': 'no label', 'IMAGEN': 'no label', 'ID_PROPIED': 'no label', 'EXISTE': 'no label', 'FECHA_ULT_': 'no label', 'NOMBRE_DIS': 'no label', 'NOMBRE_CAN': 'no label', 'NOMBRE_PR1': 'no label', 'FECHA_ACTU': 'no label', });
lyr_recorrido_2.set('fieldLabels', {'fid': 'no label', 'recorrido': 'inline label - always visible', });
lyr_usos_3.set('fieldLabels', {'fid': 'no label', 'uso': 'inline label - always visible', });
lyr_usos_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});