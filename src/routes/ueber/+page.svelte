<script lang="ts">
  import Meta from '#lib/components/Meta.svelte';
  let { data } = $props();
</script>
<Meta title="Über Düsenwissen" description="Mein Kanal zu 3D-Druck und Bambu Studio. Hier findest du die Themen aus den Videos zum Nachlesen." path="/ueber/" preview={data.preview} />
<section class="shell section-space about-page"><h1 class="page-title">Über Düsenwissen</h1><div class="prose"><p>Auf Düsenwissen zeige ich meine 3D-Druck-Projekte und erkläre Funktionen in Bambu Studio. Zum Beispiel, wie aus einem Foto eine Lampe wird oder warum beim Mehrfarbdruck so viel Material neben dem Modell landet.</p><p>Die Videos findest du auf <a href={data.site.youtube}>YouTube</a>. Auf <a href={data.site.instagram}>Instagram</a> gibt es kurze Einblicke in die Projekte.</p><h2>Die Website</h2><p>Hier kannst du die Themen aus den Videos nachlesen. Zu den Beiträgen gehören die verwendeten Einstellungen, Links zu den Modellen und Quellen, soweit sie für das jeweilige Thema vorliegen.</p><p>Wenn eine Zahl aus der Slicer-Vorschau stammt, steht das dabei. Eigene Druckergebnisse beschreibe ich anhand des jeweiligen Versuchs.</p></div></section>
