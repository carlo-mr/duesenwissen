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
    <p class="eyebrow">{data.category.title} <span class="reading-time">{data.article.readingMinutes} Minuten Lesezeit</span></p>
    <h1>{data.article.title}</h1><p class="article-lead">{data.article.answer}</p>
    <div class="article-byline">Von Düsenwissen <span>·</span> Aus der Videoproduktion{#if data.article.updatedAt}<span>·</span> Aktualisiert am {new Intl.DateTimeFormat('de-DE').format(new Date(data.article.updatedAt))}{/if}</div>
  </header>
  <figure class="shell article-figure"><img src={data.article.image} alt={data.article.imageAlt} width="1200" height="750" /><figcaption>{data.article.imageCaption}</figcaption></figure>
  <div class="shell article-layout">
    <aside class="article-aside" aria-label="In diesem Artikel"><p class="eyebrow">In diesem Artikel</p><ol>{#each data.article.headings as heading}<li><a href={`#${heading.id}`}>{heading.text}</a></li>{/each}</ol><div class="context-box">{#each data.article.context as context}<div><span>{context.label}</span><p>{context.value}</p></div>{/each}</div></aside>
    <div class="article-main">
      {#each data.videos as video}{#if video.url && video.publicConfirmed}<div class="video-callout"><span class="video-play" aria-hidden="true">▶</span><div><p class="eyebrow">Das passende Video</p><h2>{video.title}</h2><a class="text-link" href={video.url}>Auf YouTube ansehen</a></div></div>{/if}{/each}
      <div class="prose">{@html data.article.html}</div>
      <section class="article-sources" aria-labelledby="quellen"><p class="eyebrow">Nachlesen & Nachmachen</p><h2 id="quellen">Video und Quellen</h2><ul>{#each data.article.sources as source}<li><a href={source.url}>{source.title}</a></li>{/each}</ul></section>
      <div class="article-follow"><h2>Lieber sehen, wie’s geht?</h2><p>Auf YouTube findest du die Düsenwissen-Videos. Weitere Projekte und kurze Einblicke gibt es auf Instagram.</p><div class="hero-actions"><a class="button primary" href={data.videos.find((v) => v.publicConfirmed)?.url ?? data.site.youtube}>Auf YouTube ansehen</a><a class="button secondary" href={data.site.instagram}>Instagram entdecken</a></div></div>
      <div class="tag-list" aria-label="Schlagworte">{#each data.article.tags as tag}<span>{tag}</span>{/each}</div>
    </div>
  </div>
</article>
{#if data.related.length}<section class="shell section-space"><div class="section-heading"><div><p class="eyebrow">Hier passt das zusammen</p><h2>Weiter verstehen</h2></div></div><div class="article-grid two">{#each data.related as article}<ArticleCard {article} label="Passend zum Thema" />{/each}</div></section>{/if}
