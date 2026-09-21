/**erots
id: 5f85811d80436b71477de4d3
build: 1
*/
var space = $device.space;
//console.log(space.disk.free.string)

var freestring = space.disk.free.string;

const dynamicColor = $color($rgba(52, 199, 89, 1), $rgba(48, 209, 88, 1));

const secondary = $color("#666666", "#acacac");

$widget.setTimeline(ctx => {
  return {
    type: "vstack",
    props: {
      alignment: "leading",
      frame: {
        maxWidth: Infinity,
        maxHeight: Infinity,
        alignment: "topLeading"
      },
      padding: 15
    },
    views: [
      {
        type: "hstack",
        views: [
          {
            type: "color",
            props: {
              color: dynamicColor,
              frame: {
                width: 6,
                height: 25
              },
              cornerRadius: 3
            }
          },
          {
            type: "text",
            props: {
              text: freestring,
              color: dynamicColor,
              font: $font(24),
              bold: true,
              frame: { height: 80 }
            }
          }
        ]
      },
      { type: "spacer" },
      {
        type: "text",
        props: {
          text: "当前剩余内存",
          font: $font(10),
          //bold: true,
          frame: { height: 40 },
          color: secondary
        }
      }
    ]
  };
});