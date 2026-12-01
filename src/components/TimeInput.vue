<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { Clock3 } from 'lucide-vue-next';
import { useTaskStore } from '@/stores/taskStore';
import { formatTime, parseDisplayTime } from '@/utils/dateTimeFormat';

const props = defineProps<{ value: string }>();
const emit = defineEmits<{ change: [value: string] }>();
const store = useTaskStore();
const open = ref(false);
const display = computed(() => props.value ? formatTime(new Date(`2000-01-01T${props.value}:00`), store.timeFormat) : '');
const draft = ref(display.value);
watch(display, value => { draft.value = value; });
const hour = computed(() => props.value ? Number(props.value.slice(0, 2)) : 0);
const minute = computed(() => props.value ? Number(props.value.slice(3, 5)) : 0);
const period = computed(() => hour.value < 12 ? 'AM' : 'PM');
const hours = computed(() => Array.from({ length: store.timeFormat === '24h' ? 24 : 12 }, (_, i) => store.timeFormat === '24h' ? i : i + 1));
function choose(h = hour.value, m = minute.value, p = period.value) {
  const actualHour = store.timeFormat === '12h' ? (h % 12) + (p === 'PM' ? 12 : 0) : h;
  emit('change', `${String(actualHour).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
}
function commit() {
  const parsed = parseDisplayTime(draft.value, store.timeFormat);
  if (parsed) emit('change', parsed);
  else draft.value = display.value;
}
function onFocusOut(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) open.value = false;
}
</script>
<template>
  <div class="relative min-w-0 flex-1" @focusout="onFocusOut">
    <div class="flex items-center rounded-md border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800 focus-within:border-blue-500">
      <input v-model="draft" type="text" :placeholder="store.timeFormat === '24h' ? 'HH:mm' : 'hh:mm AM'" :aria-label="`Giờ (${store.timeFormat})`" @blur="commit" @keydown.enter.prevent="commit" class="min-w-0 w-full bg-transparent px-2 py-1.5 text-xs text-slate-700 dark:text-slate-200 outline-none" />
      <button type="button" title="Chọn giờ và phút" aria-label="Chọn giờ và phút" @click="open = !open" class="px-1.5 text-slate-500 hover:text-blue-600"><Clock3 class="h-4 w-4" /></button>
    </div>
    <div v-if="open" class="absolute left-0 top-full z-50 mt-1 flex gap-1 rounded-lg border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-800">
      <select :value="store.timeFormat === '12h' ? hour % 12 || 12 : hour" aria-label="Chọn giờ" @change="choose(Number(($event.target as HTMLSelectElement).value))" class="rounded border border-slate-200 bg-white p-1 text-sm dark:border-slate-700 dark:bg-slate-800"><option v-for="h in hours" :key="h" :value="h">{{ String(h).padStart(2, '0') }}</option></select>
      <span class="self-center">:</span>
      <select :value="minute" aria-label="Chọn phút" @change="choose(undefined, Number(($event.target as HTMLSelectElement).value))" class="rounded border border-slate-200 bg-white p-1 text-sm dark:border-slate-700 dark:bg-slate-800"><option v-for="m in 60" :key="m" :value="m - 1">{{ String(m - 1).padStart(2, '0') }}</option></select>
      <select v-if="store.timeFormat === '12h'" :value="period" aria-label="Chọn buổi" @change="choose(undefined, undefined, ($event.target as HTMLSelectElement).value)" class="rounded border border-slate-200 bg-white p-1 text-sm dark:border-slate-700 dark:bg-slate-800"><option>AM</option><option>PM</option></select>
    </div>
  </div>
</template>
