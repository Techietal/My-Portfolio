import { useState, useEffect } from 'react';
import { fetchSupabaseContent, supabaseConfigured } from '../lib/supabaseContent';
import { defaultContent } from '../data/defaultContent';

const isPlainObject = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

const mergeWithDefaults = (defaults, source) => {
  if (Array.isArray(defaults)) {
    return Array.isArray(source) ? source : defaults;
  }

  if (isPlainObject(defaults)) {
    return Object.keys(defaults).reduce((merged, key) => {
      merged[key] = mergeWithDefaults(defaults[key], source?.[key]);
      return merged;
    }, {});
  }

  return source ?? defaults;
};

const collectionOrFallback = (collection, fallback) =>
  Array.isArray(collection) && collection.length > 0 ? collection : fallback;

const normalizeContent = (data) => ({
  settings: mergeWithDefaults(defaultContent.settings, data?.settings),
  projects: collectionOrFallback(data?.projects, defaultContent.projects),
  experiences: collectionOrFallback(data?.experiences, defaultContent.experiences),
  skillGroups: collectionOrFallback(data?.skillGroups, defaultContent.skillGroups),
  achievements: collectionOrFallback(data?.achievements, defaultContent.achievements),
  publications: collectionOrFallback(data?.publications, defaultContent.publications),
  stats: collectionOrFallback(data?.stats, defaultContent.stats),
});

const preferredSource = import.meta.env.VITE_CONTENT_SOURCE || 'auto';

export function useSiteContent() {
  const [content, setContent] = useState(defaultContent);

  useEffect(() => {
    const loadContent = async () => {
      try {
        if ((preferredSource === 'supabase' || preferredSource === 'auto') && supabaseConfigured) {
          const data = await fetchSupabaseContent();
          setContent(normalizeContent(data));
        }
      } catch (err) {
        console.error('Supabase content fetch failed, falling back to default content:', err);
      }
    };

    loadContent();
  }, []);

  return content;
}
