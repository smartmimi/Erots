/**erots
id: 5e854653743cde00080bc15d
build: 1
*/
let sharedSecret = "XXX"

/*
shared_secret 获取方法：

1. 如果之前没有设置过手机令牌，可以在 Windows 上下载 SteamDesktopAuthenticator ( https://github.com/Jessecar96/SteamDesktopAuthenticator/releases )，根据软件的引导设置手机令牌，完成后在该软件安装目录下 maFiles 文件夹中，可以找到一个以 Steamguard 开头的文件，在其中找到 "shared_secret":"XXXXX…"，将后面引号内的内容替换到脚本第一行的变量即可。

2. 如果之前已经设置过手机令牌，可以在 Steam 选择丢失令牌，然后按照 1 的方法设置新的令牌；如果不想重设令牌，则需要从 iOS 的 Steam app 中提取 shared_secret，方法是：使用 iTunes (苹果官网版本，非 Windows 应用商店版本) 对手机进行不加密完整备份，然后下载 iExplorer ( https://macroplant.com/iexplorer ，不需购买，试用即可) ，用该软件浏览 iPhone 的备份，搜索找到 AppDomain-com.valvesoftware.Steam 文件夹，其中的 Documents 目录下有一个以 Steamguard 开头的文件，使用文本编辑器打开该文件，即可找到 shared_secret，将其替换到脚本第一行的变量即可。

以上方法的详细说明可在 https://dwz.cn/gpGi7oIZ 找到 (英文)。
*/


let CryptoJS = require("crypto-js")

function wordArray2Uint8Array(wordArray) {
	var len = wordArray.words.length
	var u8_array = new Uint8Array(len << 2)
	var offset = 0, word, i
	for (i = 0; i < len; i++) {
		word = wordArray.words[i]
		u8_array[offset++] = word >> 24
		u8_array[offset++] = (word >> 16) & 0xff
		u8_array[offset++] = (word >> 8) & 0xff
		u8_array[offset++] = word & 0xff
	}
	return u8_array
}

function uint8Array2WordArray(u8Array) {
	var words = [], i = 0, len = u8Array.length
	while (i < len) {
		words.push(
			(u8Array[i++] << 24) |
			(u8Array[i++] << 16) |
			(u8Array[i++] << 8)  |
			(u8Array[i++])
		)
	}
	return {
		sigBytes: words.length * 4,
		words: words
	}
}

function long2ByteArray(long) {
  var byteArray = [0, 0, 0, 0, 0, 0, 0, 0]
  for (var i = 0; i < byteArray.length; i++) {
      var byte = long & 0xff
      byteArray[7 - i] = byte
      long = (long - byte) / 256
  }
  return byteArray
}

function getGuardCode(key, timestamp) {
  let STEAM_GUARD_CODE_TABLE = [50, 51, 52, 53, 54, 55, 56, 57, 66, 67, 68, 70, 71, 72, 74, 75, 77, 78, 80, 81, 82, 84, 86, 87, 88, 89]
  var decodedSharedSecret = CryptoJS.enc.Base64.parse(key)
  var timeBytes = uint8Array2WordArray(long2ByteArray(Math.floor(Math.floor(timestamp / 1000) / 30)))
  var timeLeft = 30 - Math.floor(timestamp / 1000) % 30
  var hashedData = wordArray2Uint8Array(CryptoJS.HmacSHA1(timeBytes, decodedSharedSecret))
  var b = hashedData[19] & 0xF
  var codePoint = 
    (hashedData[b] & 0x7F) << 24     |
    (hashedData[b + 1] & 0xFF) << 16 |
    (hashedData[b + 2] & 0xFF) << 8  |
    (hashedData[b + 3] & 0xFF)
  var codeArray = []
  for (var i = 0; i < 5; i++) {
    codeArray.push(STEAM_GUARD_CODE_TABLE[codePoint % STEAM_GUARD_CODE_TABLE.length])
    codePoint = Math.floor(codePoint / STEAM_GUARD_CODE_TABLE.length)
  }
  return {
    code: String.fromCharCode.apply(null, codeArray),
    timeLeft: timeLeft
  }
}


function colorForProgress(timeLeft) {
  return timeLeft <= 5 ? $color("red") : $color("tint")
}

$app.theme = "auto"

function renderUI() {
  var guardCode = getGuardCode(sharedSecret, Date.now())
  $ui.render({
    props: {
      title: "Steam Guard"
    },
    views: [{
      type: "label",
      props: {
        id: "codeLabel",
        text: guardCode.code,
        align: $align.center,
        font: $font("bold", 36)
      },
      layout: function(make, view) {
        make.top.equalTo(view.super).offset(5)
        make.centerX.equalTo(view.super)
      }
    },
    {
      type: "progress",
      props: {
        id: "progress",
        value: guardCode.timeLeft / 30,
        progressColor: colorForProgress(guardCode.timeLeft)
      },
      layout: function(make, view) {
        make.top.equalTo($("codeLabel").bottom).offset(10)
        make.centerX.equalTo(view.super)
        make.left.right.inset(40)
      }
    }]
  })
}

renderUI()
var timer = $timer.schedule({
  interval: 1,
  handler: function() {
    var guardCode = getGuardCode(sharedSecret, Date.now())
    $("progress").progressColor = colorForProgress(guardCode.timeLeft)
    $("codeLabel").text = guardCode.code
    $("progress").value = guardCode.timeLeft / 30
  }
})
