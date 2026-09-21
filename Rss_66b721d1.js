/**erots
id: 66b721d191d2fe228f6eb5e9
build: 1
*/
const fetchData = async (rss) => {
  const url = "https://api.rss2json.com/v1/api.json?rss_url=" + rss;
  const key = rss
  try {
    const data = await new Promise(
      (resolve, reject) => {
        $http.get({
          url,
          handler: ({ error, data }) => {
            if (error) {
              reject(error);
            } else {
              resolve(data);
            }
          },
        });
      }
    );
    const time = new Date()
      .toLocaleTimeString('zh-CN')
      .slice(0, 5);
    const logo = data.feed.link + '/favicon.ico';
    const webtitle = data.feed.title;
    const result = {
      data,
      updatedAt: time,
      logo: logo,
      webtitle: webtitle
    };

    $cache.set(key + 'cache', result);
    return result;
  } catch (e) {
    const result = $cache.get(key + 'cache');
    return result;
  }
};

const inputValue = $widget.inputValue;
let rss = inputValue ? inputValue : 'https://www.ithome.com/rss/'
const { data, updatedAt, logo, webtitle } = await fetchData(rss);

function truncateString(str, maxLength=5) {
  let len = 0;
  let truncated = '';

  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    // 判断字符是否是中文，根据 UTF-16 编码规则，中文字符编码范围为 0x4E00 到 0x9FFF
    if (char >= '\u4E00' && char <= '\u9FFF') {
      len += 2; // 中文字符长度加2
    } else {
      len += 1; // 英文字符长度加1
    }
    if (len <= maxLength) {
      truncated += char;
    } else {
      break;
    }
  }

  return truncated;
}

let list = [];
data.items.forEach((v, k) => {
  if (k > 5) { return false }
  const index = k + 1;
  let end = v.title.length>=35?'...':'';
  const title ='[' +index + '] ' + truncateString(v.title,35) + end;
  list[k] = {
    type: "text",
    props: {
      text: title,
      link: v.link,
      font: {
        size: 14,
        monospaced: true,
        font: $font("bold", 32)
      }
    }
  };
});
list.push({
  type: 'hstack',
  props: {
    offset: $point(0, 0)
  },
  views: [
    {
      type: 'image',
      props: {
        frame: {
          width: 15,
          height: 15
        },
        image: $image(logo),
        resizable: true,
        scaledToFit: true,
      },
    },
    {
      type: 'text',
      props: {
        text: webtitle + ` 更新于 ` + updatedAt,
        font: {
          size: 11,
          monospaced: true
        }
      },
    }
  ],
})
$widget.setTimeline(ctx => {

  return {
    type: "vstack",
    props: {
      background: $color({
        light: '#fff',
        dark: '#242426',
      }),
      minLength: 5,
      minimumScaleFactor: 0.5,
      padding: $insets(0, 12, 0, 0),
      alignment: $widget.horizontalAlignment.leading,
      spacing: 3,
      frame: {
        maxWidth: Infinity,
        maxHeight: Infinity,
        alignment: $widget.alignment.leading
      }
    },
    views: list
  }
  
});