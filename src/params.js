import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
  section: (value) => value === 'wissen' || value === 'projekte' ? value : undefined,
  legal: (value) => value === 'impressum.html' || value === 'datenschutz.html' ? value : undefined
});
