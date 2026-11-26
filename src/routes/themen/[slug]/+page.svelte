<script lang="ts">
  import Meta from '#lib/components/Meta.svelte';
  import ArticleCard from '#lib/components/ArticleCard.svelte';
  let { data } = $props();
</script>
<Meta title={data.category.title} description={data.category.description} path={`/themen/${data.category.id}/`} preview={data.preview} />
<section class="shell section-space"><a class="text-link" href="/wissen/">Alle Themen</a><p class="eyebrow topic-eyebrow">Dein Thema</p><h1 class="page-title">{data.category.title}</h1><p class="page-intro">{data.category.description}</p><div class="article-grid two">{#each data.articles as article}<ArticleCard {article} label={data.category.title} />{/each}</div></section>
