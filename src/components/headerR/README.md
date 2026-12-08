## headerR

通用顶部导航栏，系统名、菜单、用户信息为公共模块通过属性传入，logo 默认使用内置 iconfont（`iconfont` 家族）的 `icon-r-letter-R`（白色），也可通过插槽自定义；国际化、消息、系统快捷入口、下载等功能可按需开启。

### 属性

- systemName: 字符串，系统名称，展示在左侧 logo 右侧，默认：`''`

- menu: 数组，顶部菜单数据，每项结构如：

```json
[
	{
		"id": "home",
		"name": "首页",
		"icon": "md-home",
		"path": "/home"
	},
	{
		"id": "order",
		"name": "订单",
		"icon": "md-list",
		"path": "/order"
	},
	{
		"id": "report",
		"name": "报表",
		"icon": "icon-r-css3",
		"iconType": "iconfont",
		"path": "/report"
	}
]
```

  - `id`：菜单项唯一标识，可省略，省略时用 `path` 或索引作为 key
  - `name`：菜单项展示文字
  - `icon`：菜单项图标，可省略。同时支持 view-design 内置图标（type 值，如 `md-home`）和 iconfont 类名（如 `icon-r-css3`）
  - `iconType`：图标类型，可选 `'view'`（view-design 内置图标）或 `'iconfont'`（iconfont 类名方式，渲染为 `<i class="{iconfontClass} icon-xxx">`，`{iconfontClass}` 默认为 `iconfont`），可省略；省略时按 `iconfontPrefix` 自动识别：`icon` 以该前缀开头即按 iconfont 渲染，否则按 view-design 渲染
  - `path`：菜单项点击后跳转的路由完整路径，可省略（省略时只触发事件不跳转）

- activeIndex: 数字，当前激活菜单的索引，不传时根据当前路由 `path` 自动匹配（前缀匹配 `menu` 中的 `path`），默认不传

- user: 对象，用户信息，取 `name`（或 `userName`）作为显示名，取 `avatar` 作为头像地址，如：`{ name: '张三', avatar: 'https://xxx.png' }`，默认：`{}`

- height: 数字/字符串，导航栏高度，数字会自动转为 `px`，默认：`64`

- bgColor: 字符串，导航栏纯色背景（如 `'#004e98'`、`'var(--my-header-bg)'`），传入后不再渲染默认的渐变装饰背景，仅需简单换色时使用，默认：`''`（使用默认渐变背景）。若需要更复杂的背景（渐变、图片、纹理等），请使用 `background` 插槽

- textColor: 字符串，顶栏文字与图标颜色（系统名、菜单、logo、工具图标、用户名），默认：`'#fff'`。传入浅色 `bgColor` 时必须同步改为深色（如 `'#333'`），否则白色文字在浅色背景上不可读；菜单悬浮/激活的底色仍是白色低透明度，浅色背景下视觉反馈较弱，如需完整浅色主题请使用 `background` 插槽自行实现背景并配合该属性调整文字色

- zIndex: 数字/字符串，顶栏层级，默认：`100`。语言、用户、快捷入口、折叠菜单等弹出面板都渲染在组件内部，面板自身的层级只用于组件内部叠放（`.headerRPop` 为 `2`，仅在 `.headerRBody` 的层叠上下文内比较），不再单独设置大数值抢占页面层级，组件的整体层级只由该属性决定。因此当宿主页面有浮层（如固定底部栏、抽屉、第三方弹窗）遮挡顶栏或面板时，只需把该属性调成比这些浮层更高的值（如 `:z-index="2000"`），顶栏与面板会一起上浮，避免被遮蔽和点击穿透

- showUser: 布尔值，是否展示用户信息与用户下拉，默认：`true`；免登录页、纯展示大屏等场景可关闭

- showLang: 布尔值，是否展示国际化语言切换，默认：`true`；当宿主 vue-i18n 可用语言少于两种时会自动隐藏。切换控件为下拉框形式，直接显示当前语言，展开可选切换其他语言

- showMsg: 布尔值，是否展示消息入口，默认：`false`

- msgDot: 布尔值，消息入口是否展示“有消息”的红点，仅在 `showMsg` 为 `true` 时生效，默认：`false`

