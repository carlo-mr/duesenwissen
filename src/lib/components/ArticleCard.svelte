<script lang="ts">
  import type { Article } from '#lib/server/content.ts';
  let { article, label }: { article: Article; label: string } = $props();
</script>

<article class="article-card">
  <a class="card-image" href={article.href} tabindex="-1" aria-hidden="true"><img src={article.image} alt="" width="800" height="500" loading="lazy" /></a>
  <div class="card-copy"><p class="eyebrow">{label} <span class="reading-time">{article.readingMinutes} Min.</span></p><h3><a href={article.href}>{article.title}</a></h3><p>{article.description}</p><a class="text-link" href={article.href}>Artikel lesen</a></div>
</article>
