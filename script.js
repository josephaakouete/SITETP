// --- SAISIE DES NOTES ---
const noteForm = document.getElementById('noteForm');

// On vérifie si le formulaire existe sur la page actuelle avant d'ajouter l'événement
if (noteForm) {
    noteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nom = document.getElementById('nom').value;
        const n1 = parseFloat(document.getElementById('n1').value);
        const n2 = parseFloat(document.getElementById('n2').value);
        
        const moyenne = (n1 + n2) / 2;
        const etat = moyenne >= 10 ? "Admis" : "Ajourné";

        const etudiant = {
            id: Date.now(),
            nom: nom,
            moyenne: moyenne.toFixed(2),
            etat: etat
        };

        let liste = JSON.parse(localStorage.getItem('promo2024')) || [];
        liste.push(etudiant);
        localStorage.setItem('promo2024', JSON.stringify(liste));

        const msg = document.getElementById('msg');
        msg.style.color = "#db2777";
        msg.innerText = "Données enregistrées avec succès !";
        
        this.reset();
    });
}

// --- AFFICHAGE DES RÉSULTATS ---
function renderTable() {
    const table = document.getElementById('displayArea');
    
    // Si on n'est pas sur la page des résultats, on arrête la fonction ici
    if (!table) return; 

    const data = JSON.parse(localStorage.getItem('promo2024')) || [];
    table.innerHTML = "";

    if(data.length === 0) {
        table.innerHTML = '<tr><td colspan="4" style="text-align:center">Aucune donnée disponible</td></tr>';
        return;
    }

    data.forEach(item => {
        const row = document.createElement('tr');
        const badgeColor = item.etat === "Admis" ? "admis" : "ajourne";
        
        row.innerHTML = `
            <td style="font-weight: 600;">${item.nom}</td>
            <td>${item.moyenne} / 20</td>
            <td><span class="badge ${badgeColor}">${item.etat}</span></td>
            <td><button class="btn-delete" onclick="supprimer(${item.id})">Supprimer</button></td>
        `;
        table.appendChild(row);
    });
}

// Un seul écouteur DOMContentLoaded suffit (vous l'aviez mis en double)
document.addEventListener('DOMContentLoaded', renderTable);

// --- SUPPRESSION ---
window.supprimer = function(id) {
    let data = JSON.parse(localStorage.getItem('promo2024')) || [];
    data = data.filter(student => student.id !== id);
    localStorage.setItem('promo2024', JSON.stringify(data));
    renderTable(); // Met à jour le tableau immédiatement
};