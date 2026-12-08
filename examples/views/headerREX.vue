<template>
	<div class="examplePageL headerREX">
		<showReadMe />
		<div class="headerRDemoItem">
			<headerR
				system-name="HeaderR 示例"
				iconfont-class="exampleIconfont"
				:menu="menu"
				:user="user"
				:show-msg="true"
				:msg-dot="msgDot"
				:show-download="true"
				:quick-entries="quickEntries"
				@menu-click="onMenuClick"
				@msg-click="onMsgClick"
				@download-click="onDownloadClick"
				@quick-entry-click="onQuickEntryClick"
				@logout="onLogout"
				@lang-change="onLangChange"
			>
				<template #background>
					<div class="headerBg">
						<div class="bgDeco" />
					</div>
				</template>
			</headerR>
		</div>
		<div class="headerRDemoItem headerRDemoNarrow">
			<headerR
				system-name="窄容器折叠菜单"
				:menu="menu"
				:user="user"
				:show-lang="false"
				@menu-click="onMenuClick"
			/>
		</div>
	</div>
</template>

<script>
	export default {
		name: 'headerREX',
		data() {
			return {
				msgDot: true,
				user: {
					name: 'Ricky',
					avatar: ''
				}
			}
		},
		computed: {
			menu() {
				return [
					{ id: 'home', name: this.$t('e.headerRHome'), icon: 'md-home', path: '/headerR' },
					{ id: 'order', name: this.$t('e.headerROrder'), icon: 'md-list', path: '/btTablePage' }
				]
			},
			quickEntries() {
				return [
					{ title: this.$t('e.headerRHelp'), icon: 'icon-r-css3', url: 'https://github.com/RickyHeaven/plug-r-qw' },
					{ title: this.$t('e.headerRAdmin'), icon: 'icon-r-tree2', url: 'https://github.com/RickyHeaven/plug-r-qw' },
					{ title: this.$t('e.headerRDoc'), icon: 'icon-r-selectScrollMore', url: 'https://github.com/RickyHeaven/plug-r-qw' }
				]
			}
		},
		methods: {
			onMenuClick(item, index) {
				console.log('menu-click', item, index)
			},
			onMsgClick() {
				console.log('msg-click')
				this.msgDot = false
			},
			onDownloadClick() {
				console.log('download-click')
			},
			onQuickEntryClick(entry, index) {
				console.log('quick-entry-click', entry, index)
			},
			onLogout() {
				console.log('logout')
			},
			onLangChange(code, oldCode) {
				console.log('lang-change', code, oldCode)
			}
		}
	}
</script>

<style lang="less" scoped>
	.headerREX {
		.headerRDemoItem {
			margin-bottom: 30px;
		}

		/* 用窄容器演示菜单放不下时自动折叠到工具栏下拉入口 */
		.headerRDemoNarrow {
			width: 480px;
			border: 1px dashed #dcdee2;
		}

		/* 通过 background 插槽替换默认背景 */
		.headerBg {
			position: absolute;
			left: 0;
			top: 0;
			right: 0;
			bottom: 0;
			z-index: 0;
			background-color: #004e98;
			background-image:
				linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 62%),
				radial-gradient(200px 160px at 6% 50%, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0) 70%),
				radial-gradient(460px 280px at 96% 130%, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0) 72%),
				linear-gradient(115deg, transparent 54%, rgba(255, 255, 255, 0.07) 54%),
				linear-gradient(115deg, transparent 68%, rgba(255, 255, 255, 0.05) 68%),
				linear-gradient(115deg, rgba(0, 0, 0, 0.12) 0 10%, transparent 10%),
				repeating-linear-gradient(
					115deg,
					rgba(255, 255, 255, 0.045) 0,
					rgba(255, 255, 255, 0.045) 1px,
					transparent 1px,
					transparent 28px
				),
				linear-gradient(100deg, #0b63ad 0%, #004e98 46%, #00386f 100%);
			background-repeat: no-repeat;
			box-shadow: inset 0 -1px 0 rgba(255, 255, 255, 0.1);

			.bgDeco {
				position: absolute;
				left: 0;
				top: 0;
				right: 0;
				bottom: 0;
				overflow: hidden;
				pointer-events: none;
				z-index: -1;

				&::before,
				&::after {
					content: '';
					position: absolute;
					pointer-events: none;
				}

				&::before {
					right: 28%;
					top: -96px;
					width: 220px;
					height: 220px;
					border-radius: 50%;
					border: 2px solid rgba(255, 255, 255, 0.16);
					background: radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 65%);
					box-shadow:
						0 0 0 24px rgba(255, 255, 255, 0.06),
						0 0 0 58px rgba(255, 255, 255, 0.035);
				}

				&::after {
					right: 40%;
					bottom: -54px;
					width: 110px;
					height: 110px;
					border-radius: 12px;
					transform: rotate(45deg);
					background: linear-gradient(135deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.03) 72%);
					box-shadow: 0 8px 26px rgba(0, 0, 0, 0.16);
				}
			}
		}
	}
</style>