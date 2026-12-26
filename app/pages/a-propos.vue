<script setup>
import { site, publisherLd } from '#shared/data/site.js'
</script>
<template>
  <SimplePage title="À propos : l&#x27;air d&#x27;une pièce, pas un catalogue de plus" meta-title="À propos : l&#x27;air d&#x27;une pièce" updated-at="2026-12-26" path="/a-propos" :json-ld="[{ '@type': 'AboutPage', name: `À propos de ${site.name}`, url: `https://${site.domain}/a-propos`, mainEntity: { '@type': 'Person', name: site.publisher.name, url: `https://${site.domain}/a-propos` }, publisher: publisherLd }]" description="Le Climat Idéal est édité par Gérald François. Quatre rubriques, des fiches documentées et datées, des guides par pièce, et aucune promesse de test.">
    <p>Le Climat Idéal est édité par Gérald François, développeur web indépendant. Le site traite une question étroite : comment chauffer, humidifier ou purifier <strong>une pièce</strong> sans acheter un appareil surdimensionné, bruyant ou impossible à entretenir.</p>
    <p><strong>Transparence :</strong> le site est financé par des liens partenaires Amazon. En tant que Partenaire Amazon, Le Climat Idéal réalise un bénéfice sur les achats remplissant les conditions requises. Les pages concernées le signalent avant le premier bouton.</p>
    <h2>Pourquoi ce site</h2>
    <p>Les fiches marchandes répondent à « combien de watts » et rarement à « est-ce que ça conviendra à cette pièce ». Entre un soufflant de 2 000 W et un bain d'huile de 2 500 W, la différence qui compte n'est pas la puissance : c'est le bruit au coucher, l'inertie, la place au sol, le filtre à racheter, l'eau à changer.</p>
    <p>Le site existe pour remettre ces critères dans le bon ordre, par pièce et par usage. Les règles de sélection sont détaillées dans la <NuxtLink to="/methode">méthode</NuxtLink>, le financement sur la page <NuxtLink to="/affiliation">Affiliation</NuxtLink>.</p>
    <h2>Ce que contient le site</h2>
    <ul>
      <li><strong>Quatre rubriques</strong> : chauffages d'appoint, humidificateurs, déshumidificateurs, purificateurs d'air.</li>
      <li><strong>Vingt-trois fiches documentaires</strong>, construites à partir des caractéristiques publiées, avec la source et la date de vérification.</li>
      <li><strong>Onze guides</strong> qui traitent une décision réelle : dimensionner un chauffage, calculer une consommation, lire un CADR, choisir un taux d'humidité, entretenir un humidificateur.</li>
    </ul>
    <p>Aucune de ces pages ne prétend avoir testé l'appareil. La mention « non testé » figure sur les fiches, et les valeurs sont attribuées à leur source.</p>
    <h2>Ce que le site ne fait pas</h2>
    <p>Aucun fabricant ne paie pour y figurer ni ne fournit d'appareil en échange d'une fiche, et aucune fiche n'est relue par la marque avant publication. Le financement vient des liens partenaires signalés.</p>
    <p>Il n'attribue pas de note chiffrée sans protocole. Il n'affiche pas de prix, qui change trop vite pour être honnête. Il ne donne pas de conseil médical : pour une pathologie respiratoire ou un nourrisson, l'avis d'un professionnel de santé passe avant une fiche produit.</p>
    <h2>Une erreur, une référence douteuse ?</h2>
    <p>La <NuxtLink to="/contact">page Contact</NuxtLink> est le canal prévu. Une correction est datée sur la page modifiée, y compris quand elle porte sur une valeur constructeur qui a changé.</p>
    <p>La personne qui écrit la fiche est aussi celle qui vérifie la source et la date. Quand une valeur n'est pas publiée par le fabricant, elle reste vide : c'est écrit sur la fiche, pas corrigé en silence.</p>
    <p><em>Dernière révision : 26 décembre 2026.</em></p>
  </SimplePage>
</template>
