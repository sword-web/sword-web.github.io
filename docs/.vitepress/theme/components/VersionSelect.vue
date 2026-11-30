<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue"
import { useRoute, useRouter } from "vitepress"

type Version = {
	value: string
	label: string
	disabled?: boolean
}

const versions: Version[] = [
	{ value: "0.7", label: "0.7" },
	{ value: "0.6", label: "0.6" },
	{ value: "dev", label: "dev (next)" },
]

const route = useRoute()
const router = useRouter()

const open = ref(false)
const root = ref<HTMLElement | null>(null)

const stable = versions[0].value

const current = computed(() => {
	const segments = route.path.split("/").filter(Boolean)
	const candidate = segments[1]?.replace(/\.html$/, "") ?? ""
	return versions.some((version) => version.value === candidate) ? candidate : stable
})

const currentLocale = computed(() => (route.path.startsWith("/es/") ? "es" : "en"))

const currentLabel = computed(
	() => versions.find((version) => version.value === current.value)?.label ?? current.value,
)

function choose(version: Version) {
	open.value = false
	if (version.disabled || version.value === current.value) return
	router.go(`/${currentLocale.value}/${version.value}/`)
}

function onDocumentClick(event: MouseEvent) {
	if (root.value && !root.value.contains(event.target as Node)) open.value = false
}

onMounted(() => document.addEventListener("click", onDocumentClick))
onBeforeUnmount(() => document.removeEventListener("click", onDocumentClick))
</script>

<template>
	<div ref="root" class="version-select" @keydown.esc="open = false">
		<button
			type="button"
			class="version-select__trigger"
			aria-haspopup="listbox"
			:aria-expanded="open"
			aria-label="Documentation version"
			@click="open = !open"
		>
			{{ currentLabel }}
			<span class="vpi-chevron-down version-select__chevron" />
		</button>

		<div v-if="open" class="version-select__menu" role="listbox" aria-label="Documentation version">
			<button
				v-for="version in versions"
				:key="version.value"
				type="button"
				class="version-select__option"
				:class="{ 'is-active': version.value === current }"
				role="option"
				:aria-selected="version.value === current"
				:disabled="version.disabled"
				@click="choose(version)"
			>
				{{ version.label }}
			</button>
		</div>
	</div>
</template>

<style scoped>
.version-select {
	position: relative;
	display: inline-flex;
	align-items: center;
	height: var(--vp-nav-height);
}

.version-select__trigger {
	display: flex;
	align-items: center;
	gap: 4px;
	height: var(--vp-nav-height);
	padding: 0 12px;
	border: none;
	background: transparent;
	color: var(--vp-c-text-1);
	font-size: 14px;
	font-weight: 500;
	line-height: var(--vp-nav-height);
	cursor: pointer;
	transition: color 0.25s;
}

.version-select__trigger:hover,
.version-select__trigger[aria-expanded="true"] {
	color: var(--vp-c-text-2);
}

.version-select__trigger:focus-visible {
	outline: 2px solid var(--vp-c-brand-1);
	outline-offset: 2px;
	border-radius: var(--sw-radius-sm);
}

.version-select__chevron {
	font-size: 14px;
	transition: transform 0.25s;
}

.version-select__trigger[aria-expanded="true"] .version-select__chevron {
	transform: rotate(180deg);
}

.version-select__menu {
	position: absolute;
	top: calc(var(--vp-nav-height) / 2 + 20px);
	right: 0;
	z-index: 1;
	min-width: 128px;
	padding: 12px;
	border: 1px solid var(--vp-c-divider);
	border-radius: var(--sw-radius-md);
	background: var(--vp-c-bg-elv);
	box-shadow: var(--vp-shadow-3);
}

.version-select__option {
	display: block;
	width: 100%;
	padding: 0 12px;
	border: none;
	border-radius: 6px;
	background: transparent;
	color: var(--vp-c-text-1);
	font-size: 14px;
	font-weight: 500;
	line-height: 32px;
	text-align: left;
	white-space: nowrap;
	cursor: pointer;
	transition:
		background-color 0.25s,
		color 0.25s;
}

.version-select__option:hover:not(:disabled),
.version-select__option:focus-visible {
	background-color: var(--vp-c-default-soft);
	color: var(--vp-c-brand-1);
}

.version-select__option:focus-visible {
	outline-offset: -2px;
	border-radius: 6px;
}

.version-select__option.is-active {
	color: var(--vp-c-brand-1);
}

.version-select__option:disabled {
	cursor: not-allowed;
	opacity: 0.45;
}
</style>
