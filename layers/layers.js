var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Dep_Ucayali_1 = new ol.format.GeoJSON();
var features_Dep_Ucayali_1 = format_Dep_Ucayali_1.readFeatures(json_Dep_Ucayali_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dep_Ucayali_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dep_Ucayali_1.addFeatures(features_Dep_Ucayali_1);
var lyr_Dep_Ucayali_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dep_Ucayali_1, 
                style: style_Dep_Ucayali_1,
                popuplayertitle: 'Dep_Ucayali',
                interactive: true,
                title: '<img src="styles/legend/Dep_Ucayali_1.png" /> Dep_Ucayali'
            });
var format_Prov_Ucayali_2 = new ol.format.GeoJSON();
var features_Prov_Ucayali_2 = format_Prov_Ucayali_2.readFeatures(json_Prov_Ucayali_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Prov_Ucayali_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Prov_Ucayali_2.addFeatures(features_Prov_Ucayali_2);
var lyr_Prov_Ucayali_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Prov_Ucayali_2, 
                style: style_Prov_Ucayali_2,
                popuplayertitle: 'Prov_Ucayali',
                interactive: true,
                title: '<img src="styles/legend/Prov_Ucayali_2.png" /> Prov_Ucayali'
            });
var format_Rios_Ucayali_3 = new ol.format.GeoJSON();
var features_Rios_Ucayali_3 = format_Rios_Ucayali_3.readFeatures(json_Rios_Ucayali_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rios_Ucayali_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rios_Ucayali_3.addFeatures(features_Rios_Ucayali_3);
var lyr_Rios_Ucayali_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rios_Ucayali_3, 
                style: style_Rios_Ucayali_3,
                popuplayertitle: 'Rios_Ucayali',
                interactive: true,
    title: 'Rios_Ucayali<br />\
    <img src="styles/legend/Rios_Ucayali_3_0.png" /> <br />\
    <img src="styles/legend/Rios_Ucayali_3_1.png" /> Quebrada Húmeda<br />\
    <img src="styles/legend/Rios_Ucayali_3_2.png" /> Río Principal<br />\
    <img src="styles/legend/Rios_Ucayali_3_3.png" /> Río Secundario<br />' });
var format_Vias_Ucayali_4 = new ol.format.GeoJSON();
var features_Vias_Ucayali_4 = format_Vias_Ucayali_4.readFeatures(json_Vias_Ucayali_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vias_Ucayali_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vias_Ucayali_4.addFeatures(features_Vias_Ucayali_4);
var lyr_Vias_Ucayali_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vias_Ucayali_4, 
                style: style_Vias_Ucayali_4,
                popuplayertitle: 'Vias_Ucayali',
                interactive: true,
    title: 'Vias_Ucayali<br />\
    <img src="styles/legend/Vias_Ucayali_4_0.png" /> Afirmado<br />\
    <img src="styles/legend/Vias_Ucayali_4_1.png" /> Proyectado<br />\
    <img src="styles/legend/Vias_Ucayali_4_2.png" /> Sin Afirmar<br />\
    <img src="styles/legend/Vias_Ucayali_4_3.png" /> Trocha Carrozable<br />\
    <img src="styles/legend/Vias_Ucayali_4_4.png" /> <br />' });
