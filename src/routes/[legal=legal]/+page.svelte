<script lang="ts">
  import Meta from '#lib/components/Meta.svelte';
  let { data } = $props();
</script>
<Meta title={data.title} description={`${data.title} von Düsenwissen.`} path={data.path} preview={data.preview || !data.ready} />
<section class="shell section-space about-page"><p class="eyebrow">Düsenwissen</p><h1 class="page-title">{data.title}</h1>{#if data.ready || data.draft}{#if data.draft}<p class="legal-draft-note">Entwurf zur Prüfung · noch nicht zur Veröffentlichung freigegeben.</p>{/if}<div class="prose">{@html data.html}</div>{:else}<div class="legal-note"><h2>Noch in Vorbereitung</h2><p>Dies ist die lokale Website-Vorschau. Die gültigen Betreiberangaben und Rechtstexte werden vor einer öffentlichen Veröffentlichung übernommen und geprüft.</p><p>In dieser Vorschau werden keine Klickzahlen erfasst und keine externen Videoplayer, Schriften oder Analyse-Skripte geladen.</p></div>{/if}</section>
