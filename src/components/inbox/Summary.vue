<template>
  <article class="p-4 flex space-x-3">
    <div class="w-12 shrink-0">
      <img src="https://picsum.photos/40" alt="Luke's profile photo" class="rounded-full">
    </div>
    <div class="space-y-1">
      <div class="flex justify-between">
        <address class="text-sm not-italic">
          Luke Johnson
        </address>
        <!-- date sent/received + attachments icon -->
        <div class="flex items-center space-x-1">
          <Attachment class="size-4"/>
          <span>35 mins ago</span>
        </div>
      </div>
      <h3 class="font-medium text-base">I have something for you</h3>
      <p class="line-clamp-2">
        Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata
      </p>
    </div>
  </article>
</template>

<script setup lang="ts">

import Attachment from "../icons/Attachment.vue";
</script>