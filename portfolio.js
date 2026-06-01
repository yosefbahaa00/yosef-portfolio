document.addEventListener('DOMContentLoaded', function() {
    const mainButton = document.getElementById('alert-btn');
    if (mainButton) {
        mainButton.addEventListener('click', function() {
            Swal.fire({
                title: 'How Are YOU In My Portfolio!',
                text: 'My Name IS Yosef Bahaa And I Am A Web Developer And This Is My Portfolio',
                icon: 'success',
                confirmButtonText: 'thanks for visiting',
                confirmButtonColor: '#4f46e5',
                background: '#1e293b',
                color: '#f8fafc'
            });
        });
    }
});
