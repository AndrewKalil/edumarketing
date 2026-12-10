// Mirrors the featured_max trigger in backend ticket 64-achievements.
export const ACHIEVEMENTS_FEATURED_MAX = 3;

// The first four-digit number in a year label: 2025 in "2025–26", 2018 in "2018-19", 2023 in "2023".
export const YEAR_LABEL_START_PATTERN = /\d{4}/;

// En dash, em dash, minus sign and hyphen all mean "to" in a year range; grouping treats them alike.
export const YEAR_LABEL_DASH_PATTERN = /[\u2010-\u2015\u2212-]/g;
export const YEAR_LABEL_DASH = "\u2013";

export const ACHIEVEMENT_PUBLIC_PATH = "/achievements";
