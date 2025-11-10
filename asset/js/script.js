document.addEventListener('DOMContentLoaded', function() {

    const inputTugas = document.getElementById('inputTugas');
    const tombolTambah = document.getElementById('tombolTambah');
    const daftarTugas = document.getElementById('daftarTugas');

    muatTugas();

    function tambahTugasBaru() {
        const teksTugas = inputTugas.value;

        if (teksTugas.trim() === "") {
            return; 
        }
            
        const li = document.createElement('li');

        const spanTeks = document.createElement('span');
        spanTeks.textContent = teksTugas;
        li.appendChild(spanTeks);

        const iconHapus = document.createElement('i');
        iconHapus.className = 'fa-solid fa-trash';
        li.appendChild(iconHapus);

        daftarTugas.appendChild(li);

        inputTugas.value = "";

        simpanTugas();
    }

    function kelolaTugas(e) {
        if (e.target.tagName === 'SPAN') {
            e.target.parentElement.classList.toggle('selesai');
        } else if (e.target.classList.contains('fa-trash')) {
            const li = e.target.parentElement;
            daftarTugas.removeChild(li);
        }

        simpanTugas();
    }

    function simpanTugas() {
        localStorage.setItem('dataTugas', daftarTugas.innerHTML);
    }

    function muatTugas() {
        const dataTersimpan = localStorage.getItem('dataTugas');
        if (dataTersimpan) {
            daftarTugas.innerHTML = dataTersimpan;
        }
    }

    tombolTambah.addEventListener('click', tambahTugasBaru);
    inputTugas.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            tambahTugasBaru();
        }
    });

    daftarTugas.addEventListener('click', kelolaTugas);
});