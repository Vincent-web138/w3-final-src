import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

export function gsapAnimations() {
  // 1. Timeline GSAP (Hero sur index.html)
  if (document.querySelector('.hero')) {
    const heroTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    heroTl
      .from('.hero-title', {
        y: 25,
        opacity: 0,
        duration: 0.7,
      })
      .to('.hero-title', {
        duration: 1,
        scrambleText: {
          text: 'Species: Unknown',
          chars: '01X#/■',
          speed: 0.6,
        },
      }, '<')
      .from('.hero-subtitle', {
        y: 20,
        opacity: 0,
        duration: 0.6,
      }, '-=0.5')
      .from('.hero-cta', {
        y: 15,
        opacity: 0,
        duration: 0.5,
      }, '-=0.4');
  }

  // 2. Animations ScrollTrigger (au moins deux)
  if (document.querySelector('.lancement .card')) {
    gsap.from('.lancement .card', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '.lancement',
        start: 'top 80%',
        once: true,
      },
    });
  }

  if (document.querySelector('.game-zones .card')) {
    gsap.from('.game-zones .card', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '.game-zones',
        start: 'top 80%',
        once: true,
      },
    });
  }

  if (document.querySelector('.game-controls')) {
    gsap.from('.game-controls', {
      y: 25,
      opacity: 0,
      duration: 0.6,
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '.game-controls',
        start: 'top 85%',
        once: true,
      },
    });
  }

  // 3. Animation SVG (ex. un élément SVG avec la classe .svg-anim)
  if (document.querySelector('.svg-anim')) {
    gsap.from('.svg-anim', {
      scale: 0.85,
      opacity: 0,
      rotation: -8,
      duration: 0.8,
      ease: 'back.out(1.7)',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '.svg-anim',
        start: 'top 85%',
        once: true,
      },
    });
  }
}
