import { motion } from "motion/react";
import { Card } from "@/components/ui/card";

/** The shared-ui <Card> as a motion component — use it for animated cards (entrance, hover lift). */
export const MotionCard = motion.create(Card);

export default MotionCard;
