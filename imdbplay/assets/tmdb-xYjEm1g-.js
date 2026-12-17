var e = `f4edc50dffd14d155420d0435a4cdd08`,
  t = `https://api.themoviedb.org/3`,
  n = {
    poster: (e, t = `w342`) => (e ? `https://image.tmdb.org/t/p/${t}${e}` : ``),
    backdrop: (e, t = `w1280`) =>
      e ? `https://image.tmdb.org/t/p/${t}${e}` : ``,
  };
function r(e) {
  let t = e.videos?.results ?? [];
  return (
    t.find((e) => e.site === `YouTube` && e.type === `Trailer`)?.key ??
    t.find((e) => e.site === `YouTube` && e.type === `Teaser`)?.key ??
    t.find((e) => e.site === `YouTube`)?.key
  );
}
var i = new Map(),
  a = new Map(),
  o = 1e3 * 60 * 30;
async function s(n, r = {}) {
  let s = new URL(t + n);
  s.searchParams.set(`api_key`, e);
  for (let [e, t] of Object.entries(r)) s.searchParams.set(e, String(t));
  let c = s.toString(),
    l = a.get(c);
  if (l && Date.now() - l.at < o) return l.value;
  let u = i.get(c);
  if (u) return u;
  let d = new AbortController(),
    f = setTimeout(() => d.abort(), 12e3),
    p = fetch(c, { signal: d.signal })
      .then(async (e) => {
        if (!e.ok) throw Error(`TMDB ${e.status}`);
        let t = await e.json();
        return (
          a.size > 300 && a.delete(a.keys().next().value),
          a.set(c, { at: Date.now(), value: t }),
          t
        );
      })
      .finally(() => {
        (clearTimeout(f), i.delete(c));
      });
  return (i.set(c, p), p);
}
var c = {
  trending: (e = `week`) => s(`/trending/all/${e}`),
  trendingMovies: () => s(`/trending/movie/week`),
  trendingTv: () => s(`/trending/tv/week`),
  popularMovies: (e = 1) => s(`/movie/popular`, { page: e }),
  topRatedMovies: (e = 1) => s(`/movie/top_rated`, { page: e }),
  nowPlaying: (e = 1) => s(`/movie/now_playing`, { page: e }),
  upcoming: (e = 1) => s(`/movie/upcoming`, { page: e }),
  popularTv: (e = 1) => s(`/tv/popular`, { page: e }),
  topRatedTv: (e = 1) => s(`/tv/top_rated`, { page: e }),
  airingToday: (e = 1) => s(`/tv/airing_today`, { page: e }),
  discoverMovies: (e) => s(`/discover/movie`, e),
  discoverTv: (e) => s(`/discover/tv`, e),
  search: (e) => s(`/search/multi`, { query: e, include_adult: `true` }),
  detail: (e, t) =>
    s(`/${e}/${t}`, { append_to_response: `external_ids,videos,credits` }),
  similar: (e, t) => s(`/${e}/${t}/similar`),
  logo: async (e, t) => {
    try {
      let n =
          (await s(`/${e}/${t}/images`, { include_image_language: `en,null` }))
            .logos ?? [],
        r =
          n.find((e) => e.iso_639_1 === `en`) ??
          n.find((e) => !e.iso_639_1) ??
          n[0];
      return r ? `https://image.tmdb.org/t/p/w500${r.file_path}` : null;
    } catch {
      return null;
    }
  },
  seasonEpisodes: (e, t) => s(`/tv/${e}/season/${t}`),
  movieGenres: () => s(`/genre/movie/list`),
  watchProviders: (e, t = `IN`) =>
    s(`/watch/providers/${e}`, { watch_region: t }),
  tvGenres: () => s(`/genre/tv/list`),
  titleProviders: (e, t) => s(`/${e}/${t}/watch/providers`),
  person: (e) => s(`/person/${e}`, { append_to_response: `combined_credits` }),
  comingSoon: (e = 1) =>
    s(`/discover/movie`, {
      "primary_release_date.gte": new Date().toISOString().slice(0, 10),
      "primary_release_date.lte": new Date(
        Date.now() + 1e3 * 60 * 60 * 24 * 180,
      )
        .toISOString()
        .slice(0, 10),
      sort_by: `popularity.desc`,
      page: e,
    }),
  airingNow: (e = 1) =>
    s(`/discover/tv`, {
      "air_date.gte": new Date(Date.now() - 1e3 * 60 * 60 * 24 * 1)
        .toISOString()
        .slice(0, 10),
      "air_date.lte": new Date(Date.now() + 1e3 * 60 * 60 * 24 * 1)
        .toISOString()
        .slice(0, 10),
      sort_by: `popularity.desc`,
      page: e,
    }),
};
function l(e) {
  return e.title || e.name || e.original_title || e.original_name || `Untitled`;
}
function u(e) {
  let t = e.release_date || e.first_air_date;
  return t ? t.slice(0, 4) : ``;
}
export { r as a, c as i, l as n, u as r, n as t };
