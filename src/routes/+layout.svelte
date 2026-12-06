<script lang="ts">
  import '../app.css';
  let { data, children } = $props();
</script>

<a class="skip-link" href="#inhalt">Zum Inhalt springen</a>
{#if data.preview}
  <div class="preview-note">Vorschau · Die Artikel sind noch nicht freigegeben.</div>
{/if}
<header class="site-header">
  <div class="shell masthead">
    <a class="brand" href="/" aria-label="Düsenwissen Startseite">
      <img src="/media/logo.png" width="40" height="40" alt="" />
      <span>Düsenwissen</span>
    </a>
    <p class="masthead-description">3D-Druck und Bambu Studio</p>
    <div class="masthead-tools">
      <div class="channel-links"><a href={data.site.youtube}>YouTube</a><a href={data.site.instagram}>Instagram</a></div>
      <div class="theme-picker" data-theme-picker hidden>
        <label class="visually-hidden" for="theme-select">Darstellung</label>
        <select id="theme-select" data-theme-select>
          <option value="system">Automatisch</option>
          <option value="light">Hell</option>
          <option value="dark">Dunkel</option>
        </select>
      </div>
    </div>
  </div>
  <div class="shell header-navigation">
    <nav aria-label="Hauptnavigation">
      <a href="/">Start</a>
      <a href="/wissen/">Wissen</a>
      {#if data.hasProjects}<a href="/projekte/">Projekte</a>{/if}
      <a href="/ueber/">Über Düsenwissen</a>
    </nav>
  </div>
</header>
<main id="inhalt">{@render children()}</main>
<footer class="site-footer shell">
  <div><a class="footer-brand" href="/">Düsenwissen</a><p>Die Videos findest du auf YouTube, kurze Einblicke auf Instagram.</p></div>
  <nav aria-label="Fußnavigation"><a href={data.site.youtube}>YouTube</a><a href={data.site.instagram}>Instagram</a><a href="/impressum.html">Impressum</a><a href="/datenschutz.html">Datenschutz</a></nav>
  {#if data.site.amazonAffiliate}<p class="affiliate-note"><a href={data.site.amazonAffiliate} rel="sponsored nofollow">Meine Amazon-Liste (Werbung)</a><br />Als Amazon-Partner verdiene ich an qualifizierten Verkäufen.</p>{/if}
  <p class="copyright">© 2026 Düsenwissen</p>
</footer>
