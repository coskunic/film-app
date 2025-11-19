export interface Movie {
  id: string;
  filmAdi: string;
  tur: string;
  puan: number;
  posterUrl?: string;
  aciklama: string;
  sure?: string;
  createdAt?: any;
}

export type MovieFormData = Omit<Movie, "id" | "createdAt">;
