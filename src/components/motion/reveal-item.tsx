"use client";

import { motion } from "motion/react";
import type { ComponentProps } from "react";
import { REVEAL_VARIANTS } from "@/components/deck/slide-motion";

/** A block that fades and rises in, staggered with its siblings when the slide enters. */
export const RevealItem = (props: ComponentProps<typeof motion.div>) => (
  <motion.div variants={REVEAL_VARIANTS} {...props} />
);
