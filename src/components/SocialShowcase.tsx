import { useState, useEffect } from 'react';
import {
  MessageCircle,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Play,
  Image as ImageIcon,
  Instagram,
  Facebook,
  PlusCircle,
  X,
  Upload,
  Trash2,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  Filter,
  Camera,
} from 'lucide-react';
import { Language } from '../types';
import { BUSINESS_INFO, REAL_WORK_PHOTOS, WORKSHOP_VIDEOS } from '../data/content';
import { subscribeToWorkshopVideos, StoredWorkshopVideo } from '../lib/siteContent';

interface SocialShowcaseProps {
  lang: Language;
}

const FB_REEL_URL = 'https://www.facebook.com/reel/1688768546243139/';
const FB_REEL_IFRAME_SRC =
  'https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1688768546243139%2F&show_text=true&width=267&t=0';

const FB_POST_URL =
  'https://www.facebook.com/carroceriaypintura.g/posts/pfbid0faUof5oWSX15UuwhQvLkod2td7CvTjhsekY4ss3geFg4YrZEjiQFxshchbS8KBBYl';
const FB_POST_IFRAME_SRC =
  'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fcarroceriaypintura.g%2Fposts%2Fpfbid0faUof5oWSX15UuwhQvLkod2td7CvTjhsekY4ss3geFg4YrZEjiQFxshchbS8KBBYl&show_text=true&width=500';

// Publicación real de @carroceriaypintura_ incrustada en la sección de redes.
const IG_POST_URL = 'https://www.instagram.com/p/DgYXCaHEuRW/';
const IG_POST_EMBED_SRC = 'https://www.instagram.com/p/DgYXCaHEuRW/embed/';

// Publicación real reciente de la página de Facebook del taller, junto a la de Instagram.
const FB_PAGE_POST_URL =
  'https://facebook.com/61585396411916/posts/pfbid02bU76bdnkPMn7VJ7ALKXqR8cLbfvSsUiXwkyr9LsggEKTMdCL2r2eysw8qk5AbA8ul/';
const TIKTOK_PROFILE_URL = 'https://www.tiktok.com/@carroceriaypintura_';
const TIKTOK_VIDEO_URL = 'https://www.tiktok.com/@carroceriaypintura_/video/7702494761520745735';
const TIKTOK_EMBED_SRC = 'https://www.tiktok.com/embed/v2/7702494761520745735';
const FB_PAGE_POST_EMBED_SRC =
  'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Ffacebook.com%2F61585396411916%2Fposts%2Fpfbid02bU76bdnkPMn7VJ7ALKXqR8cLbfvSsUiXwkyr9LsggEKTMdCL2r2eysw8qk5AbA8ul%2F&show_text=false&width=500';


