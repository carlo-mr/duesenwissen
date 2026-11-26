<script lang="ts">
  import Meta from '#lib/components/Meta.svelte';
  import ArticleCard from '#lib/components/ArticleCard.svelte';
  let { data } = $props();
</script>

<Meta title="3D-Druck, der Sinn ergibt" description={data.site.description} preview={data.preview} schema={{ '@context': 'https://schema.org', '@type': 'WebSite', name: data.site.name, url: data.site.origin, inLanguage: 'de-DE' }} />
<section class="hero shell">
  <div class="hero-copy">
    <p class="eyebrow"><span class="tiny-rule"></span> Wissen aus der Druckpraxis</p>
    <h1>Weniger Rätsel.<br />Mehr <span>Aha.</span></h1>
    <p class="hero-description">Warum macht der Drucker das? Und wie geht’s besser? Verständliches 3D-Druck-Wissen, echte Versuche und Projekte zum Nachmachen.</p>
    <div class="hero-actions"><a class="button primary" href="/wissen/">Wissen entdecken</a><a class="button secondary" href={data.site.youtube}><span aria-hidden="true">▶</span> Videos ansehen</a></div>
    <p class="hero-footnote">Von Düsenwissen. Für alle, die ihren Drucker verstehen wollen.</p>
  </div>
  {#if data.featured}
    <a class="featured-visual" href={data.featured.href}>
      <img src={data.featured.image} alt={data.featured.imageAlt} width="1200" height="800" fetchpriority="high" />
      <span class="feature-tag">Im Fokus · Mehrfarbdruck</span>
      <div class="feature-caption"><p>Ein Teil oder zwölf?</p><h2>Gleicher Abfall.<br />Andere Rechnung.</h2><span>Den Vergleich verstehen</span></div>
    </a>
  {/if}
</section>
<div class="principles"><div class="shell principles-inner"><span><b>—</b> Verständlich erklärt</span><span><b>—</b> Mit konkreten Beispielen</span><span><b>—</b> Aus der Videoproduktion</span></div></div>
<section class="shell section-space" aria-labelledby="entdecken">
  <div class="section-heading"><div><p class="eyebrow">Ein guter Startpunkt</p><h2 id="entdecken">Was möchtest du verstehen?</h2></div><p>Eine Frage. Ein Zusammenhang.<br />Und das passende Video dazu.</p></div>
  <div class="topic-grid">
    {#each data.categories as category}
      <a class="topic" href={`/themen/${category.id}/`}><span class="topic-mark" aria-hidden="true">{category.id === 'mehrfarbdruck-ams' ? '◒' : category.id === 'projekte' ? '▧' : '▤'}</span><h3>{category.title}</h3><p>{category.description}</p><span class="text-link">Thema entdecken</span></a>
    {/each}
  </div>
</section>
<section class="shell section-space articles-section" aria-labelledby="aus-der-praxis">
  <div class="section-heading"><div><p class="eyebrow">Zum Lesen. Zum Ansehen. Zum Ausprobieren.</p><h2 id="aus-der-praxis">Aus der Druckpraxis</h2></div><a class="text-link" href="/wissen/">Alle Wissensartikel</a></div>
  <div class="article-grid">{#each data.articles as article}<ArticleCard {article} label={data.categories.find((c) => c.id === article.category)?.title ?? 'Wissen'} />{/each}</div>
</section>
<section class="shell approach section-space">
  <div class="approach-heading"><p class="eyebrow">Der Gedanke dahinter</p><h2>Verstehen statt<br /><span>blind übernehmen.</span></h2></div>
  <div class="approach-copy"><p>Eine Einstellung ist schnell kopiert. Spannender ist die Frage, warum sie hilft – und wann vielleicht nicht.</p><p>Hier findest du Erklärungen und Projekte aus den Düsenwissen-Videos. Mit dem, was sich tatsächlich beobachten lässt, und den Grenzen, die zu einem ehrlichen Versuch dazugehören.</p><a class="text-link" href="/ueber/">Mehr über Düsenwissen</a></div>
</section>
