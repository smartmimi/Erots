/**erots
id: 5d292a5b7b968a0073422fd5
build: 1
*/
`
朋友圈输入法@PengYM
防止复制粘贴的内容在微信朋友圈被折叠，微商必备小工具。转载至公众号等媒体之前请邮件联系开发者1048217874@qq.com。
脚本永久更新地址：https://github.com/Peng-YM/JSBox
`

const delay = 30;

const operations = [
    {
        icon: "019",
        text: "粘贴"
    },
    {
        icon: "027",
        text: "清空"
    },
    {
        icon: "136",
        text: "发送"
    }
];

function timer(ms) {
    return new Promise(res => setTimeout(res, ms));
}


if($app.env === $env.keyboard){
    // open application
    application();
}else{
    // show not supported
    unsupportedView();
}

async function handleSend(){
    const inputContent = $("inputArea").text;
    $console.info(`Sending message: ${inputContent}`);

    // split lines
    const lines = inputContent.split("\n");
    let data = undefined;
    let words = [];
    lines.forEach(async (line) => {
        // tokenize line
        data = await $text.tokenize(line);
        words = words.concat(data);
        words.push("\n");  
    });

    for(let i = 0; i < words.length; i++){
        $keyboard.insert(words[i]);
        await timer(delay);
    }
}

function handleClear(){
    $("inputArea").text = "";
}

function handlePaste(){
    $("inputArea").text = $clipboard.text;
}

function unsupportedView(){
    $ui.render({
        type: "view",
        props: {
            title: "朋友圈输入法"
        },
        views: [{
            type: "label",
            props: {
                text: `请在键盘运行JSBox脚本`,
                font: $font("bold", 20),
                textColor: $color("red")
            },
            layout: function(make, view) {
                make.centerX.centerY.equalTo(view.super);
            }
        }]
    });
}

function application(){
    $ui.render({
        type: "view",
        props: {
            bgcolor: $rgb(235, 235, 235)
        },
        views: [
            {  
                // 操作栏
                type: "matrix",
                props: {
                    id: "operationsBar",
                    scrollEnabled: false,
                    columns: 3,
                    itemHeight: 50,
                    spacing: 0,
                    radius: 8,
                    template: {
                        props: {
                            bgcolor: $color("white"),
                        },
                        views: [
                            {
                                // icon
                                type: "image",
                                props: {
                                    id: "button_icon",
                                    bgcolor: $color("clear")
                                },
                                layout: function(make, view) {
                                    make.centerX.equalTo(view.super);
                                    make.width.height.equalTo(20);
                                    make.top.inset(5);
                                }
                            },
                            {
                                // text
                                type: "label",
                                props: {
                                    id: "button_label",
                                    font: $font(15)
                                },
                                layout: function(make, view) {
                                    var preView = view.prev;
                                    make.centerX.equalTo(preView);
                                    make.top.equalTo(preView.bottom).offset(5);
                                    make.bottom.inset(10);
                                }
                            }
                        ]
                    },
                    data: matrixData()
                },
                layout: function(make, view) {
                    make.height.equalTo(50);
                    make.left.right.bottom.inset(10);
                },
                events: {
                    didSelect: (sender, indexPath, data) => {
                        switch(indexPath.row){
                            case 0:
                                // 粘贴
                                handlePaste();
                                break;
                            case 1:
                                // 清空
                                handleClear();
                                break;
                            case 2:
                                // 发送
                                handleSend();
                                break;
                        }
                    }
                }         
            },
            {
                // 输入框
                type: "text",
                props: {
                    id: "inputArea",
                    radius: 8,
                    placeholder: "在此输入朋友圈内容",
                    text: $clipboard.text
                },
                layout: function(make, view){
                    make.left.right.top.inset(10);
                    make.bottom.equalTo($("operationsBar").top).offset(-10);
                }
            },
            
            
        ],
        layout: $layout.fill
    })
}

function matrixData(){
    return operations.map(item => {
        return {
            button_icon: {
                icon: $icon(item.icon, $color("darkGray"), $size(20, 20))
            },
            button_label: {
                text: item.text,
                textColor: $color("darkGray")
            }
        }
    })
}

