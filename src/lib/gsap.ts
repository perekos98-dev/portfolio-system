"use client";

// Єдине місце підключення GSAP: плагіни реєструються тут,
// компоненти імпортують gsap, ScrollTrigger і useGSAP лише звідси.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase);
// The CSS "ease-out" of animate-rise, so letters revealed on scroll move as in the h1.
CustomEase.create("cssEaseOut", "M0,0 C0,0 0.58,1 1,1");

// The curve of animate-card, so case cards revealed on scroll move as those of the first screen.
CustomEase.create("cardEase", "M0,0 C0.22,1 0.36,1 1,1");

export { gsap, ScrollTrigger, useGSAP };
