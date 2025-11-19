import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";
import { db, storage } from "../config/firebase";
import { Movie, MovieFormData } from "../types/movie";

const COLLECTION_NAME = "movies";

export const movieService = {
  async getMovies(): Promise<Movie[]> {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    return querySnapshot.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        } as Movie)
    );
  },

  async getMovie(id: string): Promise<Movie | null> {
    const docRef = doc(db, COLLECTION_NAME, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Movie;
    }
    return null;
  },

  async addMovie(movieData: MovieFormData, imageUri?: string): Promise<string> {
    let posterUrl = "";

    if (imageUri) {
      posterUrl = await this.uploadPoster(imageUri);
    }

    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...movieData,
      posterUrl,
      createdAt: serverTimestamp(),
    });

    return docRef.id;
  },

  async updateMovie(
    id: string,
    movieData: Partial<MovieFormData>,
    imageUri?: string
  ): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, id);
    let updateData: any = { ...movieData };

    if (imageUri) {
      const oldMovie = await this.getMovie(id);
      if (oldMovie?.posterUrl) {
        await this.deletePoster(oldMovie.posterUrl);
      }
      updateData.posterUrl = await this.uploadPoster(imageUri);
    }

    await updateDoc(docRef, updateData);
  },

  async deleteMovie(id: string): Promise<void> {
    const movie = await this.getMovie(id);

    if (movie?.posterUrl) {
      await this.deletePoster(movie.posterUrl);
    }

    await deleteDoc(doc(db, COLLECTION_NAME, id));
  },

  async uploadPoster(uri: string): Promise<string> {
    const response = await fetch(uri);
    const blob = await response.blob();

    const filename = `${Date.now()}_poster.jpg`;
    const storageRef = ref(storage, `posters/${filename}`);

    await uploadBytes(storageRef, blob);
    return getDownloadURL(storageRef);
  },

  async deletePoster(url: string): Promise<void> {
    try {
      const storageRef = ref(storage, url);
      await deleteObject(storageRef);
    } catch (error) {
      console.error("Poster silinirken hata:", error);
    }
  },
};
