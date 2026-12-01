<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { CalendarDays } from 'lucide-vue-next';
import { useTaskStore } from '@/stores/taskStore';
import { formatDate, parseDisplayDate } from '@/utils/dateTimeFormat';

const props = defineProps<{ value: string }>();
const emit = defineEmits<{ change: [value: string] }>();
const store = useTaskStore();
const nativeInput = ref<HTMLInputElement | null>(null);
const display = computed(() => props.value ? formatDate(new Date(`${props.value}T12:00:00`), store.dateFormat) : '');
const draft = ref(display.value);
watch(display, value => { draft.value = value; });
function commit() {
  const parsed = draft.value.trim() ? parseDisplayDate(draft.value, store.dateFormat) : '';
  if (parsed !== null) emit('change', parsed);
  else draft.value = display.value;
}
function openPicker() {
  if (nativeInput.value?.showPicker) nativeInput.value.showPicker();
  else nativeInput.value?.click();
}
</script>
<template>
  <div class="relative flex min-w-0 items-center rounded-md border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800 focus-within:border-blue-500">
    <input v-model="draft" type="text" :placeholder="store.dateFormat" :aria-label="`Ngày (${store.dateFormat})`" @blur="commit" @keydown.enter.prevent="commit" class="min-w-0 w-full bg-transparent px-2 py-1.5 text-xs text-slate-700 dark:text-slate-200 outline-none" />
    <button type="button" title="Chọn ngày" aria-label="Chọn ngày" @click="openPicker" class="px-1.5 text-slate-500 hover:text-blue-600"><CalendarDays class="h-4 w-4" /></button>
    <input ref="nativeInput" type="date" :value="value" tabindex="-1" aria-hidden="true" @change="emit('change', ($event.target as HTMLInputElement).value)" class="absolute h-0 w-0 opacity-0 pointer-events-none" />
  </div>
</template>
