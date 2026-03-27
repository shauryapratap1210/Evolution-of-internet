const elements = document.querySelectorAll('.hidden, .hidden-left, .hidden-right');

function showOnScroll() {
  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const height = window.innerHeight;

    if (top < height - 100) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', showOnScroll);

// 🔥 THIS LINE FIXES EVERYTHING
window.dispatchEvent(new Event('scroll'));

const text = "Evolution of Internet";
let i = 0;

function typing() {
  if (i < text.length) {
    document.getElementById("type").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 80);
  }
}

typing();

window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

window.addEventListener("scroll", () => {
  let scroll = document.documentElement.scrollTop;
  let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  let scrolled = (scroll / height) * 100;
  document.getElementById("progress").style.width = scrolled + "%";
});