- showDownload: 布尔值，是否展示下载入口，默认：`false`

- quickEntries: 数组，系统快捷入口数据，每项结构如：

```json
[
	{
		"title": "帮助中心",
		"icon": "icon-r-css3",
		"url": "https://example.com/help"
	},
	{
		"title": "管理后台",
		"icon": "md-settings",
		"iconType": "view",
		"url": "https://example.com/admin"
	}
]
```

  - `title`：入口名称
  - `icon`：入口图标，可省略，默认 `icon-r-caidanxuanxiang`。同时支持 view-design 内置图标（type 值，如 `md-settings`）和 iconfont 类名（如 `icon-r-css3`）
  - `iconType`：图标类型，可选 `'view'`（view-design 内置图标）或 `'iconfont'`（iconfont 类名方式，渲染为 `<i class="{iconfontClass} icon-xxx">`，`{iconfontClass}` 默认为 `iconfont`），可省略；省略时按 `iconfontPrefix` 自动识别：`icon` 以该前缀开头即按 iconfont 渲染，否则按 view-design 渲染
  - `url`：入口点击后打开的地址，可省略（省略时只触发事件）

  数量不超过 2 个时以图标+悬浮提示的独立入口展示，超过 2 个时以 `icon-r-caidanxuanxiang` 图标聚合为下拉卡片网格展示。

- defaultAvatar: 字符串，用户默认头像地址，`user.avatar` 为空时使用，默认使用开源可复用的 Ant Design 默认头像

- localeLabels: 对象，语言切换下拉中语言名称的定制显示，键为语言编码，值为显示文字，如：`{ 'zh-CN': '简体中文', 'en-US': 'English' }`，默认：`{}`

- iconfontClass: 字符串，菜单与快捷入口 iconfont 图标的基础类名（宿主自有图标用），默认：`'iconfont'`（iconfont.cn 的通用约定，宿主沿用默认命名时无需配置）。仅作用于宿主通过 `menu`、`quickEntries` 传入的图标；组件内置图标（logo、消息、下载、快捷入口缺省图标）固定使用本库自己的 `iconfont` 家族，不受该属性影响

- iconfontPrefix: 字符串，菜单与快捷入口 iconfont 图标的类名前缀，用于自动识别图标类型并补全类名，默认：`'icon-'`（本库内置图标统一以 `icon-r-` 开头，同样被该默认前缀识别，可直接写 `icon: 'icon-r-save'` 或 `icon: 'r-save'`）。如宿主 iconfont 命名规则为 `myfont my-icon-xxx`，可配置 `iconfont-class="myfont"`、`iconfont-prefix="my-icon-"`，图标写 `icon: 'my-icon-home'`（或 `icon: 'home'` 并配合 `iconType: 'iconfont'`）；前缀传空字符串时自动识别关闭，需显式指定 `iconType`

### 事件

- menu-click: 菜单被点击，返回 `(item, index)`，即被点击的菜单项数据和索引

- msg-click: 消息入口被点击，无参数

- download-click: 下载入口被点击，无参数

- quick-entry-click: 系统快捷入口被点击，返回 `(entry, index)`，即被点击的快捷入口数据和索引

- logout: 用户下拉中的退出登录被点击，无参数

- lang-change: 语言环境切换，返回 `(code, oldCode)`，即切换后的语言编码（如 `'en-US'`）与切换前的语言编码。组件下拉切换、宿主代码直接修改 `locale` 均会触发，便于统一处理语言切换后的业务逻辑（如重新加载数据、持久化语言偏好）

### 插槽

- logo: 左侧 logo 区域，默认展示 iconfont 的 `icon-r-letter-R`（白色），传入后完全替换默认 logo（组件内不内置任何公司 logo）。插槽内容从最左侧开始，距浏览器左边的距离完全由插槽内容自身的样式（如 `padding-left`、`margin-left`）控制，默认 logo 的 30px 左间距不会作用于插槽内容，如：

```$xslt
<template #logo>
    <img src="@/assets/logo.png" class="myLogo" />
</template>
```

- background: 导航栏背景层，默认使用深蓝冷光渐变背景（左侧品牌区聚光、底边青色亮线，并带缓慢掠过的扫光动效，系统开启“减少动态效果”时自动停止；也可通过 `bgColor` 属性直接换成纯色），传入后完全覆盖默认背景，如：

