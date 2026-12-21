import { getCollection } from 'astro:content';

export const getNews = async () =>
  (await getCollection('news')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id),
  );

export const getPorts = async () =>
  (await getCollection('ports')).sort(
    (a, b) => b.data.updated.valueOf() - a.data.updated.valueOf() || a.id.localeCompare(b.id),
  );