// Álbum: publicaciones del último año de Instagram y Facebook, sin repetidas entre redes.
const SOCIAL_LIBRARY: { platform: 'instagram' | 'facebook' | 'tiktok'; date: string; title: string; url: string; image: string }[] = [
  { platform: 'instagram', date: "9 dic 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/Dgv_7YEBIaH/", image: "https://www.instagram.com/p/Dgv_7YEBIaH/media/?size=l" },
  { platform: 'instagram', date: "1 dic 2026", title: "Cuidado y Perfección Automotriz", url: "https://www.instagram.com/reel/DgaoFswhC7R/", image: "https://www.instagram.com/p/DgaoFswhC7R/media/?size=l" },
  { platform: 'facebook', date: "30 nov 2026", title: "Trabajo del taller", url: "https://facebook.com/61585396411916/posts/pfbid0S71GpE2nstAo7Ttcy9sUPFQGQW1JU4ffm1NiXLsWB1MC6XnMcwZy2XgNSseijisYl/", image: "https://scontent-ord5-2.xx.fbcdn.net/v/t39.30808-6/936238169_122156011791179880_352177645633593414_n.jpg?stp=dst-jpg_tt6&cstp=mx1440x1920&ctp=p600x600&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cae128&_nc_ohc=z-SeURqKwE0Q7kNvwFjpxaT&_nc_oc=AdpKYJCA2EfkWUJ86POqb9bx5RJOLc5NHrFQ3mIWBfZNS16D_xCVmEcYEK-p5UfjjU1jwXUXPz9WXBqmV5t2DTzv&_nc_zt=23&_nc_ht=scontent-ord5-2.xx&_nc_gid=uHDgsAtyQjGQi123fBEdlg&_nc_ss=7930f&oh=00_AQWhzVGHy7WFnoDlzi8DKvwh-8M6F8KLZRnwut4p6ciaew&oe=6B29F8E6" },
  { platform: 'instagram', date: "30 nov 2026", title: "Trabajo del taller", url: "https://www.instagram.com/p/DgYXhhbkpKz/", image: "https://www.instagram.com/p/DgYXhhbkpKz/media/?size=l" },
  { platform: 'instagram', date: "30 nov 2026", title: "• Cuidado y Perfección Automotriz", url: "https://www.instagram.com/p/DgYWXb_Esj4/", image: "https://www.instagram.com/p/DgYWXb_Esj4/media/?size=l" },
  { platform: 'facebook', date: "29 nov 2026", title: "Trabajo del taller", url: "https://facebook.com/61585396411916/posts/pfbid02HCSTouxSaXYLDcXeRpvKhwUxREdHvsNyqRX5aVzCZkLU8LWwX7HAB2davpGeoCwvl/", image: "/assets/workshop/corolla-azul-oscuro-pulido.jpg" },
  { platform: 'facebook', date: "29 nov 2026", title: "Trabajo del taller", url: "https://facebook.com/61585396411916/posts/pfbid0JpucqgLktPpW9YGg59KZkR4RCbhdecPzYFzWLxMzeFaouZbNpxJji51HWDWyWQaVl/", image: "/assets/workshop/pulido-hellcat.jpg" },
  { platform: 'facebook', date: "29 nov 2026", title: "Trabajo del taller", url: "https://facebook.com/61585396411916/posts/pfbid02iinMj5PWdPGp8Ar1SfVfZXKuLC42uDtimuTFtTmTTatkpQuAbtr1yAWxJed4eKKal/", image: "https://scontent-sjc3-1.xx.fbcdn.net/v/t39.30808-6/928606903_122155893903179880_4392822422131319912_n.jpg?stp=dst-jpg_tt6&cstp=mx1440x1800&ctp=p600x600&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cae128&_nc_ohc=QHyhJnxS7rwQ7kNvwHbBakZ&_nc_oc=AdqHAkIs4XUspHlfOzKIICUg4WDPGTilM3-LzSqdrD72_7VDCPPhuzzSC2W8CJtdETRFkdHc8wJ_Vv8asgOQoZML&_nc_zt=23&_nc_ht=scontent-sjc3-1.xx&_nc_gid=oFqAxgCTFZu96aELRhYF7g&_nc_ss=7930f&oh=00_AQVj7vPdxvUdMaaUs2vUeV5mBFLEBgXosMfx-gB82iryAA&oe=6B29DFD4" },
  { platform: 'facebook', date: "29 nov 2026", title: "Trabajo del taller", url: "https://facebook.com/61585396411916/posts/pfbid0kKcUaZp7B4d1rDUHHhfSHuSCUADHtjA6a4V7HyjKDPSKwt2GAeU4kSi3FJduoge2l/", image: "https://scontent-sjc6-1.xx.fbcdn.net/v/t39.30808-6/936376825_122155893465179880_6681750777463699202_n.jpg?stp=dst-jpg_tt6&cstp=mx1440x1800&ctp=p600x600&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cae128&_nc_ohc=EwVQNK1GdTgQ7kNvwHzfJO9&_nc_oc=AdqGgizbVM8BUONKw8jZq6Qw86YjS9vP_feQ7S6i0s1OHyMsOBjbaM3p-USclkaU8p0wkaOgr6kLqr829iqPJeuY&_nc_zt=23&_nc_ht=scontent-sjc6-1.xx&_nc_gid=tXl-1Ob6GbMymr3d_Pzhqw&_nc_ss=7930f&oh=00_AQXCC18T-Ociz9hthABGHonBwDAWBo0F6-L-RfjCb-0iog&oe=6B29F86E" },
  { platform: 'instagram', date: "29 nov 2026", title: "Trabajo del taller", url: "https://www.instagram.com/p/DgV0U0WSjtF/", image: "https://www.instagram.com/p/DgV0U0WSjtF/media/?size=l" },
  { platform: 'instagram', date: "29 nov 2026", title: "Trabajo del taller", url: "https://www.instagram.com/p/DgV0Ql1yiMR/", image: "https://www.instagram.com/p/DgV0Ql1yiMR/media/?size=l" },
  { platform: 'instagram', date: "29 nov 2026", title: "Trabajo del taller", url: "https://www.instagram.com/p/DgV0JWfy3VK/", image: "https://www.instagram.com/p/DgV0JWfy3VK/media/?size=l" },
  { platform: 'instagram', date: "29 nov 2026", title: "Trabajo del taller", url: "https://www.instagram.com/p/DgVz-3syLzi/", image: "https://www.instagram.com/p/DgVz-3syLzi/media/?size=l" },
  { platform: 'instagram', date: "29 nov 2026", title: "Trabajo del taller", url: "https://www.instagram.com/p/DgVz6jgS8pf/", image: "https://www.instagram.com/p/DgVz6jgS8pf/media/?size=l" },
  { platform: 'instagram', date: "29 nov 2026", title: "¿Tu carro necesita pintura, carrocería o pulido?", url: "https://www.instagram.com/p/DgVzzRASDCu/", image: "https://www.instagram.com/p/DgVzzRASDCu/media/?size=l" },
  { platform: 'instagram', date: "29 nov 2026", title: "¿Tu carro necesita pintura, carrocería o pulido?", url: "https://www.instagram.com/p/DgVzf0QygxR/", image: "https://www.instagram.com/p/DgVzf0QygxR/media/?size=l" },
  { platform: 'tiktok', date: "30 oct 2026", title: "Video de TikTok del taller", url: "https://www.tiktok.com/@carroceriaypintura_/video/7702494761520745735", image: "" },
  { platform: 'tiktok', date: "", title: "Guarda esta ubicación", url: "https://www.tiktok.com/@carroceriaypintura_/video/7686730278110301447", image: "" },
  { platform: 'tiktok', date: "", title: "Servicio a domicilio", url: "https://www.tiktok.com/@carroceriaypintura_/video/7686724440347987218", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7659243666304847122", image: "" },
  { platform: 'tiktok', date: "", title: "carroceriaypintura.com", url: "https://www.tiktok.com/@carroceriaypintura_/video/7718462985030667538", image: "" },
  { platform: 'tiktok', date: "", title: "Cuidado y Perfección", url: "https://www.tiktok.com/@carroceriaypintura_/video/7714409452157472018", image: "" },
  { platform: 'tiktok', date: "", title: "GMC Yukon Denali", url: "https://www.tiktok.com/@carroceriaypintura_/video/7709933746660691218", image: "" },
  { platform: 'tiktok', date: "", title: "Mr Robles", url: "https://www.tiktok.com/@carroceriaypintura_/video/7698391624866336007", image: "" },
  { platform: 'tiktok', date: "", title: "Lavado interior cerámico", url: "https://www.tiktok.com/@carroceriaypintura_/video/7690859253401161012", image: "" },
  { platform: 'tiktok', date: "", title: "Taller Nogales", url: "https://www.tiktok.com/@carroceriaypintura_/photo/7688469925953899784", image: "" },
  { platform: 'tiktok', date: "", title: "Bendiciones maestra", url: "https://www.tiktok.com/@carroceriaypintura_/video/7687123793977904402", image: "" },
  { platform: 'tiktok', date: "", title: "Taller Carrocería", url: "https://www.tiktok.com/@carroceriaypintura_/video/7687120227074739464", image: "" },
  { platform: 'tiktok', date: "", title: "Taller Nogales", url: "https://www.tiktok.com/@carroceriaypintura_/video/7687118390280047880", image: "" },
  { platform: 'tiktok', date: "", title: "TallerGenesis", url: "https://www.tiktok.com/@carroceriaypintura_/photo/7677797906144840967", image: "" },
  { platform: 'tiktok', date: "", title: "Pulida profesional", url: "https://www.tiktok.com/@carroceriaypintura_/video/7677797148611710216", image: "" },
  { platform: 'tiktok', date: "", title: "HeroicaNogales", url: "https://www.tiktok.com/@carroceriaypintura_/video/7668447961575148807", image: "" },
  { platform: 'tiktok', date: "", title: "Malibu proceso", url: "https://www.tiktok.com/@carroceriaypintura_/photo/7666636415375101202", image: "" },
  { platform: 'tiktok', date: "", title: "lyricsrm", url: "https://www.tiktok.com/@carroceriaypintura_/video/7665848012241161480", image: "" },
  { platform: 'tiktok', date: "", title: "Carrocería corrección", url: "https://www.tiktok.com/@carroceriaypintura_/video/7662615773050965266", image: "" },
  { platform: 'tiktok', date: "", title: "Carrocería corrección", url: "https://www.tiktok.com/@carroceriaypintura_/video/7661468770380090631", image: "" },
  { platform: 'tiktok', date: "", title: "Dale cuidado auto", url: "https://www.tiktok.com/@carroceriaypintura_/photo/7659970756796861704", image: "" },
  { platform: 'tiktok', date: "", title: "Nuestros Servicios", url: "https://www.tiktok.com/@carroceriaypintura_/video/7659262761024638215", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7659243501451742471", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7658586251984948498", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7658585561183096082", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7658407481261018376", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7658164245242137863", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7658162989706792210", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7658162171209141522", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7658161384710081800", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7658160604703624466", image: "" },
  { platform: 'tiktok', date: "", title: "Tesla corrección", url: "https://www.tiktok.com/@carroceriaypintura_/video/7656189734145838343", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7655923677208546578", image: "" },
  { platform: 'tiktok', date: "", title: "Nuestros Servicios", url: "https://www.tiktok.com/@carroceriaypintura_/video/7655923163070565650", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7655518974276406536", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7654701801698004232", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7654586928184216850", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7653814654052879624", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7653814449295396114", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7653735490318847239", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7652200880355249416", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7652200049291627784", image: "" },
  { platform: 'tiktok', date: "", title: "Mazda 2005 partes", url: "https://www.tiktok.com/@carroceriaypintura_/photo/7651781299673353480", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7651502817718439186", image: "" },
  { platform: 'tiktok', date: "", title: "Texturizado pickup", url: "https://www.tiktok.com/@carroceriaypintura_/video/7647749912032988434", image: "" },
  { platform: 'tiktok', date: "", title: "Mercedes GLE AMG", url: "https://www.tiktok.com/@carroceriaypintura_/video/7647419955213847816", image: "" },
  { platform: 'tiktok', date: "", title: "Golpes rayones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7644732345479744786", image: "" },
  { platform: 'tiktok', date: "", title: "Silverado 95", url: "https://www.tiktok.com/@carroceriaypintura_/video/7643115334769052936", image: "" },
  { platform: 'tiktok', date: "", title: "Antes vs Ahora", url: "https://www.tiktok.com/@carroceriaypintura_/video/7642470218303917330", image: "" },
  { platform: 'tiktok', date: "", title: "Antes vs Ahora", url: "https://www.tiktok.com/@carroceriaypintura_/video/7642470017019219208", image: "" },
  { platform: 'tiktok', date: "", title: "Antes vs Ahora", url: "https://www.tiktok.com/@carroceriaypintura_/video/7642469927001001234", image: "" },
  { platform: 'tiktok', date: "", title: "Antes vs Ahora", url: "https://www.tiktok.com/@carroceriaypintura_/video/7642469761078627592", image: "" },
  { platform: 'tiktok', date: "", title: "Antes vs Ahora", url: "https://www.tiktok.com/@carroceriaypintura_/video/7642469645668093192", image: "" },
  { platform: 'tiktok', date: "", title: "Antes vs Ahora", url: "https://www.tiktok.com/@carroceriaypintura_/video/7642469532136738066", image: "" },
  { platform: 'tiktok', date: "", title: "Antes vs Ahora", url: "https://www.tiktok.com/@carroceriaypintura_/video/7642469391174503687", image: "" },
  { platform: 'tiktok', date: "", title: "Antes vs Ahora", url: "https://www.tiktok.com/@carroceriaypintura_/video/7642469237088374034", image: "" },
  { platform: 'tiktok', date: "", title: "Antes vs Ahora Yukon", url: "https://www.tiktok.com/@carroceriaypintura_/video/7642469129571650834", image: "" },
  { platform: 'tiktok', date: "", title: "Gracias confían", url: "https://www.tiktok.com/@carroceriaypintura_/video/7641487978430319880", image: "" },
  { platform: 'tiktok', date: "", title: "Voltee miradas", url: "https://www.tiktok.com/@carroceriaypintura_/video/7632919050850471188", image: "" },
  { platform: 'tiktok', date: "", title: "Proceso resultado", url: "https://www.tiktok.com/@carroceriaypintura_/video/7632916012848925973", image: "" },
  { platform: 'tiktok', date: "", title: "Ford Escape", url: "https://www.tiktok.com/@carroceriaypintura_/video/7631958741956447509", image: "" },
  { platform: 'tiktok', date: "", title: "GMC Terrain guinda", url: "https://www.tiktok.com/@carroceriaypintura_/video/7631958282734783765", image: "" },
  { platform: 'tiktok', date: "", title: "Mustang pulido", url: "https://www.tiktok.com/@carroceriaypintura_/video/7631957357538413845", image: "" },
  { platform: 'tiktok', date: "", title: "sonido taller", url: "https://www.tiktok.com/@carroceriaypintura_/video/7620370116500294932", image: "" },
  { platform: 'tiktok', date: "", title: "Chevrolet viral", url: "https://www.tiktok.com/@carroceriaypintura_/video/7617938804493618453", image: "" },
  { platform: 'tiktok', date: "", title: "Sierrita", url: "https://www.tiktok.com/@carroceriaypintura_/video/7617681861887741202", image: "" },
  { platform: 'tiktok', date: "", title: "Hazlo bien", url: "https://www.tiktok.com/@carroceriaypintura_/video/7617546059858103560", image: "" },
  { platform: 'tiktok', date: "", title: "emoji", url: "https://www.tiktok.com/@carroceriaypintura_/video/7617499011787885831", image: "" },
  { platform: 'tiktok', date: "", title: "Tiempo no detiene", url: "https://www.tiktok.com/@carroceriaypintura_/video/7617498300794588423", image: "" },
  { platform: 'tiktok', date: "", title: "Fack", url: "https://www.tiktok.com/@carroceriaypintura_/video/7617386349703826696", image: "" },
  { platform: 'tiktok', date: "", title: "Jeep Sierra Tacoma", url: "https://www.tiktok.com/@carroceriaypintura_/video/7617381303154969874", image: "" },
  { platform: 'tiktok', date: "", title: "K5 Blazer Tahoe", url: "https://www.tiktok.com/@carroceriaypintura_/video/7617139395526741255", image: "" },
  { platform: 'tiktok', date: "", title: "Me la pelo", url: "https://www.tiktok.com/@carroceriaypintura_/video/7617137001665449224", image: "" },
  { platform: 'tiktok', date: "", title: "Explorer 2017", url: "https://www.tiktok.com/@carroceriaypintura_/video/7617133085926231314", image: "" },
  { platform: 'tiktok', date: "", title: "Motor quitar", url: "https://www.tiktok.com/@carroceriaypintura_/video/7617019373177474311", image: "" },
  { platform: 'tiktok', date: "", title: "Acabado Superior cerámico", url: "https://www.tiktok.com/@carroceriaypintura_/video/7615290579542478087", image: "" },
  { platform: 'tiktok', date: "", title: "Challenger Hellcat", url: "https://www.tiktok.com/@carroceriaypintura_/video/7612490844133690632", image: "" },
  { platform: 'tiktok', date: "", title: "Camaro", url: "https://www.tiktok.com/@carroceriaypintura_/video/7612489852633861383", image: "" },
  { platform: 'tiktok', date: "", title: "Charger espejo", url: "https://www.tiktok.com/@carroceriaypintura_/video/7612488670821485842", image: "" },
  { platform: 'tiktok', date: "", title: "Tornillo", url: "https://www.tiktok.com/@carroceriaypintura_/video/7611156024556358919", image: "" },
  { platform: 'tiktok', date: "", title: "Mazda 6 brillo", url: "https://www.tiktok.com/@carroceriaypintura_/photo/7604369259354983688", image: "" },
  { platform: 'tiktok', date: "", title: "Acabado Superior", url: "https://www.tiktok.com/@carroceriaypintura_/photo/7603451950532709639", image: "" },
  { platform: 'tiktok', date: "", title: "Tiempo no cura", url: "https://www.tiktok.com/@carroceriaypintura_/video/7601773290851552520", image: "" },
  { platform: 'tiktok', date: "", title: "Polish imperfecciones", url: "https://www.tiktok.com/@carroceriaypintura_/video/7600862238261447954", image: "" },
  { platform: 'tiktok', date: "", title: "Kia pintura quemada", url: "https://www.tiktok.com/@carroceriaypintura_/photo/7597849790952508679", image: "" },
  { platform: 'tiktok', date: "", title: "Gracias bendiciones", url: "https://www.tiktok.com/@carroceriaypintura_/photo/7596033684885523719", image: "" },
  { platform: 'tiktok', date: "", title: "sonido taller", url: "https://www.tiktok.com/@carroceriaypintura_/video/7595832561872555271", image: "" },
  { platform: 'tiktok', date: "", title: "sonido taller", url: "https://www.tiktok.com/@carroceriaypintura_/video/7595832463851638034", image: "" },
  { platform: 'tiktok', date: "", title: "sonido taller", url: "https://www.tiktok.com/@carroceriaypintura_/video/7595832317722250504", image: "" },
  { platform: 'tiktok', date: "", title: "sonido taller", url: "https://www.tiktok.com/@carroceriaypintura_/video/7595832312244243730", image: "" },
  { platform: 'tiktok', date: "", title: "sonido taller", url: "https://www.tiktok.com/@carroceriaypintura_/video/7595832141187960082", image: "" },
  { platform: 'tiktok', date: "", title: "sonido taller", url: "https://www.tiktok.com/@carroceriaypintura_/video/7595832036850486546", image: "" },
  { platform: 'tiktok', date: "", title: "sonido taller", url: "https://www.tiktok.com/@carroceriaypintura_/video/7595831974393040136", image: "" },
  { platform: 'tiktok', date: "", title: "Jeep Grand Cherokee", url: "https://www.tiktok.com/@carroceriaypintura_/video/7595622067429444882", image: "" },
  { platform: 'tiktok', date: "", title: "Cuánto cobrarías", url: "https://www.tiktok.com/@carroceriaypintura_/video/7595616954627525906", image: "" },
  { platform: 'tiktok', date: "", title: "Denali Golden Hour", url: "https://www.tiktok.com/@carroceriaypintura_/video/7595614442516270343", image: "" },
  { platform: 'tiktok', date: "", title: "Acabado Superior Polish", url: "https://www.tiktok.com/@carroceriaypintura_/video/7593404147806833927", image: "" },
  { platform: 'tiktok', date: "", title: "parati nogales", url: "https://www.tiktok.com/@carroceriaypintura_/video/7593198729822276871", image: "" },
  { platform: 'tiktok', date: "", title: "Pulidor limpia seca", url: "https://www.tiktok.com/@carroceriaypintura_/photo/7593026642860182792", image: "" },
  { platform: 'tiktok', date: "", title: "Lluvia polish interiores", url: "https://www.tiktok.com/@carroceriaypintura_/video/7593024027749354760", image: "" },
  { platform: 'tiktok', date: "", title: "Buenos días polish", url: "https://www.tiktok.com/@carroceriaypintura_/video/7592302923577822472", image: "" },
  { platform: 'tiktok', date: "", title: "Te amo Nogalitos", url: "https://www.tiktok.com/@carroceriaypintura_/video/7591954784979094802", image: "" },
  { platform: 'tiktok', date: "", title: "Polish cerámica shampoo", url: "https://www.tiktok.com/@carroceriaypintura_/video/7591293218151517458", image: "" },
  { platform: 'tiktok', date: "", title: "viral nogales", url: "https://www.tiktok.com/@carroceriaypintura_/video/7590811117979569416", image: "" },
  { platform: 'tiktok', date: "", title: "Tacoma", url: "https://www.tiktok.com/@carroceriaypintura_/video/7590805838810451218", image: "" },
  { platform: 'tiktok', date: "", title: "Polish cerámica", url: "https://www.tiktok.com/@carroceriaypintura_/video/7590804608449039623", image: "" },
  { platform: 'tiktok', date: "", title: "husky viral", url: "https://www.tiktok.com/@carroceriaypintura_/video/7590750070111259922", image: "" },
  { platform: 'tiktok', date: "", title: "Jeep Grand Cherokee", url: "https://www.tiktok.com/@carroceriaypintura_/video/7590746712461921554", image: "" },
  { platform: 'tiktok', date: "", title: "Carbones prender", url: "https://www.tiktok.com/@carroceriaypintura_/video/7590742081128189191", image: "" },
  { platform: 'tiktok', date: "", title: "Polish cerámica shampoo", url: "https://www.tiktok.com/@carroceriaypintura_/video/7590738060061478151", image: "" },
  { platform: 'tiktok', date: "", title: "Silverado", url: "https://www.tiktok.com/@carroceriaypintura_/video/7590703280217459976", image: "" },
  { platform: 'tiktok', date: "", title: "Ram 1500", url: "https://www.tiktok.com/@carroceriaypintura_/video/7590692475367443720", image: "" },
  { platform: 'tiktok', date: "", title: "Honda", url: "https://www.tiktok.com/@carroceriaypintura_/video/7590687443368594706", image: "" },
  { platform: 'tiktok', date: "", title: "Agua feo", url: "https://www.tiktok.com/@carroceriaypintura_/video/7590647335462472967", image: "" },
  { platform: 'tiktok', date: "", title: "viral nogales plomeria", url: "https://www.tiktok.com/@carroceriaypintura_/video/7589864516423388423", image: "" },
  { platform: 'tiktok', date: "", title: "viral nogales", url: "https://www.tiktok.com/@carroceriaypintura_/video/7589863357889400072", image: "" },
  { platform: 'tiktok', date: "", title: "limpieza casas", url: "https://www.tiktok.com/@carroceriaypintura_/video/7589862781269118215", image: "" },
  { platform: 'tiktok', date: "", title: "ceramics antes despues", url: "https://www.tiktok.com/@carroceriaypintura_/video/7589752468154748167", image: "" },
  { platform: 'tiktok', date: "", title: "Ni suerte piedras", url: "https://www.tiktok.com/@carroceriaypintura_/video/7589139224381639944", image: "" },
  { platform: 'tiktok', date: "", title: "shampoo fusion ford", url: "https://www.tiktok.com/@carroceriaypintura_/video/7588581702654627090", image: "" },
  { platform: 'tiktok', date: "", title: "Shampoo polish cerámica muebles", url: "https://www.tiktok.com/@carroceriaypintura_/video/7588578863798799634", image: "" },
  { platform: 'tiktok', date: "", title: "Polish cerámica tacoma", url: "https://www.tiktok.com/@carroceriaypintura_/video/7587550317206686984", image: "" },
  { platform: 'tiktok', date: "", title: "Cerámica shampoo tacoma", url: "https://www.tiktok.com/@carroceriaypintura_/video/7587549415582436616", image: "" },
  { platform: 'tiktok', date: "", title: "Limpieza muebles domicilio", url: "https://www.tiktok.com/@carroceriaypintura_/video/7586948906601254152", image: "" },
  { platform: 'tiktok', date: "", title: "Polish cerámica civic", url: "https://www.tiktok.com/@carroceriaypintura_/video/7586945318898486546", image: "" },
  { platform: 'tiktok', date: "", title: "Polish shampoo fusion", url: "https://www.tiktok.com/@carroceriaypintura_/video/7586943869661580552", image: "" },
  { platform: 'tiktok', date: "", title: "sonido taller", url: "https://www.tiktok.com/@carroceriaypintura_/video/7585992879370259719", image: "" },
  { platform: 'tiktok', date: "", title: "Polish cerámica nissan", url: "https://www.tiktok.com/@carroceriaypintura_/video/7585861066148662536", image: "" },
  { platform: 'tiktok', date: "", title: "nogales ceramics polish", url: "https://www.tiktok.com/@carroceriaypintura_/photo/7583823980088380680", image: "" },
  { platform: 'tiktok', date: "", title: "ceramics", url: "https://www.tiktok.com/@carroceriaypintura_/video/7583801594894961928", image: "" },
  { platform: 'tiktok', date: "", title: "nogales Peso Pluma", url: "https://www.tiktok.com/@carroceriaypintura_/video/7583801112503848200", image: "" },
  { platform: 'tiktok', date: "", title: "Polish Faros", url: "https://www.tiktok.com/@carroceriaypintura_/video/7583799691016457490", image: "" },
  { platform: 'tiktok', date: "", title: "Acabado Superior tacoma", url: "https://www.tiktok.com/@carroceriaypintura_/video/7583780097405095186", image: "" },
  { platform: 'tiktok', date: "", title: "viral tacoma", url: "https://www.tiktok.com/@carroceriaypintura_/video/7565749563299007762", image: "" },
  { platform: 'tiktok', date: "", title: "Detallados domicilio", url: "https://www.tiktok.com/@carroceriaypintura_/video/7564622245633756424", image: "" },
  { platform: 'tiktok', date: "", title: "Escape pintura", url: "https://www.tiktok.com/@carroceriaypintura_/video/7564449228135730439", image: "" },
  { platform: 'tiktok', date: "", title: "Home detailing", url: "https://www.tiktok.com/@carroceriaypintura_/video/7564444501335362824", image: "" },
  { platform: 'tiktok', date: "", title: "Por amor al arte", url: "https://www.tiktok.com/@carroceriaypintura_/video/7563548740770893074", image: "" },
  { platform: 'tiktok', date: "", title: "Polish encerados domicilio", url: "https://www.tiktok.com/@carroceriaypintura_/video/7563469319166856456", image: "" },
  { platform: 'tiktok', date: "", title: "Detallados domicilio", url: "https://www.tiktok.com/@carroceriaypintura_/video/7559225783118597394", image: "" },
  { platform: 'tiktok', date: "", title: "Detallados domicilio", url: "https://www.tiktok.com/@carroceriaypintura_/video/7559223935833853191", image: "" },
  { platform: 'tiktok', date: "", title: "Detallados domicilio", url: "https://www.tiktok.com/@carroceriaypintura_/video/7559222855464946951", image: "" },
  { platform: 'tiktok', date: "", title: "Detallados domicilio", url: "https://www.tiktok.com/@carroceriaypintura_/video/7559220582215191826", image: "" },
  { platform: 'instagram', date: "11 oct 2026", title: "✨ **¡Dale a tu carro el brillo y la protección que merece!** ✨", url: "https://www.instagram.com/p/DeWMkuoIJeb/", image: "https://www.instagram.com/p/DeWMkuoIJeb/media/?size=l" },
  { platform: 'instagram', date: "29 sep 2026", title: "📍¿No sabes cómo llegar a nuestro taller? Aquí te mostramos el ca", url: "https://www.instagram.com/reel/Dd4OZEWKWTg/", image: "https://www.instagram.com/p/Dd4OZEWKWTg/media/?size=l" },
  { platform: 'instagram', date: "26 sep 2026", title: "Bronco 2023", url: "https://www.instagram.com/p/Ddw1vKVHy6T/", image: "https://www.instagram.com/p/Ddw1vKVHy6T/media/?size=l" },
  { platform: 'instagram', date: "26 sep 2026", title: "Cambio de color completo ✨", url: "https://www.instagram.com/p/Ddw0fI1nx39/", image: "https://www.instagram.com/p/Ddw0fI1nx39/media/?size=l" },
  { platform: 'instagram', date: "26 sep 2026", title: "🔧✨ Defensa reparada, pintada y pulida en esta Traverse. También", url: "https://www.instagram.com/reel/DdvoBiJqr2N/", image: "https://www.instagram.com/p/DdvoBiJqr2N/media/?size=l" },
  { platform: 'instagram', date: "26 sep 2026", title: "Lastima que solo quiso el puro cofre😤", url: "https://www.instagram.com/p/DdvngMglSIV/", image: "https://www.instagram.com/p/DdvngMglSIV/media/?size=l" },
  { platform: 'instagram', date: "26 sep 2026", title: "🔧✨ ¡De regreso como nuevo!", url: "https://www.instagram.com/p/Ddvm1jRFQMZ/", image: "https://www.instagram.com/p/Ddvm1jRFQMZ/media/?size=l" },
  { platform: 'instagram', date: "22 sep 2026", title: "Trabajo del taller", url: "https://www.instagram.com/p/DdncgcBjjf-/", image: "https://www.instagram.com/p/DdncgcBjjf-/media/?size=l" },
  { platform: 'instagram', date: "22 sep 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DdmNzo-xExt/", image: "https://www.instagram.com/p/DdmNzo-xExt/media/?size=l" },
  { platform: 'instagram', date: "22 sep 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DdmMefiKxyE/", image: "https://www.instagram.com/p/DdmMefiKxyE/media/?size=l" },
  { platform: 'facebook', date: "18 sep 2026", title: "Trabajo del taller", url: "https://facebook.com/reel/1397078455278551/", image: "https://scontent-iad3-1.xx.fbcdn.net/v/t51.82787-15/813650441_17937231453364740_6587946247668902474_n.jpg?_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=a27664&_nc_ohc=ZhjaZjngZRIQ7kNvwH3RIjn&_nc_oc=AdqsrfqKOJS96YY7avHuNiu17Pjk9cesoovGnpW5JVelGrCeJWqMIOvcwIJNNwZ3jz8rRYLq00hGpQ6KtdWHiR5y&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=-oF-s3GDFRmVvUSDj7r9nQ&_nc_ss=7930f&oh=00_AQXv5T_yNfe3h0pEJaItTMx4ZV4Jd8gUgqjABbImXivIWw&oe=6B29DFEE" },
  { platform: 'instagram', date: "18 sep 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DdcHhNfKDvh/", image: "https://www.instagram.com/p/DdcHhNfKDvh/media/?size=l" },
  { platform: 'instagram', date: "18 sep 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DdbzI2TRE2B/", image: "https://www.instagram.com/p/DdbzI2TRE2B/media/?size=l" },
  { platform: 'facebook', date: "18 sep 2026", title: "Servicio a domicilio Nogales", url: "https://facebook.com/reel/2602009923580345/", image: "https://scontent-iad3-2.xx.fbcdn.net/v/t51.82787-15/813976631_17937154971364740_3189491003750292038_n.jpg?_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=a27664&_nc_ohc=hgSlhYg4-gcQ7kNvwHuQr0v&_nc_oc=AdrRKnb-v_gMOJiXlRpoIeToRPfAlegzSWtptOR3s_W5yDuhGEMpsj0I78jkm8eqLbKYFLKJyXV9R-sPabJw2usB&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=H2OdkvNwy9Pwnphh6l6WrQ&_nc_ss=7930f&oh=00_AQU5jNjrERajJ0rO5XmBtRR-_koNYdheiafoVZeI3uObNw&oe=6B29F529" },
  { platform: 'instagram', date: "17 sep 2026", title: "Servicio a domicilio Nogales", url: "https://www.instagram.com/reel/Ddajvz7qNT6/", image: "https://www.instagram.com/p/Ddajvz7qNT6/media/?size=l" },
  { platform: 'instagram', date: "16 sep 2026", title: "Taller de Carrocería y Pintura | Nogales, Sonora", url: "https://www.instagram.com/p/DdV0bdWG6WP/", image: "https://www.instagram.com/p/DdV0bdWG6WP/media/?size=l" },
  { platform: 'instagram', date: "16 sep 2026", title: "Ay quedo", url: "https://www.instagram.com/reel/DdVueojqg7K/", image: "https://www.instagram.com/p/DdVueojqg7K/media/?size=l" },
  { platform: 'instagram', date: "16 sep 2026", title: "Me pongo nervioso con la gente❌️", url: "https://www.instagram.com/reel/DdVsdfDqRJm/", image: "https://www.instagram.com/p/DdVsdfDqRJm/media/?size=l" },
  { platform: 'instagram', date: "15 sep 2026", title: "Taller de Carrocería y Pintura | Nogales, Sonora", url: "https://www.instagram.com/p/DdUmjtsH3zj/", image: "https://www.instagram.com/p/DdUmjtsH3zj/media/?size=l" },
  { platform: 'instagram', date: "15 sep 2026", title: "Taller de Carrocería y Pintura | Nogales Sonora", url: "https://www.instagram.com/reel/DdUL6Q4Ro0_/", image: "https://www.instagram.com/p/DdUL6Q4Ro0_/media/?size=l" },
  { platform: 'facebook', date: "14 sep 2026", title: "¿Tu carro se ve cansado, opaco o con la defensa raspada? 😮‍💨 Así", url: "https://facebook.com/61585396411916/posts/pfbid0uzWrfU8bHCsFsyAp9iBBoG1DTzg3yNQnskk5SsEhvAqVGbE5pfXXJL7XZEoYrXtVl/", image: "https://scontent-dfw5-1.xx.fbcdn.net/v/t39.30808-6/810659415_122145216105179880_1500943909952338017_n.jpg?stp=dst-jpg_tt6&cstp=mx1153x2048&ctp=p600x600&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=b96d88&_nc_ohc=T0DRmZVgpnUQ7kNvwGF4pzw&_nc_oc=AdpJYHaL4XbUAPahamIBLA5J3mDnjcJj8ebc7Fvx4wP2keyuPV5fia0TG1qkt50M18gY6H9a7jCzJMwYyzojYzFo&_nc_zt=23&_nc_ht=scontent-dfw5-1.xx&_nc_gid=DOckS2BNlGRUtupqgVTrKw&_nc_ss=7930f&oh=00_AQXQ0ZWDDgQ-bX6vPt-HAbTdAa59tXAgSZYB4YqvssWUFA&oe=6B29DDF3" },
  { platform: 'instagram', date: "28 ago 2026", title: "🚨PULIDO PROFESIONAL + NANO CERÁMICA CON  GRAFENO🚨", url: "https://www.instagram.com/p/DcmiZozgZ4o/", image: "https://www.instagram.com/p/DcmiZozgZ4o/media/?size=l" },
  { platform: 'facebook', date: "26 ago 2026", title: "📍 Servicio profesional en Nogales. 📩 Cotizaciones sin compromiso", url: "https://facebook.com/reel/2540236523120399/", image: "https://scontent-den2-1.xx.fbcdn.net/v/t15.5256-10/785233860_1959440104741163_1428850719046606362_n.jpg?_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=596eb7&_nc_ohc=2GT4D7QOhEEQ7kNvwFrI3xY&_nc_oc=AdqZxzeVlospJEc9tp2zoru6Xc_YP6yYzn149_zUAVRj3NFv56ltDl-vn6BblIo5e9RR9NS4la8bj_zReR-XzsKw&_nc_zt=23&_nc_ht=scontent-den2-1.xx&_nc_gid=oJ-wVJQ1fCMLKVOFX9jX0w&_nc_ss=7930f&oh=00_AQVr7tt6XwZqhmw2t2bGCK_cfUK7D295SZRSK8n_dY9lFg&oe=6B29CF83" },
  { platform: 'instagram', date: "12 ago 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/Db-Dr7ZuVw9/", image: "https://www.instagram.com/p/Db-Dr7ZuVw9/media/?size=l" },
  { platform: 'instagram', date: "12 ago 2026", title: "Taller De Carroceria y Pintura", url: "https://www.instagram.com/p/Db96oW-FA-I/", image: "https://www.instagram.com/p/Db96oW-FA-I/media/?size=l" },
  { platform: 'instagram', date: "12 ago 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/Db9ESm_KFcD/", image: "https://www.instagram.com/p/Db9ESm_KFcD/media/?size=l" },
  { platform: 'instagram', date: "12 ago 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/Db8asRFRijb/", image: "https://www.instagram.com/p/Db8asRFRijb/media/?size=l" },
  { platform: 'instagram', date: "11 ago 2026", title: "📍Cualquier golpe, corrosión o reparación adicional se cotiza por", url: "https://www.instagram.com/reel/Db6R0ELqTHM/", image: "https://www.instagram.com/p/Db6R0ELqTHM/media/?size=l" },
  { platform: 'instagram', date: "11 ago 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/Db6RsO5qlPI/", image: "https://www.instagram.com/p/Db6RsO5qlPI/media/?size=l" },
  { platform: 'instagram', date: "11 ago 2026", title: "🚨Buenas tardes! Así es, el servicio incluye el pulido para elimi", url: "https://www.instagram.com/reel/Db5G4IqqmaW/", image: "https://www.instagram.com/p/Db5G4IqqmaW/media/?size=l" },
  { platform: 'instagram', date: "11 ago 2026", title: "📍Cualquier golpe, corrosión o reparación adicional se cotiza por", url: "https://www.instagram.com/reel/Db5GhkWKqf3/", image: "https://www.instagram.com/p/Db5GhkWKqf3/media/?size=l" },
  { platform: 'instagram', date: "11 ago 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/Db5GanRqwy_/", image: "https://www.instagram.com/p/Db5GanRqwy_/media/?size=l" },
  { platform: 'instagram', date: "11 ago 2026", title: "Taller de Carrocería", url: "https://www.instagram.com/reel/Db5FTyPK6IL/", image: "https://www.instagram.com/p/Db5FTyPK6IL/media/?size=l" },
  { platform: 'instagram', date: "8 ago 2026", title: "Taller de Carrocería Genesis", url: "https://www.instagram.com/p/Dbyp_oaDX7_/", image: "https://www.instagram.com/p/Dbyp_oaDX7_/media/?size=l" },
  { platform: 'instagram', date: "7 ago 2026", title: "🚕🔥 ¡PROMOCIÓN ESPECIAL PARA TAXIS!", url: "https://www.instagram.com/p/DbwHKPjn5IO/", image: "https://www.instagram.com/p/DbwHKPjn5IO/media/?size=l" },
  { platform: 'instagram', date: "7 ago 2026", title: "Una Chevrolet Colorado que no pasa desapercibida. 🔥💨", url: "https://www.instagram.com/reel/DbwFtaMK0MF/", image: "https://www.instagram.com/p/DbwFtaMK0MF/media/?size=l" },
  { platform: 'instagram', date: "30 jul 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DbbU0PPKSzX/", image: "https://www.instagram.com/p/DbbU0PPKSzX/media/?size=l" },
  { platform: 'instagram', date: "27 jul 2026", title: "No hubo tiempo de calentar. Empezamos la semana al chingazo🚨", url: "https://www.instagram.com/reel/DbUozyVKfU9/", image: "https://www.instagram.com/p/DbUozyVKfU9/media/?size=l" },
  { platform: 'instagram', date: "27 jul 2026", title: "Así fue el proceso de este Chevrolet Malibu: desde la reparación", url: "https://www.instagram.com/reel/DbUnL_OqvBT/", image: "https://www.instagram.com/p/DbUnL_OqvBT/media/?size=l" },
  { platform: 'instagram', date: "27 jul 2026", title: "Taller de Carrocería y Pintura", url: "https://www.instagram.com/p/DbSYRs2Djmd/", image: "https://www.instagram.com/p/DbSYRs2Djmd/media/?size=l" },
  { platform: 'instagram', date: "24 jul 2026", title: "¿Tu carro perdió el brillo? ¿Tiene golpes, rayones o una pintura", url: "https://www.instagram.com/p/DbKtDr-FZxs/", image: "https://www.instagram.com/p/DbKtDr-FZxs/media/?size=l" },
  { platform: 'instagram', date: "24 jul 2026", title: "Otro proyecto entregado", url: "https://www.instagram.com/reel/DbKrchpqebG/", image: "https://www.instagram.com/p/DbKrchpqebG/media/?size=l" },
  { platform: 'facebook', date: "23 jul 2026", title: "Restauramos la presencia de tu vehículo. Calidad, precisión y at", url: "https://facebook.com/61585396411916/posts/pfbid0vhFXtJHdQ9hW3CmLivFKfe5Pr7iGWnfsLPgnXsYAs1xzCjZXTTf3s8EM4t3KAtCAl/", image: "https://scontent-atl3-1.xx.fbcdn.net/v/t39.30808-6/753557054_122138186223179880_5305314091051904915_n.jpg?stp=dst-jpg_tt6&cstp=mx1153x2048&ctp=p600x600&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=b96d88&_nc_ohc=Bif18fK8c0wQ7kNvwFAR1jX&_nc_oc=Adq1V77UXjfM5EYwailsA89NxUo0dkxJgBbfAK0lVaYxHVL7SPpIzkISZAhH3XocoT7CPW_x2oKXTpIk_Kc3-0xt&_nc_zt=23&_nc_ht=scontent-atl3-1.xx&_nc_gid=d1qW8NPrk0ZrudShb2CYVQ&_nc_ss=7930f&oh=00_AQU5g8u52tzC1GaxsIkxTYwzR0MPnE16IwUUgLzelAqutA&oe=6B29F4DA" },
  { platform: 'instagram', date: "20 jul 2026", title: "Taller de Carrocería y Pintura", url: "https://www.instagram.com/p/DbAhhlulTN-/", image: "https://www.instagram.com/p/DbAhhlulTN-/media/?size=l" },
  { platform: 'instagram', date: "17 jul 2026", title: "¡Dale a tu auto el cuidado que se merece en Taller de Carrocería", url: "https://www.instagram.com/reel/Da658RVKtii/", image: "https://www.instagram.com/p/Da658RVKtii/media/?size=l" },
  { platform: 'instagram', date: "17 jul 2026", title: "¡Dale a tu auto el cuidado que se merece en Taller de Carrocería", url: "https://www.instagram.com/p/Da6411Ll171/", image: "https://www.instagram.com/p/Da6411Ll171/media/?size=l" },
  { platform: 'instagram', date: "11 jul 2026", title: "¡Dale a tu auto el cuidado que se merece en Taller de Carrocería", url: "https://www.instagram.com/reel/Dap-AvWRoN_/", image: "https://www.instagram.com/p/Dap-AvWRoN_/media/?size=l" },
  { platform: 'instagram', date: "9 jul 2026", title: "✅ Carrocería y Pintura:", url: "https://www.instagram.com/p/DamDK1Wx2Wl/", image: "https://www.instagram.com/p/DamDK1Wx2Wl/media/?size=l" },
  { platform: 'instagram', date: "8 jul 2026", title: "¿Por qué elegirnos?", url: "https://www.instagram.com/p/DaiPCXJqst4/", image: "https://www.instagram.com/p/DaiPCXJqst4/media/?size=l" },
  { platform: 'instagram', date: "7 jul 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/Dagpjf1Kz1Q/", image: "https://www.instagram.com/p/Dagpjf1Kz1Q/media/?size=l" },
  { platform: 'instagram', date: "4 jul 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DaXSnZ4KD78/", image: "https://www.instagram.com/p/DaXSnZ4KD78/media/?size=l" },
  { platform: 'instagram', date: "4 jul 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DaXR5NNKySj/", image: "https://www.instagram.com/p/DaXR5NNKySj/media/?size=l" },
  { platform: 'instagram', date: "3 jul 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DaV9PImqiVr/", image: "https://www.instagram.com/p/DaV9PImqiVr/media/?size=l" },
  { platform: 'instagram', date: "3 jul 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DaV8nDsK6hL/", image: "https://www.instagram.com/p/DaV8nDsK6hL/media/?size=l" },
  { platform: 'instagram', date: "2 jul 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DaUauNwuov9/", image: "https://www.instagram.com/p/DaUauNwuov9/media/?size=l" },
  { platform: 'instagram', date: "2 jul 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DaUakHgOvNN/", image: "https://www.instagram.com/p/DaUakHgOvNN/media/?size=l" },
  { platform: 'instagram', date: "2 jul 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DaUaWwCOSO1/", image: "https://www.instagram.com/p/DaUaWwCOSO1/media/?size=l" },
  { platform: 'instagram', date: "2 jul 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DaUaSaTOvXu/", image: "https://www.instagram.com/p/DaUaSaTOvXu/media/?size=l" },
  { platform: 'instagram', date: "2 jul 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DaUaMG_uMU8/", image: "https://www.instagram.com/p/DaUaMG_uMU8/media/?size=l" },
  { platform: 'instagram', date: "2 jul 2026", title: "🔧 Nuestros Servicios", url: "https://www.instagram.com/reel/DaTwbrIqiq4/", image: "https://www.instagram.com/p/DaTwbrIqiq4/media/?size=l" },
  { platform: 'instagram', date: "27 jun 2026", title: "✨ Corrección de pintura profesional en Tesla ✨", url: "https://www.instagram.com/reel/DaGaEy2FYbV/", image: "https://www.instagram.com/p/DaGaEy2FYbV/media/?size=l" },
  { platform: 'instagram', date: "27 jun 2026", title: "✨ Corrección de pintura profesional en Tesla ✨", url: "https://www.instagram.com/reel/DaGWQAiqQqG/", image: "https://www.instagram.com/p/DaGWQAiqQqG/media/?size=l" },
  { platform: 'instagram', date: "25 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DaB5sK-qvlZ/", image: "https://www.instagram.com/p/DaB5sK-qvlZ/media/?size=l" },
  { platform: 'facebook', date: "24 jun 2026", title: "Corrección de pintura | Pulidos | Recubrimientos | Restauración", url: "https://facebook.com/reel/2265064504235078/", image: "https://scontent-mia3-2.xx.fbcdn.net/v/t15.5256-10/730171424_1001631175954568_208070224799685978_n.jpg?_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=596eb7&_nc_ohc=f88qA04RzjoQ7kNvwFx7RHA&_nc_oc=AdoaAi146ol8v9_01eA7Uk6Rqq6AgrPAjzl5EMnEpCMPBrFWwOkecTfm5m8uvocALAF4pGJy-jumcekXzgEOlOM1&_nc_zt=23&_nc_ht=scontent-mia3-2.xx&_nc_gid=QWqC4fBtzhz6OcokI9ij3g&_nc_ss=7930f&oh=00_AQVGGS_ddaFRHOmGiyPbw8KTWxI0B4ggg9R_ktD2cgdA5g&oe=6B29D362" },
  { platform: 'instagram', date: "23 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DZ7p2vUxOv4/", image: "https://www.instagram.com/p/DZ7p2vUxOv4/media/?size=l" },
  { platform: 'instagram', date: "23 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DZ7Z0m-RqWS/", image: "https://www.instagram.com/p/DZ7Z0m-RqWS/media/?size=l" },
  { platform: 'instagram', date: "23 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DZ7WU3kRZMi/", image: "https://www.instagram.com/p/DZ7WU3kRZMi/media/?size=l" },
  { platform: 'instagram', date: "20 jun 2026", title: "🎉 ¡PROMOCIÓN ESPECIAL DEL DÍA DEL PADRE! 👨‍🔧🚗", url: "https://www.instagram.com/reel/DZ1fh18qI8m/", image: "https://www.instagram.com/p/DZ1fh18qI8m/media/?size=l" },
  { platform: 'instagram', date: "20 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DZ1dLpVqukd/", image: "https://www.instagram.com/p/DZ1dLpVqukd/media/?size=l" },
  { platform: 'instagram', date: "18 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DZumZt6RHil/", image: "https://www.instagram.com/p/DZumZt6RHil/media/?size=l" },
  { platform: 'instagram', date: "15 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DZoY7cAKQf1/", image: "https://www.instagram.com/p/DZoY7cAKQf1/media/?size=l" },
  { platform: 'instagram', date: "13 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/p/DZjX664jsMJ/", image: "https://www.instagram.com/p/DZjX664jsMJ/media/?size=l" },
  { platform: 'instagram', date: "13 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/p/DZhS9iTE_w4/", image: "https://www.instagram.com/p/DZhS9iTE_w4/media/?size=l" },
  { platform: 'instagram', date: "12 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DZgvBNdKbIC/", image: "https://www.instagram.com/p/DZgvBNdKbIC/media/?size=l" },
  { platform: 'instagram', date: "11 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DZdSeRLKcq5/", image: "https://www.instagram.com/p/DZdSeRLKcq5/media/?size=l" },
  { platform: 'instagram', date: "10 jun 2026", title: "Detallado y Restauración Automotriz Profesional | Polish, Recubr", url: "https://www.instagram.com/reel/DZb4oRxOD2B/", image: "https://www.instagram.com/p/DZb4oRxOD2B/media/?size=l" },
  { platform: 'instagram', date: "10 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DZb3O28uJAS/", image: "https://www.instagram.com/p/DZb3O28uJAS/media/?size=l" },
  { platform: 'instagram', date: "9 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DZZDjMQK21i/", image: "https://www.instagram.com/p/DZZDjMQK21i/media/?size=l" },
  { platform: 'instagram', date: "9 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/p/DZY8tg7F83p/", image: "https://www.instagram.com/p/DZY8tg7F83p/media/?size=l" },
  { platform: 'instagram', date: "9 jun 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DZY7aowqXul/", image: "https://www.instagram.com/p/DZY7aowqXul/media/?size=l" },
  { platform: 'instagram', date: "9 jun 2026", title: "Trabajo del taller", url: "https://www.instagram.com/p/DZY7OMIqpV1/", image: "https://www.instagram.com/p/DZY7OMIqpV1/media/?size=l" },
  { platform: 'instagram', date: "4 jun 2026", title: "🛻 Dale a tu pickup la protección que merece", url: "https://www.instagram.com/p/DZLBt-QkXCz/", image: "https://www.instagram.com/p/DZLBt-QkXCz/media/?size=l" },
  { platform: 'instagram', date: "3 jun 2026", title: "💎 Mercedes-Benz GLE AMG", url: "https://www.instagram.com/reel/DZJ5WfFObYg/", image: "https://www.instagram.com/p/DZJ5WfFObYg/media/?size=l" },
  { platform: 'instagram', date: "3 jun 2026", title: "💎 Mercedes-Benz GLE AMG", url: "https://www.instagram.com/reel/DZJr2GQKqoL/", image: "https://www.instagram.com/p/DZJr2GQKqoL/media/?size=l" },
  { platform: 'facebook', date: "27 may 2026", title: "Detallado y Restauración Automotriz Profesional | Polish, Recubr", url: "https://facebook.com/reel/1508427654292388/", image: "https://scontent-mia5-2.xx.fbcdn.net/v/t15.5256-10/708042493_26721941507476352_6558373770153433060_n.jpg?_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=a27664&_nc_ohc=SuATa28Xrb0Q7kNvwGN5qL1&_nc_oc=AdokNQGViKrnUrO9fleei476SX72YF9n4a9xNBnxkgm6Nsu6NvpMO9zeYSyy7szI0aeUWhLp0_MCkqwH-4yDC35v&_nc_zt=23&_nc_ht=scontent-mia5-2.xx&_nc_gid=MHbXXR4E7-NQWuBeRayz9Q&_nc_ss=7930f&oh=00_AQUXPE7a1qztsiSsJmLW-rOo1XEfLoqqK4Vv60BiTP0Y8w&oe=6B29F999" },
  { platform: 'instagram', date: "27 may 2026", title: "🚘🎨 ¿Golpes, rayones o piezas dañadas?", url: "https://www.instagram.com/reel/DY3HtTKKihB/", image: "https://www.instagram.com/p/DY3HtTKKihB/media/?size=l" },
  { platform: 'instagram', date: "23 may 2026", title: "Silverado 95’ 💙", url: "https://www.instagram.com/reel/DYr9-M4RCtA/", image: "https://www.instagram.com/p/DYr9-M4RCtA/media/?size=l" },
  { platform: 'instagram', date: "19 may 2026", title: "Detallado y Restauración Automotriz Profesional | Polish, Recubr", url: "https://www.instagram.com/p/DYi5V2aKSvb/", image: "https://www.instagram.com/p/DYi5V2aKSvb/media/?size=l" },
  { platform: 'instagram', date: "18 may 2026", title: "Gracias a quienes regresan y siguen confiando en nuestro trabajo", url: "https://www.instagram.com/reel/DYgi5Jgu_A2/", image: "https://www.instagram.com/p/DYgi5Jgu_A2/media/?size=l" },
  { platform: 'instagram', date: "9 may 2026", title: "✨ Toyota Corolla 2022 Blanco ✨", url: "https://www.instagram.com/reel/DYH2-u6jtWD/", image: "https://www.instagram.com/p/DYH2-u6jtWD/media/?size=l" },
  { platform: 'instagram', date: "24 abr 2026", title: "No es perfección es evolución. Se falla, pero no se repite⏱️💎", url: "https://www.instagram.com/reel/DXig_HTqipd/", image: "https://www.instagram.com/p/DXig_HTqipd/media/?size=l" },
  { platform: 'instagram', date: "23 abr 2026", title: "¿Quieres que tu carro voltee miradas? 👀🔥", url: "https://www.instagram.com/reel/DXeqaH-Kw1u/", image: "https://www.instagram.com/p/DXeqaH-Kw1u/media/?size=l" },
  { platform: 'instagram', date: "20 abr 2026", title: "De opaco a espejo 🔥✨", url: "https://www.instagram.com/reel/DXX-3jeKdM8/", image: "https://www.instagram.com/p/DXX-3jeKdM8/media/?size=l" },
  { platform: 'instagram', date: "20 abr 2026", title: "Beyond Gloss", url: "https://www.instagram.com/reel/DXXLHwYx9xN/", image: "https://www.instagram.com/p/DXXLHwYx9xN/media/?size=l" },
  { platform: 'instagram', date: "17 abr 2026", title: "“Sin palabras, solo hechos.”", url: "https://www.instagram.com/reel/DXP2891KRh8/", image: "https://www.instagram.com/p/DXP2891KRh8/media/?size=l" },
  { platform: 'instagram', date: "17 abr 2026", title: "Brillando como debe ✨", url: "https://www.instagram.com/reel/DXP0mesKhwy/", image: "https://www.instagram.com/p/DXP0mesKhwy/media/?size=l" },
  { platform: 'instagram', date: "17 abr 2026", title: "Nissan Sentra 2015 listo para brillar como nunca ✨🔥Aplicamos rec", url: "https://www.instagram.com/reel/DXPyphkqVqc/", image: "https://www.instagram.com/p/DXPyphkqVqc/media/?size=l" },
  { platform: 'instagram', date: "7 abr 2026", title: "Prestige in motion🔝💎💎", url: "https://www.instagram.com/reel/DW1_KNUDEkD/", image: "https://www.instagram.com/p/DW1_KNUDEkD/media/?size=l" },
  { platform: 'instagram', date: "2 abr 2026", title: "⚠️ Cuidados Vitales", url: "https://www.instagram.com/p/DWp96qzCupj/", image: "https://www.instagram.com/p/DWp96qzCupj/media/?size=l" },
  { platform: 'instagram', date: "16 mar 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DV9IlcJEQhw/", image: "https://www.instagram.com/p/DV9IlcJEQhw/media/?size=l" },
  { platform: 'instagram', date: "16 mar 2026", title: "Trabajo del taller", url: "https://www.instagram.com/p/DV9IXYhEYuV/", image: "https://www.instagram.com/p/DV9IXYhEYuV/media/?size=l" },
  { platform: 'instagram', date: "16 mar 2026", title: "Detallado y Restauración Automotriz Profesional | Polish, Recubr", url: "https://www.instagram.com/reel/DV9Gb5akZaG/", image: "https://www.instagram.com/p/DV9Gb5akZaG/media/?size=l" },
  { platform: 'instagram', date: "16 mar 2026", title: "Se reconoce el aporte de conocimiento y trabajo realizado", url: "https://www.instagram.com/reel/DV9GQ12kRuu/", image: "https://www.instagram.com/p/DV9GQ12kRuu/media/?size=l" },
  { platform: 'instagram', date: "16 mar 2026", title: "Por qué elegir Acabado Superior?", url: "https://www.instagram.com/reel/DV9FzOwkT7-/", image: "https://www.instagram.com/p/DV9FzOwkT7-/media/?size=l" },
  { platform: 'facebook', date: "16 mar 2026", title: "✅ Pulido de corrección (Elimina rayones y opacidad). ✅ Recubrimi", url: "https://facebook.com/reel/1230344242590444/", image: "https://scontent-mia5-1.xx.fbcdn.net/v/t15.5256-10/895648878_4611970872410867_6899149154037292022_n.avif?_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=a27664&_nc_ohc=eCTx0A1KSnIQ7kNvwH-mVNi&_nc_oc=AdoVY3YJGLYLQmSc1kIV7n8jr0RNTQHikassvgXLsP4A1un4TnrdAymfvApRPoeR8ro3OD546gcfukEtpywVgsj9&_nc_zt=23&_nc_ht=scontent-mia5-1.xx&_nc_gid=CjGN3pwHDvGiC04RZ7M5-A&_nc_ss=7930f&oh=00_AQVkA2lj7TInALFLx1c0kBoNgW-c7n38WJEsW7CgB1sEpw&oe=6B29CF83" },
  { platform: 'instagram', date: "15 mar 2026", title: "Acabado Superior", url: "https://www.instagram.com/reel/DV7TxBUCpLo/", image: "https://www.instagram.com/p/DV7TxBUCpLo/media/?size=l" },
  { platform: 'instagram', date: "9 mar 2026", title: "Acabado Superior: Estética Automotriz. ✨", url: "https://www.instagram.com/reel/DVrjs44EgVs/", image: "https://www.instagram.com/p/DVrjs44EgVs/media/?size=l" },
  { platform: 'instagram', date: "1 mar 2026", title: "Espejo real. Aquí no ocupamos filtros de Instagram. 💎", url: "https://www.instagram.com/reel/DVXaaxQioVh/", image: "https://www.instagram.com/p/DVXaaxQioVh/media/?size=l" },
  { platform: 'instagram', date: "1 mar 2026", title: "Resaltando. 🚩", url: "https://www.instagram.com/reel/DVXZPEFioJQ/", image: "https://www.instagram.com/p/DVXZPEFioJQ/media/?size=l" },
  { platform: 'instagram', date: "1 mar 2026", title: "Negro profundo. Así se ve cuando se hace bien.📈🖤", url: "https://www.instagram.com/reel/DVXYiq7CraB/", image: "https://www.instagram.com/p/DVXYiq7CraB/media/?size=l" },
  { platform: 'instagram', date: "1 mar 2026", title: "Detalles que marcan la diferencia🔝", url: "https://www.instagram.com/p/DVXVhPPlx2J/", image: "https://www.instagram.com/p/DVXVhPPlx2J/media/?size=l" },
  { platform: 'instagram', date: "1 mar 2026", title: "Trabajo del taller", url: "https://www.instagram.com/p/DVWOY5nkRec/", image: "https://www.instagram.com/p/DVWOY5nkRec/media/?size=l" },
  { platform: 'instagram', date: "28 feb 2026", title: "Muchos pulen, pero en los acabados están los niveles. 💎✨", url: "https://www.instagram.com/reel/DVUTZtokXT1/", image: "https://www.instagram.com/p/DVUTZtokXT1/media/?size=l" },
  { platform: 'instagram', date: "19 feb 2026", title: "Renovación total para este Kia Optima. 💎🖤", url: "https://www.instagram.com/p/DU95ih-jvk8/", image: "https://www.instagram.com/p/DU95ih-jvk8/media/?size=l" },
  { platform: 'instagram', date: "7 feb 2026", title: "!Mazda 6 Soul Red renovado! ✨", url: "https://www.instagram.com/p/DUfDFfNF3p0/", image: "https://www.instagram.com/p/DUfDFfNF3p0/media/?size=l" },
  { platform: 'instagram', date: "4 feb 2026", title: "¿Por qué elegir Acabado Superior?", url: "https://www.instagram.com/p/DUXhClLjlrc/", image: "https://www.instagram.com/p/DUXhClLjlrc/media/?size=l" },
  { platform: 'facebook', date: "29 ene 2026", title: "Elimina imperfecciones y recupera el tono original. Nuestro proc", url: "https://facebook.com/61585396411916/posts/pfbid02bhyYDNe8HnxLEe2yySAQZRs554n8AfAYffDsrXQAxDHNVZw8myyhQwwksRwYvTM8l/", image: "https://scontent-sjc3-1.xx.fbcdn.net/v/t39.30808-6/622409755_122111947527179880_5707508308206820353_n.jpg?stp=cp6_dst-jpg_tt6&cstp=mx720x960&ctp=p600x600&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=b96d88&_nc_ohc=_7zVQeRWTJ4Q7kNvwEsG6xa&_nc_oc=AdqgGHS0IpAbAmySJLyILELJ0FHXVCfFBKA_UjhMvBczWciG6-j1qFAntMV5P1QCCwtIGb5Tu44i0MLw_jPiSsgU&_nc_zt=23&_nc_ht=scontent-sjc3-1.xx&_nc_gid=5Z_HcHQYvJU2lTAULxGjwA&_nc_ss=7930f&oh=00_AQUDzxsN6Q9MhFCT8m3wIGLhiYuyICIjRoqCvX3MNgFIdQ&oe=6B29E1A0" },
  { platform: 'instagram', date: "29 ene 2026", title: "¿Por qué elegir Acabado Superior?", url: "https://www.instagram.com/reel/DUG14WakdP4/", image: "https://www.instagram.com/p/DUG14WakdP4/media/?size=l" },
  { platform: 'instagram', date: "23 ene 2026", title: "¿Tu auto perdió su brillo original? Nosotros le devolvemos la vi", url: "https://www.instagram.com/p/DT4KXeoF_W3/", image: "https://www.instagram.com/p/DT4KXeoF_W3/media/?size=l" },
  { platform: 'instagram', date: "20 ene 2026", title: "¡Revive el brillo de tu auto! ✨", url: "https://www.instagram.com/p/DTvqBdSkdFh/", image: "https://www.instagram.com/p/DTvqBdSkdFh/media/?size=l" },
  { platform: 'instagram', date: "18 ene 2026", title: "POLISH•CERAMICA•SHAMPOO", url: "https://www.instagram.com/reel/DTqSwnNEdl3/", image: "https://www.instagram.com/p/DTqSwnNEdl3/media/?size=l" },
  { platform: 'instagram', date: "18 ene 2026", title: "POLISH•CERAMICA•SHAMPOO", url: "https://www.instagram.com/reel/DTqSFYgEctW/", image: "https://www.instagram.com/p/DTqSFYgEctW/media/?size=l" },
  { platform: 'instagram', date: "15 ene 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DTjuhzFihVe/", image: "https://www.instagram.com/p/DTjuhzFihVe/media/?size=l" },
  { platform: 'instagram', date: "15 ene 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DTjuogVCt3h/", image: "https://www.instagram.com/p/DTjuogVCt3h/media/?size=l" },
  { platform: 'instagram', date: "15 ene 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DTjukN6CoXc/", image: "https://www.instagram.com/p/DTjukN6CoXc/media/?size=l" },
  { platform: 'instagram', date: "15 ene 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DTjukkACkK_/", image: "https://www.instagram.com/p/DTjukkACkK_/media/?size=l" },
  { platform: 'instagram', date: "15 ene 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DTjuesSip7E/", image: "https://www.instagram.com/p/DTjuesSip7E/media/?size=l" },
  { platform: 'instagram', date: "15 ene 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DTjucY8Clia/", image: "https://www.instagram.com/p/DTjucY8Clia/media/?size=l" },
  { platform: 'instagram', date: "15 ene 2026", title: "Trabajo del taller", url: "https://www.instagram.com/reel/DTjuYBICo15/", image: "https://www.instagram.com/p/DTjuYBICo15/media/?size=l" },
  { platform: 'instagram', date: "15 ene 2026", title: "“Black on Black 🖤 Golden Hour x Denali”", url: "https://www.instagram.com/reel/DTibM4rEd4o/", image: "https://www.instagram.com/p/DTibM4rEd4o/media/?size=l" },
  { platform: 'instagram', date: "13 ene 2026", title: "Trabajo del taller", url: "https://www.instagram.com/p/DTdT1EnFFWJ/", image: "https://www.instagram.com/p/DTdT1EnFFWJ/media/?size=l" },
  { platform: 'instagram', date: "9 ene 2026", title: "POLISH•CERAMICA•SHAMPOO", url: "https://www.instagram.com/reel/DTTHImtCrYj/", image: "https://www.instagram.com/p/DTTHImtCrYj/media/?size=l" },
  { platform: 'instagram', date: "8 ene 2026", title: "“💎 ACABADO SUPERIOR", url: "https://www.instagram.com/reel/DTSBxLHCv-n/", image: "https://www.instagram.com/p/DTSBxLHCv-n/media/?size=l" },
  { platform: 'instagram', date: "8 ene 2026", title: "Trabajo del taller", url: "https://www.instagram.com/p/DTQajJ6CWXs/", image: "https://www.instagram.com/p/DTQajJ6CWXs/media/?size=l" },
  { platform: 'instagram', date: "8 ene 2026", title: "Aprovechando la lluvia", url: "https://www.instagram.com/reel/DTQZoWBiXHw/", image: "https://www.instagram.com/p/DTQZoWBiXHw/media/?size=l" },
  { platform: 'facebook', date: "4 ene 2026", title: "De vuelta a la vida 🏁 Restauración total con Polish + Cerámico.", url: "https://facebook.com/reel/864967466505182/", image: "https://scontent-den2-1.xx.fbcdn.net/v/t51.71878-15/610870141_1844086996241665_5256167096167653011_n.jpg?_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=a27664&_nc_ohc=Pphg-qdJU8gQ7kNvwGdiKJW&_nc_oc=Adp5ofmiZsevBTjfbIuQ27OLsYPHNKxFl1NyWHXfzidrzmsm3BqzFW6tAnctZtbmaEAMqZpPgIbusMQQzM62GLdW&_nc_zt=23&_nc_ht=scontent-den2-1.xx&_nc_gid=C3V7IYrdyD1xB0uE0SE_Vw&_nc_ss=7930f&oh=00_AQWhWGV2-4_gr5GfyDU_8hiZnejZGY6nkcXg2My2N8w0Lg&oe=6B29E132" },
  { platform: 'instagram', date: "3 ene 2026", title: "CERÁMICA POLISH ENCERADOS SHAMPOO", url: "https://www.instagram.com/reel/DTEYZoAkUon/", image: "https://www.instagram.com/p/DTEYZoAkUon/media/?size=l" },
  { platform: 'instagram', date: "31 dic 2025", title: "DALE BRILLO Y PROTECCIÓN A TU INVERSIÓN", url: "https://www.instagram.com/reel/DS8-mDpCk1w/", image: "https://www.instagram.com/p/DS8-mDpCk1w/media/?size=l" },
  { platform: 'instagram', date: "31 dic 2025", title: "DALE BRILLO Y PROTECCIÓN A TU INVERSIÓN", url: "https://www.instagram.com/reel/DS846axCtOs/", image: "https://www.instagram.com/p/DS846axCtOs/media/?size=l" },
  { platform: 'instagram', date: "31 dic 2025", title: "“!!!-LIMPIEZA DE CASAS, PATIOS, CISTERNAS Y TINACOS 💦🏡", url: "https://www.instagram.com/reel/DS8BzonihI2/", image: "https://www.instagram.com/p/DS8BzonihI2/media/?size=l" },
  { platform: 'instagram', date: "25 dic 2025", title: "CERÁMICA•SHAMPOO•POLISH", url: "https://www.instagram.com/reel/DSsk0UBEvXQ/", image: "https://www.instagram.com/p/DSsk0UBEvXQ/media/?size=l" },
  { platform: 'instagram', date: "24 dic 2025", title: "POLISH•CERAMICA•SHAMPOO", url: "https://www.instagram.com/reel/DSqZwNaEeQT/", image: "https://www.instagram.com/p/DSqZwNaEeQT/media/?size=l" },
  { platform: 'instagram', date: "20 dic 2025", title: "POLISH•CERAMICA•SHAMPOO", url: "https://www.instagram.com/reel/DSf_BArkTsc/", image: "https://www.instagram.com/p/DSf_BArkTsc/media/?size=l" },
];

type MediaType = 'feed' | 'videos' | 'reel' | 'post';
type PlatformFilter = 'all' | 'workshop' | 'facebook' | 'instagram';

export interface SocialPostItem {
  id: string;
  image: string;
  platform: 'workshop' | 'facebook' | 'instagram';
  channelName: string;
  channelUrl: string;
  titleEs: string;
  titleEn: string;
  captionEs: string;
  captionEn: string;
  tag: string;
  isUserAdded?: boolean;
}

// Owner-supplied photographs, not a fetched social feed or verified social posts.
// Fotos que ya están en las publicaciones de Facebook/Instagram de arriba:
// se dejan solo en las páginas y no se repiten en la galería del taller.
const PAGE_POST_IMAGES = new Set([
  ...SOCIAL_LIBRARY.map((item) => item.image),
  '/assets/workshop/tahoe-negra-lona-genesis.jpg',
]);
const INITIAL_SOCIAL_FEED_POSTS: SocialPostItem[] = REAL_WORK_PHOTOS.filter(
  (photo, idx, arr) => !PAGE_POST_IMAGES.has(photo.src) && arr.findIndex((p) => p.src === photo.src) === idx
).map((photo) => ({
  id: photo.id,
  image: photo.src,
  platform: 'workshop',
  channelName: 'Fotos del taller',
  channelUrl: BUSINESS_INFO.social.facebook,
  titleEs: photo.title,
  titleEn: photo.titleEn,
  captionEs: photo.desc,
  captionEn: photo.descEn,
  tag: '#FotosReales',
}));

export default function SocialShowcase({ lang }: SocialShowcaseProps) {
  const [activeMedia, setActiveMedia] = useState<MediaType>('feed');
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [libraryFilter, setLibraryFilter] = useState<'all' | 'instagram' | 'facebook' | 'tiktok'>('all');
  const [openEmbed, setOpenEmbed] = useState<'instagram' | 'facebook' | 'tiktok' | null>(null);
  const [albumCount, setAlbumCount] = useState(12);
  const [albumIndex, setAlbumIndex] = useState<number | null>(null);
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('all');
  const [posts, setPosts] = useState<SocialPostItem[]>(INITIAL_SOCIAL_FEED_POSTS);
  const [extraVideos, setExtraVideos] = useState<StoredWorkshopVideo[]>([]);
  useEffect(() => subscribeToWorkshopVideos(setExtraVideos), []);
  const videos = [
    ...extraVideos.map((v) => ({ id: `stored-${v.id}`, src: v.url, title: v.title || 'Video del taller', titleEn: v.title || 'Workshop video' })),
    ...WORKSHOP_VIDEOS,
  ];
  
  // Modal for Adding a New Social Photo
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newPlatform, setNewPlatform] = useState<'facebook' | 'instagram'>('facebook');
  const [newTitle, setNewTitle] = useState('');
  const [newCaption, setNewCaption] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newPostUrl, setNewPostUrl] = useState('');
  const [newTag, setNewTag] = useState('');

  // Lightbox Modal for Viewing Photo Details
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  // Load custom posts from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('genesis_custom_social_posts');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setPosts([...parsed, ...INITIAL_SOCIAL_FEED_POSTS]);
        }
      }
    } catch {
      // ignore JSON errors
    }
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageUrl.trim()) return;

    const channelName =
      newPlatform === 'facebook' ? 'Taller de Carrocería y Pintura' : '@carroceriaypintura_';
    const channelUrl =
      newPostUrl.trim() ||
      (newPlatform === 'facebook'
        ? 'https://www.facebook.com/carroceriaypintura.g'
        : 'https://www.instagram.com/carroceriaypintura_');

    const newPost: SocialPostItem = {
      id: `custom-${Date.now()}`,
      image: newImageUrl.trim(),
      platform: newPlatform,
      channelName,
      channelUrl,
      titleEs: newTitle.trim() || (lang === 'es' ? 'Nueva Foto de Red Social' : 'New Social Photo'),
      titleEn: newTitle.trim() || 'New Social Photo',
      captionEs: newCaption.trim() || (lang === 'es' ? 'Publicación compartida de nuestras redes sociales.' : 'Shared post from our official channels.'),
      captionEn: newCaption.trim() || 'Shared post from our official channels.',
      tag: newTag.trim() || (newPlatform === 'facebook' ? '#carroceriaypintura' : '#carroceriaypintura_'),
      isUserAdded: true,
    };

    const updated = [newPost, ...posts];
    setPosts(updated);

    // Save only user added to localStorage
    const userAddedOnly = updated.filter((p) => p.isUserAdded);
    try {
      localStorage.setItem('genesis_custom_social_posts', JSON.stringify(userAddedOnly));
    } catch {
      // Storage error safeguard
    }

    // Reset Form
    setNewImageUrl('');
    setNewTitle('');
    setNewCaption('');
    setNewPostUrl('');
    setNewTag('');
    setIsAddModalOpen(false);
  };

  const handleDeletePost = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = posts.filter((p) => p.id !== id);
    setPosts(updated);
    const userAddedOnly = updated.filter((p) => p.isUserAdded);
    try {
      localStorage.setItem('genesis_custom_social_posts', JSON.stringify(userAddedOnly));
    } catch {
      // Storage error safeguard
    }
  };

  // Si una foto no carga (p. ej. una agregada desde el celular con enlace o
  // archivo que el navegador no puede mostrar), se quita de la galería para
  // que no quede un cuadro negro tapando las demás. Las agregadas por el
  // visitante también se borran de su navegador.
  const handleImageError = (id: string) => {
    setPosts((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(
          'genesis_custom_social_posts',
          JSON.stringify(updated.filter((p) => p.isUserAdded))
        );
      } catch {
        // Storage error safeguard
      }
      return updated;
    });
  };

  const filteredPosts = posts.filter((post) => {
    if (platformFilter === 'all') return true;
    return post.platform === platformFilter;
  });

  const content = {
    es: {
      tabFeed: 'Fotos del Taller',
      tabVideos: 'Videos del Taller',
      tabReel: 'Video Reel de Facebook',
      tabPost: 'Publicación de Facebook',
      addBtn: 'Agregar Foto de Mis Redes',
      filterAll: 'Todas las Fotos',
      filterFb: 'Facebook (@carroceriaypintura.g)',
      filterIg: 'Instagram (@carroceriaypintura_)',
      quoteBtn: 'Cotizar Trabajo Similar por WhatsApp',
    },
    en: {
      tabFeed: 'Workshop Photos',
      tabVideos: 'Workshop Videos',
      tabReel: 'Facebook Video Reel',
      tabPost: 'Official Facebook Post',
      addBtn: 'Add Social Media Photo',
      filterAll: 'All Photos',
      filterFb: 'Facebook (@carroceriaypintura.g)',
      filterIg: 'Instagram (@carroceriaypintura_)',
      quoteBtn: 'Quote Similar Work via WhatsApp',
    },
  }[lang];

  return (
    <section id="redes-sociales" className="py-16 sm:py-24 glass-band border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Redes sociales arriba, entre Reseñas y el título */}
              <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
                <a
                  href={BUSINESS_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all hover:scale-105"
                >
                  <Facebook className="w-4 h-4 fill-white" />
                  <span>Facebook: Taller de Carrocería y Pintura</span>
                </a>

                <a
                  href={BUSINESS_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-600 via-rose-600 to-purple-600 hover:opacity-90 text-white font-bold text-xs shadow-md transition-all hover:scale-105"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram: @carroceriaypintura_</span>
                </a>

                <a
                  href={BUSINESS_INFO.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black hover:bg-neutral-900 text-white font-bold text-xs shadow-md transition-all hover:scale-105 border border-white/20"
                >
                  <i className="fa-brands fa-tiktok text-sm" aria-hidden="true"></i>
                  <span>TikTok: @carroceriaypintura_</span>
                </a>

                <a
                  href={BUSINESS_INFO.social.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-neutral-200 text-black font-bold text-xs shadow-md transition-all hover:scale-105 border border-white/20"
                >
                  <i className="fa-brands fa-threads text-sm" aria-hidden="true"></i>
                  <span>Threads: @carroceria_pintura_genesis</span>
                </a>
              </div>

        {/* Álbum compacto de publicaciones de Instagram y Facebook */}
        <div className="max-w-[900px] mx-auto mb-8">
          <h3 className="text-center text-white font-bold text-lg mb-1">
            {lang === 'es' ? 'Álbum de publicaciones' : 'Posts album'}
          </h3>
          <p className="text-center text-xs text-neutral-300 mb-4">
            {lang === 'es' ? 'Facebook, Instagram y TikTok del taller, último año sin repetidas. Toca una publicación para abrirla.' : 'Workshop Facebook, Instagram and TikTok, last year without duplicates. Tap a post to open it.'}
          </p>

          {/* Destacadas: dos tarjetas compactas lado a lado, se abren al tocar */}
          <div className="grid grid-cols-3 gap-3 max-w-[640px] mx-auto">
            <button
              type="button"
              onClick={() => setOpenEmbed(openEmbed === 'facebook' ? null : 'facebook')}
              aria-expanded={openEmbed === 'facebook'}
              className={`rounded-2xl overflow-hidden border text-left cursor-pointer transition-all ${openEmbed === 'facebook' ? 'border-blue-400/70' : 'border-white/10 hover:border-blue-400/40'} bg-[#1a1d26]`}
            >
              <img src="/assets/workshop/tahoe-negra-lona-genesis.jpg" alt="Publicación de Facebook @carroceriaypintura.g" loading="lazy" className="w-full aspect-square object-cover bg-neutral-900" />
              <span className="flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold text-white">
                <Facebook className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span className="truncate">@carroceriaypintura.g</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setOpenEmbed(openEmbed === 'instagram' ? null : 'instagram')}
              aria-expanded={openEmbed === 'instagram'}
              className={`rounded-2xl overflow-hidden border text-left cursor-pointer transition-all ${openEmbed === 'instagram' ? 'border-rose-400/70' : 'border-white/10 hover:border-rose-400/40'} bg-[#1a1d26]`}
            >
              <img src="https://www.instagram.com/p/DgYXCaHEuRW/media/?size=l" alt="Publicación de Instagram @carroceriaypintura_" loading="lazy" className="w-full aspect-square object-cover bg-neutral-900" />
              <span className="flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold text-white">
                <Instagram className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span className="truncate">@carroceriaypintura_</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setOpenEmbed(openEmbed === 'tiktok' ? null : 'tiktok')}
              aria-expanded={openEmbed === 'tiktok'}
              className={`rounded-2xl overflow-hidden border text-left cursor-pointer transition-all ${openEmbed === 'tiktok' ? 'border-white/70' : 'border-white/10 hover:border-white/40'} bg-[#1a1d26]`}
            >
              <span className="w-full aspect-square bg-black flex items-center justify-center">
                <i className="fa-brands fa-tiktok text-5xl text-white" aria-hidden="true"></i>
              </span>
              <span className="flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold text-white">
                <i className="fa-brands fa-tiktok text-xs shrink-0" aria-hidden="true"></i>
                <span className="truncate">@carroceriaypintura_</span>
              </span>
            </button>
          </div>

          {openEmbed && (
            <div className="max-w-[500px] mx-auto mt-4">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-white shadow-xl">
                <iframe
                  key={openEmbed}
                  src={openEmbed === 'instagram' ? IG_POST_EMBED_SRC : openEmbed === 'tiktok' ? TIKTOK_EMBED_SRC : FB_PAGE_POST_EMBED_SRC}
                  title={openEmbed === 'instagram' ? 'Publicación de Instagram de @carroceriaypintura_' : openEmbed === 'tiktok' ? 'Video de TikTok de @carroceriaypintura_' : 'Publicación de Facebook de Taller de Carrocería y Pintura'}
                  loading="lazy"
                  className="w-full block"
                  style={{ height: '520px', border: 0 }}
                  scrolling="no"
                  allowTransparency
                />
              </div>
              <div className="flex justify-center gap-2 mt-3">
                <a
                  href={openEmbed === 'instagram' ? IG_POST_URL : openEmbed === 'tiktok' ? TIKTOK_PROFILE_URL : FB_PAGE_POST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-white font-bold text-xs shadow-md transition-all hover:scale-105 ${openEmbed === 'instagram' ? 'bg-gradient-to-r from-amber-600 via-rose-600 to-purple-600' : openEmbed === 'tiktok' ? 'bg-black border border-white/30 hover:bg-neutral-900' : 'bg-blue-600 hover:bg-blue-500'}`}
                >
                  {openEmbed === 'instagram' ? <Instagram className="w-4 h-4" /> : openEmbed === 'tiktok' ? <i className="fa-brands fa-tiktok text-sm" aria-hidden="true"></i> : <Facebook className="w-4 h-4" />}
                  <span>{openEmbed === 'instagram' ? (lang === 'es' ? 'Ver en Instagram' : 'View on Instagram') : openEmbed === 'tiktok' ? (lang === 'es' ? 'Ver en TikTok' : 'View on TikTok') : (lang === 'es' ? 'Ver en Facebook' : 'View on Facebook')}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setOpenEmbed(null)}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  <span>{lang === 'es' ? 'Cerrar' : 'Close'}</span>
                </button>
              </div>
            </div>
          )}

          {/* Biblioteca como álbum: cuadrícula compacta, abrir al tocar */}
          <div className="flex flex-wrap justify-center gap-2 mt-6 mb-3">
            {([['all', lang === 'es' ? 'Todas' : 'All'], ['instagram', 'Instagram'], ['facebook', 'Facebook'], ['tiktok', 'TikTok']] as const).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => { setLibraryFilter(value); setAlbumIndex(null); setAlbumCount(12); }}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${libraryFilter === value ? 'bg-amber-500 text-neutral-950 shadow-md' : 'bg-[#1a1d26] text-neutral-300 hover:text-white border border-white/10'}`}
              >
                {label}
              </button>
            ))}
          </div>
          {(() => {
            const albumItems = SOCIAL_LIBRARY.filter((item) => libraryFilter === 'all' || item.platform === libraryFilter);
            const visibleItems = albumItems.slice(0, albumCount);
            return (
              <>
                <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-1.5">
                  {visibleItems.map((item, idx) => (
                    <button
                      key={item.url}
                      type="button"
                      onClick={() => setAlbumIndex(idx)}
                      aria-label={`${item.title} · ${item.date}`}
                      className="relative rounded-lg overflow-hidden border border-white/10 hover:border-amber-500/50 cursor-pointer group bg-neutral-900"
                    >
                      {item.platform === 'tiktok' ? (
                        <span className="w-full aspect-square bg-black flex flex-col items-center justify-center gap-1 text-white">
                          <i className="fa-brands fa-tiktok text-3xl" aria-hidden="true"></i>
                          <Play className="w-4 h-4 text-amber-400" />
                        </span>
                      ) : (
                        <img src={item.image} alt={item.title} loading="lazy" className="w-full aspect-square object-cover transition-transform group-hover:scale-105" />
                      )}
                      <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 flex items-center justify-center">
                        {item.platform === 'instagram' ? <Instagram className="w-3 h-3 text-rose-300" /> : item.platform === 'tiktok' ? <i className="fa-brands fa-tiktok text-[10px] text-white" aria-hidden="true"></i> : <Facebook className="w-3 h-3 text-blue-300" />}
                      </span>
                    </button>
                  ))}
                </div>
                {albumItems.length > albumCount && (
                  <div className="text-center mt-3">
                    <button
                      type="button"
                      onClick={() => setAlbumCount(albumCount + 48)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1d26] border border-white/15 hover:border-amber-500/50 text-white font-bold text-xs cursor-pointer"
                    >
                      <ImageIcon className="w-4 h-4 text-amber-400" />
                      <span>{albumCount <= 12 ? `${lang === 'es' ? 'Abrir álbum' : 'Open album'} (${albumItems.length} ${lang === 'es' ? 'publicaciones' : 'posts'})` : (lang === 'es' ? 'Ver más publicaciones' : 'See more posts')}</span>
                    </button>
                  </div>
                )}
                {albumIndex !== null && albumItems[albumIndex] && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4" onClick={() => setAlbumIndex(null)}>
                    <button type="button" onClick={() => setAlbumIndex(null)} className="absolute top-5 right-5 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer z-50" aria-label="Cerrar publicación">
                      <X className="w-5 h-5" />
                    </button>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setAlbumIndex((albumIndex - 1 + albumItems.length) % albumItems.length); }} className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer z-50" aria-label="Anterior">
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setAlbumIndex((albumIndex + 1) % albumItems.length); }} className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer z-50" aria-label="Siguiente">
                      <ChevronRight className="w-6 h-6" />
                    </button>
                    <div className="max-w-md w-full bg-[#181b26] border border-white/10 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                      {albumItems[albumIndex].platform === 'tiktok' ? (
                        <iframe src={`https://www.tiktok.com/embed/v2/${albumItems[albumIndex].url.split('/').pop()}`} title={albumItems[albumIndex].title} loading="lazy" className="w-full block bg-black" style={{ height: '520px', border: 0 }} scrolling="no" allowTransparency />
                      ) : (
                        <img src={albumItems[albumIndex].image} alt={albumItems[albumIndex].title} className="w-full max-h-[55vh] object-cover bg-black" />
                      )}
                      <div className="p-4">
                        <div className="flex items-center gap-2 text-xs font-bold text-white mb-1">
                          {albumItems[albumIndex].platform === 'instagram' ? <Instagram className="w-4 h-4 text-rose-400" /> : albumItems[albumIndex].platform === 'tiktok' ? <i className="fa-brands fa-tiktok text-sm text-white" aria-hidden="true"></i> : <Facebook className="w-4 h-4 text-blue-400" />}
                          <span>{albumItems[albumIndex].platform === 'instagram' ? '@carroceriaypintura_' : albumItems[albumIndex].platform === 'tiktok' ? '@carroceriaypintura_' : '@carroceriaypintura.g'}</span>
                          <span className="text-neutral-400 font-normal">· {albumItems[albumIndex].date}</span>
                          <span className="ml-auto text-neutral-400 font-normal">{albumIndex + 1} / {albumItems.length}</span>
                        </div>
                        <p className="text-sm text-neutral-200">{albumItems[albumIndex].title}</p>
                        <a href={albumItems[albumIndex].url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 px-4 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold">
                          {lang === 'es' ? 'Ver publicación' : 'View post'} <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </>
            );
          })()}
        </div>

        {/* Pestañas de fotos y videos del taller, después de Facebook e Instagram */}
        <div className="text-center max-w-5xl mx-auto mb-10">
          {/* Social Media Selector Tabs & Add Photo Button */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <button
              type="button"
              onClick={() => setActiveMedia('feed')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeMedia === 'feed'
                  ? 'bg-amber-500 text-neutral-950 shadow-md scale-105'
                  : 'bg-[#1a1d26] text-neutral-300 hover:text-white hover:bg-[#202430] border border-white/10'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{content.tabFeed} ({posts.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveMedia('videos')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeMedia === 'videos'
                  ? 'bg-amber-500 text-neutral-950 shadow-md scale-105'
                  : 'bg-[#1a1d26] text-neutral-300 hover:text-white hover:bg-[#202430] border border-white/10'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{content.tabVideos} ({videos.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveMedia('reel')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeMedia === 'reel'
                  ? 'bg-amber-500 text-neutral-950 shadow-md scale-105'
                  : 'bg-[#1a1d26] text-neutral-300 hover:text-white hover:bg-[#202430] border border-white/10'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{content.tabReel}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveMedia('post')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeMedia === 'post'
                  ? 'bg-amber-500 text-neutral-950 shadow-md scale-105'
                  : 'bg-[#1a1d26] text-neutral-300 hover:text-white hover:bg-[#202430] border border-white/10'
              }`}
            >
              <Facebook className="w-3.5 h-3.5" />
              <span>{content.tabPost}</span>
            </button>

            {/* Direct Button to Add Images from Social Networks */}
            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all hover:scale-105 cursor-pointer ml-1"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{content.addBtn}</span>
            </button>
          </div>
        </div>

        {/* View 1: Social Media Photo Feed Grid */}
        {activeMedia === 'feed' && galleryOpen && (
          <div className="space-y-8">
            
            {filteredPosts.length === 0 && (
              <p className="text-center text-sm text-neutral-300 py-6">
                {lang === 'es' ? 'No hay fotos agregadas de este canal. Selecciona Todas las Fotos para ver las fotos del taller.' : 'No photos added for this channel. Select All Photos to see the workshop photos.'}
              </p>
            )}

            {/* Posts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(galleryOpen ? filteredPosts : []).map((post, idx) => (
                <div
                  key={post.id}
                  onClick={() => setActiveLightboxIndex(idx)}
                  className="bg-[#1a1d26] border border-white/10 hover:border-amber-500/40 rounded-2xl overflow-hidden shadow-md transition-all duration-300 hover:scale-[1.01] flex flex-col justify-between group cursor-pointer relative"
                >
                  <div>
                    {/* Post Top Channel Header */}
                    <div className="p-3.5 flex items-center justify-between border-b border-white/5 bg-[#14161f]">
                      <div className="flex items-center gap-2">
                        {post.platform === 'workshop' ? (
                          <Camera className="w-6 h-6 text-amber-400" />
                        ) : post.platform === 'facebook' ? (
                          <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                            f
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center text-[10px] shadow-sm">
                            <Instagram className="w-3.5 h-3.5" />
                          </div>
                        )}
                        <div>
                          <div className="text-xs font-bold text-white leading-tight flex items-center gap-1.5">
                            <span>{post.channelName}</span>
                            {post.isUserAdded && (
                              <span className="px-1.5 py-0.2 bg-emerald-500/20 text-emerald-300 text-[9px] rounded font-semibold border border-emerald-500/30">
                                {lang === 'es' ? 'Reciente' : 'New'}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-neutral-400">
                            Nogales, Sonora • {post.tag}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        {post.isUserAdded && (
                          <button
                            type="button"
                            onClick={(e) => handleDeletePost(post.id, e)}
                            className="text-neutral-500 hover:text-rose-400 p-1 transition-colors"
                            title={lang === 'es' ? 'Eliminar de la lista' : 'Delete photo'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <a
                          href={post.channelUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-neutral-400 hover:text-white p-1 transition-colors"
                          title="Abrir enlace oficial"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Post Image with Hover Overlay */}
                    <div className="relative aspect-[4/3] bg-black overflow-hidden">
                      <img
                        src={post.image}
                        loading="lazy"
                        onError={() => handleImageError(post.id)}
                        alt={post.titleEs}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d26]/85 via-transparent to-transparent opacity-60" />
                      
                      {/* Zoom Indicator */}
                      <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </div>

                    </div>

                    {/* Post Caption */}
                    <div className="p-4 space-y-2">
                      <div className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">
                        {lang === 'es' ? post.titleEs : post.titleEn}
                      </div>
                      <p className="text-xs text-neutral-300 leading-relaxed line-clamp-3">
                        {lang === 'es' ? post.captionEs : post.captionEn}
                      </p>
                    </div>
                  </div>

                  {/* Post Footer with Direct WhatsApp Action */}
                  <div className="p-3.5 pt-0">
                    <a
                      href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                        lang === 'es'
                          ? `Hola Carrocería y Pintura Nogales, vi en su galería la foto de "${post.titleEs}" y me gustaría cotizar para mi vehículo.`
                          : `Hello, I saw your gallery photo of "${post.titleEn}" and would like a quote.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#12141c] hover:bg-amber-500 text-neutral-200 hover:text-neutral-950 border border-white/5 hover:border-amber-500 font-bold text-xs transition-all shadow-sm"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-current" />
                      <span>{content.quoteBtn}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {activeMedia === 'feed' && (
          <div className="flex justify-center mt-8">
            <button type="button" onClick={() => setGalleryOpen(!galleryOpen)} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm shadow-md transition-all hover:scale-105 cursor-pointer">
              <ImageIcon className="w-4 h-4" />
              <span>{galleryOpen ? (lang === 'es' ? 'Cerrar galería' : 'Close gallery') : (lang === 'es' ? `Abrir galería (${posts.length} fotos y ${videos.length} videos)` : `Open gallery (${posts.length} photos and ${videos.length} videos)`)}</span>
            </button>
          </div>
        )}

        {/* View 2: Video Reel or Single Facebook Post (Original Live Embeds) */}
        {activeMedia === 'videos' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
            {videos.map((item) => (
              <figure key={item.id} className="overflow-hidden rounded-xl border border-white/15 bg-black text-left">
                <video src={item.src} muted loop playsInline controls preload="metadata" className="aspect-[9/16] w-full object-cover" />
                <figcaption className="px-2 sm:px-3 py-2 text-[10px] sm:text-sm text-neutral-200">{lang === 'es' ? item.title : item.titleEn}</figcaption>
              </figure>
            ))}
          </div>
        )}

        {(activeMedia === 'reel' || activeMedia === 'post') && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
            {/* Embed Container (6 cols) */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-[500px] bg-[#1a1d26] border border-white/10 rounded-2xl p-2 sm:p-3 shadow-xl relative overflow-hidden flex flex-col items-center">
                {activeMedia === 'reel' ? (
                  <div className="w-full max-w-[280px] overflow-hidden rounded-xl bg-black flex justify-center shadow-inner">
                    <iframe
                      src={FB_REEL_IFRAME_SRC}
                      width="267"
                      height="591"
                      style={{ border: 'none', overflow: 'hidden' }}
                      scrolling="no"
                      frameBorder="0"
                      allowFullScreen={true}
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      title="Taller de Carrocería y Pintura Facebook Reel Video"
                      className="rounded-lg"
                    />
                  </div>
                ) : (
                  <div className="w-full overflow-hidden rounded-xl bg-white flex justify-center shadow-inner">
                    <iframe
                      src={FB_POST_IFRAME_SRC}
                      width="500"
                      height="660"
                      style={{ border: 'none', overflow: 'hidden' }}
                      scrolling="no"
                      frameBorder="0"
                      allowFullScreen={true}
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      title="Taller de Carrocería y Pintura Facebook Post"
                      className="w-full max-w-full rounded-lg"
                    />
                  </div>
                )}

                {/* Direct Link Footnote */}
                <div className="w-full pt-3 px-1 flex items-center justify-between text-[11px] text-neutral-400">
                  <span className="truncate pr-2">Taller de Carrocería y Pintura</span>
                  <a
                    href={activeMedia === 'reel' ? FB_REEL_URL : FB_POST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 inline-flex items-center gap-1 font-semibold shrink-0"
                  >
                    <span>{activeMedia === 'reel' ? 'Ver Reel en Facebook' : 'Ver Post en Facebook'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Context & CTA Card (6 cols) */}
            <div className="lg:col-span-6 space-y-5">
              <div className="bg-[#1a1d26] border border-white/5 rounded-2xl p-6 sm:p-7 space-y-4 shadow-sm">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>
                    {activeMedia === 'reel' ? 'Video en Vivo' : 'Publicación Oficial'} • Taller de Carrocería y Pintura
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white tracking-tight">
                  {activeMedia === 'reel'
                    ? (lang === 'es' ? 'Proceso de Detallado en Acción' : 'Detailing Process in Action')
                    : (lang === 'es' ? 'Trabajos y Resultados Recientes' : 'Recent Work & Results')}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {activeMedia === 'reel'
                    ? (lang === 'es'
                        ? 'Aprecia en video cómo nuestro equipo técnico trabaja la corrección de laca y pulido cerámico.'
                        : 'Watch our skilled technicians execute paint correction and ceramic gloss.')
                    : (lang === 'es'
                        ? 'Inspecciona las fotos detalladas, acabados al horno e igualación precisa de color automotriz.'
                        : 'Inspect high-resolution photos of oven-baked repainting and precision repair.')}
                </p>

                <div className="space-y-2.5 pt-1">
                  <div className="flex items-start gap-2.5 text-xs text-neutral-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{lang === 'es' ? 'Documentación directa en nuestras instalaciones en Los Encinos' : 'Filmed directly at our workshop on José Zazueta #16'}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-neutral-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{lang === 'es' ? 'Garantía por escrito en mano de obra y durabilidad' : 'Written warranty on workmanship and durability'}</span>
                  </div>
                </div>

                <div className="pt-4 space-y-2.5 border-t border-white/5">
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                      lang === 'es'
                        ? 'Hola Carrocería y Pintura Nogales, vi su publicación en Facebook y me gustaría cotizar para mi vehículo.'
                        : 'Hello, I saw your Facebook post and would like to get a quote.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs shadow-sm transition-all hover:scale-[1.02] cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-neutral-950" />
                    <span>{content.quoteBtn}</span>
                  </a>

                  <a
                    href={activeMedia === 'reel' ? FB_REEL_URL : FB_POST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#12141c] hover:bg-[#202430] text-neutral-300 hover:text-white font-medium text-xs border border-white/10 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{lang === 'es' ? 'Abrir en Facebook' : 'Open in Facebook'}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* MODAL: AGREGAR IMAGEN DE REDES SOCIALES */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-[#181b26] border border-white/10 rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl relative">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <PlusCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {lang === 'es' ? 'Agregar Imagen de Redes Sociales' : 'Add Social Media Image'}
                </h3>
                <p className="text-xs text-neutral-400">
                  {lang === 'es' ? 'Sube una foto o pega el enlace de Facebook / Instagram' : 'Upload an image or paste a Facebook / Instagram link'}
                </p>
              </div>
            </div>

            <form onSubmit={handleAddPost} className="space-y-4">
              {/* Platform Selector */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  {lang === 'es' ? 'Red Social de Origen' : 'Social Platform'}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setNewPlatform('facebook')}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      newPlatform === 'facebook'
                        ? 'bg-blue-600 border-blue-500 text-white shadow-md'
                        : 'bg-[#12141d] border-white/10 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <Facebook className="w-4 h-4" />
                    <span>Facebook (@carroceriaypintura.g)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setNewPlatform('instagram')}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      newPlatform === 'instagram'
                        ? 'bg-gradient-to-r from-amber-600 via-rose-600 to-purple-600 border-rose-500 text-white shadow-md'
                        : 'bg-[#12141d] border-white/10 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Instagram (@carroceria...)</span>
                  </button>
                </div>
              </div>

              {/* Image Input Options */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  {lang === 'es' ? 'Subir Archivo de Imagen o URL' : 'Upload Image File or URL'}
                </label>
                <div className="space-y-2">
                  <label className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-dashed border-white/20 bg-[#12141d] hover:bg-[#1a1d28] text-neutral-300 hover:text-white text-xs font-semibold cursor-pointer transition-colors">
                    <Upload className="w-4 h-4 text-amber-500" />
                    <span>{lang === 'es' ? 'Seleccionar archivo desde tu dispositivo' : 'Choose file from your device'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>

                  <input
                    type="url"
                    placeholder={lang === 'es' ? 'O pega la URL directa de la imagen (https://...)' : 'Or paste direct image URL (https://...)'}
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#12141d] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500 placeholder:text-neutral-500"
                  />
                </div>

                {/* Preview Thumbnail */}
                {newImageUrl && (
                  <div className="mt-2 relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-black">
                    <img src={newImageUrl} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setNewImageUrl('')}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white hover:text-rose-400"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Title Input */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">
                  {lang === 'es' ? 'Título del Trabajo' : 'Work Title'}
                </label>
                <input
                  type="text"
                  placeholder={lang === 'es' ? 'Ej. Silverado 2023 Acabado Cerámico' : 'E.g. Silverado 2023 Ceramic Finish'}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#12141d] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500 placeholder:text-neutral-500"
                  required
                />
              </div>

              {/* Caption / Description Input */}
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1">
                  {lang === 'es' ? 'Descripción o Texto del Post' : 'Post Caption / Description'}
                </label>
                <textarea
                  rows={2}
                  placeholder={lang === 'es' ? 'Comenta el proceso realizado, piezas o materiales...' : 'Describe the work, parts or materials...'}
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#12141d] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500 placeholder:text-neutral-500 resize-none"
                />
              </div>

              {/* Link & Tag */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-300 mb-1">
                    {lang === 'es' ? 'Enlace del Post (Opcional)' : 'Post Link (Optional)'}
                  </label>
                  <input
                    type="url"
                    placeholder="https://facebook.com/..."
                    value={newPostUrl}
                    onChange={(e) => setNewPostUrl(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#12141d] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500 placeholder:text-neutral-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-300 mb-1">
                    {lang === 'es' ? 'Hashtag o Etiqueta' : 'Hashtag or Tag'}
                  </label>
                  <input
                    type="text"
                    placeholder="#DetalladoGenesis"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[#12141d] border border-white/10 text-white text-xs focus:outline-none focus:border-amber-500 placeholder:text-neutral-500"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#12141d] hover:bg-[#1f2330] text-neutral-300 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {lang === 'es' ? 'Cancelar' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={!newImageUrl}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    newImageUrl
                      ? 'bg-amber-500 hover:bg-amber-400 text-neutral-950 shadow-md hover:scale-105'
                      : 'bg-white/10 text-neutral-500 cursor-not-allowed'
                  }`}
                >
                  {lang === 'es' ? 'Guardar y Mostrar en Galería' : 'Save & Publish to Gallery'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* LIGHTBOX MODAL: FULL RESOLUTION VIEWER */}
      {activeLightboxIndex !== null && filteredPosts[activeLightboxIndex] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4">
          <button
            type="button"
            onClick={() => setActiveLightboxIndex(null)}
            className="absolute top-5 right-5 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-50"
            aria-label="Cerrar visor"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Navigation Arrows */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveLightboxIndex(
                (prev) => ((prev ?? 0) - 1 + filteredPosts.length) % filteredPosts.length
              );
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-50"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveLightboxIndex(
                (prev) => ((prev ?? 0) + 1) % filteredPosts.length
              );
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-50"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full bg-[#181b26] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]">
            {/* Image on left/top */}
            <div className="md:w-3/5 bg-black flex items-center justify-center relative min-h-[320px] md:min-h-[500px]">
              <img
                src={filteredPosts[activeLightboxIndex].image}
                alt={filteredPosts[activeLightboxIndex].titleEs}
                className="max-h-[85vh] w-full object-contain"
              />
            </div>

            {/* Info on right */}
            <div className="md:w-2/5 p-6 flex flex-col justify-between overflow-y-auto bg-[#141620]">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  {filteredPosts[activeLightboxIndex].platform === 'workshop' ? (
                    <Camera className="w-6 h-6 text-amber-400" />
                  ) : filteredPosts[activeLightboxIndex].platform === 'facebook' ? (
                    <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                      f
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center text-[10px]">
                      <Instagram className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div>
                    <div className="text-xs font-bold text-white">
                      {filteredPosts[activeLightboxIndex].channelName}
                    </div>
                    <div className="text-[10px] text-neutral-400">
                      Nogales, Sonora • {filteredPosts[activeLightboxIndex].tag}
                    </div>
                  </div>
                </div>

                <h4 className="text-base font-bold text-white tracking-tight">
                  {lang === 'es'
                    ? filteredPosts[activeLightboxIndex].titleEs
                    : filteredPosts[activeLightboxIndex].titleEn}
                </h4>

                <p className="text-xs text-neutral-300 leading-relaxed">
                  {lang === 'es'
                    ? filteredPosts[activeLightboxIndex].captionEs
                    : filteredPosts[activeLightboxIndex].captionEn}
                </p>

              </div>

              <div className="pt-6 space-y-2 border-t border-white/5 mt-6">
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                    lang === 'es'
                      ? `Hola Carrocería y Pintura Nogales, me interesa cotizar un trabajo como "${filteredPosts[activeLightboxIndex].titleEs}".`
                      : `Hello, I'd like a quote for a job similar to "${filteredPosts[activeLightboxIndex].titleEn}".`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs shadow-md transition-all hover:scale-105"
                >
                  <MessageCircle className="w-4 h-4 fill-neutral-950" />
                  <span>{content.quoteBtn}</span>
                </a>

                <a
                  href={filteredPosts[activeLightboxIndex].channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white font-medium text-xs transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{filteredPosts[activeLightboxIndex].platform === 'workshop'
                    ? (lang === 'es' ? 'Visitar Facebook del taller' : 'Visit workshop Facebook')
                    : (lang === 'es' ? 'Ver en Red Social Original' : 'Open in Original Social Media')}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
