const apiKey =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "AIzaSyAcsD2M_WrBW_ep7k4gGdxABgcAvRvRYT0";

type LoaderMaps = {
  Map?: typeof google.maps.Map;
  importLibrary?: (name: string) => Promise<unknown>;
  __ib__?: () => void;
};

let mapsPromise: Promise<void> | null = null;

function mapsHolder() {
  const holder = window as unknown as { google?: { maps?: LoaderMaps } };
  holder.google ??= {};
  holder.google.maps ??= {};
  return holder.google.maps;
}

function ensureLoader() {
  if (!apiKey) throw new Error("Missing Google Maps API key");
  const maps = mapsHolder();
  if (typeof maps.importLibrary === "function") return;

  const requested = new Set<string>();
  let loading: Promise<void> | null = null;
  const bootstrap = (name: string) => {
    requested.add(name);
    loading ??= new Promise<void>((resolve, reject) => {
      const params = new URLSearchParams({
        key: apiKey,
        v: "weekly",
        libraries: [...requested].join(","),
        callback: "google.maps.__ib__",
      });
      maps.__ib__ = () => resolve();
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?${params}`;
      script.async = true;
      script.onerror = () => {
        loading = null;
        reject(new Error("Google Maps failed to load"));
      };
      document.head.appendChild(script);
    });
    return loading.then(() => {
      const current = mapsHolder().importLibrary;
      if (current && current !== bootstrap) return current(name);
      return undefined;
    });
  };
  maps.importLibrary = bootstrap;
}

export function loadGoogleMaps() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.google?.maps?.Map) return Promise.resolve();
  if (!apiKey) return Promise.reject(new Error("Missing Google Maps API key"));
  if (!mapsPromise) {
    try {
      ensureLoader();
    } catch (error) {
      return Promise.reject(error instanceof Error ? error : new Error("Missing Google Maps API key"));
    }
    const load = mapsHolder().importLibrary;
    if (!load) {
      mapsPromise = Promise.reject(new Error("Google Maps failed to load"));
    } else {
      mapsPromise = load("maps")
        .then(() => undefined)
        .catch((error: unknown) => {
          mapsPromise = null;
          throw error;
        });
    }
  }
  return mapsPromise;
}

const quietMapStyle: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#f0eeea" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#4d4c47" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#f7f5f1" }] },
  { featureType: "administrative", elementType: "geometry", stylers: [{ visibility: "off" }] },
  { featureType: "administrative.country", elementType: "geometry.stroke", stylers: [{ visibility: "on" }, { color: "#d3cec3" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#191b18" }] },
  { featureType: "landscape.natural.terrain", elementType: "geometry", stylers: [{ color: "#e2e4d8" }] },
  { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "poi", elementType: "geometry", stylers: [{ color: "#e4dfd6" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#cad6c0" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#ddd8cd" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#7d776a" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#f7dcc8" }] },
  { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#e8c4ab" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#a9cdc9" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#3b6764" }] },
  { featureType: "water", elementType: "labels.text.stroke", stylers: [{ color: "#c2dcd9" }] },
];

export function quietMapOptions(options: google.maps.MapOptions): google.maps.MapOptions {
  return {
    styles: quietMapStyle,
    renderingType: google.maps.RenderingType.RASTER,
    backgroundColor: "#f0eeea",
    clickableIcons: false,
    keyboardShortcuts: false,
    cameraControl: false,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: false,
    rotateControl: false,
    scaleControl: false,
    zoomControl: true,
    ...options,
  };
}
