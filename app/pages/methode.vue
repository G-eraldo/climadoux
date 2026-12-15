<script setup>
import { categories } from '#shared/data/site.js'
import { products } from '#shared/data/products.js'
// Dates lues sur les fiches : le tableau suit les revérifications sans retouche manuelle.
// UTC : checkedAt est une date civile, elle doit rester la même quel que soit le fuseau.
const fmt = d => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const checks = categories.map(c => {
  const list = products.filter(p => p.category === c.key)
  const counts = {}
  for (const p of list) counts[p.checkedAt] = (counts[p.checkedAt] || 0) + 1
  const main = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0]
  const others = list.filter(p => p.checkedAt !== main).map(p => `${p.name} (${fmt(p.checkedAt)})`)
  return { label: c.label, count: list.length, date: fmt(main) + (others.length ? `, sauf ${others.join(', ')}` : '') }
})
</script>
<template>
  <SimplePage title="Notre méthode : la pièce d&#x27;abord, l&#x27;appareil ensuite" meta-title="Notre méthode : la pièce d&#x27;abord" updated-at="2026-12-15" path="/methode" description="Comment Le Climat Idéal choisit et documente un chauffage d&#x27;appoint, un humidificateur ou un purificateur : pièce mesurée, chiffres datés, limites écrites.">
    <p>Un appareil de confort ne se choisit pas comme un téléphone : il est installé dans une pièce précise, pour un problème précis, et il y reste des années. Le Climat Idéal part donc de la pièce — volume, humidité, bruit de fond, occupants — avant de regarder ce que les fabricants proposent.</p>
    <p><strong>Transparence :</strong> ce site est financé par des liens partenaires Amazon. En tant que Partenaire Amazon, Le Climat Idéal réalise un bénéfice sur les achats remplissant les conditions requises. Les pages qui contiennent un lien marchand le signalent avant le premier bouton. Le détail du financement est sur la page <NuxtLink to="/affiliation">Affiliation</NuxtLink>.</p>
    <h2>1. Décrire la pièce avant de comparer</h2>
    <p>Une chambre de 12 m² et un séjour de 30 m² ne posent pas la même question. Nous demandons donc, pour chaque guide : la surface et la hauteur sous plafond, l'usage (ponctuel le matin, continu la nuit), le nombre d'occupants, et surtout ce qui se mesure — un taux d'humidité relevé avec un hygromètre, un bruit de fond ressenti, une facture d'électricité existante.</p>
    <p>Sans ces éléments, la comparaison se réduit à un classement de puissances, ce qui ne dit rien du confort obtenu.</p>
    <h2>2. Un problème, un appareil</h2>
    <p>Chauffer, humidifier et purifier sont trois métiers différents. Un appareil qui promet les trois en fait généralement un mal : le soufflant qui chauffe assèche l'air, l'humidificateur ne filtre pas, le purificateur ne chauffe pas. Nous comparons donc uniquement à l'intérieur d'une famille, et nous écrivons quand un besoin relève d'un autre appareil — ou d'aucun.</p>
    <h2>3. Des chiffres, mais avec leur condition de mesure</h2>
    <p>Une puissance en watts, un débit en mL/h, un CADR en m³/h, un niveau sonore en dB(A) : chacun de ces chiffres n'a de sens qu'avec la façon dont il a été obtenu. Un bruit annoncé à 29 dB(A) est souvent mesuré au régime le plus bas, à une distance précise. Un CADR ne dit rien de l'efficacité sur les odeurs.</p>
    <p>Nous reprenons la valeur du fabricant, nous indiquons la source et la date de vérification, et nous signalons dans le texte quand la condition de mesure n'est pas publiée. Une donnée absente reste absente : nous ne la complétons pas par une estimation.</p>
    <h2>4. Le coût complet, pas le prix d'achat</h2>
    <p>Un appareil de confort coûte aussi en électricité et en consommables : filtre HEPA, cartouche de déminéralisation, eau distillée pour un humidificateur à ultrasons, résistance qui s'entartre. Nous calculons le coût d'usage quand les données le permettent (puissance × durée × prix du kWh) et nous listons les consommables avant l'achat, pas après.</p>
    <h2>5. Ce qu'une fiche constructeur ne dit pas</h2>
    <p>Trois angles morts reviennent : la surface annoncée, presque toujours optimiste pour une pièce mal isolée ; le bruit à puissance maximale, rarement publié ; la disponibilité des pièces et des filtres dans le temps. Nous les traitons comme des limites, dans une rubrique dédiée de chaque fiche.</p>
    <h2>6. Ce que nous ne publions pas</h2>
    <p>Pas de test que personne n'a réalisé, pas de note chiffrée sans protocole, pas de prix figé — il change trop souvent pour être affiché honnêtement. Pas de conseil médical non plus : pour l'asthme, une allergie ou un nourrisson, un professionnel de santé prime sur une fiche produit.</p>
    <h2>7. Corrections et mise à jour</h2>
    <p>Une référence commerciale change, un filtre disparaît du catalogue, une valeur constructeur est corrigée. Chaque correction est datée sur la page concernée et signalée par le même canal que le reste : la <NuxtLink to="/contact">page Contact</NuxtLink>. Un modèle retiré de la vente est signalé comme tel plutôt que laissé en ligne comme s'il était disponible.</p>
    <h2>Dernières vérifications</h2>
    <div class="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <table class="w-full min-w-[30rem] border-separate border-spacing-0 overflow-hidden rounded-2xl bg-surface text-left text-[0.92rem] shadow-card">
        <thead><tr><th v-for="h in ['Rubrique', 'Fiches', 'Dernière vérification']" :key="h" scope="col" class="border-b border-line bg-ink/[0.03] px-4 py-3 font-semibold">{{ h }}</th></tr></thead>
        <tbody><tr v-for="c in checks" :key="c.label" class="[&:last-child>td]:border-0"><td class="border-b border-line px-4 py-3 font-medium">{{ c.label }}</td><td class="border-b border-line px-4 py-3">{{ c.count }}</td><td class="border-b border-line px-4 py-3">{{ c.date }}</td></tr></tbody>
      </table>
    </div>
    <p>Ces dates sont celles de la vérification des caractéristiques sur la page du fabricant ou du marchand. Elles ne valent pas mesure : aucun appareil n'a été testé.</p>
    <p><em>Méthode applicable aux quatre rubriques du site : chauffages d'appoint, humidificateurs, déshumidificateurs, purificateurs d'air. Dernière révision : 15 décembre 2026.</em></p>
  </SimplePage>
</template>
