<script setup>
import {
  ArrowDownIcon,
  ArrowDownTrayIcon,
  ArrowRightIcon,
} from "@heroicons/vue/24/outline";

const props = defineProps({
  projects: {
    type: Array,
    default: () => [],
  },
  timeline: {
    type: Array,
    default: () => [],
  },
  stack: {
    type: Array,
    default: () => [],
  },
});

// typewriter greeting: the server renders the full line, the browser retypes it
const greeting = "Hi 👋, I'm Melad Adera";
const letters = Array.from(greeting); // keeps the emoji in one piece
const count = ref(letters.length);
const typed = computed(() => letters.slice(0, count.value).join(""));
const untyped = computed(() => letters.slice(count.value).join(""));

let timer;
onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  count.value = 0;
  timer = setInterval(() => {
    count.value += 1;
    if (count.value >= letters.length) clearInterval(timer);
  }, 80);
});
onBeforeUnmount(() => clearInterval(timer));
</script>
<template>
  <div class="page home">
    <!-- hero -->
    <section class="page-container home-hero">
      <div class="hero-text">
        <div class="hero-avatar-row">
          <img
            src="/profile-pics/home.jpg"
            width="96"
            height="96"
            alt="Melad Adera working at a laptop"
          />
          <p class="now-building">
            <span>Available</span>
            <span>for new projects</span>
          </p>
        </div>
        <p class="eyebrow">
          <span class="sr-only">{{ greeting }}</span>
          <!-- the untyped part stays invisible so the line never changes size -->
          <span aria-hidden="true"
            >{{ typed }}<span class="type-caret"></span
            ><span class="invisible">{{ untyped }}</span></span
          >
        </p>
        <h1>I turn ideas into working web apps.</h1>
        <p class="lead">
          I'm a Software Engineer, and I build complete web solutions, from the
          screen your visitors see to the system behind it. My experience covers
          React, Next.js, TypeScript, Node.js, NestJS and PostgreSQL, and I use
          it to help people and businesses grow online.
        </p>
        <div class="hero-actions">
          <NuxtLink href="/projects" class="btn-primary">
            See my projects <ArrowRightIcon />
          </NuxtLink>
          <a
            href="/resume/Melad_Adera.pdf"
            download="Melad-Adera-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-secondary"
          >
            <ArrowDownTrayIcon /> Download resume
          </a>
        </div>
        <div class="hero-links">
          <a
            href="https://github.com/MeladAdera"
            target="_blank"
            rel="noopener noreferrer"
            >GitHub ↗</a
          >
          <a
            href="https://www.linkedin.com/in/melad-adera-97105a371/"
            target="_blank"
            rel="noopener noreferrer"
            >LinkedIn ↗</a
          >
          <span class="hidden sm:inline">dev.melad.adera@gmail.com</span>
        </div>
        <nav class="hero-jump" aria-label="Jump to">
          <span class="label">Jump to</span>
          <ul>
            <li>
              <a href="#projects">Projects <ArrowDownIcon /></a>
            </li>
            <li>
              <a href="#experience">Experience <ArrowDownIcon /></a>
            </li>
            <li>
              <NuxtLink href="/about">About me <ArrowRightIcon /></NuxtLink>
            </li>
            <li>
              <a href="#contact">Contact <ArrowDownIcon /></a>
            </li>
          </ul>
        </nav>
      </div>
      <div class="hero-photo">
        <img
          src="/profile-pics/home.jpg"
          width="360"
          height="360"
          alt="Melad Adera working at a laptop"
        />
        <p class="now-building">
          <span>Available</span>
          <span>for new projects</span>
        </p>
      </div>
    </section>

    <!-- stack -->
    <section class="home-stack" aria-label="Daily stack">
      <div class="page-container">
        <span class="label">Daily stack</span>
        <ul>
          <li v-for="tech in stack" :key="tech">{{ tech }}</li>
        </ul>
        <NuxtLink href="/about#skills" class="text-link">All skills →</NuxtLink>
      </div>
    </section>

    <!-- projects -->
    <section id="projects" class="page-container home-projects">
      <div class="section-head">
        <h2>Selected projects</h2>
        <NuxtLink href="/projects" class="text-link">All projects →</NuxtLink>
      </div>
      <div class="featured-projects">
        <CardsFeaturedProject
          v-for="project in projects"
          :key="project.title"
          :project="project"
        />
      </div>
    </section>

    <!-- experience -->
    <section id="experience" class="page-container home-experience">
      <div class="intro">
        <h2>Experience</h2>
        <p>Product and client work since 2025, mostly full stack.</p>
      </div>
      <ol>
        <li v-for="career in timeline" :key="career.company">
          <div>
            <h3>{{ career.role }} · {{ career.company }}</h3>
            <p>{{ career.summary }}</p>
            <NuxtLink
              v-if="career.project"
              :href="`/projects/${career.project}`"
              class="text-link"
              >Case study →</NuxtLink
            >
          </div>
          <span class="duration">{{ career.duration }}</span>
        </li>
      </ol>
    </section>
  </div>
</template>
