// The home page works without this file. It only plays the Chaos clips while they are in view,
// and holds the videos still for visitors who asked for less motion.
const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const videos = document.querySelectorAll('video');

if (isCalm) {
  for (const video of videos) {
    video.autoplay = false;
    video.pause();
  }
} else {
  const watch = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play().catch(() => {}); // Low Power Mode: the picture stays.
      else target.pause();
    }
  }, { threshold: 0.25 });
  for (const video of videos) watch.observe(video);
}
