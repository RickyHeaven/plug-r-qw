/**
 *Type definitions for plug-r-qw
 * created at 2026.12.04
 * @author Ricky email:zhangqingcq@foxmail.com
 */

import Vue from "vue"

export interface HeaderRMenuItem {
  /*菜单项唯一标识，可省略，省略时用path或索引作为key*/
  id?: string | number

  /*菜单项展示文字*/
  name?: string

  /*菜单项图标，同时支持view-design内置图标type值和iconfont类名*/
  icon?: string

  /*图标类型，可选'view'、'iconfont'，省略时按iconfontPrefix自动识别*/
  iconType?: 'view' | 'iconfont'

  /*菜单项点击后跳转的路由完整路径，省略时只触发事件不跳转*/
  path?: string

  [x: string]: any
}

export interface HeaderRQuickEntry {
  /*入口名称*/
  title?: string

  /*入口图标，同时支持view-design内置图标type值和iconfont类名*/
  icon?: string

  /*图标类型，可选'view'、'iconfont'，省略时按iconfontPrefix自动识别*/
  iconType?: 'view' | 'iconfont'

  /*入口点击后打开的地址，省略时只触发事件*/
  url?: string

  [x: string]: any
}

export interface HeaderRUserInfo {
  /*用户显示名，取name或userName*/
  name?: string

  userName?: string

  /*用户头像地址，为空时使用defaultAvatar*/
  avatar?: string

  [x: string]: any
}

export class HeaderR extends Vue {
  /*系统名称*/
  systemName?: string

  /*顶部菜单数据*/
  menu?: HeaderRMenuItem[]

  /*当前激活菜单索引，不传时根据当前路由path自动匹配*/
  activeIndex?: number

  /*用户信息*/
  user?: HeaderRUserInfo

  /*导航栏高度，数字会自动转为px*/
  height?: number | string

  /*导航栏纯色背景*/
  bgColor?: string

  /*顶栏文字与图标颜色*/
  textColor?: string

  /*顶栏层级，用于调整组件及其弹出面板的叠放顺序*/
  zIndex?: number | string

  /*是否展示用户信息与用户下拉*/
  showUser?: boolean

  /*是否展示国际化语言切换*/
  showLang?: boolean

  /*是否展示消息入口*/
  showMsg?: boolean

  /*消息入口是否展示红点*/
  msgDot?: boolean

  /*是否展示下载入口*/
  showDownload?: boolean

  /*系统快捷入口数据*/
  quickEntries?: HeaderRQuickEntry[]

  /*用户默认头像地址*/
  defaultAvatar?: string

  /*语言切换下拉中语言名称的定制显示*/
  localeLabels?: Record<string, string>

  /*菜单与快捷入口iconfont图标的基础类名*/
  iconfontClass?: string

  /*菜单与快捷入口iconfont图标的类名前缀*/
  iconfontPrefix?: string
}
