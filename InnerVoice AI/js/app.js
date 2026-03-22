// ⚠️ For production, move this to a backend server (Node/Python)
const HF_TOKEN = "hf_your_token_here";
const HF_HEADERS = {
  "Authorization": `Bearer ${HF_TOKEN}`,
  "Content-Type": "application/json"
};
document.addEventListener('DOMContentLoaded', () => {
    // Navigation highlighting and Section toggling
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.section');

    // Make navigation work
    window.navigateTo = (sectionId) => {
        sections.forEach(sec => {
            sec.classList.remove('active-section');
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if(link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
        const targetSection = document.getElementById(sectionId);
        if(targetSection) {
            targetSection.classList.add('active-section');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            navigateTo(targetId);
            // close mobile menu if open
            document.querySelector('.nav-links').classList.remove('show');
        });
    });

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            document.querySelector('.nav-links').classList.toggle('show');
        });
    }

    // Bar Chart generation (fake data)
    const chartContainer = document.querySelector('.bar-chart');
    if (chartContainer) {
        chartContainer.innerHTML = '';
        const data = [40, 60, 30, 80, 50, 70, 40];
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        data.forEach((val, i) => {
            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.style.height = `${val}%`;
            bar.setAttribute('data-label', days[i]);
            // adding a slight delay for animation effect
            bar.style.animationDelay = `${i * 0.1}s`;
            chartContainer.appendChild(bar);
        });
    }

    // Journal functionality
    const imageUpload = document.getElementById('imageUpload');
    const imagePreviewContainer = document.getElementById('imagePreviewContainer');
    const imagePreview = document.getElementById('imagePreview');
    const removeImageBtn = document.getElementById('removeImageBtn');
    let uploadedImageData = null;

    if (imageUpload) {
        imageUpload.addEventListener('change', function() {
            if(this.files && this.files[0]) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    uploadedImageData = e.target.result;
                    imagePreview.src = uploadedImageData;
                    imagePreviewContainer.classList.remove('image-preview-hidden');
                };
                reader.readAsDataURL(this.files[0]);
            }
        });
    }

    if (removeImageBtn) {
        removeImageBtn.addEventListener('click', () => {
            imageUpload.value = "";
            uploadedImageData = null;
            imagePreviewContainer.classList.add('image-preview-hidden');
            imagePreview.src = "";
        });
    }

    // Mic button simulate
    const micBtn = document.getElementById('micBtn');
    let isRecording = false;
    let recognitionTimeout;
    
    if (micBtn) {
        micBtn.addEventListener('click', () => {
            isRecording = !isRecording;
            if(isRecording) {
                micBtn.classList.add('recording');
                micBtn.setAttribute('title', 'Recording... Click to stop');
                
                // Simulate speech to text effect
                recognitionTimeout = setTimeout(() => {
                    if (isRecording) {
                        const journalText = document.getElementById('journalText');
                        journalText.value += (journalText.value ? ' ' : '') + 'I have been feeling a bit overwhelmed lately with work...';
                        micBtn.classList.remove('recording');
                        micBtn.setAttribute('title', 'Use Voice Input');
                        isRecording = false;
                    }
                }, 3000);
            } else {
                clearTimeout(recognitionTimeout);
                micBtn.classList.remove('recording');
                micBtn.setAttribute('title', 'Use Voice Input');
            }
        });
    }

    // Journal Submit
    const journalForm = document.getElementById('journalForm');
    if (journalForm) {
        journalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const text = document.getElementById('journalText').value;
            if(!text) return;
            
            // Mock API call simulation
            const submitBtn = document.getElementById('submitJournalBtn');
            const ogText = submitBtn.innerText;
            submitBtn.innerText = 'Analyzing...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Determine mock mood based on text
                let mood = 'Stable';
                let emotions = ['Neutral'];
                let tags = ['General'];
                let visualInsight = 'Neutral Expression';

                const textLower = text.toLowerCase();
                
                if (textLower.includes('overwhelmed') || textLower.includes('stress') || textLower.includes('anxious')) {
                    mood = 'Anxious';
                    emotions = ['Stress', 'Overwhelm', 'Fatigue'];
                    tags = ['Work', 'Sleep issues'];
                    visualInsight = 'Fatigue Detected / Neutral Expression';
                } else if (textLower.includes('happy') || textLower.includes('good') || textLower.includes('great')) {
                    mood = 'Positive';
                    emotions = ['Joy', 'Contentment', 'Energy'];
                    tags = ['Good day', 'Productive'];
                    visualInsight = 'Smile Detected / Bright Expression';
                } else if (textLower.includes('sad') || textLower.includes('down') || textLower.includes('low')) {
                    mood = 'Low';
                    emotions = ['Sadness', 'Lethargy'];
                    tags = ['Low Energy', 'Need Rest'];
                    visualInsight = 'Low Energy / Frowning';
                }

                // Save to localStorage
                const newEntry = {
                    id: Date.now(),
                    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                    text: text,
                    image: uploadedImageData,
                    mood: mood,
                    emotions: emotions,
                    tags: tags,
                    visualInsight: visualInsight
                };
                
                let history = JSON.parse(localStorage.getItem('journalHistory') || '[]');
                history.unshift(newEntry);
                localStorage.setItem('journalHistory', JSON.stringify(history));

                // Display Results
                document.getElementById('resMood').innerText = newEntry.mood;
                document.getElementById('resEmotions').innerHTML = newEntry.emotions.map(em => `<span class="tag">${em}</span>`).join('');
                document.getElementById('resTags').innerHTML = newEntry.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
                
                const visualInsightWrapper = document.getElementById('visualInsightWrapper');
                if(uploadedImageData) {
                    visualInsightWrapper.style.display = 'block';
                    document.getElementById('resVisual').innerText = newEntry.visualInsight;
                } else {
                    visualInsightWrapper.style.display = 'none';
                }
                
                document.getElementById('analysisResult').classList.remove('hidden');
                
                // Clean up
                submitBtn.innerText = ogText;
                submitBtn.disabled = false;
                
                // Form reset is left to the user if they want to write a new one, 
                // but we could just clear the text area. Let's not clear it so they can read the analysis.
                
                // Update Dashboard UI
                renderHistory();
            }, 1500);
        });
    }

    window.renderHistory = () => {
        const historyList = document.getElementById('historyList');
        if(!historyList) return;
        
        const history = JSON.parse(localStorage.getItem('journalHistory') || '[]');
        
        if(history.length === 0) {
            historyList.innerHTML = '<p style="color:var(--text-light);font-size:0.9rem;">No recent entries. Start journaling to see insights.</p>';
            return;
        }
        
        historyList.innerHTML = '';
        history.slice(0, 3).forEach(entry => {
            const item = document.createElement('div');
            item.className = 'history-item';
            
            // Thumbnail
            let thumbHTML = '';
            if(entry.image) {
                thumbHTML = `<img src="${entry.image}" class="history-img" alt="thumb">`;
            } else {
                thumbHTML = `<div class="history-img"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg></div>`;
            }
            
            // Color code the mood
            let moodColor = 'var(--text-dark)';
            if(entry.mood === 'Anxious') moodColor = 'var(--warning)';
            if(entry.mood === 'Positive') moodColor = 'var(--success)';
            if(entry.mood === 'Low') moodColor = 'var(--danger)';

            item.innerHTML = `
                ${thumbHTML}
                <div class="history-content">
                    <div class="history-date">${entry.date} &bull; Mood: <span style="color:${moodColor}; font-weight: 500;">${entry.mood}</span></div>
                    <div class="history-text">${entry.text}</div>
                </div>
            `;
            historyList.appendChild(item);
        });
    };

    // Initial render
    renderHistory();
});

