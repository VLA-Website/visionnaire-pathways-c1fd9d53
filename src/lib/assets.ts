const cloudinary =
  "https://res.cloudinary.com/dvgk3fko3/image/upload/f_auto,q_auto,dpr_auto";

export const assets = {
  brand: {
    logo: `${cloudinary}/v1785618639/vla/vla-logo-alt.png`,
    actd: "/img/actd.png",
    submark: `${cloudinary}/v1785618644/vla/vla-submark.png`,
  },
  home: {
    hero: `${cloudinary}/v1785618625/vla/hero-bg.jpg`,
    statement: `${cloudinary}/v1785618630/vla/statement-bg.jpg`,
  },
  about: {
    building: `${cloudinary}/v1785618639/vla/vla-building-dark.png`,
  },
  solutions: {
    transition: `${cloudinary}/v1785618629/vla/offerings/transition.jpg`,
    development: `${cloudinary}/v1785618626/vla/offerings/development.jpg`,
    strategy: `${cloudinary}/v1785618628/vla/offerings/strategy.jpg`,
    embedded: `${cloudinary}/v1785618627/vla/offerings/embedded.jpg`,
  },
  clients: {
    skld: `${cloudinary}/v1785618624/vla/clients/skld.png`,
    l2n: `${cloudinary}/v1785618623/vla/clients/l2n.png`,
    devin: `${cloudinary}/v1785618622/vla/clients/devin.png`,
    bli: `${cloudinary}/v1785618621/vla/clients/bli.png`,
    verrify: `${cloudinary}/v1785618624/vla/clients/verrify.png`,
  },
  team: {
    israel: `${cloudinary}/v1785618635/vla/team/israel.jpg`,
    oghenemaero: `${cloudinary}/v1785618636/vla/team/oghenemaero.jpg`,
    oluwatobi: `${cloudinary}/v1785618637/vla/team/oluwatobi.jpg`,
    david: `${cloudinary}/v1785618631/vla/team/david.jpg`,
    fife: `${cloudinary}/v1785618634/vla/team/fife.jpg`,
    emmanuel: `${cloudinary}/v1785618632/vla/team/emmanuel.jpg`,
    favour: `${cloudinary}/v1785618633/vla/team/favour.jpg`,
  },
} as const;