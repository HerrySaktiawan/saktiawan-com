import rss from '@astrojs/rss';
import { ambilSemua, cuplikan, urlEntri } from '../lib/koleksi';

export async function GET(context) {
  const entri = (await ambilSemua()).filter((e) => !e.data.placeholder);
  return rss({
    title: 'saktiawan.com',
    description: 'Buku catatan Herry Wahyu Saktiawan',
    site: context.site,
    items: entri.map((e) => ({
      title: e.data.title,
      description: cuplikan(e).replace(/\s+/g, ' '),
      pubDate: e.data.date,
      link: urlEntri(e),
    })),
    customData: '<language>id</language>',
  });
}
