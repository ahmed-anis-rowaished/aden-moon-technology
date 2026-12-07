interface ServiceImage {
  src: string;
  alt: string;
}

export function useServiceImages(_serviceKey: string, fallbackImages: ServiceImage[]) {
  return fallbackImages;
}
