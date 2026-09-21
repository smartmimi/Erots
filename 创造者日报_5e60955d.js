/**erots
id: 5e60955d40595e0008b069af
build: 2
*/
const wid = $device.info.screen.width;
const hei = $device.info.screen.height;


let page = 1;
let products = [];
$ui.render({
    props: {
        navBarHidden: true,
        statusBarStyle: 0
    },
    layout: $layout.fill,
    views: [{
            type: "view",
            props: {
                bgcolor: $color("#e9ecef"),
            },
            layout: function(make, view) {
                make.width.equalTo(view.super);
                make.height.equalTo(80)
                make.top.left.right.inset(0)
            },
            views: [{
                type: "label",
                props: {
                    text: "创造者日报",
                    font: $font("bold", 18),
                    align: $align.center
                },
                layout: function(make, view) {
                    make.left.equalTo(view.super).offset(15)
                    make.top.inset(40)
                    make.centerX.equalTo(view.super)
                }
            }]
        },

        {
            type: "matrix",
            props: {
                id: "listView",
                columns: 1,
                itemHeight: 80,
                spacing: 10,
                template: {
                    props: {
                        bgcolor: $color("#F0F0F0"),
                        radius: 10
                    },
                    views: [{
                            type: "image",
                            props: {
                                id: "icon"
                            },
                            layout: (make, view) => {
                                make.left.equalTo(7);
                                make.top.equalTo(7);
                                make.size.equalTo($size(70, 70))
                            }
                        },
                        {
                            type: "label",
                            layout: (make, view) => {
                                make.top.equalTo(15);
                                make.left.equalTo(90)
                                make.width.equalTo(100);
                            },
                            views: [{
                                    type: "label",
                                    props: {
                                        id: "label",
                                        lines: 0
                                    },
                                    layout: (make, view) => {
                                        make.top.equalTo(0);
                                        make.width.equalTo(100);
                                    }
                                },
                                {
                                    type: "label",
                                    props: {
                                        id: "des",
                                        lines: 2,
                                        font: $font(12),
                                        color: $color("gray"),
                                        autoFontSize: true
                                    },
                                    layout: (make, view) => {
                                        make.top.equalTo(25);
                                        make.width.equalTo(wid - 160);
                                    }
                                },
                                // {
                                //     type: "label",
                                //     props: {
                                //         id: "tag",
                                //         lines: 0,
                                //         font: $font(12),
                                //         color: $color("gray")
                                //     },
                                //     layout: (make, view) => {
                                //         make.top.equalTo(40);
                                //         make.width.equalTo(50);
                                //     }
                                // },
                                {
                                    type: "label",
                                    props: {
                                        lines: 0,
                                        font: $font(12),
                                        color: $color("black"),
                                        bgcolor: $color("white"),
                                        radius: 5
                                    },
                                    layout: (make, view) => {
                                        make.left.equalTo(wid - 160)
                                        make.top.equalTo(0);
                                        make.size.equalTo($size(40, 50))
                                    },
                                    views: [{
                                        type: "label",
                                        props: {
                                            id: "zan",
                                        },
                                        layout: (make, view) => {
                                            make.center.equalTo(view.super)
                                        },
                                    }]
                                },

                            ]
                        },
                    ]
                }
            },
            layout: function(make, view) {
                make.top.equalTo(80)
                make.size.equalTo($size(wid, hei - 80))
            },
            events: {
                didSelect: function(sender, indexPath, data) {
                    let { row } = indexPath;
                    $ui.push({
                        props: {
                            title: products[row].name
                        },
                        views: [{
                            type: "web",
                            props: {
                                url: "https://creatorsdaily.com/" + products[row].id
                            },
                            layout: $layout.fill
                        }]
                    });
                },
                didReachBottom: (sender) => {
                    $ui.toast("请求数据中...")
                    $device.taptic(1)
                    page++;
                    getData(page)
                    sender.endFetchingMore()

                }
            },

        }


    ]
});


function getData(page) {
    $ui.loading(true)
    $http.request({
        method: "POST",
        header: {
            "Content-Type": "application/json"
        },
        url: "https://api.creatorsdaily.com/graphql",
        body: { "operationName": null, "variables": { "page": page, "size": 20 }, "query": "query ($page: Int, $size: Int, $topic: [String!], $keyword: [String!], $order: String) {\n  getProducts(page: $page, size: $size, topic: $topic, keyword: $keyword, order: $order) {\n    total\n    data {\n      codeCount\n      id\n      name\n      description\n      isLike\n      likeCount\n      commentCount\n      createdAt\n      isMiniProgram\n      topics {\n        id\n        name\n        __typename\n      }\n      icon {\n        id\n        hash\n        __typename\n      }\n      discoverer {\n        id\n        nickname\n        username\n        email\n        number\n        createdAt\n        signinedAt\n        avatar {\n          id\n          hash\n          __typename\n        }\n        __typename\n      }\n      __typename\n    }\n    __typename\n  }\n}\n" },
        handler: function(resp) {
            $ui.loading(false)
            if (resp.data) {
                let { data } = resp.data.data.getProducts;
                products = products.concat(data);
                renderProduct(products)
            }

        }
    })
}


function renderProduct(data) {
    $("listView").data = data.map(function(item) {
        let icon = item.icon ? item.icon.hash : 'https://tva1.sinaimg.cn/large/00831rSTly1gcj3g32brij303k03ka9w.jpg'
        return {
            "label": { text: item.name },
            "des": { text: item.description },
            "tag": { text: item.name },
            "icon": { src: "https://media.creatorsdaily.com/" + icon },
            "zan": { text: item.likeCount }
        }
        $ui.animate({
            duration: 0.375,
            animation: function() {
                $("ListView").alpha = .9
            },
        })
    })
}


function fetchNetworkType() {
    let networkType = $device.networkType
    if (networkType == 0) {
        $ui.alert("您当前无网络,请检查后再试")
    } else if (networkType == 1) {
        // $ui.toast("您正在使用wifi网络")
    } else {
        // $ui.toast("您正在使用蜂窝数据网络")
    }
}

fetchNetworkType()
getData(page)