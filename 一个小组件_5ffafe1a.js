/**erots
id: 5ffafe1a7d64400b917a679f
build: 5
*/
var freeStorage = $device.space;
var freeStorageString = freeStorage.disk.free.string;
var information = $device.info;
var batteryState = information.battery.state;
var batteryLevel = information.battery.level;
var battryString = (batteryLevel * 100).toFixed().toString() + " %";
var battryDescription;
var networkType = $device.networkType;
if (batteryState == 2){
    battryDescription = "iPhone 正在充电";
}else {
    battryDescription = "iPhone 剩余电量";
}

var freeStorageNumber = parseInt(freeStorageString);
var freeStorageColor;
if (freeStorageNumber > 20){
    freeStorageColor = "green";
}else if (freeStorageNumber > 10){
    freeStorageColor = "yellow";
}else{
    freeStorageColor = "red";
}

var batteryColor;
if (batteryLevel > 0.50){
    batteryColor = "green";
}else if (batteryLevel > 0.20){
    batteryColor = "yellow";
    if (networkType == 2 && batteryState != 2){
      battryDescription = "建议开启省电模式";
    }
}else {
    batteryColor = "red";
    if (batteryState != 2){
    battryDescription = "iPhone 需要充电";
    }
}

$widget.setTimeline({
    render: ctx =>{
        return {
            type: "vstack",
            props: {
                alignment: $widget.horizontalAlignment.leading,
                spacing: 15,
                frame:{
                    maxWidth: Infinity,
                    maxHeight: Infinity
                },
                padding: 18
            },
            views: [
                {
                type: "hstack",
                props: {
                    alignment: $widget.verticalAlignment.center,
                    spacing: 10
                },
                views:[
                    {
                        type: "color",
                        props: {
                            frame:{
                                width: 5,
                                height: 20
                            },
                            color: freeStorageColor,
                            cornerRadius: 3
                        }
                    },
                    {
                        type: "text",
                        props: {
                            text: freeStorageString,
                            font: $font(24),
                            bold: true,
                            color: $color("tintColor"),
                            frame:{
                                height: 25
                            }
                        }
                    }
                ]
            },
            {
                type: "text",
                props: {
                    text: "iPhone 可用储存空间",
                    frame: {
                        height: 16
                    },
                    font: $font(13),
                    color: $color("systemGray2"),
                }
            },
            {
                type: "divider",
                props: {
                    background: $color("systemGray2")
                }
            },
            {
                type: "hstack",
                props: {
                    alignment: "center",
                    spacing: 10
                },
                views:[
                    {
                        type: "color",
                        props: {
                            color: batteryColor,
                            frame: {
                                width: 5,
                                height: 20
                            },
                            cornerRadius: 3
                        }
                    },
                    {
                    type: "text",
                    props: {
                        text: battryString,
                        font: $font(24),
                        color: $color("tintColor"),
                        bold: true,
                        frame: {
                            height: 25
                        }
                    } 
                    }
                ]
            },
            {
                type: "text",
                props: {
                    text: battryDescription,
                    frame: {
                        height: 16
                    },
                    font: $font(13),
                    color: $color("systemGray2")
                }
            }
            ]
        }
    }
})