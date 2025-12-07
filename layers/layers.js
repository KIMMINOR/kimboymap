ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([13303680.067899, 1211643.622902, 13305817.064532, 1212723.174649]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Poblacion_1 = new ol.format.GeoJSON();
var features_Poblacion_1 = format_Poblacion_1.readFeatures(json_Poblacion_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Poblacion_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Poblacion_1.addFeatures(features_Poblacion_1);
var lyr_Poblacion_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Poblacion_1, 
                style: style_Poblacion_1,
                popuplayertitle: 'Poblacion',
                interactive: true,
                title: '<img src="styles/legend/Poblacion_1.png" /> Poblacion'
            });
var format_AceYorkMangalinoBoardingHouse_2 = new ol.format.GeoJSON();
var features_AceYorkMangalinoBoardingHouse_2 = format_AceYorkMangalinoBoardingHouse_2.readFeatures(json_AceYorkMangalinoBoardingHouse_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AceYorkMangalinoBoardingHouse_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AceYorkMangalinoBoardingHouse_2.addFeatures(features_AceYorkMangalinoBoardingHouse_2);
var lyr_AceYorkMangalinoBoardingHouse_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AceYorkMangalinoBoardingHouse_2, 
                style: style_AceYorkMangalinoBoardingHouse_2,
                popuplayertitle: 'Ace York Mangalino Boarding House',
                interactive: true,
                title: '<img src="styles/legend/AceYorkMangalinoBoardingHouse_2.png" /> Ace York Mangalino Boarding House'
            });
var format_BarangayHallBarangayPoblacion_3 = new ol.format.GeoJSON();
var features_BarangayHallBarangayPoblacion_3 = format_BarangayHallBarangayPoblacion_3.readFeatures(json_BarangayHallBarangayPoblacion_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BarangayHallBarangayPoblacion_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BarangayHallBarangayPoblacion_3.addFeatures(features_BarangayHallBarangayPoblacion_3);
var lyr_BarangayHallBarangayPoblacion_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BarangayHallBarangayPoblacion_3, 
                style: style_BarangayHallBarangayPoblacion_3,
                popuplayertitle: 'Barangay Hall Barangay Poblacion',
                interactive: true,
                title: '<img src="styles/legend/BarangayHallBarangayPoblacion_3.png" /> Barangay Hall Barangay Poblacion'
            });
var format_CasaRosa_4 = new ol.format.GeoJSON();
var features_CasaRosa_4 = format_CasaRosa_4.readFeatures(json_CasaRosa_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CasaRosa_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CasaRosa_4.addFeatures(features_CasaRosa_4);
var lyr_CasaRosa_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CasaRosa_4, 
                style: style_CasaRosa_4,
                popuplayertitle: 'Casa Rosa',
                interactive: true,
                title: '<img src="styles/legend/CasaRosa_4.png" /> Casa Rosa'
            });
var format_PoblacionPort_5 = new ol.format.GeoJSON();
var features_PoblacionPort_5 = format_PoblacionPort_5.readFeatures(json_PoblacionPort_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PoblacionPort_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PoblacionPort_5.addFeatures(features_PoblacionPort_5);
var lyr_PoblacionPort_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PoblacionPort_5, 
                style: style_PoblacionPort_5,
                popuplayertitle: 'Poblacion Port',
                interactive: true,
                title: '<img src="styles/legend/PoblacionPort_5.png" /> Poblacion Port'
            });
var format_DNRCENROTaytayPalawan_6 = new ol.format.GeoJSON();
var features_DNRCENROTaytayPalawan_6 = format_DNRCENROTaytayPalawan_6.readFeatures(json_DNRCENROTaytayPalawan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DNRCENROTaytayPalawan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DNRCENROTaytayPalawan_6.addFeatures(features_DNRCENROTaytayPalawan_6);
var lyr_DNRCENROTaytayPalawan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DNRCENROTaytayPalawan_6, 
                style: style_DNRCENROTaytayPalawan_6,
                popuplayertitle: 'DNR CENRO Taytay Palawan',
                interactive: true,
                title: '<img src="styles/legend/DNRCENROTaytayPalawan_6.png" /> DNR CENRO Taytay Palawan'
            });
