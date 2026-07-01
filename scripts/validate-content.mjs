import { validatePortfolioContent } from "../src/content/index.js";

const validation = validatePortfolioContent();

if (!validation.valid) {
  console.error("Portfolio content validation failed:");

  for (const error of validation.errors) {
    console.error(`- ${error}`);
  }

  process.exit(1);
}

console.log("Portfolio content validation passed.");
