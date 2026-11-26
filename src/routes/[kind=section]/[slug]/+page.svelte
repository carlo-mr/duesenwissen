<script lang="ts">
  import Meta from '#lib/components/Meta.svelte';
  import ArticleCard from '#lib/components/ArticleCard.svelte';
  let { data } = $props();
  let schema = $derived({
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'Article', headline: data.article.title, description: data.article.description, image: data.site.origin + data.article.image, inLanguage: 'de-DE', mainEntityOfPage: data.site.origin + data.article.href, author: { '@type': 'Organization', name: 'Düsenwissen', url: data.site.origin }, ...(data.article.publishedAt ? { datePublished: data.article.publishedAt } : {}), ...(data.article.updatedAt ? { dateModified: data.article.updatedAt } : {}) },
      { '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Start', item: data.site.origin }, { '@type': 'ListItem', position: 2, name: data.article.kind === 'wissen' ? 'Wissen' : 'Projekte', item: data.site.origin + '/' + data.article.kind + '/' }, { '@type': 'ListItem', position: 3, name: data.article.title, item: data.site.origin + data.article.href } ] }
    ]
  });
</script>
<Meta title={data.article.title} description={data.article.description} path={data.article.href} image={data.article.image} preview={data.preview} {schema} />
<article>
  <header class="shell article-header">
    <nav class="breadcrumbs" aria-label="Brotkrumen"><a href="/">Start</a><span>/</span><a href={`/${data.article.kind}/`}>{data.article.kind === 'wissen' ? 'Wissen' : 'Projekte'}</a><span>/</span><a href={`/themen/${data.category.id}/`}>{data.category.title}</a></nav>
    <p class="post-meta"><a href={`/themen/${data.category.id}/`}>{data.category.title}</a><span>{data.article.readingMinutes} Minuten</span></p>
    <h1>{data.article.title}</h1><p class="article-lead">{data.article.answer}</p>
    <div class="article-byline">Düsenwissen{#if data.article.updatedAt}<span>·</span> Aktualisiert am {new Intl.DateTimeFormat('de-DE').format(new Date(data.article.updatedAt))}{/if}</div>
    {#each data.videos as video}{#if video.url && video.publicConfirmed}<p class="article-video-link"><a href={video.url}>Das Video auf YouTube ansehen</a></p>{/if}{/each}
  </header>
  <figure class="shell article-figure"><img src={data.article.image} alt={data.article.imageAlt} width="1200" height="750" /><figcaption>{data.article.imageCaption}</figcaption></figure>
  <div class="shell article-layout">
    <aside class="article-aside" aria-label="In diesem Artikel"><p class="section-label">Inhalt</p><ol>{#each data.article.headings as heading}<li><a href={`#${heading.id}`}>{heading.text}</a></li>{/each}</ol><div class="context-box">{#each data.article.context as context}<div><span>{context.label}</span><p>{context.value}</p></div>{/each}</div></aside>
    <div class="article-main">
      <div class="prose">{@html data.article.html}</div>
      <section class="article-sources" aria-labelledby="quellen"><h2 id="quellen">Video und Quellen</h2><ul>{#each data.article.sources as source}<li><a href={source.url}>{source.title}</a></li>{/each}</ul></section>
      <div class="tag-list" aria-label="Schlagworte">{#each data.article.tags as tag}<span>{tag}</span>{/each}</div>
    </div>
  </div>
</article>
{#if data.related.length}<section class="shell section-space related-posts"><h2 class="section-label">Zum Weiterlesen</h2><div class="article-list">{#each data.related as article}<ArticleCard {article} label="Verwandter Beitrag" />{/each}</div></section>{/if}
