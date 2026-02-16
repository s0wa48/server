/*!
 * SPDX-FileCopyrightText: 2020 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import MessageReplyText from '@mdi/svg/svg/message-reply-text.svg?raw'
import { getCSPNonce } from '@nextcloud/auth'
import { registerSidebarTab } from '@nextcloud/files'
import { t } from '@nextcloud/l10n'
import { createPinia } from 'pinia'
import { defineCustomElement, h, createApp, getCurrentInstance } from 'vue'
import { createWebComponent } from 'vue-web-component-wrapper'
import { registerCommentsPlugins } from './comments-activity-tab.ts'
import { isUsingActivityIntegration } from './utils/activity.ts'

__webpack_nonce__ = getCSPNonce()

const tagName = 'comments_files-sidebar-tab'

if (isUsingActivityIntegration()) {
	// Do not mount own tab but mount into activity
	window.addEventListener('DOMContentLoaded', function() {
		registerCommentsPlugins()
	})
} else {
	registerSidebarTab({
		id: 'comments',
		displayName: t('comments', 'Comments'),
		iconSvgInline: MessageReplyText,
		order: 50,
		tagName,
		async onInit() {
			const { default: FilesSidebarTab } = await import('./views/FilesSidebarTab.vue')

			const pluginsWrapper = {
			  install(GivenVue: any) {
					const Vue = GivenVue

					Vue.mixin({ pinia: createPinia() })
				},
			}

			createWebComponent({
				rootComponent: FilesSidebarTab,
				elementName: tagName,
				plugins: pluginsWrapper,
				cssFrameworkStyles: null,
				defineCustomElement,
				h,
				createApp,
				getCurrentInstance,
				disableStyleRemoval: false,
				disableShadowDOM: true,
				replaceRootWithHostInCssFramework: false,
				nonce: __webpack_nonce__,
			})
		},
	})
}