```$xslt
<template #background>
    <div class="myHeaderBg"></div>
</template>
```

- tools: 右侧工具栏自定义插槽，位置在“国际化”之后、消息入口之前，可放置任意个数、任意类型的内容（图标、按钮、文字等），组件不做图标类型判断，样式完全由使用方控制；插槽内元素之间默认有 16px 间距并垂直居中，如：

```$xslt
<template #tools>
    <i class="iconfont icon-setting" @click="onSetting"></i>
    <span class="myToolBtn" @click="onHelp">帮助</span>
</template>
```

- userMenu: 用户下拉面板中“退出登录”下方的自定义插槽，可放置任意个数的菜单项（如“修改密码”）。插槽内容的类名与样式完全由使用方决定；插槽有内容时面板不止一项，面板会自动切换为与国际化面板一致的交互样式（上下留内边距、选项悬浮有底色），如：

```$xslt
<template #userMenu>
    <div class="myPopItem" @click="onChangePwd">修改密码</div>
</template>
```

  若希望插槽项与内置面板项（如语言选项）样式完全一致，可自愿选用库内的 `headerRPopItem` 类（非必须），也可自行编写等效样式。

### 类型

菜单项、快捷入口、用户信息的类型已随库入口导出，可直接引用，无需自己重复定义：

```ts
import type { HeaderRMenuItem, HeaderRQuickEntry, HeaderRUserInfo } from '@zhangqingcq/plug-r-qw'
```

### 注意

- 图标分为两部分，互不干扰：

  1）**组件内置图标**：默认 logo（`icon-r-letter-R`）、消息图标（`icon-r-xiaoxi`）、下载图标（`icon-r-xiazai`）、快捷入口缺省图标（`icon-r-caidanxuanxiang`）均为 iconfont class 方式（`<i class="iconfont icon-r-xxx"></i>`）。字体文件（`iconfont.woff2`/`woff`/`ttf`）与这些类名已随本库构建产物内置（`lib/plugRQw.min.css` 内含 `@font-face`，字体位于 `lib/iconfont/`），宿主正常引入本库样式即可显示，**无需**额外引入任何 iconfont 样式，也不受 `iconfontClass` 配置影响。

  2）**宿主自有图标**：菜单项与快捷入口的 `icon` 可使用宿主自己的 iconfont。宿主沿用 iconfont.cn 默认的 `font-family: "iconfont"`、`.iconfont` 即可；若宿主使用其他命名（如 `exampleIconfont`），再通过 `iconfont-class` 把该基础类名告知组件，图标值写 `icon: 'icon-r-css3'` 这类类名即可。

  **导出图标时不要勾选“彩色”**，请导出普通单色字体。彩色字体（`COLR`/`CPAL` 或 SVG 彩色表）的字形颜色由字体内部调色板固定，不跟随 CSS 的 `color`，菜单激活/悬浮时图标无法变成白色（深色背景上会显示为黑色或看不见），只能用 `filter` 之类的办法强制改色。本库内置字体即为单色字体，可作为正常效果的参考。

- 菜单与快捷入口图标同时支持 view-design 内置图标和宿主 iconfont（class 方式）：`icon` 写内置图标 type 值（如 `md-home`）时渲染为 `<Icon type="md-home" />`；写 iconfont 类名（如 `icon-r-css3`）时渲染为 `<i class="{iconfontClass} icon-r-css3"></i>`（`{iconfontClass}` 即 `iconfontClass` 配置值，默认 `iconfont`）。类型默认按 `iconfontPrefix` 自动识别，也可用 `iconType` 显式指定；iconfont 的基础类名与类名前缀分别由 `iconfontClass`、`iconfontPrefix` 配置，以适配宿主不同的命名规则。

- 国际化直接读取宿主项目 vue-i18n 的 `availableLocales` 和 `locale`，切换语言时同步修改宿主 `locale`；宿主为单一语言环境（可用语言少于两种）时，该模块自动隐藏，无需手动处理。语言切换控件为下拉框，始终显示当前语言。