var format_FortSantaIsabel_7 = new ol.format.GeoJSON();
var features_FortSantaIsabel_7 = format_FortSantaIsabel_7.readFeatures(json_FortSantaIsabel_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FortSantaIsabel_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FortSantaIsabel_7.addFeatures(features_FortSantaIsabel_7);
var lyr_FortSantaIsabel_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FortSantaIsabel_7, 
                style: style_FortSantaIsabel_7,
                popuplayertitle: 'Fort Santa Isabel',
                interactive: true,
                title: '<img src="styles/legend/FortSantaIsabel_7.png" /> Fort Santa Isabel'
            });
var format_GentoleoResidence_8 = new ol.format.GeoJSON();
var features_GentoleoResidence_8 = format_GentoleoResidence_8.readFeatures(json_GentoleoResidence_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GentoleoResidence_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GentoleoResidence_8.addFeatures(features_GentoleoResidence_8);
var lyr_GentoleoResidence_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GentoleoResidence_8, 
                style: style_GentoleoResidence_8,
                popuplayertitle: 'Gentoleo Residence',
                interactive: true,
                title: '<img src="styles/legend/GentoleoResidence_8.png" /> Gentoleo Residence'
            });
var format_TaytaypalawanMunicipalHall_9 = new ol.format.GeoJSON();
var features_TaytaypalawanMunicipalHall_9 = format_TaytaypalawanMunicipalHall_9.readFeatures(json_TaytaypalawanMunicipalHall_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TaytaypalawanMunicipalHall_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TaytaypalawanMunicipalHall_9.addFeatures(features_TaytaypalawanMunicipalHall_9);
var lyr_TaytaypalawanMunicipalHall_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TaytaypalawanMunicipalHall_9, 
                style: style_TaytaypalawanMunicipalHall_9,
                popuplayertitle: 'Taytay palawan Municipal Hall',
                interactive: true,
                title: '<img src="styles/legend/TaytaypalawanMunicipalHall_9.png" /> Taytay palawan Municipal Hall'
            });
var format_Road_10 = new ol.format.GeoJSON();
var features_Road_10 = format_Road_10.readFeatures(json_Road_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Road_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Road_10.addFeatures(features_Road_10);
var lyr_Road_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Road_10, 
                style: style_Road_10,
                popuplayertitle: 'Road',
                interactive: true,
                title: '<img src="styles/legend/Road_10.png" /> Road'
            });
var format_StJosephtheWorkerCathedral_11 = new ol.format.GeoJSON();
var features_StJosephtheWorkerCathedral_11 = format_StJosephtheWorkerCathedral_11.readFeatures(json_StJosephtheWorkerCathedral_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_StJosephtheWorkerCathedral_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_StJosephtheWorkerCathedral_11.addFeatures(features_StJosephtheWorkerCathedral_11);
var lyr_StJosephtheWorkerCathedral_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_StJosephtheWorkerCathedral_11, 
                style: style_StJosephtheWorkerCathedral_11,
                popuplayertitle: 'St.Joseph the Worker Cathedral',
                interactive: true,
                title: '<img src="styles/legend/StJosephtheWorkerCathedral_11.png" /> St.Joseph the Worker Cathedral'
            });
var format_TaytayPublicMarket_12 = new ol.format.GeoJSON();
var features_TaytayPublicMarket_12 = format_TaytayPublicMarket_12.readFeatures(json_TaytayPublicMarket_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TaytayPublicMarket_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TaytayPublicMarket_12.addFeatures(features_TaytayPublicMarket_12);
var lyr_TaytayPublicMarket_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TaytayPublicMarket_12, 
                style: style_TaytayPublicMarket_12,
                popuplayertitle: 'Taytay Public Market',
                interactive: true,
                title: '<img src="styles/legend/TaytayPublicMarket_12.png" /> Taytay Public Market'
            });
