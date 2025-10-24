<template>
  <nav class="w-full max-w-60 shrink-0" role="navigation">
    <div class="p-6 py-4 border-b border-gray-200">
      <img src="/assets/img/logo.png" alt="" class="h-6">
    </div>
    <Navigation.List class="p-6">
      <Navigation.Item>
        <Navigation.Header>
          <Icons.Inbox class="size-4 stroke-1.5"/>
          <span>Inbox</span>
        </Navigation.Header>
        <Navigation.List class="mx-2 border-l border-neutral-300 py-1 space-y-1">
          <Navigation.Item>
            <Navigation.Button :active="true" class="text-sm flex items-center -mx-2 p-2 py-1 bg-indigo-100/50 rounded">
              <div class="px-4 grow">All messages</div>
            </Navigation.Button>
          </Navigation.Item>
          <Navigation.Item>
            <Navigation.Button :active="false" class="text-sm flex items-center -mx-2 p-2 py-1 rounded">
              <span class="grow px-4">Unread</span>
              <Badge class="bg-indigo-500 size-4 rounded-full text-white flex items-center justify-center text-2xs leading-0 tracking-tight">
                5
              </Badge>
            </Navigation.Button>
          </Navigation.Item>
          <Navigation.Item>
            <Navigation.Button :active="false" class="text-sm flex items-center -mx-2 p-2 py-1 rounded">
              <span class="grow px-4">Screened</span>
              <Badge class="bg-indigo-500 size-4 rounded-full text-white flex items-center justify-center text-2xs leading-0 tracking-tight">
                3
              </Badge>
            </Navigation.Button>
          </Navigation.Item>
          <Navigation.Item>
            <Navigation.Button :active="false" class="text-sm flex items-center -mx-2 p-2 py-1 rounded">
              <span class="grow px-4">Read later</span>
              <Badge class="bg-indigo-500 size-4 rounded-full text-white flex items-center justify-center text-2xs leading-0 tracking-tight">
                11
              </Badge>
            </Navigation.Button>
          </Navigation.Item>
        </Navigation.List>
      </Navigation.Item>
      <Navigation.Item>
        <Navigation.Header>
          <Icons.Send class="size-4 stroke-1.5"/>
          <span>Sent</span>
        </Navigation.Header>
      </Navigation.Item>
      <Navigation.Item>
        <Navigation.Header>
          <Icons.Edit class="size-4 stroke-1.5"/>
          <span>Drafts</span>
        </Navigation.Header>
      </Navigation.Item>
      <Navigation.Item>
        <Navigation.Header>
          <Icons.Archive class="size-4 stroke-1.5"/>
          <span>Archived</span>
        </Navigation.Header>
      </Navigation.Item>
      <Navigation.Item>
        <Navigation.Header>
          <Icons.Warning class="size-4 stroke-1.5"/>
          <span>Spam</span>
        </Navigation.Header>
      </Navigation.Item>
      <Navigation.Item>
        <Navigation.Header>
          <Icons.Trash class="size-4 stroke-1.5"/>
          <span>Trash</span>
        </Navigation.Header>
      </Navigation.Item>
    </Navigation.List>

    <Navigation.List class="px-6 space-y-2">
      <Navigation.Item class="border-t border-gray-200 py-4">
        <Navigation.Header class="uppercase text-xs">
          Labels
        </Navigation.Header>
      </Navigation.Item>
      <Navigation.Item class="flex items-center text-neutral-600 text-sm space-x-4">
        <span class="rounded bg-yellow-500 size-3"></span>
        <span>Work</span>
        <span class="ml-auto text-2xs text-neutral-500">15</span>
      </Navigation.Item>
      <Navigation.Item class="flex items-center text-neutral-600 text-sm space-x-4">
        <span class="rounded bg-cyan-500 size-3"></span>
        <span>Personal</span>
        <span class="ml-auto text-2xs text-neutral-500">255</span>
      </Navigation.Item>
    </Navigation.List>
  </nav>
</template>

<script setup lang="ts">
import {Badge} from "../ui";
import * as Icons from "../icons";
import * as Navigation from "./";
</script>