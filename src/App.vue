<script setup lang="ts">
  import Navigation from "./components/navigation/Main.vue";
  import Summary from "./components/inbox/Summary.vue";
</script>

<template>
  <main class="flex items-stretch max-h-dvh overflow-hidden bg-white font-light divide-x divide-gray-200">
    <Navigation/>

    <section class="h-full divide-y divide-gray-200 w-96">
      <header class="p-4">
        <h1 class="text-3xl font-medium">Inbox</h1>
      </header>

      <Summary class="bg-indigo-50/75"/>
      <Summary class=""/>
      <Summary class="bg-indigo-50/75"/>
      <Summary class="bg-indigo-50/75"/>
      <Summary class="bg-indigo-50/75"/>
      <Summary class="bg-indigo-50/75"/>
      <Summary class="bg-indigo-50/75"/>
    </section>

    <section>

    </section>
  </main>
</template>