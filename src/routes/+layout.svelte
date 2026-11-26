<script lang="ts">
  import '../app.css';
  let { data, children } = $props();
</script>

<a class="skip-link" href="#inhalt">Zum Inhalt springen</a>
{#if data.preview}
  <div class="preview-note">Lokale Vorschau <span>Artikelentwürfe · noch nicht zur Veröffentlichung freigegeben</span></div>
{/if}
<header class="site-header">
  <div class="shell header-inner">
    <a class="brand" href="/" aria-label="Düsenwissen Startseite">
      <img src="/media/logo.png" width="40" height="40" alt="" />
      <span>Düsenwissen<span class="brand-dot">.</span></span>
    </a>
    <nav aria-label="Hauptnavigation">
      <a href="/wissen/">Wissen</a>
      <a href="/projekte/">Projekte</a>
      <a href="/ueber/">Über Düsenwissen</a>
    </nav>
    <a class="header-social" href={data.site.youtube}>YouTube <span class="play-small" aria-hidden="true">▶</span></a>
  </div>
</header>
<main id="inhalt">{@render children()}</main>
<section class="social-band" aria-labelledby="mehr-wissen">
  <div class="shell social-band-inner">
    <div><p class="eyebrow">Ausprobieren. Verstehen. Weiterdrucken.</p><h2 id="mehr-wissen">Der nächste Aha-Moment<br />wartet im Video.</h2></div>
    <div class="social-band-actions"><a class="button primary" href={data.site.youtube}>Düsenwissen auf YouTube</a><a class="text-link" href={data.site.instagram}>Kurze Einblicke auf Instagram</a></div>
  </div>
</section>
<footer class="site-footer shell">
  <div><a class="brand footer-brand" href="/">Düsenwissen<span class="brand-dot">.</span></a><p>3D-Druck verstehen, statt nur Einstellungen übernehmen.</p></div>
  <nav aria-label="Fußnavigation"><a href={data.site.youtube}>YouTube</a><a href={data.site.instagram}>Instagram</a><a href="/impressum.html">Impressum</a><a href="/datenschutz.html">Datenschutz</a></nav>
  <p class="copyright">© 2026 Düsenwissen</p>
</footer>
