/**erots
id: 6a84b10ed7aac32a5488435c
build: 3
*/
/** erots
id: 6527a2d2148ca73eb397dfae
build: 6
source: 1f5390f9f64d4841a44012957e33a8e6
*/
$app.validEnv = $env.app;
var pageTitle = "BUS (点击刷新位置)";
var mainColor = "#508AEB";

// 动态获取安全区域（灵动岛/刘海屏自动适配）
function getTopSafeArea() {
  try {
    var window = $objc("UIApplication").$sharedApplication().$keyWindow();
    if (!window || window.jsValue() === null) {
      window = $objc("UIApplication").$sharedApplication().$windows().$firstObject();
    }
    if (window && window.$safeAreaInsets) {
      var topInset = window.$safeAreaInsets().top;
      if (typeof topInset === "number" && topInset > 0) {
        return topInset;
      }
    }
  } catch (e) {
    // 降级处理
  }
  return $device.info.screen.height >= 812 ? 47 : 20;
}

var topOffset = getTopSafeArea();

getLocation();

function getLocation() {
  $ui.toast("正在获取最新位置与数据...");
  
  $location.fetch({
    handler: function(resp) {
      let lat = resp.lat;
      let lng = resp.lng;
      $location.stopUpdates();
      getCity(lat, lng);
    }
  });
}

async function getCity(lat, lng) {
  // 使用最新 HTTPS 接口，更新客户端 vc 版本号参数与精准度
  let apiUrl = `https://api.chelaile.net.cn/goocity/city!localCity.action?s=IOS&gpsAccuracy=10.000000&gpstype=wgs&push_open=1&vc=11000&lat=${lat}&lng=${lng}`;
  
  try {
    let resp = await $http.get(apiUrl);
    let rawText = resp.data || "";
    
    // 清理接口返回的前后缀标记
    let cleanText = rawText.replace("**YGKJ", "").replace("YGKJ##", "").trim();
    let data = JSON.parse(cleanText);
    
    let localCity = data.jsonr && data.jsonr.data && data.jsonr.data.localCity;
    if (localCity) {
      let cityId = localCity.cityId;
      let cityName = $text.URLEncode(localCity.cityName);
      renderMap(lat, lng, cityId, cityName);
    } else {
      $ui.toast("获取城市数据异常，使用默认定位中...");
      renderMap(lat, lng, "000", "");
    }
  } catch (err) {
    $ui.toast("网络接口请求失败，重试中...");
    renderMap(lat, lng, "000", "");
  }
}

function renderMap(lat, lng, cityId, cityName) {
  // 全面更换为 HTTPS 链接，增加 timestamp 避开 H5 强缓存导致的数据滞后
  const timestamp = new Date().getTime();
  const url = `https://web.chelaile.net.cn/ch5/index.html?showFav=1&switchCity=1&showTopLogo=0&gpstype=wgs&src=webapp_map&utm_medium=menu&showHeader=1&hideFooter=1&cityName=${cityName}&cityId=${cityId}&supportSubway=1&cityVersion=1&lat=${lat}&lng=${lng}&_t=${timestamp}#!/linearound`;
  
  $ui.render({
    props: {
      type: "view",
      navBarHidden: true,
      bgcolor: $color(mainColor)
    },
    views: [
      {
        type: "label",
        props: {
          text: "",
          id: "close"
        },
        layout: function(make) {
          make.top.inset(topOffset + 5);
          make.right.inset(15);
          make.height.equalTo(30);
          make.width.equalTo(60);
        },
        events: {
          tapped: function() {
            $app.close(0);
          }
        }
      },
      {
        type: "button",
        props: {
          title: pageTitle,
          id: "cityName",
          textColor: $color("#fff"),
          bgcolor: $color("clear"),
          align: $align.center,
          font: $font("bold", 16)
        },
        layout: function(make) {
          make.top.inset(topOffset + 3);
          make.centerX.equalTo(0);
          make.height.equalTo(30);
        },
        events: {
          tapped: function() {
            getLocation();
          }
        }
      },
      {
        type: "web",
        props: {
          url: url,
          id: "webView",
          style: `.detail__bottom.show-fav .swap-container, .detail__bottom.show-fav .fav-container, .detail__bottom.show-fav .ads, .detail__bottom.show-fav .same-station-container, .detail__bottom.show-fav .refresh-container{background-color:transparent !important}.container{max-width:none}.page-list .switch-city{display:none;}.page-list .div-imitate-search-ui{padding:9px;}.around-refresh{background-color: ${mainColor}}.page-list .div-imitate-input{text-align: center;}`
        },
        layout: function(make, view) {
          make.top.equalTo($("cityName").bottom).offset(5);
          make.left.right.equalTo(0);
          make.bottom.equalTo(0);
        },
        events: {
          didFinish: function(sender) {
            $delay(1, function() {
              sender.transparent = true;
            });
          }
        }
      }
    ]
  });
}
