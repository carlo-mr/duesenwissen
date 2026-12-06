<script lang="ts">
  import Meta from '#lib/components/Meta.svelte';
  import ArticleCard from '#lib/components/ArticleCard.svelte';
  let { data } = $props();
</script>
<Meta title="Projekte zum Nachmachen" description="Konkrete 3D-Druck-Projekte von Düsenwissen: vom Bild zur Lampe, mit Videoanleitung und Original-Modellquellen." path="/projekte/" preview={data.preview || !data.articles.length} />
<section class="shell section-space archive-page"><h1 class="page-title">Projekte</h1><p class="page-intro">Was ich gedruckt habe, wie die Teile zusammenkommen und wo du die Modelle findest.</p><div class="article-list">{#each data.articles as article}<ArticleCard {article} label="Projekt" />{/each}</div></section>
