import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { movieService } from "../services/movieService";
import { MovieFormData } from "../types/movie";

export const useMovies = () => {
  return useQuery({
    queryKey: ["movies"],
    queryFn: movieService.getMovies,
  });
};

export const useMovie = (id: string) => {
  return useQuery({
    queryKey: ["movie", id],
    queryFn: () => movieService.getMovie(id),
    enabled: !!id,
  });
};

export const useAddMovie = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      movieData,
      imageUri,
    }: {
      movieData: MovieFormData;
      imageUri?: string;
    }) => movieService.addMovie(movieData, imageUri),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["movies"] });
    },
  });
};

export const useUpdateMovie = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      movieData,
      imageUri,
    }: {
      id: string;
      movieData: Partial<MovieFormData>;
      imageUri?: string;
    }) => movieService.updateMovie(id, movieData, imageUri),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["movies"] });
    },
  });
};

export const useDeleteMovie = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => movieService.deleteMovie(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["movies"] });
    },
  });
};
