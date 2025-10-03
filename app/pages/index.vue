<script setup lang="ts">
import { MapPin, Coffee, Sparkles, Code } from "lucide-vue-next";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import WorkTimeline from "@/components/WorkTimeline.vue";

function calculateAge(dob: string) {
  const today = new Date();
  const birthDate = new Date(dob);

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  // adjust if birthday hasn't occurred yet this year
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
}
</script>

<template>
  <div class="space-y-6 animate-in fade-in-50 duration-500">
    <Card
      class="notebook-shadow bg-card border-2 border-border overflow-hidden"
    >
      <CardContent class="p-8">
        <div
          class="flex flex-col md:flex-row items-center md:items-start gap-8"
        >
          <div class="relative">
            <div
              class="w-40 h-40 rounded-2xl overflow-hidden notebook-shadow border-4 border-border bg-muted transform -rotate-2"
            >
              <img
                src="/pfp.jpg"
                alt="Profile"
                class="w-full h-full object-cover"
              />
            </div>

            <div
              class="absolute -bottom-2 -right-2 bg-chart-1 text-white px-3 py-1 rounded-lg text-sm font-medium transform rotate-3 sticky-note-shadow"
            >
              <Sparkles class="h-4 w-4 inline mr-1" />
              Beschikbaar
            </div>
          </div>

          <div class="flex-1 text-center md:text-left">
            <h1
              class="text-4xl md:text-5xl font-bold text-foreground mb-2 text-balance"
            >
              Jens Zeef
            </h1>
            <p
              class="text-xl text-muted-foreground mb-4 flex items-center justify-center md:justify-start gap-2"
            >
              <Code class="h-5 w-5 text-chart-1" />
              Software Developer
            </p>
            <div
              class="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground mb-6"
            >
              <span class="flex items-center gap-1">
                <MapPin class="h-4 w-4" />
                Eemsdelta, Groningen, Nederland
              </span>
              <span class="flex items-center gap-1">
                <Coffee class="h-4 w-4" />
                Chocomelk liefhebber
              </span>
            </div>
            <p class="text-foreground leading-relaxed text-lg">
              Hi, ik ben Jens! en ik ben {{ calculateAge("2007-05-17") }} jaar
              oud en studeer Software Development aan het Alfa-college. Ik ben
              vooral bezig met backend development, maar houd me ook bezig met
              front-end en game development in mijn vrije tijd. Hier vind je
              mijn projecten, loopbaan, en meer informatie over mijn motivatie.
              Neem gerust contact op als je vragen hebt!
            </p>
          </div>
        </div>
      </CardContent>
    </Card>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div
        class="bg-chart-1/10 border-2 border-chart-1/20 p-6 rounded-lg notebook-shadow transform rotate-1"
      >
        <div class="text-3xl font-bold text-chart-1 mb-1">20+</div>
        <div class="text-sm text-muted-foreground">Projecten voltooid</div>
      </div>
      <div
        class="bg-chart-2/10 border-2 border-chart-2/20 p-6 rounded-lg notebook-shadow transform -rotate-1"
      >
        <div class="text-3xl font-bold text-chart-2 mb-1">5+</div>
        <div class="text-sm text-muted-foreground">Jaren ervaring</div>
      </div>
      <div
        class="bg-chart-3/10 border-2 border-chart-3/20 p-6 rounded-lg notebook-shadow transform rotate-1"
      >
        <div class="text-3xl font-bold text-chart-3 mb-1">242+</div>
        <div class="text-sm text-muted-foreground">Keer gecommit in totaal!</div>
      </div>
    </div>

    <Card class="notebook-shadow bg-card border-2 border-border">
      <CardHeader>
        <CardTitle class="text-2xl font-bold text-balance"
          >Wat ik doe</CardTitle
        >
        <CardDescription class="text-lg text-pretty">
          Ik hou ervan om digitale ervaringen te maken die er mooi uitzien,
          lekker werken en natuurlijk hardstikke veilig zijn!
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <p class="text-foreground leading-relaxed">
          Momenteel ben ik voornamelijk bezig met fullstack development en heb ik
          veel geëxperimenteerd met frameworks zoals Next.js, Nuxt en SvelteKit. 

          <br>
          <br>
          
          Voor een van mijn projecten maak ik gebruik van PayloadCMS om een soort
          custom 'uitbouwsel' te creëren: een systeem met een eigen UI dat
          standalone versies voor klanten kan exporteren. Je kunt het zien als een
          appelboom die zijn appels loslaat; elk project wordt zo een zelfstandig
          product, maar komt uit dezelfde bron.  

          <br >
          <br >

          Naast alle web ontwikkeling poes pas heb ik ook ervaring met low-level
          programmeren zoals in C/C++, een leuk feitje is dan ook dat ik die
          talen langer ken dan JavaScript! In mijn vrije tijd doe ik ook aan
          game development, waarbij ik dan voornamelijk ook C++ kan gebruiken.
          
          <br >
          <br >
        
          Hoewel ik voornamelijk fullstack werk, ligt mijn lichte interesse vooral
          bij de backend. Ik vind het leuk om te werken aan de logica en structuur
          achter systemen, en hoe data efficiënt en veilig kan stromen. Dit sluit
          goed aan bij mijn voorkeur voor logisch nadenken en technische
          uitdagingen.
        </p>

        <WorkTimeline />

        <div
          class=" mt-8 bg-accent/20 border-l-4 border-accent p-4 rounded-r-lg sticky-note-shadow transform rotate-1"
        >
          <p class="text-accent font-medium italic">
            "An idiot admires complexity, a genius admires simplicity" - Terry Davis
          </p>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
