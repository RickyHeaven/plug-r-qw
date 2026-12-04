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
			/>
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
	}
</style>
