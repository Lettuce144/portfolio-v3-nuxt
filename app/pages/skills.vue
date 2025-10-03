<script setup>
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card/";
import { Code, Zap, Palette } from "lucide-vue-next";

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", value: 90 },
      { name: "Vue.js", value: 85 },
      { name: "Svelte", value: 80 },
      { name: "TypeScript", value: 85 },
      { name: "Tailwind CSS", value: 70 },
      { name: "Blazor", value: 65 },
      { name: "CSS/HTML/JS", value: 95 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", value: 85 },
      { name: "NextJS", value: 80 },
      { name: "Nuxt", value: 70 },
      { name: "Laravel", value: 65 },
      { name: "C#", value: 75 },
      { name: "PostgreSQL", value: 80 },
      { name: "Python", value: 70 },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git/Github Desktop", value: 95 },
      { name: "Docker", value: 80 },
      { name: "VSCode/Vim", value: 90 },
      { name: "Figma", value: 70 },
      { name: "Blender", value: 60 },
      { name: "Gimp", value: 75 },
    ],
  },
];
</script>

<template>
  <div class="space-y-6 animate-in fade-in-50 duration-500">
    <h2 class="text-2xl font-bold mb-6 text-balance">Technische skills</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card
        v-for="(skillGroup, index) in skills"
        :key="index"
        class="notebook-shadow bg-card border-2 border-border"
      >
        <CardHeader>
          <CardTitle class="flex items-center gap-2">
            <Code v-if="index === 0" class="h-5 w-5 text-chart-1" />
            <Zap v-else-if="index === 1" class="h-5 w-5 text-chart-2" />
            <Palette v-else-if="index === 2" class="h-5 w-5 text-chart-3" />
            {{ skillGroup.category }}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div class="space-y-2">
            <div
              v-for="skill in skillGroup.items"
              :key="skill.name"
              class="flex items-center justify-between"
            >
              <span class="text-foreground">{{ skill.name }}</span>
              <div class="w-16 h-2 bg-gray-300 rounded-full overflow-hidden">
                <div
                  class="h-full bg-primary rounded-full"
                  :style="{ width: `${skill.value}%` }"
                ></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
