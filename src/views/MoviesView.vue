<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Movies</h1>
      <p class="page-description">
        Cinematic stories that inspire my visual composition, pacing, and detail—essential ingredients for great UI.
      </p>

      <div class="projects-grid">
        <!-- Iterate over each year group instead of individual movies -->
        <div
          v-for="(yearGroup, index) in moviesByYear"
          :key="yearGroup.year"
          class="year-container"
        >
          <!-- Pass the currently active movie to the MovieCard -->
          <MovieCard
            v-if="yearGroup.movies.length > 0"
            :year="yearGroup.year"
            :title="yearGroup.movies[yearGroup.currentIndex].title"
            :date="yearGroup.movies[yearGroup.currentIndex].date"
            :location="yearGroup.movies[yearGroup.currentIndex].location"
            :image="yearGroup.movies[yearGroup.currentIndex].image"
            @prev="prevMovie(index)"
            @next="nextMovie(index)"
          />

          <div v-else class="no-movies">No movies available.</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import MovieCard from '../components/ui/MovieCard.vue';

// Restructured data to group movies by year
const moviesByYear = ref([
  {
    year: '2023',
    currentIndex: 0,
    movies: [
      {
        id: 1,
        title: 'AntMan 3',
        date: 'Oct 12, 2023',
        location: 'Prime Cineplex',
        image: new URL('../assets/movies/year_23/antman.PNG', import.meta.url)
          .href,
      },
      {
        id: 2,
        title: 'The Marvel',
        date: 'Nov 05, 2023',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_23/the-marvels.PNG',
          import.meta.url,
        ).href,
      },
    ],
  },
  {
    year: '2024',
    currentIndex: 0,
    movies: [
      {
        id: 1,
        title: 'Inside Out 2',
        date: 'Feb 24, 2024',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_24/inside-out-2.PNG',
          import.meta.url,
        ).href,
      },
      {
        id: 2,
        title: 'Moana 2',
        date: 'Feb 24, 2024',
        location: 'Prime Cineplex',
        image: new URL('../assets/movies/year_24/moana-2.PNG', import.meta.url)
          .href,
      },
    ],
  },
  {
    year: '2025',
    currentIndex: 0,
    movies: [
      {
        id: 1,
        title: 'The Lion King',
        date: 'Jul 05, 2025',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_25/the-lion-king.PNG',
          import.meta.url,
        ).href,
      },
      {
        id: 2,
        title: 'Elio',
        date: 'Jul 05, 2025',
        location: 'Prime Cineplex',
        image: new URL('../assets/movies/year_25/elio.PNG', import.meta.url)
          .href,
      },
      {
        id: 3,
        title: 'Brand New Day',
        date: 'Jul 05, 2025',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_25/brand-new-day.PNG',
          import.meta.url,
        ).href,
      },
    ],
  },
  {
    year: '2026',
    currentIndex: 0,
    movies: [
      {
        id: 1,
        title: 'Mercy',
        date: 'January 23, 2026',
        location: 'Prime Cineplex',
        image: new URL('../assets/movies/year_26/mercy.PNG', import.meta.url)
          .href,
      },
      {
        id: 2,
        title: 'GOAT',
        date: 'February 15, 2026',
        location: 'Prime Cineplex',
        image: new URL('../assets/movies/year_26/goat.PNG', import.meta.url)
          .href,
      },
      {
        id: 3,
        title: 'Hoppers',
        date: 'March 5, 2026',
        location: 'Prime Cineplex',
        image: new URL('../assets/movies/year_26/hoppers.PNG', import.meta.url)
          .href,
      },
      {
        id: 4,
        title: 'Project Hail Mary',
        date: 'March 19, 2026',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_26/project-hail-marry.PNG',
          import.meta.url,
        ).href,
      },
      {
        id: 5,
        title: 'The Super Mario Galaxy Movie',
        date: 'January 4, 2026',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_26/super-mario.PNG',
          import.meta.url,
        ).href,
      },
      {
        id: 6,
        title: 'Master of the Universe',
        date: 'June 6, 2026',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/master-of-the-universe.PNG',
          import.meta.url,
        ).href,
      },
      {
        id: 7,
        title: 'Toy Story 5',
        date: 'June 18, 2026',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_26/toy-story.PNG',
          import.meta.url,
        ).href,
      },
      {
        id: 8,
        title: 'Supergirl',
        date: 'June 18, 2026',
        location: 'Legend Cinema',
        image: new URL(
          '../assets/movies/year_26/supergirl.PNG',
          import.meta.url,
        ).href,
      },
    ],
  },
  {
    year: 'Upcoming',
    currentIndex: 0,
    movies: [
      {
        id: 4,
        title: 'Not Alone',
        date: '2027',
        location: 'TBA',
        image: new URL(
          '../assets/movies/upcoming/not-alone.PNG',
          import.meta.url,
        ).href,
      },
    ],
  },
]);

// Navigate to the previous movie in the specific year's array
const prevMovie = (yearIndex) => {
  const group = moviesByYear.value[yearIndex];
  if (group.movies.length > 0) {
    group.currentIndex =
      (group.currentIndex - 1 + group.movies.length) % group.movies.length;
  }
};

// Navigate to the next movie in the specific year's array
const nextMovie = (yearIndex) => {
  const group = moviesByYear.value[yearIndex];
  if (group.movies.length > 0) {
    group.currentIndex = (group.currentIndex + 1) % group.movies.length;
  }
};
</script>

<style scoped>
/* Existing Styles */
.viewport-section {
  width: 100%;
  scroll-margin-top: var(--navbar-height, 44px);
  min-height: calc(100vh - var(--navbar-height, 44px));
  min-height: calc(100dvh - var(--navbar-height, 44px));
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: var(--section-padding-top, 32px) 0.75rem 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #c0ceff 0%, #F8FAFC 100%);
}

.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;

}

.page-title {
  font-size: 40px;
  font-weight: 600;
  text-align: left;
  margin-top: 0;
  margin-bottom: 8px;
}

.page-description {
  font-size: 1.05rem;
  color: #4b5563;
  line-height: 1.6;
  margin-top: 0;
  margin-bottom: 24px;
  text-align: left;
  max-width: 100%;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.year-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.carousel-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 10px;
}

.year-title {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
}

.nav-btn {
  background: none;
  border: 1px solid #ccc;
  border-radius: 50%;
  width: 35px;
  height: 35px;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 18px;
  transition: all 0.2s ease;
}

.nav-btn:hover:not(:disabled) {
  background-color: #f0f0f0;
}

.nav-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.no-movies {
  text-align: center;
  padding: 2rem;
  background: #f9f9f9;
  border-radius: 8px;
}
</style>
