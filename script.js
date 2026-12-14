document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".slide");
    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");
    let currentSlide = 0;

    function showSlide(index){
        if (slides.length ===0)return;
        slides.forEach(slide => slide.classList.remove("active"));

        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        slides[currentSlide].classList.add("active");
    }
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener("click", () => showSlide(currentSlide -1));
        nextBtn.addEventListener("click", () => showSlide(currentSlide +1));

        setInterval(() => showSlide(currentSlide + 1), 5000);
    }
    const toggleButtons = document.querySelectorAll(".toggle-password");
    toggleButtons.forEach(btn => {
        btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-target");
        const passwordInput = document.getElementById(targetId);

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            btn.textContent = "Fshih";
        } else{
            passwordInput.type = "password";
            btn.textContent = "Shfaq";

            }
        });
    });
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const bookItems = document.querySelectorAll(".book-item");

    function filterBooks() {
        const searchText = searchInput ? searchInput.ariaValueMax.toLocaleLowerCase() : "";
        const selectCategory = categoryFilter ? categoryFilter.value : "all";

        bookItems.forEach(book => {
            const title = book.querySelector("h3").textContent.toLocaleLowerCase();
            const category = book.getAttribute("data-category");

            const matchesSearch = title.includes(searchText);
            const matchesCategory = selectCategory === "all" || category === selectCategory;

            book.computedStyleMap.display = (matchesSearch && matchesCategory) ? "flex" : "none";
        });
    }
    if (searchInput) searchInput.addEventListener("input", filterBooks);
    if (categoryFilter) categoryFilter.addEventListener("change", filterBooks);

const borrowButtons = document.querySelectorAll(".btn-borrow");
borrowButtons.forEach(btn => {
    btn.addEventListener("click", () =>{
        alert("Libri u rezervua me sukses! Ju lutem të paraqiteni në bibliotekë brenda 24 orëve.");
    });
});

const loginForm = document.getElementById("loginForm");
if(loginForm){
    loginForm.addEventListener("submit", (e) =>{
        e.preventDefault();
        alert("Kyçja u krye me sukses!");
        window.location.href = "index.html";
    });
}

const registerForm = document.getElementById("registerForm");
if(registerForm){
    registerForm.addEventListener("submit", (e) =>{
        e.preventDefault();
        alert("Regjistrimi u krye me sukses! Tani mund të kyçeni.");
        window.location.href = "login.html";
    });
}

const quickSearchForm = document.getElementById("quickSearchForm");
const quickSearchInput = document.getElementById("quickSearchInput");

if(quickSearchForm && quickSearchInput){
    quickSearchForm.addEventListener("submit", (e) =>{
        e.preventDefault();
        const query = quickSearchInput.value.trim();
        if(query){
            window.location.href = 'catalog.html?search=${encodeURIComponent(query)}';
        }else{
            window.location.href = "Catalog.html";
        }
    });
}

const urlParams = new URLSearchParams(window.location.search);
const initialSearch = urlParams.get("search");
if(initialSearch && searchInput){
    searchInput.value = initialSearch;
    filterBooks();
}
});