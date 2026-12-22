"use client";

// Єдине місце підключення GSAP: плагіни реєструються тут,
// компоненти імпортують gsap, ScrollTrigger і useGSAP лише звідси.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
