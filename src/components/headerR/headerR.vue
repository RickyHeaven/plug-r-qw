<!--created 2026.12.04-->
<!--author Ricky email:zhangqingcq@foxmail.com-->
<!--HeaderR 通用顶部导航，logo通过插槽接入，系统名、菜单、用户信息通过属性传入，国际化、消息、快捷入口、下载可按需展示-->

<template>
	<div class="headerR" ref="headerRoot" :style="{ height: heightStyle, color: textColor, zIndex: zIndex }">
		<slot name="background">
			<div class="headerRBg" :class="{ headerRBgSolid: !!bgColor }" :style="bgStyle">
				<span v-if="!bgColor" class="headerRBgSheen"></span>
			</div>
		</slot>

		<div class="headerRBody" ref="bodyRef">
			<div class="headerRBrand" ref="brandRef">
				<slot name="logo">
					<i class="iconfont icon-r-letter-R headerRLogo"></i>
				</slot>
				<span class="headerRBrandTxt" v-if="systemName">{{ systemName }}</span>
			</div>

			<!-- 菜单自然宽度测量副本：绝对定位、不可见，仅用于判断是否需要折叠，不参与布局与交互 -->
			<ul v-if="menuList.length" class="headerRMenus headerRMenusMeasure" aria-hidden="true" ref="menuMeasureRef">
				<li v-for="(item, index) in menuList" :key="'measure' + index" class="headerRMenuItem">
					<i
						v-if="item && item.icon && isIconfontIcon(item.icon, item.iconType)"
						:class="[iconfontClass, iconfontName(item.icon)]"
						class="headerRMenuIco"
					></i>
					<Icon v-else-if="item && item.icon" :type="item.icon" class="headerRMenuIco" />
					<span>{{ item && item.name }}</span>
				</li>
			</ul>

			<ul class="headerRMenus" v-if="!collapsed && menuList.length">
				<li
					v-for="(item, index) in menuList"
					:key="menuKey(item, index)"
					class="headerRMenuItem"
					:class="{ active: index === currentIndex }"
					@click="menuClick(item, index)"
				>
					<i
						v-if="item && item.icon && isIconfontIcon(item.icon, item.iconType)"
						:class="[iconfontClass, iconfontName(item.icon)]"
						class="headerRMenuIco"
					></i>
					<Icon v-else-if="item && item.icon" :type="item.icon" class="headerRMenuIco" />
					<span>{{ item && item.name }}</span>
				</li>
			</ul>

			<div class="headerRTools" ref="toolsRef">
				<div
					v-if="collapsed && menuList.length"
					class="headerRTool headerRMenu"
					:class="{ headerROpen: openPanel === 'menu' }"
					ref="menuTriggerRef"
				>
					<span
						class="headerRToolIco"
						role="button"
						tabindex="0"
						:aria-expanded="openPanel === 'menu'"
						@click.stop="onTriggerClick('menu')"
						@keydown.enter.prevent="togglePanel('menu')"
						@keydown.space.prevent="togglePanel('menu')"
					>
						<Icon type="md-menu" :size="22" />
					</span>
					<div class="headerRPop headerRMenuPop" @click.stop="closePanel">
						<!-- 滚动容器放在内层，气泡本体的 ::after 透明桥接区不能被 overflow 裁剪 -->
						<div class="headerRMenuPopList">
							<div
								v-for="(item, index) in menuList"
								:key="menuKey(item, index)"
								class="headerRPopItem headerRMenuPopItem"
								:class="{ active: index === currentIndex }"
								@click="menuClick(item, index)"
							>
								<i
									v-if="item && item.icon && isIconfontIcon(item.icon, item.iconType)"
									:class="[iconfontClass, iconfontName(item.icon)]"
									class="headerRMenuPopIco"
								></i>
								<Icon v-else-if="item && item.icon" :type="item.icon" class="headerRMenuPopIco" />
								<span>{{ item && item.name }}</span>
							</div>
						</div>
					</div>
				</div>

				<div v-if="showLangR" class="headerRTool headerRLang" :class="{ headerROpen: openPanel === 'lang' }">
					<div
						class="headerRLangCur"
						role="button"
						tabindex="0"
						:aria-expanded="openPanel === 'lang'"
						@click.stop="onTriggerClick('lang')"
						@keydown.enter.prevent="togglePanel('lang')"
						@keydown.space.prevent="togglePanel('lang')"
					>
						<span class="headerRLangTxt">{{ langLabel(currentLocale) }}</span>
						<Icon type="ios-arrow-down" :size="14" class="headerRLangArrow" />
					</div>
					<div class="headerRPop headerRLangPop" @click.stop="closePanel">
						<div
							v-for="lan in availableLocales"
							:key="lan"
							class="headerRPopItem"
							:class="{ active: lan === currentLocale }"
							@click="setLang(lan)"
						>
							{{ langLabel(lan) }}
						</div>
					</div>
				</div>

				<div v-if="$slots.tools" class="headerRSlot">
					<slot name="tools"></slot>
				</div>

				<div v-if="showMsg" class="headerRTool">
					<span class="headerRToolIco headerRMsgIco" :title="t('r.messages')" @click="$emit('msg-click')">
						<!-- 红点放在图标内部，以图标自身盒子为定位参照，更换图标字体后位置仍贴合图标右上角 -->
						<i class="iconfont icon-r-xiaoxi">
							<span v-if="msgDot" class="headerRMsgDot"></span>
						</i>
					</span>
				</div>

				<div v-if="showDownload" class="headerRTool">
					<span class="headerRToolIco" :title="t('r.download')" @click="$emit('download-click')">
						<i class="iconfont icon-r-xiazai"></i>
					</span>
				</div>

				<template v-if="quickList.length">
					<template v-if="quickList.length <= 2">
						<div v-for="(entry, indexE) in quickList" :key="'quick' + indexE" class="headerRTool headerRQuick">
							<span class="headerRToolIco" @click="quickClick(entry, indexE)">
								<Icon v-if="entry && entry.icon && !isIconfontIcon(entry.icon, entry.iconType)" :type="entry.icon" />
								<i v-else :class="quickIconClass(entry)"></i>
							</span>
							<div class="headerRPop headerRQuickTip">
								<span class="headerRQuickTipTxt">{{ entry && entry.title }}</span>
							</div>
						</div>
					</template>
					<div v-else class="headerRTool headerRQuick" :class="{ headerROpen: openPanel === 'quick' }">
						<span
							class="headerRToolIco"
							role="button"
							tabindex="0"
							:aria-expanded="openPanel === 'quick'"
							@click.stop="onTriggerClick('quick')"
							@keydown.enter.prevent="togglePanel('quick')"
							@keydown.space.prevent="togglePanel('quick')"
						>
							<i :class="[libIconfontClass, defaultQuickIconR]"></i>
						</span>
						<div class="headerRPop headerRQuickCard" @click.stop="closePanel">
							<div
								v-for="(entry, indexE) in quickList"
								:key="'quick' + indexE"
								class="headerRQuickCardItem"
								@click="quickClick(entry, indexE)"
							>
								<span class="headerRQuickCardIco">
									<Icon v-if="entry && entry.icon && !isIconfontIcon(entry.icon, entry.iconType)" :type="entry.icon" />
									<i v-else :class="quickIconClass(entry)"></i>
								</span>
								<span class="headerRQuickCardTxt">{{ entry && entry.title }}</span>
							</div>
						</div>
					</div>
				</template>

				<div
					class="headerRUser"
					v-if="showUser"
					:class="{ headerROpen: openPanel === 'user' }"
					role="button"
					tabindex="0"
					:aria-expanded="openPanel === 'user'"
					@click.stop="onTriggerClick('user')"
					@keydown.enter.prevent="togglePanel('user')"
					@keydown.space.prevent="togglePanel('user')"
				>
					<img class="headerRUserAvatar" :src="avatarSrc" alt="" />
					<span class="headerRUserName" v-if="userName">{{ userName }}</span>
					<Icon type="ios-arrow-down" :size="16" class="headerRUserArrow" />
					<div class="headerRPop headerRUserPop" :class="{ headerRUserPopMulti: hasUserMenu }" @click.stop="closePanel">
						<div class="headerRPopItem headerRLogout" @click="logout">{{ t('r.logout') }}</div>
						<slot name="userMenu"></slot>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
	import Locale from '../../mixins/locale'

	const defaultAvatarR = 'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png'
	const defaultQuickIconR = 'icon-r-caidanxuanxiang'
	const libIconfontClass = 'iconfont'

	export default {
		name: 'headerR',
		mixins: [Locale],
		props: {
			systemName: {
				type: String,
				default: ''
			},
			menu: {
				type: Array,
				default() {
					return []
				}
			},
			activeIndex: {
				type: Number
			},
			user: {
				type: Object,
				default() {
					return {}
				}
			},
			height: {
				type: [Number, String],
				default: 64
			},
			bgColor: {
				type: String,
				default: ''
			},
			textColor: {
				type: String,
				default: '#fff'
			},
			zIndex: {
				/*顶栏层级，用于调整组件及其弹出面板的叠放顺序，避免被其他元素遮蔽或点击穿透*/
				type: [Number, String],
				default: 100
			},
			showUser: {
				type: Boolean,
				default: true
			},
			showLang: {
				type: Boolean,
				default: true
			},
			showMsg: {
				type: Boolean,
				default: false
			},
			msgDot: {
				type: Boolean,
				default: false
			},
			showDownload: {
				type: Boolean,
				default: false
			},
			quickEntries: {
				type: Array,
				default() {
					return []
				}
			},
			defaultAvatar: {
				type: String,
				default: defaultAvatarR
			},
			localeLabels: {
				type: Object,
				default() {
					return {}
				}
			},
			iconfontClass: {
				type: String,
				default: 'iconfont'
			},
			iconfontPrefix: {
				type: String,
				default: 'icon-'
			}
		},
		data() {
			return {
				libIconfontClass,
				defaultQuickIconR,
				openPanel: '',
				collapsed: false,
				hoverCapable: true,
				lastLangCode: '',
				resizeObserver: null,
				rafId: 0,
				/* 面板触发元素与面板本身的公共选择器，用于判断点击是否落在面板交互范围内 */
				panelHitSelector: '.headerRPop, .headerRLangCur, .headerRUser, .headerRQuick, .headerRMenu',
				langNames: {
					zh: '中文',
					'zh-CN': '中文',
					'zh-TW': '繁體中文',
					en: 'English',
					'en-US': 'English',
					ru: 'Русский',
					'ru-RU': 'Русский',
					ja: '日本語',
					'ja-JP': '日本語',
					ko: '한국어',
					'ko-KR': '한국어'
				}
			}
		},
		computed: {
			menuList() {
				return Array.isArray(this.menu) ? this.menu : []
			},
			quickList() {
				return Array.isArray(this.quickEntries) ? this.quickEntries : []
			},
			availableLocales() {
				const l = this.$i18n && this.$i18n.availableLocales
				return Array.isArray(l) ? l : []
			},
			currentLocale() {
				const l = this.$i18n && this.$i18n.locale
				if (l && typeof l === 'object' && 'value' in l) {
					return l.value
				}
				return typeof l === 'string' ? l : ''
			},
			showLangR() {
				return this.showLang && this.availableLocales.length > 1
			},
			heightStyle() {
				return typeof this.height === 'number' ? this.height + 'px' : this.height
			},
			/* 传入 bgColor 时用纯色覆盖默认背景，并去掉装饰性渐变图层 */
			bgStyle() {
				return this.bgColor ? { backgroundColor: this.bgColor, backgroundImage: 'none' } : {}
			},
			avatarSrc() {
				return (this.user && this.user.avatar) || this.defaultAvatar
			},
			userName() {
				return (this.user && (this.user.name || this.user.userName)) || ''
			},
			/* 用户面板插槽是否有实际内容，有内容即面板不止“退出登录”一项，交互样式切换为与国际化面板一致 */
			hasUserMenu() {
				const nodes = this.$slots.userMenu || []
				return nodes.some((node) => node.tag || (node.text && node.text.trim()))
			},
			/* 按路由匹配激活菜单：根路径 '/' 仅精确匹配，其余按最长前缀匹配，避免根路径吞掉所有路由、多级路径命中错项 */
			currentIndex() {
				if (typeof this.activeIndex === 'number') {
					return this.activeIndex
				}
				const path = (this.$route && this.$route.path) || ''
				if (!path) {
					return -1
				}
				let best = -1
				let bestLen = -1
				this.menuList.forEach((item, index) => {
					const p = item && item.path
					if (!p) {
						return
					}
					const hit = p === '/' ? path === '/' : path === p || path.indexOf(p.charAt(p.length - 1) === '/' ? p : p + '/') === 0
					if (hit && p.length > bestLen) {
						best = index
						bestLen = p.length
					}
				})
				return best
			}
		},
		watch: {
			currentLocale(code) {
				this.emitLangChange(code)
			},
			/* 菜单数据变化（含切换语言后文案变化）时重新测量 */
			menu: {
				deep: true,
				handler() {
					this.$nextTick(() => {
						this.setupResizeObserver()
						this.updateCollapse()
					})
				}
			}
		},
		created() {
			/* 悬停展开的面板在触屏上无法触发，这里补充点击切换：鼠标可悬停的环境仍由 hover 展开，触屏与键盘走点击切换 */
			this.hoverCapable =
				typeof window !== 'undefined' && typeof window.matchMedia === 'function'
					? window.matchMedia('(hover: hover)').matches
					: true
			this.lastLangCode = this.currentLocale
		},
		mounted() {
			document.addEventListener('pointerdown', this.onDocPointerDown)
			document.addEventListener('keydown', this.onDocKeydown)
			this.$nextTick(() => {
				this.setupResizeObserver()
				this.updateCollapse()
			})
		},
		beforeDestroy() {
			document.removeEventListener('pointerdown', this.onDocPointerDown)
			document.removeEventListener('keydown', this.onDocKeydown)
			if (this.resizeObserver) {
				this.resizeObserver.disconnect()
				this.resizeObserver = null
			}
			if (this.rafId) {
				cancelAnimationFrame(this.rafId)
				this.rafId = 0
			}
		},
		methods: {
			langLabel(code) {
				return (this.localeLabels && this.localeLabels[code]) || this.langNames[code] || code
			},
			/* 判定图标是否按 iconfont class 方式渲染：优先取 iconType，未指定时按 iconfontPrefix 自动识别 */
			isIconfontIcon(icon, iconType) {
				if (iconType === 'iconfont') {
					return true
				}
				if (iconType === 'view') {
					return false
				}
				return !!this.iconfontPrefix && !!icon && icon.indexOf(this.iconfontPrefix) === 0
			},
			/* 按 iconfontPrefix 补全图标类名，已带前缀的原样使用 */
			iconfontName(icon) {
				const name = icon || ''
				return name.indexOf(this.iconfontPrefix) === 0 ? name : this.iconfontPrefix + name
			},
			/* 快捷入口图标的完整 class 列表，未指定图标时使用内置默认图标 */
			quickIconClass(entry) {
				return entry && entry.icon
					? [this.iconfontClass, this.iconfontName(entry.icon)]
					: [libIconfontClass, defaultQuickIconR]
			},
			menuKey(item, index) {
				if (item && item.id !== undefined && item.id !== null) {
					return item.id
				}
				if (item && item.path !== undefined && item.path !== null) {
					return item.path
				}
				return index
			},
			/* 语言环境实际切换时统一抛出事件，组件下拉切换与宿主代码直接修改 locale 均会触发 */
			emitLangChange(code) {
				if (!code || code === this.lastLangCode) {
					return
				}
				const oldCode = this.lastLangCode
				this.lastLangCode = code
				this.$emit('lang-change', code, oldCode)
			},
			setLang(code) {
				const i18n = this.$i18n
				if (!i18n) {
					return
				}
				const l = i18n.locale
				if (l && typeof l === 'object' && 'value' in l) {
					l.value = code
				} else {
					i18n.locale = code
				}
				/* 宿主 locale 不是响应式对象时 watch 不会触发，这里按赋值结果兜底抛出事件 */
				this.emitLangChange(this.currentLocale || code)
			},
			menuClick(item, index) {
				this.$emit('menu-click', item, index)
				if (item && item.path && this.$router) {
					const result = this.$router.push(item.path)
					/* 导航守卫中断或重复导航时 push 返回的 Promise 会 reject，这里吞掉避免未捕获异常 */
					if (result && typeof result.catch === 'function') {
						result.catch(() => {})
					}
				}
			},
			quickClick(entry, index) {
				this.$emit('quick-entry-click', entry, index)
				if (entry && entry.url) {
					window.open(entry.url, '_blank', 'noopener,noreferrer')
				}
			},
			logout() {
				this.$emit('logout')
			},
			togglePanel(name) {
				this.openPanel = this.openPanel === name ? '' : name
			},
			/* 鼠标可悬停时点击不改变展开状态，避免悬停已展开的面板被点击“钉住” */
			onTriggerClick(name) {
				if (this.hoverCapable) {
					return
				}
				this.togglePanel(name)
			},
			closePanel() {
				this.openPanel = ''
			},
			/* 在面板与触发元素之外按下指针时收起面板，触屏点空白处即可关闭 */
			onDocPointerDown(e) {
				if (!this.openPanel) {
					return
				}
				const el = e.target
				const root = this.$refs.headerRoot
				const inThisHeader = !!el && !!root && root.contains(el)
				const inPanelOrTrigger = !!el && typeof el.closest === 'function' && !!el.closest(this.panelHitSelector)
				if (inThisHeader && inPanelOrTrigger) {
					return
				}
				this.closePanel()
			},
			onDocKeydown(e) {
				if (e.key === 'Escape' && this.openPanel) {
					this.closePanel()
				}
			},
			/*
			 * 窄容器下菜单放不下时折叠为工具栏上的一个下拉入口：
			 * 用一份绝对定位、不可见的菜单副本测量自然宽度，与“品牌区 + 工具栏”之外的剩余空间比较决定是否折叠。
			 * 折叠后新增的触发按钮宽度会被扣除，因此展开/折叠两态的可用宽度一致，不会在临界宽度来回抖动。
			 */
			updateCollapse() {
				if (typeof window === 'undefined') {
					return
				}
				const root = this.$refs.headerRoot
				const brand = this.$refs.brandRef
				const tools = this.$refs.toolsRef
				const measure = this.$refs.menuMeasureRef
				if (!root || !brand || !tools || !measure || !this.menuList.length) {
					this.collapsed = false
					return
				}
				const body = this.$refs.bodyRef
				let contentWidth = root.clientWidth
				if (body) {
					const style = window.getComputedStyle(body)
					contentWidth = body.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0)
				}
				/* 折叠状态下触发按钮已计入工具栏宽度，这里扣除，保证两种状态下的可用宽度相同 */
				const trigger = this.$refs.menuTriggerRef
				const triggerWidth = trigger ? trigger.getBoundingClientRect().width : 0
				const toolsWidth = tools.getBoundingClientRect().width - triggerWidth
				/* 16 为工具栏首个工具项的左外边距 */
				const available = contentWidth - brand.getBoundingClientRect().width - toolsWidth - 16
				const need = measure.getBoundingClientRect().width
				/* 8px 缓冲形成滞回区间，避免文字宽度微小变化时反复折叠/展开 */
				if (!this.collapsed && need + 8 > available) {
					this.collapsed = true
				} else if (this.collapsed && need < available - 8) {
					this.collapsed = false
					if (this.openPanel === 'menu') {
						this.openPanel = ''
					}
				}
			},
			scheduleUpdateCollapse() {
				if (this.rafId) {
					cancelAnimationFrame(this.rafId)
				}
				this.rafId = requestAnimationFrame(() => {
					this.rafId = 0
					this.updateCollapse()
				})
			},
			setupResizeObserver() {
				if (typeof ResizeObserver === 'undefined') {
					return
				}
				if (this.resizeObserver) {
					this.resizeObserver.disconnect()
				}
				this.resizeObserver = new ResizeObserver(this.scheduleUpdateCollapse)
				;[
					this.$refs.headerRoot,
					this.$refs.bodyRef,
					this.$refs.brandRef,
					this.$refs.toolsRef,
					this.$refs.menuMeasureRef,
					this.$refs.menuTriggerRef
				].forEach((el) => {
					if (el) {
						this.resizeObserver.observe(el)
					}
				})
			}
		}
	}
</script>