var format_listado_iiee_Ucayali_5 = new ol.format.GeoJSON();
var features_listado_iiee_Ucayali_5 = format_listado_iiee_Ucayali_5.readFeatures(json_listado_iiee_Ucayali_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_listado_iiee_Ucayali_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_listado_iiee_Ucayali_5.addFeatures(features_listado_iiee_Ucayali_5);
var lyr_listado_iiee_Ucayali_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_listado_iiee_Ucayali_5, 
                style: style_listado_iiee_Ucayali_5,
                popuplayertitle: 'listado_iiee_Ucayali',
                interactive: true,
    title: 'listado_iiee_Ucayali<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_4.png" /> Básica Especial - PRITE<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_5.png" /> Escuela Superior Pedagógica<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_6.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_7.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_8.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_9.png" /> Instancia de Apoyo<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_10.png" /> Primaria<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_11.png" /> Secundaria<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_12.png" /> Superior Formación Artística<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_13.png" /> Superior Pedagógica<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_14.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_15.png" /> Técnico Productiva - CETPRO<br />\
    <img src="styles/legend/listado_iiee_Ucayali_5_16.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Dep_Ucayali_1.setVisible(true);lyr_Prov_Ucayali_2.setVisible(true);lyr_Rios_Ucayali_3.setVisible(true);lyr_Vias_Ucayali_4.setVisible(true);lyr_listado_iiee_Ucayali_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Dep_Ucayali_1,lyr_Prov_Ucayali_2,lyr_Rios_Ucayali_3,lyr_Vias_Ucayali_4,lyr_listado_iiee_Ucayali_5];
lyr_Dep_Ucayali_1.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_Prov_Ucayali_2.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'Nombre de la provincia', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'Videos': 'Video Informativo', 'Wikipedia': 'Información del distrito', 'Imagen': 'Imagen referente ala provincia', });
lyr_Rios_Ucayali_3.set('fieldAliases', {'fid': 'fid', 'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_Vias_Ucayali_4.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_listado_iiee_Ucayali_5.set('fieldAliases', {'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Latitud': 'Latitud', 'Longitud': 'Longitud', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_Dep_Ucayali_1.set('fieldImages', {'fid': 'TextEdit', 'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', });
lyr_Prov_Ucayali_2.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'Hidden', 'FIRST_IDPR': 'Hidden', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', 'Videos': 'TextEdit', 'Wikipedia': 'TextEdit', 'Imagen': 'ExternalResource', });
lyr_Rios_Ucayali_3.set('fieldImages', {'fid': 'TextEdit', 'Rasgo_Prin': 'TextEdit', 'Rasgo_Secu': 'TextEdit', 'Nombre': 'TextEdit', 'Longitud': 'TextEdit', });
lyr_Vias_Ucayali_4.set('fieldImages', {'fid': 'TextEdit', 'RODADURA': 'TextEdit', 'COD_DS11': 'TextEdit', 'COD_DS12': 'TextEdit', 'TRAY_DS12': 'TextEdit', 'TRAY_DS11': 'TextEdit', 'UBIGEO': 'TextEdit', 'DEP': 'TextEdit', 'PROV': 'TextEdit', 'COD_DEP': 'TextEdit', 'COD_PROV': 'TextEdit', 'LONG_KM': 'TextEdit', 'OBS': 'TextEdit', 'SENTIDO': 'TextEdit', 'BASE': 'TextEdit', 'DATA': 'TextEdit', 'FECHA_ACTU': 'TextEdit', 'FUENTE': 'TextEdit', 'COD_RODADU': 'TextEdit', 'NOMBDIST': 'TextEdit', 'CAPITAL': 'TextEdit', });
lyr_listado_iiee_Ucayali_5.set('fieldImages', {'Código Modular': 'TextEdit', 'Anexo': 'TextEdit', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'TextEdit', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'TextEdit', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'TextEdit', 'Dirección': 'TextEdit', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Latitud': 'TextEdit', 'Longitud': 'TextEdit', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_Dep_Ucayali_1.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'header label - always visible', 'COUNT': 'header label - always visible', 'FIRST_IDDP': 'header label - always visible', 'HECTARES': 'header label - always visible', });
lyr_Prov_Ucayali_2.set('fieldLabels', {'fid': 'header label - always visible', 'NOMBPROV': 'header label - always visible', 'FIRST_NOMB': 'header label - always visible', 'LAST_DCTO': 'hidden field', 'LAST_LEY': 'header label - always visible', 'FIRST_FECH': 'header label - always visible', 'LAST_FECHA': 'header label - always visible', 'MIN_SHAPE_': 'header label - always visible', 'ha': 'header label - always visible', 'Videos': 'header label - always visible', 'Wikipedia': 'header label - always visible', 'Imagen': 'header label - always visible', });
lyr_Rios_Ucayali_3.set('fieldLabels', {'fid': 'no label', 'Rasgo_Prin': 'no label', 'Rasgo_Secu': 'no label', 'Nombre': 'no label', 'Longitud': 'no label', });
lyr_Vias_Ucayali_4.set('fieldLabels', {'fid': 'no label', 'RODADURA': 'no label', 'COD_DS11': 'no label', 'COD_DS12': 'no label', 'TRAY_DS12': 'no label', 'TRAY_DS11': 'no label', 'UBIGEO': 'no label', 'DEP': 'no label', 'PROV': 'no label', 'COD_DEP': 'no label', 'COD_PROV': 'no label', 'LONG_KM': 'no label', 'OBS': 'no label', 'SENTIDO': 'no label', 'BASE': 'no label', 'DATA': 'no label', 'FECHA_ACTU': 'no label', 'FUENTE': 'no label', 'COD_RODADU': 'no label', 'NOMBDIST': 'no label', 'CAPITAL': 'no label', });
lyr_listado_iiee_Ucayali_5.set('fieldLabels', {'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Latitud': 'no label', 'Longitud': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_listado_iiee_Ucayali_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});