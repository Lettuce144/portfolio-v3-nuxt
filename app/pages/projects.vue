<script setup lang="ts">
import { ExternalLink } from "lucide-vue-next";
import { ref, computed, onMounted } from "vue";
import Badge from "~/components/ui/badge/Badge.vue";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";

const activeFilter = ref("all");
const projects = ref<any[]>([]); // will hold repos from GitHub

const filterCategories = [
  { id: "all", label: "Alle projecten", color: "bg-chart-1" },
  { id: "frontend", label: "Frontend", color: "bg-chart-2" },
  { id: "backend", label: "Backend", color: "bg-chart-3" },
  { id: "fullstack", label: "Fullstack", color: "bg-chart-4" },
  { id: "games", label: "Games", color: "bg-chart-5" },
  { id: "misc", label: "Misc", color: "bg-chart-6" },
];

// fetch repos from GitHub (client-side)
onMounted(async () => {
  try {
    const res = await fetch("https://api.github.com/users/Lettuce144/repos");
    const data = await res.json();

    // only repos tagged for your portfolio
    projects.value = data.filter((repo: any) =>
      repo.topics?.includes("portfolio")
    );
  } catch (err) {
    console.error("Failed to fetch repos", err);
  }
});

// filtering logic
const filteredProjects = computed(() => {
  if (activeFilter.value === "all") return projects.value;

  switch (activeFilter.value) {
    case "frontend":
      return projects.value.filter((r) => r.topics?.includes('frontend'));
    case "backend":
      return projects.value.filter((r) => r.topics?.includes("backend"));
    case "fullstack":
      return projects.value.filter((r) =>
        ["backend", "fullstack"].some((t) => r.topics?.includes(t))
      );
    case "games":
      return projects.value.filter((r) => 
      ["games", "game-engine"].some((t) => r.topics?.includes(t))
    );
    case "misc":
      return projects.value.filter((r) => r.topics?.includes("misc"));
    default:
      return projects.value;
  }
});
</script>

<template>
  <main class="container mx-auto px-4 py-8">
    <h2 class="text-2xl font-bold mb-6">Uitgelichte projecten</h2>

    <!-- Filter Buttons -->
    <div class="flex flex-wrap gap-2 mb-6">
      <button
        v-for="filter in filterCategories"
        :key="filter.id"
        @click="activeFilter = filter.id"
        class="px-4 py-2 rounded-lg font-medium border-2 transition-all duration-200"
        :class="
          activeFilter === filter.id
            ? filter.color +
              ' text-white border-transparent sticky-note-shadow transform -rotate-1'
            : 'bg-muted text-muted-foreground border-border hover:border-border/80 hover:bg-muted/80'
        "
      >
        {{ filter.label }}
      </button>
    </div>

    <!-- Project Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card
        v-for="(project, index) in filteredProjects"
        :key="index"
        class="notebook-shadow bg-card border-2 border-border hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
      >
        <a
          :href="project.html_url"
          target="_blank"
          rel="noopener"
          class="absolute top-3 right-3 text-muted-foreground hover:text-primary transition-colors"
        >
          <ExternalLink class="w-5 h-5" />
        </a>

        <CardHeader>
          <CardTitle class="flex items-center justify-between text-balance">
            {{ project.name }}
          </CardTitle>
          <CardDescription class="text-pretty">
            {{ project.description }}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex flex-wrap gap-2">
            <Badge variant="secondary" v-if="project.language">
              {{ project.language }}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  </main>
</template>