var format_PSUTAYTAYCAMPUS_13 = new ol.format.GeoJSON();
var features_PSUTAYTAYCAMPUS_13 = format_PSUTAYTAYCAMPUS_13.readFeatures(json_PSUTAYTAYCAMPUS_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PSUTAYTAYCAMPUS_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PSUTAYTAYCAMPUS_13.addFeatures(features_PSUTAYTAYCAMPUS_13);
var lyr_PSUTAYTAYCAMPUS_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PSUTAYTAYCAMPUS_13, 
                style: style_PSUTAYTAYCAMPUS_13,
                popuplayertitle: 'PSU TAYTAY CAMPUS',
                interactive: true,
                title: '<img src="styles/legend/PSUTAYTAYCAMPUS_13.png" /> PSU TAYTAY CAMPUS'
            });
var format_SantaMonicaParishChurch_14 = new ol.format.GeoJSON();
var features_SantaMonicaParishChurch_14 = format_SantaMonicaParishChurch_14.readFeatures(json_SantaMonicaParishChurch_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SantaMonicaParishChurch_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SantaMonicaParishChurch_14.addFeatures(features_SantaMonicaParishChurch_14);
var lyr_SantaMonicaParishChurch_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SantaMonicaParishChurch_14, 
                style: style_SantaMonicaParishChurch_14,
                popuplayertitle: 'Santa Monica Parish Church',
                interactive: true,
                title: '<img src="styles/legend/SantaMonicaParishChurch_14.png" /> Santa Monica Parish Church'
            });
var format_HappyGo_15 = new ol.format.GeoJSON();
var features_HappyGo_15 = format_HappyGo_15.readFeatures(json_HappyGo_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HappyGo_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HappyGo_15.addFeatures(features_HappyGo_15);
var lyr_HappyGo_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HappyGo_15, 
                style: style_HappyGo_15,
                popuplayertitle: 'Happy Go',
                interactive: true,
                title: '<img src="styles/legend/HappyGo_15.png" /> Happy Go'
            });
var format_JulioArzagaElementarySchool_16 = new ol.format.GeoJSON();
var features_JulioArzagaElementarySchool_16 = format_JulioArzagaElementarySchool_16.readFeatures(json_JulioArzagaElementarySchool_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JulioArzagaElementarySchool_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JulioArzagaElementarySchool_16.addFeatures(features_JulioArzagaElementarySchool_16);
var lyr_JulioArzagaElementarySchool_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JulioArzagaElementarySchool_16, 
                style: style_JulioArzagaElementarySchool_16,
                popuplayertitle: 'Julio Arzaga Elementary School',
                interactive: true,
                title: '<img src="styles/legend/JulioArzagaElementarySchool_16.png" /> Julio Arzaga Elementary School'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Poblacion_1.setVisible(true);lyr_AceYorkMangalinoBoardingHouse_2.setVisible(true);lyr_BarangayHallBarangayPoblacion_3.setVisible(true);lyr_CasaRosa_4.setVisible(true);lyr_PoblacionPort_5.setVisible(true);lyr_DNRCENROTaytayPalawan_6.setVisible(true);lyr_FortSantaIsabel_7.setVisible(true);lyr_GentoleoResidence_8.setVisible(true);lyr_TaytaypalawanMunicipalHall_9.setVisible(true);lyr_Road_10.setVisible(true);lyr_StJosephtheWorkerCathedral_11.setVisible(true);lyr_TaytayPublicMarket_12.setVisible(true);lyr_PSUTAYTAYCAMPUS_13.setVisible(true);lyr_SantaMonicaParishChurch_14.setVisible(true);lyr_HappyGo_15.setVisible(true);lyr_JulioArzagaElementarySchool_16.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Poblacion_1,lyr_AceYorkMangalinoBoardingHouse_2,lyr_BarangayHallBarangayPoblacion_3,lyr_CasaRosa_4,lyr_PoblacionPort_5,lyr_DNRCENROTaytayPalawan_6,lyr_FortSantaIsabel_7,lyr_GentoleoResidence_8,lyr_TaytaypalawanMunicipalHall_9,lyr_Road_10,lyr_StJosephtheWorkerCathedral_11,lyr_TaytayPublicMarket_12,lyr_PSUTAYTAYCAMPUS_13,lyr_SantaMonicaParishChurch_14,lyr_HappyGo_15,lyr_JulioArzagaElementarySchool_16];
