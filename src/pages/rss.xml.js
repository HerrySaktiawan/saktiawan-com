import rss from '@astrojs/rss';
import { ambilSemua, urlEntri } from '../lib/koleksi';

export async function GET(context) {
  const entri = (await ambilSemua()).filter((e) => !e.data.placeholder);
  return rss({
    title: 'saktiawan.com',
    description: 'Arsip engineering Herry Wahyu Saktiawan',
    site: context.site,
    items: entri.map((e) => ({
      title: e.data.title,
      description: e.data.summary,
      pubDate: e.data.date,
      link: urlEntri(e),
    })),
    customData: '<language>id</language>',
  });
}
