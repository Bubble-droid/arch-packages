var plasma = getApiVersion(1);

var layout = {
    "desktops": [
        {
            "applets": [
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "color": "green",
                            "cursorPosition": "0",
                            "fontSize": "12",
                            "noteId": "c8d57640-884f-4713-9591-3d945c62c4"
                        }
                    },
                    "geometry.height": 0,
                    "geometry.width": 0,
                    "geometry.x": 0,
                    "geometry.y": 0,
                    "plugin": "org.kde.plasma.notes",
                    "title": "记事贴"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "color": "blue",
                            "cursorPosition": "0",
                            "fontSize": "12",
                            "noteId": "eb8ab35d-a744-43ce-9ce4-e7cc283ee9"
                        }
                    },
                    "geometry.height": 0,
                    "geometry.width": 0,
                    "geometry.x": 0,
                    "geometry.y": 0,
                    "plugin": "org.kde.plasma.notes",
                    "title": "记事贴"
                },
                {
                    "config": {
                        "/General": {
                            "cursorPosition": "0",
                            "fontSize": "12",
                            "noteId": "d4d3bb2c-d3d8-4f51-802e-b591787f9f"
                        }
                    },
                    "geometry.height": 0,
                    "geometry.width": 0,
                    "geometry.x": 0,
                    "geometry.y": 0,
                    "plugin": "org.kde.plasma.notes",
                    "title": "记事贴"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "color": "orange",
                            "cursorPosition": "0",
                            "fontSize": "12",
                            "noteId": "f7e82422-c480-4b80-a578-6890552afb"
                        }
                    },
                    "geometry.height": 0,
                    "geometry.width": 0,
                    "geometry.x": 0,
                    "geometry.y": 0,
                    "plugin": "org.kde.plasma.notes",
                    "title": "记事贴"
                }
            ],
            "config": {
                "/": {
                    "ItemGeometries-1920x1080": "Applet-276:0,0,448,944,0;Applet-277:448,0,448,944,0;Applet-280:1024,0,448,944,0;Applet-279:1472,0,448,944,0;",
                    "ItemGeometriesHorizontal": "Applet-276:0,0,448,944,0;Applet-277:448,0,448,944,0;Applet-280:1024,0,448,944,0;Applet-279:1472,0,448,944,0;",
                    "formfactor": "0",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                },
                "/Wallpaper/org.kde.image/General": {
                    "Image": "file:///usr/share/wallpapers/nordic-wallpaper/contents/images/1920x1080.jpg",
                    "SlidePaths": "/usr/share/wallpapers/"
                }
            },
            "wallpaperPlugin": "org.kde.image"
        }
    ],
    "panels": [
        {
            "alignment": "center",
            "applets": [
                {
                    "config": {
                        "/General": {
                            "launchers": "applications:systemsettings.desktop,preferred://filemanager,applications:org.kde.komodo.desktop,applications:org.kde.konsole.desktop,preferred://browser,applications:code-oss.desktop,applications:gui-for-singbox.desktop"
                        }
                    },
                    "plugin": "org.kde.plasma.icontasks"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.marginsseparator"
                }
            ],
            "config": {
                "/": {
                    "formfactor": "2",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                }
            },
            "floating": true,
            "floatingApplets": true,
            "height": 2.5,
            "hiding": "dodgewindows",
            "lengthMode": "fit",
            "location": "bottom",
            "maximumLength": 80,
            "minimumLength": 80,
            "offset": 0,
            "opacity": "translucent"
        },
        {
            "alignment": "center",
            "applets": [
                {
                    "config": {
                        "/": {
                            "popupHeight": "581",
                            "popupWidth": "689"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "favoritesPortedToKAstats": "true",
                            "icon": "distributor-logo-archlinux",
                            "primaryActions": "1",
                            "systemFavorites": "lock-screen\\,logout\\,save-session\\,switch-user"
                        }
                    },
                    "plugin": "org.kde.plasma.kickoff"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.marginsseparator"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.panelspacer"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "550",
                            "popupWidth": "810"
                        },
                        "/Appearance": {
                            "dateFormat": "isoDate",
                            "enabledCalendarPlugins": "astronomicalevents,holidaysevents,alternatecalendar",
                            "fontFamily": "Noto Sans CJK SC",
                            "fontSize": "12",
                            "fontStyleName": "Medium",
                            "fontWeight": "500"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "org.kde.plasma.digitalclock"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.panelspacer"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.marginsseparator"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "showLowSpeeds": "true"
                        }
                    },
                    "plugin": "org.kde.netspeedWidget"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.marginsseparator"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.systemtray"
                }
            ],
            "config": {
                "/": {
                    "formfactor": "2",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                }
            },
            "floating": true,
            "floatingApplets": true,
            "height": 1.75,
            "hiding": "dodgewindows",
            "lengthMode": "fill",
            "location": "top",
            "maximumLength": 80,
            "minimumLength": 80,
            "offset": 0,
            "opacity": "translucent"
        }
    ],
    "serializationFormatVersion": "1"
}
;

plasma.loadSerializedLayout(layout);
