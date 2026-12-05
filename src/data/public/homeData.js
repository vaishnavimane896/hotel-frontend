import { img, IMG } from "../images";

// Bookable time slots offered in the table finder (no opening-hours data is implied).
export const TIME_SLOTS = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM",
];
export const OCCASIONS = ["None", "Birthday", "Anniversary", "Family Dinner", "Business Meeting", "Date Night"];

/** Decorative hero photo (not presented as the restaurant's own gallery). */
export const HERO_IMAGE = img(IMG.restaurant, 1600);
