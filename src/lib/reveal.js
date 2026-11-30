// Svelte action: เลื่อนมาถึงแล้วค่อยแสดง องค์ประกอบ
export function reveal(node, delay = 0) {
  if (!('IntersectionObserver' in window)) return;

  node.style.opacity = '0';
  node.style.transform = 'translateY(16px)';
  node.style.transition = `opacity .7s ease ${delay}ms, transform .7s cubic-bezier(.2,.7,.2,1) ${delay}ms`;

  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        node.style.opacity = '1';
        node.style.transform = 'none';
        io.disconnect();
      }
    },
    { threshold: 0.12 }
  );
  io.observe(node);

  return { destroy: () => io.disconnect() };
}
