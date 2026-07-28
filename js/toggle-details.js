function toggleDetails(id) {
    const detail = document.getElementById(id);

    if (!detail) return;

    detail.classList.toggle("active");
}