<script setup lang="ts">
import { Briefcase } from "lucide-vue-next";
import { Badge } from "@/components/ui/badge";

const workTimeline = [
  {
    year: "2025-02 - 2025-07",
    role: "Stagair Software ontwikkeling",
    company: "Landstra de Groot Online Media - Appingedam",
    description:
      "Stage gelopen bij een webdesign bedrijf waarbij ik voornamelijk heb gewerkt aan een prototype voor een A.I aangesturde automatisch sociale media post planner in n8n. Ook heb ik kort gewerkt aan een reserverings systeem in ASP.Net (C#) en Ajax.",
    color: "bg-chart-1",
  },
  {
    year: "2023-11 - 2024-08",
    role: "Vulploegmederwerker",
    company: "Plus Buist - Spijk",
    description:
      "Verantwoordelijk geweest voor het aanvullen van diverse artikelgroepen om te zorgen voor een gevulde en ordelijke supermarkt.",
    color: "bg-chart-2",
  },
  {
    year: "2023-09 - 2027-07",
    role: "Software Developer Student",
    company: "Alfa-College Groningen",
    description:
      "MBO-4 Studie gericht voornamelijk op backend development, maar ook met focus op frontend en game development. Inclusief moderne technieken zoals NextJS(React), Nuxt(Vue), PayloadCMS, Laravel en natuurlijk belangrijke dingen zoals versiebeheer en projectmatig werken binnen teams.",
    color: "bg-chart-3",
  },
  {
    year: "2019-09 - 2023-06",
    role: "VMBO-TL",
    company: "Dollard College Woldendorp",
    description: "4 Jarige VMBO-TL opleiding afgerond met een ruim voldoende.",
    color: "bg-chart-4",
  },
];
</script>

<template>
  <div class="mt-8">
    <h3 class="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
      <Briefcase class="h-6 w-6 text-chart-1" />
      Werk tijdlijn
    </h3>

    <div class="space-y-4">
      <div
        v-for="(job, index) in workTimeline"
        :key="index"
        class="relative pl-8 pb-4 border-l-2 border-border last:border-l-0 last:pb-0"
      >
        <!-- Timeline dot -->
        <div
          class="absolute left-0 top-0 w-4 h-4 rounded-full transform -translate-x-[9px] ring-4 ring-background"
          :class="job.color"
        />

        <!-- Timeline content -->
        <div
          class="p-4 rounded-lg notebook-shadow border-2"
          :style="{
            backgroundColor: `color-mix(in srgb, var(--${job.color.replace(
              'bg-',
              ''
            )}) 10%, transparent)`,
          }"
        >
          <div
            class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2"
          >
            <h4 class="font-bold text-foreground">{{ job.role }}</h4>
            <Badge variant="secondary" class="text-xs w-fit">
              {{ job.year }}
            </Badge>
          </div>
          <p class="text-sm font-medium text-muted-foreground mb-1">
            {{ job.company }}
          </p>
          <p class="text-sm text-foreground/80">
            {{ job.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
