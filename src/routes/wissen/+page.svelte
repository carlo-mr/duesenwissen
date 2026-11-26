<script lang="ts">
  import Meta from '#lib/components/Meta.svelte';
  import ArticleCard from '#lib/components/ArticleCard.svelte';
  let { data } = $props();
</script>
<Meta title="3D-Druck verstehen" description="Erklärungen und Praxisvergleiche zu Mehrfarbdruck, AMS und Stützen aus der Düsenwissen-Videoproduktion." path="/wissen/" preview={data.preview} />
<section class="shell section-space"><p class="eyebrow">Düsenwissen zum Nachlesen</p><h1 class="page-title">Die Frage hinter<br />der Einstellung.</h1><p class="page-intro">Zusammenhänge, konkrete Vergleiche und das passende Video. Damit aus einer Zahl im Slicer eine verständliche Entscheidung wird.</p><div class="category-links">{#each data.categories as category}<a href={`/themen/${category.id}/`}>{category.title}</a>{/each}</div><div class="article-grid two">{#each data.articles as article}<ArticleCard {article} label={data.categories.find((c) => c.id === article.category)?.title ?? 'Wissen'} />{/each}</div></section>
