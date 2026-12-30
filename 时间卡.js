// 时间卡 · JSBox 桌面小组件（推荐中号）
// 移植自 smartmimi https://github.com/smartmimi/conf/tree/master/scripting/时间卡
// 运行即可预览。桌面小组件参数可填 1 或 2，留空使用下方默认值。
const THEME = 'auto' // 'auto' 跟随系统，1 宣纸青绿，2 月夜山河

;(function () {
/**
 * @日历算法来源 https://github.com/jjonline/calendar.js/blob/master/calendar.js
 * @1900-2100区间内的公历、农历互转
 * @charset UTF-8
 * @Author  Jea杨(JJonline@JJonline.Cn)
 * @Time    2014-7-21
 * @Time    2016-8-13 Fixed 2033hex、Attribution Annals
 * @Time    2016-9-25 Fixed lunar LeapMonth Param Bug
 * @Time    2017-7-24 Fixed use getTerm Func Param Error.use solar year,NOT lunar year
 * @Version 1.0.3
 * @公历转农历：calendar.solar2lunar(1987,11,01); //[you can ignore params of prefix 0]
 * @农历转公历：calendar.lunar2solar(1987,09,10); //[you can ignore params of prefix 0]
 */
const calendar = {
  /**
   * 农历1900-2100的润大小信息表
   * @Array Of Property
   * @return Hex
   */
  lunarInfo: [
    0x04bd8,
    0x04ae0,
    0x0a570,
    0x054d5,
    0x0d260,
    0x0d950,
    0x16554,
    0x056a0,
    0x09ad0,
    0x055d2, //1900-1909
    0x04ae0,
    0x0a5b6,
    0x0a4d0,
    0x0d250,
    0x1d255,
    0x0b540,
    0x0d6a0,
    0x0ada2,
    0x095b0,
    0x14977, //1910-1919
    0x04970,
    0x0a4b0,
    0x0b4b5,
    0x06a50,
    0x06d40,
    0x1ab54,
    0x02b60,
    0x09570,
    0x052f2,
    0x04970, //1920-1929
    0x06566,
    0x0d4a0,
    0x0ea50,
    0x16a95,
    0x05ad0,
    0x02b60,
    0x186e3,
    0x092e0,
    0x1c8d7,
    0x0c950, //1930-1939
    0x0d4a0,
    0x1d8a6,
    0x0b550,
    0x056a0,
    0x1a5b4,
    0x025d0,
    0x092d0,
    0x0d2b2,
    0x0a950,
    0x0b557, //1940-1949
    0x06ca0,
    0x0b550,
    0x15355,
    0x04da0,
    0x0a5b0,
    0x14573,
    0x052b0,
    0x0a9a8,
    0x0e950,
    0x06aa0, //1950-1959
    0x0aea6,
    0x0ab50,
    0x04b60,
    0x0aae4,
    0x0a570,
    0x05260,
    0x0f263,
    0x0d950,
    0x05b57,
    0x056a0, //1960-1969
    0x096d0,
    0x04dd5,
    0x04ad0,
    0x0a4d0,
    0x0d4d4,
    0x0d250,
    0x0d558,
    0x0b540,
    0x0b6a0,
    0x195a6, //1970-1979
    0x095b0,
    0x049b0,
    0x0a974,
    0x0a4b0,
    0x0b27a,
    0x06a50,
    0x06d40,
    0x0af46,
    0x0ab60,
    0x09570, //1980-1989
    0x04af5,
    0x04970,
    0x064b0,
    0x074a3,
    0x0ea50,
    0x06b58,
    0x05ac0,
    0x0ab60,
    0x096d5,
    0x092e0, //1990-1999
    0x0c960,
    0x0d954,
    0x0d4a0,
    0x0da50,
    0x07552,
    0x056a0,
    0x0abb7,
    0x025d0,
    0x092d0,
    0x0cab5, //2000-2009
    0x0a950,
    0x0b4a0,
    0x0baa4,
    0x0ad50,
    0x055d9,
    0x04ba0,
    0x0a5b0,
    0x15176,
    0x052b0,
    0x0a930, //2010-2019
    0x07954,
    0x06aa0,
    0x0ad50,
    0x05b52,
    0x04b60,
    0x0a6e6,
    0x0a4e0,
    0x0d260,
    0x0ea65,
    0x0d530, //2020-2029
    0x05aa0,
    0x076a3,
    0x096d0,
    0x04afb,
    0x04ad0,
    0x0a4d0,
    0x1d0b6,
    0x0d250,
    0x0d520,
    0x0dd45, //2030-2039
    0x0b5a0,
    0x056d0,
    0x055b2,
    0x049b0,
    0x0a577,
    0x0a4b0,
    0x0aa50,
    0x1b255,
    0x06d20,
    0x0ada0, //2040-2049
    /**Add By JJonline@JJonline.Cn**/
    0x14b63,
    0x09370,
    0x049f8,
    0x04970,
    0x064b0,
    0x168a6,
    0x0ea50,
    0x06b20,
    0x1a6c4,
    0x0aae0, //2050-2059
    0x092e0,
    0x0d2e3,
    0x0c960,
    0x0d557,
    0x0d4a0,
    0x0da50,
    0x05d55,
    0x056a0,
    0x0a6d0,
    0x055d4, //2060-2069
    0x052d0,
    0x0a9b8,
    0x0a950,
    0x0b4a0,
    0x0b6a6,
    0x0ad50,
    0x055a0,
    0x0aba4,
    0x0a5b0,
    0x052b0, //2070-2079
    0x0b273,
    0x06930,
    0x07337,
    0x06aa0,
    0x0ad50,
    0x14b55,
    0x04b60,
    0x0a570,
    0x054e4,
    0x0d160, //2080-2089
    0x0e968,
    0x0d520,
    0x0daa0,
    0x16aa6,
    0x056d0,
    0x04ae0,
    0x0a9d4,
    0x0a2d0,
    0x0d150,
    0x0f252, //2090-2099
    0x0d520
  ], //2100

  /**
   * 公历每个月份的天数普通表
   * @Array Of Property
   * @return Number
   */
  solarMonth: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],

  /**
   * 天干地支之天干速查表
   * @Array Of Property trans["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"]
   * @return Cn string
   */
  Gan: [
    "\u7532",
    "\u4e59",
    "\u4e19",
    "\u4e01",
    "\u620a",
    "\u5df1",
    "\u5e9a",
    "\u8f9b",
    "\u58ec",
    "\u7678"
  ],

  /**
   * 天干地支之地支速查表
   * @Array Of Property
   * @trans["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"]
   * @return Cn string
   */
  Zhi: [
    "\u5b50",
    "\u4e11",
    "\u5bc5",
    "\u536f",
    "\u8fb0",
    "\u5df3",
    "\u5348",
    "\u672a",
    "\u7533",
    "\u9149",
    "\u620c",
    "\u4ea5"
  ],

  /**
   * 天干地支之地支速查表<=>生肖
   * @Array Of Property
   * @trans["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"]
   * @return Cn string
   */
  Animals: [
    "\u9f20",
    "\u725b",
    "\u864e",
    "\u5154",
    "\u9f99",
    "\u86c7",
    "\u9a6c",
    "\u7f8a",
    "\u7334",
    "\u9e21",
    "\u72d7",
    "\u732a"
  ],

  /**
   * 阳历节日
   */
  festival: {
    "1-1": { title: "元旦节" },
    "2-14": { title: "情人节" },
    "5-1": { title: "劳动节" },
    "5-4": { title: "青年节" },
    "6-1": { title: "儿童节" },
    "9-10": { title: "教师节" },
    "10-1": { title: "国庆节" },
    "12-25": { title: "圣诞节" },

    "3-8": { title: "妇女节" },
    "3-12": { title: "植树节" },
    "4-1": { title: "愚人节" },
    "5-12": { title: "护士节" },
    "7-1": { title: "建党节" },
    "8-1": { title: "建军节" },
    "12-24": { title: "平安夜" }
  },

  /**
   * 农历节日
   */
  lFestival: {
    "12-30": { title: "除夕" },
    "1-1": { title: "春节" },
    "1-15": { title: "元宵节" },
    "2-2": { title: "龙抬头" },
    "5-5": { title: "端午节" },
    "7-7": { title: "七夕节" },
    "7-15": { title: "中元节" },
    "8-15": { title: "中秋节" },
    "9-9": { title: "重阳节" },
    "10-1": { title: "寒衣节" },
    "10-15": { title: "下元节" },
    "12-8": { title: "腊八节" },
    "12-23": { title: "北方小年" },
    "12-24": { title: "南方小年" }
  },

  /**
   * 返回默认定义的阳历节日
   */
  getFestival() {
    return this.festival;
  },

  /**
   * 返回默认定义的内容里节日
   */
  getLunarFestival() {
    return this.lFestival;
  },

  /**
   *
   * @param param {Object} 按照festival的格式输入数据，设置阳历节日
   */
  setFestival(param = {}) {
    this.festival = param;
  },

  /**
   *
   * @param param {Object} 按照lFestival的格式输入数据，设置农历节日
   */
  setLunarFestival(param = {}) {
    this.lFestival = param;
  },

  /**
   * 24节气速查表
   * @Array Of Property
   * @trans["小寒","大寒","立春","雨水","惊蛰","春分","清明","谷雨","立夏","小满","芒种","夏至","小暑","大暑","立秋","处暑","白露","秋分","寒露","霜降","立冬","小雪","大雪","冬至"]
   * @return Cn string
   */
  solarTerm: [
    "\u5c0f\u5bd2",
    "\u5927\u5bd2",
    "\u7acb\u6625",
    "\u96e8\u6c34",
    "\u60ca\u86f0",
    "\u6625\u5206",
    "\u6e05\u660e",
    "\u8c37\u96e8",
    "\u7acb\u590f",
    "\u5c0f\u6ee1",
    "\u8292\u79cd",
    "\u590f\u81f3",
    "\u5c0f\u6691",
    "\u5927\u6691",
    "\u7acb\u79cb",
    "\u5904\u6691",
    "\u767d\u9732",
    "\u79cb\u5206",
    "\u5bd2\u9732",
    "\u971c\u964d",
    "\u7acb\u51ac",
    "\u5c0f\u96ea",
    "\u5927\u96ea",
    "\u51ac\u81f3"
  ],

  /**
   * 1900-2100各年的24节气日期速查表
   * @Array Of Property
   * @return 0x string For splice
   */
  sTermInfo: [
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bcf97c3598082c95f8c965cc920f",
    "97bd0b06bdb0722c965ce1cfcc920f",
    "b027097bd097c36b0b6fc9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bcf97c359801ec95f8c965cc920f",
    "97bd0b06bdb0722c965ce1cfcc920f",
    "b027097bd097c36b0b6fc9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bcf97c359801ec95f8c965cc920f",
    "97bd0b06bdb0722c965ce1cfcc920f",
    "b027097bd097c36b0b6fc9274c91aa",
    "9778397bd19801ec9210c965cc920e",
    "97b6b97bd19801ec95f8c965cc920f",
    "97bd09801d98082c95f8e1cfcc920f",
    "97bd097bd097c36b0b6fc9210c8dc2",
    "9778397bd197c36c9210c9274c91aa",
    "97b6b97bd19801ec95f8c965cc920e",
    "97bd09801d98082c95f8e1cfcc920f",
    "97bd097bd097c36b0b6fc9210c8dc2",
    "9778397bd097c36c9210c9274c91aa",
    "97b6b97bd19801ec95f8c965cc920e",
    "97bcf97c3598082c95f8e1cfcc920f",
    "97bd097bd097c36b0b6fc9210c8dc2",
    "9778397bd097c36c9210c9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bcf97c3598082c95f8c965cc920f",
    "97bd097bd097c35b0b6fc920fb0722",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bcf97c3598082c95f8c965cc920f",
    "97bd097bd097c35b0b6fc920fb0722",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bcf97c359801ec95f8c965cc920f",
    "97bd097bd097c35b0b6fc920fb0722",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bcf97c359801ec95f8c965cc920f",
    "97bd097bd097c35b0b6fc920fb0722",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bcf97c359801ec95f8c965cc920f",
    "97bd097bd07f595b0b6fc920fb0722",
    "9778397bd097c36b0b6fc9210c8dc2",
    "9778397bd19801ec9210c9274c920e",
    "97b6b97bd19801ec95f8c965cc920f",
    "97bd07f5307f595b0b0bc920fb0722",
    "7f0e397bd097c36b0b6fc9210c8dc2",
    "9778397bd097c36c9210c9274c920e",
    "97b6b97bd19801ec95f8c965cc920f",
    "97bd07f5307f595b0b0bc920fb0722",
    "7f0e397bd097c36b0b6fc9210c8dc2",
    "9778397bd097c36c9210c9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bd07f1487f595b0b0bc920fb0722",
    "7f0e397bd097c36b0b6fc9210c8dc2",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bcf7f1487f595b0b0bb0b6fb0722",
    "7f0e397bd097c35b0b6fc920fb0722",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bcf7f1487f595b0b0bb0b6fb0722",
    "7f0e397bd097c35b0b6fc920fb0722",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bcf7f1487f531b0b0bb0b6fb0722",
    "7f0e397bd097c35b0b6fc920fb0722",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b97bd19801ec9210c965cc920e",
    "97bcf7f1487f531b0b0bb0b6fb0722",
    "7f0e397bd07f595b0b6fc920fb0722",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b97bd19801ec9210c9274c920e",
    "97bcf7f0e47f531b0b0bb0b6fb0722",
    "7f0e397bd07f595b0b0bc920fb0722",
    "9778397bd097c36b0b6fc9210c91aa",
    "97b6b97bd197c36c9210c9274c920e",
    "97bcf7f0e47f531b0b0bb0b6fb0722",
    "7f0e397bd07f595b0b0bc920fb0722",
    "9778397bd097c36b0b6fc9210c8dc2",
    "9778397bd097c36c9210c9274c920e",
    "97b6b7f0e47f531b0723b0b6fb0722",
    "7f0e37f5307f595b0b0bc920fb0722",
    "7f0e397bd097c36b0b6fc9210c8dc2",
    "9778397bd097c36b0b70c9274c91aa",
    "97b6b7f0e47f531b0723b0b6fb0721",
    "7f0e37f1487f595b0b0bb0b6fb0722",
    "7f0e397bd097c35b0b6fc9210c8dc2",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b7f0e47f531b0723b0b6fb0721",
    "7f0e27f1487f595b0b0bb0b6fb0722",
    "7f0e397bd097c35b0b6fc920fb0722",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b7f0e47f531b0723b0b6fb0721",
    "7f0e27f1487f531b0b0bb0b6fb0722",
    "7f0e397bd097c35b0b6fc920fb0722",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b7f0e47f531b0723b0b6fb0721",
    "7f0e27f1487f531b0b0bb0b6fb0722",
    "7f0e397bd097c35b0b6fc920fb0722",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b7f0e47f531b0723b0b6fb0721",
    "7f0e27f1487f531b0b0bb0b6fb0722",
    "7f0e397bd07f595b0b0bc920fb0722",
    "9778397bd097c36b0b6fc9274c91aa",
    "97b6b7f0e47f531b0723b0787b0721",
    "7f0e27f0e47f531b0b0bb0b6fb0722",
    "7f0e397bd07f595b0b0bc920fb0722",
    "9778397bd097c36b0b6fc9210c91aa",
    "97b6b7f0e47f149b0723b0787b0721",
    "7f0e27f0e47f531b0723b0b6fb0722",
    "7f0e397bd07f595b0b0bc920fb0722",
    "9778397bd097c36b0b6fc9210c8dc2",
    "977837f0e37f149b0723b0787b0721",
    "7f07e7f0e47f531b0723b0b6fb0722",
    "7f0e37f5307f595b0b0bc920fb0722",
    "7f0e397bd097c35b0b6fc9210c8dc2",
    "977837f0e37f14998082b0787b0721",
    "7f07e7f0e47f531b0723b0b6fb0721",
    "7f0e37f1487f595b0b0bb0b6fb0722",
    "7f0e397bd097c35b0b6fc9210c8dc2",
    "977837f0e37f14998082b0787b06bd",
    "7f07e7f0e47f531b0723b0b6fb0721",
    "7f0e27f1487f531b0b0bb0b6fb0722",
    "7f0e397bd097c35b0b6fc920fb0722",
    "977837f0e37f14998082b0787b06bd",
    "7f07e7f0e47f531b0723b0b6fb0721",
    "7f0e27f1487f531b0b0bb0b6fb0722",
    "7f0e397bd097c35b0b6fc920fb0722",
    "977837f0e37f14998082b0787b06bd",
    "7f07e7f0e47f531b0723b0b6fb0721",
    "7f0e27f1487f531b0b0bb0b6fb0722",
    "7f0e397bd07f595b0b0bc920fb0722",
    "977837f0e37f14998082b0787b06bd",
    "7f07e7f0e47f531b0723b0b6fb0721",
    "7f0e27f1487f531b0b0bb0b6fb0722",
    "7f0e397bd07f595b0b0bc920fb0722",
    "977837f0e37f14998082b0787b06bd",
    "7f07e7f0e47f149b0723b0787b0721",
    "7f0e27f0e47f531b0b0bb0b6fb0722",
    "7f0e397bd07f595b0b0bc920fb0722",
    "977837f0e37f14998082b0723b06bd",
    "7f07e7f0e37f149b0723b0787b0721",
    "7f0e27f0e47f531b0723b0b6fb0722",
    "7f0e397bd07f595b0b0bc920fb0722",
    "977837f0e37f14898082b0723b02d5",
    "7ec967f0e37f14998082b0787b0721",
    "7f07e7f0e47f531b0723b0b6fb0722",
    "7f0e37f1487f595b0b0bb0b6fb0722",
    "7f0e37f0e37f14898082b0723b02d5",
    "7ec967f0e37f14998082b0787b0721",
    "7f07e7f0e47f531b0723b0b6fb0722",
    "7f0e37f1487f531b0b0bb0b6fb0722",
    "7f0e37f0e37f14898082b0723b02d5",
    "7ec967f0e37f14998082b0787b06bd",
    "7f07e7f0e47f531b0723b0b6fb0721",
    "7f0e37f1487f531b0b0bb0b6fb0722",
    "7f0e37f0e37f14898082b072297c35",
    "7ec967f0e37f14998082b0787b06bd",
    "7f07e7f0e47f531b0723b0b6fb0721",
    "7f0e27f1487f531b0b0bb0b6fb0722",
    "7f0e37f0e37f14898082b072297c35",
    "7ec967f0e37f14998082b0787b06bd",
    "7f07e7f0e47f531b0723b0b6fb0721",
    "7f0e27f1487f531b0b0bb0b6fb0722",
    "7f0e37f0e366aa89801eb072297c35",
    "7ec967f0e37f14998082b0787b06bd",
    "7f07e7f0e47f149b0723b0787b0721",
    "7f0e27f1487f531b0b0bb0b6fb0722",
    "7f0e37f0e366aa89801eb072297c35",
    "7ec967f0e37f14998082b0723b06bd",
    "7f07e7f0e47f149b0723b0787b0721",
    "7f0e27f0e47f531b0723b0b6fb0722",
    "7f0e37f0e366aa89801eb072297c35",
    "7ec967f0e37f14998082b0723b06bd",
    "7f07e7f0e37f14998083b0787b0721",
    "7f0e27f0e47f531b0723b0b6fb0722",
    "7f0e37f0e366aa89801eb072297c35",
    "7ec967f0e37f14898082b0723b02d5",
    "7f07e7f0e37f14998082b0787b0721",
    "7f07e7f0e47f531b0723b0b6fb0722",
    "7f0e36665b66aa89801e9808297c35",
    "665f67f0e37f14898082b0723b02d5",
    "7ec967f0e37f14998082b0787b0721",
    "7f07e7f0e47f531b0723b0b6fb0722",
    "7f0e36665b66a449801e9808297c35",
    "665f67f0e37f14898082b0723b02d5",
    "7ec967f0e37f14998082b0787b06bd",
    "7f07e7f0e47f531b0723b0b6fb0721",
    "7f0e36665b66a449801e9808297c35",
    "665f67f0e37f14898082b072297c35",
    "7ec967f0e37f14998082b0787b06bd",
    "7f07e7f0e47f531b0723b0b6fb0721",
    "7f0e26665b66a449801e9808297c35",
    "665f67f0e37f1489801eb072297c35",
    "7ec967f0e37f14998082b0787b06bd",
    "7f07e7f0e47f531b0723b0b6fb0721",
    "7f0e27f1487f531b0b0bb0b6fb0722"
  ],

  /**
   * 数字转中文速查表
   * @Array Of Property
   * @trans ['日','一','二','三','四','五','六','七','八','九','十']
   * @return Cn string
   */
  nStr1: [
    "\u65e5",
    "\u4e00",
    "\u4e8c",
    "\u4e09",
    "\u56db",
    "\u4e94",
    "\u516d",
    "\u4e03",
    "\u516b",
    "\u4e5d",
    "\u5341"
  ],

  /**
   * 日期转农历称呼速查表
   * @Array Of Property
   * @trans ['初','十','廿','卅']
   * @return Cn string
   */
  nStr2: ["\u521d", "\u5341", "\u5eff", "\u5345"],

  /**
   * 月份转农历称呼速查表
   * @Array Of Property
   * @trans ['正','一','二','三','四','五','六','七','八','九','十','冬','腊']
   * @return Cn string
   */
  nStr3: [
    "\u6b63",
    "\u4e8c",
    "\u4e09",
    "\u56db",
    "\u4e94",
    "\u516d",
    "\u4e03",
    "\u516b",
    "\u4e5d",
    "\u5341",
    "\u51ac",
    "\u814a"
  ],

  /**
   * 返回农历y年一整年的总天数
   * @param y lunar Year
   * @return Number
   * @eg:var count = calendar.lYearDays(1987) ;//count=387
   */
  lYearDays: function (y) {
    let i,
      sum = 348;
    for (i = 0x8000; i > 0x8; i >>= 1) {
      sum += this.lunarInfo[y - 1900] & i ? 1 : 0;
    }
    return sum + this.leapDays(y);
  },

  /**
   * 返回农历y年闰月是哪个月；若y年没有闰月 则返回0
   * @param y lunar Year
   * @return Number (0-12)
   * @eg:var leapMonth = calendar.leapMonth(1987) ;//leapMonth=6
   */
  leapMonth: function (y) {
    //闰字编码 \u95f0
    return this.lunarInfo[y - 1900] & 0xf;
  },

  /**
   * 返回农历y年闰月的天数 若该年没有闰月则返回0
   * @param y lunar Year
   * @return Number (0、29、30)
   * @eg:var leapMonthDay = calendar.leapDays(1987) ;//leapMonthDay=29
   */
  leapDays: function (y) {
    if (this.leapMonth(y)) {
      return this.lunarInfo[y - 1900] & 0x10000 ? 30 : 29;
    }
    return 0;
  },

  /**
   * 返回农历y年m月（非闰月）的总天数，计算m为闰月时的天数请使用leapDays方法
   * @param y lunar Year
   * @param m lunar Month
   * @return Number (-1、29、30)
   * @eg:var MonthDay = calendar.monthDays(1987,9) ;//MonthDay=29
   */
  monthDays: function (y, m) {
    if (m > 12 || m < 1) {
      return -1;
    } //月份参数从1至12，参数错误返回-1
    return this.lunarInfo[y - 1900] & (0x10000 >> m) ? 30 : 29;
  },

  /**
   * 返回公历(!)y年m月的天数
   * @param y solar Year
   * @param m solar Month
   * @return Number (-1、28、29、30、31)
   * @eg:var solarMonthDay = calendar.leapDays(1987) ;//solarMonthDay=30
   */
  solarDays: function (y, m) {
    if (m > 12 || m < 1) {
      return -1;
    } //若参数错误 返回-1
    const ms = m - 1;
    if (ms === 1) {
      //2月份的闰平规律测算后确认返回28或29
      return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28;
    } else {
      return this.solarMonth[ms];
    }
  },

  /**
   * 农历年份转换为干支纪年
   * @param  lYear 农历年的年份数
   * @return Cn string
   */
  toGanZhiYear: function (lYear) {
    var ganKey = (lYear - 3) % 10;
    var zhiKey = (lYear - 3) % 12;
    if (ganKey === 0) ganKey = 10; //如果余数为0则为最后一个天干
    if (zhiKey === 0) zhiKey = 12; //如果余数为0则为最后一个地支
    return this.Gan[ganKey - 1] + this.Zhi[zhiKey - 1];
  },

  /**
   * 公历月、日判断所属星座
   * @param  cMonth [description]
   * @param  cDay [description]
   * @return Cn string
   */
  toAstro: function (cMonth, cDay) {
    const s =
      "\u6469\u7faf\u6c34\u74f6\u53cc\u9c7c\u767d\u7f8a\u91d1\u725b\u53cc\u5b50\u5de8\u87f9\u72ee\u5b50\u5904\u5973\u5929\u79e4\u5929\u874e\u5c04\u624b\u6469\u7faf";
    const arr = [20, 19, 21, 21, 21, 22, 23, 23, 23, 23, 22, 22];
    return (
      s.substr(cMonth * 2 - (cDay < arr[cMonth - 1] ? 2 : 0), 2) + "\u5ea7"
    ); //座
  },

  /**
   * 传入offset偏移量返回干支
   * @param offset 相对甲子的偏移量
   * @return Cn string
   */
  toGanZhi: function (offset) {
    return this.Gan[offset % 10] + this.Zhi[offset % 12];
  },

  /**
   * 传入公历(!)y年获得该年第n个节气的公历日期
   * @param y y公历年(1900-2100)
   * @param n n二十四节气中的第几个节气(1~24)；从n=1(小寒)算起
   * @return day Number
   * @eg:var _24 = calendar.getTerm(1987,3) ;//_24=4;意即1987年2月4日立春
   */
  getTerm: function (y, n) {
    if (y < 1900 || y > 2100 || n < 1 || n > 24) {
      return -1;
    }
    const _table = this.sTermInfo[y - 1900];
    const _calcDay = [];
    for (let index = 0; index < _table.length; index += 5) {
      const chunk = parseInt("0x" + _table.substr(index, 5)).toString();
      _calcDay.push(chunk[0], chunk.substr(1, 2), chunk[3], chunk.substr(4, 2));
    }
    return parseInt(_calcDay[n - 1]);
  },

  /**
   * 传入农历数字月份返回汉语通俗表示法
   * @param m lunar month
   * @return Cn string
   * @eg:var cnMonth = calendar.toChinaMonth(12) ;//cnMonth='腊月'
   */
  toChinaMonth: function (m) {
    // 月 => \u6708
    if (m > 12 || m < 1) {
      return -1;
    } //若参数错误 返回-1
    let s = this.nStr3[m - 1];
    s += "\u6708"; //加上月字
    return s;
  },

  /**
   * 传入农历日期数字返回汉字表示法
   * @param d lunar day
   * @return Cn string
   * @eg:var cnDay = calendar.toChinaDay(21) ;//cnMonth='廿一'
   */
  toChinaDay: function (d) {
    //日 => \u65e5
    let s;
    switch (d) {
      case 10:
        s = "\u521d\u5341";
        break;
      case 20:
        s = "\u4e8c\u5341";
        break;
      case 30:
        s = "\u4e09\u5341";
        break;
      default:
        s = this.nStr2[Math.floor(d / 10)];
        s += this.nStr1[d % 10];
    }
    return s;
  },

  /**
   * 年份转生肖[!仅能大致转换] => 精确划分生肖分界线是"立春"
   * @param y year
   * @return Cn string
   * @eg:var animal = calendar.getAnimal(1987) ;//animal='兔'
   */
  getAnimal: function (y) {
    return this.Animals[(y - 4) % 12];
  },

  /**
   * 传入阳历年月日获得详细的公历、农历object信息 <=>JSON
   * !important! 公历参数区间1900.1.31~2100.12.31
   * @param yPara  solar year
   * @param mPara  solar month
   * @param dPara  solar day
   * @return JSON object
   * @eg:console.log(calendar.solar2lunar(1987,11,01));
   */
  solar2lunar: function (yPara, mPara, dPara) {
    let y = parseInt(yPara);
    let m = parseInt(mPara);
    let d = parseInt(dPara);
    //年份限定、上限
    if (y < 1900 || y > 2100) {
      return -1; // undefined转换为数字变为NaN
    }
    //公历传参最下限
    if (y === 1900 && m === 1 && d < 31) {
      return -1;
    }

    //未传参  获得当天
    let objDate;
    if (!y) {
      objDate = new Date();
    } else {
      objDate = new Date(y, parseInt(m) - 1, d);
    }
    let i,
      leap = 0,
      temp = 0;
    //修正ymd参数
    y = objDate.getFullYear();
    m = objDate.getMonth() + 1;
    d = objDate.getDate();
    let offset =
      (Date.UTC(objDate.getFullYear(), objDate.getMonth(), objDate.getDate()) -
        Date.UTC(1900, 0, 31)) /
      86400000;
    for (i = 1900; i < 2101 && offset > 0; i++) {
      temp = this.lYearDays(i);
      offset -= temp;
    }
    if (offset < 0) {
      offset += temp;
      i--;
    }

    //是否今天
    let isTodayObj = new Date(),
      isToday = false;
    if (
      isTodayObj.getFullYear() === y &&
      isTodayObj.getMonth() + 1 === m &&
      isTodayObj.getDate() === d
    ) {
      isToday = true;
    }
    //星期几
    let nWeek = objDate.getDay(),
      cWeek = this.nStr1[nWeek];
    //数字表示周几顺应天朝周一开始的惯例
    if (nWeek === 0) {
      nWeek = 7;
    }
    //农历年
    const year = i;
    leap = this.leapMonth(i); //闰哪个月
    let isLeap = false;

    //效验闰月
    for (i = 1; i < 13 && offset > 0; i++) {
      //闰月
      if (leap > 0 && i === leap + 1 && isLeap === false) {
        --i;
        isLeap = true;
        temp = this.leapDays(year); //计算农历闰月天数
      } else {
        temp = this.monthDays(year, i); //计算农历普通月天数
      }
      //解除闰月
      if (isLeap === true && i === leap + 1) {
        isLeap = false;
      }
      offset -= temp;
    }
    // 闰月导致数组下标重叠取反
    if (offset === 0 && leap > 0 && i === leap + 1) {
      if (isLeap) {
        isLeap = false;
      } else {
        isLeap = true;
        --i;
      }
    }
    if (offset < 0) {
      offset += temp;
      --i;
    }
    //农历月
    const month = i;
    //农历日
    const day = offset + 1;
    //天干地支处理
    const sm = m - 1;
    const gzY = this.toGanZhiYear(year);

    // 当月的两个节气
    // bugfix-2017-7-24 11:03:38 use lunar Year Param `y` Not `year`
    const firstNode = this.getTerm(y, m * 2 - 1); //返回当月「节」为几日开始
    const secondNode = this.getTerm(y, m * 2); //返回当月「节」为几日开始

    // 依据12节气修正干支月
    let gzM = this.toGanZhi((y - 1900) * 12 + m + 11);
    if (d >= firstNode) {
      gzM = this.toGanZhi((y - 1900) * 12 + m + 12);
    }

    //传入的日期的节气与否
    let isTerm = false;
    let Term = null;
    if (firstNode === d) {
      isTerm = true;
      Term = this.solarTerm[m * 2 - 2];
    }
    if (secondNode === d) {
      isTerm = true;
      Term = this.solarTerm[m * 2 - 1];
    }
    //日柱 当月一日与 1900/1/1 相差天数
    const dayCyclical = Date.UTC(y, sm, 1, 0, 0, 0, 0) / 86400000 + 25567 + 10;
    const gzD = this.toGanZhi(dayCyclical + d - 1);
    //该日期所属的星座
    const astro = this.toAstro(m, d);

    const solarDate = y + "-" + m + "-" + d;
    const lunarDate = year + "-" + month + "-" + day;

    const festival = this.festival;
    const lFestival = this.lFestival;

    const festivalDate = m + "-" + d;
    let lunarFestivalDate = month + "-" + day;

    // bugfix https://github.com/jjonline/calendar.js/issues/29
    // 农历节日修正：农历12月小月则29号除夕，大月则30号除夕
    // 此处取巧修正：当前为农历12月29号时增加一次判断并且把lunarFestivalDate设置为12-30以正确取得除夕
    // 天朝农历节日遇闰月过前不过后的原则，此处取农历12月天数不考虑闰月
    // 农历润12月在本工具支持的200年区间内仅1574年出现
    if (month === 12 && day === 29 && this.monthDays(year, month) === 29) {
      lunarFestivalDate = "12-30";
    }
    return {
      date: solarDate,
      lunarDate: lunarDate,
      festival: festival[festivalDate] ? festival[festivalDate].title : null,
      lunarFestival: lFestival[lunarFestivalDate]
        ? lFestival[lunarFestivalDate].title
        : null,
      lYear: year,
      lMonth: month,
      lDay: day,
      Animal: this.getAnimal(year),
      IMonthCn: (isLeap ? "\u95f0" : "") + this.toChinaMonth(month),
      IDayCn: this.toChinaDay(day),
      cYear: y,
      cMonth: m,
      cDay: d,
      gzYear: gzY,
      gzMonth: gzM,
      gzDay: gzD,
      isToday: isToday,
      isLeap: isLeap,
      nWeek: nWeek,
      ncWeek: "\u661f\u671f" + cWeek,
      isTerm: isTerm,
      Term: Term,
      astro: astro
    };
  },

  /**
   * 传入农历年月日以及传入的月份是否闰月获得详细的公历、农历object信息 <=>JSON
   * !important! 参数区间1900.1.31~2100.12.1
   * @param y  lunar year
   * @param m  lunar month
   * @param d  lunar day
   * @param isLeapMonth  lunar month is leap or not.[如果是农历闰月第四个参数赋值true即可]
   * @return JSON object
   * @eg:console.log(calendar.lunar2solar(1987,9,10));
   */
  lunar2solar: function (y, m, d, isLeapMonth) {
    y = parseInt(y);
    m = parseInt(m);
    d = parseInt(d);
    isLeapMonth = !!isLeapMonth;
    const leapOffset = 0;
    const leapMonth = this.leapMonth(y);
    const leapDay = this.leapDays(y);
    if (isLeapMonth && leapMonth !== m) {
      return -1;
    } //传参要求计算该闰月公历 但该年得出的闰月与传参的月份并不同
    if (
      (y === 2100 && m === 12 && d > 1) ||
      (y === 1900 && m === 1 && d < 31)
    ) {
      return -1;
    } //超出了最大极限值
    const day = this.monthDays(y, m);
    let _day = day;
    //bugFix 2016-9-25
    //if month is leap, _day use leapDays method
    if (isLeapMonth) {
      _day = this.leapDays(y, m);
    }
    if (y < 1900 || y > 2100 || d > _day) {
      return -1;
    } //参数合法性效验

    //计算农历的时间差
    let offset = 0;
    let i;
    for (i = 1900; i < y; i++) {
      offset += this.lYearDays(i);
    }
    let leap = 0,
      isAdd = false;
    for (i = 1; i < m; i++) {
      leap = this.leapMonth(y);
      if (!isAdd) {
        //处理闰月
        if (leap <= i && leap > 0) {
          offset += this.leapDays(y);
          isAdd = true;
        }
      }
      offset += this.monthDays(y, i);
    }
    //转换闰月农历 需补充该年闰月的前一个月的时差
    if (isLeapMonth) {
      offset += day;
    }
    //1900年农历正月一日的公历时间为1900年1月30日0时0分0秒(该时间也是本农历的最开始起始点)
    const strap = Date.UTC(1900, 1, 30, 0, 0, 0);
    const calObj = new Date((offset + d - 31) * 86400000 + strap);
    const cY = calObj.getUTCFullYear();
    const cM = calObj.getUTCMonth() + 1;
    const cD = calObj.getUTCDate();

    return this.solar2lunar(cY, cM, cD);
  }
};



const DAY = 86400000;
const pad = (n)=>String(n).padStart(2, '0');
function dateKey(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function dayNumber(key) {
    const [y, m, d] = key.split('-').map(Number);
    return Date.UTC(y, m - 1, d) / DAY;
}
function upcoming(now = new Date()) {
    const year = now.getFullYear();
    const today = dayNumber(dateKey(now));
    const entries = new Map();
    const add = (name, key)=>{
        entries.set(`${key}/${name}`, [
            name,
            key
        ]);
    };
    for(let y = year; y <= year + 2; y++){
        add('元旦', `${y}-01-01`);
        add('劳动', `${y}-05-01`);
        add('国庆', `${y}-10-01`);
        if (y >= 1901 && y <= 2099) {
            const qingming = calendar.getTerm(y, 7);
            add('清明', `${y}-04-${pad(qingming)}`);
            for (const [name, month, day] of [
                [
                    '春节',
                    1,
                    1
                ],
                [
                    '元宵',
                    1,
                    15
                ],
                [
                    '端午',
                    5,
                    5
                ],
                [
                    '中秋',
                    8,
                    15
                ]
            ]){
                const lunar = calendar.lunar2solar(y, month, day, false);
                if (lunar !== -1) add(name, `${lunar.cYear}-${pad(lunar.cMonth)}-${pad(lunar.cDay)}`);
            }
        }
    }
    return [
        ...entries.values()
    ].map(([name, date])=>({
            name,
            date,
            days: dayNumber(date) - today
        })).filter((item)=>item.days >= 0).sort((a, b)=>a.date.localeCompare(b.date));
}
function upcomingTerms(now = new Date(), count = 4) {
    const year = now.getFullYear();
    const today = dayNumber(dateKey(now));
    const items = [];
    for(let y = year; y <= year + 1; y++){
        if (y < 1901 || y > 2099) continue;
        for(let n = 1; n <= 24; n++){
            const date = `${y}-${pad(Math.ceil(n / 2))}-${pad(calendar.getTerm(y, n))}`;
            const days = dayNumber(date) - today;
            if (days >= 0) items.push({
                name: calendar.solarTerm[n - 1],
                date,
                days
            });
        }
    }
    return items.sort((a, b)=>a.date.localeCompare(b.date)).slice(0, count);
}
function todayInfo(now = new Date()) {
    const y = now.getFullYear();
    const lunar = y >= 1901 && y <= 2099 ? calendar.solar2lunar(y, now.getMonth() + 1, now.getDate()) : -1;
    return {
        date: `${now.getMonth() + 1}月${now.getDate()}日`,
        week: `周${'日一二三四五六'[now.getDay()]}`,
        lunar: lunar === -1 ? '' : `${lunar.IMonthCn}${lunar.IDayCn}`,
        year: lunar === -1 ? `${y}年` : `${lunar.gzYear} · ${lunar.Animal}年`,
        astro: lunar === -1 ? '' : lunar.astro,
        term: lunar === -1 ? '' : lunar.Term || ''
    };
}
function elapsedPeriods(now = new Date()) {
    const y = now.getFullYear();
    const m = now.getMonth();
    const d = now.getDate();
    const monday = d - (now.getDay() + 6) % 7;
    const periods = [
        {
            label: '本周',
            start: new Date(y, m, monday),
            end: new Date(y, m, monday + 7)
        },
        {
            label: '本月',
            start: new Date(y, m, 1),
            end: new Date(y, m + 1, 1)
        },
        {
            label: '本年',
            start: new Date(y, 0, 1),
            end: new Date(y + 1, 0, 1)
        }
    ];
    return periods.map(({ label, start, end })=>({
            label,
            progress: Math.max(0, Math.min(1, (now.getTime() - start.getTime()) / (end.getTime() - start.getTime())))
        }));
}
function mergeDates(festivals, terms) {
    const days = new Map();
    for (const kind of [
        'holiday',
        'term'
    ]){
        for (const item of kind === 'term' ? terms : festivals){
            const entry = days.get(item.days) ?? {
                days: item.days,
                date: item.date
            };
            entry[kind] = item.name;
            days.set(item.days, entry);
        }
    }
    return [
        ...days.values()
    ].sort((a, b)=>a.days - b.days).slice(0, 8);
}
function course() {
    const points = [
        {
            x: 23,
            y: 117,
            length: 0
        }
    ];
    for (const [a, b, c, d, e, f] of [
        [
            60,
            112,
            91,
            115,
            126,
            119
        ],
        [
            166,
            124,
            201,
            121,
            239,
            116
        ],
        [
            274,
            112,
            308,
            116,
            337,
            118
        ]
    ]){
        const start = points[points.length - 1];
        for(let i = 1; i <= 40; i++){
            const t = i / 40, u = 1 - t;
            const x = u ** 3 * start.x + 3 * u * u * t * a + 3 * u * t * t * c + t ** 3 * e;
            const y = u ** 3 * start.y + 3 * u * u * t * b + 3 * u * t * t * d + t ** 3 * f;
            const prev = points[points.length - 1];
            points.push({
                x,
                y,
                length: prev.length + Math.hypot(x - prev.x, y - prev.y)
            });
        }
    }
    return points;
}
const river = course();
const length = river[river.length - 1].length;
function at(distance) {
    let i = 1;
    while(i < river.length - 1 && river[i].length < distance)i++;
    const a = river[i - 1], b = river[i], angle = Math.atan2(b.y - a.y, b.x - a.x);
    const t = (distance - a.length) / (b.length - a.length);
    return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        angle
    };
}
function arrange(dates) {
    for(let n = dates.length; n > 0; n--){
        const used = [];
        const span = dates[n - 1].days - dates[0].days || 1;
        const placed = dates.slice(0, n).map((item)=>{
            const distance = length * (item.days - dates[0].days) / span;
            const point = at(distance);
            const labels = [];
            for (const outer of [
                true,
                false
            ]){
                const name = outer ? item.holiday : item.term;
                if (!name) continue;
                const y = outer ? 94 : 145;
                const base = point.x;
                for (const offset of [
                    0,
                    -5,
                    5,
                    -10,
                    10,
                    -15,
                    15
                ]){
                    const x = base + offset;
                    if (x < 20 || x > 340) continue;
                    if (used.some((l)=>Math.abs(l.y - y) < 24 && Math.abs(l.x - x) < 32)) continue;
                    const label = {
                        x,
                        y,
                        name,
                        outer
                    };
                    labels.push(label);
                    used.push(label);
                    break;
                }
            }
            return {
                ...item,
                ...point,
                distance,
                labels
            };
        });
        if (placed.every((p)=>p.labels.length === Number(!!p.holiday) + Number(!!p.term))) return placed;
    }
    return [];
}
const palettes = [
    [
        '#FAF6EB',
        '#E7EFE1',
        '#273F36',
        '#506B60',
        '#AC4130',
        '#25694F',
        '#856126',
        '#D6E3D5',
        '#9DBEAD',
        '#527E6C',
        '#B1DCCD',
        '#479B96',
        '#FFF8E8',
        '#765336'
    ],
    [
        '#101B31',
        '#184650',
        '#FFF3DD',
        '#C2DADA',
        '#FFD398',
        '#95E6D0',
        '#E1BC78',
        '#263F58',
        '#2C636C',
        '#427C70',
        '#67B8BE',
        '#276988',
        '#203948',
        '#D49F61'
    ]
];
function drawCard(c, size, now, family, index) {
    const small = family === 0, large = family >= 2;
    const info = todayInfo(now), festivals = upcoming(now), first = festivals[0];
    const nodes = small ? [] : arrange(mergeDates(festivals.slice(1), upcomingTerms(now, 8)));
    const periods = elapsedPeriods(now);
    const day = (now.getHours() * 60 + now.getMinutes()) / 1440;
    const night = index === 1;
    const [sky, base, ink, sub, red, jade, gold, haze, hill, pine, pool, deep, paper, wood] = palettes[index];
    const W = small ? 170 : 360, H = large ? 360 : 170;
    const scale = Math.min(size.width / W, size.height / H);
    if (!first || !(scale > 0)) return;
    const colors = new Map();
    function paint(hex) {
        if (!colors.has(hex)) colors.set(hex, $color(hex));
        return colors.get(hex);
    }
    function blend(a, b, t) {
        return '#' + [
            1,
            3,
            5
        ].map((i)=>{
            const u = parseInt(a.slice(i, i + 2), 16), v = parseInt(b.slice(i, i + 2), 16);
            return Math.round(u + (v - u) * t).toString(16).padStart(2, '0');
        }).join('');
    }
    const band = size.height / 64;
    for(let i = 0; i < 64; i++)box(0, i * band, size.width, band + 1, blend(sky, base, i / 63));
    c.translateCTM((size.width - W * scale) / 2, (size.height - H * scale) / 2);
    c.scaleCTM(scale, scale);
    c.setLineCap(1);
    c.setLineJoin(1);
    function text(s, x, y, z, color = ink, name = 'Songti SC') {
        if (!s) return;
        let font;
        try {
            font = $font(name, z);
        } catch (_) {}
        font = font || $font(z);
        const m = $text.sizeThatFits({
            text: s,
            width: 500,
            font
        });
        c.drawText($rect(x - m.width / 2, y - m.height / 2, m.width + 4, m.height + 4), s, {
            font,
            color: paint(color)
        });
    }
    function oval(x, y, w, h, color, alpha = 1) {
        c.saveGState();
        c.translateCTM(x, y);
        c.scaleCTM(w, h);
        c.setAlpha(alpha);
        c.fillColor = paint(color);
        c.beginPath();
        c.addArc(0, 0, 1, 0, 2 * Math.PI, false);
        c.fillPath();
        c.restoreGState();
    }
    function line(color, width, ...coords) {
        c.beginPath();
        c.moveToPoint(coords[0], coords[1]);
        c.strokeColor = paint(color);
        c.setLineWidth(width);
        for(let i = 2; i < coords.length; i += 2)c.addLineToPoint(coords[i], coords[i + 1]);
        c.strokePath();
    }
    function box(x, y, w, h, color) {
        c.fillColor = paint(color);
        c.fillRect($rect(x, y, w, h));
    }
    function mountain(x, y, w, h, color, alpha) {
        c.setAlpha(alpha);
        c.beginPath();
        c.moveToPoint(x, y);
        for(let i = 1; i <= 38; i++){
            const t = i / 38;
            c.addLineToPoint(x + t * w, y - h * Math.sin(t * Math.PI) ** 1.6 * (.84 + .14 * Math.sin(15 * t + x) + .06 * Math.sin(53 * t)));
        }
        c.closePath();
        c.fillColor = paint(color);
        c.fillPath();
        c.setAlpha(1);
    }
    function tree(x, y, k) {
        c.saveGState();
        c.translateCTM(x, y);
        c.scaleCTM(k, k);
        line(wood, 1, 0, 0, -1, -7, 2, -13, 0, -21);
        for (const [u, v, r] of [
            [
                -4,
                -7,
                6
            ],
            [
                5,
                -11,
                5
            ],
            [
                -3,
                -14,
                5
            ],
            [
                3,
                -17,
                4
            ],
            [
                0,
                -21,
                3
            ]
        ]){
            line(wood, .7, 0, v + 3, u, v);
            oval(u, v, r, 1.8, pine);
            oval(u + 1, v - 1, r * .75, 1.5, jade, .8);
            oval(u - 1, v - 1.6, r * .55, .9, hill, .7);
        }
        c.restoreGState();
    }
    function mountains() {
        if (small || large) {
            mountain(-35, H + 1, W * .75, 37, haze, 1);
            mountain(W * .39, H + 1, W * .79, 45, hill, .44);
            mountain(-25, H + 1, W * .64, 21, hill, .63);
            mountain(W * .56, H + 2, W * .6, 16, pine, .38);
            tree(12, H - 3, .63);
            tree(W - 15, H - 4, .83);
            tree(W - 27, H - 3, .32);
        }
        const sun = small ? 125 : 164, y = small ? 54 : 28;
        if (night) for (const r of [
            25,
            19,
            14
        ])oval(sun, y, r, r, red, .055);
        oval(sun, y, small ? 12 : 8, small ? 12 : 8, red, night ? 1 : .69);
        oval(sun - 10, y + 4, 17, .65, paper, .75);
        if (night) for (const x of [
            110,
            136,
            155,
            202,
            226
        ])oval(x, 5 + x % 13, .65, .65, red);
    }
    mountains();
    text(info.date + '  ' + info.week, small ? 68 : 58, 16, 12);
    if (!small) text(info.year + '  ' + info.lunar, 288, 16, 11.5, sub);
    function stamp(x) {
        box(x - 7.5, 32, 15, 31, red);
        c.strokeColor = paint(paper);
        c.setLineWidth(.55);
        c.strokeRect($rect(x - 6, 33.5, 12, 28));
        text(first.name[0], x, 41, 10.5, paper);
        text(first.name[1], x, 54, 10.5, paper);
    }
    const date = first.date.replace(/-/g, '.');
    if (small) {
        text(first.days ? '距' : '今日', 35, 49, 13, sub);
        stamp(63.5);
        line(hill, .65, 16, 113, 72, 113);
        if (first.days) {
            text(String(first.days), 38, 86, first.days > 99 ? 26 : first.days > 9 ? 39 : 53, red, 'Georgia');
            text('天', 69, 96, 10);
        } else text('今天', 44, 86, 27, red);
        text(date, 44, 124, 10.5, sub, 'Georgia');
        text('好日可期', 44, 144, 9, sub);
        mountain(77, 108, 104, 36, haze, .85);
        mountain(82, 109, 66, 24, hill, .75);
        tree(147, 111, 1.2);
        tree(133, 110, .75);
        text(info.lunar, 121, 122, 11);
        text(info.term || info.astro, 121, 139, 10, sub);
        return;
    }
    mountain(80, 93, 113, 56, haze, .88);
    mountain(122, 96, 96, 62, hill, .5);
    mountain(157, 102, 105, 46, haze, .76);
    mountain(87, 104, 102, 42, hill, .47);
    mountain(131, 109, 110, 40, pine, .32);
    mountain(-44, 110, 185, 32, hill, .32);
    mountain(192, 110, 205, 35, hill, .35);
    mountain(287, 114, 135, 29, haze, .74);
    oval(146, 65, 44, 2, sky, .54);
    oval(191, 78, 43, 2.4, sky, .5);
    line(sub, .7, 180, 24, 184, 26, 188, 23);
    line(sub, .6, 190, 29, 193, 31, 196, 28);
    line(hill, .5, 15, 25, 103, 25);
    line(hill, .5, 244, 25, 344, 25);
    if (first.days) {
        text('距', 20, 49, 13);
        stamp(40);
        text(String(first.days), 77, 48, first.days > 99 ? 25 : first.days > 9 ? 34 : 42, red, 'Georgia');
        text('天', first.days > 9 ? 108 : 99, 58, 12);
    } else {
        stamp(36);
        text('今天', 79, 48, 23, red);
    }
    text(date, 61, 74, 10, sub, 'Georgia');
    const bamboo = [
        {
            stem: '#38735A',
            track: '#C2D2BE',
            shine: '#91BA90',
            leaf: '#548460',
            number: jade
        },
        {
            stem: '#82CDB8',
            track: '#385869',
            shine: '#D0EFD3',
            leaf: '#A8D7A6',
            number: jade
        }
    ][index];
    periods.forEach(({ label, progress }, i)=>{
        c.saveGState();
        c.translateCTM(226 + i * 49, 52);
        text(label.slice(1), -12, -7, 13);
        text(`${Math.floor(progress * 100)}%`, 8, -7, 10.5, bamboo.number, 'Georgia');
        const x = (t)=>-18 + 36 * t;
        const y = (t)=>5 - 4 * t * (1 - t);
        function stem(t, color, width, dy = 0) {
            if (t <= 0) return;
            c.beginPath();
            c.moveToPoint(-18, 5 + dy);
            c.addQuadCurveToPoint(-18 + 18 * t, 5 - 2 * t + dy, x(t), y(t) + dy);
            c.strokeColor = paint(color);
            c.setLineWidth(width);
            c.strokePath();
        }
        stem(1, bamboo.track, 3.6);
        stem(progress, bamboo.stem, 3.6);
        stem(progress, bamboo.shine, .65, -.85);
        for(let j = 0; j <= 3; j++){
            const t = j / 3, u = x(t), v = y(t);
            line(t <= progress ? bamboo.stem : bamboo.track, 1.2, u, v - 2.4, u, v + 2.4);
        }
        c.translateCTM(x(progress), y(progress) + 1);
        if (progress < .5) c.scaleCTM(-1, 1);
        c.beginPath();
        c.moveToPoint(0, 0);
        c.addQuadCurveToPoint(-1, 5, -8, 8);
        c.addQuadCurveToPoint(-6, 3, 0, 0);
        c.fillColor = paint(bamboo.stem);
        c.fillPath();
        c.beginPath();
        c.moveToPoint(0, 0);
        c.addQuadCurveToPoint(4, 1, 5, 6);
        c.addQuadCurveToPoint(1, 5, 0, 0);
        c.fillColor = paint(bamboo.leaf);
        c.fillPath();
        c.restoreGState();
    });
    const edge = Math.max(0, (size.width / scale - W) / 2) + 2;
    const left = [
        [
            -edge,
            124
        ]
    ], right = [
        [
            -edge,
            115
        ]
    ];
    river.forEach(({ x, y, length: d }, i)=>{
        const a = at(d).angle, w = 4.7 + .9 * Math.sin(i * .16) + .65 * Math.sin(i * .31);
        const dx = Math.sin(a) * w, dy = Math.cos(a) * w;
        left.push([
            x - dx,
            y + dy
        ]);
        right.push([
            x + dx,
            y - dy
        ]);
    });
    left.push([
        W + edge,
        121
    ]);
    right.push([
        W + edge,
        112
    ]);
    function waterBand(r, color, outline = false) {
        function bank(i, t) {
            const a = left[i], b = right[i];
            return [
                a[0] + (b[0] - a[0]) * t,
                a[1] + (b[1] - a[1]) * t
            ];
        }
        c.beginPath();
        const p = bank(0, r);
        c.moveToPoint(p[0], p[1]);
        for(let i = 1; i < left.length; i++){
            const p = bank(i, r);
            c.addLineToPoint(p[0], p[1]);
        }
        for(let i = left.length - 1; i >= 0; i--){
            const p = bank(i, 1 - r);
            c.addLineToPoint(p[0], p[1]);
        }
        c.closePath();
        c.fillColor = paint(color);
        if (outline) {
            c.strokeColor = paint(hill);
            c.setLineWidth(1);
            c.drawPath(3);
        } else c.fillPath();
    }
    waterBand(0, pool, true);
    for(let i = 1; i <= 5; i++)waterBand(i * .08, blend(pool, deep, i / 5));
    c.saveGState();
    for(let i = 0; i < 70; i++){
        const d = i * 37.73 % length, a = at(d), b = at(Math.min(length, d + 2 + i % 8)), offset = 2.5 * Math.sin(i * 5);
        c.setAlpha(.35 + i % 4 * .1);
        line('#F4FFF4', .55, a.x, a.y + offset, b.x, b.y + offset);
    }
    if (night) for(let i = 0; i < 5; i++)oval(164 + Math.sin(i * 3) * 2, 118 + i * 1.3, 5 - i * .6, .45, red, .7);
    c.restoreGState();
    const boat = at(length * day);
    c.saveGState();
    c.translateCTM(boat.x, boat.y);
    c.rotateCTM(boat.angle);
    oval(0, 0, 8, 2.4, wood);
    oval(-1, 0, 4, 1.9, ink);
    line(gold, .7, 2, -3, 5, 3);
    c.restoreGState();
    for (const [i, node] of nodes.entries()){
        const { x, y } = node;
        for (const label of node.labels){
            const color = label.outer ? red : jade;
            const end = label.y + (label.y < y ? 11 : -11);
            line(color, .6, x, y, label.x, end);
            if (label.outer) {
                oval(label.x, label.y, 19, 13, sky, .82);
            }
            text(label.name, label.x, label.y - 5, 11.6, color);
            text(node.date.slice(5).replace('-', '/'), label.x, label.y + 6, 9.4, sub, 'Georgia');
        }
        const gap = Math.min(node.distance - (nodes[i - 1]?.distance ?? -Infinity), (nodes[i + 1]?.distance ?? Infinity) - node.distance);
        c.saveGState();
        c.translateCTM(x, y);
        const factor = Math.min(1, gap / 8);
        c.scaleCTM(factor, factor);
        c.translateCTM(-x, -y);
        if (node.holiday) {
            box(x - 3, y - 3, 6, 6, red);
            c.setLineWidth(.6);
            c.strokeColor = paint(paper);
            c.strokeRect($rect(x - 2, y - 2, 4, 4));
            line(paper, .6, x - 2, y, x + 2, y);
        } else {
            c.saveGState();
            c.translateCTM(x, y);
            c.rotateCTM(-.45);
            oval(0, 0, 3.8, 2.4, '#F4FFF4');
            oval(0, 0, 3.4, 2, jade);
            line(paper, .5, -2.6, 0, 2.6, 0);
            c.restoreGState();
        }
        c.restoreGState();
    }
    if (large) {
        line(hill, .6, 24, 176, 336, 176);
        festivals.slice(1, 6).forEach((item, i)=>{
            const y = 198 + 31 * i;
            text(item.name, 49, y, 15);
            text(item.date.replace(/-/g, '.'), 154, y, 12, sub, 'Georgia');
            text(item.days ? `${item.days} 天` : '今天', 302, y, 15, red);
            if (i < 4) {
                c.setAlpha(.32);
                line(hill, .5, 35, y + 15, 325, y + 15);
                c.setAlpha(1);
            }
        });
    }
}

// 下一个整点更新，跨日时重新计算节日与节气。
const input = String($widget.inputValue || '').trim()
const theme = Number(input || THEME)
const start = new Date()
const entries = [{date:start,info:{time:start.getTime()}}]
for (let i=1;i<=4;i++) {
  const date = new Date(start.getFullYear(),start.getMonth(),start.getDate(),start.getHours()+i)
  entries.push({date,info:{time:date.getTime()}})
}
$widget.setTimeline({
  entries,
  policy: {atEnd:true},
  render(ctx) {
    const entry = ctx.entry || {}
    const now = new Date((entry.info && entry.info.time) || entry.date || Date.now())
    const index = theme===2 ? 1 : theme===1 ? 0 : (ctx.isDarkMode ? 1 : 0)
    const family = ctx.family
    const display = ctx.displaySize || {}
    const size = $size(display.width || (family===0?170:360), display.height || (family>=2?360:170))
    const image = $imagekit.render({size,opaque:true,scale:3,color:$color(palettes[index][0])}, c=>{
      drawCard(c,size,now,family,index)
    })
    return {type:'image',props:{image,resizable:true}}
  }
})
})()
