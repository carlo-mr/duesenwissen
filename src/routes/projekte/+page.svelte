<script lang="ts">
  import Meta from '#lib/components/Meta.svelte';
  import ArticleCard from '#lib/components/ArticleCard.svelte';
  let { data } = $props();
</script>
<Meta title="Projekte zum Nachmachen" description="Konkrete 3D-Druck-Projekte von Düsenwissen: vom Bild zur Lampe, mit Videoanleitung und Original-Modellquellen." path="/projekte/" preview={data.preview} />
<section class="shell section-space"><p class="eyebrow">Vom Einfall zum Druckteil</p><h1 class="page-title">Etwas selber<br /><span>möglich machen.</span></h1><p class="page-intro">Ein konkretes Projekt, verständlich erklärt. Hier beginnt der Weg zum Nachmachen – im Video siehst du die einzelnen Schritte.</p><div class="article-grid two">{#each data.articles as article}<ArticleCard {article} label="Projekt" />{/each}</div></section>