// ── 1. Analyze text journal entry ──────────────────────────
async function analyzeTextEmotion(text) {
  const response = await fetch(
    "https://api-inference.huggingface.co/models/j-hartmann/emotion-english-distilroberta-base",
    {
      method: "POST",
      headers: HF_HEADERS,
      body: JSON.stringify({ inputs: text })
    }
  );
  const data = await response.json();
  return data[0].sort((a, b) => b.score - a.score); // sorted by confidence
}

// ── 2. Analyze handwritten journal image (OCR → Emotion) ───
async function analyzeHandwrittenImage(imageFile) {
  // Step A: OCR — extract text from image
  const imageBytes = await imageFile.arrayBuffer();

  const ocrResponse = await fetch(
    "https://api-inference.huggingface.co/models/microsoft/trocr-base-handwritten",
    {
      method: "POST",
      headers: { "Authorization": `Bearer ${HF_TOKEN}` },
      body: imageBytes
    }
  );
  const ocrData = await ocrResponse.json();
  const extractedText = ocrData[0]?.generated_text || "";

  // Step B: Run emotion analysis on extracted text
  const emotions = await analyzeTextEmotion(extractedText);

  return { extractedText, emotions };
}

// ── 3. Analyze voice memo (Whisper → Emotion) ───────────────
async function analyzeVoiceMemo(audioFile) {
  const audioBytes = await audioFile.arrayBuffer();

  const sttResponse = await fetch(
    "https://api-inference.huggingface.co/models/openai/whisper-large-v3",
    {
      method: "POST",
      headers: { "Authorization": `Bearer ${HF_TOKEN}` },
      body: audioBytes
    }
  );
  const sttData = await sttResponse.json();
  const transcript = sttData?.text || "";

  const emotions = await analyzeTextEmotion(transcript);
  return { transcript, emotions };
}

// ── 4. Save result to localStorage (your app already uses this) ──
function saveEntryToStorage(entry) {
  const entries = JSON.parse(localStorage.getItem("innervoice_entries") || "[]");
  entries.push({
    timestamp: new Date().toISOString(),
    ...entry
  });
  localStorage.setItem("innervoice_entries", JSON.stringify(entries));
}

