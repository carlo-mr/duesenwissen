<script lang="ts">
  import Meta from '#lib/components/Meta.svelte';
  import ArticleCard from '#lib/components/ArticleCard.svelte';
  let { data } = $props();
  let featuredVideo = $derived(data.videos.find((v) => data.featured?.videoIds.includes(v.id) && v.publicConfirmed));
</script>

<Meta title="3D-Druck zum Nachlesen" description={data.site.description} preview={data.preview} schema={{ '@context': 'https://schema.org', '@type': 'WebSite', name: data.site.name, url: data.site.origin, inLanguage: 'de-DE' }} />
<div class="shell home-intro">
  <h1>3D-Druck zum Nachlesen.</h1>
  <p>Hier findest du die Erklärungen und Projekte aus meinen Videos.<br class="desktop-break" /> Mit den Einstellungen, Beobachtungen und Quellen, die dazugehören.</p>
</div>
<div class="shell home-layout">
  <div class="home-posts">
    {#if data.featured}
      <article class="lead-post">
        <p class="post-meta"><a href={`/themen/${data.featured.category}/`}>{data.categories.find((c) => c.id === data.featured.category)?.title}</a><span>{data.featured.readingMinutes} Minuten</span></p>
        <h2><a href={data.featured.href}>{data.featured.title}</a></h2>
        <a class="lead-photo" href={data.featured.href} tabindex="-1" aria-hidden="true"><img src={data.featured.image} alt="" width="1200" height="676" fetchpriority="high" /></a>
        <p class="photo-note">{data.featured.imageCaption}</p>
        <p class="lead-excerpt">{data.featured.answer}</p>
        <div class="post-links"><a href={data.featured.href}>Artikel lesen</a>{#if featuredVideo?.url}<a href={featuredVideo.url}>Video auf YouTube</a>{/if}</div>
      </article>
    {/if}
    <section class="more-posts" aria-labelledby="weitere-beitraege">
      <h2 class="section-label" id="weitere-beitraege">Weitere Beiträge</h2>
      <div class="article-list">{#each data.articles.filter((a) => a.id !== data.featured?.id) as article}<ArticleCard {article} label={data.categories.find((c) => c.id === article.category)?.title ?? 'Wissen'} />{/each}</div>
    </section>
  </div>
  <aside class="home-sidebar">
    <section aria-labelledby="themen"><h2 class="section-label" id="themen">Themen</h2><ul class="topic-index">{#each data.categories as category}<li><a href={`/themen/${category.id}/`}>{category.title}</a><p>{category.description}</p></li>{/each}</ul></section>
    <section class="about-note" aria-labelledby="zum-kanal"><h2 class="section-label" id="zum-kanal">Über den Kanal</h2><p>Auf Düsenwissen zeige ich meine 3D-Druck-Projekte und erkläre Einstellungen in Bambu Studio. Hier kannst du die Themen nachlesen und die Links zu den Modellen finden.</p><a href="/ueber/">Über Düsenwissen</a></section>
  </aside>
</div>
