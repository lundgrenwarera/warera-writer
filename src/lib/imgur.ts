const TRUSTED_HOSTS = [
  "imgur.com", "i.imgur.com",
  "giphy.com", "media.giphy.com",
  "media0.giphy.com", "media1.giphy.com", "media2.giphy.com", "media3.giphy.com", "media4.giphy.com",
  "tenor.com", "media.tenor.com", "c.tenor.com",
  "cloudinary.com", "res.cloudinary.com",
  "postimages.org", "i.postimages.org",
  "postimg.cc", "i.postimg.cc",
  "imgbb.com", "ibb.co", "i.ibb.co",
  "imagebam.com", "www.imagebam.com", "thumbs2.imagebam.com",
];

const IMGUR_ALBUM_RE = /^https?:\/\/(?:www\.|m\.)?imgur\.com\/(?:a|gallery)\//i;
const IMGUR_SINGLE_RE = /^https?:\/\/(?:i\.|www\.|m\.)?imgur\.com\/([A-Za-z0-9]+)(?:\.(?:png|jpe?g|gif|webp))?$/i;
const GIPHY_PAGE_RE = /^https?:\/\/(?:www\.|media\.)?giphy\.com\/(?:gifs|stickers|embed|clips)\/(?:[^/]*-)?([A-Za-z0-9]+)\/?$/i;
const TENOR_PAGE_RE = /^https?:\/\/(?:www\.)?tenor\.com\/view\//i;
const DIRECT_IMG_RE = /\.(png|jpe?g|gif|webp|bmp|svg)(\?.*)?$/i;

export type ParsedImage =
  | { kind: "direct"; url: string }
  | { kind: "rejected"; reason: string };

function isTrusted(url: string): boolean {
  let host: string;
  try {
    host = new URL(url).hostname.toLowerCase();
  } catch {
    return false;
  }
  return TRUSTED_HOSTS.some((t) => host === t || host.endsWith("." + t));
}

export function parseImageUrl(raw: string): ParsedImage {
  const url = raw.trim();
  if (!url) return { kind: "rejected", reason: "Empty input." };
  if (!/^https?:\/\//i.test(url)) {
    return { kind: "rejected", reason: "URL must start with http:// or https://." };
  }

  if (IMGUR_ALBUM_RE.test(url)) {
    return {
      kind: "rejected",
      reason: "Imgur album links aren't supported. Open the album, copy each image's direct link, and paste them one by one.",
    };
  }

  if (DIRECT_IMG_RE.test(url) && isTrusted(url)) {
    return { kind: "direct", url };
  }

  const imgurMatch = url.match(IMGUR_SINGLE_RE);
  if (imgurMatch) return { kind: "direct", url: `https://i.imgur.com/${imgurMatch[1]}.jpg` };

  const giphyMatch = url.match(GIPHY_PAGE_RE);
  if (giphyMatch) return { kind: "direct", url: `https://media.giphy.com/media/${giphyMatch[1]}/giphy.gif` };

  if (TENOR_PAGE_RE.test(url)) {
    return {
      kind: "rejected",
      reason: "Tenor page links don't include the direct file. Click 'Share', pick 'Copy GIF address', and paste that .gif URL instead.",
    };
  }

  if (DIRECT_IMG_RE.test(url) && !isTrusted(url)) {
    return {
      kind: "rejected",
      reason: "War Era only accepts images from: imgur, giphy, tenor, cloudinary, postimages, postimg, imgbb, imagebam.",
    };
  }

  if (isTrusted(url)) {
    return {
      kind: "rejected",
      reason: "That looks like a page URL, not a direct image link. Right-click the image and pick 'Copy image address'.",
    };
  }

  return {
    kind: "rejected",
    reason: "Not a recognised image URL. War Era accepts: imgur, giphy, tenor, cloudinary, postimages, postimg, imgbb, imagebam.",
  };
}
