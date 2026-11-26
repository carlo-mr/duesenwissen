<script lang="ts">
  let { title, description, path = '/', image = '/media/logo.png', preview = false, schema = undefined }: {
    title: string; description: string; path?: string; image?: string; preview?: boolean; schema?: object;
  } = $props();
  const origin = 'https://duesenwissen.de';
  let schemaMarkup = $derived(schema ? '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<', '\\u003c') + '<' + '/script>' : '');
</script>

<svelte:head>
  <title>{title} | Düsenwissen</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={origin + path} />
  <meta name="robots" content={preview ? 'noindex, nofollow' : 'index, follow'} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={origin + path} />
  <meta property="og:site_name" content="Düsenwissen" />
  <meta property="og:locale" content="de_DE" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content={origin + image} />
  <meta name="twitter:card" content="summary_large_image" />
  {@html schemaMarkup}
</svelte:head>
