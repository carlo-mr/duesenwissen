<script lang="ts">
  import Meta from '#lib/components/Meta.svelte';
  import ArticleCard from '#lib/components/ArticleCard.svelte';
  let { data } = $props();
</script>
<Meta title="3D-Druck verstehen" description="Erklärungen und Praxisvergleiche zu Mehrfarbdruck, AMS und Stützen aus der Düsenwissen-Videoproduktion." path="/wissen/" preview={data.preview} />
<section class="shell section-space archive-page"><h1 class="page-title">Wissen</h1><p class="page-intro">Was die Einstellungen im Slicer verändern und was bei meinen Druckversuchen herausgekommen ist.</p><nav class="category-links" aria-label="Themen">{#each data.categories as category}<a href={`/themen/${category.id}/`}>{category.title}</a>{/each}</nav><div class="article-list">{#each data.articles as article}<ArticleCard {article} label={data.categories.find((c) => c.id === article.category)?.title ?? 'Wissen'} />{/each}</div></section>
