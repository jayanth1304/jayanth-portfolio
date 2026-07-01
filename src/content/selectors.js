import { experience } from "./experience.js";
import { focusAreas } from "./focusAreas.js";
import { skillGroups } from "./skills.js";
import { workItems } from "./workItems.js";

export function getWorkItemBySlug(slug) {
  return workItems.find((item) => item.slug === slug) ?? null;
}

export function getProjectBySlug(slug) {
  return (
    workItems.find((item) => item.slug === slug && item.routeType === "work") ??
    null
  );
}

export function getResearchBySlug(slug) {
  return (
    workItems.find(
      (item) => item.slug === slug && item.routeType === "research",
    ) ?? null
  );
}

export function getFeaturedWorkItems() {
  return workItems.filter((item) => item.featured);
}

export function getWorkItemsByFocusArea(focusAreaId) {
  return workItems.filter((item) => item.focusAreaIds.includes(focusAreaId));
}

export function getFocusAreaById(id) {
  return focusAreas.find((focusArea) => focusArea.id === id) ?? null;
}

export function getSortedExperience() {
  return [...experience].sort((first, second) =>
    second.startDate.localeCompare(first.startDate),
  );
}

export function getSortedSkillGroups() {
  return [...skillGroups].sort((first, second) => first.priority - second.priority);
}
