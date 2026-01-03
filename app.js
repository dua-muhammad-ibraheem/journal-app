import supabase from './config.js';

// 1. Elements Selection
const moodBtns = document.querySelectorAll('.mood-btn');
const saveBtn = document.querySelector('#save-btn');
const journalInput = document.querySelector('#journal-input');
const logoutBtn = document.querySelector('#logout-btn');
const entriesList = document.querySelector('#entries-list');

let selectedMood = null;

// 2. Mood Selection (Pill Buttons)
moodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        moodBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedMood = btn.getAttribute('data-mood');
    });
});

// 3. Save Entry Logic
saveBtn.addEventListener('click', async () => {
    const content = journalInput.value.trim();

    if (!selectedMood) return alert("Please select a mood!");
    if (!content) return alert("Please write something!");

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("Please login again.");

    const { error } = await supabase.from('journal-enteries').insert([
        { 
            mood: selectedMood, 
            reflection: content, 
            user_id: user.id 
        }
    ]);

    if (error) {
        alert("Error saving!");
    } else {
        alert("Entry Saved! ✨");
        journalInput.value = "";
        moodBtns.forEach(b => b.classList.remove('active'));
        selectedMood = null;
        fetchEntries(); // List update karne ke liye
    }
});

// 4. Fetch Entries from Supabase
async function fetchEntries() {
    const { data, error } = await supabase
        .from('journal-enteries')
        .select('*')
        .order('created_at', { ascending: false });

    if (!error) {
        displayEntries(data);
    }
}

// 5. Display Entries (Theme Styles)
function displayEntries(entries) {
    if(!entriesList) return;

    entriesList.innerHTML = entries.map(item => `
        <div class="entry-item">
            <div class="entry-header">
                <span>${item.mood}</span>
                <span>${new Date(item.created_at).toLocaleDateString()}</span>
            </div>
            <div style="color: var(--cyprus); margin-top: 5px;">
                ${item.reflection}
            </div>
        </div>
    `).join('');
}

// 6. Logout Logic
if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        const { error } = await supabase.auth.signOut();
        if (!error) {
            window.location.href = 'index.html'; // Ya aapka login page jo bhi hai
        }
    });
}

// 7. Initial Load
fetchEntries();