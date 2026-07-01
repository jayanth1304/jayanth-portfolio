import { education } from "./education.js";
import { experience } from "./experience.js";
import { focusAreas } from "./focusAreas.js";
import { profile } from "./profile.js";
import { skillGroups } from "./skills.js";
import { workItems } from "./workItems.js";

const validRouteTypes = new Set(["work", "research"]);
const validStatuses = new Set(["completed", "active", "research-in-progress"]);
const monthPattern = /^\d{4}-(0[1-9]|1[0-2])$/;

function addMissingValueError(errors, value, label) {
  if (value === null || value === undefined || value === "") {
    errors.push(`${label} is required.`);
  }
}

function validateUniqueValues(errors, items, key, label) {
  const seenValues = new Set();

  for (const item of items) {
    const value = item[key];

    if (seenValues.has(value)) {
      errors.push(`${label} must be unique: ${value}.`);
    }

    seenValues.add(value);
  }
}

function validateMonth(errors, value, label) {
  if (value && !monthPattern.test(value)) {
    errors.push(`${label} must use YYYY-MM format.`);
  }
}

function validateLinks(errors, links, itemId) {
  for (const [linkType, linkValue] of Object.entries(links ?? {})) {
    if (linkValue !== null && typeof linkValue !== "string") {
      errors.push(`${itemId} link ${linkType} must be a string or null.`);
    }
  }
}

export function validatePortfolioContent() {
  const errors = [];
  const focusAreaIds = new Set(focusAreas.map((focusArea) => focusArea.id));
  const stablecoinAml = workItems.find((item) => item.id === "stablecoin-aml");

  addMissingValueError(errors, profile.displayName, "profile.displayName");
  addMissingValueError(errors, profile.fullName, "profile.fullName");
  addMissingValueError(errors, profile.title, "profile.title");
  addMissingValueError(errors, profile.location, "profile.location");
  addMissingValueError(errors, profile.email, "profile.email");
  addMissingValueError(errors, profile.summary, "profile.summary");
  addMissingValueError(
    errors,
    profile.availability?.status,
    "profile.availability.status",
  );

  validateUniqueValues(errors, experience, "id", "Experience id");
  validateUniqueValues(errors, workItems, "id", "Work item id");
  validateUniqueValues(errors, workItems, "slug", "Work item slug");
  validateUniqueValues(errors, focusAreas, "id", "Focus area id");
  validateUniqueValues(errors, skillGroups, "id", "Skill group id");

  for (const educationEntry of education) {
    validateMonth(
      errors,
      educationEntry.startDate,
      `${educationEntry.id}.startDate`,
    );
    validateMonth(errors, educationEntry.endDate, `${educationEntry.id}.endDate`);
  }

  for (const experienceEntry of experience) {
    validateMonth(
      errors,
      experienceEntry.startDate,
      `${experienceEntry.id}.startDate`,
    );
    validateMonth(
      errors,
      experienceEntry.endDate,
      `${experienceEntry.id}.endDate`,
    );
  }

  for (const item of workItems) {
    if (!validRouteTypes.has(item.routeType)) {
      errors.push(`${item.id} has invalid routeType: ${item.routeType}.`);
    }

    if (!validStatuses.has(item.status)) {
      errors.push(`${item.id} has invalid status: ${item.status}.`);
    }

    if (!Array.isArray(item.contributions)) {
      errors.push(`${item.id}.contributions must be an array.`);
    }

    if (!Array.isArray(item.outcomes)) {
      errors.push(`${item.id}.outcomes must be an array.`);
    }

    if (item.routeType === "work" && item.status === "research-in-progress") {
      errors.push(`${item.id} is completed work and cannot be research-in-progress.`);
    }

    for (const focusAreaId of item.focusAreaIds ?? []) {
      if (!focusAreaIds.has(focusAreaId)) {
        errors.push(`${item.id} references unknown focus area: ${focusAreaId}.`);
      }
    }

    validateLinks(errors, item.links, item.id);
  }

  if (!stablecoinAml) {
    errors.push("stablecoin-aml work item is required.");
  } else if (stablecoinAml.status !== "research-in-progress") {
    errors.push("stablecoin-aml must remain research-in-progress.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
