/**erots
id: 5e5f6fea40595e0008af72c4
build: 4
*/
const keyboardViewObj = [{
        "text": "彩虹屁",
        "icon": "heart.circle.fill",
        "color": "#474b51"
    },
    {
        "text": "毒鸡汤",
        "icon": "heart.slash.circle.fill",
        "color": "#abb2bf"
    }
];
$ui.render({
    views: [{
            type: "input",
            props: {
                keyboardView: {
                    type: "view",
                    props: {
                        height: 267
                    },
                    views: []
                }
            }
        },
        {
            type: "matrix",
            props: {
                columns: 2,
                itemHeight: 50,
                spacing: 10,
                template: {
                    props: {
                        id: "bgColor",
                        bgcolor: $color("#F0F0F0"),
                        radius: 5
                    },
                    views: [{
                            type: "image",
                            props: {
                                id: "icon"
                            },
                            layout: (make, view) => {
                                make.top.equalTo(15);
                                make.left.equalTo(10)
                            }
                        },
                        {
                            type: "label",
                            props: {
                                id: "label",
                                lines: 0
                            },
                            layout: (make, view) => {
                                make.top.equalTo(15);
                                make.left.equalTo(40)
                                make.width.equalTo(100);
                            }
                        }
                    ]
                },
                data: keyboardViewObj.map(item => {
                    return {
                        "label": { text: item.text, textColor: $color(item.color) },
                        "icon": { symbol: item.icon },
                        "bgColor": {
                            bgcolor: $color(item.color)
                        }
                    }
                })
            },
            layout: $layout.fill,
            events: {
                didSelect: function(sender, indexPath, data) {
                    console.log(indexPath.row);
                    let { row } = indexPath;
                    if (row === 0) {
                        getData('https://chp.shadiao.app/api.php?from=extrastu')
                    } else {
                        getData('https://du.shadiao.app/api.php?from=extrastu')
                    }
                }
            }
        }

    ]
});


function getData(url) {
    $http.get({
        url,
        handler: (res) => {
            if (res.data) {
                $clipboard.text = res.data;
                $device.taptic(0)
                $keyboard.insert(res.data);
                $keyboard.send();
                $ui.toast("已经为你复制到粘贴板")
            }
        }
    })
}