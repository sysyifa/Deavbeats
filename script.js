    const tombol = document.querySelector("#tombol-mode");
    tombol.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      tombol.textContent = document.body.classList.contains("dark-mode")
        ? "Dark Mode"
        : "Light Mode";
    });
