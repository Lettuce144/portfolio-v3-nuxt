<script setup lang="ts">
import { ref } from "vue";
import { useRoute } from "vue-router";
import { Button } from "@/components/ui/button";
import { Github, Globe, Linkedin, Mail, Newspaper } from "lucide-vue-next";

// state
// const language = ref("EN");
const theme = ref<"light" | "dark">("light");

// active route
const route = useRoute();

// navigation tabs
const tabs = [
  { id: "/", label: "Over mij", color: "bg-chart-1" },
  { id: "/projects", label: "Projecten", color: "bg-chart-2" },
  { id: "/skills", label: "Skills", color: "bg-chart-3" },
  { id: "/contact", label: "Contact", color: "bg-chart-4" },
];
</script>

<template>
  <header
    class="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border"
  >
    <div class="mx-16 flex flex-row items-end justify-between">
      <!-- Left: Name + socials -->
      <div class="flex flex-col my-3 gap-3">
        <h1 class="text-3xl font-bold text-foreground">Jens Zeef</h1>
        <div class="flex gap-2">
          <NuxtLink to="https://github.com/Lettuce144" target="_blank">
            <Button variant="ghost" size="icon">
              <Github class="h-5 w-5" />
            </Button>
          </NuxtLink>
          <NuxtLink to="/cv.pdf" target="_blank">
            <Button variant="ghost" size="icon">
              <Newspaper class="h-5 w-5" />
            </Button>
          </NuxtLink>
          <NuxtLink
            to="mailto:zeefjens@gmail.com"
            class="btn-ghost h-9 w-9 flex items-center justify-center"
          >
            <Button variant="ghost" size="icon">
              <Mail class="h-5 w-5" />
            </Button>
          </NuxtLink>
        </div>
      </div>

      <!-- Right: Language, theme, and tabs -->
      <div class="flex items-end gap-4">
        <!-- Language Switcher -->
        <!-- <div class="flex gap-1 mb-2">
          <Button
            class="h-9 px-3"
            :class="
              language === 'EN'
                ? 'bg-primary text-white'
                : 'bg-background border-border'
            "
            @click="language = 'EN'"
          >
            <Globe class="h-4 w-4 mr-1" /> EN
          </Button>
          <Button
            class="h-9 px-3"
            :class="
              language === 'ES'
                ? 'bg-primary text-white'
                : 'bg-background border-border'
            "
            @click="language = 'ES'"
          >
            ES
          </Button>
        </div> -->

        <!-- Theme Switcher -->
        <!-- <div class="flex mb-2">
          <button
            class="h-9 px-3 border rounded"
            @click="theme = theme === 'light' ? 'dark' : 'light'"
          >
            <Moon v-if="theme === 'light'" class="h-4 w-4 mr-1" />
            <span v-if="theme === 'light'">Dark</span>
            <Sun v-else class="h-4 w-4 mr-1" />
            <span v-else>Light</span>
          </button>
        </div> -->

        <!-- Nav Links -->
        <nav class="flex gap-1">
          <NuxtLink
            v-for="tab in tabs"
            :key="tab.id"
            :to="tab.id"
            class="px-4 py-2 rounded-t-lg font-medium transition-all duration-200"
            :class="
              route.path === tab.id
                ? tab.color + ' text-white tab-active'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            "
          >
            {{ tab.label }}
          </NuxtLink>
        </nav>
      </div>
    </div>
  </header>
</template>
