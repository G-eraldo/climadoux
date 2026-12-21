<script setup>
const { enabled, bannerOpen, accept, refuse } = useAnalyticsConsent()
</script>

<template>
  <section v-if="enabled && bannerOpen" class="consent-banner fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface shadow-lift" role="region" aria-labelledby="consent-title">
    <div class="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-2.5 sm:gap-3 sm:py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div class="max-w-3xl">
        <h2 id="consent-title" class="sr-only text-sm font-semibold sm:not-sr-only">Mesure d’audience</h2>
        <p class="text-xs leading-snug sm:mt-1 sm:text-sm text-muted">Avec votre accord, Google Analytics compte les visites et les clics vers Amazon. Choix modifiable dans <NuxtLink to="/confidentialite" class="underline underline-offset-2">Confidentialité</NuxtLink>.</p>
      </div>
      <div class="flex shrink-0 gap-2">
        <button type="button" class="press flex-1 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium sm:min-w-28 sm:flex-none" @click="refuse">Refuser</button>
        <button type="button" class="press flex-1 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium sm:min-w-28 sm:flex-none" @click="accept">Accepter</button>
      </div>
    </div>
  </section>
</template>
