/**erots
id: 5ee478256f65cd00087cafa1
build: 1
*/
var diskinfo;
var memoryinfo;

$timer.schedule({
  interval: 0.3,
  handler: function() {
    var ssid = $device.ssid;
    var address = $device.wlanAddress
    if ($device.networkType == 2) {
      ssid.SSID = "蜂窝数据";
      address = "N/A";
    }
    var diskfree = $device.space.disk.free.string;
    var disktotal = $device.space.disk.total.string;
    var memoryfree = $device.space.memory.free.string;
    var memorytotal = $device.space.memory.total.string;
    diskinfo = "D: " + diskfree + "/" + disktotal;
    memoryinfo = "M: " + memoryfree + "/" + memorytotal;
    $ui.render({
      views: [
        {
          type: "label",
          props: {
            id: "ssid",
            text: "N: " + ssid.SSID
          },
          layout: function(make, view) {
            make.height.equalTo(50);
            make.width.equalTo(180);
            make.top.equalTo(5);
            make.left.equalTo(20);
          }
        },
        {
          type: "label",
          props: {
            id: "address",
            text: "IP: " + address
          },
          layout: function(make, view) {
            make.height.equalTo(50);
            make.width.equalTo(180);
            make.top.equalTo($("ssid").top);
            make.left.equalTo($("ssid").right).offset(25);
          }
        },
        {
          type: "label",
          props: {
            id: "disk",
            text: diskinfo
          },
          layout: function(make, view) {
            make.height.equalTo(50);
            make.width.equalTo(180);
            make.top.inset(50);
            make.left.offset(20);
          }
        },
        {
          type: "label",
          props: {
            id: "memory",
            text: memoryinfo
          },
          layout: function(make, view) {
            make.height.equalTo(50);
            make.width.equalTo(180);
            make.top.inset(50);
            make.left.equalTo($("address").left);
          }
        }
      ]
    });
  }
});