<script setup lang="ts">
import { Plus, X } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useWorkspace } from '@/composables/useWorkspace'

const { courses, activeId, addCourse, closeCourse } = useWorkspace()
</script>

<template>
  <div class="flex items-end gap-2">
    <Tabs v-model="activeId" class="min-w-0">
      <TabsList
        class="h-auto flex-wrap justify-start gap-1 rounded-none bg-transparent p-0"
        aria-label="Mata kuliah"
      >
        <div v-for="course in courses" :key="course.id" class="group relative">
          <TabsTrigger
            :value="course.id"
            class="bg-muted/70 data-[state=active]:border-t-tab-accent data-[state=active]:border-t-[3px] data-[state=active]:bg-card data-[state=active]:border-border data-[state=active]:text-foreground text-muted-foreground h-9 max-w-48 justify-start rounded-b-none rounded-t-lg border-b-0 pr-8 pl-3 data-[state=active]:shadow-none"
          >
            <span class="truncate">{{ course.name || 'Tanpa nama' }}</span>
          </TabsTrigger>
          <button
            type="button"
            class="text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-ring/50 absolute top-1/2 right-1.5 grid size-5 -translate-y-1/2 place-items-center rounded-sm focus-visible:ring-2 focus-visible:outline-none"
            :aria-label="`Tutup ${course.name || 'tab'}`"
            @click="closeCourse(course.id)"
          >
            <X class="size-3.5" />
          </button>
        </div>
      </TabsList>
    </Tabs>
    <Button variant="ghost" size="icon-sm" aria-label="Tambah mata kuliah" @click="addCourse">
      <Plus />
    </Button>
  </div>
</template>
