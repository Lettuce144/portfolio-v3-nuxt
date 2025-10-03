<script setup lang="ts">
import { Mail, Github, Linkedin, Newspaper } from "lucide-vue-next";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Form state
const formData = ref({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const handleSubmit = (e: Event) => {
  e.preventDefault();

  const email = "zeefjens@gmail.com";
  const subject = encodeURIComponent(formData.value.subject);
  const body = encodeURIComponent(
    `Name: ${formData.value.name}\nEmail: ${formData.value.email}\n\n${formData.value.message}`
  );

  // Use window.location.href to trigger mail client
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
};
</script>

<template>
  <div class="space-y-6 animate-in fade-in-50 duration-500">
    <Card
      class="notebook-shadow bg-card border-2 border-border max-w-2xl mx-auto"
    >
      <CardHeader class="text-center">
        <CardTitle class="text-2xl font-bold text-balance">
          Laten we samenwerken
        </CardTitle>
        <CardDescription class="text-lg text-pretty">
          Klaar om je ideeën tot leven te brengen? Neem contact op!
        </CardDescription>
      </CardHeader>

      <CardContent class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="mailto:zeefjens@gmail.com" target="_blank" class="flex">
            <Button variant="outline" class="h-16 flex-col gap-2 w-full">
              <Mail class="h-5 w-5" />
              <span class="text-sm">E-mail</span>
            </Button>
          </a>

          <a href="https://github.com/Lettuce144" target="_blank" class="flex">
            <Button variant="outline" class="h-16 flex-col gap-2 w-full">
              <Github class="h-5 w-5" />
              <span class="text-sm">GitHub</span>
            </Button>
          </a>

          <a href="/cv.pdf" target="_blank" class="flex">
            <Button variant="outline" class="h-16 flex-col gap-2 w-full">
              <Newspaper class="h-5 w-5" />
              <span class="text-sm">CV</span>
            </Button>
          </a>
        </div>

        <div class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-2">
              <label for="name" class="text-sm font-medium text-foreground"
                >Naam</label
              >
              <input
                v-model="formData.name"
                type="text"
                id="name"
                name="name"
                required
                class="w-full px-4 py-2 rounded-lg border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder="Jouw naam"
              />
            </div>

            <div class="space-y-2">
              <label for="email" class="text-sm font-medium text-foreground"
                >E-mail</label
              >
              <input
                v-model="formData.email"
                type="email"
                id="email"
                name="email"
                required
                class="w-full px-4 py-2 rounded-lg border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder="jouw@email.com"
              />
            </div>
          </div>

          <div class="space-y-2">
            <label for="subject" class="text-sm font-medium text-foreground"
              >Onderwerp</label
            >
            <input
              v-model="formData.subject"
              type="text"
              id="subject"
              name="subject"
              required
              class="w-full px-4 py-2 rounded-lg border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors"
              placeholder="Waar gaat dit over?"
            />
          </div>

          <div class="space-y-2">
            <label for="message" class="text-sm font-medium text-foreground"
              >Bericht</label
            >
            <textarea
              v-model="formData.message"
              id="message"
              name="message"
              required
              rows="6"
              class="w-full px-4 py-2 rounded-lg border-2 border-border bg-background text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
              placeholder="Vertel me over je project..."
            />
          </div>

          <!-- Send Email Button -->
          <Button class="w-full" size="lg" @click="handleSubmit">
            <Send class="h-4 w-4 mr-2" />
            Verstuur bericht
          </Button>
        </div>

        <div
          class="bg-primary/10 border-2 border-primary/20 p-4 rounded-lg sticky-note-shadow transform -rotate-1"
        >
          <p class="text-center text-primary font-medium">
            <Sparkles class="h-4 w-4 inline mr-1" />
            Open voor fulltime functies en altijd beschikbaar voor nieuwe kansen.
          </p>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
