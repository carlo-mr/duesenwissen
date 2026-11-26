<script lang="ts">
  import type { Article } from '#lib/server/content.ts';
  let { article, label }: { article: Article; label: string } = $props();
</script>

<article class="article-entry">
  <a class="entry-photo" href={article.href} tabindex="-1" aria-hidden="true"><img src={article.image} alt="" width="480" height="320" loading="lazy" /></a>
  <div class="entry-copy"><p class="post-meta"><span>{label}</span><span>{article.readingMinutes} Minuten</span></p><h3><a href={article.href}>{article.title}</a></h3><p>{article.description}</p></div>
</article>