lyr_Poblacion_1.set('fieldAliases', {'id': 'id', });
lyr_AceYorkMangalinoBoardingHouse_2.set('fieldAliases', {'id': 'id', });
lyr_BarangayHallBarangayPoblacion_3.set('fieldAliases', {'id': 'id', });
lyr_CasaRosa_4.set('fieldAliases', {'id': 'id', });
lyr_PoblacionPort_5.set('fieldAliases', {'id': 'id', });
lyr_DNRCENROTaytayPalawan_6.set('fieldAliases', {'id': 'id', });
lyr_FortSantaIsabel_7.set('fieldAliases', {'id': 'id', });
lyr_GentoleoResidence_8.set('fieldAliases', {'id': 'id', });
lyr_TaytaypalawanMunicipalHall_9.set('fieldAliases', {'id': 'id', });
lyr_Road_10.set('fieldAliases', {'id': 'id', });
lyr_StJosephtheWorkerCathedral_11.set('fieldAliases', {'id': 'id', });
lyr_TaytayPublicMarket_12.set('fieldAliases', {'id': 'id', });
lyr_PSUTAYTAYCAMPUS_13.set('fieldAliases', {'id': 'id', });
lyr_SantaMonicaParishChurch_14.set('fieldAliases', {'id': 'id', });
lyr_HappyGo_15.set('fieldAliases', {'id': 'id', });
lyr_JulioArzagaElementarySchool_16.set('fieldAliases', {'id': 'id', });
lyr_Poblacion_1.set('fieldImages', {'id': 'TextEdit', });
lyr_AceYorkMangalinoBoardingHouse_2.set('fieldImages', {'id': '', });
lyr_BarangayHallBarangayPoblacion_3.set('fieldImages', {'id': '', });
lyr_CasaRosa_4.set('fieldImages', {'id': '', });
lyr_PoblacionPort_5.set('fieldImages', {'id': '', });
lyr_DNRCENROTaytayPalawan_6.set('fieldImages', {'id': '', });
lyr_FortSantaIsabel_7.set('fieldImages', {'id': '', });
lyr_GentoleoResidence_8.set('fieldImages', {'id': '', });
lyr_TaytaypalawanMunicipalHall_9.set('fieldImages', {'id': '', });
lyr_Road_10.set('fieldImages', {'id': '', });
lyr_StJosephtheWorkerCathedral_11.set('fieldImages', {'id': '', });
lyr_TaytayPublicMarket_12.set('fieldImages', {'id': '', });
lyr_PSUTAYTAYCAMPUS_13.set('fieldImages', {'id': '', });
lyr_SantaMonicaParishChurch_14.set('fieldImages', {'id': '', });
lyr_HappyGo_15.set('fieldImages', {'id': '', });
lyr_JulioArzagaElementarySchool_16.set('fieldImages', {'id': '', });
lyr_Poblacion_1.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_AceYorkMangalinoBoardingHouse_2.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_BarangayHallBarangayPoblacion_3.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_CasaRosa_4.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_PoblacionPort_5.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_DNRCENROTaytayPalawan_6.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_FortSantaIsabel_7.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_GentoleoResidence_8.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_TaytaypalawanMunicipalHall_9.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_Road_10.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_StJosephtheWorkerCathedral_11.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_TaytayPublicMarket_12.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_PSUTAYTAYCAMPUS_13.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_SantaMonicaParishChurch_14.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_HappyGo_15.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_JulioArzagaElementarySchool_16.set('fieldLabels', {'id': 'inline label - always visible', });
lyr_JulioArzagaElementarySchool_16.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});