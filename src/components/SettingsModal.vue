<script setup lang="ts">
import { Settings, X } from 'lucide-vue-next';
import { useTaskStore } from '@/stores/taskStore';
import type { DateFormat, TimeFormat } from '@/utils/dateTimeFormat';

const store = useTaskStore();

function changeDateFormat(event: Event) {
  store.setDateFormat((event.target as HTMLSelectElement).value as DateFormat);
}

function changeTimeFormat(event: Event) {
  store.setTimeFormat((event.target as HTMLSelectElement).value as TimeFormat);
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="store.isSettingsModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      @click.self="store.closeSettingsModal"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        class="w-full max-w-sm rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <header class="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <h2 id="settings-title" class="flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            <Settings class="h-4 w-4 text-blue-600 dark:text-blue-400" />
            Cài đặt
          </h2>
          <button type="button" aria-label="Đóng cài đặt" title="Đóng" @click="store.closeSettingsModal" class="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200">
            <X class="h-4 w-4" />
          </button>
        </header>
        <div class="space-y-5 p-5">
          <p class="text-xs text-slate-500 dark:text-slate-400">Tùy chọn hiển thị được lưu trên thiết bị này.</p>
          <label class="block space-y-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
            <span>Định dạng ngày</span>
            <select :value="store.dateFormat" @change="changeDateFormat" class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
              <option value="dd-mm-yyyy">dd-mm-yyyy (01-12-2026)</option>
              <option value="yyyy-mm-dd">yyyy-mm-dd (2026-12-01)</option>
            </select>
          </label>
          <label class="block space-y-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
            <span>Định dạng giờ</span>
            <select :value="store.timeFormat" @change="changeTimeFormat" class="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
              <option value="24h">24 giờ (14:30)</option>
              <option value="12h">12 giờ (02:30 PM)</option>
            </select>
          </label>
        </div>
      </section>
    </div>
  </Teleport>
</template>