- 组件内置文案取自本库的国际化词条：消息提示 `r.messages`、下载提示 `r.download`、退出登录 `r.logout`。宿主需将本库的语言包（`src/locale/lang/zh-CN`、`en-US`、`ru-RU`）合并进 vue-i18n 的 `messages`（示例见本库 `examples/main.js`），否则上述位置会直接显示词条 key（如 `r.logout`）。

- 菜单激活态：未传 `activeIndex` 时按路由 `path` 匹配，根路径 `/` 只在当前就是 `/` 时激活，其余路径按最长前缀匹配（如 `/order/detail` 同时命中 `/order` 与 `/order/detail` 时取更长的 `/order/detail`）。

- 语言切换统一通过 `lang-change` 事件对外通知：组件下拉切换、宿主代码直接修改 `locale` 都会触发，且同一语言不会重复触发，便于在事件中统一做数据重载与语言偏好持久化。

- 语言、用户、快捷入口面板的交互为“悬停展开 + 点击切换”双模式：鼠标可悬停的设备仍以悬停为主（点击不会把面板“钉住”），触屏与键盘操作则以点击/回车/空格切换展开，点击面板外或按 `Esc` 收起，`aria-expanded` 与焦点样式同步。快捷入口不超过 2 个时，图标点击即直达目标，提示气泡仅悬停展示。

- 菜单点击除触发 `menu-click` 事件外，若菜单项配置了 `path` 且项目处于 vue-router 环境，会自动跳转到该路径；如需自定义跳转逻辑，可不配 `path`，在事件中自行处理。

- 窄容器自适应折叠：组件会用不可见的菜单副本测量菜单自然宽度，并与品牌区、工具栏之外的剩余空间比较（`ResizeObserver` 监听容器与工具栏尺寸变化）。空间不足时，菜单整体收进工具栏上的一个下拉入口（`md-menu` 图标），点开即列出全部菜单，当前激活项与图标、文案保持一致；空间恢复后自动展开回平铺菜单。判断带 8px 滞回缓冲，避免临界宽度反复折叠/展开；菜单过多时面板内部滚动，滚动容器放在气泡内层，不会裁掉悬停防闪烁的透明桥接区。

- 快捷入口点击除触发 `quick-entry-click` 事件外，若配置了 `url`，会自动在新标签页打开该地址。

- 消息、下载、退出登录仅触发事件，业务逻辑由使用方在事件中实现。消息入口的红点状态由 `msgDot` 控制，可在收到新消息后置为 `true`、已读后置为 `false`。

- 用户下拉内置“退出登录”一项（文案取国际化 `r.logout`），点击仅触发 `logout` 事件；如需更多项（如“修改密码”），通过 `userMenu` 插槽添加，添加后面板会自动切换为与国际化面板一致的交互样式（选项悬浮有底色与文字高亮、面板上下留内边距），仅“退出登录”一项时则保持无悬浮底色的简洁样式。

- 组件支持主题定制，背景色为 `@headerRBg`，菜单悬浮色为 `@headerRHover`，菜单激活色为 `@headerRActive`，悬浮高亮文字色为 `@headerRBlue`，消息红点颜色为 `@errorColor`，具体主题定制方法见[该库的 README](/README.md)。

### 示例

```$xslt
<template>
    <headerR
        system-name="数据中心"
        :menu="menu"
        :user="user"
        :show-msg="true"
        :msg-dot="true"
        :show-download="true"
        :quick-entries="quickEntries"
        @menu-click="onMenuClick"
        @msg-click="onMsgClick"
        @download-click="onDownloadClick"
        @quick-entry-click="onQuickEntryClick"
        @logout="onLogout"
        @lang-change="onLangChange"
    />
</template>

<script>
    export default {
        data() {
            return {
                menu: [
                    { id: 'home', name: '首页', icon: 'md-home', path: '/home' },
                    { id: 'order', name: '订单', icon: 'md-list', path: '/order' }
                ],
                user: { name: '张三', avatar: '' },
                quickEntries: [{ title: '帮助中心', icon: 'icon-r-css3', url: 'https://example.com/help' }]
            }
        },
        methods: {
            onMenuClick(item, index) {},
            onMsgClick() {},
            onDownloadClick() {},
            onQuickEntryClick(entry, index) {},
            onLogout() {},
            onLangChange(code, oldCode) {}
        }
    }
</script>
```