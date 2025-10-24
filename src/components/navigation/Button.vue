<template>
  <button class="block w-full text-left group" :class="{'text-gray-600 hover:text-black cursor-pointer hover:bg-indigo-50/50': !active}">
    <div class="rounded-full w-[3px] h-5 -ml-[2px]" :class="{'bg-indigo-500': active, 'group-hover:bg-neutral-600': !active}"></div>
    <slot/>
  </button>
</template>

<script setup lang="ts">
  defineProps<{active: boolean}>();
</script>