<script setup>
import AboutMe from './AboutMe.vue';
import FeedCalculatorSection from './FeedCalculatorSection.vue';
import SkillsView from './SkillsView.vue';
import SoftSkillsView from './SoftSkillsView.vue';
import TeamProjectsView from './TeamProjectsView.vue';
import IndividualProjectsView from './IndividualProjectsView.vue';
import ExperienceView from './ExperienceView.vue';
import CertificatesView from './CertificatesView.vue';
import CreativeView from './CreativeView.vue';
import EntertainmentView from './EntertainmentView.vue';
import MoviesView from './MoviesView.vue';
import TravellingView from './TravellingView.vue';
import ContactView from './ContactView.vue';
import { useScrollReveal } from '@/composables/useScrollReveal';

useScrollReveal();
</script>

<template>
  <div class="homepage-wrapper">
    <AboutMe id="about" />
    <SkillsView id="skills" />
    <SoftSkillsView id="softskills" />
    <TeamProjectsView id="teamprojects" />
    <IndividualProjectsView id="individualprojects" />
    <FeedCalculatorSection id="internship" />
    <ExperienceView id="experience" />
    <CertificatesView id="certificates" />
    <CreativeView id="creative" />
    <!-- <EntertainmentView id="entertainment" /> -->
    <!-- <MoviesView id="movie" /> -->
    <!-- <TravellingView id="travelling" /> -->
    <ContactView id="contact" />
  </div>
</template>
