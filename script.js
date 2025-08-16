const posts = [
  {
    title: "Postingan Pertama",
    date: "17 Agustus 2025",
    content: "Selamat datang di blog pribadiku! Ini adalah postingan pertama. Di sini kamu bisa menuliskan cerita, pengalaman, atau apapun yang ingin dibagikan."
  },
  {
    title: "Belajar HTML & CSS",
    date: "20 Agustus 2025",
    content: "HTML (HyperText Markup Language) adalah kerangka dasar sebuah website, sedangkan CSS (Cascading Style Sheets) digunakan untuk mempercantik tampilan. Dengan menguasainya, kamu bisa membuat blog yang rapi dan menarik."
  }
];

function openPost(index) {
  document.getElementById("home").style.display = "none";
  document.getElementById("about").style.display = "none";
  document.getElementById("contact").style.display = "none";

  const detail = document.getElementById("detail");
  detail.style.display = "block";
  detail.innerHTML = `
    <h2>${posts[index].title}</h2>
    <p class="date">${posts[index].date}</p>
    <p>${posts[index].content}</p>
    <a href="#" id="back" onclick="goBack()">← Kembali</a>
  `;
}

function goBack() {
  document.getElementById("detail").style.display = "none";
  document.getElementById("home").style.display = "block";
}

function showPage(page) {
  document.getElementById("home").style.display = "none";
  document.getElementById("about").style.display = "none";
  document.getElementById("contact").style.display = "none";
  document.getElementById("detail").style.display = "none";

  document.getElementById(page).style.display = "block";
}
